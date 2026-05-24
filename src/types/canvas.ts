// ── Shared canvas types ───────────────────────────────────────────────────────

export type HighlightColor =
  | "yellow"
  | "blue"
  | "green"
  | "red"
  | "purple"
  | "pink";

export type ExcerptBubble = {
  id: string;
  x: number;
  y: number;
  text: string;
  source: string; // "DocName · p.N"
  color: HighlightColor;
  tag?: string;
};

export type NoteBubble = {
  id: string;
  x: number;
  y: number;
  text: string;
};

export type Connection = {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
};

export type WorkspaceTool =
  | "select"
  | "highlight"
  | "pen"
  | "link"
  | "note";

export type MockDocument = {
  id: string;
  name: string;
  pageCount: number;
  active: boolean;
};

// ── Highlight color palettes ─────────────────────────────────────────────────

export const HIGHLIGHT_PALETTES: Record<
  HighlightColor,
  { bg: string; border: string; text: string; tag: string }
> = {
  yellow: { bg: "#FEF9C3", border: "#EAB308", text: "#713F12", tag: "#FEFCE8" },
  blue:   { bg: "#E0F2FE", border: "#0EA5E9", text: "#0C4A6E", tag: "#EFF9FF" },
  green:  { bg: "#DCFCE7", border: "#22C55E", text: "#14532D", tag: "#F0FDF4" },
  red:    { bg: "#FEE2E2", border: "#EF4444", text: "#7F1D1D", tag: "#FFF5F5" },
  purple: { bg: "#F3E8FF", border: "#A855F7", text: "#581C87", tag: "#FAF5FF" },
  pink:   { bg: "#FCE7F3", border: "#EC4899", text: "#831843", tag: "#FFF0F9" },
};

// ── Collaborator colors ───────────────────────────────────────────────────────

export const COLLAB_COLORS = [
  "#3B82F6", // blue
  "#10B981", // green
  "#F59E0B", // amber
  "#EF4444", // red
  "#8B5CF6", // purple
];
