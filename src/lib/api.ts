import { Product } from "@/types/product";

const BASE_URL =
  process.env.NEXT_PUBLIC_OFF_BASE_URL || "https://world.openfoodfacts.org";
const USER_AGENT =
  process.env.NEXT_PUBLIC_OFF_USER_AGENT ||
  "NutriLens/1.0 (https://github.com/Engy2003/nutrilens)";

const PRODUCT_FIELDS = [
  "code",
  "product_name",
  "brands",
  "quantity",
  "image_front_url",
  "image_front_small_url",
  "nutriscore_grade",
  "nutriscore_score",
  "nova_group",
  "ecoscore_grade",
  "categories_tags",
  "categories_hierarchy",
  "ingredients_text",
  "allergens_tags",
  "additives_tags",
  "nutriments",
  "nutrient_levels",
].join(",");

export async function getProductByBarcode(
  barcode: string
): Promise<Product | null> {
  const cleanCode = barcode.trim();
  if (!/^\d{4,14}$/.test(cleanCode)) return null;

  try {
    const res = await fetch(
      `${BASE_URL}/api/v2/product/${cleanCode}.json?fields=${PRODUCT_FIELDS}`,
      {
        headers: { "User-Agent": USER_AGENT },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) return null;
    const data = await res.json();

    if (data.status === 0 || !data.product) return null;

    return {
      ...data.product,
      code: data.product.code || cleanCode,
      product_name: data.product.product_name || "Unnamed Product",
      nutriscore_grade: data.product.nutriscore_grade || "unknown",
      ecoscore_grade: data.product.ecoscore_grade || "unknown",
      nova_group: data.product.nova_group || null,
    };
  } catch {
    return null;
  }
}

export async function getHealthierAlternatives(
  categoriesTags: string[] | undefined,
  currentBarcode: string
): Promise<Product[]> {
  if (!categoriesTags || categoriesTags.length === 0) return [];

  const targetCategory = categoriesTags[categoriesTags.length - 1];

  try {
    const url = `${BASE_URL}/api/v2/search?categories_tags=${encodeURIComponent(
      targetCategory
    )}&nutriscore_grade=a,b&page_size=8&fields=code,product_name,brands,quantity,image_front_small_url,image_front_url,nutriscore_grade,nova_group,nutriments`;

    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];
    const data = await res.json();

    const products: Product[] = data.products || [];
    return products
      .filter((item) => item.code !== currentBarcode && item.product_name)
      .slice(0, 3);
  } catch {
    return [];
  }
}

<<<<<<< HEAD
export async function searchProductsByName(
  query: string,
  countryTag?: string
): Promise<Product[]> {
=======
export async function searchProductsByName(query: string): Promise<Product[]> {
>>>>>>> upstream/main
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  try {
    const url = `${BASE_URL}/cgi/search.pl?search_terms=${encodeURIComponent(
      cleanQuery
<<<<<<< HEAD
    )}&search_simple=1&action=process&json=1${
      countryTag
        ? `&tagtype_0=countries&tag_contains_0=contains&tag_0=${encodeURIComponent(
            countryTag.replace(/^en:/, "")
          )}`
        : ""
    }&page_size=12&fields=code,product_name,brands,quantity,image_front_small_url,nutriscore_grade,nova_group`;
=======
    )}&search_simple=1&action=process&json=1&page_size=12&fields=code,product_name,brands,quantity,image_front_small_url,nutriscore_grade,nova_group`;
>>>>>>> upstream/main

    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return (data.products || []).filter(
      (item: Product) => item.code && item.product_name
    );
  } catch {
    return [];
  }
}