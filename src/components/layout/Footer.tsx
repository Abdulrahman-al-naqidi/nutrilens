import Link from "next/link";
import { ScanBarcode, ExternalLink } from "lucide-react";

const TEAM_MEMBERS = [
  "Abdulrahman Al-Naqidi",
  "Engy Saeed",
  "Mayada Mahmoud",
  "Walaa Hisham",
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
<<<<<<< HEAD
    <footer className="reveal mt-16 border-t border-slate-200/70 bg-white/70 backdrop-blur-sm transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#0D131A]/70">
=======
    <footer className="mt-16 border-t border-slate-200/80 bg-white transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#0B0F19]">
>>>>>>> upstream/main
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Link href="/" className="inline-flex items-center gap-2">
<<<<<<< HEAD
              <span className="logo-3d flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 text-white">
=======
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white">
>>>>>>> upstream/main
                <ScanBarcode className="h-4 w-4" />
              </span>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                NutriLens
              </span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Smart barcode scanning &amp; nutritional insights powered by Open Food Facts.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <Link
              href="/"
<<<<<<< HEAD
              className="link-draw transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
=======
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
>>>>>>> upstream/main
            >
              Home
            </Link>
            <Link
              href="/scan"
<<<<<<< HEAD
              className="link-draw transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
=======
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
>>>>>>> upstream/main
            >
              Scan
            </Link>
            <Link
              href="/history"
<<<<<<< HEAD
              className="link-draw transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
=======
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
>>>>>>> upstream/main
            >
              History
            </Link>
            <a
              href="https://world.openfoodfacts.org"
              target="_blank"
              rel="noopener noreferrer"
<<<<<<< HEAD
              className="link-draw inline-flex items-center gap-1 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
=======
              className="inline-flex items-center gap-1 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
>>>>>>> upstream/main
            >
              <span>Open Food Facts</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/Engy2003/nutrilens"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
<<<<<<< HEAD
              className="link-draw inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
=======
              className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
>>>>>>> upstream/main
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/70 dark:text-slate-400">
          <p>© {currentYear} NutriLens. All rights reserved.</p>
          <p>
            Built by{" "}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {TEAM_MEMBERS.join(" · ")}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}