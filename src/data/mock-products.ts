import { Product } from "@/types/product";

export const MOCK_PRODUCTS: Record<string, Product> = {
  "3017620422003": {
    code: "3017620422003",
    product_name: "Nutella Hazelnut Spread",
    brands: "Ferrero",
    quantity: "400g",
    image_front_url:
      "https://images.openfoodfacts.org/images/products/301/762/042/2003/front_en.633.400.jpg",
    nutriscore_grade: "e",
    nutriscore_score: 26,
    nova_group: 4,
    ecoscore_grade: "d",
    categories_tags: [
      "en:spreads",
      "en:sweet-spreads",
      "en:chocolate-spreads",
      "en:hazelnut-spreads",
    ],
    ingredients_text:
      "Sugar, Palm Oil, Hazelnuts (13%), Skimmed Milk Powder (8.7%), Fat-Reduced Cocoa (7.4%), Emulsifier: Lecithins (Soy), Vanillin.",
    allergens_tags: ["en:nuts", "en:milk", "en:soybeans"],
    additives_tags: ["en:e322"],
    nutriments: {
      "energy-kcal_100g": 539,
      sugars_100g: 56.3,
      "saturated-fat_100g": 10.6,
      fat_100g: 30.9,
      salt_100g: 0.107,
      proteins_100g: 6.3,
      fiber_100g: 3.4,
    },
    nutrient_levels: {
      sugars: "high",
      "saturated-fat": "high",
      fat: "high",
      salt: "low",
    },
  },
  "8001505005707": {
    code: "8001505005707",
    product_name: "Nocciolata Organic Hazelnut Spread",
    brands: "Rigoni di Asiago",
    quantity: "325g",
    image_front_url:
      "https://images.openfoodfacts.org/images/products/800/150/500/5707/front_en.137.400.jpg",
    nutriscore_grade: "b",
    nutriscore_score: 2,
    nova_group: 3,
    ecoscore_grade: "b",
    categories_tags: [
      "en:spreads",
      "en:sweet-spreads",
      "en:chocolate-spreads",
      "en:hazelnut-spreads",
    ],
    ingredients_text:
      "Cane sugar, hazelnut paste (18.5%), sunflower oil, skimmed milk powder, cocoa (6.5%), cocoa butter, sunflower lecithin, vanilla extract.",
    allergens_tags: ["en:nuts", "en:milk"],
    additives_tags: ["en:e322"],
    nutriments: {
      "energy-kcal_100g": 544,
      sugars_100g: 29.0,
      "saturated-fat_100g": 5.3,
      fat_100g: 32.0,
      salt_100g: 0.12,
      proteins_100g: 8.1,
      fiber_100g: 4.2,
    },
    nutrient_levels: {
      sugars: "moderate",
      "saturated-fat": "moderate",
      fat: "high",
      salt: "low",
    },
  },
};