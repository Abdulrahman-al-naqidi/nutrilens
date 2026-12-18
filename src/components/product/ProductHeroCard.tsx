"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Info, Leaf } from "lucide-react";
import type { Product } from "@/types/product";
import {
  ECO_SCORE_META,
  NOVA_META,
  NUTRI_SCORE_GRADES,
  NUTRI_SCORE_META,
  PLACEHOLDER_PRODUCT_IMAGE,
  formatProductTitleWithQuantity,
  getCleanProductName,
  getPrimaryBrand,
  getProductCategoryTitle,
  getProductNutritionSnapshot,
  isActiveGrade,
  resolveEcoScoreGrade,
  resolveNutriScoreGrade,
  resolveProductImage,
  shouldShowAlternativesSection,
  type EnrichedProduct,
} from "@/lib/product-logic";

interface ProductHeroCardProps {
  product: Product;
}

function formatListItems(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function ProductImage({ src, alt }: { src?: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER_PRODUCT_IMAGE);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={imgSrc}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setImgSrc(PLACEHOLDER_PRODUCT_IMAGE)}
      className="max-h-full max-w-full object-contain"
    />
  );
}

export function ProductHeroCard({ product }: ProductHeroCardProps) {
  const enriched = product as EnrichedProduct;
  const resolvedNutri = resolveNutriScoreGrade(product);
  const activeNutriGrade = isActiveGrade(resolvedNutri) ? resolvedNutri : null;
  const ecoGrade = resolveEcoScoreGrade(product);
  const rawEco = (product.ecoscore_grade || "").toLowerCase().trim();
  const snapshot = getProductNutritionSnapshot(product);
  const novaGroup = snapshot.novaGroup;

  const nutriDescription =
    resolvedNutri === "not-applicable"
      ? "Nutri-Score not applicable for this category"
      : activeNutriGrade
        ? NUTRI_SCORE_META[activeNutriGrade].description
        : "Nutri-Score unavailable for this item";

  const ecoInfo =
    rawEco === "not-applicable"
      ? {
          ...ECO_SCORE_META.unknown,
          description: "Not applicable for this product",
        }
      : ECO_SCORE_META[ecoGrade];

  const novaDetails = novaGroup ? NOVA_META[novaGroup] : null;
  const primaryBrand = getPrimaryBrand(product);
  const categoryLabel = getProductCategoryTitle(product, "Food Product");
  const cleanProductName = getCleanProductName(product);
  const headingTitle = formatProductTitleWithQuantity(product);
  const quantityText =
    typeof product.quantity === "string" ? product.quantity.trim() : "";
  const heroImageUrl = resolveProductImage(product, false);

  const getHealthVerdict = () => {
    const lights = snapshot.trafficLights;
    const canShowAlternatives = shouldShowAlternativesSection(enriched);

    const highCoreNutrients: string[] = [];
    if (lights.sugars === "high") highCoreNutrients.push("sugar");
    if (lights.saturatedFat === "high") highCoreNutrients.push("saturated fat");
    if (lights.salt === "high") highCoreNutrients.push("salt");

    const highEnergyOrFat: string[] = [];
    if (lights.totalFat === "high") highEnergyOrFat.push("total fat");
    if (lights.calories === "high") highEnergyOrFat.push("calories");

    const allHighReasons =
      highCoreNutrients.length > 0 ? highCoreNutrients : highEnergyOrFat;

    if (activeNutriGrade === "a" || activeNutriGrade === "b") {
      const gradeLabel = activeNutriGrade.toUpperCase();
      const text =
        allHighReasons.length > 0
          ? `Strong overall Nutri-Score (Grade ${gradeLabel}) — high in ${formatListItems(allHighReasons)}, so enjoy in moderate portions`
          : "Strong nutritional profile — balanced choice for everyday consumption";

      return {
        style:
          "border-emerald-200/80 bg-emerald-50 text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/50 dark:text-emerald-200",
        icon: (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        ),
        text,
      };
    }

    if (activeNutriGrade === "d" || activeNutriGrade === "e") {
      const reason =
        allHighReasons.length > 0
          ? `High in ${formatListItems(allHighReasons)}`
          : "Poor nutritional profile";
      const suffix = canShowAlternatives
        ? "consider healthier alternatives"
        : "limit portion size and frequency";

      return {
        style:
          "border-[#FECACA]/80 bg-[#FEF2F2] text-[#7F1D1D] dark:border-[#7F1D1D]/50 dark:bg-[#451A1A]/75 dark:text-[#FECACA]",
        icon: (
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#F87171]" />
        ),
        text: `${reason} — ${suffix}`,
      };
    }

    if (activeNutriGrade === "c") {
      const reason =
        allHighReasons.length > 0
          ? `Moderate Nutri-Score (Grade C) and high in ${formatListItems(allHighReasons)}`
          : "Moderate nutritional balance";
      const suffix = canShowAlternatives
        ? "consider healthier alternatives or enjoy in moderation"
        : "enjoy in moderation as part of a varied diet";

      return {
        style:
          "border-amber-200/80 bg-amber-50 text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/50 dark:text-amber-200",
        icon: (
          <Info className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        ),
        text: `${reason} — ${suffix}`,
      };
    }

    if (resolvedNutri === "not-applicable") {
      return {
        style:
          "border-slate-200/90 bg-slate-100/80 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200",
        icon: (
          <Info className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
        ),
        text: "Nutri-Score is not applicable for this product type — check the nutrient breakdown below",
      };
    }

    if (allHighReasons.length > 0) {
      const suffix = canShowAlternatives
        ? "consider healthier alternatives"
        : "check the nutrient breakdown below";

      return {
        style:
          "border-amber-200/80 bg-amber-50 text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/50 dark:text-amber-200",
        icon: (
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        ),
        text: `High in ${formatListItems(allHighReasons)} — ${suffix}`,
      };
    }

    return {
      style:
        "border-slate-200/90 bg-slate-100/80 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200",
      icon: (
        <Info className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
      ),
      text: "Official Nutri-Score not yet calculated — check the nutrient breakdown below",
    };
  };

  const verdict = getHealthVerdict();

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111827]">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-100 p-5 lg:col-span-4 dark:border-slate-700/80 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
              {primaryBrand}
            </span>
            {quantityText && (
              <span className="shrink-0 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {quantityText}
              </span>
            )}
          </div>

          <div className="my-4 flex h-56 items-center justify-center">
            <ProductImage
              key={heroImageUrl || "fallback"}
              src={heroImageUrl}
              alt={cleanProductName}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-8">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {primaryBrand} · {categoryLabel}
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {headingTitle}
            </h1>

            <div
              className={`mt-5 flex items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium sm:text-sm ${verdict.style}`}
            >
              {verdict.icon}
              <span>{verdict.text}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4 dark:border-slate-800/80 dark:bg-[#1E293B]/75">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Nutri-Score
                </span>
                {activeNutriGrade && (
                  <span
                    style={{
                      backgroundColor:
                        NUTRI_SCORE_META[activeNutriGrade].activeBg,
                      color: NUTRI_SCORE_META[activeNutriGrade].activeText,
                    }}
                    className="rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase"
                  >
                    Grade {activeNutriGrade}
                  </span>
                )}
              </div>

              <div className="mt-3.5 flex items-center gap-1.5">
                {NUTRI_SCORE_GRADES.map((grade) => {
                  const isSelected = activeNutriGrade === grade;
                  const visual = NUTRI_SCORE_META[grade];
                  return (
                    <span
                      key={grade}
                      aria-current={isSelected ? "true" : undefined}
                      style={{
                        backgroundColor: isSelected
                          ? visual.activeBg
                          : visual.inactiveBg,
                        color: isSelected
                          ? visual.activeText
                          : visual.inactiveText,
                      }}
                      className={`flex items-center justify-center uppercase transition-all ${
                        isSelected
                          ? "h-11 w-11 scale-105 rounded-xl text-lg font-black shadow-md ring-2 ring-slate-900/15 dark:ring-white/25"
                          : "h-8 w-8 rounded-lg text-xs font-bold opacity-85"
                      }`}
                    >
                      {grade}
                    </span>
                  );
                })}
              </div>

              <p className="mt-3.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                {nutriDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4 dark:border-slate-800/80 dark:bg-[#1E293B]/75">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Processing Level
              </span>

              <div className="mt-4 flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    novaDetails
                      ? novaDetails.badge
                      : "bg-slate-200/80 text-slate-600 dark:bg-slate-700/70 dark:text-slate-300"
                  }`}
                >
                  {novaGroup ? `NOVA ${novaGroup}` : "N/A"}
                </span>

                <div className="flex items-end gap-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((bar) => {
                    const active = (novaGroup ?? 0) >= bar;
                    return (
                      <span
                        key={bar}
                        style={{ height: `${8 + bar * 3}px` }}
                        className={`w-1 rounded-full ${
                          active && novaDetails
                            ? novaDetails.bar
                            : "bg-slate-300 dark:bg-slate-700"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                {novaDetails ? novaDetails.title : "Processing level unknown"}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-4 dark:border-slate-800/80 dark:bg-[#1E293B]/75">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Environmental Impact
              </span>

              <div className="mt-4 flex items-center">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${ecoInfo.bg} ${ecoInfo.text}`}
                >
                  <Leaf className="h-3.5 w-3.5" />
                  <span>
                    Eco-Score{" "}
                    {ecoGrade !== "unknown" ? ecoGrade.toUpperCase() : "N/A"}
                  </span>
                </span>
              </div>

              <p className="mt-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                {ecoInfo.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}