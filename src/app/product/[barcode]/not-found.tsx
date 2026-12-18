import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Product Not Found
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        This barcode is not registered in Open Food Facts yet. Try scanning
        another product or searching by name.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/scan"
          className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600"
        >
          Scan Another Product
        </Link>
        <Link
          href="/"
          className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}