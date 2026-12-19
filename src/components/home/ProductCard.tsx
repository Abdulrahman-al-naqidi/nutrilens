import Link from "next/link";
import { Product } from "@/types/product";
import { ProductThumb } from "./ProductThumb";
import { NutriScoreBadge, NovaBadge } from "./GradeBadge";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.code}`}
<<<<<<< HEAD
      data-tilt="9"
      className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-3 transition hover:border-emerald-600/40 dark:border-slate-800 dark:bg-slate-900"
=======
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:border-emerald-700/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
>>>>>>> upstream/main
    >
      <ProductThumb
        src={product.image_front_small_url || product.image_front_url}
        alt={product.product_name}
        className="aspect-square w-full"
<<<<<<< HEAD
        lift
=======
>>>>>>> upstream/main
      />
      <h3 className="mt-3 line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
        {product.product_name}
      </h3>
      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
        {product.brands || "Unknown brand"}
        {product.quantity ? ` • ${product.quantity}` : ""}
      </p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
        <NutriScoreBadge grade={product.nutriscore_grade} />
        <NovaBadge group={product.nova_group} />
      </div>
    </Link>
  );
}
