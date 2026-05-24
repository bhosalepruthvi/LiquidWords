"use client";

import { Sparkles, User, FileText } from "lucide-react";
import type { Citation } from "@/lib/ai/claude";

type MessageProps = {
  role: "user" | "assistant";
  text: string;
  citations?: Citation[];
  onCitationClick?: (citation: Citation) => void;
};

export function AIMessage({
  role,
  text,
  citations = [],
  onCitationClick,
}: MessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex w-full flex-col gap-1.5 ${
        isUser ? "items-end" : "items-start"
      }`}
    >
      {/* ── Label Header ──────────────────────────────────────────────────── */}
      <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-slate-400 uppercase">
        {isUser ? (
          <>
            You
            <User className="h-2.5 w-2.5 opacity-60" />
          </>
        ) : (
          <>
            <Sparkles className="h-2.5 w-2.5 text-indigo-400" />
            LiquidWords AI
          </>
        )}
      </span>

      {/* ── Speech Bubble ────────────────────────────────────────────────── */}
      <div
        className={`max-w-[85%] border px-4 py-3 shadow-sm transition-all duration-150 sm:max-w-[70%] ${
          isUser
            ? "rounded-2xl rounded-br-sm text-white"
            : "rounded-2xl rounded-bl-sm font-mono text-[13px] leading-relaxed"
        }`}
        style={
          isUser
            ? {
                background: "var(--lw-primary, #3B82F6)",
                borderColor: "var(--lw-primary, #3B82F6)",
              }
            : {
                background: "var(--lw-card-bg, #FFFFFF)",
                borderColor: "var(--lw-card-border, #E2E8F0)",
                color: "var(--lw-text-primary, #0F172A)",
              }
        }
      >
        {/* Simple markdown parsing support for standard bold and lists */}
        <div className="whitespace-pre-wrap select-text">
          {text.split("\n").map((line, idx) => {
            // Header rendering (e.g. ### Title)
            if (line.startsWith("### ")) {
              return (
                <h4 key={idx} className="mb-2 mt-3 text-sm font-bold first:mt-0">
                  {line.replace("### ", "")}
                </h4>
              );
            }
            // List rendering (e.g. * Item or 1. Item)
            if (line.startsWith("* ") || line.startsWith("- ")) {
              return (
                <div key={idx} className="ml-3 mb-1.5 flex items-start gap-1.5">
                  <span className="mt-1 text-xs shrink-0 select-none">•</span>
                  <span>{line.substring(2)}</span>
                </div>
              );
            }
            if (/^\d+\.\s/.test(line)) {
              const numMatch = line.match(/^(\d+)\.\s(.*)/);
              if (numMatch) {
                return (
                  <div key={idx} className="ml-3 mb-1.5 flex items-start gap-1.5">
                    <span className="font-semibold text-xs text-slate-400 shrink-0 select-none">
                      {numMatch[1]}.
                    </span>
                    <span>{numMatch[2]}</span>
                  </div>
                );
              }
            }
            return (
              <p key={idx} className="mb-2 last:mb-0">
                {/* Parse bold constructs like **text** */}
                {line.split("**").map((part, pidx) =>
                  pidx % 2 === 1 ? (
                    <strong key={pidx} className="font-semibold" style={{ color: isUser ? "white" : "var(--lw-primary, #3B82F6)" }}>
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
            );
          })}
        </div>
      </div>

      {/* ── Citation Chips Row ───────────────────────────────────────────── */}
      {!isUser && citations.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {citations.map((c, i) => (
            <button
              key={`${c.docId}-${c.page}-${i}`}
              type="button"
              onClick={() => onCitationClick?.(c)}
              className="flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer"
              style={{
                background: "var(--lw-primary-light, #EFF6FF)",
                borderColor: "var(--lw-primary-border, #BFDBFE)",
                color: "var(--lw-primary, #1B4FD8)",
              }}
              title={`Jump to page ${c.page} in ${c.docName}`}
            >
              <FileText className="h-2.5 w-2.5 opacity-70" />
              <span>
                {c.docName} · p.{c.page}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
