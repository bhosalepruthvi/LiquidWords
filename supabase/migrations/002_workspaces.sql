-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/sql/new

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'editor', 'viewer')),
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create index if not exists workspaces_owner_id_idx on public.workspaces (owner_id);
create index if not exists workspace_members_user_id_idx on public.workspace_members (user_id);
create index if not exists workspace_members_workspace_id_idx on public.workspace_members (workspace_id);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;

-- Workspaces: owners can CRUD; members can read
create policy "Owners can insert workspaces"
  on public.workspaces for insert
  with check (auth.uid() = owner_id);

create policy "Members can view workspaces"
  on public.workspaces for select
  using (
    auth.uid() = owner_id
    or exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = workspaces.id and wm.user_id = auth.uid()
    )
  );

create policy "Owners can update workspaces"
  on public.workspaces for update
  using (auth.uid() = owner_id);

create policy "Owners can delete workspaces"
  on public.workspaces for delete
  using (auth.uid() = owner_id);

-- Workspace members
create policy "Users can view own memberships"
  on public.workspace_members for select
  using (user_id = auth.uid());

create policy "Owners can add members"
  on public.workspace_members for insert
  with check (
    user_id = auth.uid()
    or exists (
      select 1 from public.workspaces w
      where w.id = workspace_id and w.owner_id = auth.uid()
    )
  );

create policy "Owners can update members"
  on public.workspace_members for update
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = workspace_id and w.owner_id = auth.uid()
    )
  );

create policy "Owners can remove members"
  on public.workspace_members for delete
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.workspaces w
      where w.id = workspace_id and w.owner_id = auth.uid()
    )
  );
