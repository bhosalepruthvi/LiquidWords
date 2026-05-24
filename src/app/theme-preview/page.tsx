"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sun,
  Moon,
  Leaf,
  Sparkles,
  Settings,
  FileText,
  Folder,
  Star,
  Clock,
  LayoutDashboard,
  Plus,
  Search,
  Bell,
} from "lucide-react";

import { useTheme } from "@/lib/theme/ThemeContext";
import { THEME_NAMES, type ThemeName } from "@/lib/theme/themes";
import { SettingsModal } from "@/components/ui/SettingsModal";

const THEME_ICONS: Record<ThemeName, React.ElementType> = {
  "Clean Light": Sun,
  "Dark Pro": Moon,
  "Warm Minimal": Leaf,
};

// ── Component preview samples ─────────────────────────────────────────────────

function ButtonShowcase() {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Buttons &amp; Actions
      </h2>
      <div className="flex flex-wrap gap-3">
        <button className="btn-primary">Primary</button>
        <button className="btn-secondary">Secondary</button>
        <button className="btn-primary flex items-center gap-2">
          <Sparkles className="h-4 w-4" /> Ask AI
        </button>
        <button
          disabled
          className="btn-primary cursor-not-allowed opacity-50"
        >
          Disabled
        </button>
        <button className="flex items-center gap-1.5 rounded-full border border-lw-border bg-lw-surface-1 px-4 py-2 text-sm text-lw-muted shadow-lw-sm transition-lw-fast hover:border-lw-border-strong hover:text-lw-main">
          <Plus className="h-3.5 w-3.5" />
          New Workspace
        </button>
      </div>
    </section>
  );
}

function InputShowcase() {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Form Inputs
      </h2>
      <div className="space-y-3 max-w-sm">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-lw-main">
            Workspace name
          </label>
          <input
            type="text"
            className="input-base"
            placeholder="e.g. Research Project"
          />
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-lw-muted" />
          <input
            type="search"
            className="input-base pl-9"
            placeholder="Search documents…"
          />
        </div>
        <textarea
          className="input-base resize-none"
          rows={3}
          placeholder="Add a note or annotation…"
        />
      </div>
    </section>
  );
}

