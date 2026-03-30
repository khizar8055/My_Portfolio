"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#03080d] px-6 py-20 text-center md:px-10">
      <div className="max-w-xl rounded-2xl border border-rose-400/30 bg-rose-400/10 p-8 backdrop-blur-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-200">Portfolio Runtime Error</p>
        <h1 className="mt-2 text-3xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
          Something Unexpected Happened
        </h1>
        <p className="mt-3 text-sm text-rose-100/90">
          {error.message || "The page failed to render correctly. Please retry."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
