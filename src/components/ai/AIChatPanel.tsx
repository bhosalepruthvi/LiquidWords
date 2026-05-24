"use client";

import React, { useRef, useEffect, useState } from "react";
import { Send, Sparkles, AlertCircle } from "lucide-react";
import type { Citation } from "@/lib/ai/claude";
import { AIMessage } from "./AIMessage";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: Citation[];
};

type AIChatPanelProps = {
  messages: ChatMessage[];
  activeMode: "ask" | "summarize" | "compare" | "gaps";
  onChangeMode: (mode: "ask" | "summarize" | "compare" | "gaps") => void;
  onSendMessage: (text: string) => void;
  isTyping: boolean;
  onCitationClick: (citation: Citation) => void;
  suggestions: string[];
};

const MODE_TABS: { id: "ask" | "summarize" | "compare" | "gaps"; label: string }[] = [
  { id: "ask",       label: "Ask" },
  { id: "summarize", label: "Summarize" },
  { id: "compare",   label: "Compare" },
  { id: "gaps",      label: "Find gaps" },
];

export function AIChatPanel({
  messages,
  activeMode,
  onChangeMode,
  onSendMessage,
  isTyping,
  onCitationClick,
  suggestions,
}: AIChatPanelProps) {
  const [inputValue, setInputValue] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when messages list changes or typing state changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    onSendMessage(inputValue.trim());
    setInputValue("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <div
      className="flex h-full flex-1 flex-col overflow-hidden"
      style={{ background: "var(--lw-canvas-bg, #F1F5F9)" }}
    >
      {/* ── Mode Switcher Tab Bar ────────────────────────────────────────── */}
      <div
        className="flex shrink-0 items-center justify-center border-b px-4 py-2 gap-1.5"
        style={{
          background: "var(--lw-card-bg, #FFFFFF)",
          borderColor: "var(--lw-card-border, #E2E8F0)",
        }}
      >
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-0.5" style={{ background: "var(--lw-input-bg, #F8FAFC)" }}>
          {MODE_TABS.map((tab) => {
            const isActive = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeMode(tab.id)}
                className="rounded-lg px-3 py-1 text-xs font-semibold transition-all duration-150"
                style={
                  isActive
                    ? {
                        background: "var(--lw-primary, #1B4FD8)",
                        color: "#FFFFFF",
                      }
                    : {
                        color: "var(--lw-text-secondary, #64748B)",
                      }
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Messages Viewport ────────────────────────────────────────────── */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4 scroll-smooth"
      >
        {messages.length === 0 ? (
          /* ── Empty State ── */
          <div className="flex h-full flex-col items-center justify-center text-center gap-3 max-w-sm mx-auto select-none">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: "var(--lw-primary-light, #EFF6FF)",
                color: "var(--lw-primary, #1B4FD8)",
              }}
            >
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="text-sm font-semibold mt-1" style={{ color: "var(--lw-text-primary, #0F172A)" }}>
              Ask me anything about your documents
            </h3>
            <p className="text-xs" style={{ color: "var(--lw-text-secondary, #64748B)" }}>
              Extract insights, construct comparisons, or find theoretical gaps in your workspace papers instantly.
            </p>

            {/* Quick Action Suggested Pills */}
            <div className="mt-3 flex flex-col w-full gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onChangeMode("summarize");
                  onSendMessage("Summarize the workspace documents");
                }}
                className="w-full rounded-xl border py-2 text-xs font-medium transition-all duration-150 hover:bg-slate-50 cursor-pointer"
                style={{
                  background: "var(--lw-card-bg, #FFFFFF)",
                  borderColor: "var(--lw-card-border, #E2E8F0)",
                  color: "var(--lw-text-primary, #0F172A)",
                }}
              >
                Summarize this doc ↗
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeMode("ask");
                  onSendMessage("What are the key arguments regarding active reading retention?");
                }}
                className="w-full rounded-xl border py-2 text-xs font-medium transition-all duration-150 hover:bg-slate-50 cursor-pointer"
                style={{
                  background: "var(--lw-card-bg, #FFFFFF)",
                  borderColor: "var(--lw-card-border, #E2E8F0)",
                  color: "var(--lw-text-primary, #0F172A)",
                }}
              >
                Find key arguments ↗
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeMode("compare");
                  onSendMessage("Compare the sources in this workspace");
                }}
                className="w-full rounded-xl border py-2 text-xs font-medium transition-all duration-150 hover:bg-slate-50 cursor-pointer"
                style={{
                  background: "var(--lw-card-bg, #FFFFFF)",
                  borderColor: "var(--lw-card-border, #E2E8F0)",
                  color: "var(--lw-text-primary, #0F172A)",
                }}
              >
                Compare sources ↗
              </button>
            </div>
          </div>
        ) : (
          /* ── Chat Messages List ── */
          <div className="flex flex-col gap-5">
            {messages.map((msg) => (
              <AIMessage
                key={msg.id}
                role={msg.role}
                text={msg.text}
                citations={msg.citations}
                onCitationClick={onCitationClick}
              />
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex flex-col gap-1.5 items-start">
                <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-slate-400 uppercase">
                  <Sparkles className="h-2.5 w-2.5 text-indigo-400" />
                  LiquidWords AI
                </span>
                <div
                  className="flex items-center gap-1 border px-4 py-3 rounded-2xl rounded-bl-sm"
                  style={{
                    background: "var(--lw-card-bg, #FFFFFF)",
                    borderColor: "var(--lw-card-border, #E2E8F0)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Suggested Follow-Ups */}
            {!isTyping && suggestions.length > 0 && (
              <div className="flex flex-col gap-1.5 mt-2 animate-fade-in">
                <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">
                  SUGGESTED FOLLOW-UPS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => onSendMessage(s)}
                      className="rounded-full border px-3 py-1 text-[10px] font-medium transition-all duration-150 hover:opacity-85 active:scale-95 cursor-pointer"
                      style={{
                        background: "var(--lw-card-bg, #FFFFFF)",
                        borderColor: "var(--lw-card-border, #E2E8F0)",
                        color: "var(--lw-primary, #1B4FD8)",
                      }}
                    >
                      {s} ↗
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Input Row (bottom) ───────────────────────────────────────────── */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 border-t p-3"
        style={{
          background: "var(--lw-card-bg, #FFFFFF)",
          borderColor: "var(--lw-card-border, #E2E8F0)",
        }}
      >
        <div className="flex items-end gap-2 max-w-4xl mx-auto">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isTyping
                ? "AI is thinking..."
                : activeMode === "ask"
                ? "Ask a question about document content..."
                : `Ask to ${activeMode} documents...`
            }
            disabled={isTyping}
            rows={2}
            className="flex-1 resize-none rounded-xl border p-2 text-xs transition-all duration-150 focus:outline-none"
            style={{
              background: "var(--lw-input-bg, #F8FAFC)",
              borderColor: "var(--lw-input-border, #E2E8F0)",
              color: "var(--lw-text-primary, #0F172A)",
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-lg text-white transition-all duration-150 hover:opacity-90 active:scale-95 disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            style={{
              background: "var(--lw-primary, #1B4FD8)",
            }}
            aria-label="Send message"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
