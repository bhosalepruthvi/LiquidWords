"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";

type CreateWorkspaceModalProps = {
  open: boolean;
  loading: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
};

export function CreateWorkspaceModal({
  open,
  loading,
  onClose,
  onCreate,
}: CreateWorkspaceModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Escape to close
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Prevent body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    /* ── Backdrop ─────────────────────────────────────────────────────────── */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-workspace-title"
      onClick={onClose}
    >
      {/* Blurred overlay */}
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: "var(--lw-modal-overlay)" }}
      />

      {/* ── Panel ──────────────────────────────────────────────────────────── */}
      <div
        className="relative z-10 w-full max-w-[400px] animate-scale-in rounded-[14px] p-6"
        style={{
          background: "var(--lw-card-bg)",
          border: "0.5px solid var(--lw-card-border)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="create-workspace-title"
            className="text-base font-semibold"
            style={{ color: "var(--lw-text-primary)" }}
          >
            New Workspace
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 transition-all duration-150 hover:opacity-70"
            style={{ color: "var(--lw-text-muted)" }}
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const name = inputRef.current?.value.trim();
            if (name) onCreate(name);
          }}
        >
          <label
            htmlFor="new-workspace-name"
            className="mb-1.5 block text-sm font-medium"
            style={{ color: "var(--lw-text-primary)" }}
          >
            Workspace name
          </label>
          <input
            ref={inputRef}
            id="new-workspace-name"
            type="text"
            required
            maxLength={80}
            placeholder="e.g. Thesis Research"
            className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all duration-150"
            style={{
              background: "var(--lw-input-bg)",
              border: "1px solid var(--lw-input-border)",
              color: "var(--lw-text-primary)",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "var(--lw-primary)";
              e.target.style.boxShadow = "var(--ring-focus)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "var(--lw-input-border)";
              e.target.style.boxShadow = "none";
            }}
          />

          {/* Footer buttons */}
          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 hover:opacity-80 disabled:opacity-40"
              style={{ color: "var(--lw-text-secondary)" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="create-workspace-submit"
              disabled={loading}
              className="rounded-lg px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
              style={{ background: "var(--lw-primary)" }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Creating…
                </span>
              ) : (
                "Create"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
