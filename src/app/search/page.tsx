import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { searchProductsByName } from "@/lib/api";
import { SearchHeader } from "@/components/home/SearchHeader";
import { SearchResults } from "@/components/home/SearchResults";
import { SearchEmptyState } from "@/components/home/SearchEmptyState";
import { BARCODE_PATTERN } from "@/components/home/constants";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  return { title: q.trim() ? `Search: ${q.trim()}` : "Search" };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  // A barcode typed in the URL goes straight to the product page
  if (BARCODE_PATTERN.test(query)) redirect(`/product/${query}`);

  const products = query ? await searchProductsByName(query) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SearchHeader query={query} count={products.length} />

      {!query ? (
        <SearchEmptyState variant="idle" />
      ) : products.length === 0 ? (
        <SearchEmptyState variant="none" query={query} />
      ) : (
        <SearchResults key={query} products={products} />
      )}
    </div>
  );
}
