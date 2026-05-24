"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, LayoutGrid, Sparkles } from "lucide-react";

import { SettingsModal } from "@/components/ui/SettingsModal";
import { InviteModal } from "./InviteModal";
import { supabase } from "@/lib/supabase/client";
import type {
  Connection,
  ExcerptBubble,
  HighlightColor,
  MockDocument,
  NoteBubble,
  WorkspaceTool,
} from "@/types/canvas";
import { HIGHLIGHT_PALETTES } from "@/types/canvas";

import { WorkspaceNavbar } from "./WorkspaceNavbar";
import { DocSidebar } from "./DocSidebar";
import { PDFViewerPanel } from "./PDFViewerPanel";
import { CanvasPanel } from "./CanvasPanel";
import { BottomToolbar } from "./BottomToolbar";
import { AIChatShell } from "../ai/AIChatShell";

// ── Demo seed data ────────────────────────────────────────────────────────────

const SEED_EXCERPTS: ExcerptBubble[] = [
  {
    id: "e1",
    x: 40,
    y: 60,
    color: "yellow",
    source: "Paper A · p.4",
    text: "highlighting and marginalia significantly improve long-term retention of academic material.",
    tag: "Key finding",
  },
  {
    id: "e2",
    x: 230,
    y: 180,
    color: "blue",
    source: "Paper A · p.11",
    text: "combined approach yielded the highest recall scores at both 24-hour and one-week intervals.",
    tag: "Evidence",
  },
  {
    id: "e3",
    x: 420,
    y: 80,
    color: "green",
    source: "Paper B · p.3",
    text: "spatial organization of excerpts on a shared canvas improved cross-document theme awareness.",
    tag: "Insight",
  },
];

const SEED_NOTES: NoteBubble[] = [
  {
    id: "n1",
    x: 130,
    y: 290,
    text: "Compare with Smith (2021) findings on annotation density.",
  },
];

const SEED_CONNECTIONS: Connection[] = [
  { id: "c1", fromId: "e1", toId: "e2", label: "supports" },
  { id: "c2", fromId: "e2", toId: "e3" },
];

const MOCK_DOCS: MockDocument[] = [
  { id: "d1", name: "Paper A.pdf", pageCount: 14, active: true },
  { id: "d2", name: "Paper B.pdf", pageCount: 9,  active: false },
];

// ── Shell ─────────────────────────────────────────────────────────────────────

type WorkspaceShellProps = {
  workspaceId: string;
  workspaceName: string;
};

