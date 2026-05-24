/* Animated shimmer skeleton for workspace cards — spec: "gray-200 → gray-300 pulse animation" */

function ShimmerBox({ className }: { className: string }) {
  return (
    <div
      className={`animate-shimmer rounded ${className}`}
      style={{
        background:
          "linear-gradient(90deg, var(--lw-card-border) 25%, var(--lw-sidebar-border) 50%, var(--lw-card-border) 75%)",
        backgroundSize: "200% 100%",
      }}
    />
  );
}

export function WorkspaceSkeleton() {
  return (
    <div className="animate-fade-in">
      <ShimmerBox className="mb-4 h-3 w-14" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col rounded-[14px] p-4"
            style={{
              background: "var(--lw-card-bg)",
              border: "0.5px solid var(--lw-card-border)",
              boxShadow: "var(--lw-card-shadow)",
            }}
          >
            <ShimmerBox className="mb-3 h-9 w-9 rounded-lg" />
            <ShimmerBox className="h-3.5 w-2/3" />
            <ShimmerBox className="mt-2 h-2.5 w-1/2" />
            <div
              className="mt-3 flex items-center justify-between border-t pt-3"
              style={{ borderColor: "var(--lw-card-border)" }}
            >
              <ShimmerBox className="h-5 w-5 rounded-full" />
              <ShimmerBox className="h-2.5 w-12" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent docs skeleton */}
      <ShimmerBox className="mb-3 mt-10 h-3 w-28" />
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl p-3"
            style={{
              background: "var(--lw-card-bg)",
              border: "0.5px solid var(--lw-card-border)",
            }}
          >
            <ShimmerBox className="h-7 w-7 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-1.5">
              <ShimmerBox className="h-2.5 w-3/4" />
              <ShimmerBox className="h-2 w-1/2" />
            </div>
            <ShimmerBox className="h-2.5 w-14 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
