"use client";

import { FolderKanban, Plus, Sparkles } from "lucide-react";

type MobileBottomNavProps = {
  onWorkspaces: () => void;
  onNewWorkspace: () => void;
};

export function MobileBottomNav({
  onWorkspaces,
  onNewWorkspace,
}: MobileBottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t lg:hidden"
      style={{
        background: "var(--lw-bottom-bar-bg)",
        borderColor: "var(--lw-bottom-bar-border)",
      }}
      aria-label="Mobile navigation"
    >
      <div className="flex h-16 items-center justify-around px-2">
        {/* Workspaces */}
        <button
          type="button"
          onClick={onWorkspaces}
          className="flex flex-col items-center gap-1 px-4 py-1"
        >
          <FolderKanban
            className="h-5 w-5"
            style={{ color: "var(--lw-primary)" }}
            aria-hidden
          />
          <span
            className="text-[11px] font-medium"
            style={{ color: "var(--lw-text-muted)" }}
          >
            Workspaces
          </span>
        </button>

        {/* New Workspace FAB */}
        <button
          type="button"
          id="mobile-new-workspace-fab"
          onClick={onNewWorkspace}
          className="flex flex-col items-center gap-1 px-4 py-1"
        >
          <span
            className="-mt-4 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lw-md transition-all duration-150 hover:opacity-90 active:scale-95"
            style={{ background: "var(--lw-primary)" }}
          >
            <Plus className="h-5 w-5" aria-hidden />
          </span>
          <span
            className="text-[11px] font-medium"
            style={{ color: "var(--lw-primary)" }}
          >
            New
          </span>
        </button>

        {/* Ask AI */}
        <button
          type="button"
          className="flex flex-col items-center gap-1 px-4 py-1"
          aria-label="Ask AI (coming soon)"
          disabled
        >
          <Sparkles
            className="h-5 w-5 opacity-40"
            style={{ color: "var(--lw-primary)" }}
            aria-hidden
          />
          <span
            className="text-[11px] font-medium opacity-40"
            style={{ color: "var(--lw-text-muted)" }}
          >
            Ask AI
          </span>
        </button>
      </div>
    </nav>
  );
}
