"use client";

import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Highlighter,
  ScissorsLineDashed,
  StickyNote,
} from "lucide-react";
import { useState, useEffect } from "react";
import type { HighlightColor, MockDocument, ExcerptBubble } from "@/types/canvas";
import { HIGHLIGHT_PALETTES } from "@/types/canvas";

type MockHighlight = {
  line: number;
  text: string;
  color: HighlightColor;
};

type PDFViewerPanelProps = {
  filename: string;
  totalPages: number;
  initialPage?: number;
  documents?: MockDocument[];
  onSelectDoc?: (id: string) => void;
  excerpts?: ExcerptBubble[];
  onJumpToExcerpt?: (id: string) => void;
  onSendToCanvas: (text: string, source: string, color: HighlightColor) => void;
};

// Mock text lines that simulate a PDF page
const MOCK_LINES = [
  "This study investigates the relationship between",
  "cognitive load and reading comprehension across",
  "different annotation strategies. Prior research has",
  "demonstrated that active reading techniques such as",
  "highlighting and marginalia significantly improve",
  "long-term retention of academic material.",
  "",
  "The experiment involved 120 undergraduate students",
  "divided into three groups: control (no annotation),",
  "digital highlighting only, and combined digital plus",
  "excerpt-canvas annotation. Results indicate that",
  "the combined approach yielded the highest recall",
  "scores at both 24-hour and one-week intervals.",
  "",
  "Furthermore, qualitative analysis of participant",
  "feedback revealed a strong preference for visual",
  "spatial organization of excerpts on a shared canvas,",
  "citing improved awareness of cross-document themes.",
];

const MOCK_HIGHLIGHTS: MockHighlight[] = [
  { line: 4, color: "yellow", text: "highlighting and marginalia significantly improve" },
  { line: 11, color: "blue",  text: "combined approach yielded the highest recall" },
  { line: 15, color: "green", text: "qualitative analysis of participant" },
];

