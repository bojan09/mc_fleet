-- Trucking Academy — company escalation and approval matrix. Run after 07-screenshots.sql.
-- The app ships typical, industry-standard owners for each escalation, clearly
-- marked "not confirmed by your company". A trainer (the group owner) confirms
-- the real owner, any approval limit and a note for their group; the group's
-- members then see the confirmed version.
-- Stored on the group row, so the existing groups policies apply: only the
-- owner can update it; the owner and members can read it.
-- Shape: { "<row id>": { "owner": text, "limit": text, "note": text, "at": ms } }

alter table public.groups add column if not exists escalations jsonb not null default '{}'::jsonb;
alter table public.groups drop constraint if exists groups_escalations_shape;
alter table public.groups add constraint groups_escalations_shape
  check (jsonb_typeof(escalations) = 'object' and pg_column_size(escalations) <= 65536);
