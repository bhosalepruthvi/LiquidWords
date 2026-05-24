"use client";

import { useEffect, useState } from "react";

type CollabCursorProps = {
  name: string;
  color: string;
  x: number;
  y: number;
  lastActive: number;
};

export function CollabCursor({
  name,
  color,
  x,
  y,
  lastActive,
}: CollabCursorProps) {
  const [visible, setVisible] = useState(true);

  // Fade out cursor if inactive for more than 3 seconds
  useEffect(() => {
    setVisible(true);

    const checkInactivity = () => {
      const elapsed = Date.now() - lastActive;
      if (elapsed > 3000) {
        setVisible(false);
      }
    };

    // Run every 500ms to check inactivity
    const interval = setInterval(checkInactivity, 500);

    return () => clearInterval(interval);
  }, [lastActive, x, y]);

  return (
    <div
      className="absolute pointer-events-none z-50 flex flex-col items-start gap-1 transition-all duration-300 ease-out"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: "translate(-2px, -2px)", // slightly offset so tip aligns perfectly with x, y
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
      }}
    >
      {/* ── Teardrop shaped pointer oriented towards the target ──────────────── */}
      <svg
        width="16"
        height="18"
        viewBox="0 0 16 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm filter"
      >
        <path
          d="M0.5 0.5V14.5L4.5 10.5H11.5L0.5 0.5Z"
          fill={color}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* ── User name floating tag below ────────────────────────────────────── */}
      <span
        className="rounded px-1.5 py-0.5 text-[8px] font-bold text-white shadow-sm whitespace-nowrap"
        style={{
          background: color,
          transform: "translate(4px, -2px)",
        }}
      >
        {name}
      </span>
    </div>
  );
}
