"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-9 w-16 rounded-full border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color theme"
<<<<<<< HEAD
      className="btn-press flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-500 ${
=======
      className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
>>>>>>> upstream/main
          !isDark
            ? "bg-white text-amber-500 shadow-xs"
            : "text-slate-400 hover:text-slate-200"
        }`}
      >
<<<<<<< HEAD
        <Sun key={String(isDark)} className={`h-4 w-4 ${!isDark ? "icon-pop" : ""}`} />
      </span>
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-500 ${
=======
        <Sun className="h-4 w-4" />
      </span>
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
>>>>>>> upstream/main
          isDark
            ? "bg-slate-800 text-emerald-400 shadow-xs"
            : "text-slate-500 hover:text-slate-700"
        }`}
      >
<<<<<<< HEAD
        <Moon key={String(isDark)} className={`h-4 w-4 ${isDark ? "icon-pop" : ""}`} />
=======
        <Moon className="h-4 w-4" />
>>>>>>> upstream/main
      </span>
    </button>
  );
}