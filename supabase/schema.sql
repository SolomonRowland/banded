-- Banded: tables, access rules and photo storage for the optional sign-in.
-- Run this once in the Supabase SQL editor (Dashboard > SQL editor > New query > paste > Run).
-- It is safe to run again.
--
-- Model: one "space" per couple. A space holds the whole Banded data set as one JSON document
-- (the same shape as schema/banded.schema.json, minus "ui"). Everyone who belongs to a space
-- reads and writes that one row, so both people always see the same designs.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.spaces (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table if not exists public.space_members (
  space_id uuid not null references public.spaces on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (space_id, user_id)
);

-- An invite is just an email address waiting to join a space.
create table if not exists public.space_invites (
  space_id uuid not null references public.spaces on delete cascade,
  email text not null check (email = lower(email)),
  invited_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  primary key (space_id, email)
);

-- Membership test used by every rule below. "security definer" lets it read the members
-- table without tripping that table's own rules.
create or replace function public.is_member(space uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.space_members m where m.space_id = space and m.user_id = auth.uid());
$$;

-- Called by the app right after sign-in. Accepts any invite waiting for this email,
-- then returns the caller's space, creating one the first time.
-- A space someone else invited you to wins over your own, so partners land together.
create or replace function public.my_space()
returns uuid language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  em text := lower(coalesce(auth.jwt() ->> 'email', ''));
  sid uuid;
begin
  if me is null then raise exception 'not signed in'; end if;

  insert into space_members (space_id, user_id)
    select i.space_id, me from space_invites i where i.email = em
    on conflict do nothing;
  delete from space_invites i where i.email = em;

  select s.id into sid
    from space_members m join spaces s on s.id = m.space_id
    where m.user_id = me
    order by (s.owner <> me) desc, s.updated_at desc
    limit 1;

  if sid is null then
    insert into spaces (owner) values (me) returning id into sid;
    insert into space_members (space_id, user_id) values (sid, me);
  end if;
  return sid;
end $$;

revoke all on function public.my_space() from public, anon;
grant execute on function public.my_space() to authenticated;
revoke all on function public.is_member(uuid) from public, anon;
grant execute on function public.is_member(uuid) to authenticated;

-- Keep a profile row (the name typed at sign-up) for each account.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, name, email)
    values (new.id, new.raw_user_meta_data ->> 'name', lower(new.email))
    on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Access rules: nothing is readable or writable unless you belong to the space.
alter table public.profiles enable row level security;
alter table public.spaces enable row level security;
alter table public.space_members enable row level security;
alter table public.space_invites enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select to authenticated
  using (id = auth.uid());
drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "members read space" on public.spaces;
create policy "members read space" on public.spaces for select to authenticated
  using (public.is_member(id));
drop policy if exists "members write space" on public.spaces;
create policy "members write space" on public.spaces for update to authenticated
  using (public.is_member(id)) with check (public.is_member(id));

drop policy if exists "members see members" on public.space_members;
create policy "members see members" on public.space_members for select to authenticated
  using (public.is_member(space_id));

drop policy if exists "members read invites" on public.space_invites;
create policy "members read invites" on public.space_invites for select to authenticated
  using (public.is_member(space_id));
drop policy if exists "members add invites" on public.space_invites;
create policy "members add invites" on public.space_invites for insert to authenticated
  with check (public.is_member(space_id));
drop policy if exists "members change invites" on public.space_invites;
create policy "members change invites" on public.space_invites for update to authenticated
  using (public.is_member(space_id)) with check (public.is_member(space_id));
drop policy if exists "members remove invites" on public.space_invites;
create policy "members remove invites" on public.space_invites for delete to authenticated
  using (public.is_member(space_id));

-- Live updates: the app listens for changes to its space row.
do $$ begin
  alter publication supabase_realtime add table public.spaces;
exception when duplicate_object then null; when undefined_object then null;
end $$;

-- Photo storage. Files live at photos/<space id>/<photo id>.jpg.
-- The bucket is public so a photo can be shown with a plain link, but the path contains two
-- random ids and only members of the space can add or remove files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('photos', 'photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
  on conflict (id) do nothing;

drop policy if exists "members add photos" on storage.objects;
create policy "members add photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "members replace photos" on storage.objects;
create policy "members replace photos" on storage.objects for update to authenticated
  using (bucket_id = 'photos' and public.is_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "members remove photos" on storage.objects;
create policy "members remove photos" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and public.is_member(((storage.foldername(name))[1])::uuid));
drop policy if exists "members list photos" on storage.objects;
create policy "members list photos" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and public.is_member(((storage.foldername(name))[1])::uuid));
