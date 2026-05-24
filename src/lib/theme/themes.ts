export const THEME_STORAGE_KEY = "lw-theme";

export const THEME_NAMES = [
  "Clean Light",
  "Dark Pro",
  "Warm Minimal",
] as const;

export type ThemeName = (typeof THEME_NAMES)[number];

export const DEFAULT_THEME: ThemeName = "Clean Light";

// ─── Semantic design token names ─────────────────────────────────────────────
export const CSS_THEME_VARS = [
  // Brand / primary
  "--color-primary",
  "--color-primary-light",
  "--color-primary-border",
  "--color-primary-hover",

  // Navigation bar
  "--color-nav-bg",
  "--color-nav-text",
  "--color-nav-border",
  "--color-nav-item-hover",

  // Surface hierarchy (canvas → sidebar → card → page)
  "--color-canvas-bg",
  "--color-sidebar-bg",
  "--color-surface-1",   // elevated cards, modals
  "--color-surface-2",   // input backgrounds, secondary panels
  "--color-page-bg",     // white/lightest surface (PDF page)
  "--color-pdf-bg",      // PDF viewer area

  // Borders & dividers
  "--color-border",
  "--color-border-strong",
  "--color-border-focus",

  // Bottom bar / toolbar
  "--color-bottom-bar",
  "--color-bottom-bar-border",

  // Bubble notes / excerpts
  "--color-bubble-note",
  "--color-bubble-note-border",
  "--color-bubble-note-text",

  // Typography
  "--color-text-main",
  "--color-text-muted",
  "--color-text-placeholder",
  "--color-text-inverse",

  // Accent / interactive
  "--color-accent",
  "--color-accent-light",
  "--color-accent-border",

  // State colors
  "--color-success",
  "--color-success-light",
  "--color-warning",
  "--color-warning-light",
  "--color-danger",
  "--color-danger-light",

  // Selection / highlight
  "--color-selection",
  "--color-highlight-yellow",
  "--color-highlight-blue",
  "--color-highlight-green",
  "--color-highlight-pink",

  // Shadow tokens
  "--shadow-sm",
  "--shadow-md",
  "--shadow-lg",
  "--shadow-card",
  "--shadow-modal",

  // Overlay
  "--color-overlay",

  // Ring / focus
  "--ring-focus",
  "--ring-primary",

  // Transition timing
  "--transition-fast",
  "--transition-base",
  "--transition-slow",

  // Legacy aliases (keep for backward-compat with existing components)
  "--background",
  "--foreground",
] as const;

export type CssVarName = (typeof CSS_THEME_VARS)[number];
export type ThemeVariables = Record<CssVarName, string>;

// ─── Theme definitions ────────────────────────────────────────────────────────

