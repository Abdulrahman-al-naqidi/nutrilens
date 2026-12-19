"use client";

import Link from "next/link";
import { ArrowRight, ScanBarcode } from "lucide-react";
import { useScanHistory } from "@/hooks/useScanHistory";
import { NUTRISCORE_STYLES } from "@/lib/nutri-utils";
import { ProductThumb } from "./ProductThumb";
import { normalizeGrade } from "./GradeBadge";

export function RecentScans() {
  const { history, isLoaded } = useScanHistory();
  const recent = history.slice(0, 8);

  return (
<<<<<<< HEAD
    <section className="reveal mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
=======
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
>>>>>>> upstream/main
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Recent Scans
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Stored locally in your browser for instant re-inspection
          </p>
        </div>
        <Link
          href="/history"
<<<<<<< HEAD
          className="link-draw group/link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-emerald-700 dark:text-emerald-400"
        >
          View all <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
=======
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
        >
          View all <ArrowRight className="h-4 w-4" />
>>>>>>> upstream/main
        </Link>
      </div>

      {!isLoaded ? (
        <div className="mt-4 flex gap-3 overflow-hidden" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
<<<<<<< HEAD
              className="shimmer h-[72px] min-w-[240px] flex-1 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
=======
              className="h-[72px] min-w-[240px] flex-1 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
>>>>>>> upstream/main
            />
          ))}
        </div>
      ) : recent.length === 0 ? (
<<<<<<< HEAD
        <div className="rise mt-4 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <span className="float-soft flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
=======
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
>>>>>>> upstream/main
            <ScanBarcode className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
            No scans yet
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Products you scan or open will show up here.
          </p>
        </div>
      ) : (
        <ul className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
<<<<<<< HEAD
          {recent.map((item, index) => {
            const grade = NUTRISCORE_STYLES[normalizeGrade(item.nutriscore_grade)];
            return (
              <li
                key={item.code}
                style={{ "--i": index } as React.CSSProperties}
                className="pop min-w-[240px] snap-start sm:min-w-[260px]"
              >
                <Link
                  href={`/product/${item.code}`}
                  data-tilt="7"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs transition hover:border-emerald-600/40 dark:border-slate-800 dark:bg-slate-900"
=======
          {recent.map((item) => {
            const grade = NUTRISCORE_STYLES[normalizeGrade(item.nutriscore_grade)];
            return (
              <li key={item.code} className="min-w-[240px] snap-start sm:min-w-[260px]">
                <Link
                  href={`/product/${item.code}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs transition hover:border-emerald-700/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
>>>>>>> upstream/main
                >
                  <ProductThumb
                    src={item.image_url}
                    alt={item.product_name}
                    className="h-12 w-12 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {item.product_name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {item.brands}
                      {item.quantity ? ` · ${item.quantity}` : ""}
                    </p>
                  </div>
                  <span
                    title={`Nutri-Score ${grade.label}`}
                    className={`flex h-6 min-w-9 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold ${grade.bg} ${grade.text}`}
                  >
                    {grade.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
