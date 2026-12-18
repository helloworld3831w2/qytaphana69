-- qytaphana69 — accounts and reading progress
-- Run once in Supabase: SQL Editor → New query → paste → Run.

-- 1. Profiles: one row per user, only the username (email stays in Supabase Auth).
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null check (char_length(username) between 3 and 20),
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_username_lower on public.profiles (lower(username));
alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- 2. Reading state: favourites, ratings, where each book was left off, marathon days.
create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_state enable row level security;
drop policy if exists "own state select" on public.user_state;
create policy "own state select" on public.user_state for select using (auth.uid() = user_id);
drop policy if exists "own state insert" on public.user_state;
create policy "own state insert" on public.user_state for insert with check (auth.uid() = user_id);
drop policy if exists "own state update" on public.user_state;
create policy "own state update" on public.user_state for update using (auth.uid() = user_id);
drop policy if exists "own state delete" on public.user_state;
create policy "own state delete" on public.user_state for delete using (auth.uid() = user_id);

-- 3. Create the profile automatically when someone signs up (username comes from the sign-up form).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- accounts made in the Supabase dashboard (e.g. the librarian account) have no username: give them a temporary one
  insert into public.profiles (id, username)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'username',''), 'user' || substr(replace(new.id::text,'-',''),1,12)));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. Check whether a username is free (returns only true/false, never other users' data).
create or replace function public.username_available(name text) returns boolean
language sql security definer stable set search_path = public as $$
  select not exists (select 1 from public.profiles where lower(username) = lower(name));
$$;
grant execute on function public.username_available(text) to anon, authenticated;

-- ====================================================================
-- 5. Librarian panel (#/admin). Run this part too (the whole file can be run again safely).
--    Who is a librarian is decided ONLY here, on the server:
--    Table Editor → profiles → find the user → set role = 'librarian'.
--    The site's code cannot make anyone a librarian, and readers cannot change their own role.
alter table public.profiles add column if not exists role text not null default 'reader'
  check (role in ('reader','librarian'));
revoke update on public.profiles from authenticated, anon;
grant update (username) on public.profiles to authenticated;

create or replace function public.is_librarian() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'librarian');
$$;
grant execute on function public.is_librarian() to anon, authenticated;

-- Books added or edited by the librarian.
--   base_id empty  → a new book;
--   base_id 's043' → changes to a book that is already in the site files (hidden = true hides it).
create table if not exists public.lib_books (
  id uuid primary key default gen_random_uuid(),
  base_id text unique,
  title text not null check (char_length(title) between 1 and 300),
  author text not null default '',
  section text not null default 'II' check (section in ('I','II','III','IV','V')),
  genre text, lang text not null default 'kk' check (lang in ('kk','ru','en')),
  level text check (level in ('junior','middle','senior','adult')),
  about jsonb not null default '{}'::jsonb,
  cover_url text, file_url text, link_url text,
  in_library boolean not null default true,
  hidden boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
alter table public.lib_books enable row level security;
drop policy if exists "books read" on public.lib_books;
create policy "books read" on public.lib_books for select using (true);
drop policy if exists "books write" on public.lib_books;
create policy "books write" on public.lib_books for all using (public.is_librarian()) with check (public.is_librarian());

-- News and events.
create table if not exists public.lib_news (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'library' check (type in ('library','school','meeting','contest')),
  date date not null default current_date,
  title jsonb not null, text jsonb not null default '{}'::jsonb,
  image_url text, link text,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
alter table public.lib_news enable row level security;
drop policy if exists "news read" on public.lib_news;
create policy "news read" on public.lib_news for select using (published or public.is_librarian());
drop policy if exists "news write" on public.lib_news;
create policy "news write" on public.lib_news for all using (public.is_librarian()) with check (public.is_librarian());

-- «О библиотеке»: hours, rules, contacts, librarian (one row, key = 'library').
create table if not exists public.lib_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
alter table public.lib_settings enable row level security;
drop policy if exists "settings read" on public.lib_settings;
create policy "settings read" on public.lib_settings for select using (true);
drop policy if exists "settings write" on public.lib_settings;
create policy "settings write" on public.lib_settings for all using (public.is_librarian()) with check (public.is_librarian());

-- Files (covers, book PDFs, news pictures). The bucket is public: anyone with the link can open a file.
insert into storage.buckets (id, name, public) values ('library', 'library', true) on conflict (id) do nothing;
drop policy if exists "library files upload" on storage.objects;
create policy "library files upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'library' and public.is_librarian());
drop policy if exists "library files change" on storage.objects;
create policy "library files change" on storage.objects for update to authenticated
  using (bucket_id = 'library' and public.is_librarian());
drop policy if exists "library files delete" on storage.objects;
create policy "library files delete" on storage.objects for delete to authenticated
  using (bucket_id = 'library' and public.is_librarian());

-- ====================================================================
-- 6. Class reading lists (#/classes for everyone, #/teacher for teachers).
--    A teacher is an account with profiles.role = 'teacher' (set in Table Editor, like the librarian).
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('reader','teacher','librarian'));

create or replace function public.is_teacher() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','librarian'));
$$;
grant execute on function public.is_teacher() to anon, authenticated;

create table if not exists public.class_lists (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  grade int not null check (grade between 1 and 11),
  class_letter text not null default '' check (char_length(class_letter) <= 4),
  title text not null check (char_length(title) between 1 and 120),
  teacher_name text not null default '' check (char_length(teacher_name) <= 80),
  note text not null default '' check (char_length(note) <= 600),
  book_ids text[] not null default '{}' check (cardinality(book_ids) <= 60),
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.class_lists enable row level security;
drop policy if exists "lists read" on public.class_lists;
create policy "lists read" on public.class_lists for select
  using (published or owner = auth.uid() or public.is_librarian());
drop policy if exists "lists insert" on public.class_lists;
create policy "lists insert" on public.class_lists for insert
  with check (owner = auth.uid() and public.is_teacher());
drop policy if exists "lists update" on public.class_lists;
create policy "lists update" on public.class_lists for update
  using ((owner = auth.uid() and public.is_teacher()) or public.is_librarian())
  with check ((owner = auth.uid() and public.is_teacher()) or public.is_librarian());
drop policy if exists "lists delete" on public.class_lists;
create policy "lists delete" on public.class_lists for delete
  using ((owner = auth.uid() and public.is_teacher()) or public.is_librarian());

-- ====================================================================
-- 7. Explicit table access for the site (newer Supabase projects do not grant it automatically).
--    Row Level Security above still decides which rows each person may see or change.
grant usage on schema public to anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.user_state to authenticated;
grant select on public.lib_books, public.lib_news, public.lib_settings, public.class_lists to anon, authenticated;
grant insert, update, delete on public.lib_books, public.lib_news, public.lib_settings, public.class_lists to authenticated;

-- ====================================================================
-- 8. Profile pictures (avatars). A ready-made picture from the site is stored as 'preset:<name>'.
-- Each person can only write into their own folder avatars/<their id>/.
--    The site shrinks the picture to 256×256 (this also removes photo location data) and checks it with
--    an image-safety model before upload; the server limits size and type.
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles drop constraint if exists profiles_avatar_url_check;
alter table public.profiles add constraint profiles_avatar_url_check
  check (avatar_url is null or avatar_url ~ '^preset:[a-z-]{2,30}$' or avatar_url ~ '^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/avatars/');
grant update (username, avatar_url) on public.profiles to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 524288, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 524288, allowed_mime_types = array['image/jpeg','image/png','image/webp'];
drop policy if exists "avatar upload own" on storage.objects;
create policy "avatar upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar change own" on storage.objects;
create policy "avatar change own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar delete own" on storage.objects;
create policy "avatar delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_librarian()));
drop policy if exists "avatar read own" on storage.objects;
create policy "avatar read own" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- ====================================================================
-- 9. «Выдача книг» (#/admin/loans): students by class, copies in stock, who has which book.
--    ONLY the librarian can read or change these tables: student names and loans are personal data.
--    One lib_loans row = one copy given to one student; returned_at empty = the student still has it.
--    Copies in the library = lib_stock.total minus open loans (the site counts it).
create table if not exists public.lib_students (
  id uuid primary key default gen_random_uuid(),
  grade int not null check (grade between 0 and 11),
  class_letter text not null default '' check (char_length(class_letter) <= 3),
  full_name text not null check (char_length(full_name) between 1 and 120),
  created_at timestamptz not null default now()
);
create table if not exists public.lib_stock (
  id uuid primary key default gen_random_uuid(),
  book_id text,                                   -- 's043' when it is a book from the catalog, empty for textbooks
  title text not null check (char_length(title) between 1 and 200),
  kind text not null default 'book' check (kind in ('book','textbook')),
  total int not null default 0 check (total between 0 and 100000),
  created_at timestamptz not null default now()
);
create table if not exists public.lib_loans (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.lib_students(id) on delete cascade,
  stock_id uuid not null references public.lib_stock(id) on delete cascade,
  issued_at date not null default current_date,
  returned_at date,
  created_at timestamptz not null default now()
);
create index if not exists lib_loans_student on public.lib_loans(student_id);
create index if not exists lib_loans_stock on public.lib_loans(stock_id);

alter table public.lib_students enable row level security;
alter table public.lib_stock enable row level security;
alter table public.lib_loans enable row level security;
drop policy if exists "students librarian" on public.lib_students;
create policy "students librarian" on public.lib_students for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
drop policy if exists "stock librarian" on public.lib_stock;
create policy "stock librarian" on public.lib_stock for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
drop policy if exists "loans librarian" on public.lib_loans;
create policy "loans librarian" on public.lib_loans for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
revoke all on public.lib_students, public.lib_stock, public.lib_loans from anon;
grant select, insert, update, delete on public.lib_students, public.lib_stock, public.lib_loans to authenticated;

-- ====================================================================
-- 10. «Жұмыс күнделігі» (#/admin/diary): the library's work diary, like the paper form.
--     id = 'readers:2026-12-05' (section 1), 'issues:2026-12-05' (section 2) or 'event:<random>' (section 3);
--     data = that day's numbers or the event. ONLY the librarian can read or change it.
create table if not exists public.lib_diary (
  id text primary key check (char_length(id) between 3 and 80),
  kind text not null check (kind in ('readers','issues','event')),
  day date not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists lib_diary_day on public.lib_diary(day);
alter table public.lib_diary enable row level security;
drop policy if exists "diary librarian" on public.lib_diary;
create policy "diary librarian" on public.lib_diary for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
revoke all on public.lib_diary from anon;
grant select, insert, update, delete on public.lib_diary to authenticated;

-- ====================================================================
-- 11. «Предложи книгу или идею» (form on the home page) → «Предложения» tab in the librarian panel.
--     Anyone can SEND a suggestion; only the librarian can read, mark as done or delete them.
create table if not exists public.lib_ideas (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'other' check (kind in ('book','event','feature','other')),
  text text not null check (char_length(text) between 3 and 600),
  lang text check (lang in ('kk','ru','en')),
  done boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.lib_ideas enable row level security;
drop policy if exists "ideas send" on public.lib_ideas;
create policy "ideas send" on public.lib_ideas for insert to anon, authenticated with check (done = false);
drop policy if exists "ideas librarian" on public.lib_ideas;
create policy "ideas librarian" on public.lib_ideas for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
grant insert on public.lib_ideas to anon, authenticated;
grant select, update, delete on public.lib_ideas to authenticated;

-- ====================================================================
-- 12. Posts in the «О библиотеке» sections (Мектеп, Кемел ұстаз, Оқушы, Кітапхана, Балалар кітапханасы,
--     Кітап оқитын ұлт, Ата-аналар). The librarian writes them in the panel tab «Разделы»; everyone reads published ones.
create table if not exists public.lib_posts (
  id uuid primary key default gen_random_uuid(),
  branch text not null check (branch in ('school','teacher','student','library','kids','nation','parents')),
  date date not null default current_date,
  title text not null check (char_length(title) between 1 and 200),
  text text not null default '' check (char_length(text) <= 4000),
  image_url text, link text,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.lib_posts enable row level security;
drop policy if exists "posts read" on public.lib_posts;
create policy "posts read" on public.lib_posts for select using (published or public.is_librarian());
drop policy if exists "posts write" on public.lib_posts;
create policy "posts write" on public.lib_posts for all to authenticated
  using (public.is_librarian()) with check (public.is_librarian());
grant select on public.lib_posts to anon, authenticated;
grant insert, update, delete on public.lib_posts to authenticated;
