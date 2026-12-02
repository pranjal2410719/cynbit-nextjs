export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-24"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-ink/15" />
        <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-limepop shadow-lg">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-limepop border-t-transparent" />
        </span>
      </div>
      <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
        Loading
      </p>
    </div>
  );
}
