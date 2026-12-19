import { NutriScoreGrade, EcoScoreGrade, NovaGroup } from "@/types/product";

export const NUTRISCORE_STYLES: Record<
  NutriScoreGrade,
  { label: string; bg: string; text: string; description: string }
> = {
  a: {
    label: "A",
    bg: "bg-[#038141]",
    text: "text-white",
    description: "Excellent nutritional quality",
  },
  b: {
    label: "B",
    bg: "bg-[#85BB2F]",
    text: "text-white",
    description: "Good nutritional quality",
  },
  c: {
    label: "C",
    bg: "bg-[#FECB02]",
    text: "text-slate-900",
    description: "Average nutritional quality",
  },
  d: {
    label: "D",
    bg: "bg-[#EE8100]",
    text: "text-white",
    description: "Poor nutritional quality",
  },
  e: {
    label: "E",
    bg: "bg-[#E63E11]",
    text: "text-white",
    description: "Low nutritional quality — limit intake",
  },
  unknown: {
    label: "?",
    bg: "bg-slate-400 dark:bg-slate-700",
    text: "text-white",
    description: "Nutritional score unavailable",
  },
};

export const ECOSCORE_STYLES: Record<
  EcoScoreGrade,
  { label: string; bg: string; text: string; description: string }
> = {
  a: { label: "A", bg: "bg-[#038141]", text: "text-white", description: "Very low environmental impact" },
  b: { label: "B", bg: "bg-[#85BB2F]", text: "text-white", description: "Low environmental impact" },
  c: { label: "C", bg: "bg-[#FECB02]", text: "text-slate-900", description: "Moderate environmental impact" },
  d: { label: "D", bg: "bg-[#EE8100]", text: "text-white", description: "High environmental impact" },
  e: { label: "E", bg: "bg-[#E63E11]", text: "text-white", description: "Very high environmental impact" },
  unknown: { label: "?", bg: "bg-slate-400 dark:bg-slate-700", text: "text-white", description: "Environmental data unavailable" },
};

export const NOVA_DESCRIPTIONS: Record<number, { title: string; color: string }> = {
  1: { title: "Unprocessed or minimally processed", color: "bg-emerald-500 text-white" },
  2: { title: "Processed culinary ingredients", color: "bg-lime-500 text-white" },
  3: { title: "Processed foods", color: "bg-amber-500 text-slate-900" },
  4: { title: "Ultra-processed food", color: "bg-red-500 text-white" },
};

export function getNovaInfo(group: NovaGroup) {
  if (!group || !NOVA_DESCRIPTIONS[group]) {
    return { title: "Processing level unknown", color: "bg-slate-400 text-white" };
  }
  return NOVA_DESCRIPTIONS[group];
}