export default function SearchLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10" aria-busy="true">
<<<<<<< HEAD
      <div className="shimmer h-8 w-56 rounded-lg bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="shimmer mt-3 h-4 w-40 rounded bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="shimmer mt-6 h-14 rounded-2xl bg-slate-200/70 dark:bg-slate-800/60" />
=======
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="mt-3 h-4 w-40 animate-pulse rounded bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="mt-6 h-14 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60" />
>>>>>>> upstream/main
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
<<<<<<< HEAD
            style={{ "--i": i % 4 } as React.CSSProperties}
            className="shimmer pop h-64 rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
=======
            className="h-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
>>>>>>> upstream/main
          />
        ))}
      </div>
    </div>
  );
}
