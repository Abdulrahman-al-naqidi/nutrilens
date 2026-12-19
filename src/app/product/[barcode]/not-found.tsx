import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
<<<<<<< HEAD
      <div className="cube-wrap rise" aria-hidden="true">
        <div className="cube" style={{ "--s": "64px", animationDuration: "14s" } as React.CSSProperties}>
          {["f1", "f2", "f3", "f4", "f5", "f6"].map((face) => (
            <div key={face} className={`face ${face}`}>
              {[2, 1, 3, 1, 2, 3, 1, 2, 1, 3].map((w, i) => (
                <i key={i} className={i % 2 === 0 ? "k" : ""} style={{ flexGrow: w, flexBasis: 0 }} />
              ))}
            </div>
          ))}
        </div>
        <div className="cube-shadow" style={{ marginTop: "22px", width: "64px" }} />
      </div>
      <h2 className="rise mt-6 text-2xl font-bold text-slate-900 dark:text-white" style={{ "--d": "150ms" } as React.CSSProperties}>
        Product Not Found
      </h2>
      <p className="rise mt-2 text-sm text-slate-600 dark:text-slate-400" style={{ "--d": "250ms" } as React.CSSProperties}>
        This barcode is not registered in Open Food Facts yet. Try scanning
        another product or searching by name.
      </p>
      <div className="rise mt-6 flex flex-wrap items-center justify-center gap-3" style={{ "--d": "350ms" } as React.CSSProperties}>
        <Link
          href="/scan"
          className="btn-shine rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600"
=======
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
>>>>>>> upstream/main
        >
          Scan Another Product
        </Link>
        <Link
          href="/"
<<<<<<< HEAD
          className="btn-press rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1D2733] dark:text-slate-200 dark:hover:bg-slate-700"
=======
          className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:bg-slate-700"
>>>>>>> upstream/main
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}