export function WorkspaceShell({ workspaceId, workspaceName }: WorkspaceShellProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const docParam = searchParams.get("doc");
  const pageParam = searchParams.get("page");

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<WorkspaceTool>("select");
  const [activeColor, setActiveColor] = useState("yellow");
  const [documents, setDocuments] = useState<MockDocument[]>(MOCK_DOCS);
  const [excerpts, setExcerpts] = useState<ExcerptBubble[]>(SEED_EXCERPTS);
  const [notes, setNotes]   = useState<NoteBubble[]>(SEED_NOTES);
  const [connections]       = useState<Connection[]>(SEED_CONNECTIONS);
  const [activeMobileTab, setActiveMobileTab] = useState<"document" | "canvas" | "ai">("document");

  function handleJumpToExcerpt(id: string) {
    setActiveMobileTab("canvas");
  }

  const [collaborators, setCollaborators] = useState([
    { id: "collab-1", name: "Alex K.", color: "#3B82F6", initials: "AK", active: true, x: 150, y: 120, lastActive: Date.now() },
    { id: "collab-2", name: "Maria J.", color: "#10B981", initials: "MJ", active: true, x: 340, y: 220, lastActive: Date.now() },
  ]);

  // Simulate smooth collaborator cursor movements on the canvas
  useEffect(() => {
    let tick = 0;
    const interval = setInterval(() => {
      tick += 0.04;
      setCollaborators((prev) =>
        prev.map((c, idx) => {
          const dx = idx === 0 ? Math.sin(tick) * 1.8 : Math.cos(tick) * 2.2;
          const dy = idx === 0 ? Math.cos(tick) * 1.5 : Math.sin(tick) * 1.8;
          return {
            ...c,
            x: Math.round(c.x + dx),
            y: Math.round(c.y + dy),
            lastActive: Date.now(),
          };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Sync active document from URL search parameters if provided
  useEffect(() => {
    if (docParam) {
      setDocuments((prev) =>
        prev.map((d) => ({ ...d, active: d.id === docParam }))
      );
    }
  }, [docParam]);

  // ── Auth guard ─────────────────────────────────────────────────────────────
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.replace("/login");
    });
  }, [router]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  function handleSendToCanvas(
    text: string,
    source: string,
    color: HighlightColor,
  ) {
    const newBubble: ExcerptBubble = {
      id: `e${Date.now()}`,
      x: 60 + Math.random() * 200,
      y: 60 + Math.random() * 200,
      text,
      source,
      color,
      tag: color.charAt(0).toUpperCase() + color.slice(1),
    };
    setExcerpts((prev) => [...prev, newBubble]);
  }

  function handleNewNote() {
    const newNote: NoteBubble = {
      id: `n${Date.now()}`,
      x: 60 + Math.random() * 300,
      y: 60 + Math.random() * 200,
      text: "New note — click to edit",
    };
    setNotes((prev) => [...prev, newNote]);
  }

  function handleSelectDoc(id: string) {
    setDocuments((prev) =>
      prev.map((d) => ({ ...d, active: d.id === id })),
    );
  }

  const activeDoc = documents.find((d) => d.active) ?? documents[0];

  return (
    <div
      className="flex h-screen flex-col overflow-hidden"
      style={{ background: "var(--lw-canvas-bg)" }}
    >
      {/* ── Workspace Navbar ──────────────────────────────────────────────── */}
      <WorkspaceNavbar
        workspaceName={workspaceName}
        docCount={documents.length}
        activeTool={activeTool}
        onToolChange={setActiveTool}
        onInvite={() => setInviteOpen(true)}
        onAskAi={() => router.push(`/workspace/${workspaceId}/ai`)}
        onOpenSettings={() => setSettingsOpen(true)}
        collaborators={collaborators}
      />

      {/* ── Mobile Navigation Tabs Bar ───────────────────────────────────── */}
      <nav
        className="flex md:hidden shrink-0 border-b p-0.5"
        style={{
          background: "var(--lw-bottom-bar-bg)",
          borderColor: "var(--lw-bottom-bar-border)",
        }}
      >
        {[
          { id: "document" as const, label: "Document", Icon: FileText },
          { id: "canvas"   as const, label: "Canvas",   Icon: LayoutGrid },
          { id: "ai"       as const, label: "AI",       Icon: Sparkles },
        ].map((tab) => {
          const isActive = activeMobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveMobileTab(tab.id)}
              className="flex flex-1 flex-col items-center justify-center py-1 transition-all duration-150 relative cursor-pointer"
              style={{
                color: isActive ? "var(--lw-primary)" : "var(--lw-text-secondary)",
              }}
            >
              <tab.Icon className="h-[14px] w-[14px] mb-0.5" />
              <span className="text-[10px] font-bold tracking-wide uppercase">{tab.label}</span>
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: "var(--lw-primary)" }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* ── 3-panel body ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Doc sidebar */}
        <div className="hidden md:block shrink-0">
          <DocSidebar
            documents={documents}
            onAddDoc={() => {}}
            onSelectDoc={handleSelectDoc}
          />
        </div>

        {/* PDF viewer */}
        <div className={`overflow-hidden w-full md:w-[42%] shrink-0 ${activeMobileTab === "document" ? "flex" : "hidden md:flex"}`}>
          <PDFViewerPanel
            filename={activeDoc?.name ?? "Document.pdf"}
            totalPages={activeDoc?.pageCount ?? 1}
            initialPage={pageParam ? parseInt(pageParam, 10) : 1}
            documents={documents}
            onSelectDoc={handleSelectDoc}
            excerpts={excerpts}
            onJumpToExcerpt={handleJumpToExcerpt}
            onSendToCanvas={handleSendToCanvas}
          />
        </div>

        {/* Canvas */}
        <div className={`overflow-hidden flex-1 ${activeMobileTab === "canvas" ? "flex" : "hidden md:flex"}`}>
          <CanvasPanel
            excerpts={excerpts}
            notes={notes}
            connections={connections}
            collaborators={collaborators}
            onExcerptsChange={setExcerpts}
            onNotesChange={setNotes}
          />
        </div>

        {/* AI Chat embedded on mobile */}
        <div className={`overflow-hidden flex-1 md:hidden ${activeMobileTab === "ai" ? "flex" : "hidden"}`}>
          <AIChatShell
            workspaceId={workspaceId}
            workspaceName={workspaceName}
            hideNavbar
          />
        </div>
      </div>

      {/* ── Bottom toolbar ────────────────────────────────────────────────── */}
      <BottomToolbar
        activeColor={activeColor}
        onColorChange={setActiveColor}
        onNewNote={handleNewNote}
        onAskAi={() => router.push(`/workspace/${workspaceId}/ai`)}
      />

      {/* ── Settings modal ────────────────────────────────────────────────── */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      {/* ── Invite modal ──────────────────────────────────────────────────── */}
      <InviteModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        workspaceId={workspaceId}
      />
    </div>
  );
}
