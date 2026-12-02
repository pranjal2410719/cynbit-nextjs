"use client";

import { useEffect } from "react";
import { Icon, Link } from "@/components/ui";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <section className="px-2 pb-16 pt-32 sm:px-3">
      <div className="mx-auto max-w-xl text-center">
        <div className="font-headline text-[6rem] font-bold leading-none tracking-tighter text-ink/10 sm:text-[8rem]">
          500
        </div>
        <div className="mx-auto -mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-limepop shadow-xl">
          <Icon name="warning" className="text-2xl" />
        </div>
        <h1 className="mt-5 font-headline text-3xl font-bold tracking-tight">
          Something went off-track.
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-[13px] leading-relaxed text-ink/55">
          An unexpected error interrupted this view. You can retry the request or head back to the home page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-ink px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white transition hover:bg-skydeep"
          >
            Try again
          </button>
          <Link
            to="/"
            className="rounded-full border border-ink/15 bg-white px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest transition hover:border-ink"
          >
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
