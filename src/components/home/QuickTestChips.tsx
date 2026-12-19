import Link from "next/link";
import { NUTELLA_BARCODE, searchHref } from "./constants";

const CHIPS = [
  { label: "Try: Nutella 400g", href: `/product/${NUTELLA_BARCODE}` },
  { label: "Aquafina Water", href: searchHref("aquafina water") },
  { label: "Oat Milk", href: searchHref("oat milk") },
];

export function QuickTestChips() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
        Quick test:
      </span>
<<<<<<< HEAD
      {CHIPS.map((chip, i) => (
        <Link
          key={chip.href}
          href={chip.href}
          style={{ "--i": i, "--d": "1000ms" } as React.CSSProperties}
          className="pop btn-press rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
=======
      {CHIPS.map((chip) => (
        <Link
          key={chip.href}
          href={chip.href}
          className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
>>>>>>> upstream/main
        >
          {chip.label}
        </Link>
      ))}
    </div>
  );
}
