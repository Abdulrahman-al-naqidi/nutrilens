import type { Metadata } from "next";
import { HistoryView } from "@/components/history/HistoryView";

export const metadata: Metadata = {
  title: "Scan History",
  description:
    "Review the food products you scanned with NutriLens and jump back to their Nutri-Score, NOVA level, and additives analysis.",
  alternates: { canonical: "/history" },
};

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <HistoryView />
    </div>
  );
}