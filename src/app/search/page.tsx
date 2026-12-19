import type { Metadata } from "next";
import { redirect } from "next/navigation";
<<<<<<< HEAD
import { headers } from "next/headers";
=======
>>>>>>> upstream/main
import { searchProductsByName } from "@/lib/api";
import { SearchHeader } from "@/components/home/SearchHeader";
import { SearchResults } from "@/components/home/SearchResults";
import { SearchEmptyState } from "@/components/home/SearchEmptyState";
<<<<<<< HEAD
import { SearchMarketFilter } from "@/components/home/SearchMarketFilter";
import { buildMarketFromIso, MARKET_OPTIONS } from "@/lib/product-logic";
import { BARCODE_PATTERN } from "@/components/home/constants";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; country?: string }>;
=======
import { BARCODE_PATTERN } from "@/components/home/constants";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
>>>>>>> upstream/main
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  return { title: q.trim() ? `Search: ${q.trim()}` : "Search" };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
<<<<<<< HEAD
  const { q = "", country = "GLOBAL" } = await searchParams;
=======
  const { q = "" } = await searchParams;
>>>>>>> upstream/main
  const query = q.trim();

  // A barcode typed in the URL goes straight to the product page
  if (BARCODE_PATTERN.test(query)) redirect(`/product/${query}`);

<<<<<<< HEAD
  const headerList = await headers();
  const autoIso =
    [headerList.get("x-vercel-ip-country"), headerList.get("cf-ipcountry")].find(
      (c) => c && c !== "XX" && c !== "T1"
    ) ||
    headerList.get("accept-language")?.match(/[a-z]{2,3}[-_]([A-Za-z]{2})\b/)?.[1] ||
    null;
  const autoMarket = autoIso ? buildMarketFromIso(autoIso, true) : null;

  const code = country.toUpperCase();
  const selected = MARKET_OPTIONS.some((m) => m.code === code) ? code : "GLOBAL";
  const market =
    selected === "AUTO"
      ? autoMarket
      : selected === "GLOBAL"
        ? null
        : buildMarketFromIso(selected);

  const products = query ? await searchProductsByName(query, market?.tag) : [];
=======
  const products = query ? await searchProductsByName(query) : [];
>>>>>>> upstream/main

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SearchHeader query={query} count={products.length} />

<<<<<<< HEAD
      {query && (
        <SearchMarketFilter
          query={query}
          value={selected}
          autoLabel={autoMarket?.label}
        />
      )}

=======
>>>>>>> upstream/main
      {!query ? (
        <SearchEmptyState variant="idle" />
      ) : products.length === 0 ? (
        <SearchEmptyState variant="none" query={query} />
      ) : (
<<<<<<< HEAD
        <SearchResults key={`${query}-${selected}`} products={products} />
=======
        <SearchResults key={query} products={products} />
>>>>>>> upstream/main
      )}
    </div>
  );
}
