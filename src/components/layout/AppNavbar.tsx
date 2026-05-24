"use client";

import { Settings, Sparkles, LogOut, ArrowLeft, Menu } from "lucide-react";
import Link from "next/link";

type AppNavbarProps = {
  displayName?: string;
  email?: string;
  variant?: "default" | "dashboard";
  showMenuButton?: boolean;
  onMenuClick?: () => void;
  onOpenSettings: () => void;
  onAskAi?: () => void;
  backHref?: string;
  backLabel?: string;
};

function getInitials(name: string, email: string) {
  if (name.trim()) {
    const parts = name.trim().split(/\s+/);
    return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
  }
  return email[0]?.toUpperCase() ?? "?";
}

export function AppNavbar({
  displayName = "",
  email = "",
  variant = "default",
  showMenuButton = false,
  onMenuClick,
  onOpenSettings,
  onAskAi,
  backHref,
  backLabel,
}: AppNavbarProps) {
  const initials = getInitials(displayName, email);

  return (
    <header
      className="sticky top-0 z-30 h-[52px]"
      style={{
        background: "var(--lw-nav-bg)",
        borderBottom: "0.5px solid var(--lw-sidebar-border)",
      }}
    >
      <div className="flex h-full items-center justify-between px-4 lg:px-5">
        {/* ── Left ─────────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          {showMenuButton && (
            <button
              type="button"
              onClick={onMenuClick}
              className="rounded-lg p-1.5 transition-all duration-150 hover:bg-white/10 lg:hidden"
              style={{ color: "var(--lw-nav-text)" }}
              aria-label="Open workspaces menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          {/* Back link */}
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium transition-all duration-150 hover:bg-white/10"
              style={{ color: "var(--lw-nav-text)", opacity: 0.85 }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {backLabel}
            </Link>
          )}

          {/* Logo */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 transition-opacity hover:opacity-90"
            aria-label="LiquidWords home"
          >
            {/* Blue dot logo */}
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full shadow-sm"
              style={{ background: "rgba(255,255,255,0.2)" }}
              aria-hidden
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <span
              className="text-[17px] font-semibold tracking-tight"
              style={{ color: "var(--lw-nav-text)" }}
            >
              LiquidWords
            </span>
          </Link>
        </div>

        {/* ── Right ────────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-1.5">
          {/* Ask AI pill */}
          {onAskAi && (
            <button
              type="button"
              id="nav-ask-ai-btn"
              onClick={onAskAi}
              className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:opacity-90 active:scale-95 sm:flex"
              style={{ background: "var(--lw-primary)" }}
              aria-label="Ask AI"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Ask AI
            </button>
          )}

          {/* User avatar */}
          {email && (
            <div
              className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
              style={{
                background: "var(--lw-primary-light)",
                color: "var(--lw-primary)",
                border: "1.5px solid rgba(255,255,255,0.25)",
              }}
              title={email}
              aria-label={`Logged in as ${displayName || email}`}
            >
              {initials}
            </div>
          )}

          {/* Settings gear */}
          <button
            type="button"
            id="nav-settings-btn"
            onClick={onOpenSettings}
            className="rounded-lg p-1.5 transition-all duration-150 hover:bg-white/10"
            style={{ color: "var(--lw-nav-text)", opacity: 0.85 }}
            aria-label="Open settings"
          >
            <Settings className="h-[18px] w-[18px]" />
          </button>

          {/* Sign out (non-dashboard) */}
          {variant !== "dashboard" && (
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm transition-all duration-150 hover:bg-white/10 sm:inline-flex"
                style={{ color: "var(--lw-nav-text)", opacity: 0.75 }}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
          )}
        </div>
      </div>
    </header>
  );
}
