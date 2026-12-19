"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Camera, Search } from "lucide-react";
import { BARCODE_PATTERN, searchHref } from "./constants";

interface SearchBarProps {
  initialValue?: string;
  /** "hero" = Analyze + Scan Barcode Now buttons (home), "compact" = single Search button */
  variant?: "hero" | "compact";
}

/** Smart search: digits (4–14) → product page, anything else → /search?q= */
export function SearchBar({ initialValue = "", variant = "compact" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);
  const isHero = variant === "hero";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (BARCODE_PATTERN.test(trimmed)) {
      router.push(`/product/${trimmed}`);
    } else {
      router.push(searchHref(trimmed));
    }
  };

  return (
    <form onSubmit={handleSubmit} role="search" className="w-full">
<<<<<<< HEAD
      <div className="glow-ring flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50/90 p-1.5 transition-all duration-300 focus-within:border-transparent focus-within:bg-white focus-within:shadow-[0_12px_32px_-14px_rgba(4,120,87,0.35)] sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/60 dark:focus-within:bg-slate-900">
=======
      <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 transition focus-within:border-emerald-700 focus-within:ring-4 focus-within:ring-emerald-700/10 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/60 dark:focus-within:border-emerald-400">
>>>>>>> upstream/main
        <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isHero
                ? "Search product name (e.g. Nutella, Aquafina) or barcode"
                : "Search product name or barcode..."
            }
            aria-label="Search product name or barcode"
            className="h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
<<<<<<< HEAD
            className={`btn-press h-11 rounded-xl px-5 text-sm font-semibold transition ${
              isHero
                ? "flex-1 bg-slate-200/70 text-slate-900 hover:bg-slate-200 sm:flex-none dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                : "btn-shine flex-1 bg-emerald-700 text-white hover:bg-emerald-800 sm:flex-none"
=======
            className={`h-11 rounded-xl px-5 text-sm font-semibold transition active:scale-95 ${
              isHero
                ? "flex-1 bg-slate-200/70 text-slate-900 hover:bg-slate-200 sm:flex-none dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                : "flex-1 bg-emerald-700 text-white hover:bg-emerald-800 sm:flex-none"
>>>>>>> upstream/main
            }`}
          >
            {isHero ? "Analyze" : "Search"}
          </button>

          {isHero && (
            <Link
              href="/scan"
<<<<<<< HEAD
              className="btn-shine inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-3 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:flex-none sm:px-5"
            >
              <Camera className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">
                Scan Barcode<span className="hidden sm:inline"> Now</span>
              </span>
=======
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95 sm:flex-none"
            >
              <Camera className="h-4 w-4" />
              Scan Barcode Now
>>>>>>> upstream/main
            </Link>
          )}
        </div>
      </div>
    </form>
  );
}
