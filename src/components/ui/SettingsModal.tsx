"use client";

import { X, Palette, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";

type Tab = "appearance";

type SettingsModalProps = {
  open: boolean;
  onClose: () => void;
};

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const [activeTab] = useState<Tab>("appearance");

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Prevent body scroll when open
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
      aria-labelledby="settings-title"
      onClick={onClose}
    >
      {/* Blurred overlay */}
      <div className="absolute inset-0 bg-lw-overlay backdrop-blur-sm" />

      {/* ── Panel ──────────────────────────────────────────────────────────── */}
      <div
        className={[
          "relative z-10 flex max-h-[90vh] w-full max-w-2xl animate-scale-in flex-col",
          "overflow-hidden rounded-2xl border border-lw-border bg-lw-surface-1 shadow-lw-modal",
        ].join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between border-b border-lw-border px-6 py-4">
          <h2 id="settings-title" className="text-base font-semibold text-lw-main">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-lw-muted transition-lw-fast hover:bg-lw-surface-2 hover:text-lw-main"
            aria-label="Close settings"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ── Tab bar ────────────────────────────────────────────────────── */}
        <div className="flex border-b border-lw-border px-6">
          <button
            type="button"
            className={[
              "flex items-center gap-1.5 border-b-2 pb-3 pt-3 text-sm font-medium transition-lw-fast",
              activeTab === "appearance"
                ? "border-lw-primary text-lw-primary"
                : "border-transparent text-lw-muted hover:text-lw-main",
            ].join(" ")}
          >
            <Palette className="h-4 w-4" />
            Appearance
          </button>
        </div>

        {/* ── Content ────────────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === "appearance" && (
            <section className="space-y-5">
              {/* Theme picker */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-lw-main">Theme</h3>
                  <span className="flex items-center gap-1 text-[11px] text-lw-muted">
                    <Info className="h-3 w-3" />
                    Changes apply instantly
                  </span>
                </div>
                <p className="mb-4 text-xs text-lw-muted">
                  Choose a colour theme for the workspace. Your preference is
                  saved locally and applied across all sessions.
                </p>
                <ThemeSwitcher />
              </div>

              {/* Divider */}
              <div className="border-t border-lw-border" />

              {/* Token preview strip */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-lw-main">
                  Colour tokens preview
                </h3>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {[
                    { label: "Primary",  var: "--color-primary" },
                    { label: "Accent",   var: "--color-accent" },
                    { label: "Canvas",   var: "--color-canvas-bg" },
                    { label: "Sidebar",  var: "--color-sidebar-bg" },
                    { label: "Surface",  var: "--color-surface-1" },
                    { label: "Note",     var: "--color-bubble-note" },
                    { label: "Success",  var: "--color-success" },
                    { label: "Danger",   var: "--color-danger" },
                  ].map(({ label, var: cssVar }) => (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <div
                        className="h-8 w-full rounded-lg border border-lw-border shadow-lw-sm"
                        style={{ backgroundColor: `var(${cssVar})` }}
                      />
                      <span className="text-center text-[9px] text-lw-muted leading-tight">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* ── Footer ─────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-end border-t border-lw-border px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary px-5 py-2 text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
