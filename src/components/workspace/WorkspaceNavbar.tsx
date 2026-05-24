"use client";

import {
  ArrowLeft,
  GripHorizontal,
  Highlighter,
  Link2,
  MousePointer2,
  Pen,
  StickyNote,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { WorkspaceTool } from "@/types/canvas";

type CollaboratorData = {
  name: string;
  color: string;
  initials: string;
  active: boolean;
};

type WorkspaceNavbarProps = {
  workspaceName: string;
  docCount: number;
  activeTool: WorkspaceTool;
  onToolChange: (t: WorkspaceTool) => void;
  onInvite: () => void;
  onAskAi: () => void;
  onOpenSettings: () => void;
  collaborators: CollaboratorData[];
};

const TOOLS: { id: WorkspaceTool; Icon: React.ElementType; label: string }[] = [
  { id: "select",    Icon: MousePointer2, label: "Select" },
  { id: "highlight", Icon: Highlighter,   label: "Highlight" },
  { id: "pen",       Icon: Pen,           label: "Pen" },
  { id: "link",      Icon: Link2,         label: "Link" },
  { id: "note",      Icon: StickyNote,    label: "Note" },
];

export function WorkspaceNavbar({
  workspaceName,
  docCount,
  activeTool,
  onToolChange,
  onInvite,
  onAskAi,
  collaborators,
}: WorkspaceNavbarProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-[48px] shrink-0 items-center justify-between px-3 gap-2"
      style={{
        background: "var(--lw-nav-bg)",
        borderBottom: "0.5px solid var(--lw-sidebar-border)",
      }}
    >
      {/* ── Left: back + workspace name ──────────────────────────────────── */}
      <div className="flex min-w-0 items-center gap-2">
        <Link
          href="/dashboard"
          className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-all duration-150 hover:bg-white/10"
          style={{ color: "var(--lw-nav-text)", opacity: 0.85 }}
          aria-label="Back to dashboard"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <span className="h-4 w-px opacity-20" style={{ background: "var(--lw-nav-text)" }} />

        <span
          className="max-w-[120px] truncate text-[14px] font-medium sm:max-w-[180px]"
          style={{ color: "var(--lw-nav-text)" }}
        >
          {workspaceName}
        </span>

        {/* Doc count badge */}
        <span
          className="hidden rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline-block"
          style={{
            background: "var(--lw-primary-light)",
            color: "var(--lw-primary)",
          }}
        >
          {docCount} {docCount === 1 ? "doc" : "docs"}
        </span>
      </div>

      {/* ── Center: tool buttons ─────────────────────────────────────────── */}
      <div className="flex items-center gap-0.5 rounded-xl p-1" style={{ background: "rgba(0,0,0,0.15)" }}>
        {TOOLS.map(({ id, Icon, label }, idx) => {
          const isActive = activeTool === id;
          return (
            <>
              <button
                key={id}
                type="button"
                id={`tool-${id}`}
                onClick={() => onToolChange(id)}
                title={label}
                aria-label={label}
                aria-pressed={isActive}
                className="flex h-[30px] w-[30px] items-center justify-center rounded-lg transition-all duration-150"
                style={
                  isActive
                    ? {
                        background: "var(--lw-primary-light)",
                        color: "var(--lw-primary)",
                      }
                    : {
                        color: "var(--lw-nav-text)",
                        opacity: 0.75,
                      }
                }
              >
                <Icon className="h-[15px] w-[15px]" />
              </button>
              {/* Divider after pen tool */}
              {idx === 2 && (
                <span
                  key="divider"
                  className="mx-1 h-4 w-px opacity-30"
                  style={{ background: "var(--lw-nav-text)" }}
                />
              )}
            </>
          );
        })}
      </div>

      {/* ── Right: collabs + invite + ask ai ─────────────────────────────── */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Collaborator avatars */}
        <div className="hidden items-center sm:flex">
          <div className="flex -space-x-1.5 overflow-hidden">
            {collaborators.slice(0, 3).map((c, i) => (
              <div
                key={c.initials}
                className="relative flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 text-[9px] font-bold text-white transition-all duration-150 hover:scale-105"
                style={{
                  background: c.color,
                  borderColor: "var(--lw-nav-bg, #1B4FD8)",
                  zIndex: 10 - i,
                }}
                title={`${c.name} (${c.active ? "online" : "offline"})`}
              >
                {c.initials}
                {/* Green online dot (bottom-right) */}
                {c.active && (
                  <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-green-400 border border-white" />
                )}
              </div>
            ))}
            
            {collaborators.length > 3 && (
              <div
                className="flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 text-[8px] font-bold text-white"
                style={{
                  background: "var(--lw-primary-light, #EFF6FF)",
                  borderColor: "var(--lw-nav-bg, #1B4FD8)",
                  color: "var(--lw-primary, #1B4FD8)",
                  zIndex: 0,
                }}
                title={`${collaborators.length - 3} more collaborators`}
              >
                +{collaborators.length - 3}
              </div>
            )}
          </div>
        </div>

        {/* Invite button */}
        <button
          type="button"
          id="workspace-invite-btn"
          onClick={onInvite}
          className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-medium transition-all duration-150 hover:opacity-90 sm:flex"
          style={{
            background: "var(--lw-primary-light)",
            color: "var(--lw-primary)",
          }}
        >
          <Users className="h-3.5 w-3.5" />
          Invite
        </button>

        {/* Ask AI button */}
        <button
          type="button"
          id="workspace-ask-ai-btn"
          onClick={onAskAi}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95"
          style={{ background: "var(--lw-primary)" }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      </div>
    </header>
  );
}
