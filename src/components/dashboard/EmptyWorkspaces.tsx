import { FolderOpen, Plus } from "lucide-react";

type EmptyWorkspacesProps = {
  onCreate: () => void;
};

export function EmptyWorkspaces({ onCreate }: EmptyWorkspacesProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-24 text-center animate-fade-up">
      {/* Icon */}
      <div
        className="flex h-16 w-16 items-center justify-center rounded-[20px]"
        style={{ background: "var(--lw-primary-light)" }}
      >
        <FolderOpen
          className="h-8 w-8"
          style={{ color: "var(--lw-primary)" }}
          strokeWidth={1.5}
          aria-hidden
        />
      </div>

      {/* Heading */}
      <h2
        className="mt-5 text-[18px] font-medium"
        style={{ color: "var(--lw-text-primary)" }}
      >
        No workspaces yet
      </h2>

      {/* Subtext */}
      <p
        className="mt-2 max-w-[280px] text-[14px] leading-relaxed"
        style={{ color: "var(--lw-text-secondary)" }}
      >
        Create a workspace to start researching
      </p>

      {/* CTA button */}
      <button
        type="button"
        id="empty-state-create-btn"
        onClick={onCreate}
        className="mt-8 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-lw-sm transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
        style={{ background: "var(--lw-primary)" }}
      >
        <Plus className="h-4 w-4" aria-hidden />
        Create your first workspace
      </button>
    </div>
  );
}
