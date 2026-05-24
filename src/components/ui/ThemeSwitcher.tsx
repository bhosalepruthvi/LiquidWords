"use client";

import { Check, Moon, Sun, Leaf } from "lucide-react";
import { useTheme } from "@/lib/theme/ThemeContext";
import { THEMES, THEME_NAMES, type ThemeName } from "@/lib/theme/themes";

// ── Per-theme metadata ───────────────────────────────────────────────────────

const THEME_META: Record<
  ThemeName,
  { description: string; tag: string; Icon: React.ElementType }
> = {
  "Clean Light": {
    description: "Bright and focused — ideal for daytime research sessions",
    tag: "Light",
    Icon: Sun,
  },
  "Dark Pro": {
    description: "Low-glare navy workspace built for long reading sessions",
    tag: "Dark",
    Icon: Moon,
  },
  "Warm Minimal": {
    description: "Cream & amber tones for a calm, focused reading experience",
    tag: "Warm",
    Icon: Leaf,
  },
};

// ── Mini colour-swatch preview ───────────────────────────────────────────────

function ThemePreview({ vars }: { vars: Record<string, string> }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-lw-border">
      {/* Nav strip */}
      <div
        className="flex h-5 items-center gap-1 px-2"
        style={{ backgroundColor: vars["--color-nav-bg"] }}
      >
        <span className="h-1.5 w-1.5 rounded-full opacity-60" style={{ backgroundColor: vars["--color-nav-text"] }} />
        <span className="h-1 w-8 rounded-full opacity-40" style={{ backgroundColor: vars["--color-nav-text"] }} />
        <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ backgroundColor: vars["--color-accent"] }} />
      </div>

      {/* Body — sidebar + canvas + note bubble */}
      <div className="flex h-12">
        {/* Sidebar */}
        <div
          className="flex w-8 flex-col gap-1 p-1.5"
          style={{ backgroundColor: vars["--color-sidebar-bg"] }}
        >
          <div className="h-1 w-full rounded-full" style={{ backgroundColor: vars["--color-border"] }} />
          <div className="h-1 w-3/4 rounded-full" style={{ backgroundColor: vars["--color-primary"], opacity: 0.7 }} />
          <div className="h-1 w-full rounded-full" style={{ backgroundColor: vars["--color-border"] }} />
        </div>

        {/* Canvas */}
        <div
          className="relative flex-1 p-1.5"
          style={{ backgroundColor: vars["--color-canvas-bg"] }}
        >
          {/* PDF page mock */}
          <div
            className="absolute inset-x-2 top-1.5 bottom-1.5 rounded"
            style={{ backgroundColor: vars["--color-page-bg"] }}
          />
          {/* Bubble note */}
          <div
            className="absolute right-0.5 top-1 h-5 w-7 rounded"
            style={{
              backgroundColor: vars["--color-bubble-note"],
              border: `1px solid ${vars["--color-bubble-note-border"]}`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Main ThemeSwitcher ───────────────────────────────────────────────────────

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {THEME_NAMES.map((name) => {
        const vars = THEMES[name];
        const meta = THEME_META[name];
        const isActive = theme === name;
        const { Icon } = meta;

        return (
          <button
            key={name}
            type="button"
            onClick={() => setTheme(name)}
            aria-pressed={isActive}
            className={[
              "group relative flex flex-col gap-3 rounded-xl border-2 p-3 text-left outline-none",
              "transition-all duration-200",
              isActive
                ? "border-lw-primary shadow-lw-md ring-2 ring-lw-primary/20"
                : "border-lw-border bg-lw-surface-1 hover:border-lw-border-strong hover:shadow-lw-sm",
            ].join(" ")}
          >
            {/* Active checkmark */}
            {isActive && (
              <span
                className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full text-lw-inverse"
                style={{ backgroundColor: vars["--color-primary"] }}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            )}

            {/* Colour preview */}
            <ThemePreview vars={vars} />

            {/* Labels */}
            <div>
              <div className="flex items-center gap-1.5">
                <Icon
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: vars["--color-primary"] }}
                />
                <span className="text-[13px] font-semibold text-lw-main">{name}</span>
                <span
                  className="ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: vars["--color-primary-light"],
                    color: vars["--color-primary"],
                  }}
                >
                  {meta.tag}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-lw-muted">
                {meta.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
