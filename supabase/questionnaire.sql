-- Genorae: partner questionnaire.
-- Run this once in the Supabase SQL editor (Dashboard > SQL editor > New query > paste > Run).
-- It is safe to run again. It adds one table and two small functions and changes nothing else.
--
-- A questionnaire ("ask") belongs to a space. Members of the space create, read and remove them.
-- The person answering has no account: they reach one questionnaire through its random id,
-- can read only its title, and can answer it once.

create table if not exists public.asks (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces on delete cascade,
  created_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  about text not null check (char_length(about) between 1 and 60),
  piece text not null check (char_length(piece) between 1 and 40),
  from_name text check (char_length(from_name) <= 60),
  answers jsonb,
  answered_at timestamptz
);
create index if not exists asks_space on public.asks (space_id);

alter table public.asks enable row level security;

drop policy if exists "members read asks" on public.asks;
create policy "members read asks" on public.asks for select to authenticated
  using (public.is_member(space_id));
drop policy if exists "members add asks" on public.asks;
create policy "members add asks" on public.asks for insert to authenticated
  with check (public.is_member(space_id));
drop policy if exists "members remove asks" on public.asks;
create policy "members remove asks" on public.asks for delete to authenticated
  using (public.is_member(space_id));

-- What the answering page is allowed to see: the jewelry type, who asked, and whether it is done.
create or replace function public.ask_get(p_id uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('piece', a.piece, 'from', a.from_name, 'answered', a.answers is not null)
    from public.asks a where a.id = p_id;
$$;

-- Saves the answers once. Returns false if the link is unknown or already answered.
create or replace function public.ask_answer(p_id uuid, p_answers jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' or length(p_answers::text) > 6000 then
    return false;
  end if;
  update public.asks set answers = p_answers, answered_at = now()
    where id = p_id and answers is null;
  return found;
end $$;

revoke all on function public.ask_get(uuid) from public;
revoke all on function public.ask_answer(uuid, jsonb) from public;
grant execute on function public.ask_get(uuid) to anon, authenticated;
grant execute on function public.ask_answer(uuid, jsonb) to anon, authenticated;
