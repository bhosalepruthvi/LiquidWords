import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-lw-canvas px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-lw-primary-border bg-lw-page p-8 shadow-xl">
        {children}
      </div>
    </div>
  );
}
