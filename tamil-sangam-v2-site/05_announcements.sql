-- 05: Announcements (community updates shown on the home page).
-- Run once in Supabase → SQL Editor. Safe to run again.

create table if not exists public.announcements (
  id          uuid primary key default gen_random_uuid(),
  title_en    text not null,
  title_ta    text,
  body_en     text,
  body_ta     text,
  link        text,                                   -- optional "Read more" link
  is_published boolean not null default true,
  pinned      boolean not null default false,         -- pinned ones show first
  expires_at  timestamptz,                            -- hidden automatically after this date
  created_at  timestamptz not null default now()
);

alter table public.announcements enable row level security;

drop policy if exists "announcements: public read live" on public.announcements;
create policy "announcements: public read live" on public.announcements
  for select to anon, authenticated
  using ((is_published and (expires_at is null or expires_at > now())) or public.is_staff());

drop policy if exists "announcements: staff manage" on public.announcements;
create policy "announcements: staff manage" on public.announcements
  for all to authenticated using (public.is_staff()) with check (public.is_staff());

grant select on public.announcements to anon;
grant select, insert, update, delete on public.announcements to authenticated;

notify pgrst, 'reload schema';
