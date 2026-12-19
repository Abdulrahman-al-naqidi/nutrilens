"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { Product } from "@/types/product";
import { NUTRISCORE_STYLES } from "@/lib/nutri-utils";
import { ProductCard } from "./ProductCard";
import { normalizeGrade } from "./GradeBadge";
import { SEARCH_PAGE_SIZE } from "./constants";

const GRADES = ["a", "b", "c", "d", "e"] as const;
type GradeFilter = (typeof GRADES)[number] | "all";
type SortKey = "relevance" | "nutriscore" | "name";

const GRADE_RANK: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, e: 4, unknown: 5 };

export function SearchResults({ products }: { products: Product[] }) {
  const [grade, setGrade] = useState<GradeFilter>("all");
  const [sort, setSort] = useState<SortKey>("relevance");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of products) {
      const g = normalizeGrade(p.nutriscore_grade);
      map[g] = (map[g] || 0) + 1;
    }
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const list =
      grade === "all"
        ? [...products]
        : products.filter((p) => normalizeGrade(p.nutriscore_grade) === grade);

    if (sort === "nutriscore") {
      list.sort(
        (a, b) =>
          GRADE_RANK[normalizeGrade(a.nutriscore_grade)] -
          GRADE_RANK[normalizeGrade(b.nutriscore_grade)]
      );
    } else if (sort === "name") {
      list.sort((a, b) => a.product_name.localeCompare(b.product_name));
    }
    return list;
  }, [products, grade, sort]);

  return (
<<<<<<< HEAD
    <section aria-label="Search results" className="rise mt-6">
=======
    <section aria-label="Search results" className="mt-6">
>>>>>>> upstream/main
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Nutri-Score
          </span>
          <FilterChip active={grade === "all"} onClick={() => setGrade("all")}>
            All
          </FilterChip>
          {GRADES.map((g) => {
            const style = NUTRISCORE_STYLES[g];
            const count = counts[g] || 0;
            return (
              <FilterChip
                key={g}
                active={grade === g}
                disabled={count === 0}
                onClick={() => setGrade(g)}
                activeClass={`${style.bg} ${style.text}`}
              >
                {style.label}
                <span className="ml-1 opacity-70">{count}</span>
              </FilterChip>
            );
          })}
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <ArrowDownUp className="h-3.5 w-3.5" aria-hidden />
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 focus:border-emerald-700 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="relevance">Relevance</option>
            <option value="nutriscore">Best Nutri-Score</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </label>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 px-6 py-10 text-center dark:border-slate-700">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            No products with this Nutri-Score
          </p>
          <button
            type="button"
            onClick={() => setGrade("all")}
            className="mt-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Show all results
          </button>
        </div>
      ) : (
        <>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Showing {visible.length} of {products.length}
            {products.length >= SEARCH_PAGE_SIZE &&
              " · filters and sorting apply to the top results only"}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
<<<<<<< HEAD
            {visible.map((p, index) => (
              <li
                key={p.code}
                className="reveal-flip"
                style={{ "--i": index % 4 } as React.CSSProperties}
              >
=======
            {visible.map((p) => (
              <li key={p.code}>
>>>>>>> upstream/main
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

interface FilterChipProps {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  activeClass?: string;
  children: React.ReactNode;
}

function FilterChip({
  active,
  disabled,
  onClick,
  activeClass = "bg-slate-900 text-white dark:bg-white dark:text-slate-900",
  children,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
<<<<<<< HEAD
      className={`btn-press rounded-full px-3 py-1 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
=======
      className={`rounded-full px-3 py-1 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
>>>>>>> upstream/main
        active
          ? activeClass
          : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
      }`}
    >
      {children}
    </button>
  );
}
