"use client";

import {
  Clock,
  Folder,
  LayoutDashboard,
  Plus,
  Star,
  Users,
} from "lucide-react";

import type { Workspace } from "@/types/workspace";

export const ALL_WORKSPACES_ID = "__all__";

type DashboardSidebarProps = {
  workspaces: Workspace[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onNewWorkspace: () => void;
  className?: string;
};

export function DashboardSidebar({
  workspaces,
  activeId,
  onSelect,
  onNewWorkspace,
  className = "",
}: DashboardSidebarProps) {
  const isAllActive = activeId === null;

  return (
    <aside
      className={`flex w-[220px] shrink-0 flex-col ${className}`}
      style={{
        background: "var(--lw-sidebar-bg)",
        borderRight: "0.5px solid var(--lw-sidebar-border)",
      }}
    >
      <nav className="flex flex-1 flex-col overflow-y-auto py-4">
        {/* ── WORKSPACES section ─────────────────────────────────────────── */}
        <p
          className="mb-1.5 px-4 text-[11px] font-semibold uppercase tracking-widest"
          style={{ color: "var(--lw-text-muted)" }}
        >
          Workspaces
        </p>

        {/* All workspaces */}
        <button
          type="button"
          id="sidebar-all-workspaces"
          onClick={() => onSelect(null)}
          className="flex w-full items-center gap-2.5 rounded-lg mx-2 px-2 py-2 text-left text-[13px] transition-all duration-150"
          style={
            isAllActive
              ? {
                  background: "var(--lw-sidebar-item-active)",
                  color: "var(--lw-sidebar-item-active-text)",
                  fontWeight: 500,
                  width: "calc(100% - 16px)",
                }
              : {
                  color: "var(--lw-text-secondary)",
                  width: "calc(100% - 16px)",
                }
          }
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          All workspaces
        </button>

        {/* Individual workspaces */}
        <ul className="mt-0.5 space-y-0.5">
          {workspaces.map((ws) => {
            const isActive = activeId === ws.id;
            return (
              <li key={ws.id} className="px-2">
                <button
                  type="button"
                  onClick={() => onSelect(ws.id)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-[13px] transition-all duration-150"
                  style={
                    isActive
                      ? {
                          background: "var(--lw-sidebar-item-active)",
                          color: "var(--lw-sidebar-item-active-text)",
                          fontWeight: 500,
                        }
                      : { color: "var(--lw-text-secondary)" }
                  }
                >
                  <Folder className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate">{ws.name}</span>
                  {ws.document_count > 0 && (
                    <span
                      className="ml-auto shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                      style={{
                        background: "var(--lw-primary-light)",
                        color: "var(--lw-primary)",
                      }}
                    >
                      {ws.document_count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* ── QUICK ACCESS section ───────────────────────────────────────── */}
        <p
          className="mb-1.5 mt-5 px-4 text-[11px] font-semibold uppercase tracking-widest"
          style={{ color: "var(--lw-text-muted)" }}
        >
          Quick Access
        </p>
        {[
          { Icon: Clock, label: "Recent" },
          { Icon: Star, label: "Starred" },
          { Icon: Users, label: "Shared with me" },
        ].map(({ Icon, label }) => (
          <div key={label} className="px-2">
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center gap-2.5 rounded-lg px-2 py-2 text-left text-[13px] opacity-40 transition-all duration-150"
              style={{ color: "var(--lw-text-secondary)" }}
              title="Coming soon"
              aria-disabled="true"
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </button>
          </div>
        ))}
      </nav>

      {/* ── New Workspace button ───────────────────────────────────────────── */}
      <div className="p-3">
        <button
          type="button"
          id="sidebar-new-workspace-btn"
          onClick={onNewWorkspace}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[13px] font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
          style={{ background: "var(--lw-primary)" }}
        >
          <Plus className="h-4 w-4" />
          New Workspace
        </button>
      </div>
    </aside>
  );
}
