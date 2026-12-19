"use client";

import { CircleAlert, LoaderCircle, Radio } from "lucide-react";
import type { ScannerStatus, ScannerStatusKind } from "./scannerConfig";

const STATUS_LABELS: Record<ScannerStatusKind, string> = {
  idle: "Idle",
  scanning: "Scanning",
  reading: "Reading",
  error: "Error",
};

const STATUS_PILLS: Record<ScannerStatusKind, string> = {
  idle: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  scanning:
    "bg-[#ECFDF5] text-[#065F46] dark:bg-emerald-500/10 dark:text-emerald-300",
  reading:
    "bg-[#ECFDF5] text-[#065F46] dark:bg-emerald-500/10 dark:text-emerald-300",
  error: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
};

function StatusIcon({ kind }: { kind: ScannerStatusKind }) {
  if (kind === "reading") {
    return <LoaderCircle className="h-3.5 w-3.5 animate-spin" />;
  }

  if (kind === "error") {
    return <CircleAlert className="h-3.5 w-3.5" />;
  }

  if (kind === "scanning") {
    return <Radio className="h-3.5 w-3.5 animate-pulse" />;
  }

  return <span className="h-1.5 w-1.5 rounded-full bg-current" />;
}

interface LookupStatusCardProps {
  status: ScannerStatus;
}

export function LookupStatusCard({ status }: LookupStatusCardProps) {
  return (
<<<<<<< HEAD
    <article className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-sm dark:border-slate-800 dark:bg-[#141C26]">
=======
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
>>>>>>> upstream/main
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[#0F172A] dark:text-white">
          Lookup Status
        </h2>
        <span
<<<<<<< HEAD
          key={status.kind}
          className={`pop inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_PILLS[status.kind]}`}
=======
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_PILLS[status.kind]}`}
>>>>>>> upstream/main
        >
          <StatusIcon kind={status.kind} />
          {STATUS_LABELS[status.kind]}
        </span>
      </div>

      <p
<<<<<<< HEAD
        key={status.message}
        className="rise mt-3 text-sm text-[#4D5D69] dark:text-slate-400"
=======
        className="mt-3 text-sm text-[#475569] dark:text-slate-400"
>>>>>>> upstream/main
        aria-live="polite"
      >
        {status.message}
      </p>

      {status.barcode && (
<<<<<<< HEAD
        <p className="pop mt-3 inline-flex rounded-lg bg-[#F1F5F9] px-2 py-1 font-mono text-xs text-[#0F172A] dark:bg-slate-800 dark:text-slate-200">
=======
        <p className="mt-3 inline-flex rounded-lg bg-[#F1F5F9] px-2 py-1 font-mono text-xs text-[#0F172A] dark:bg-slate-800 dark:text-slate-200">
>>>>>>> upstream/main
          {status.barcode}
        </p>
      )}

      <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        The product page loads the Open Food Facts data on the server. If a
        barcode has no product, that page says so.
      </p>
    </article>
  );
}
