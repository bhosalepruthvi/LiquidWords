"use client";

import { Search, AlertCircle } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase/client";
import { ensureProfile } from "@/lib/supabase/ensureProfile";
import type { Workspace, WorkspaceRole } from "@/types/workspace";

import { AppNavbar } from "@/components/layout/AppNavbar";
import { SettingsModal } from "@/components/ui/SettingsModal";

import { CreateWorkspaceModal } from "./CreateWorkspaceModal";
import { DashboardSidebar } from "./DashboardSidebar";
import { EmptyWorkspaces } from "./EmptyWorkspaces";
import { MobileBottomNav } from "./MobileBottomNav";
import { RecentDocuments } from "./RecentDocuments";
import { WorkspaceCard } from "./WorkspaceCard";
import { WorkspaceSkeleton } from "./WorkspaceSkeleton";

type MemberRow = {
  role: string;
  workspace: {
    id: string;
    name: string;
    owner_id: string;
    created_at: string;
    updated_at: string;
  } | null;
};

function getInitials(name: string, email: string) {
  if (name.trim()) {
    const parts = name.trim().split(/\s+/);
    return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
  }
  return email[0]?.toUpperCase() ?? "?";
}

export function DashboardShell() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profileName, setProfileName] = useState("");
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  // ── Data fetching ───────────────────────────────────────────────────────────
  const fetchWorkspaces = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from("workspace_members")
      .select(
        `
        role,
        workspace:workspaces (
          id,
          name,
          owner_id,
          created_at,
          updated_at
        )
      `,
      )
      .eq("user_id", userId);

    if (fetchError) {
      setError(fetchError.message);
      setWorkspaces([]);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as MemberRow[];
    const mapped: Workspace[] = [];

    for (const row of rows) {
      if (!row.workspace) continue;
      mapped.push({
        id: row.workspace.id,
        name: row.workspace.name,
        owner_id: row.workspace.owner_id,
        created_at: row.workspace.created_at,
        updated_at: row.workspace.updated_at,
        document_count: 0,
        role: row.role as WorkspaceRole,
      });
    }

    mapped.sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    );

    setWorkspaces(mapped);
    setActiveId((prev) =>
      prev && mapped.some((w) => w.id === prev) ? prev : null,
    );
    setLoading(false);
  }, []);

  useEffect(() => {
    async function init() {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        router.replace("/login");
        return;
      }

      setUser(authUser);

      const profileSetupError = await ensureProfile(authUser);
      if (profileSetupError) {
        setError(
          `Could not set up your profile: ${profileSetupError}. Run supabase/migrations/001_profiles.sql in the Supabase SQL Editor.`,
        );
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", authUser.id)
        .maybeSingle();

      setProfileName(
        profile?.name ??
          (authUser.user_metadata?.name as string | undefined) ??
          "",
      );

      await fetchWorkspaces(authUser.id);
    }

    init();
  }, [router, fetchWorkspaces]);

  // ── Create workspace ────────────────────────────────────────────────────────
  async function handleCreateWorkspace(name: string) {
    if (!user) return;

    setCreating(true);
    setError(null);

    const profileError = await ensureProfile(user);
    if (profileError) {
      setError(
        `Could not set up your profile: ${profileError}. Run supabase/migrations/001_profiles.sql and 004_backfill_profiles.sql in Supabase.`,
      );
      setCreating(false);
      return;
    }

    const { data: workspace, error: wsError } = await supabase
      .from("workspaces")
      .insert({ name, owner_id: user.id })
      .select()
      .single();

    if (wsError || !workspace) {
      const msg = wsError?.message ?? "Failed to create workspace";
      setError(
        msg.includes("workspaces_owner_id_fkey")
          ? `${msg} — Your profile may be missing. Run supabase/migrations/004_backfill_profiles.sql in the Supabase SQL Editor, then try again.`
          : msg,
      );
      setCreating(false);
      return;
    }

    const { error: memberError } = await supabase
      .from("workspace_members")
      .insert({
        workspace_id: workspace.id,
        user_id: user.id,
        role: "owner",
      });

    setCreating(false);

    if (memberError) {
      setError(memberError.message);
      return;
    }

    setModalOpen(false);
    setMobileNavOpen(false);
    await fetchWorkspaces(user.id);
  }

  // ── Derived state ───────────────────────────────────────────────────────────
  const displayName = profileName || user?.email?.split("@")[0] || "User";
  const email = user?.email ?? "";
  const userInitials = getInitials(displayName, email);

  const visibleWorkspaces = useMemo(() => {
    let list = workspaces;
    if (activeId) {
      list = list.filter((w) => w.id === activeId);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((w) => w.name.toLowerCase().includes(q));
    }
    return list;
  }, [workspaces, activeId, searchQuery]);

  const mainTitle =
    activeId != null
      ? (workspaces.find((w) => w.id === activeId)?.name ?? "Workspace")
      : "My Workspaces";

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: "var(--lw-canvas-bg)" }}
    >
      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <AppNavbar
        variant="default"
        displayName={displayName}
        email={email}
        showMenuButton
        onMenuClick={() => setMobileNavOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onAskAi={() => {}}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* ── Sidebar (desktop) ──────────────────────────────────────────── */}
        <DashboardSidebar
          workspaces={workspaces}
          activeId={activeId}
          onSelect={setActiveId}
          onNewWorkspace={() => setModalOpen(true)}
          className="hidden lg:flex"
        />

        {/* ── Sidebar (mobile overlay) ───────────────────────────────────── */}
        {mobileNavOpen && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: "rgba(0,0,0,0.4)" }}
              aria-label="Close menu"
              onClick={() => setMobileNavOpen(false)}
            />
            <DashboardSidebar
              workspaces={workspaces}
              activeId={activeId}
              onSelect={(id) => {
                setActiveId(id);
                setMobileNavOpen(false);
              }}
              onNewWorkspace={() => {
                setModalOpen(true);
                setMobileNavOpen(false);
              }}
              className="fixed inset-y-0 left-0 z-50 pt-[52px] shadow-lw-lg lg:hidden"
            />
          </>
        )}

        {/* ── Main content ───────────────────────────────────────────────── */}
        <main className="min-h-0 flex-1 overflow-y-auto pb-20 lg:pb-8">
          <div className="px-5 py-6 lg:px-8 lg:py-6">

            {/* Header row */}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h1
                className="text-[18px] font-medium"
                style={{ color: "var(--lw-text-primary)" }}
              >
                {mainTitle}
              </h1>

              {workspaces.length > 0 && (
                <label
                  className="relative flex w-full items-center sm:max-w-[200px]"
                  htmlFor="workspace-search"
                >
                  <Search
                    className="pointer-events-none absolute left-3 h-3.5 w-3.5"
                    style={{ color: "var(--lw-text-muted)" }}
                    aria-hidden
                  />
                  <input
                    id="workspace-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search workspaces…"
                    className="w-full rounded-lg py-1.5 pl-9 pr-3 text-[13px] outline-none transition-all duration-150"
                    style={{
                      background: "var(--lw-input-bg)",
                      border: "1px solid var(--lw-input-border)",
                      color: "var(--lw-text-primary)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "var(--lw-primary)";
                      e.target.style.boxShadow = "var(--ring-focus)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--lw-input-border)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </label>
              )}
            </div>

            {/* Error banner */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
                style={{
                  background: "var(--color-danger-light)",
                  border: "1px solid var(--color-danger)",
                  color: "var(--color-danger)",
                }}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <div className="flex-1">
                  <p>{error}</p>
                  {(error.includes("relation") ||
                    error.includes("does not exist")) && (
                    <p className="mt-1.5 text-xs opacity-80">
                      Run{" "}
                      <code className="rounded px-1 py-0.5 font-mono text-[11px]"
                        style={{ background: "rgba(0,0,0,0.08)" }}>
                        supabase/migrations/002_workspaces.sql
                      </code>{" "}
                      in the Supabase SQL Editor.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* ── Content states ──────────────────────────────────────────── */}
            {loading ? (
              <WorkspaceSkeleton />
            ) : workspaces.length === 0 ? (
              <EmptyWorkspaces onCreate={() => setModalOpen(true)} />
            ) : (
              <>
                {/* Pinned label */}
                <p
                  className="mb-3 text-[12px] font-medium"
                  style={{ color: "var(--lw-text-muted)" }}
                >
                  Pinned
                </p>

                {/* Workspace cards grid */}
                {visibleWorkspaces.length === 0 ? (
                  <p
                    className="py-6 text-sm"
                    style={{ color: "var(--lw-text-muted)" }}
                  >
                    No workspaces match your search.
                  </p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleWorkspaces.map((ws) => (
                      <WorkspaceCard
                        key={ws.id}
                        workspace={ws}
                        userInitials={userInitials}
                        styleIndex={workspaces.findIndex(
                          (w) => w.id === ws.id,
                        )}
                      />
                    ))}
                  </div>
                )}

                {/* Recent docs */}
                <RecentDocuments documents={[]} />
              </>
            )}
          </div>
        </main>
      </div>

      {/* ── Mobile bottom nav ──────────────────────────────────────────────── */}
      <MobileBottomNav
        onWorkspaces={() => setMobileNavOpen(true)}
        onNewWorkspace={() => setModalOpen(true)}
      />

      {/* ── Modals ─────────────────────────────────────────────────────────── */}
      <CreateWorkspaceModal
        open={modalOpen}
        loading={creating}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreateWorkspace}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
