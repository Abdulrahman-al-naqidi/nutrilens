import type { Product, NutriScoreGrade } from "@/types/product";

export interface EnrichedProduct extends Product {
  countries_tags?: string[];
  availableInMarket?: boolean;
  image_url?: string;
  image_small_url?: string;
  nutrition_grades?: string;
  nutrition_grade_fr?: string;
  nutrition_grades_tags?: string[];
  nutriscore_tags?: string[];
  nutriscore?: Record<string, { grade?: string } | undefined>;
}

export interface MarketContext {
  code: string;
  tag: string;
  label: string;
  isAuto?: boolean;
}

export type NutriScoreActiveGrade = "a" | "b" | "c" | "d" | "e";
export type NutriScoreResolved =
  | NutriScoreActiveGrade
  | "not-applicable"
  | "unknown";
export type EcoScoreResolved = NutriScoreActiveGrade | "unknown";
export type NovaLevel = 1 | 2 | 3 | 4;
export type TrafficLevel = "low" | "moderate" | "high" | "unknown";

export interface NutrientTrafficLights {
  sugars: TrafficLevel;
  saturatedFat: TrafficLevel;
  salt: TrafficLevel;
  totalFat: TrafficLevel;
  calories: TrafficLevel;
}

export interface ProductNutritionSnapshot {
  sugars?: number;
  saturatedFat?: number;
  totalFat?: number;
  salt?: number;
  calories?: number;
  protein?: number;
  fiber?: number;
  novaGroup: NovaLevel | null;
  trafficLights: NutrientTrafficLights;
}

export const PLACEHOLDER_PRODUCT_IMAGE = "/placeholder-product.svg";
export const MARKET_COOKIE_NAME = "nutrilens_market";
export const AUTO_GEO_COOKIE_NAME = "nutrilens_auto_geo";

export const NUTRI_SCORE_GRADES: NutriScoreActiveGrade[] = [
  "a",
  "b",
  "c",
  "d",
  "e",
];

export const NUTRI_SCORE_META: Record<
  NutriScoreActiveGrade,
  {
    shortLabel: string;
    badgeBgClass: string;
    badgeTextClass: string;
    activeBg: string;
    activeText: string;
    inactiveBg: string;
    inactiveText: string;
    description: string;
  }
> = {
  a: {
    shortLabel: "Score A",
    badgeBgClass: "bg-[#038141]",
    badgeTextClass: "text-white",
    activeBg: "#038141",
    activeText: "#FFFFFF",
    inactiveBg: "rgba(3, 129, 65, 0.16)",
    inactiveText: "#038141",
    description: "Excellent nutritional quality",
  },
  b: {
    shortLabel: "Score B",
    badgeBgClass: "bg-[#85BB2F]",
    badgeTextClass: "text-white",
    activeBg: "#85BB2F",
    activeText: "#FFFFFF",
    inactiveBg: "rgba(133, 187, 47, 0.18)",
    inactiveText: "#4D7C0F",
    description: "Good nutritional quality",
  },
  c: {
    shortLabel: "Score C",
    badgeBgClass: "bg-[#FECB02]",
    badgeTextClass: "text-slate-950",
    activeBg: "#FECB02",
    activeText: "#0F172A",
    inactiveBg: "rgba(254, 203, 2, 0.22)",
    inactiveText: "#854D0E",
    description: "Average nutritional quality",
  },
  d: {
    shortLabel: "Score D",
    badgeBgClass: "bg-[#EE8100]",
    badgeTextClass: "text-white",
    activeBg: "#EE8100",
    activeText: "#FFFFFF",
    inactiveBg: "rgba(238, 129, 0, 0.18)",
    inactiveText: "#9A3412",
    description: "Poor nutritional quality",
  },
  e: {
    shortLabel: "Score E",
    badgeBgClass: "bg-[#E63E11]",
    badgeTextClass: "text-white",
    activeBg: "#E63E11",
    activeText: "#FFFFFF",
    inactiveBg: "rgba(230, 62, 17, 0.16)",
    inactiveText: "#991B1B",
    description: "Low nutritional quality — limit intake",
  },
};

export const NOVA_META: Record<
  NovaLevel,
  { title: string; badge: string; bar: string }
