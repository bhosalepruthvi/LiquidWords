"use client";

import { FileText, FileType2 } from "lucide-react";
import { formatRelativeTime } from "@/lib/formatRelativeTime";

export type RecentDocument = {
  id: string;
  name: string;
  workspaceName: string;
  updatedAt: string;
  accent?: "red" | "primary" | "purple" | "green";
};

const ACCENT_STYLES: Record<
  string,
  { iconBg: string; iconColor: string; Icon: typeof FileText }
> = {
  red:     { iconBg: "#FEE2E2", iconColor: "#DC2626", Icon: FileType2 },
  primary: { iconBg: "var(--lw-primary-light)", iconColor: "var(--lw-primary)", Icon: FileText },
  purple:  { iconBg: "#F3E8FF", iconColor: "#9333EA", Icon: FileText },
  green:   { iconBg: "#DCFCE7", iconColor: "#16A34A", Icon: FileText },
};

type RecentDocumentsProps = {
  documents: RecentDocument[];
};

export function RecentDocuments({ documents }: RecentDocumentsProps) {
  return (
    <section className="mt-10" aria-label="Recent documents">
      <h2
        className="mb-3 text-[12px] font-medium uppercase tracking-wider"
        style={{ color: "var(--lw-text-muted)" }}
      >
        Recent documents
      </h2>

      {documents.length === 0 ? (
        <div
          className="rounded-xl border border-dashed px-4 py-8 text-center"
          style={{
            borderColor: "var(--lw-card-border)",
            background: "var(--lw-card-bg)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--lw-text-muted)" }}>
            No recent documents yet — open a workspace to add PDFs.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {documents.map((doc) => {
            const accent = ACCENT_STYLES[doc.accent ?? "primary"];
            const { Icon } = accent;
            return (
              <li
                key={doc.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 transition-all duration-150 hover:-translate-y-px"
                style={{
                  background: "var(--lw-card-bg)",
                  border: "0.5px solid var(--lw-card-border)",
                  boxShadow: "var(--lw-card-shadow)",
                }}
              >
                {/* File icon */}
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: accent.iconBg }}
                >
                  <Icon
                    className="h-3.5 w-3.5"
                    style={{ color: accent.iconColor }}
                  />
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-[12px] font-medium"
                    style={{ color: "var(--lw-text-primary)" }}
                  >
                    {doc.name}
                  </p>
                  <p
                    className="truncate text-[11px]"
                    style={{ color: "var(--lw-text-muted)" }}
                  >
                    {doc.workspaceName}
                  </p>
                </div>

                {/* Time */}
                <span
                  className="shrink-0 text-[11px]"
                  style={{ color: "var(--lw-text-muted)" }}
                >
                  {typeof doc.updatedAt === "string" &&
                  doc.updatedAt.includes("ago")
                    ? doc.updatedAt
                    : formatRelativeTime(doc.updatedAt)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
