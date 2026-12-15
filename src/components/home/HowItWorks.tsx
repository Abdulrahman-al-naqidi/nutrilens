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
          </li>
        ))}
      </ol>
    </section>
  );
}
