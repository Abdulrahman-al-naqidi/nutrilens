/** Shared constants for the home and search pages. */

/** A barcode is 4–14 digits (EAN-8, UPC-A, EAN-13, ...). */
export const BARCODE_PATTERN = /^\d{4,14}$/;

export const NUTELLA_BARCODE = "3017620422003";

export const POPULAR_SEARCHES = [
  "Nutella",
  "Greek yogurt",
  "Orange juice",
  "Corn flakes",
  "Olive oil",
  "Oat milk",
] as const;

export const searchHref = (term: string) => `/search?q=${encodeURIComponent(term)}`;

/** The search API returns a single page of results (see `searchProductsByName`). */
export const SEARCH_PAGE_SIZE = 12;
