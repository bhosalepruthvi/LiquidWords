-- Run if dashboard shows: column workspaces.updated_at does not exist
-- https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/sql/new

alter table public.workspaces
  add column if not exists updated_at timestamptz not null default now();
