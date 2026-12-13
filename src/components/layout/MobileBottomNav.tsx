"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ScanBarcode, History } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-6 py-2 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-[#0B0F19]/95">
      <div className="mx-auto flex max-w-sm items-center justify-around">
        <Link
          href="/"
          className={`flex flex-col items-center gap-1 text-xs font-medium ${
            pathname === "/"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/scan"
          aria-label="Scan Barcode"
          className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition-transform active:scale-95"
        >
          <ScanBarcode className="h-6 w-6" />
        </Link>

        <Link
          href="/history"
          className={`flex flex-col items-center gap-1 text-xs font-medium ${
            pathname === "/history"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <History className="h-5 w-5" />
          <span>History</span>
        </Link>
      </div>
    </nav>
  );
}