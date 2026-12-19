import Link from "next/link";
import { History, ScanBarcode } from "lucide-react";

interface EmptyHistoryProps {
  filtered?: boolean;
  onShowAll?: () => void;
}

export function EmptyHistory({ filtered = false, onShowAll }: EmptyHistoryProps) {
  return (
<<<<<<< HEAD
    <div className="rise flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white/50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/30">
      <span className="float-soft flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
=======
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center dark:border-slate-700">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
>>>>>>> upstream/main
        <History className="h-7 w-7" />
      </span>

      {filtered ? (
        <>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            No scans in this group
          </h2>
          <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">
            None of your scanned products match this Nutri-Score range.
          </p>
          <button
            type="button"
            onClick={onShowAll}
<<<<<<< HEAD
            className="btn-shine mt-6 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
=======
            className="mt-6 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
>>>>>>> upstream/main
          >
            Show all scans
          </button>
        </>
      ) : (
        <>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            No scans yet
          </h2>
          <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">
            Products you scan will show up here so you can find them again.
          </p>
          <Link
            href="/scan"
<<<<<<< HEAD
            className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
=======
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
>>>>>>> upstream/main
          >
            <ScanBarcode className="h-4 w-4" />
            Scan a product
          </Link>
        </>
      )}
    </div>
  );
}
