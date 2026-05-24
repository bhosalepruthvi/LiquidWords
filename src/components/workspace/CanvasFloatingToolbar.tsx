"use client";

import {
  Minus,
  MousePointer2,
  Move,
  Plus,
  Shrink,
  Trash2,
  Maximize2,
} from "lucide-react";

type CanvasFloatingToolbarProps = {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  onDelete: () => void;
  hasSelection: boolean;
};

export function CanvasFloatingToolbar({
  zoom,
  onZoomIn,
  onZoomOut,
  onFit,
  onDelete,
  hasSelection,
}: CanvasFloatingToolbarProps) {
  return (
    <div
      className="pointer-events-auto flex items-center gap-1 rounded-full px-3 py-1.5"
      style={{
        background: "var(--lw-card-bg)",
        border: "0.5px solid var(--lw-card-border)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* Pan */}
      <ToolBtn label="Pan" Icon={Move} />
      {/* Select */}
      <ToolBtn label="Select" Icon={MousePointer2} />

      <Divider />

      {/* Zoom out */}
      <ToolBtn label="Zoom out" Icon={Minus} onClick={onZoomOut} />

      {/* Zoom level */}
      <span
        className="min-w-[38px] text-center text-[11px] font-semibold tabular-nums"
        style={{ color: "var(--lw-text-primary)" }}
      >
        {Math.round(zoom * 100)}%
      </span>

      {/* Zoom in */}
      <ToolBtn label="Zoom in" Icon={Plus} onClick={onZoomIn} />

      {/* Fit */}
      <ToolBtn label="Fit to view" Icon={Maximize2} onClick={onFit} />

      <Divider />

      {/* Delete */}
      <ToolBtn
        label="Delete selected"
        Icon={Trash2}
        onClick={onDelete}
        disabled={!hasSelection}
        danger
      />
    </div>
  );
}

function Divider() {
  return (
    <span
      className="h-4 w-px mx-0.5"
      style={{ background: "var(--lw-card-border)" }}
    />
  );
}

function ToolBtn({
  label,
  Icon,
  onClick,
  disabled,
  danger,
}: {
  label: string;
  Icon: React.ElementType;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-7 w-7 items-center justify-center rounded-full transition-all duration-150 hover:opacity-80 disabled:opacity-30"
      style={{
        color: danger ? "var(--color-danger)" : "var(--lw-text-primary)",
      }}
    >
      <Icon className="h-[14px] w-[14px]" />
    </button>
  );
}
