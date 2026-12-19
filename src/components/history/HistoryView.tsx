"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { useScanHistory } from "@/hooks/useScanHistory";
import { EmptyHistory } from "./EmptyHistory";
import { HistoryCard } from "./HistoryCard";
import { HistoryFilters } from "./HistoryFilters";
import { FILTERS, matchesFilter, type HistoryFilter } from "./historyUtils";

export function HistoryView() {
  const { history, isLoaded, removeScan, clearHistory } = useScanHistory();
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const [confirmingClear, setConfirmingClear] = useState(false);

  const counts = useMemo(() => {
    const result = {} as Record<HistoryFilter, number>;
    for (const f of FILTERS) {
      result[f.id] = history.filter((item) => matchesFilter(item, f.id)).length;
    }
    return result;
  }, [history]);

  const visibleItems = useMemo(
    () => history.filter((item) => matchesFilter(item, filter)),
    [history, filter]
  );

  const handleClear = () => {
    clearHistory();
    setConfirmingClear(false);
    setFilter("all");
  };

  return (
    <>
      <div className="rise flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Scan history
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {isLoaded
              ? `${history.length} ${history.length === 1 ? "product" : "products"} saved on this device`
              : "Loading your scans…"}
          </p>
        </div>

        {isLoaded && history.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmingClear ? (
              <>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Delete all scans?
                </span>
                <button
                  type="button"
                  onClick={handleClear}
                  className="btn-press pop rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Delete all
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="btn-press pop rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="btn-press inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Trash2 className="h-4 w-4" />
                Clear history
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-6">
        {!isLoaded ? (
          <ul className="grid gap-4 md:grid-cols-2" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <li
                key={i}
                className="shimmer h-32 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/70"
              />
            ))}
          </ul>
        ) : history.length === 0 ? (
          <EmptyHistory />
        ) : (
          <>
            <HistoryFilters active={filter} counts={counts} onChange={setFilter} />
            <div className="mt-6">
              {visibleItems.length === 0 ? (
                <EmptyHistory filtered onShowAll={() => setFilter("all")} />
              ) : (
                <ul className="grid gap-4 md:grid-cols-2">
                  {visibleItems.map((item, index) => (
                    <HistoryCard
                      key={item.code}
                      item={item}
                      index={index}
                      onRemove={removeScan}
                    />
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
