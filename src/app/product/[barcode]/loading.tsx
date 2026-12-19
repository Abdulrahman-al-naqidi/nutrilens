<<<<<<< HEAD
/** Barcode artwork wrapped around the loading cube (same look as the scan cinema). */
const CUBE_FACES = ["f1", "f2", "f3", "f4", "f5", "f6"] as const;
const CUBE_BARS = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1];

=======
>>>>>>> upstream/main
export default function ProductLoading() {
  return (
    <div
      role="status"
      aria-label="Loading product analysis"
<<<<<<< HEAD
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="shimmer h-4 w-56 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2.5">
          <div className="shimmer h-8 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="shimmer h-8 w-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#141C26]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative flex h-72 flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-slate-100 to-emerald-50/70 lg:col-span-4 dark:from-slate-800 dark:to-slate-900">
            <span className="stage-beam" aria-hidden="true" />
            <div className="cube-wrap relative z-10" aria-hidden="true">
              <div className="cube">
                {CUBE_FACES.map((face) => (
                  <div key={face} className={`face ${face}`}>
                    {CUBE_BARS.map((width, i) => (
                      <i
                        key={i}
                        className={i % 2 === 0 ? "k" : ""}
                        style={{ flexGrow: width, flexBasis: 0 }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="cube-shadow" />
            </div>
            <p className="relative z-10 mt-5 text-xs font-semibold tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              ANALYZING PRODUCT…
            </p>
          </div>

          <div className="space-y-4 lg:col-span-8">
            <div className="shimmer h-4 w-48 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="shimmer h-8 w-80 max-w-full rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="shimmer h-12 w-full rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="shimmer h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="shimmer h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="shimmer h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
=======
      className="mx-auto max-w-6xl animate-pulse px-4 py-8 sm:px-6"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="h-4 w-56 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2.5">
          <div className="h-8 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111827]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="h-72 rounded-2xl bg-slate-100 lg:col-span-4 dark:bg-slate-800/70" />
          <div className="space-y-4 lg:col-span-8">
            <div className="h-4 w-48 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-80 max-w-full rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-12 w-full rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
>>>>>>> upstream/main
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
<<<<<<< HEAD
        <div className="shimmer h-80 rounded-2xl border border-slate-200/70 bg-white/90 dark:border-slate-800 dark:bg-[#141C26]" />
        <div className="shimmer h-80 rounded-2xl border border-slate-200/70 bg-white/90 dark:border-slate-800 dark:bg-[#141C26]" />
      </div>
    </div>
  );
}
=======
        <div className="h-80 rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#111827]" />
        <div className="h-80 rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#111827]" />
      </div>
    </div>
  );
}
>>>>>>> upstream/main
