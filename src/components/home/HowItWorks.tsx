import { ArrowLeftRight, FlaskConical, ScanBarcode } from "lucide-react";

const STEPS = [
  {
    icon: ScanBarcode,
    title: "Scan Barcode",
    text: "Point your camera at any EAN or UPC barcode, upload a photo, or search by product name.",
  },
  {
    icon: FlaskConical,
    title: "Decode Ingredients & Additives",
    text: "Inspect Nutri-Score, NOVA ultra-processing rank, allergens, and plain-English E-number safety ratings.",
  },
  {
    icon: ArrowLeftRight,
    title: "Switch to Healthier Alternatives",
    text: "Compare top-rated products in the exact same category with lower sugar, salt, and saturated fat.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6">
<<<<<<< HEAD
      <div className="reveal">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          How NutriLens Works
        </h2>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          From grocery aisle barcode to science-backed nutritional clarity in under a second
        </p>
      </div>

      <ol className="mt-6 grid gap-5 md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            style={{ "--i": i } as React.CSSProperties}
            className="reveal-flip"
          >
            <div
              data-tilt="8"
              className="group relative h-full rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-xs backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-4 select-none text-5xl font-black tracking-tighter text-emerald-500/10 dark:text-emerald-400/10"
              >
                0{i + 1}
              </span>
              <span className="icon-3d relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 shadow-xs dark:from-emerald-500/15 dark:to-emerald-500/5 dark:text-emerald-400">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {text}
              </p>
            </div>
=======
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
        How NutriLens Works
      </h2>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
        From grocery aisle barcode to science-backed nutritional clarity in under a second
      </p>

      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {text}
            </p>
>>>>>>> upstream/main
          </li>
        ))}
      </ol>
    </section>
  );
}
