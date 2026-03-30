export default function Loading() {
  return (
    <main className="min-h-screen bg-[#03080d] px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-6xl animate-pulse space-y-5">
        <div className="h-8 w-40 rounded-md bg-white/10" />
        <div className="h-16 w-full max-w-4xl rounded-xl bg-white/10" />
        <div className="h-5 w-full max-w-2xl rounded-md bg-white/10" />
        <div className="grid grid-cols-1 gap-4 pt-6 md:grid-cols-3">
          <div className="h-28 rounded-xl bg-white/10" />
          <div className="h-28 rounded-xl bg-white/10" />
          <div className="h-28 rounded-xl bg-white/10" />
        </div>
      </div>
    </main>
  );
}