export const THEMES: Record<ThemeName, ThemeVariables> = {
  // ── Clean Light ─────────────────────────────────────────────────────────────
  "Clean Light": {
    "--color-primary":        "#1B4FD8",
    "--color-primary-light":  "#EFF6FF",
    "--color-primary-border": "#BFDBFE",
    "--color-primary-hover":  "#1640B0",

    "--color-nav-bg":        "#1B4FD8",
    "--color-nav-text":      "#FFFFFF",
    "--color-nav-border":    "rgba(255,255,255,0.12)",
    "--color-nav-item-hover":"rgba(255,255,255,0.12)",

    "--color-canvas-bg":  "#F1F5F9",
    "--color-sidebar-bg": "#F8FAFC",
    "--color-surface-1":  "#FFFFFF",
    "--color-surface-2":  "#F8FAFC",
    "--color-page-bg":    "#FFFFFF",
    "--color-pdf-bg":     "#E8E8E4",

    "--color-border":       "#E2E8F0",
    "--color-border-strong":"#CBD5E1",
    "--color-border-focus": "#93C5FD",

    "--color-bottom-bar":        "#F8FAFC",
    "--color-bottom-bar-border": "#E2E8F0",

    "--color-bubble-note":       "#FEF9C3",
    "--color-bubble-note-border":"#FDE68A",
    "--color-bubble-note-text":  "#713F12",

    "--color-text-main":        "#0F172A",
    "--color-text-muted":       "#64748B",
    "--color-text-placeholder": "#94A3B8",
    "--color-text-inverse":     "#FFFFFF",

    "--color-accent":        "#0EA5E9",
    "--color-accent-light":  "#E0F2FE",
    "--color-accent-border": "#7DD3FC",

    "--color-success":       "#10B981",
    "--color-success-light": "#D1FAE5",
    "--color-warning":       "#F59E0B",
    "--color-warning-light": "#FEF3C7",
    "--color-danger":        "#EF4444",
    "--color-danger-light":  "#FEE2E2",

    "--color-selection":         "rgba(27,79,216,0.15)",
    "--color-highlight-yellow":  "rgba(251,191,36,0.35)",
    "--color-highlight-blue":    "rgba(14,165,233,0.25)",
    "--color-highlight-green":   "rgba(16,185,129,0.25)",
    "--color-highlight-pink":    "rgba(236,72,153,0.25)",

    "--shadow-sm":    "0 1px 2px rgba(0,0,0,0.06)",
    "--shadow-md":    "0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -1px rgba(0,0,0,0.05)",
    "--shadow-lg":    "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.04)",
    "--shadow-card":  "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)",
    "--shadow-modal": "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",

    "--color-overlay": "rgba(15,23,42,0.50)",

    "--ring-focus":   "0 0 0 3px rgba(27,79,216,0.25)",
    "--ring-primary": "0 0 0 2px #1B4FD8",

    "--transition-fast": "100ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-base": "200ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-slow": "350ms cubic-bezier(0.4, 0, 0.2, 1)",

    "--background": "#F1F5F9",
    "--foreground": "#0F172A",
  },

  // ── Dark Pro ─────────────────────────────────────────────────────────────────
  "Dark Pro": {
    "--color-primary":        "#818CF8",
    "--color-primary-light":  "#1E1B4B",
    "--color-primary-border": "#4338CA",
    "--color-primary-hover":  "#A5B4FC",

    "--color-nav-bg":        "#13131F",
    "--color-nav-text":      "#E2E8F0",
    "--color-nav-border":    "rgba(255,255,255,0.06)",
    "--color-nav-item-hover":"rgba(255,255,255,0.07)",

    "--color-canvas-bg":  "#0B0B14",
    "--color-sidebar-bg": "#111120",
    "--color-surface-1":  "#17172A",
    "--color-surface-2":  "#1C1C30",
    "--color-page-bg":    "#1A1A2E",
    "--color-pdf-bg":     "#101020",

    "--color-border":       "#252540",
    "--color-border-strong":"#363660",
    "--color-border-focus": "#6366F1",

    "--color-bottom-bar":        "#13131F",
    "--color-bottom-bar-border": "#252540",

    "--color-bubble-note":       "#1E1B4B",
    "--color-bubble-note-border":"#3730A3",
    "--color-bubble-note-text":  "#C7D2FE",

    "--color-text-main":        "#E2E8F0",
    "--color-text-muted":       "#8892A4",
    "--color-text-placeholder": "#4B5563",
    "--color-text-inverse":     "#0B0B14",

    "--color-accent":        "#6366F1",
    "--color-accent-light":  "#1E1B4B",
    "--color-accent-border": "#4338CA",

    "--color-success":       "#34D399",
    "--color-success-light": "rgba(52,211,153,0.12)",
    "--color-warning":       "#FBBF24",
    "--color-warning-light": "rgba(251,191,36,0.12)",
    "--color-danger":        "#F87171",
    "--color-danger-light":  "rgba(248,113,113,0.12)",

    "--color-selection":         "rgba(129,140,248,0.20)",
    "--color-highlight-yellow":  "rgba(251,191,36,0.28)",
    "--color-highlight-blue":    "rgba(99,102,241,0.30)",
    "--color-highlight-green":   "rgba(52,211,153,0.25)",
    "--color-highlight-pink":    "rgba(236,72,153,0.25)",

    "--shadow-sm":    "0 1px 2px rgba(0,0,0,0.4)",
    "--shadow-md":    "0 4px 6px -1px rgba(0,0,0,0.5), 0 2px 4px -1px rgba(0,0,0,0.3)",
    "--shadow-lg":    "0 10px 15px -3px rgba(0,0,0,0.6), 0 4px 6px -2px rgba(0,0,0,0.4)",
    "--shadow-card":  "0 1px 3px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.3)",
    "--shadow-modal": "0 20px 25px -5px rgba(0,0,0,0.7), 0 10px 10px -5px rgba(0,0,0,0.5)",

    "--color-overlay": "rgba(0,0,0,0.75)",

    "--ring-focus":   "0 0 0 3px rgba(129,140,248,0.30)",
    "--ring-primary": "0 0 0 2px #818CF8",

    "--transition-fast": "100ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-base": "200ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-slow": "350ms cubic-bezier(0.4, 0, 0.2, 1)",

    "--background": "#0B0B14",
    "--foreground": "#E2E8F0",
  },

  // ── Warm Minimal ─────────────────────────────────────────────────────────────
  "Warm Minimal": {
    "--color-primary":        "#7C3AED",
    "--color-primary-light":  "#F5F3FF",
    "--color-primary-border": "#C4B5FD",
    "--color-primary-hover":  "#6D28D9",

    "--color-nav-bg":        "#2D1B69",
    "--color-nav-text":      "#EDE9FE",
    "--color-nav-border":    "rgba(255,255,255,0.10)",
    "--color-nav-item-hover":"rgba(255,255,255,0.10)",

    "--color-canvas-bg":  "#FFFBEB",
    "--color-sidebar-bg": "#FEF9E7",
    "--color-surface-1":  "#FFFFFF",
    "--color-surface-2":  "#FEFCE8",
    "--color-page-bg":    "#FFFFFF",
    "--color-pdf-bg":     "#FAF7E8",

    "--color-border":       "#E5D58B",
    "--color-border-strong":"#D4A017",
    "--color-border-focus": "#A78BFA",

    "--color-bottom-bar":        "#FEF9E7",
    "--color-bottom-bar-border": "#FDE68A",

    "--color-bubble-note":       "#FEF3C7",
    "--color-bubble-note-border":"#FCD34D",
    "--color-bubble-note-text":  "#78350F",

    "--color-text-main":        "#1C1917",
    "--color-text-muted":       "#78716C",
    "--color-text-placeholder": "#A8A29E",
    "--color-text-inverse":     "#FFFFFF",

    "--color-accent":        "#D97706",
    "--color-accent-light":  "#FEF3C7",
    "--color-accent-border": "#FCD34D",

    "--color-success":       "#059669",
    "--color-success-light": "#D1FAE5",
    "--color-warning":       "#D97706",
    "--color-warning-light": "#FEF3C7",
    "--color-danger":        "#DC2626",
    "--color-danger-light":  "#FEE2E2",

    "--color-selection":         "rgba(124,58,237,0.15)",
    "--color-highlight-yellow":  "rgba(217,119,6,0.30)",
    "--color-highlight-blue":    "rgba(124,58,237,0.20)",
    "--color-highlight-green":   "rgba(5,150,105,0.20)",
    "--color-highlight-pink":    "rgba(219,39,119,0.20)",

    "--shadow-sm":    "0 1px 2px rgba(120,72,0,0.07)",
    "--shadow-md":    "0 4px 6px -1px rgba(120,72,0,0.09), 0 2px 4px -1px rgba(120,72,0,0.06)",
    "--shadow-lg":    "0 10px 15px -3px rgba(120,72,0,0.10), 0 4px 6px -2px rgba(120,72,0,0.06)",
    "--shadow-card":  "0 1px 3px rgba(120,72,0,0.09), 0 1px 2px rgba(120,72,0,0.06)",
    "--shadow-modal": "0 20px 25px -5px rgba(120,72,0,0.12), 0 10px 10px -5px rgba(120,72,0,0.06)",

    "--color-overlay": "rgba(28,25,23,0.55)",

    "--ring-focus":   "0 0 0 3px rgba(124,58,237,0.25)",
    "--ring-primary": "0 0 0 2px #7C3AED",

    "--transition-fast": "100ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-base": "200ms cubic-bezier(0.4, 0, 0.2, 1)",
    "--transition-slow": "350ms cubic-bezier(0.4, 0, 0.2, 1)",

    "--background": "#FFFBEB",
    "--foreground": "#1C1917",
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function isThemeName(value: string): value is ThemeName {
  return THEME_NAMES.includes(value as ThemeName);
}

export function applyThemeVariables(theme: ThemeName) {
  const vars = THEMES[theme];
  const root = document.documentElement;
  for (const key of CSS_THEME_VARS) {
    root.style.setProperty(key, vars[key]);
  }
  root.dataset.lwTheme = theme;
}
