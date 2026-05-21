import { AppShell } from "@/components";

export default function Home() {
  return (
    <AppShell className="flex flex-col items-center justify-center px-6">
      <main className="max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-sky-700">
          Document research &amp; annotation
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          LiquidWords
        </h1>
        <p className="mt-4 text-lg text-zinc-600">
          A LiquidText-inspired workspace for reading, linking, and annotating
          documents. This starter includes the full-stack folder layout—app
          routes, shared components, utilities, and API handlers.
        </p>
        <p className="mt-8 font-mono text-sm text-zinc-500">
          API health:{" "}
          <a href="/api/health" className="text-sky-700 hover:underline">
            /api/health
          </a>
        </p>
      </main>
    </AppShell>
  );
}
