"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#f4f7f7] px-4 text-[#0b1f24] antialiased">
        <div className="mx-auto max-w-md text-center">
          <div className="text-6xl font-bold tracking-tighter text-[#0b1f24]/15">500</div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Application error
          </h1>
          <p className="mt-2 text-sm text-[#0b1f24]/60">
            A critical error occurred while rendering the application.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-[#0b1f24] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
            >
              Reload view
            </button>
            <a
              href="/"
              className="rounded-full border border-[#0b1f24]/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#0b1f24]"
            >
              Return home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
