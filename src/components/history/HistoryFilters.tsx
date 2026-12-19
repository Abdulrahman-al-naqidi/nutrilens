import { FILTERS, type HistoryFilter } from "./historyUtils";

interface HistoryFiltersProps {
  active: HistoryFilter;
  counts: Record<HistoryFilter, number>;
  onChange: (filter: HistoryFilter) => void;
}

export function HistoryFilters({ active, counts, onChange }: HistoryFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter scans by Nutri-Score"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
    >
<<<<<<< HEAD
      {FILTERS.map((filter, index) => {
=======
      {FILTERS.map((filter) => {
>>>>>>> upstream/main
        const isActive = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
<<<<<<< HEAD
            style={{ "--i": index } as React.CSSProperties}
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={`pop btn-press flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
=======
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
>>>>>>> upstream/main
              isActive
                ? "border-emerald-500 bg-emerald-500 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
            }`}
          >
            {filter.label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive
                  ? "bg-white/25 text-white"
                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              {counts[filter.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
