"use client";

import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, ArrowRight, MapPin, Globe, SearchX } from "lucide-react";
import type { Product } from "@/types/product";
import {
  AUTO_GEO_COOKIE_NAME,
  MARKET_COOKIE_NAME,
  MARKET_OPTIONS,
  NUTRI_SCORE_META,
  PLACEHOLDER_PRODUCT_IMAGE,
  buildMarketFromIso,
  detectBrowserRegionIso,
  formatMetricValue,
  getCleanProductName,
  getPrimaryBrand,
  getProductNutritionSnapshot,
  isActiveGrade,
  resolveNutriScoreGrade,
  resolveProductImage,
  type EnrichedProduct,
} from "@/lib/product-logic";

interface HealthierAlternativesProps {
  currentProduct: Product;
  alternatives: EnrichedProduct[];
  categoryTitle: string;
  marketCode?: string;
  marketLabel?: string;
  autoRegionCode?: string;
  autoRegionLabel?: string;
  isAutoMarket?: boolean;
}

const emptySubscribe = () => () => {};

function SafeThumb({ src, alt }: { src?: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER_PRODUCT_IMAGE);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setImgSrc(PLACEHOLDER_PRODUCT_IMAGE)}
      className="max-h-full max-w-full object-contain"
    />
  );
}

