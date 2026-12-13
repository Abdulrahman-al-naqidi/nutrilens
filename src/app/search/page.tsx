// [Home & Search]: Display search results for `q` using searchProductsByName(q) from "@/lib/api".

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">Search Results for: {q}</h1>
    </div>
  );
}