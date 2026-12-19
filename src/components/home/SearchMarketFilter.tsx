"use client";

import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { MARKET_OPTIONS } from "@/lib/product-logic";

interface SearchMarketFilterProps {
  query: string;
  /** Currently selected option code: "GLOBAL", "AUTO" or an ISO code */
  value: string;
  autoLabel?: string;
}

/** Country / region filter for search, same options as the product page "Market" select. */
export function SearchMarketFilter({ query, value, autoLabel }: SearchMarketFilterProps) {
  const router = useRouter();

  const onChange = (next: string) => {
    const params = new URLSearchParams({ q: query });
    if (next !== "GLOBAL") params.set("country", next);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <label className="rise mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#1D2733] dark:text-slate-200">
      <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
      <span className="text-slate-400">Market:</span>
      <select
        aria-label="Filter results by country"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent font-semibold text-slate-800 focus:outline-none dark:text-white"
      >
        {/* Global first: it is the default for search */}
        {[...MARKET_OPTIONS]
          .sort((a, b) => (a.code === "GLOBAL" ? -1 : b.code === "GLOBAL" ? 1 : 0))
          .map((opt) => (
            <option
              key={opt.code}
              value={opt.code}
              className="bg-white text-slate-900 dark:bg-[#141C26] dark:text-white"
            >
              {opt.code === "AUTO"
                ? autoLabel
                  ? `Auto (${autoLabel})`
                  : "Auto (Region)"
                : opt.code === "GLOBAL"
                  ? "All countries"
                  : opt.label}
            </option>
          ))}
      </select>
    </label>
  );
}
