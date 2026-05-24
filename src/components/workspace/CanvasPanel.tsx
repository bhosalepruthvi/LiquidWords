"use client";

import { useCallback, useRef, useState } from "react";
import type {
  Connection,
  ExcerptBubble as ExcerptBubbleType,
  NoteBubble,
} from "@/types/canvas";
import { ExcerptBubbleCard, NoteBubbleCard } from "./ExcerptBubble";
import { ConnectionLines } from "./ConnectionLines";
import { CanvasFloatingToolbar } from "./CanvasFloatingToolbar";
import { CollabCursor } from "./CollabCursor";

type CollaboratorData = {
  id: string;
  name: string;
  color: string;
  initials: string;
  active: boolean;
  x: number;
  y: number;
  lastActive: number;
};

type CanvasPanelProps = {
  excerpts: ExcerptBubbleType[];
  notes: NoteBubble[];
  connections: Connection[];
  collaborators: CollaboratorData[];
  onExcerptsChange: (excerpts: ExcerptBubbleType[]) => void;
  onNotesChange: (notes: NoteBubble[]) => void;
};

export function CanvasPanel({
  excerpts,
  notes,
  connections,
  collaborators,
  onExcerptsChange,
  onNotesChange,
}: CanvasPanelProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // ── Dragging logic ─────────────────────────────────────────────────────────
  const dragState = useRef<{
    id: string;
    type: "excerpt" | "note";
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handleDragStart = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();

      const excerpt = excerpts.find((b) => b.id === id);
      const note = notes.find((b) => b.id === id);
      const item = excerpt ?? note;
      if (!item) return;

      dragState.current = {
        id,
        type: excerpt ? "excerpt" : "note",
        startX: e.clientX,
        startY: e.clientY,
        origX: item.x,
        origY: item.y,
      };

      const onMove = (me: MouseEvent) => {
        if (!dragState.current) return;
        const dx = (me.clientX - dragState.current.startX) / zoom;
        const dy = (me.clientY - dragState.current.startY) / zoom;

        if (dragState.current.type === "excerpt") {
          onExcerptsChange(
            excerpts.map((b) =>
              b.id === id
                ? { ...b, x: dragState.current!.origX + dx, y: dragState.current!.origY + dy }
                : b,
            ),
          );
        } else {
          onNotesChange(
            notes.map((b) =>
              b.id === id
                ? { ...b, x: dragState.current!.origX + dx, y: dragState.current!.origY + dy }
                : b,
            ),
          );
        }
      };

      const onUp = () => {
        dragState.current = null;
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };

      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [excerpts, notes, zoom, onExcerptsChange, onNotesChange],
  );

  // ── Zoom controls ──────────────────────────────────────────────────────────
  const handleZoomIn  = () => setZoom((z) => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.3));
  const handleFit     = () => setZoom(1);

  const handleDelete = () => {
    if (!selectedId) return;
    onExcerptsChange(excerpts.filter((b) => b.id !== selectedId));
    onNotesChange(notes.filter((b) => b.id !== selectedId));
    setSelectedId(null);
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {/* ── Dot-grid canvas ──────────────────────────────────────────────── */}
      <div
        ref={canvasRef}
        className="relative flex-1 overflow-hidden"
        style={{ background: "var(--lw-canvas-bg)" }}
        onClick={(e) => {
          if (e.target === canvasRef.current) setSelectedId(null);
        }}
      >
        {/* Dot grid overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, var(--lw-canvas-dot) 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
          aria-hidden
        />

        {/* Zoomed inner content */}
        <div
          className="absolute inset-0 origin-top-left"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* SVG connections */}
          <ConnectionLines
            connections={connections}
            excerpts={excerpts}
            notes={notes}
          />

          {/* Excerpt bubbles */}
          {excerpts.map((b) => (
            <ExcerptBubbleCard
              key={b.id}
              bubble={b}
              onDragStart={handleDragStart}
              onSelect={setSelectedId}
              isSelected={selectedId === b.id}
            />
          ))}

          {/* Note bubbles */}
          {notes.map((b) => (
            <NoteBubbleCard
              key={b.id}
              bubble={b}
              onDragStart={handleDragStart}
              onSelect={setSelectedId}
              isSelected={selectedId === b.id}
            />
          ))}

          {/* Collaborator Cursors */}
          {collaborators.map((c) => (
            <CollabCursor
              key={c.id}
              name={c.name}
              color={c.color}
              x={c.x}
              y={c.y}
              lastActive={c.lastActive}
            />
          ))}
        </div>

        {/* Empty state hint */}
        {excerpts.length === 0 && notes.length === 0 && (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-40"
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-[14px] text-2xl"
              style={{ background: "var(--lw-primary-light)" }}
            >
              🗂
            </div>
            <p className="text-[13px] font-medium" style={{ color: "var(--lw-text-secondary)" }}>
              Drag excerpts from the PDF to start
            </p>
          </div>
        )}
      </div>

      {/* ── Floating toolbar (bottom center) ─────────────────────────────── */}
      <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
        <CanvasFloatingToolbar
          zoom={zoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFit={handleFit}
          onDelete={handleDelete}
          hasSelection={!!selectedId}
        />
      </div>
    </div>
  );
}
