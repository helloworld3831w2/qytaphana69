-- Выдать роль по почте (Supabase → SQL Editor → New query → вставить → Run).
-- Человек сначала должен сам зарегистрироваться на сайте и подтвердить почту.
-- Впишите его почту вместо примера и нужную роль: 'librarian' (библиотекарь), 'teacher' (учитель) или 'reader' (забрать права).

update public.profiles
set role = 'librarian'
where id = (select id from auth.users where lower(email) = lower('library@example.kz'));

-- Проверить, кто сейчас библиотекарь и учитель:
select p.username, u.email, p.role
from public.profiles p join auth.users u on u.id = p.id
where p.role <> 'reader'
order by p.role, p.username;
