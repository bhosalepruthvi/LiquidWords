"use client";

import { Files, FileText } from "lucide-react";
import { useTheme } from "@/lib/theme/ThemeContext";

type SourceSidebarProps = {
  documents: { id: string; name: string }[];
  activeDocId: string | null;
  onSelectDoc: (id: string | null) => void;
  usageCount: number;
  maxUsage?: number;
};

// Sidebar background dark theme mapping
const THEME_SIDEBAR_BG = {
  "Clean Light": "#1E293B",
  "Dark Pro": "#16162A",
  "Warm Minimal": "#1C1917",
};

export function SourceSidebar({
  documents,
  activeDocId,
  onSelectDoc,
  usageCount,
  maxUsage = 20,
}: SourceSidebarProps) {
  const { theme } = useTheme();
  
  // Dynamic dark background for AI feel
  const sidebarBg = THEME_SIDEBAR_BG[theme] || THEME_SIDEBAR_BG["Clean Light"];
  
  return (
    <aside
      className="hidden md:flex h-full w-[160px] shrink-0 flex-col justify-between border-r p-3 text-slate-300"
      style={{
        background: sidebarBg,
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="flex flex-col gap-4">
        {/* Section Title */}
        <div className="text-[9px] font-bold tracking-wider text-slate-500 uppercase">
          SOURCES
        </div>

        {/* Source List */}
        <nav className="flex flex-col gap-1">
          {/* All documents button */}
          <button
            type="button"
            onClick={() => onSelectDoc(null)}
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-all duration-150"
            style={{
              background: activeDocId === null ? "rgba(255, 255, 255, 0.08)" : "transparent",
              color: activeDocId === null ? "var(--lw-primary, #3B82F6)" : "inherit",
            }}
          >
            <Files className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">All documents</span>
          </button>

          {/* Individual documents */}
          {documents.map((doc) => {
            const isActive = activeDocId === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => onSelectDoc(doc.id)}
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium transition-all duration-150 hover:bg-white/5"
                style={{
                  background: isActive ? "rgba(255, 255, 255, 0.06)" : "transparent",
                  color: isActive ? "#F8FAFC" : "rgba(255,255,255,0.65)",
                }}
              >
                <FileText className="h-3 w-3 shrink-0 opacity-70" />
                <span className="truncate">{doc.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Usage Meter */}
      <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
        <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 uppercase">
          <span style={{ color: "var(--lw-primary, #3B82F6)" }}>Free Plan</span>
        </div>
        <div className="mt-1 text-[10px] font-medium text-slate-300">
          {usageCount} / {maxUsage} queries
        </div>
        
        {/* Progress Bar */}
        <div className="mt-2 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-350 ease-out"
            style={{
              width: `${Math.min(100, (usageCount / maxUsage) * 100)}%`,
              background: "var(--lw-primary, #3B82F6)",
            }}
          />
        </div>
        
        <button
          type="button"
          onClick={() => alert("Upgrade to Pro feature coming soon!")}
          className="mt-2.5 block text-[9px] font-semibold text-slate-500 hover:text-slate-300 transition-colors uppercase cursor-pointer"
        >
          Upgrade to Pro
        </button>
      </div>
    </aside>
  );
}