export function PDFViewerPanel({
  filename,
  totalPages,
  initialPage = 1,
  documents = [],
  onSelectDoc,
  excerpts = [],
  onJumpToExcerpt,
  onSendToCanvas,
}: PDFViewerPanelProps) {
  const [page, setPage] = useState(initialPage);
  const [activeTool, setActiveTool] = useState<"highlight" | "note" | "excerpt" | null>(null);

  useEffect(() => {
    if (initialPage) {
      setPage(initialPage);
    }
  }, [initialPage]);

  return (
    <div
      className="flex w-full md:w-[42%] shrink-0 flex-col overflow-hidden"
      style={{
        background: "var(--lw-pdf-bg)",
        borderRight: "0.5px solid var(--lw-page-border)",
      }}
    >
      {/* ── Document Switcher Strip (Mobile only) ────────────────────────── */}
      {documents.length > 0 && (
        <div
          className="flex md:hidden shrink-0 items-center gap-1.5 overflow-x-auto border-b p-2 scrollbar-none"
          style={{
            background: "var(--lw-bottom-bar-bg)",
            borderColor: "var(--lw-page-border)",
          }}
        >
          {documents.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => onSelectDoc?.(doc.id)}
              className="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold transition-all duration-150 cursor-pointer"
              style={{
                borderColor: doc.active ? "var(--lw-primary)" : "var(--lw-page-border)",
                background: doc.active ? "var(--lw-primary-light)" : "var(--lw-page-bg)",
                color: doc.active ? "var(--lw-primary)" : "var(--lw-text-secondary)",
              }}
            >
              📄 {doc.name}
            </button>
          ))}
          <button
            type="button"
            className="flex shrink-0 items-center gap-1 rounded-full border border-dashed px-3 py-1 text-[10px] font-semibold cursor-pointer"
            style={{
              borderColor: "var(--lw-primary-border)",
              background: "var(--lw-primary-light)",
              color: "var(--lw-primary)",
            }}
            onClick={() => alert("Upload PDF feature coming soon!")}
          >
            + Add
          </button>
        </div>
      )}

      {/* ── Header bar (36px) ──────────────────────────────────────────────── */}
      <div
        className="flex h-[36px] shrink-0 items-center justify-between px-3"
        style={{
          background: "rgba(0,0,0,0.04)",
          borderBottom: "0.5px solid var(--lw-page-border)",
        }}
      >
        <div className="flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5" style={{ color: "var(--lw-text-muted)" }} />
          <span className="max-w-[140px] truncate text-[12px] font-medium" style={{ color: "var(--lw-text-primary)" }}>
            {filename}
          </span>
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="flex h-5 w-5 items-center justify-center rounded transition-all duration-150 hover:opacity-70 disabled:opacity-30"
            style={{ color: "var(--lw-text-secondary)" }}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="text-[11px] tabular-nums" style={{ color: "var(--lw-text-secondary)" }}>
            {page} / {totalPages}
          </span>
          <button
            type="button"
            aria-label="Next page"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="flex h-5 w-5 items-center justify-center rounded transition-all duration-150 hover:opacity-70 disabled:opacity-30"
            style={{ color: "var(--lw-text-secondary)" }}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* ── Viewer toolbar (32px) ─────────────────────────────────────────── */}
      <div
        className="flex h-[32px] shrink-0 items-center gap-1 px-2"
        style={{ borderBottom: "0.5px solid var(--lw-page-border)" }}
      >
        {[
          { id: "highlight" as const, label: "Highlight", Icon: Highlighter, tint: "rgba(254,240,138,0.5)" },
          { id: "note"      as const, label: "Note",      Icon: StickyNote,  tint: "rgba(186,230,253,0.5)" },
          { id: "excerpt"   as const, label: "Excerpt",   Icon: ScissorsLineDashed, tint: "transparent" },
        ].map(({ id, label, Icon, tint }) => (
          <button
            key={id}
            type="button"
            id={`pdf-tool-${id}`}
            onClick={() => setActiveTool((prev) => prev === id ? null : id)}
            aria-pressed={activeTool === id}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-all duration-150"
            style={{
              background: activeTool === id ? tint : "transparent",
              color: "var(--lw-text-secondary)",
              border: activeTool === id ? `1px solid var(--lw-page-border)` : "1px solid transparent",
            }}
          >
            <Icon className="h-3 w-3" />
            {label}
          </button>
        ))}
      </div>

      {/* ── PDF page (scrollable) ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        <div
          className="relative min-h-full rounded-[4px] pl-[42px] pr-4 pb-8 pt-4 shrink-0"
          style={{
            background: "var(--lw-page-bg)",
            border: "0.5px solid var(--lw-page-border)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          {/* Page content */}
          {MOCK_LINES.map((line, i) => {
            const lineNum = i + 1;
            const highlight = MOCK_HIGHLIGHTS.find((h) => h.line === i);
            const palette = highlight ? HIGHLIGHT_PALETTES[highlight.color] : null;

            return (
              <div key={i} className="group relative flex items-baseline gap-2">
                {/* Line number */}
                <span
                  className="absolute left-[-34px] w-[22px] text-right text-[8px] leading-5 select-none"
                  style={{ color: "var(--lw-text-muted)" }}
                >
                  {line ? lineNum : ""}
                </span>

                {/* Line text */}
                <p
                  className="relative w-full text-[12px] leading-5"
                  style={{ color: "var(--lw-text-primary)", minHeight: "20px" }}
                >
                  {highlight ? (
                    <span
                      className="relative"
                      style={{
                        background: palette!.bg,
                        borderLeft: `2.5px solid ${palette!.border}`,
                        paddingLeft: "4px",
                      }}
                    >
                      {line}
                      {/* Send to canvas arrow */}
                      <button
                        type="button"
                        onClick={() =>
                          onSendToCanvas(
                            highlight.text,
                            `${filename} · p.${page}`,
                            highlight.color,
                          )
                        }
                        className="absolute -right-[12px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-white text-[10px] font-bold shadow-sm transition-all duration-150 hover:scale-110 opacity-0 group-hover:opacity-100"
                        style={{ background: "var(--lw-primary)" }}
                        aria-label="Send to canvas"
                        title="Send to canvas"
                      >
                        →
                      </button>
                    </span>
                  ) : (
                    line
                  )}
                </p>
              </div>
            );
          })}
        </div>

        {/* Canvas Excerpts directory on mobile */}
        {excerpts.length > 0 && (
          <div className="mt-4 flex md:hidden flex-col gap-2 shrink-0">
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold tracking-wide uppercase" style={{ color: "var(--lw-text-secondary)" }}>
                Canvas excerpts ({excerpts.length})
              </span>
              <span className="text-[9px] opacity-65" style={{ color: "var(--lw-text-muted)" }}>
                (Tap to focus in Canvas)
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {excerpts.map((exc) => {
                const palette = HIGHLIGHT_PALETTES[exc.color] || HIGHLIGHT_PALETTES.yellow;
                return (
                  <div
                    key={exc.id}
                    onClick={() => onJumpToExcerpt?.(exc.id)}
                    className="flex flex-col rounded-xl border p-3 text-left cursor-pointer transition-all duration-150 hover:opacity-85 hover:scale-[1.01] active:scale-[0.99] shadow-sm"
                    style={{
                      background: palette.bg,
                      borderColor: palette.border,
                    }}
                  >
                    <span className="text-[8px] font-bold uppercase tracking-wider mb-1" style={{ color: palette.text }}>
                      {exc.source}
                    </span>
                    <p className="text-[10px] leading-relaxed select-text" style={{ color: "var(--lw-text-primary)" }}>
                      {exc.text}
                    </p>
                    {exc.tag && (
                      <span
                        className="mt-2 self-start rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider"
                        style={{
                          background: palette.tag,
                          color: palette.text,
                        }}
                      >
                        {exc.tag}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