export function HealthierAlternatives({
  currentProduct,
  alternatives,
  categoryTitle,
  marketCode,
  marketLabel,
  autoRegionCode,
  autoRegionLabel,
  isAutoMarket,
}: HealthierAlternativesProps) {
  const router = useRouter();
  const [selectedAlt, setSelectedAlt] = useState<EnrichedProduct | null>(null);
  const didSyncGeo = useRef(false);

  const clientIso = useSyncExternalStore(
    emptySubscribe,
    () => detectBrowserRegionIso() ?? "",
    () => ""
  );

  const clientAutoMarket = useMemo(
    () => (clientIso ? buildMarketFromIso(clientIso, true) : null),
    [clientIso]
  );

  useEffect(() => {
    if (didSyncGeo.current || !clientIso) return;
    didSyncGeo.current = true;

    const hasSameGeoCookie = document.cookie.includes(
      `${AUTO_GEO_COOKIE_NAME}=${clientIso}`
    );
    if (!hasSameGeoCookie) {
      document.cookie = `${AUTO_GEO_COOKIE_NAME}=${clientIso}; path=/; max-age=2592000; SameSite=Lax`;
      if (isAutoMarket && clientIso !== autoRegionCode) {
        router.refresh();
      }
    }
  }, [clientIso, isAutoMarket, autoRegionCode, router]);

  useEffect(() => {
    if (!selectedAlt) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAlt(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedAlt]);

  const handleMarketChange = (nextCode: string) => {
    if (nextCode === "AUTO") {
      document.cookie = `${MARKET_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
      const detectedIso = detectBrowserRegionIso();
      if (detectedIso) {
        document.cookie = `${AUTO_GEO_COOKIE_NAME}=${detectedIso}; path=/; max-age=2592000; SameSite=Lax`;
      }
    } else {
      document.cookie = `${MARKET_COOKIE_NAME}=${nextCode}; path=/; max-age=2592000; SameSite=Lax`;
    }
    router.refresh();
  };

  const resolvedAutoLabel = autoRegionLabel || clientAutoMarket?.label;
  const activeRegionLabel = marketLabel || resolvedAutoLabel;
  const autoOptionText = resolvedAutoLabel
    ? `Auto (${resolvedAutoLabel})`
    : "Auto (Region)";

  const currentSnap = useMemo(
    () => getProductNutritionSnapshot(currentProduct),
    [currentProduct]
  );
  const currentResolvedGrade = resolveNutriScoreGrade(currentProduct);
  const currentGradeText = isActiveGrade(currentResolvedGrade)
    ? currentResolvedGrade.toUpperCase()
    : "N/A";

  const getComparisonBadge = (alt: Product) => {
    const altSnap = getProductNutritionSnapshot(alt);

    if (
      currentSnap.sugars !== undefined &&
      altSnap.sugars !== undefined &&
      currentSnap.sugars >= 5 &&
      altSnap.sugars < currentSnap.sugars
    ) {
      const pct = Math.round(
        ((currentSnap.sugars - altSnap.sugars) / currentSnap.sugars) * 100
      );
      if (pct >= 10) return `-${pct}% Less Sugar`;
    }

    if (
      currentSnap.saturatedFat !== undefined &&
      altSnap.saturatedFat !== undefined &&
      currentSnap.saturatedFat >= 1.5 &&
      altSnap.saturatedFat < currentSnap.saturatedFat
    ) {
      const pct = Math.round(
        ((currentSnap.saturatedFat - altSnap.saturatedFat) /
          currentSnap.saturatedFat) *
          100
      );
      if (pct >= 15) return `-${pct}% Less Sat. Fat`;
    }

    if (
      currentSnap.calories !== undefined &&
      altSnap.calories !== undefined &&
      currentSnap.calories >= 80 &&
      altSnap.calories < currentSnap.calories
    ) {
      const pct = Math.round(
        ((currentSnap.calories - altSnap.calories) / currentSnap.calories) * 100
      );
      if (pct >= 15) return `-${pct}% Fewer Calories`;
    }

    if (
      currentSnap.novaGroup !== null &&
      altSnap.novaGroup !== null &&
      altSnap.novaGroup < currentSnap.novaGroup
    ) {
      return `Less Processed (NOVA ${altSnap.novaGroup})`;
    }

    const altGrade = resolveNutriScoreGrade(alt);
    return isActiveGrade(altGrade)
      ? `Nutri-Score ${altGrade.toUpperCase()}`
      : "Healthier Choice";
  };

  const selectValue = isAutoMarket
    ? "AUTO"
    : marketCode && MARKET_OPTIONS.some((m) => m.code === marketCode)
      ? marketCode
      : "AUTO";

  const selectedAltSnap = selectedAlt
    ? getProductNutritionSnapshot(selectedAlt)
    : null;
  const selectedAltGrade = selectedAlt
    ? resolveNutriScoreGrade(selectedAlt)
    : "unknown";
  const selectedAltGradeText = isActiveGrade(selectedAltGrade)
    ? selectedAltGrade.toUpperCase()
    : "N/A";

  const isBetterSugar =
    currentSnap.sugars !== undefined &&
    selectedAltSnap?.sugars !== undefined &&
    selectedAltSnap.sugars < currentSnap.sugars;
  const isBetterSatFat =
    currentSnap.saturatedFat !== undefined &&
    selectedAltSnap?.saturatedFat !== undefined &&
    selectedAltSnap.saturatedFat < currentSnap.saturatedFat;
  const isBetterKcal =
    currentSnap.calories !== undefined &&
    selectedAltSnap?.calories !== undefined &&
    selectedAltSnap.calories < currentSnap.calories;
  const isBetterNova =
    currentSnap.novaGroup !== null &&
    selectedAltSnap !== null &&
    selectedAltSnap.novaGroup !== null &&
    selectedAltSnap.novaGroup < currentSnap.novaGroup;

  const subtitleText =
    marketCode === "GLOBAL" || !activeRegionLabel
      ? "Top-rated global alternatives ranked by Nutri-Score and lower sugar"
      : `Filtered for products available in ${activeRegionLabel}`;

  return (
<<<<<<< HEAD
    <section className="reveal mt-10">
=======
    <section className="mt-10">
>>>>>>> upstream/main
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Healthier Alternatives in {categoryTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {subtitleText}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
<<<<<<< HEAD
          <label className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#1D2733] dark:text-slate-200">
=======
          <label className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200">
>>>>>>> upstream/main
            <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-slate-400">Market:</span>
            <select
              aria-label="Select product market"
              value={selectValue}
              onChange={(e) => handleMarketChange(e.target.value)}
              className="bg-transparent font-semibold text-slate-800 focus:outline-none dark:text-white"
            >
              {MARKET_OPTIONS.map((opt) => (
                <option
                  key={opt.code}
                  value={opt.code}
<<<<<<< HEAD
                  className="bg-white text-slate-900 dark:bg-[#141C26] dark:text-white"
=======
                  className="bg-white text-slate-900 dark:bg-[#111827] dark:text-white"
>>>>>>> upstream/main
                >
                  {opt.code === "AUTO" ? autoOptionText : opt.label}
                </option>
              ))}
            </select>
          </label>

          <span className="rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
            Better Nutri-Score
          </span>
        </div>
      </div>

      {alternatives.length === 0 ? (
<<<<<<< HEAD
        <div className="rise mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/80 bg-white/70 px-6 py-10 text-center dark:border-slate-700/80 dark:bg-[#141C26]/70">
=======
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/80 bg-white/70 px-6 py-10 text-center dark:border-slate-700/80 dark:bg-[#111827]/70">
>>>>>>> upstream/main
          <SearchX className="h-8 w-8 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
            No higher-rated alternatives found in {categoryTitle}
            {activeRegionLabel && marketCode !== "GLOBAL"
              ? ` for ${activeRegionLabel}`
              : ""}
          </p>
          <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            Open Food Facts currently has limited Nutri-Score rated items for
            this category in {activeRegionLabel || "this region"}. Switch to the
            global catalog or try another market like France or Germany.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {marketCode !== "GLOBAL" && (
              <button
                type="button"
                onClick={() => handleMarketChange("GLOBAL")}
<<<<<<< HEAD
                className="btn-shine rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
=======
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
>>>>>>> upstream/main
              >
                Switch to Global Catalog
              </button>
            )}
            {!isAutoMarket && (
              <button
                type="button"
                onClick={() => handleMarketChange("AUTO")}
<<<<<<< HEAD
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1D2733] dark:text-slate-200"
=======
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200"
>>>>>>> upstream/main
              >
                Reset to {autoOptionText}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
<<<<<<< HEAD
          {alternatives.map((alt, altIndex) => {
=======
          {alternatives.map((alt) => {
>>>>>>> upstream/main
            const altGrade = resolveNutriScoreGrade(alt);
            const activeMeta = isActiveGrade(altGrade)
              ? NUTRI_SCORE_META[altGrade]
              : null;
            const badgeLabel = activeMeta
              ? activeMeta.shortLabel
              : "Healthier Pick";
            const badgeClass = activeMeta
              ? `${activeMeta.badgeBgClass} ${activeMeta.badgeTextClass}`
              : "bg-emerald-600 text-white";

            const altBrand = getPrimaryBrand(alt);
            const altName = getCleanProductName(alt);
            const thumbUrl = resolveProductImage(alt, true);

            return (
              <div
                key={alt.code}
<<<<<<< HEAD
                data-tilt="8"
                style={{ "--i": altIndex } as React.CSSProperties}
                className="reveal-flip flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#141C26]"
=======
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#111827]"
>>>>>>> upstream/main
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-200/70 bg-white p-1.5">
                      <SafeThumb
                        key={thumbUrl || alt.code}
                        src={thumbUrl}
                        alt={altName}
                      />
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${badgeClass}`}
                      >
                        {badgeLabel}
                      </span>
                      {alt.availableInMarket &&
                        activeRegionLabel &&
                        marketCode !== "GLOBAL" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                            <MapPin className="h-3 w-3" />
                            <span>Available in {activeRegionLabel}</span>
                          </span>
                        )}
                    </div>
                  </div>

                  <h3 className="mt-4 line-clamp-1 text-base font-bold text-slate-900 dark:text-white">
                    {altName}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {altBrand} {alt.quantity ? `· ${alt.quantity}` : ""}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
                    {getComparisonBadge(alt)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedAlt(alt)}
<<<<<<< HEAD
                    className="btn-press rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1D2733] dark:text-slate-200 dark:hover:bg-slate-700"
=======
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:bg-slate-700"
>>>>>>> upstream/main
                  >
                    View Comparison
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedAlt && selectedAltSnap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="comparison-modal-title"
          onClick={() => setSelectedAlt(null)}
<<<<<<< HEAD
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-card w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#141C26]"
=======
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#111827]"
>>>>>>> upstream/main
          >
            <div className="flex items-center justify-between">
              <h3
                id="comparison-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Nutritional Comparison (Per 100g)
              </h3>
              <button
                type="button"
                onClick={() => setSelectedAlt(null)}
                aria-label="Close comparison"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
<<<<<<< HEAD
                <thead className="bg-slate-50 text-slate-600 dark:bg-[#1D2733] dark:text-slate-300">
=======
                <thead className="bg-slate-50 text-slate-600 dark:bg-[#1E293B] dark:text-slate-300">
>>>>>>> upstream/main
                  <tr>
                    <th className="p-3 font-semibold">Metric</th>
                    <th className="p-3 font-semibold">Current</th>
                    <th className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">
                      Alternative
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Product
                    </td>
                    <td className="p-3 font-medium">
                      {getCleanProductName(currentProduct)}
                    </td>
                    <td className="p-3 font-semibold">
                      {getCleanProductName(selectedAlt)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Nutri-Score
                    </td>
                    <td className="p-3 font-bold uppercase">
                      {currentGradeText}
                    </td>
                    <td className="p-3 font-bold uppercase text-emerald-600 dark:text-emerald-400">
                      {selectedAltGradeText}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Sugars
                    </td>
                    <td className="p-3 font-mono">
                      {formatMetricValue(currentSnap.sugars, "g")}
                    </td>
                    <td
                      className={`p-3 font-mono ${
                        isBetterSugar
                          ? "font-semibold text-emerald-600 dark:text-emerald-400"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {formatMetricValue(selectedAltSnap.sugars, "g")}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Saturated Fat
                    </td>
                    <td className="p-3 font-mono">
                      {formatMetricValue(currentSnap.saturatedFat, "g")}
                    </td>
                    <td
                      className={`p-3 font-mono ${
                        isBetterSatFat
                          ? "font-semibold text-emerald-600 dark:text-emerald-400"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {formatMetricValue(selectedAltSnap.saturatedFat, "g")}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Calories
                    </td>
                    <td className="p-3 font-mono">
                      {formatMetricValue(currentSnap.calories, " kcal")}
                    </td>
                    <td
                      className={`p-3 font-mono ${
                        isBetterKcal
                          ? "font-semibold text-emerald-600 dark:text-emerald-400"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {formatMetricValue(selectedAltSnap.calories, " kcal")}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-slate-500 dark:text-slate-400">
                      Processing
                    </td>
                    <td className="p-3 font-mono">
                      {currentSnap.novaGroup !== null
                        ? `NOVA ${currentSnap.novaGroup}`
                        : "—"}
                    </td>
                    <td
                      className={`p-3 font-mono ${
                        isBetterNova
                          ? "font-semibold text-emerald-600 dark:text-emerald-400"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {selectedAltSnap.novaGroup !== null
                        ? `NOVA ${selectedAltSnap.novaGroup}`
                        : "—"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedAlt(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <Link
                href={`/product/${selectedAlt.code}`}
<<<<<<< HEAD
                className="btn-shine inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
=======
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
>>>>>>> upstream/main
              >
                <span>Open Full Analysis</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}