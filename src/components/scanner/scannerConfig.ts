import type { NutriScoreGrade } from "@/types/product";

export type ScanMode = "camera" | "manual" | "upload";

export type ScannerStatusKind = "idle" | "scanning" | "reading" | "error";

export interface ScannerStatus {
  kind: ScannerStatusKind;
  message: string;
  barcode?: string;
}

export interface TestBarcode {
  barcode: string;
  name: string;
  grade: NutriScoreGrade;
}

export const SCAN_MODES: ReadonlyArray<{ id: ScanMode; label: string }> = [
  { id: "camera", label: "Live Camera" },
  { id: "manual", label: "Enter Barcode Manually" },
  { id: "upload", label: "Upload Barcode Image" },
];

export const TEST_BARCODES: ReadonlyArray<TestBarcode> = [
  { barcode: "3017620422003", name: "Nutella 400g", grade: "e" },
  { barcode: "8001505005707", name: "Nocciolata Bio", grade: "b" },
];

export const BARCODE_PATTERN = /^\d{4,14}$/;

export function isValidBarcode(value: string): boolean {
  return BARCODE_PATTERN.test(value);
}

export const IDLE_STATUS: ScannerStatus = {
  kind: "idle",
  message:
    "Nothing scanned yet. Start the camera, type a barcode, or upload a photo.",
};
