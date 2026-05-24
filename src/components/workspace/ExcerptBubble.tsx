"use client";

import { GripHorizontal } from "lucide-react";
import type { ExcerptBubble as ExcerptBubbleType, NoteBubble } from "@/types/canvas";
import { HIGHLIGHT_PALETTES } from "@/types/canvas";

// ── Excerpt Bubble ────────────────────────────────────────────────────────────

type ExcerptBubbleProps = {
  bubble: ExcerptBubbleType;
  onDragStart: (e: React.MouseEvent, id: string) => void;
  onSelect: (id: string) => void;
  isSelected: boolean;
};

export function ExcerptBubbleCard({
  bubble,
  onDragStart,
  onSelect,
  isSelected,
}: ExcerptBubbleProps) {
  const palette = HIGHLIGHT_PALETTES[bubble.color];

  return (
    <div
      className="absolute select-none"
      style={{
        left: bubble.x,
        top: bubble.y,
        width: 152,
        zIndex: isSelected ? 20 : 10,
        cursor: "grab",
      }}
      onMouseDown={(e) => {
        onSelect(bubble.id);
        onDragStart(e, bubble.id);
      }}
    >
      <div
        className="rounded-[14px] p-2.5 transition-shadow duration-150"
        style={{
          background: palette.bg,
          border: `1px solid ${palette.border}`,
          boxShadow: isSelected
            ? `0 0 0 2px ${palette.border}, 0 4px 12px rgba(0,0,0,0.12)`
            : "var(--lw-card-shadow)",
        }}
      >
        {/* Source line */}
        <p
          className="mb-1 text-[8px] font-semibold leading-tight"
          style={{ color: palette.border }}
        >
          📄 {bubble.source}
        </p>

        {/* Excerpt text */}
        <p
          className="text-[9px] leading-[1.5]"
          style={{ color: palette.text }}
        >
          {bubble.text}
        </p>

        {/* Footer: tag + grip */}
        <div className="mt-2 flex items-center justify-between">
          {bubble.tag && (
            <span
              className="rounded-full px-1.5 py-0.5 text-[8px] font-semibold"
              style={{ background: palette.tag, color: palette.border }}
            >
              {bubble.tag}
            </span>
          )}
          <GripHorizontal
            className="ml-auto h-3 w-3 opacity-40"
            style={{ color: palette.text }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Note Bubble ───────────────────────────────────────────────────────────────

type NoteBubbleProps = {
  bubble: NoteBubble;
  onDragStart: (e: React.MouseEvent, id: string) => void;
  onSelect: (id: string) => void;
  isSelected: boolean;
};

export function NoteBubbleCard({
  bubble,
  onDragStart,
  onSelect,
  isSelected,
}: NoteBubbleProps) {
  return (
    <div
      className="absolute select-none"
      style={{
        left: bubble.x,
        top: bubble.y,
        width: 152,
        zIndex: isSelected ? 20 : 10,
        cursor: "grab",
      }}
      onMouseDown={(e) => {
        onSelect(bubble.id);
        onDragStart(e, bubble.id);
      }}
    >
      <div
        className="rounded-[14px] p-3 transition-shadow duration-150"
        style={{
          background: "var(--lw-bubble-note)",
          border: `1px solid var(--lw-bubble-note-border)`,
          boxShadow: isSelected
            ? `0 0 0 2px var(--lw-bubble-note-border), 0 4px 12px rgba(0,0,0,0.12)`
            : "var(--lw-card-shadow)",
        }}
      >
        {/* Header */}
        <p
          className="mb-1.5 text-[9px] font-semibold"
          style={{ color: "var(--lw-text-secondary)" }}
        >
          ✏ My note
        </p>
        {/* Body */}
        <p
          className="text-[9px] leading-relaxed"
          style={{ color: "var(--lw-text-primary)" }}
        >
          {bubble.text}
        </p>
        <div className="mt-2 flex justify-end">
          <GripHorizontal className="h-3 w-3 opacity-30" style={{ color: "var(--lw-text-muted)" }} />
        </div>
      </div>
    </div>
  );
}
