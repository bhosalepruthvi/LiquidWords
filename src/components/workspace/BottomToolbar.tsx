"use client";

import { Type, Eraser, Pen, StickyNote, Sparkles } from "lucide-react";
import type { HighlightColor } from "@/types/canvas";

const COLOR_DOTS: { color: string; hex: string }[] = [
  { color: "yellow", hex: "#FEF08A" },
  { color: "green",  hex: "#BBF7D0" },
  { color: "blue",   hex: "#BAE6FD" },
  { color: "red",    hex: "#FCA5A5" },
  { color: "purple", hex: "#E9D5FF" },
  { color: "pink",   hex: "#FBCFE8" },
  { color: "gray",   hex: "#9CA3AF" },
  { color: "black",  hex: "#1F2937" },
];

type BottomToolbarProps = {
  activeColor: string;
  onColorChange: (c: string) => void;
  onNewNote: () => void;
  onAskAi: () => void;
};

export function BottomToolbar({
  activeColor,
  onColorChange,
  onNewNote,
  onAskAi,
}: BottomToolbarProps) {
  return (
    <footer
      className="flex h-[50px] shrink-0 items-center gap-1 px-3"
      style={{
        background: "var(--lw-bottom-bar-bg)",
        borderTop: "0.5px solid var(--lw-bottom-bar-border)",
      }}
      aria-label="Canvas toolbar"
    >
      {/* ── Drawing tools ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-0.5">
        <BottomBtn label="Text" Icon={Type} />
        <BottomBtn label="Pen" Icon={Pen} />
        <BottomBtn label="Eraser" Icon={Eraser} />
      </div>

      <Divider />

      {/* ── Color dots ────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1" role="group" aria-label="Highlight color">
        {COLOR_DOTS.map(({ color, hex }) => {
          const isActive = activeColor === color;
          return (
            <button
              key={color}
              type="button"
              id={`color-dot-${color}`}
              onClick={() => onColorChange(color)}
              aria-label={`${color} highlight`}
              aria-pressed={isActive}
              className="rounded-full transition-all duration-150 hover:scale-110 active:scale-95"
              style={{
                width: 22,
                height: 22,
                background: hex,
                border: isActive ? "2px solid white" : "1.5px solid rgba(0,0,0,0.12)",
                boxShadow: isActive
                  ? `0 0 0 2px ${hex}`
                  : undefined,
              }}
            />
          );
        })}
      </div>

      <Divider />

      {/* ── Action buttons ────────────────────────────────────────────────── */}
      <button
        type="button"
        id="bottom-new-note-btn"
        onClick={onNewNote}
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-all duration-150 hover:opacity-80"
        style={{ color: "var(--lw-bottom-bar-text)" }}
      >
        <StickyNote className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">New Note</span>
      </button>

      <button
        type="button"
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-all duration-150 hover:opacity-80"
        style={{ color: "var(--lw-bottom-bar-text)" }}
        aria-label="FingerDraw mode"
      >
        <Pen className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">FingerDraw</span>
      </button>

      {/* ── Ask AI (right) ────────────────────────────────────────────────── */}
      <button
        type="button"
        id="bottom-ask-ai-btn"
        onClick={onAskAi}
        className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95"
        style={{ background: "var(--lw-primary)" }}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Ask AI</span>
      </button>
    </footer>
  );
}

function Divider() {
  return (
    <span
      className="mx-1 h-5 w-px"
      style={{ background: "var(--lw-bottom-bar-border)" }}
    />
  );
}

function BottomBtn({
  label,
  Icon,
}: {
  label: string;
  Icon: React.ElementType;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-150 hover:opacity-70"
      style={{ color: "var(--lw-bottom-bar-text)" }}
    >
      <Icon className="h-[14px] w-[14px]" />
    </button>
  );
}
