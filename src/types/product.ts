export type NutriScoreGrade = "a" | "b" | "c" | "d" | "e" | "unknown";
export type EcoScoreGrade = "a" | "b" | "c" | "d" | "e" | "unknown";
export type NovaGroup = 1 | 2 | 3 | 4 | null;
export type NutrientLevel = "low" | "moderate" | "high" | undefined;
export type AdditiveRisk = "safe" | "moderate" | "avoid";

export interface Nutriments {
  "energy-kcal_100g"?: number;
  energy_100g?: number;
  sugars_100g?: number;
  "saturated-fat_100g"?: number;
  fat_100g?: number;
  salt_100g?: number;
  proteins_100g?: number;
  fiber_100g?: number;
}

export interface NutrientLevels {
  sugars?: NutrientLevel;
  "saturated-fat"?: NutrientLevel;
  fat?: NutrientLevel;
  salt?: NutrientLevel;
}

export interface Product {
  code: string;
  product_name: string;
  brands?: string;
  quantity?: string;
  image_front_url?: string;
  image_front_small_url?: string;
  nutriscore_grade?: NutriScoreGrade;
  nutriscore_score?: number;
  nova_group?: NovaGroup;
  ecoscore_grade?: EcoScoreGrade;
  categories_tags?: string[];
  categories_hierarchy?: string[];
  ingredients_text?: string;
  allergens_tags?: string[];
  additives_tags?: string[];
  nutriments?: Nutriments;
  nutrient_levels?: NutrientLevels;
}

export interface ScannedItem {
  code: string;
  product_name: string;
  brands: string;
  quantity?: string;
  image_url?: string;
  nutriscore_grade: NutriScoreGrade;
  nova_group: NovaGroup;
  scanned_at: string;
}

export interface AdditiveInfo {
  code: string;
  name: string;
  risk: AdditiveRisk;
  description: string;
}