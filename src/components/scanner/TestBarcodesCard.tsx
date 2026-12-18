"use client";

import { NUTRISCORE_STYLES } from "@/lib/nutri-utils";
import { TEST_BARCODES } from "./scannerConfig";

interface TestBarcodesCardProps {
  onPick: (barcode: string) => void;
}

export function TestBarcodesCard({ onPick }: TestBarcodesCardProps) {
  return (
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
      <h2 className="text-base font-semibold text-[#0F172A] dark:text-white">
        Test Barcodes
      </h2>
      <p className="mt-1 text-sm text-[#475569] dark:text-slate-400">
        Select a sample barcode to preview the Open Food Facts analysis.
      </p>

      <div className="mt-4 flex flex-col gap-2">
        {TEST_BARCODES.map((item) => {
          const grade = NUTRISCORE_STYLES[item.grade];

          return (
            <button
              key={item.barcode}
              type="button"
              onClick={() => onPick(item.barcode)}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-left transition-colors hover:border-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-500 dark:focus-visible:ring-offset-[#111827]"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-[#0F172A] dark:text-white">
                  {item.name}
                </span>
                <span className="block font-mono text-xs text-[#475569] dark:text-slate-400">
                  {item.barcode}
                </span>
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${grade.bg} ${grade.text}`}
                aria-label={`Nutri-Score ${grade.label}`}
              >
                {grade.label}
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
