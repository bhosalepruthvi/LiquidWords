import { ArrowRight, FileText, BookOpen, Microscope, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { formatRelativeTime } from "@/lib/formatRelativeTime";
import type { Workspace } from "@/types/workspace";

// ── Per-card color palette (cycles through workspaces) ───────────────────────
const CARD_PALETTES: {
  iconBg: string;
  iconColor: string;
  accent: string;
  Icon: LucideIcon;
}[] = [
  {
    iconBg: "var(--lw-primary-light)",
    iconColor: "var(--lw-primary)",
    accent: "var(--lw-primary)",
    Icon: FileText,
  },
  {
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
    accent: "#D97706",
    Icon: BookOpen,
  },
  {
    iconBg: "#F3E8FF",
    iconColor: "#9333EA",
    accent: "#9333EA",
    Icon: Microscope,
  },
];

type WorkspaceCardProps = {
  workspace: Workspace;
  userInitials: string;
  styleIndex?: number;
};

export function WorkspaceCard({
  workspace,
  userInitials,
  styleIndex = 0,
}: WorkspaceCardProps) {
  const palette = CARD_PALETTES[styleIndex % CARD_PALETTES.length];
  const { Icon } = palette;
  const docLabel =
    workspace.document_count === 1
      ? "1 doc"
      : `${workspace.document_count} docs`;

  return (
    <article
      className="group flex flex-col rounded-[14px] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lw-md"
      style={{
        background: "var(--lw-card-bg)",
        border: "0.5px solid var(--lw-card-border)",
        boxShadow: "var(--lw-card-shadow)",
      }}
    >
      {/* Icon box */}
      <div
        className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110"
        style={{ background: palette.iconBg }}
      >
        <Icon
          className="h-[18px] w-[18px]"
          style={{ color: palette.iconColor }}
        />
      </div>

      {/* Name */}
      <h3
        className="text-[13px] font-medium leading-snug"
        style={{ color: "var(--lw-text-primary)" }}
      >
        {workspace.name}
      </h3>

      {/* Meta */}
      <p
        className="mt-1 flex items-center gap-1.5 text-[11px]"
        style={{ color: "var(--lw-text-muted)" }}
      >
        <span>{docLabel}</span>
        <span
          className="inline-block h-[3px] w-[3px] rounded-full"
          style={{ background: "var(--lw-card-border)" }}
        />
        <span>{formatRelativeTime(workspace.updated_at)}</span>
      </p>

      {/* Footer */}
      <div
        className="mt-3 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--lw-card-border)" }}
      >
        {/* Collaborator avatar stack */}
        <div className="flex items-center">
          <div
            className="flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] text-[9px] font-semibold"
            style={{
              background: "var(--lw-primary-light)",
              color: "var(--lw-primary)",
              borderColor: "var(--lw-card-bg)",
            }}
            title="You"
          >
            {userInitials}
          </div>
        </div>

        {/* Open link */}
        <Link
          href={`/workspace/${workspace.id}`}
          className="flex items-center gap-0.5 text-[11px] font-semibold transition-all duration-150 hover:gap-1"
          style={{ color: palette.accent }}
          aria-label={`Open ${workspace.name}`}
        >
          Open
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </article>
  );
}
