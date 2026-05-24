"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { supabase } from "@/lib/supabase/client";
import { generateAiResponse } from "@/lib/ai/claude";
import type { Citation } from "@/lib/ai/claude";
import { SourceSidebar } from "./SourceSidebar";
import { AIChatPanel } from "./AIChatPanel";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: Citation[];
};

type AIChatShellProps = {
  workspaceId: string;
  workspaceName: string;
  hideNavbar?: boolean;
};

// Seed documents to display in the sidebar
const MOCK_DOCS = [
  { id: "d1", name: "Paper A.pdf" },
  { id: "d2", name: "Paper B.pdf" },
];

export function AIChatShell({
  workspaceId,
  workspaceName,
  hideNavbar = false,
}: AIChatShellProps) {
  const router = useRouter();
  
  // State for AI sidebar & conversation
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeMode, setActiveMode] = useState<"ask" | "summarize" | "compare" | "gaps">("ask");
  const [isTyping, setIsTyping] = useState(false);
  const [usageCount, setUsageCount] = useState(3);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Auth check
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.replace("/login");
    });
  }, [router]);

  async function handleSendMessage(text: string) {
    if (isTyping) return;
    
    // Add user message
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      text,
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setSuggestions([]);

    try {
      // Call AI helper with context documents
      const response = await generateAiResponse(text, activeMode, MOCK_DOCS);
      
      // Add AI message
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: "assistant",
        text: response.text,
        citations: response.citations,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setSuggestions(response.suggestions);
      setUsageCount((prev) => Math.min(20, prev + 1));
    } catch (err) {
      console.error("Failed to generate AI response", err);
      // Fallback message
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai-error`,
        role: "assistant",
        text: "### Error\n\nI apologize, but I encountered an error communicating with the language model. Please try again.",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  }

  // Handle citation clicks: routes back to workspace detail with PDF parameters
  function handleCitationClick(citation: Citation) {
    router.push(`/workspace/${workspaceId}?doc=${citation.docId}&page=${citation.page}`);
  }

  return (
    <div
      className={`flex flex-col overflow-hidden ${hideNavbar ? "h-full w-full" : "h-screen"}`}
      style={{ background: "var(--lw-canvas-bg, #F1F5F9)" }}
    >
      {/* ── AI Navbar (48px) ──────────────────────────────────────────────── */}
      {!hideNavbar && (
        <header
          className="sticky top-0 z-30 flex h-[48px] shrink-0 items-center justify-between px-3 gap-2"
          style={{
            background: "var(--lw-nav-bg, #1B4FD8)",
            borderBottom: "0.5px solid var(--lw-sidebar-border, #E2E8F0)",
          }}
        >
          <div className="flex items-center gap-2">
            <Link
              href={`/workspace/${workspaceId}`}
              className="flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all duration-150 hover:bg-white/10"
              style={{ color: "var(--lw-nav-text, #FFFFFF)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Workspace</span>
            </Link>
            <span className="h-4 w-px bg-white/20" />
            <span
              className="hidden text-[11px] font-medium opacity-80 sm:inline"
              style={{ color: "var(--lw-nav-text, #FFFFFF)" }}
            >
              {workspaceName}
            </span>
          </div>

          {/* Title */}
          <div
            className="flex items-center gap-1.5 text-xs font-bold tracking-wide"
            style={{ color: "var(--lw-nav-text, #FFFFFF)" }}
          >
            <Sparkles className="h-4 w-4 text-indigo-200" />
            <span>LiquidWords AI</span>
          </div>

          {/* Doc badge right */}
          <div
            className="rounded-full px-2 py-0.5 text-[9px] font-semibold opacity-90"
            style={{
              background: "var(--lw-primary-light, #EFF6FF)",
              color: "var(--lw-primary, #1B4FD8)",
            }}
          >
            {MOCK_DOCS.length} docs loaded
          </div>
        </header>
      )}

      {/* ── Chat workspace (2 panel) ────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Source Sidebar */}
        <SourceSidebar
          documents={MOCK_DOCS}
          activeDocId={activeDocId}
          onSelectDoc={setActiveDocId}
          usageCount={usageCount}
        />

        {/* Horizontal Document Switcher Strip on Mobile */}
        <div
          className="flex md:hidden shrink-0 items-center gap-1.5 overflow-x-auto border-b p-2 scrollbar-none"
          style={{
            background: "var(--lw-bottom-bar-bg, #FEFCE8)",
            borderColor: "var(--lw-bottom-bar-border, #FDE68A)",
          }}
        >
          <button
            type="button"
            onClick={() => setActiveDocId(null)}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all duration-150 cursor-pointer"
            style={{
              background: activeDocId === null ? "var(--lw-primary, #3B82F6)" : "rgba(0,0,0,0.05)",
              color: activeDocId === null ? "#FFFFFF" : "var(--lw-bottom-bar-text, #78716C)",
            }}
          >
            All documents
          </button>
          {MOCK_DOCS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setActiveDocId(doc.id)}
              className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-all duration-150 cursor-pointer"
              style={{
                background: activeDocId === doc.id ? "var(--lw-primary, #3B82F6)" : "rgba(0,0,0,0.02)",
                color: activeDocId === doc.id ? "#FFFFFF" : "var(--lw-bottom-bar-text, #78716C)",
              }}
            >
              {doc.name}
            </button>
          ))}
        </div>

        {/* Chat Panel */}
        <AIChatPanel
          messages={messages}
          activeMode={activeMode}
          onChangeMode={setActiveMode}
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
          onCitationClick={handleCitationClick}
          suggestions={suggestions}
        />
      </div>
    </div>
  );
}