function CardShowcase() {
  const cards = [
    { title: "Research Notes", docs: 12, updated: "2h ago" },
    { title: "Literature Review", docs: 8, updated: "Yesterday" },
    { title: "Draft Paper", docs: 5, updated: "3d ago" },
  ];
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Cards &amp; Surfaces
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((c, i) => (
          <div key={i} className="card p-4 transition-lw-base cursor-pointer">
            <div className="mb-3 flex items-start justify-between">
              <div className="rounded-lg bg-lw-primary-light p-2">
                <Folder className="h-4 w-4 text-lw-primary" />
              </div>
              <Star className="h-4 w-4 text-lw-muted opacity-40" />
            </div>
            <h3 className="font-medium text-lw-main">{c.title}</h3>
            <p className="mt-0.5 text-xs text-lw-muted">{c.docs} documents</p>
            <div className="mt-3 flex items-center gap-1 text-[11px] text-lw-muted">
              <Clock className="h-3 w-3" />
              {c.updated}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BubbleShowcase() {
  const excerpts = [
    "The quick brown fox jumps over the lazy dog…",
    "Text annotation creates a richer reading experience.",
  ];
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Excerpt Bubbles
      </h2>
      <div className="flex flex-wrap gap-3">
        {excerpts.map((text, i) => (
          <div key={i} className="bubble-note max-w-[280px] rounded-xl p-3 shadow-lw-sm">
            <p className="text-sm leading-relaxed">{text}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[10px] opacity-60">p.{i + 1} · Research Notes</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HighlightShowcase() {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Text Highlights
      </h2>
      <p className="text-sm leading-loose text-lw-main max-w-lg">
        LiquidWords lets you{" "}
        <mark className="highlight-yellow px-0.5">highlight key passages</mark>{" "}
        directly from PDFs, create{" "}
        <mark className="highlight-blue px-0.5">conceptual connections</mark>{" "}
        between documents, and build a{" "}
        <mark className="highlight-green px-0.5">knowledge graph</mark>{" "}
        from your research.{" "}
        <mark className="highlight-pink px-0.5">AI-powered synthesis</mark>{" "}
        ties it all together.
      </p>
    </section>
  );
}

function StatusShowcase() {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Status States
      </h2>
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg bg-lw-success-light px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-lw-success" />
          <span className="text-sm font-medium text-lw-success">Saved</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-lw-warning-light px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-lw-warning" />
          <span className="text-sm font-medium text-lw-warning">Processing</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-lw-danger-light px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-lw-danger" />
          <span className="text-sm font-medium text-lw-danger">Error</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-lw-primary-light px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-lw-primary" />
          <span className="text-sm font-medium text-lw-primary">Syncing</span>
        </div>
      </div>
    </section>
  );
}

function SidebarPreview() {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
        Navigation Preview
      </h2>
      <div className="flex overflow-hidden rounded-xl border border-lw-border shadow-lw-card" style={{ height: 220 }}>
        {/* Sidebar */}
        <aside className="flex w-40 shrink-0 flex-col border-r border-lw-border bg-lw-sidebar py-2">
          <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-wide text-lw-muted">
            Workspaces
          </p>
          <div className="nav-item active">
            <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
            All workspaces
          </div>
          <div className="nav-item">
            <Folder className="h-3.5 w-3.5 shrink-0" />
            Research
          </div>
          <div className="nav-item">
            <Folder className="h-3.5 w-3.5 shrink-0" />
            Literature
          </div>
          <div className="mt-auto px-3 pb-2">
            <button className="btn-primary w-full justify-center gap-1.5 py-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" /> New
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 overflow-hidden bg-lw-canvas p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-lw-main">My Workspaces</span>
            <div className="flex gap-1">
              <div className="flex h-6 items-center gap-1 rounded-md border border-lw-border bg-lw-surface-1 px-2">
                <Search className="h-3 w-3 text-lw-muted" />
                <span className="text-[10px] text-lw-muted">Search</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["Research", "Literature"].map((name) => (
              <div key={name} className="card p-2">
                <div className="mb-1.5 rounded bg-lw-primary-light p-1 w-fit">
                  <FileText className="h-3 w-3 text-lw-primary" />
                </div>
                <p className="text-[11px] font-medium text-lw-main">{name}</p>
                <p className="text-[10px] text-lw-muted">4 docs</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-lw-canvas">
      {/* ── Top bar ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 border-b border-lw-border bg-lw-nav">
        <div className="flex h-[52px] items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg p-1.5 text-lw-nav-text/80 transition-lw-fast hover:bg-white/10"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <span className="text-sm font-semibold text-lw-nav-text">
              Theme Preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick theme switcher pill */}
            <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1">
              {THEME_NAMES.map((name) => {
                const Icon = THEME_ICONS[name];
                const isActive = theme === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setTheme(name)}
                    title={name}
                    className={[
                      "flex h-7 w-7 items-center justify-center rounded-full text-sm transition-lw-fast",
                      isActive
                        ? "bg-white text-lw-nav-bg shadow-lw-sm"
                        : "text-white/70 hover:bg-white/10 hover:text-white",
                    ].join(" ")}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="rounded-lg p-2 text-lw-nav-text/80 transition-lw-fast hover:bg-white/10"
              aria-label="Open settings"
            >
              <Settings className="h-5 w-5" />
            </button>

            <div className="relative">
              <Bell className="h-5 w-5 text-lw-nav-text/60" />
            </div>
          </div>
        </div>
      </header>

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        {/* Page title */}
        <div className="mb-8 animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-widest text-lw-accent">
            Design System
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-lw-main sm:text-3xl">
            Theme &amp; Token Showcase
          </h1>
          <p className="mt-2 text-sm text-lw-muted">
            Live preview of all design tokens across themes. Switch themes using
            the pill in the header or open Settings.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-lw-primary-border bg-lw-primary-light px-3 py-1.5">
            <span className="text-xs font-semibold text-lw-primary">
              Active: {theme}
            </span>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          <div className="animate-fade-up" style={{ animationDelay: "50ms" }}>
            <SidebarPreview />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
            <ButtonShowcase />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
            <InputShowcase />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
            <CardShowcase />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "250ms" }}>
            <BubbleShowcase />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "300ms" }}>
            <HighlightShowcase />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "350ms" }}>
            <StatusShowcase />
          </div>

          {/* Raw token grid */}
          <section className="animate-fade-up" style={{ animationDelay: "400ms" }}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-lw-muted">
              Full Token Palette
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Primary",         "--color-primary"],
                ["Primary Light",   "--color-primary-light"],
                ["Primary Border",  "--color-primary-border"],
                ["Nav BG",          "--color-nav-bg"],
                ["Canvas",          "--color-canvas-bg"],
                ["Sidebar",         "--color-sidebar-bg"],
                ["Surface 1",       "--color-surface-1"],
                ["Surface 2",       "--color-surface-2"],
                ["PDF BG",          "--color-pdf-bg"],
                ["Border",          "--color-border"],
                ["Border Strong",   "--color-border-strong"],
                ["Bottom Bar",      "--color-bottom-bar"],
                ["Bubble Note",     "--color-bubble-note"],
                ["Text Main",       "--color-text-main"],
                ["Text Muted",      "--color-text-muted"],
                ["Accent",          "--color-accent"],
                ["Success",         "--color-success"],
                ["Warning",         "--color-warning"],
                ["Danger",          "--color-danger"],
                ["Selection",       "--color-selection"],
              ].map(([label, cssVar]) => (
                <div key={cssVar} className="flex items-center gap-2 rounded-lg border border-lw-border bg-lw-surface-1 p-2 shadow-lw-sm">
                  <div
                    className="h-7 w-7 shrink-0 rounded-md border border-lw-border"
                    style={{ backgroundColor: `var(${cssVar})` }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-lw-main">{label}</p>
                    <p className="truncate text-[10px] text-lw-muted font-mono">{cssVar}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
