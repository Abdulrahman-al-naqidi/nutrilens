import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Product Not Found
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        This barcode is not registered in Open Food Facts yet. Try scanning another product or searching by name.
      </p>
      <Link
        href="/scan"
        className="mt-6 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-600"
      >
        Scan Another Product
      </Link>
    </div>
  );
}