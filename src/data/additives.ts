export type AdditiveRisk = "safe" | "moderate" | "avoid";

export interface AdditiveInfo {
  code: string;
  name: string;
  risk: AdditiveRisk;
  description: string;
}

export const ADDITIVES_DICTIONARY: Record<string, AdditiveInfo> = {
  e100: {
    code: "E100",
    name: "Curcumin",
    risk: "safe",
    description:
      "Natural yellow-orange pigment derived from turmeric root; generally well tolerated.",
  },
  e102: {
    code: "E102",
    name: "Tartrazine",
    risk: "avoid",
    description:
      "Synthetic yellow azo dye linked to hyperactivity in sensitive children and allergic reactions.",
  },
  e110: {
    code: "E110",
    name: "Sunset Yellow FCF",
    risk: "avoid",
    description:
      "Synthetic orange-yellow azo dye that may trigger intolerance or hyperactivity in children.",
  },
  e120: {
    code: "E120",
    name: "Cochineal / Carmines",
    risk: "moderate",
    description:
      "Natural red pigment extracted from insects; not vegan and may cause rare allergic reactions.",
  },
  e122: {
    code: "E122",
    name: "Azorubine / Carmoisine",
    risk: "avoid",
    description:
      "Synthetic red azo dye associated with sensitivity and hyperactivity in children.",
  },
  e124: {
    code: "E124",
    name: "Ponceau 4R",
    risk: "avoid",
    description:
      "Synthetic red coloring restricted in several countries due to potential hyperactivity effects.",
  },
  e129: {
    code: "E129",
    name: "Allura Red AC",
    risk: "avoid",
    description:
      "Synthetic red azo dye commonly used in candies and drinks; limit intake, especially for children.",
  },
  e133: {
    code: "E133",
    name: "Brilliant Blue FCF",
    risk: "moderate",
    description:
      "Synthetic blue food dye poorly absorbed by the gut; best consumed in moderation.",
  },
  e150a: {
    code: "E150a",
    name: "Plain Caramel",
    risk: "safe",
    description:
      "Caramel coloring produced by heating carbohydrates without ammonium or sulfite compounds.",
  },
  e150c: {
    code: "E150c",
    name: "Ammonia Caramel",
    risk: "moderate",
    description:
      "Caramel coloring made with ammonia compounds; limit frequent consumption.",
  },
  e150d: {
    code: "E150d",
    name: "Sulfite Ammonia Caramel",
    risk: "moderate",
    description:
      "Dark coloring agent widely used in sodas and sauces; limit frequent intake.",
  },
  e160a: {
    code: "E160a",
    name: "Carotenes (Beta-Carotene)",
    risk: "safe",
    description:
      "Natural orange-yellow plant pigments and provitamin A antioxidants.",
  },
  e160c: {
    code: "E160c",
    name: "Paprika Extract",
    risk: "safe",
    description:
      "Natural red-orange coloring and flavoring derived from sweet red peppers.",
  },
  e170: {
    code: "E170",
    name: "Calcium Carbonate",
    risk: "safe",
    description:
      "Mineral salt used as a white coloring, acidity regulator, and calcium source.",
  },
  e171: {
    code: "E171",
    name: "Titanium Dioxide",
    risk: "avoid",
    description:
      "White mineral whitening agent banned in EU foods due to potential genotoxicity concerns.",
  },
  e200: {
    code: "E200",
    name: "Sorbic Acid",
    risk: "safe",
    description:
      "Preservative that prevents mold and yeast growth; easily metabolized by the body.",
  },
  e202: {
    code: "E202",
    name: "Potassium Sorbate",
    risk: "safe",
    description:
      "Mild preservative used to inhibit mold and yeast in dairy, baked goods, and drinks.",
  },
  e211: {
    code: "E211",
    name: "Sodium Benzoate",
    risk: "moderate",
    description:
      "Preservative in acidic foods and sodas; can form trace benzene when combined with vitamin C.",
  },
  e220: {
    code: "E220",
    name: "Sulfur Dioxide",
    risk: "moderate",
    description:
      "Preservative and antioxidant in dried fruits and drinks; may trigger asthma or sulfite sensitivity.",
  },
  e250: {
    code: "E250",
    name: "Sodium Nitrite",
    risk: "avoid",
    description:
      "Curing preservative in processed meats that can form carcinogenic nitrosamines.",
  },
  e251: {
    code: "E251",
    name: "Sodium Nitrate",
    risk: "avoid",
    description:
      "Preservative used in cured meats; converts to nitrites in the body and should be limited.",
  },
  e260: {
    code: "E260",
    name: "Acetic Acid",
    risk: "safe",
    description:
      "Main organic acid in vinegar used as a natural preservative and acidity regulator.",
  },
  e270: {
    code: "E270",
    name: "Lactic Acid",
    risk: "safe",
    description:
      "Naturally occurring organic acid used to regulate acidity and preserve fermented foods.",
  },
  e282: {
    code: "E282",
    name: "Calcium Propionate",
    risk: "safe",
    description:
      "Mold inhibitor commonly used in packaged breads and baked goods.",
  },
  e300: {
    code: "E300",
    name: "Ascorbic Acid (Vitamin C)",
    risk: "safe",
    description:
      "Essential vitamin and antioxidant used to prevent oxidation and color loss.",
  },
  e301: {
    code: "E301",
    name: "Sodium Ascorbate",
    risk: "safe",
    description:
      "Buffered form of Vitamin C used as an antioxidant and freshness stabilizer.",
  },
  e306: {
    code: "E306",
    name: "Tocopherol-Rich Extract (Vitamin E)",
    risk: "safe",
    description:
      "Natural antioxidant derived from vegetable oils to prevent fats from going rancid.",
  },
  e320: {
    code: "E320",
    name: "Butylated Hydroxyanisole (BHA)",
    risk: "avoid",
    description:
      "Synthetic antioxidant used in fats and snacks; suspected endocrine disruptor.",
  },
  e321: {
    code: "E321",
    name: "Butylated Hydroxytoluene (BHT)",
    risk: "avoid",
    description:
      "Synthetic preservative antioxidant used in oils and cereals; best avoided.",
  },
  e322: {
    code: "E322",
    name: "Lecithins",
    risk: "safe",
    description:
      "Natural emulsifier typically derived from soy or sunflower to blend oil and water.",
  },
  e330: {
    code: "E330",
    name: "Citric Acid",
    risk: "safe",
    description:
      "Natural acid found in citrus fruits used for tartness, preservation, and pH balance.",
  },
  e331: {
    code: "E331",
    name: "Sodium Citrates",
    risk: "safe",
    description:
      "Sodium salts of citric acid used as acidity regulators, emulsifiers, and flavor buffers.",
  },
  e332: {
    code: "E332",
    name: "Potassium Citrates",
    risk: "safe",
    description:
      "Potassium salts of citric acid used to control acidity and stabilize beverages.",
  },
  e334: {
    code: "E334",
    name: "Tartaric Acid",
    risk: "safe",
    description:
      "Natural fruit acid found in grapes used as an antioxidant and leavening acid.",
  },
  e338: {
    code: "E338",
    name: "Phosphoric Acid",
    risk: "moderate",
    description:
      "Acidulant used in cola drinks; excessive intake may affect dental enamel and calcium balance.",
  },
  e339: {
    code: "E339",
    name: "Sodium Phosphates",
    risk: "moderate",
    description:
      "Emulsifying salts and stabilizers; high phosphate intake should be moderated.",
  },
  e341: {
    code: "E341",
    name: "Calcium Phosphates",
    risk: "safe",
    description:
      "Mineral salts used as raising agents, anti-caking agents, and calcium fortifiers.",
  },
  e406: {
    code: "E406",
    name: "Agar",
    risk: "safe",
    description:
      "Plant-based gelling agent derived from red seaweed; rich in soluble fiber.",
  },
  e407: {
    code: "E407",
    name: "Carrageenan",
    risk: "moderate",
    description:
      "Seaweed-derived thickener that may cause digestive irritation in sensitive individuals.",
  },
  e410: {
    code: "E410",
    name: "Locust Bean Gum",
    risk: "safe",
    description:
      "Natural soluble fiber thickener extracted from carob tree seeds.",
  },
  e412: {
    code: "E412",
    name: "Guar Gum",
    risk: "safe",
    description:
      "Natural thickening fiber derived from guar beans; large amounts may cause mild bloating.",
  },
  e414: {
    code: "E414",
    name: "Acacia Gum (Gum Arabic)",
    risk: "safe",
    description:
      "Natural prebiotic dietary fiber and stabilizer harvested from acacia trees.",
  },
  e415: {
    code: "E415",
    name: "Xanthan Gum",
    risk: "safe",
    description:
      "Fermented plant-based thickener and stabilizer widely used in sauces and gluten-free foods.",
  },
  e420: {
    code: "E420",
    name: "Sorbitol",
    risk: "moderate",
    description:
      "Sugar alcohol sweetener and humectant; excessive consumption can have a laxative effect.",
  },
  e422: {
    code: "E422",
    name: "Glycerol",
    risk: "safe",
    description:
      "Moisture-retaining humectant and mild sweetener naturally present in fats.",
  },
  e440: {
    code: "E440",
    name: "Pectins",
    risk: "safe",
    description:
      "Natural fruit fiber used as a gelling agent in jams, yogurts, and desserts.",
  },
  e450: {
    code: "E450",
    name: "Diphosphates",
    risk: "moderate",
    description:
      "Leavening and emulsifying agents in baked goods and processed meats; limit excessive phosphate.",
  },
  e471: {
    code: "E471",
    name: "Mono- and Diglycerides of Fatty Acids",
    risk: "moderate",
    description:
      "Common industrial emulsifiers in baked goods and spreads; marker of ultra-processing.",
  },
  e472e: {
    code: "E472e",
    name: "DATEM",
    risk: "moderate",
    description:
      "Dough-strengthening emulsifier used in commercial breads and pastries.",
  },
  e476: {
    code: "E476",
    name: "Polyglycerol Polyricinoleate (PGPR)",
    risk: "moderate",
    description:
      "Emulsifier used in chocolate and confectionery to reduce viscosity and cocoa butter content.",
  },
  e500: {
    code: "E500",
    name: "Sodium Carbonates (Baking Soda)",
    risk: "safe",
    description:
      "Mineral raising agent and acidity regulator widely used in baking.",
  },
  e503: {
    code: "E503",
    name: "Ammonium Carbonates",
    risk: "safe",
    description:
      "Traditional leavening agent for crisp biscuits and crackers that evaporates during baking.",
  },
  e551: {
    code: "E551",
    name: "Silicon Dioxide",
    risk: "safe",
    description:
      "Anti-caking mineral powder used to keep spices, salts, and powdered mixes free-flowing.",
  },
  e621: {
    code: "E621",
    name: "Monosodium Glutamate (MSG)",
    risk: "moderate",
    description:
      "Savory umami flavor enhancer; safe for most people, though high doses may cause mild sensitivity.",
  },
  e627: {
    code: "E627",
    name: "Disodium Guanylate",
    risk: "moderate",
    description:
      "Flavor enhancer often paired with MSG in savory snacks and instant noodles.",
  },
  e631: {
    code: "E631",
    name: "Disodium Inosinate",
    risk: "moderate",
    description:
      "Umami flavor enhancer frequently used alongside MSG in chips and seasoning mixes.",
  },
  e635: {
    code: "E635",
    name: "Disodium 5'-Ribonucleotides",
    risk: "moderate",
    description:
      "Blend of flavor enhancers used to intensify savory taste in processed snacks.",
  },
  e901: {
    code: "E901",
    name: "Beeswax",
    risk: "safe",
    description:
      "Natural glazing agent used on confectionery and fresh fruit coatings.",
  },
  e903: {
    code: "E903",
    name: "Carnauba Wax",
    risk: "safe",
    description:
      "Plant-derived palm wax used as a protective glossy coating on candies and fruit.",
  },
  e950: {
    code: "E950",
    name: "Acesulfame K",
    risk: "avoid",
    description:
      "Calorie-free artificial sweetener often blended with aspartame or sucralose in diet drinks.",
  },
  e951: {
    code: "E951",
    name: "Aspartame",
    risk: "avoid",
    description:
      "Artificial high-intensity sweetener; unsafe for individuals with phenylketonuria (PKU).",
  },
  e952: {
    code: "E952",
    name: "Cyclamates",
    risk: "avoid",
    description:
      "Artificial sweetener banned in the US and restricted in several regions.",
  },
  e954: {
    code: "E954",
    name: "Saccharin",
    risk: "moderate",
    description:
      "Synthetic non-caloric sweetener; limit regular daily consumption.",
  },
  e955: {
    code: "E955",
    name: "Sucralose",
    risk: "moderate",
    description:
      "Chlorinated artificial sweetener; high intake may affect gut microbiota.",
  },
  e960: {
    code: "E960",
    name: "Steviol Glycosides (Stevia)",
    risk: "safe",
    description:
      "Plant-derived zero-calorie sweetener extracted from stevia leaves.",
  },
  e965: {
    code: "E965",
    name: "Maltitol",
    risk: "moderate",
    description:
      "Sugar alcohol used in sugar-free chocolates; may cause digestive discomfort in large amounts.",
  },
  e967: {
    code: "E967",
    name: "Xylitol",
    risk: "safe",
    description:
      "Naturally occurring sugar alcohol that supports dental health; large doses may cause bloating.",
  },
  e968: {
    code: "E968",
    name: "Erythritol",
    risk: "moderate",
    description:
      "Low-calorie sugar alcohol sweetener; best consumed in moderate amounts.",
  },
};

export function getAdditiveDetails(rawTag: string): AdditiveInfo {
  const cleanCode = rawTag.replace(/^[a-z]{2}:/i, "").trim().toLowerCase();
  if (ADDITIVES_DICTIONARY[cleanCode]) {
    return ADDITIVES_DICTIONARY[cleanCode];
  }

  const baseMatch = cleanCode.match(/^(e\d{3,4})([a-z]+)$/);
  if (baseMatch && ADDITIVES_DICTIONARY[baseMatch[1]]) {
    const baseInfo = ADDITIVES_DICTIONARY[baseMatch[1]];
    return {
      ...baseInfo,
      code: `${baseMatch[1].toUpperCase()}${baseMatch[2].toLowerCase()}`,
    };
  }

  const genericVariant = cleanCode.match(/^(e\d{3,4})([a-z]*)$/);
  const formattedCode = genericVariant
    ? `${genericVariant[1].toUpperCase()}${genericVariant[2].toLowerCase()}`
    : cleanCode.toUpperCase();

  return {
    code: formattedCode,
    name: "Food Additive",
    risk: "moderate",
    description:
      "Registered food additive used for preservation, texture, or coloring.",
  };
}