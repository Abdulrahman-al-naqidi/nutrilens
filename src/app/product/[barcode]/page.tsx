import { cache } from "react";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProductByBarcode } from "@/lib/api";
import { MOCK_PRODUCTS } from "@/data/mock-products";
import {
  AUTO_GEO_COOKIE_NAME,
  MARKET_COOKIE_NAME,
  buildMarketFromIso,
  determineTargetMarket,
  getCleanProductName,
  getHealthierAlternatives,
  getProductBreadcrumbs,
  getProductCategoryTitle,
  isActiveGrade,
  isValidBarcode,
  resolveNutriScoreGrade,
  shouldShowAlternativesSection,
  type EnrichedProduct,
} from "@/lib/product-logic";
import { ProductActions } from "@/components/product/ProductActions";
import { ProductHeroCard } from "@/components/product/ProductHeroCard";
import { NutritionalBreakdown } from "@/components/product/NutritionalBreakdown";
import { IngredientsAdditives } from "@/components/product/IngredientsAdditives";
import { HealthierAlternatives } from "@/components/product/HealthierAlternatives";

interface ProductPageProps {
  params: Promise<{ barcode: string }>;
}

const fetchProductSafely = cache(
  async (barcode: string): Promise<EnrichedProduct | null> => {
    const cleanCode = barcode.trim();
    try {
      const product = await getProductByBarcode(cleanCode);
      if (product && product.product_name?.trim()) {
        return product as EnrichedProduct;
      }
    } catch {}

    return (MOCK_PRODUCTS[cleanCode] as EnrichedProduct | undefined) ?? null;
  }
);

function extractIsoFromAcceptLanguage(headerVal: string | null): string | null {
  if (!headerVal) return null;
  const parts = headerVal.split(",");
  for (const part of parts) {
    const langTag = part.split(";")[0]?.trim();
    const match = langTag?.match(/^[a-z]{2,3}[-_]([A-Za-z]{2})\b/);
    if (match) {
      return match[1].toUpperCase();
    }
  }
  return null;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { barcode } = await params;
  if (!isValidBarcode(barcode)) {
    return { title: "Invalid Barcode" };
  }

  const product = await fetchProductSafely(barcode);
  if (!product || !product.product_name?.trim()) {
    return { title: "Product Not Found" };
  }

  const cleanName = getCleanProductName(product);
  const resolvedGrade = resolveNutriScoreGrade(product);
  const gradeLabel = isActiveGrade(resolvedGrade)
    ? ` — Nutri-Score ${resolvedGrade.toUpperCase()}`
    : "";

  return {
    title: `${cleanName}${gradeLabel}`,
    description: `Inspect nutritional breakdown, NOVA processing level, additives, and healthier alternatives for ${cleanName}.`,
    alternates: { canonical: `/product/${barcode.trim()}` },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { barcode } = await params;
  if (!isValidBarcode(barcode)) {
    notFound();
  }

  const [product, headersList, cookieStore] = await Promise.all([
    fetchProductSafely(barcode),
    headers(),
    cookies(),
  ]);

  if (!product || !product.product_name?.trim()) {
    notFound();
  }

  const manualCookieIso = cookieStore.get(MARKET_COOKIE_NAME)?.value;
  const autoCookieIso = cookieStore.get(AUTO_GEO_COOKIE_NAME)?.value;
  const headerGeoIso =
    headersList.get("x-vercel-ip-country") ||
    headersList.get("cf-ipcountry") ||
    headersList.get("x-country-code");

  const resolvedAutoIso =
    (headerGeoIso && headerGeoIso !== "XX" && headerGeoIso !== "T1"
      ? headerGeoIso
      : null) ||
    autoCookieIso ||
    extractIsoFromAcceptLanguage(headersList.get("accept-language"));

  const autoRegionMarket = resolvedAutoIso
    ? buildMarketFromIso(resolvedAutoIso, true)
    : null;

  const targetMarket = determineTargetMarket(
    product,
    manualCookieIso,
    resolvedAutoIso
  );

  const showAlternatives = shouldShowAlternativesSection(product);
  const alternatives = showAlternatives
    ? await getHealthierAlternatives(product, targetMarket)
    : [];

  const breadcrumbs = getProductBreadcrumbs(product);
  const categoryTitle = getProductCategoryTitle(product, "This Category");
  const displayCode = product.code || barcode.trim();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
<<<<<<< HEAD
      <div className="rise mb-6 flex flex-wrap items-center justify-between gap-4">
=======
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
>>>>>>> upstream/main
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span
              key={`${crumb}-${idx}`}
              className="inline-flex items-center gap-1.5"
            >
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              )}
              <span
                className={
                  idx === breadcrumbs.length - 1
                    ? "font-semibold text-slate-900 dark:text-white"
                    : ""
                }
              >
                {crumb}
              </span>
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
<<<<<<< HEAD
          <span className="pop rounded-xl border border-slate-200/80 bg-slate-100/90 px-3.5 py-2 font-mono text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#1D2733] dark:text-slate-300">
=======
          <span className="rounded-xl border border-slate-200/80 bg-slate-100/90 px-3.5 py-2 font-mono text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#1E293B] dark:text-slate-300">
>>>>>>> upstream/main
            EAN {displayCode}
          </span>
          <ProductActions product={product} />
        </div>
      </div>

      <ProductHeroCard product={product} />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <NutritionalBreakdown product={product} />
        <IngredientsAdditives product={product} />
      </div>

      {showAlternatives && (
        <HealthierAlternatives
          currentProduct={product}
          alternatives={alternatives}
          categoryTitle={categoryTitle}
          marketCode={targetMarket?.code}
          marketLabel={targetMarket?.label}
          autoRegionCode={autoRegionMarket?.code}
          autoRegionLabel={autoRegionMarket?.label}
          isAutoMarket={!manualCookieIso}
        />
      )}
    </div>
  );
}