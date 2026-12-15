import { BadgeCheck } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { QuickTestChips } from "./QuickTestChips";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div className="rounded-3xl border border-slate-200/80 bg-white px-5 py-10 text-center shadow-sm sm:px-10 sm:py-14 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400">
          <BadgeCheck className="h-3.5 w-3.5" />
          Powered by Open Food Facts · 3M+ Products
        </span>

        <h1 className="mx-auto mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Know What&rsquo;s Really Inside Your Food
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Scan any grocery barcode or search by product name to inspect
          Nutri-Score grades, processing levels, additives, and healthier
          category swaps.
        </p>

        <div className="mx-auto mt-8 max-w-2xl">
          <SearchBar variant="hero" />
        </div>

        <QuickTestChips />
      </div>
    </section>
  );
}
