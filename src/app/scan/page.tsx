import type { Metadata } from "next";
import { ScannerView } from "@/components/scanner/ScannerView";

export const metadata: Metadata = {
  title: "Scan",
  description:
    "Scan a food barcode with your camera, type the code, or upload a package photo to open its Nutri-Score, NOVA level, and additives.",
  alternates: { canonical: "/scan" },
};

export default function ScanPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <ScannerView />
    </div>
  );
}
