import { NutriScoreGrade, NovaGroup } from "@/types/product";
import { NUTRISCORE_STYLES, getNovaInfo } from "@/lib/nutri-utils";

export function normalizeGrade(grade?: string | null): NutriScoreGrade {
  const g = (grade || "").toLowerCase();
  return ["a", "b", "c", "d", "e"].includes(g) ? (g as NutriScoreGrade) : "unknown";
}

export function NutriScoreBadge({ grade }: { grade?: string | null }) {
  const style = NUTRISCORE_STYLES[normalizeGrade(grade)];
  return (
    <span
      title={`Nutri-Score: ${style.description}`}
<<<<<<< HEAD
      className={`pop inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold shadow-xs ${style.bg} ${style.text}`}
    >
=======
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${style.bg} ${style.text}`}
    >
      <span className="font-medium opacity-80">Nutri</span>
>>>>>>> upstream/main
      {style.label}
    </span>
  );
}

export function NovaBadge({ group }: { group?: NovaGroup | number | null }) {
  if (!group) return null;
  const info = getNovaInfo(group as NovaGroup);
  return (
    <span
      title={`NOVA ${group}: ${info.title}`}
<<<<<<< HEAD
      className={`pop inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold shadow-xs ${info.color}`}
=======
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold ${info.color}`}
>>>>>>> upstream/main
    >
      NOVA {group}
    </span>
  );
}
