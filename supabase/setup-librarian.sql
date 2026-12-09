-- Аккаунт библиотекаря для входа по коду («Панель библиотекаря» в окне входа на сайте).
--
-- 1) Supabase → Authentication → Users → Add user → Create new user:
--      Email:    librarian@qytaphana69.invalid      (именно так, сайт ищет этот адрес)
--      Password: qytaphana69-<код>                  например, для кода 1234 → qytaphana69-1234
--      ✓ Auto Confirm User
--    Код — только цифры, от 4 до 12. Чем длиннее, тем надёжнее.
--
-- 2) Supabase → SQL Editor → New query → вставьте этот файл → Run.
--    Он даёт этому аккаунту роль библиотекаря.
--
-- Сменить код: Authentication → Users → этот аккаунт → Reset password / Update password → qytaphana69-<новый код>.

update public.profiles
set role = 'librarian', username = 'kitaphanashy'
where id = (select id from auth.users where lower(email) = 'librarian@qytaphana69.invalid');

-- Проверка: должна быть одна строка с role = librarian
select p.username, u.email, p.role
from public.profiles p join auth.users u on u.id = p.id
where lower(u.email) = 'librarian@qytaphana69.invalid';
