export default function ProductLoading() {
  return (
    <div
      role="status"
      aria-label="Loading product analysis"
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
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-80 rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#111827]" />
        <div className="h-80 rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#111827]" />
      </div>
    </div>
  );
}