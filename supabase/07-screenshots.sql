-- Trucking Academy — verified software screenshots. Run after 06-attempts.sql.
-- Screenshots of the company's own Samsara, Fleetio and other accounts are
-- private: they belong to one trainer group. Only that group's owner (the
-- trainer) can add, replace or remove them; only the owner and the group's
-- members can view them. Nothing is public: the app shows them through
-- short-lived signed links. Files live in the private "screenshots" bucket at
--   screenshots/<group id>/<slot>/<version>.<ext>
-- Each row says which lesson slot a picture fills, its caption, the numbered
-- markers drawn on it, and when it was captured.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('screenshots', 'screenshots', false, 2097152, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.screenshots (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups (id) on delete cascade,
  slot text not null check (slot ~ '^[a-z0-9][a-z0-9.-]{2,80}$'),
  path text not null check (path ~ '^[0-9a-f-]{36}/[a-z0-9.-]{3,81}/[0-9]{10,16}\.(webp|jpg|png)$'),
  caption text not null default '' check (char_length(caption) <= 300),
  markers jsonb not null default '[]'::jsonb check (jsonb_typeof(markers) = 'array' and jsonb_array_length(markers) <= 12),
  captured_on date not null default current_date,
  redaction_confirmed boolean not null check (redaction_confirmed),
  uploaded_by uuid default auth.uid() references auth.users (id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (group_id, slot)
);
-- The path must sit in the row's own group folder.
alter table public.screenshots drop constraint if exists screenshots_path_in_group;
alter table public.screenshots add constraint screenshots_path_in_group check (split_part(path, '/', 1) = group_id::text and split_part(path, '/', 2) = slot);
create index if not exists screenshots_slot_idx on public.screenshots (slot);

alter table public.screenshots enable row level security;
drop policy if exists "Group sees screenshots" on public.screenshots;
create policy "Group sees screenshots" on public.screenshots
  for select to authenticated
  using ((select private.owns_group(group_id)) or (select private.is_member(group_id)));
drop policy if exists "Trainer adds screenshots" on public.screenshots;
create policy "Trainer adds screenshots" on public.screenshots
  for insert to authenticated
  with check ((select private.owns_group(group_id)) and uploaded_by = (select auth.uid()));
drop policy if exists "Trainer replaces screenshots" on public.screenshots;
create policy "Trainer replaces screenshots" on public.screenshots
  for update to authenticated
  using ((select private.owns_group(group_id)))
  with check ((select private.owns_group(group_id)) and uploaded_by = (select auth.uid()));
drop policy if exists "Trainer removes screenshots" on public.screenshots;
create policy "Trainer removes screenshots" on public.screenshots
  for delete to authenticated
  using ((select private.owns_group(group_id)));
revoke all on public.screenshots from anon;
grant select, insert, update, delete on public.screenshots to authenticated;

-- Storage: the first folder of the object name is the group id.
create or replace function private.shot_group(name text)
returns uuid language sql immutable set search_path = '' as $$
  select case when split_part(name, '/', 1) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
              then split_part(name, '/', 1)::uuid end;
$$;
revoke all on function private.shot_group(text) from public, anon;
grant execute on function private.shot_group(text) to authenticated;

drop policy if exists "Group views screenshot files" on storage.objects;
create policy "Group views screenshot files" on storage.objects
  for select to authenticated
  using (bucket_id = 'screenshots' and ((select private.owns_group(private.shot_group(name))) or (select private.is_member(private.shot_group(name)))));
drop policy if exists "Trainer uploads screenshot files" on storage.objects;
create policy "Trainer uploads screenshot files" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'screenshots' and (select private.owns_group(private.shot_group(name))));
drop policy if exists "Trainer updates screenshot files" on storage.objects;
create policy "Trainer updates screenshot files" on storage.objects
  for update to authenticated
  using (bucket_id = 'screenshots' and (select private.owns_group(private.shot_group(name))))
  with check (bucket_id = 'screenshots' and (select private.owns_group(private.shot_group(name))));
drop policy if exists "Trainer deletes screenshot files" on storage.objects;
create policy "Trainer deletes screenshot files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'screenshots' and (select private.owns_group(private.shot_group(name))));
