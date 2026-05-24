"use client";

import type { Connection, ExcerptBubble, NoteBubble } from "@/types/canvas";

type ConnectionLinesProps = {
  connections: Connection[];
  excerpts: ExcerptBubble[];
  notes: NoteBubble[];
};

// Get center of a bubble (approximate)
function getBubbleCenter(
  id: string,
  excerpts: ExcerptBubble[],
  notes: NoteBubble[],
): { x: number; y: number } | null {
  const excerpt = excerpts.find((e) => e.id === id);
  if (excerpt) return { x: excerpt.x + 76, y: excerpt.y + 50 };
  const note = notes.find((n) => n.id === id);
  if (note) return { x: note.x + 76, y: note.y + 40 };
  return null;
}

export function ConnectionLines({
  connections,
  excerpts,
  notes,
}: ConnectionLinesProps) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 5 }}
      aria-hidden
    >
      <defs>
        <marker
          id="lw-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path
            d="M0,0 L10,5 L0,10 z"
            fill="var(--lw-primary)"
            opacity="0.5"
          />
        </marker>
      </defs>

      {connections.map((conn) => {
        const from = getBubbleCenter(conn.fromId, excerpts, notes);
        const to = getBubbleCenter(conn.toId, excerpts, notes);
        if (!from || !to) return null;

        // Curved bezier path
        const mx = (from.x + to.x) / 2;
        const my = Math.min(from.y, to.y) - 40;
        const d = `M ${from.x},${from.y} Q ${mx},${my} ${to.x},${to.y}`;

        return (
          <g key={conn.id}>
            <path
              d={d}
              fill="none"
              stroke="var(--lw-primary)"
              strokeOpacity="0.5"
              strokeWidth="2"
              strokeDasharray="5 3"
              markerEnd="url(#lw-arrow)"
            />
            {/* Invisible wider path for click target */}
            <path
              d={d}
              fill="none"
              stroke="transparent"
              strokeWidth="12"
              className="pointer-events-auto cursor-pointer"
            />
            {conn.label && (
              <text
                x={mx}
                y={my - 6}
                textAnchor="middle"
                fontSize="9"
                fill="var(--lw-text-muted)"
                style={{ fontFamily: "var(--font-inter), system-ui" }}
              >
                {conn.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
