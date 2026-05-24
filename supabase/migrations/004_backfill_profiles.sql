-- Run in Supabase SQL Editor if workspace create fails with:
--   workspaces_owner_id_fkey
-- Usually means owner_id references profiles and your user has no profile row.
-- https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/sql/new

-- 1) Backfill profiles for existing auth users
insert into public.profiles (id, email, name)
select
  u.id,
  u.email,
  coalesce(
    u.raw_user_meta_data ->> 'name',
    u.raw_user_meta_data ->> 'full_name'
  )
from auth.users u
where u.email is not null
on conflict (id) do update
set
  email = excluded.email,
  name = coalesce(public.profiles.name, excluded.name);

-- 2) Ensure auto-create on new signups (safe to re-run)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'full_name')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3) Optional: see what owner_id references
-- select pg_get_constraintdef(oid)
-- from pg_constraint
-- where conname = 'workspaces_owner_id_fkey';
