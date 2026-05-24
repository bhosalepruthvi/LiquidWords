import Link from "next/link";

import { AppShell } from "@/components";

export default function Home() {
  return (
    <AppShell className="flex flex-col items-center justify-center px-6">
      <main className="max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-lw-accent">
          Document research &amp; annotation
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-lw-main sm:text-5xl">
          LiquidWords
        </h1>
        <p className="mt-4 text-lg text-lw-muted">
          A LiquidText-inspired workspace for reading, linking, and annotating
          documents.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="w-full rounded-lg bg-lw-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 sm:w-auto"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="w-full rounded-lg border border-lw-bottom-bar-border bg-lw-page px-6 py-2.5 text-sm font-semibold text-lw-main hover:bg-lw-primary-light sm:w-auto"
          >
            Create account
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
