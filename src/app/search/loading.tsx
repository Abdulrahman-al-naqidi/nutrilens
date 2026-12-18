export default function SearchLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10" aria-busy="true">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="mt-3 h-4 w-40 animate-pulse rounded bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="mt-6 h-14 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60" />
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
          />
        ))}
      </div>
    </div>
  );
}
