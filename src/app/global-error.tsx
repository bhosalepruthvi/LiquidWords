"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-lw-canvas px-4 font-sans text-lw-main">
        <h1 className="text-2xl font-semibold text-lw-main">
          Application error
        </h1>
        <p className="mt-2 max-w-md text-center text-sm text-lw-muted">
          {error.message || "A critical error occurred."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-lw-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
