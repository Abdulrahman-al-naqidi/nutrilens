import type { NutriScoreGrade, ScannedItem } from "@/types/product";

export type HistoryFilter = "all" | "healthy" | "moderate" | "limit";

export const FILTERS: { id: HistoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "healthy", label: "Healthy (A–B)" },
  { id: "moderate", label: "Moderate (C)" },
  { id: "limit", label: "Limit (D–E)" },
];

const GRADES_BY_FILTER: Record<Exclude<HistoryFilter, "all">, NutriScoreGrade[]> = {
  healthy: ["a", "b"],
  moderate: ["c"],
  limit: ["d", "e"],
};

export function matchesFilter(item: ScannedItem, filter: HistoryFilter): boolean {
  if (filter === "all") return true;
  return GRADES_BY_FILTER[filter].includes(item.nutriscore_grade);
}

export function formatScanTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfScan = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfScan.getTime()) / 86_400_000
  );

  const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (diffDays === 0) return `Today, ${time}`;
  if (diffDays === 1) return `Yesterday, ${time}`;
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
}
