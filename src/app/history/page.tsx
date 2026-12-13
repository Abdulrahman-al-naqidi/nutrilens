// [History]: Import { history, isLoaded, removeScan, clearHistory } from "@/hooks/useScanHistory".
// Build grade filters (All, Healthy A-B, Moderate C, Limit D-E), history grid cards, and empty state.
// Put sub-components inside: src/components/history/

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">Your Scan History (In Progress)</h1>
    </div>
  );
}