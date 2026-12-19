"use client";

import { useState, Fragment, useMemo } from "react";
import { ChevronDown } from "lucide-react";
import type { Product } from "@/types/product";
import { getAdditiveDetails } from "@/data/additives";
import {
  ALLERGEN_DERIVATIVES,
  extractProductAllergens,
} from "@/lib/product-logic";

interface IngredientsAdditivesProps {
  product: Product;
}

type AdditiveItem = ReturnType<typeof getAdditiveDetails>;

const RISK_DOT: Record<string, string> = {
  safe: "bg-emerald-500",
  moderate: "bg-amber-500",
  avoid: "bg-red-500",
};

function highlightKeywordsInSegment(
  segment: string,
  regex: RegExp | null,
  keyPrefix: string
) {
  if (!regex || !segment) {
    return <Fragment key={keyPrefix}>{segment}</Fragment>;
  }

  const parts = segment.split(regex);
  return parts.map((part, idx) => {
    if (idx % 2 === 1) {
      return (
        <strong
          key={`${keyPrefix}-${idx}`}
          className="font-bold text-slate-900 dark:text-white"
        >
          {part}
        </strong>
      );
    }
    return <Fragment key={`${keyPrefix}-${idx}`}>{part}</Fragment>;
  });
}

function renderHighlightedIngredients(rawText: string, allergens: string[]) {
  const keywords = Array.from(
    new Set(
      allergens
        .flatMap((a) => {
          const clean = a.toLowerCase().trim();
          return ALLERGEN_DERIVATIVES[clean] || [clean];
        })
        .filter(Boolean)
    )
  ).sort((a, b) => b.length - a.length);

  let keywordRegex: RegExp | null = null;
  if (keywords.length > 0) {
    const escaped = keywords.map((k) =>
      k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );
    keywordRegex = new RegExp(`(${escaped.join("|")})`, "gi");
  }

  const underscoreSegments = rawText.split(/(_[^_]+_)/g);

  return underscoreSegments.map((seg, idx) => {
    if (seg.startsWith("_") && seg.endsWith("_") && seg.length > 2) {
      return (
        <strong
          key={`u-${idx}`}
          className="font-bold text-slate-900 dark:text-white"
        >
          {seg.slice(1, -1)}
        </strong>
      );
    }

    return highlightKeywordsInSegment(seg, keywordRegex, `t-${idx}`);
  });
}

export function IngredientsAdditives({ product }: IngredientsAdditivesProps) {
  const additives = useMemo(() => {
    const rawTags = Array.isArray(product.additives_tags)
      ? product.additives_tags
      : [];
    const seen = new Set<string>();
    const unique: AdditiveItem[] = [];

    for (const tag of rawTags) {
      if (typeof tag !== "string") continue;
      const details = getAdditiveDetails(tag);
      if (!seen.has(details.code)) {
        seen.add(details.code);
        unique.push(details);
      }
    }
    return unique;
  }, [product.additives_tags]);

  const [openState, setOpenState] = useState<{
    productCode: string;
    code: string | null;
  }>(() => ({
    productCode: product.code,
    code: additives[0]?.code || null,
  }));

  const openCode =
    openState.productCode === product.code
      ? openState.code
      : additives[0]?.code || null;

  const allergensList = useMemo(
    () => extractProductAllergens(product),
    [product]
  );

  return (
<<<<<<< HEAD
    <div
      data-tilt="3"
      className="reveal rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:p-7 dark:border-slate-800 dark:bg-[#141C26]"
    >
=======
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
>>>>>>> upstream/main
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Ingredients &amp; Allergens
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {typeof product.ingredients_text === "string" &&
        product.ingredients_text.trim()
          ? renderHighlightedIngredients(product.ingredients_text, allergensList)
          : "Ingredient details are not yet documented for this product in Open Food Facts."}
      </p>

      {allergensList.length > 0 && (
<<<<<<< HEAD
        <div className="pop mt-4 inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-amber-300/60 bg-[#FEF3C7]/85 px-3 py-1.5 text-xs font-semibold text-[#92400E] dark:border-amber-700/40 dark:bg-[#451A03]/70 dark:text-[#FCD34D]">
=======
        <div className="mt-4 inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-amber-300/60 bg-[#FEF3C7]/85 px-3 py-1.5 text-xs font-semibold text-[#92400E] dark:border-amber-700/40 dark:bg-[#451A03]/70 dark:text-[#FCD34D]">
>>>>>>> upstream/main
          <span>Allergens:</span>
          <span>{allergensList.join(", ")}</span>
        </div>
      )}

      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Detected Additives
        </h3>

        {additives.length === 0 ? (
          <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
            No food additives or E-numbers detected in this product.
          </p>
        ) : (
          <div className="mt-3 space-y-2.5">
<<<<<<< HEAD
            {additives.map((item, itemIndex) => {
=======
            {additives.map((item) => {
>>>>>>> upstream/main
              const isOpen = openCode === item.code;
              const dotClass = RISK_DOT[item.risk] || "bg-slate-400";
              return (
                <div
                  key={item.code}
<<<<<<< HEAD
                  style={{ "--i": itemIndex } as React.CSSProperties}
                  className="pop overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F7F5] transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-[#1D2733]/75"
=======
                  className="overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#1E293B]/75"
>>>>>>> upstream/main
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenState({
                        productCode: product.code,
                        code: isOpen ? null : item.code,
                      })
                    }
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
<<<<<<< HEAD
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass} ${isOpen ? "glow-pulse" : ""}`}
=======
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`}
>>>>>>> upstream/main
                      />
                      <span className="font-mono font-bold">{item.code}</span>
                      <span className="text-slate-400">·</span>
                      <span>{item.name}</span>
                    </span>
                    <ChevronDown
<<<<<<< HEAD
                      className={`h-4 w-4 text-slate-400 transition-transform duration-500 ${
=======
                      className={`h-4 w-4 text-slate-400 transition-transform ${
>>>>>>> upstream/main
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
<<<<<<< HEAD
                    <div className="accordion-in px-4 pb-3.5 pt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
=======
                    <div className="px-4 pb-3.5 pt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
>>>>>>> upstream/main
                      {item.description}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}