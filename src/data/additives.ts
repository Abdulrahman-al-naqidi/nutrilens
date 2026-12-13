import { AdditiveInfo } from "@/types/product";

export const ADDITIVES_DICTIONARY: Record<string, AdditiveInfo> = {
  e322: {
    code: "E322",
    name: "Lecithins",
    risk: "safe",
    description: "Plant-derived emulsifier (soy or sunflower) used to blend ingredients smoothly.",
  },
  e330: {
    code: "E330",
    name: "Citric Acid",
    risk: "safe",
    description: "Natural acid found in citrus fruits used as a preservative and flavor enhancer.",
  },
  e300: {
    code: "E300",
    name: "Ascorbic Acid (Vitamin C)",
    risk: "safe",
    description: "Antioxidant used to prevent oxidation and preserve freshness.",
  },
  e415: {
    code: "E415",
    name: "Xanthan Gum",
    risk: "safe",
    description: "Fermented plant-based thickener and stabilizer.",
  },
  e471: {
    code: "E471",
    name: "Mono- and Diglycerides of Fatty Acids",
    risk: "moderate",
    description: "Emulsifiers commonly used in ultra-processed foods to improve texture.",
  },
  e150d: {
    code: "E150d",
    name: "Sulfite Ammonia Caramel",
    risk: "moderate",
    description: "Dark coloring agent widely used in sodas and sauces; limit frequent intake.",
  },
  e202: {
    code: "E202",
    name: "Potassium Sorbate",
    risk: "moderate",
    description: "Synthetic preservative used to inhibit mold and yeast growth.",
  },
  e211: {
    code: "E211",
    name: "Sodium Benzoate",
    risk: "avoid",
    description: "Synthetic preservative that may form trace benzene when combined with Vitamin C.",
  },
  e951: {
    code: "E951",
    name: "Aspartame",
    risk: "avoid",
    description: "Artificial intense sweetener; best limited in daily consumption.",
  },
  e950: {
    code: "E950",
    name: "Acesulfame K",
    risk: "avoid",
    description: "Artificial zero-calorie sweetener often paired with other sweeteners in diet drinks.",
  },
  e102: {
    code: "E102",
    name: "Tartrazine",
    risk: "avoid",
    description: "Synthetic yellow azo dye linked to sensitivity reactions in some individuals.",
  },
};

export function getAdditiveDetails(rawTag: string): AdditiveInfo {
  const cleanCode = rawTag.replace(/^en:/i, "").toLowerCase();
  if (ADDITIVES_DICTIONARY[cleanCode]) {
    return ADDITIVES_DICTIONARY[cleanCode];
  }
  return {
    code: cleanCode.toUpperCase(),
    name: "Food Additive",
    risk: "moderate",
    description: "Registered food additive used for preservation, texture, or coloring.",
  };
}