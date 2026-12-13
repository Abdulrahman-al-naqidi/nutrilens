// SSR Product Analysis page. Use getProductByBarcode & getHealthierAlternatives from "@/lib/api" (or MOCK_PRODUCTS during UI dev).
// Put sub-components inside: src/components/product/

import type { Metadata } from "next";
import { getProductByBarcode } from "@/lib/api";

interface ProductPageProps {
  params: Promise<{ barcode: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { barcode } = await params;
  const product = await getProductByBarcode(barcode);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.product_name} — Nutri-Score ${product.nutriscore_grade?.toUpperCase()}`,
    description: `Inspect nutritional breakdown, NOVA processing level, additives, and healthier alternatives for ${product.product_name}.`,
    alternates: { canonical: `/product/${barcode}` },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { barcode } = await params;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">Product Analysis: {barcode}</h1>
    </div>
  );
}