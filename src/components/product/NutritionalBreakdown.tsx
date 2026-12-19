import type { Product } from "@/types/product";
import {
  formatMetricValue,
  getProductNutritionSnapshot,
  type TrafficLevel,
} from "@/lib/product-logic";

interface NutritionalBreakdownProps {
  product: Product;
}

const LEVEL_STYLES: Record<
  TrafficLevel,
  { label: string; pill: string; bar: string }
> = {
  low: {
    label: "Low",
    pill: "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    bar: "bg-[#10B981]",
  },
  moderate: {
    label: "Moderate",
    pill: "bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    bar: "bg-[#F59E0B]",
  },
  high: {
    label: "High",
    pill: "bg-red-500/15 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    bar: "bg-[#EF4444]",
  },
  unknown: {
    label: "N/A",
    pill: "bg-slate-200/80 text-slate-600 dark:bg-slate-700/70 dark:text-slate-300",
    bar: "bg-slate-400",
  },
};

function computeBarWidth(val: number | undefined, scaleMax: number): number {
  if (val === undefined || val === 0) return 0;
  return Math.min(100, Math.max(6, Math.round((val / scaleMax) * 100)));
}

export function NutritionalBreakdown({ product }: NutritionalBreakdownProps) {
  const snapshot = getProductNutritionSnapshot(product);
  const lights = snapshot.trafficLights;

  const rows: {
    label: string;
    valueText: string;
    level: TrafficLevel;
    widthPct: number;
  }[] = [
    {
      label: "Sugars",
      valueText: formatMetricValue(snapshot.sugars, "g"),
      level: lights.sugars,
      widthPct: computeBarWidth(snapshot.sugars, 45),
    },
    {
      label: "Saturated Fat",
      valueText: formatMetricValue(snapshot.saturatedFat, "g"),
      level: lights.saturatedFat,
      widthPct: computeBarWidth(snapshot.saturatedFat, 15),
    },
    {
      label: "Calories",
      valueText: formatMetricValue(snapshot.calories, " kcal"),
      level: lights.calories,
      widthPct: computeBarWidth(snapshot.calories, 700),
    },
    {
      label: "Salt",
      valueText: formatMetricValue(snapshot.salt, "g"),
      level: lights.salt,
      widthPct: computeBarWidth(snapshot.salt, 2.5),
    },
  ];

  return (
<<<<<<< HEAD
    <div
      data-tilt="3"
      className="reveal rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-xs backdrop-blur-sm sm:p-7 dark:border-slate-800 dark:bg-[#141C26]"
    >
=======
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
>>>>>>> upstream/main
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Nutritional Breakdown
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Traffic-light analysis per 100g
          </p>
        </div>
<<<<<<< HEAD
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-[#1D2733] dark:text-slate-300">
=======
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-[#1E293B] dark:text-slate-300">
>>>>>>> upstream/main
          Per 100g
        </span>
      </div>

      <div className="mt-6 space-y-5">
<<<<<<< HEAD
        {rows.map((row, rowIndex) => {
=======
        {rows.map((row) => {
>>>>>>> upstream/main
          const style = LEVEL_STYLES[row.level];
          return (
            <div key={row.label}>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-700 dark:text-slate-200">
                  {row.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {row.valueText}
                  </span>
                  <span
<<<<<<< HEAD
                    className={`pop rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.pill}`}
=======
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.pill}`}
>>>>>>> upstream/main
                  >
                    {style.label}
                  </span>
                </div>
              </div>

<<<<<<< HEAD
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#1D2733]">
                <div
                  style={{ width: `${row.widthPct}%`, "--i": rowIndex } as React.CSSProperties}
                  className={`bar-grow h-full rounded-full ${style.bar}`}
=======
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#1E293B]">
                <div
                  style={{ width: `${row.widthPct}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
>>>>>>> upstream/main
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3.5">
<<<<<<< HEAD
        <div className="pop rounded-xl border border-slate-200/70 bg-[#F4F7F5] p-3.5 dark:border-slate-800/80 dark:bg-[#1D2733]/75">
=======
        <div className="rounded-xl border border-slate-200/70 bg-[#F8FAFC] p-3.5 dark:border-slate-800/80 dark:bg-[#1E293B]/75">
>>>>>>> upstream/main
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Protein
          </p>
          <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
            {formatMetricValue(snapshot.protein, "g")}
          </p>
        </div>

<<<<<<< HEAD
        <div className="pop rounded-xl border border-slate-200/70 bg-[#F4F7F5] p-3.5 dark:border-slate-800/80 dark:bg-[#1D2733]/75">
=======
        <div className="rounded-xl border border-slate-200/70 bg-[#F8FAFC] p-3.5 dark:border-slate-800/80 dark:bg-[#1E293B]/75">
>>>>>>> upstream/main
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Fiber
          </p>
          <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
            {formatMetricValue(snapshot.fiber, "g")}
          </p>
        </div>
      </div>
    </div>
  );
}