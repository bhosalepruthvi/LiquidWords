import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Legacy alias ──────────────────────────────────────────────────────
        background: "var(--background)",
        foreground: "var(--foreground)",

        // ── LiquidWords semantic tokens ────────────────────────────────────────
        lw: {
          // Brand / primary
          primary:        "var(--color-primary)",
          "primary-light":"var(--color-primary-light)",
          "primary-border":"var(--color-primary-border)",
          "primary-hover":"var(--color-primary-hover)",

          // Navigation
          nav:            "var(--color-nav-bg)",
          "nav-text":     "var(--color-nav-text)",
          "nav-border":   "var(--color-nav-border)",

          // Surface hierarchy
          canvas:   "var(--color-canvas-bg)",
          sidebar:  "var(--color-sidebar-bg)",
          "surface-1": "var(--color-surface-1)",
          "surface-2": "var(--color-surface-2)",
          page:     "var(--color-page-bg)",
          pdf:      "var(--color-pdf-bg)",

          // Borders
          border:         "var(--color-border)",
          "border-strong":"var(--color-border-strong)",
          "border-focus": "var(--color-border-focus)",

          // Bottom bar / toolbar
          bottom:         "var(--color-bottom-bar)",
          "bottom-border":"var(--color-bottom-bar-border)",
          // Keep old alias for backward compat
          "bottom-bar-border": "var(--color-bottom-bar-border)",

          // Bubble / excerpt notes
          note:            "var(--color-bubble-note)",
          "note-border":   "var(--color-bubble-note-border)",
          "note-text":     "var(--color-bubble-note-text)",

          // Typography
          main:        "var(--color-text-main)",
          muted:       "var(--color-text-muted)",
          placeholder: "var(--color-text-placeholder)",
          inverse:     "var(--color-text-inverse)",

          // Accent
          accent:        "var(--color-accent)",
          "accent-light":"var(--color-accent-light)",
          "accent-border":"var(--color-accent-border)",

          // Semantic states
          success:        "var(--color-success)",
          "success-light":"var(--color-success-light)",
          warning:        "var(--color-warning)",
          "warning-light":"var(--color-warning-light)",
          danger:         "var(--color-danger)",
          "danger-light": "var(--color-danger-light)",

          // Overlay
          overlay: "var(--color-overlay)",
        },
      },

      // ── Typography scale ────────────────────────────────────────────────────
      fontFamily: {
        // Design spec: Inter for headings + UI, JetBrains Mono for AI/code
        sans:       ["var(--font-inter)", "var(--font-geist-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono:       ["var(--font-jetbrains-mono)", "var(--font-geist-mono)", "ui-monospace", "monospace"],
        inter:      ["var(--font-inter)", "system-ui", "sans-serif"],
        jetbrains:  ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },

      // ── Border radius ────────────────────────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      // ── Animation ───────────────────────────────────────────────────────────
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-left": {
          from: { transform: "translateX(-100%)" },
          to:   { transform: "translateX(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to:   { transform: "translateX(0)" },
        },
        "slide-in-up": {
          from: { transform: "translateY(100%)" },
          to:   { transform: "translateY(0)" },
        },
        "shimmer": {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.5" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-in":         "fade-in 200ms ease-out both",
        "fade-up":         "fade-up 250ms cubic-bezier(0.4,0,0.2,1) both",
        "scale-in":        "scale-in 200ms cubic-bezier(0.4,0,0.2,1) both",
        "slide-in-left":   "slide-in-left 250ms cubic-bezier(0.4,0,0.2,1)",
        "slide-in-right":  "slide-in-right 250ms cubic-bezier(0.4,0,0.2,1)",
        "slide-in-up":     "slide-in-up 300ms cubic-bezier(0.4,0,0.2,1)",
        "shimmer":         "shimmer 2s linear infinite",
        "pulse-soft":      "pulse-soft 2s ease-in-out infinite",
        "spin-slow":       "spin-slow 3s linear infinite",
      },

      // ── Z-index scale ────────────────────────────────────────────────────────
      zIndex: {
        "60":  "60",
        "70":  "70",
        "80":  "80",
        "90":  "90",
        "100": "100",
      },
    },
  },
  plugins: [],
};

export default config;
