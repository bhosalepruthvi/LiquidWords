"use client";

import { FilePlus, FileText } from "lucide-react";
import type { MockDocument } from "@/types/canvas";

type DocSidebarProps = {
  documents: MockDocument[];
  onAddDoc: () => void;
  onSelectDoc: (id: string) => void;
};

export function DocSidebar({ documents, onAddDoc, onSelectDoc }: DocSidebarProps) {
  return (
    <aside
      className="flex w-[88px] shrink-0 flex-col items-center gap-2 overflow-y-auto py-2"
      style={{
        background: "var(--lw-pdf-bg)",
        borderRight: "0.5px solid var(--lw-page-border)",
      }}
      aria-label="Document sidebar"
    >
      {/* Add Doc button */}
      <button
        type="button"
        id="doc-sidebar-add"
        onClick={onAddDoc}
        className="flex h-[80px] w-[64px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-[10px] font-medium transition-all duration-150 hover:opacity-80"
        style={{
          borderColor: "var(--lw-primary)",
          color: "var(--lw-primary)",
          background: "var(--lw-primary-light)",
        }}
        aria-label="Add document"
      >
        <FilePlus className="h-5 w-5" />
        Add Doc
      </button>

      {/* Document thumbnails */}
      {documents.map((doc, idx) => (
        <button
          key={doc.id}
          type="button"
          onClick={() => onSelectDoc(doc.id)}
          className="group relative flex h-[80px] w-[64px] shrink-0 flex-col items-start justify-start overflow-hidden rounded-lg transition-all duration-150 hover:scale-105"
          style={{
            background: "var(--lw-page-bg)",
            border: doc.active
              ? `2px solid var(--lw-primary)`
              : `1px solid var(--lw-page-border)`,
            boxShadow: doc.active
              ? `0 0 0 2px var(--lw-primary-light), var(--lw-card-shadow)`
              : "var(--lw-card-shadow)",
          }}
          title={doc.name}
          aria-label={doc.name}
          aria-pressed={doc.active}
        >
          {/* Mini doc content (mock lines) */}
          <div className="w-full flex-1 p-1.5 space-y-1">
            {[70, 55, 80, 45, 60, 40].map((w, i) => (
              <div
                key={i}
                className="h-[3px] rounded-full"
                style={{
                  width: `${w}%`,
                  background:
                    i === 1
                      ? "#FEF08A"
                      : i === 3
                      ? "#BAE6FD"
                      : "var(--lw-card-border)",
                }}
              />
            ))}
          </div>

          {/* Badge */}
          <span
            className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white"
            style={{ background: idx === 0 ? "#0EA5E9" : "#22C55E" }}
          >
            {idx + 1}
          </span>

          {/* Filename label */}
          <span
            className="w-full truncate px-1 pb-1 text-[8px] font-medium text-center"
            style={{ color: "var(--lw-text-muted)" }}
          >
            {doc.name.replace(/\.[^.]+$/, "")}
          </span>
        </button>
      ))}
    </aside>
  );
}