> = {
  1: {
    title: "Unprocessed or minimally processed",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    bar: "bg-[#10B981]",
  },
  2: {
    title: "Processed culinary ingredients",
    badge:
      "bg-lime-500/15 text-lime-700 dark:bg-lime-500/20 dark:text-lime-300",
    bar: "bg-[#84CC16]",
  },
  3: {
    title: "Processed food product",
    badge:
      "bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    bar: "bg-[#F59E0B]",
  },
  4: {
    title: "Ultra-processed food",
    badge: "bg-[#EF4444] text-white",
    bar: "bg-[#EF4444]",
  },
};

export const ECO_SCORE_META: Record<
  EcoScoreResolved,
  { bg: string; text: string; description: string }
> = {
  a: {
    bg: "bg-[#038141]/15 dark:bg-[#038141]/25",
    text: "text-[#038141] dark:text-[#6EE7B7]",
    description: "Very low environmental footprint",
  },
  b: {
    bg: "bg-[#85BB2F]/15 dark:bg-[#85BB2F]/25",
    text: "text-[#4D7C0F] dark:text-[#BEF264]",
    description: "Low environmental impact",
  },
  c: {
    bg: "bg-[#FECB02]/20 dark:bg-[#FECB02]/25",
    text: "text-[#854D0E] dark:text-[#FDE047]",
    description: "Moderate environmental impact",
  },
  d: {
    bg: "bg-[#EE8100]/15 dark:bg-[#EE8100]/25",
    text: "text-[#9A3412] dark:text-[#FDBA74]",
    description: "High environmental impact",
  },
  e: {
    bg: "bg-[#E63E11]/15 dark:bg-[#E63E11]/25",
    text: "text-[#991B1B] dark:text-[#FCA5A5]",
    description: "Very high environmental impact",
  },
  unknown: {
    bg: "bg-slate-200/80 dark:bg-slate-700/70",
    text: "text-slate-600 dark:text-slate-300",
    description: "Environmental data unavailable",
  },
};

export const MARKET_OPTIONS = [
  { code: "AUTO", label: "Auto" },
  { code: "EG", label: "Egypt" },
  { code: "SA", label: "Saudi Arabia" },
  { code: "AE", label: "United Arab Emirates" },
  { code: "KW", label: "Kuwait" },
  { code: "QA", label: "Qatar" },
  { code: "JO", label: "Jordan" },
  { code: "MA", label: "Morocco" },
  { code: "FR", label: "France" },
  { code: "DE", label: "Germany" },
  { code: "IT", label: "Italy" },
  { code: "ES", label: "Spain" },
  { code: "GB", label: "United Kingdom" },
  { code: "US", label: "United States" },
  { code: "CA", label: "Canada" },
  { code: "GLOBAL", label: "Global Catalog" },
] as const;

const TIMEZONE_TO_ISO: Record<string, string> = {
  "Africa/Cairo": "EG",
  "Africa/Casablanca": "MA",
  "Africa/Algiers": "DZ",
  "Africa/Tunis": "TN",
  "Africa/Tripoli": "LY",
  "Africa/Khartoum": "SD",
  "Africa/Johannesburg": "ZA",
  "Africa/Lagos": "NG",
  "Africa/Nairobi": "KE",
  "Africa/Accra": "GH",
  "Asia/Riyadh": "SA",
  "Asia/Dubai": "AE",
  "Asia/Kuwait": "KW",
  "Asia/Qatar": "QA",
  "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM",
  "Asia/Amman": "JO",
  "Asia/Beirut": "LB",
  "Asia/Baghdad": "IQ",
  "Asia/Damascus": "SY",
  "Asia/Jerusalem": "PS",
  "Asia/Gaza": "PS",
  "Asia/Hebron": "PS",
  "Asia/Aden": "YE",
  "Europe/London": "GB",
  "Europe/Dublin": "IE",
  "Europe/Paris": "FR",
  "Europe/Berlin": "DE",
  "Europe/Munich": "DE",
  "Europe/Rome": "IT",
  "Europe/Madrid": "ES",
  "Europe/Lisbon": "PT",
  "Europe/Amsterdam": "NL",
  "Europe/Brussels": "BE",
  "Europe/Luxembourg": "LU",
  "Europe/Zurich": "CH",
  "Europe/Vienna": "AT",
  "Europe/Istanbul": "TR",
  "Europe/Athens": "GR",
  "Europe/Warsaw": "PL",
  "Europe/Prague": "CZ",
  "Europe/Budapest": "HU",
  "Europe/Bucharest": "RO",
  "Europe/Sofia": "BG",
  "Europe/Stockholm": "SE",
  "Europe/Oslo": "NO",
  "Europe/Copenhagen": "DK",
  "Europe/Helsinki": "FI",
  "Asia/Tokyo": "JP",
  "Asia/Seoul": "KR",
  "Asia/Shanghai": "CN",
  "Asia/Hong_Kong": "HK",
  "Asia/Taipei": "TW",
  "Asia/Kolkata": "IN",
  "Asia/Karachi": "PK",
  "Asia/Dhaka": "BD",
  "Asia/Singapore": "SG",
  "Asia/Kuala_Lumpur": "MY",
  "Asia/Jakarta": "ID",
  "Asia/Bangkok": "TH",
  "Asia/Manila": "PH",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Brisbane": "AU",
  "Australia/Perth": "AU",
  "Pacific/Auckland": "NZ",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
  "America/Anchorage": "US",
  "Pacific/Honolulu": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Montreal": "CA",
  "America/Sao_Paulo": "BR",
  "America/Argentina/Buenos_Aires": "AR",
  "America/Mexico_City": "MX",
  "America/Bogota": "CO",
  "America/Santiago": "CL",
  "America/Lima": "PE",
};

const ALLERGEN_LABELS: Record<string, string> = {
  nuts: "Nuts",
  milk: "Milk",
  soybeans: "Soy",
  gluten: "Gluten",
  peanuts: "Peanuts",
  eggs: "Eggs",
  sesame: "Sesame",
  mustard: "Mustard",
  celery: "Celery",
  fish: "Fish",
  crustaceans: "Crustaceans",
  molluscs: "Molluscs",
  lupin: "Lupin",
  "sulphur-dioxide-and-sulphites": "Sulphites",
};

export const ALLERGEN_DERIVATIVES: Record<string, string[]> = {
  nuts: [
    "brazil nuts",
    "brazil nut",
    "pine nuts",
    "pine nut",
    "hazelnuts",
    "hazelnut",
    "pistachios",
    "pistachio",
    "almonds",
    "almond",
    "walnuts",
    "walnut",
    "cashews",
    "cashew",
    "pecans",
    "pecan",
    "macadamia",
    "chestnuts",
    "chestnut",
    "noisettes",
    "noisette",
    "amandes",
    "amande",
    "noix",
    "praline",
    "marzipan",
    "nuts",
    "nut",
    "بندق",
    "لوز",
    "جوز",
    "فستق",
    "كاجو",
    "مكسرات",
  ],
  soy: [
    "soybeans",
    "soybean",
    "lecithins",
    "lecithin",
    "edamame",
    "soya",
    "soja",
    "tofu",
    "soy",
    "صويا",
    "ليسيثين",
  ],
  soybeans: [
    "soybeans",
    "soybean",
    "lecithins",
    "lecithin",
    "edamame",
    "soya",
    "soja",
    "tofu",
    "soy",
    "صويا",
    "ليسيثين",
  ],
  gluten: [
    "triticale",
    "semolina",
    "couscous",
    "gluten",
    "barley",
    "wheat",
    "durum",
    "bulgur",
    "spelt",
    "kamut",
    "farro",
    "oats",
    "oat",
    "rye",
    "malt",
    "froment",
    "avoine",
    "seigle",
    "orge",
    "blé",
    "قمح",
    "شعير",
    "شوفان",
    "جلوتين",
  ],
  milk: [
    "sodium caseinate",
    "buttermilk",
    "butterfat",
    "caseinate",
    "milkfat",
    "lactose",
    "casein",
    "butter",
    "cheese",
    "yogurt",
    "yoghurt",
    "dairy",
    "cream",
    "milk",
    "whey",
    "ghee",
    "beurre",
    "fromage",
    "crème",
    "lait",
    "حليب",
    "لبن",
    "زبدة",
    "جبن",
    "كريمة",
    "لاكتوز",
  ],
  peanuts: [
    "groundnuts",
    "groundnut",
    "arachides",
    "arachide",
    "peanuts",
    "peanut",
    "فول سوداني",
  ],
  eggs: [
    "ovalbumin",
    "egg yolks",
    "egg yolk",
    "egg whites",
    "egg white",
    "lysozyme",
    "albumin",
    "albumen",
    "eggs",
    "egg",
    "œufs",
    "œuf",
    "oeufs",
    "oeuf",
    "بيض",
  ],
  sesame: [
    "sesame seeds",
    "sesame seed",
    "gingelly",
    "sesame",
    "sésame",
    "tahini",
    "سمسم",
    "طحينة",
  ],
  mustard: [
    "mustard seeds",
    "mustard seed",
    "mustard flour",
    "moutarde",
    "mustard",
    "خردل",
  ],
  celery: ["celeriac", "céleri", "celery", "كرفس"],
  fish: [
    "anchovies",
    "anchovy",
    "salmon",
    "sardines",
    "sardine",
    "poisson",
    "tuna",
    "cod",
    "fish",
    "سمك",
    "تونة",
  ],
  crustaceans: [
    "crustaceans",
    "crustacean",
    "crustacés",
    "shrimps",
    "shrimp",
    "prawns",
    "prawn",
    "lobster",
    "crab",
    "جمبري",
    "قشريات",
  ],
  molluscs: [
    "molluscs",
    "mollusks",
    "mollusques",
    "mussels",
    "oysters",
    "clams",
    "squid",
    "calamari",
    "رخويات",
  ],
  lupin: ["lupine", "lupin", "ترمس"],
  sulphites: [
    "sulphur dioxide",
    "sulfur dioxide",
    "metabisulphite",
    "metabisulfite",
    "bisulphite",
    "bisulfite",
    "sulphites",
    "sulfites",
    "sulfite",
    "كبريتيت",
  ],
};

const GRADE_RANK: Record<NutriScoreActiveGrade, number> = {
  a: 1,
  b: 2,
  c: 3,
  d: 4,
  e: 5,
};

const VALID_GRADES = new Set<string>(NUTRI_SCORE_GRADES);

export const GENERIC_CATEGORY_TAGS = new Set([
  "en:plant-based-foods-and-beverages",
  "en:plant-based-foods",
  "en:foods",
  "en:groceries",
  "en:meals",
  "en:beverages",
  "en:non-alcoholic-beverages",
  "en:snacks",
  "en:salty-snacks",
  "en:sweet-snacks",
  "en:breakfasts",
  "en:desserts",
  "en:fats",
  "en:sugars",
  "en:sweet-foods",
  "en:dairies",
  "en:fermented-foods",
]);

const SAVORY_PATTERNS = [
  /\bsauce\b/,
  /\bchill?i\b/,
  /\bhot-sauce\b/,
  /\bvinegar\b/,
  /\bcondiment\b/,
  /\bspice\b/,
  /\bmustard\b/,
  /\bketchup\b/,
  /\bmayonnaise\b/,
  /\bbroth\b/,
  /\bsoup\b/,
  /\bwater\b/,
  /\btea\b/,
  /\bcoffee\b/,
  /\boil\b/,
  /\bolive\b/,
  /\bdairy-butter\b/,
  /\bsalted-butter\b/,
  /\ben:butters\b/,
  /\bghee\b/,
];

const JAM_KEYWORDS = [
  "jam",
  "confiture",
  "fruit-spread",
  "marmalade",
  "blueberry",
  "strawberry",
  "raspberry",
  "apricot",
  "compote",
];

const COUNTRY_SLUG_FIX: Record<string, string> = {
  turkiye: "turkey",
  czechia: "czech-republic",
};

const OFF_HEADERS = {
  "User-Agent": "NutriLens/1.0 (https://github.com/Engy2003/nutrilens)",
  Accept: "application/json",
};

export function isValidBarcode(raw: string): boolean {
  return /^\d{4,14}$/.test(raw.trim());
}

export function formatTagLabel(tag: string): string {
  return tag
    .replace(/^[a-z]{2}:/i, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function toCleanNumber(val: unknown): number | undefined {
  if (val === null || val === undefined || val === "") return undefined;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : undefined;
}

export function formatMetricValue(
  val: number | undefined,
  suffix = "",
  fallback = "—"
): string {
  if (val === undefined) return fallback;
  return `${Number(val.toFixed(2))}${suffix}`;
}

export function isActiveGrade(
  grade: string
): grade is NutriScoreActiveGrade {
  return VALID_GRADES.has(grade);
}

export function normalizeNovaGroup(raw: unknown): NovaLevel | null {
  const num = Number(raw);
  if (num === 1 || num === 2 || num === 3 || num === 4) return num;
  return null;
}

function normalizeCandidateGrade(raw: unknown): NutriScoreResolved | "" {
  if (typeof raw !== "string") return "";
  const first = raw.split(",")[0] ?? "";
  const clean = first
    .replace(/^[a-z]{2}:/i, "")
    .toLowerCase()
    .trim();
  if (isActiveGrade(clean)) return clean;
  if (clean === "not-applicable" || clean === "not_applicable") {
    return "not-applicable";
  }
  return "";
}

export function resolveNutriScoreGrade(product: Product): NutriScoreResolved {
  const enriched = product as EnrichedProduct;
  const tagCandidates = [
    ...(Array.isArray(enriched.nutrition_grades_tags)
      ? enriched.nutrition_grades_tags
      : []),
    ...(Array.isArray(enriched.nutriscore_tags)
      ? enriched.nutriscore_tags
      : []),
  ];

  const candidates: unknown[] = [
    product.nutriscore_grade,
    enriched.nutrition_grades,
    enriched.nutrition_grade_fr,
    enriched.nutriscore?.["2023"]?.grade,
    enriched.nutriscore?.["2021"]?.grade,
    ...tagCandidates,
  ];

  let sawNotApplicable = false;
  for (const candidate of candidates) {
    const normalized = normalizeCandidateGrade(candidate);
    if (normalized && isActiveGrade(normalized)) {
      return normalized;
    }
    if (normalized === "not-applicable") {
      sawNotApplicable = true;
    }
  }

  return sawNotApplicable ? "not-applicable" : "unknown";
}

export function resolveEcoScoreGrade(product: Product): EcoScoreResolved {
  const raw =
    typeof product.ecoscore_grade === "string"
      ? product.ecoscore_grade.toLowerCase().trim()
      : "";
  return isActiveGrade(raw) ? raw : "unknown";
}

export function resolveProductImage(
  product: Product,
  preferSmall = false
): string | undefined {
  const enriched = product as EnrichedProduct;
  const candidates = preferSmall
    ? [
        product.image_front_small_url,
        product.image_front_url,
        enriched.image_small_url,
        enriched.image_url,
      ]
    : [
        product.image_front_url,
        enriched.image_url,
        product.image_front_small_url,
        enriched.image_small_url,
      ];

  for (const url of candidates) {
    if (typeof url === "string" && url.trim().length > 0) {
      return url.trim();
    }
  }
  return undefined;
}

export function getPrimaryBrand(product: Product, fallback = "Brand"): string {
  if (typeof product.brands !== "string" || !product.brands.trim()) {
    return fallback;
  }
  const first = product.brands.split(",")[0]?.trim();
  return first || fallback;
}

export function getCleanProductName(
  product: Product,
  fallback = "Unnamed Product"
): string {
  return typeof product.product_name === "string" && product.product_name.trim()
    ? product.product_name.trim()
    : fallback;
}

export function formatProductTitleWithQuantity(product: Product): string {
  const name = getCleanProductName(product);
  const qty =
    typeof product.quantity === "string" ? product.quantity.trim() : "";

  if (!qty) return name;

  const compactName = name.toLowerCase().replace(/\s+/g, "");
  const compactQty = qty.toLowerCase().replace(/\s+/g, "");
  return compactName.includes(compactQty) ? name : `${name} (${qty})`;
}

export function extractCalories(product: Product): number | undefined {
  const n = (product.nutriments || {}) as Record<string, unknown>;
  const kcal = toCleanNumber(n["energy-kcal_100g"]);
  if (kcal !== undefined) return Math.round(kcal);

  const kj = toCleanNumber(n["energy-kj_100g"]);
  if (kj !== undefined) return Math.round(kj / 4.184);

  const energy = toCleanNumber(n.energy_100g);
  if (energy !== undefined) {
    return n.energy_unit === "kcal"
      ? Math.round(energy)
      : Math.round(energy / 4.184);
  }

  return undefined;
}

export function extractSalt(product: Product): number | undefined {
  const n = (product.nutriments || {}) as Record<string, unknown>;
  const salt = toCleanNumber(n.salt_100g);
  if (salt !== undefined) return salt;
  const sodium = toCleanNumber(n.sodium_100g);
  if (sodium !== undefined) return Number((sodium * 2.5).toFixed(3));
  return undefined;
}

function resolveSingleLevel(
  apiLevel: unknown,
  numericVal: number | undefined,
  lowMax: number,
  highMin: number
): TrafficLevel {
  if (apiLevel === "low" || apiLevel === "moderate" || apiLevel === "high") {
    return apiLevel;
  }
  if (numericVal === undefined) return "unknown";
  if (numericVal <= lowMax) return "low";
  if (numericVal > highMin) return "high";
  return "moderate";
}

export function getNutrientTrafficLights(
  product: Product
): NutrientTrafficLights {
  const levels = product.nutrient_levels || {};
  const n = (product.nutriments || {}) as Record<string, unknown>;

  const sugarsVal = toCleanNumber(n.sugars_100g);
  const satFatVal = toCleanNumber(n["saturated-fat_100g"]);
  const totalFatVal = toCleanNumber(n.fat_100g);
  const saltVal = extractSalt(product);
  const caloriesVal = extractCalories(product);

  return {
    sugars: resolveSingleLevel(levels.sugars, sugarsVal, 5, 22.5),
    saturatedFat: resolveSingleLevel(
      levels["saturated-fat"],
      satFatVal,
      1.5,
      5
    ),
    salt: resolveSingleLevel(levels.salt, saltVal, 0.3, 1.5),
    totalFat: resolveSingleLevel(levels.fat, totalFatVal, 3, 17.5),
    calories: resolveSingleLevel(undefined, caloriesVal, 150, 450),
  };
}

export function getProductNutritionSnapshot(
  product: Product
): ProductNutritionSnapshot {
  const n = (product.nutriments || {}) as Record<string, unknown>;
  return {
    sugars: toCleanNumber(n.sugars_100g),
    saturatedFat: toCleanNumber(n["saturated-fat_100g"]),
    totalFat: toCleanNumber(n.fat_100g),
    salt: extractSalt(product),
    calories: extractCalories(product),
    protein: toCleanNumber(n.proteins_100g),
    fiber: toCleanNumber(n.fiber_100g),
    novaGroup: normalizeNovaGroup(product.nova_group),
    trafficLights: getNutrientTrafficLights(product),
  };
}

export function extractProductAllergens(product: Product): string[] {
  const rawAllergens = Array.isArray(product.allergens_tags)
    ? product.allergens_tags
    : [];
  const mapped = rawAllergens
    .filter((t): t is string => typeof t === "string")
    .map((tag) => {
      const key = tag.replace(/^[a-z]{2}:/i, "").toLowerCase();
      return (
        ALLERGEN_LABELS[key] ||
        key.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      );
    });
  return Array.from(new Set(mapped));
}

function normalizeKey(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 14);
}

export function buildMarketFromIso(
  iso: string,
  isAuto = false
): MarketContext | null {
  const clean = iso.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return null;

  try {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    const label = names.of(clean);
    if (!label || label === clean) return null;

    const rawSlug = label
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const slug = COUNTRY_SLUG_FIX[rawSlug] || rawSlug;
    return {
      code: clean,
      tag: `en:${slug}`,
      label,
      isAuto,
    };
  } catch {
    return null;
  }
}

export function detectBrowserRegionIso(): string | null {
  try {
    if (typeof Intl !== "undefined") {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TIMEZONE_TO_ISO[tz]) {
        return TIMEZONE_TO_ISO[tz];
      }
    }
  } catch {}

  try {
    if (typeof navigator !== "undefined") {
      const langs = [navigator.language, ...(navigator.languages || [])];
      for (const lang of langs) {
        const match = lang?.match(/[-_]([A-Za-z]{2})$/);
        if (match) {
          return match[1].toUpperCase();
        }
      }
    }
  } catch {}

  return null;
}

export function inferIsoFromBarcode(barcode: string): string | null {
  if (barcode.length < 8) return null;
  const p = Number(barcode.slice(0, 3));
  if (!Number.isFinite(p)) return null;

  if (p >= 0 && p <= 139) return "US";
  if (p >= 300 && p <= 379) return "FR";
  if (p >= 400 && p <= 440) return "DE";
  if ((p >= 450 && p <= 459) || (p >= 490 && p <= 499)) return "JP";
  if (p >= 500 && p <= 509) return "GB";
  if (p >= 520 && p <= 521) return "GR";
  if (p === 528) return "LB";
  if (p === 539) return "IE";
  if (p >= 540 && p <= 549) return "BE";
  if (p === 560) return "PT";
  if (p >= 570 && p <= 579) return "DK";
  if (p === 590) return "PL";
  if (p >= 600 && p <= 601) return "ZA";
  if (p === 611) return "MA";
  if (p === 613) return "DZ";
  if (p === 619) return "TN";
  if (p === 622) return "EG";
  if (p === 625) return "JO";
  if (p === 627) return "KW";
  if (p === 628) return "SA";
  if (p === 629) return "AE";
  if (p >= 640 && p <= 649) return "FI";
  if (p >= 690 && p <= 699) return "CN";
  if (p >= 700 && p <= 709) return "NO";
  if (p >= 730 && p <= 739) return "SE";
  if (p === 750) return "MX";
  if (p >= 760 && p <= 769) return "CH";
  if (p >= 789 && p <= 790) return "BR";
  if (p >= 800 && p <= 839) return "IT";
  if (p >= 840 && p <= 849) return "ES";
  if (p === 868 || p === 869) return "TR";
  if (p >= 870 && p <= 879) return "NL";
  if (p === 880) return "KR";
  if (p === 885) return "TH";
  if (p === 888) return "SG";
  if (p === 890) return "IN";
  if (p >= 900 && p <= 919) return "AT";
  if (p >= 930 && p <= 939) return "AU";
  if (p >= 940 && p <= 949) return "NZ";

  return null;
}

export function determineTargetMarket(
  product: EnrichedProduct,
  manualCookieIso?: string,
  autoGeoIso?: string | null
): MarketContext | null {
  if (manualCookieIso) {
    const upper = manualCookieIso.trim().toUpperCase();
    if (upper === "GLOBAL") {
      return { code: "GLOBAL", tag: "", label: "Global", isAuto: false };
    }
    const fromManual = buildMarketFromIso(upper, false);
    if (fromManual) return fromManual;
  }

  if (autoGeoIso && autoGeoIso !== "XX" && autoGeoIso !== "T1") {
    const fromGeo = buildMarketFromIso(autoGeoIso, true);
    if (fromGeo) return fromGeo;
  }

  const barcodeIso = inferIsoFromBarcode(product.code);
  if (barcodeIso) {
    const fromBarcode = buildMarketFromIso(barcodeIso, true);
    if (fromBarcode) return fromBarcode;
  }

  const countries = Array.isArray(product.countries_tags)
    ? product.countries_tags.filter(
        (c) => typeof c === "string" && c.startsWith("en:")
      )
    : [];

  if (countries.length > 0) {
    return {
      code: "PRODUCT",
      tag: countries[0],
      label: formatTagLabel(countries[0]),
      isAuto: true,
    };
  }

  return null;
}

export function getValidCategoryTags(product: Product): string[] {
  if (!Array.isArray(product.categories_tags)) return [];
  return product.categories_tags.filter(
    (t): t is string =>
      typeof t === "string" &&
      t.trim().length > 0 &&
      !/unknown|undefined|null/i.test(t)
  );
}

export function getSpecificCategoryTags(product: Product): string[] {
  return getValidCategoryTags(product).filter(
    (t) => t.startsWith("en:") && !GENERIC_CATEGORY_TAGS.has(t)
  );
}

export function getProductCategoryTitle(
  product: Product,
  fallback = "Food Product"
): string {
  const specific = getSpecificCategoryTags(product);
  if (specific.length > 0) {
    return formatTagLabel(specific[specific.length - 1]);
  }

  const allValid = getValidCategoryTags(product);
  const englishTags = allValid.filter((t) => t.startsWith("en:"));
  const pool = englishTags.length > 0 ? englishTags : allValid;

  if (pool.length > 0) {
    return formatTagLabel(pool[pool.length - 1]);
  }

  return fallback;
}

export function getProductBreadcrumbs(
  product: Product,
  maxItems = 3
): string[] {
  const allValidTags = getValidCategoryTags(product);
  const englishTags = allValidTags.filter((t) => t.startsWith("en:"));
  const pool = englishTags.length > 0 ? englishTags : allValidTags;

  return pool.length > 0
    ? pool.slice(0, maxItems).map(formatTagLabel)
    : ["Food Products"];
}

export function shouldShowAlternativesSection(
  product: EnrichedProduct
): boolean {
  const specificTags = getSpecificCategoryTags(product);
  if (specificTags.length === 0) return false;

  const currentGrade = resolveNutriScoreGrade(product);
  if (currentGrade === "not-applicable") return false;

  const hasKnownGrade = isActiveGrade(currentGrade);
  const currentRank = hasKnownGrade ? GRADE_RANK[currentGrade] : 5;

  if (hasKnownGrade && currentRank <= 2) {
    return false;
  }

  const lights = getNutrientTrafficLights(product);
  const hasHighNutrient =
    lights.sugars === "high" ||
    lights.saturatedFat === "high" ||
    lights.salt === "high";

  if (!hasKnownGrade && !hasHighNutrient) {
    return false;
  }

  return true;
}

async function queryV2Search(
  params: URLSearchParams,
  timeoutMs = 7500
): Promise<EnrichedProduct[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(
      `https://world.openfoodfacts.org/api/v2/search?${params.toString()}`,
      {
        headers: OFF_HEADERS,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];
    const data: unknown = await res.json();
    if (
      data &&
      typeof data === "object" &&
      "products" in data &&
      Array.isArray((data as { products?: unknown }).products)
    ) {
      return (data as { products: EnrichedProduct[] }).products;
    }
    return [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function hasAnyNutritionData(candidate: EnrichedProduct): boolean {
  const snap = getProductNutritionSnapshot(candidate);
  return (
    snap.sugars !== undefined ||
    snap.saturatedFat !== undefined ||
    snap.salt !== undefined ||
    snap.calories !== undefined
  );
}

function isNutritionallyValidAlternative(
  currentSnap: ProductNutritionSnapshot,
  candidateSnap: ProductNutritionSnapshot
): boolean {
  if (
    currentSnap.sugars !== undefined &&
    candidateSnap.sugars !== undefined &&
    candidateSnap.sugars > currentSnap.sugars + 2
  ) {
    return false;
  }
  if (
    currentSnap.saturatedFat !== undefined &&
    candidateSnap.saturatedFat !== undefined &&
    candidateSnap.saturatedFat > currentSnap.saturatedFat + 1.5
  ) {
    return false;
  }
  if (
    currentSnap.salt !== undefined &&
    candidateSnap.salt !== undefined &&
    candidateSnap.salt > currentSnap.salt + 0.4
  ) {
    return false;
  }

  return true;
}

export async function getHealthierAlternatives(
  product: EnrichedProduct,
  market: MarketContext | null
): Promise<EnrichedProduct[]> {
  if (!shouldShowAlternativesSection(product)) return [];

  const specificTags = getSpecificCategoryTags(product);
  const currentGrade = resolveNutriScoreGrade(product);
  const hasKnownGrade = isActiveGrade(currentGrade);
  const currentRank = hasKnownGrade ? GRADE_RANK[currentGrade] : 5;
  const currentSnap = getProductNutritionSnapshot(product);
  const currentKcal = currentSnap.calories ?? 0;

  const targetGrades = (["a", "b", "c"] as NutriScoreActiveGrade[]).filter(
    (g) => GRADE_RANK[g] < currentRank
  );
  if (targetGrades.length === 0) return [];

  const allowedGrades = new Set<string>(targetGrades);
  const gradesOrFilter = targetGrades.join("|");

  const isSweet = specificTags.some((t) =>
    /sweet|chocolate|spread|dessert|biscuit|cake|jam|honey|cereal|soda|cola|soft-drink/i.test(
      t
    )
  );
  const isCocoaOrNut = specificTags.some((t) =>
    /chocolate|cocoa|hazelnut|nougat|praline|nut-butter/i.test(t)
  );

  const currentBrandKey = normalizeKey(getPrimaryBrand(product, ""));
  const currentNameKey = normalizeKey(getCleanProductName(product, ""));

  const topTags = [...specificTags].reverse().slice(0, 3);
  const allowedCategoryTags = new Set(topTags);
  const categoriesOrFilter = topTags.join("|");

  const isRegionalFilterActive = Boolean(
    market && market.code !== "GLOBAL" && market.tag
  );

  const fields =
    "code,product_name,brands,quantity,image_url,image_small_url,image_front_url,image_front_small_url,nutriscore_grade,nutrition_grades,nutrition_grade_fr,nutrition_grades_tags,nutriscore,nova_group,ecoscore_grade,nutriments,nutrient_levels,categories_tags,countries_tags";

  const searchParams = new URLSearchParams({
    categories_tags: categoriesOrFilter,
    nutrition_grades_tags: gradesOrFilter,
    sort_by: "unique_scans_n",
    page_size: "40",
    fields,
  });

  if (isRegionalFilterActive) {
    searchParams.set("countries_tags", market!.tag);
  }

  const rawResults = await queryV2Search(searchParams);

  const pool: EnrichedProduct[] = [];
  const seenCodes = new Set<string>([product.code]);
  const seenNames = new Set<string>(currentNameKey ? [currentNameKey] : []);

  for (const item of rawResults) {
    if (!item?.code || !item?.product_name || seenCodes.has(item.code)) {
      continue;
    }

    const resolvedThumb = resolveProductImage(item, true);
    if (!resolvedThumb) continue;

    const itemTags = Array.isArray(item.categories_tags)
      ? item.categories_tags
      : [];
    const sharesCategory = itemTags.some((t) => allowedCategoryTags.has(t));
    if (!sharesCategory) continue;

    const itemGrade = resolveNutriScoreGrade(item);
    if (!allowedGrades.has(itemGrade)) continue;

    if (isRegionalFilterActive) {
      const itemCountries = Array.isArray(item.countries_tags)
        ? item.countries_tags
        : [];
      if (!itemCountries.includes(market!.tag)) continue;
    }

    const itemBrandKey = normalizeKey(getPrimaryBrand(item, ""));
    const itemNameKey = normalizeKey(getCleanProductName(item, ""));

    if (currentBrandKey && itemBrandKey === currentBrandKey) continue;
    if (itemNameKey && seenNames.has(itemNameKey)) continue;

    const itemCats = itemTags.join(" ").toLowerCase();
    const combined = `${item.product_name.toLowerCase()} ${itemCats}`;

    if (isSweet) {
      if (SAVORY_PATTERNS.some((pattern) => pattern.test(combined))) continue;
      const altKcal = extractCalories(item);
      if (currentKcal > 150 && altKcal !== undefined && altKcal < 40) {
        continue;
      }
    }

    if (isCocoaOrNut && JAM_KEYWORDS.some((kw) => combined.includes(kw))) {
      continue;
    }

    if (!hasAnyNutritionData(item)) continue;
    const candidateSnap = getProductNutritionSnapshot(item);
    if (!isNutritionallyValidAlternative(currentSnap, candidateSnap)) continue;

    seenCodes.add(item.code);
    if (itemNameKey) seenNames.add(itemNameKey);
    pool.push({
      ...item,
      image_front_small_url: resolvedThumb,
      nutriscore_grade: itemGrade as NutriScoreGrade,
      availableInMarket: isRegionalFilterActive,
    });
  }

  const sorted = [...pool].sort((a, b) => {
    const gradeA = resolveNutriScoreGrade(a);
    const gradeB = resolveNutriScoreGrade(b);
    const rA = isActiveGrade(gradeA) ? GRADE_RANK[gradeA] : 6;
    const rB = isActiveGrade(gradeB) ? GRADE_RANK[gradeB] : 6;
    if (rA !== rB) return rA - rB;

    const sA = getProductNutritionSnapshot(a).sugars ?? Number.MAX_VALUE;
    const sB = getProductNutritionSnapshot(b).sugars ?? Number.MAX_VALUE;
    return sA - sB;
  });

  const finalPick: EnrichedProduct[] = [];
  const usedBrands = new Set<string>();

  for (const item of sorted) {
    if (finalPick.length >= 3) break;
    const bKey = normalizeKey(getPrimaryBrand(item, ""));
    if (bKey && usedBrands.has(bKey)) continue;
    if (bKey) usedBrands.add(bKey);
    finalPick.push(item);
  }

  if (finalPick.length < 3) {
    const picked = new Set(finalPick.map((p) => p.code));
    for (const item of sorted) {
      if (finalPick.length >= 3) break;
      if (picked.has(item.code)) continue;
      finalPick.push(item);
    }
  }

  return finalPick;
}