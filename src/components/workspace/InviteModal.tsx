"use client";

import { useState, useEffect } from "react";
import { X, Copy, Check, Mail, Send, Users } from "lucide-react";

type InviteModalProps = {
  open: boolean;
  onClose: () => void;
  workspaceId: string;
};

type Member = {
  name: string;
  email: string;
  role: "owner" | "editor" | "viewer";
  initials: string;
  color: string;
};

// Seed members list for display
const INITIAL_MEMBERS: Member[] = [
  { name: "You", email: "you@example.com", role: "owner", initials: "YO", color: "var(--lw-primary, #1B4FD8)" },
  { name: "Alex K.", email: "alex@example.com", role: "editor", initials: "AK", color: "#3B82F6" },
  { name: "Maria J.", email: "maria@example.com", role: "editor", initials: "MJ", color: "#10B981" },
];

export function InviteModal({ open, onClose, workspaceId }: InviteModalProps) {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [inviteSent, setInviteSent] = useState(false);

  // Reset states when modal is opened/closed
  useEffect(() => {
    if (!open) {
      setCopied(false);
      setEmailInput("");
      setInviteSent(false);
    }
  }, [open]);

  // Handle ESC key to close
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const inviteUrl = typeof window !== "undefined"
    ? `${window.location.origin}/workspace/${workspaceId}`
    : `https://liquidwords.app/workspace/${workspaceId}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    // Simulate sending invite
    setInviteSent(true);
    
    // Add to simulated list
    const namePart = emailInput.split("@")[0];
    const newMember: Member = {
      name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
      email: emailInput,
      role: "editor",
      initials: namePart.slice(0, 2).toUpperCase(),
      color: "#F59E0B", // amber for newly invited
    };

    setTimeout(() => {
      setMembers((prev) => [...prev, newMember]);
      setEmailInput("");
      setInviteSent(false);
      alert(`Simulated invitation email successfully sent to ${emailInput}!`);
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200"
      style={{ background: "var(--lw-modal-overlay, rgba(15,23,42,0.5))" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-[480px] rounded-2xl border p-5 shadow-2xl transition-all duration-300 animate-scale-in"
        style={{
          background: "var(--lw-card-bg, #FFFFFF)",
          borderColor: "var(--lw-card-border, #E2E8F0)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        }}
      >
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between border-b pb-3 mb-4" style={{ borderColor: "var(--lw-card-border, #E2E8F0)" }}>
          <div className="flex items-center gap-2">
            <Users className="h-4.5 w-4.5" style={{ color: "var(--lw-primary, #1B4FD8)" }} />
            <h3 className="text-sm font-semibold" style={{ color: "var(--lw-text-primary, #0F172A)" }}>
              Invite to workspace
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-slate-100"
            style={{ color: "var(--lw-text-secondary, #64748B)" }}
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ── Content ────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          
          {/* Copy link row */}
          <div>
            <label className="block text-[11px] font-bold tracking-wide mb-1.5 uppercase" style={{ color: "var(--lw-text-muted, #94A3B8)" }}>
              SHARE WORKSPACE LINK
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={inviteUrl}
                className="flex-1 rounded-lg border px-3 py-1.5 text-xs select-all focus:outline-none"
                style={{
                  background: "var(--lw-input-bg, #F8FAFC)",
                  borderColor: "var(--lw-input-border, #E2E8F0)",
                  color: "var(--lw-text-secondary, #64748B)",
                }}
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex h-[32px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white transition-all duration-150 active:scale-95 cursor-pointer"
                style={{ background: "var(--lw-primary, #1B4FD8)" }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Email invite row */}
          <form onSubmit={handleSendInvite}>
            <label className="block text-[11px] font-bold tracking-wide mb-1.5 uppercase" style={{ color: "var(--lw-text-muted, #94A3B8)" }}>
              INVITE BY EMAIL
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 opacity-40" style={{ color: "var(--lw-text-secondary, #64748B)" }} />
                <input
                  type="email"
                  required
                  placeholder="collaborator@example.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  disabled={inviteSent}
                  className="w-full rounded-lg border pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2"
                  style={{
                    background: "var(--lw-input-bg, #F8FAFC)",
                    borderColor: "var(--lw-input-border, #E2E8F0)",
                    color: "var(--lw-text-primary, #0F172A)",
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={inviteSent || !emailInput.trim()}
                className="flex h-[32px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white transition-all duration-150 active:scale-95 disabled:opacity-45 cursor-pointer"
                style={{ background: "var(--lw-primary, #1B4FD8)" }}
              >
                <Send className="h-3 w-3" />
                <span>Invite</span>
              </button>
            </div>
          </form>

          {/* Current members list */}
          <div>
            <label className="block text-[11px] font-bold tracking-wide mb-2 uppercase" style={{ color: "var(--lw-text-muted, #94A3B8)" }}>
              COLLABORATORS ({members.length})
            </label>
            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
              {members.map((m) => (
                <div
                  key={m.email}
                  className="flex items-center justify-between rounded-xl border p-2 text-xs"
                  style={{
                    background: "var(--lw-input-bg, #F8FAFC)",
                    borderColor: "var(--lw-card-border, #E2E8F0)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    {/* Avatar circle */}
                    <div
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white"
                      style={{ background: m.color }}
                    >
                      {m.initials}
                    </div>
                    {/* Info */}
                    <div className="flex flex-col">
                      <span className="font-semibold" style={{ color: "var(--lw-text-primary, #0F172A)" }}>{m.name}</span>
                      <span className="text-[10px]" style={{ color: "var(--lw-text-secondary, #64748B)" }}>{m.email}</span>
                    </div>
                  </div>
                  {/* Role badge */}
                  <span
                    className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                    style={{
                      background:
                        m.role === "owner"
                          ? "rgba(27,79,216,0.1)"
                          : "rgba(16,185,129,0.1)",
                      color:
                        m.role === "owner"
                          ? "var(--lw-primary, #1B4FD8)"
                          : "#10B981",
                    }}
                  >
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
