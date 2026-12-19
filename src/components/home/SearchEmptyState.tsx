import Link from "next/link";
import { Camera, PackageSearch, SearchX } from "lucide-react";
import { POPULAR_SEARCHES, searchHref } from "./constants";

interface SearchEmptyStateProps {
  /** "idle" = no query yet, "none" = query returned nothing */
  variant: "idle" | "none";
  query?: string;
}

export function SearchEmptyState({ variant, query }: SearchEmptyStateProps) {
  const isIdle = variant === "idle";
  const Icon = isIdle ? PackageSearch : SearchX;

  return (
<<<<<<< HEAD
    <div className="rise mt-8 flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <span className="float-soft flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
=======
    <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
>>>>>>> upstream/main
        <Icon className="h-6 w-6" />
      </span>

      <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
        {isIdle ? "What are you looking for?" : `No results for “${query}”`}
      </h2>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        {isIdle
          ? "Use the search bar above, or try one of these popular searches."
          : "Check the spelling, try a shorter name, or scan the barcode instead."}
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
<<<<<<< HEAD
        {POPULAR_SEARCHES.map((term, i) => (
          <Link
            key={term}
            href={searchHref(term)}
            style={{ "--i": i, "--d": "250ms" } as React.CSSProperties}
            className="pop btn-press rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
=======
        {POPULAR_SEARCHES.map((term) => (
          <Link
            key={term}
            href={searchHref(term)}
            className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
>>>>>>> upstream/main
          >
            {term}
          </Link>
        ))}
      </div>

      <Link
        href="/scan"
<<<<<<< HEAD
        className="btn-shine mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
=======
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
>>>>>>> upstream/main
      >
        <Camera className="h-4 w-4" />
        Scan a barcode
      </Link>
    </div>
  );
}
