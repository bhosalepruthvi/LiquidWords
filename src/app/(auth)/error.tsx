"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="text-center">
      <h2 className="text-lg font-semibold text-lw-main">Sign-in error</h2>
      <p className="mt-2 text-sm text-red-600">
        {error.message || "Could not load this page."}
      </p>
      <div className="mt-6 flex flex-col gap-2">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-lw-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          Try again
        </button>
        <Link href="/login" className="text-sm text-lw-primary hover:underline">
          Back to login
        </Link>
      </div>
    </div>
  );
}
