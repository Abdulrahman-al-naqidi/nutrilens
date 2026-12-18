"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ImageUp, Keyboard } from "lucide-react";
import { LiveCameraPanel } from "./LiveCameraPanel";
import { ManualEntryPanel } from "./ManualEntryPanel";
import { UploadPanel } from "./UploadPanel";
import { TestBarcodesCard } from "./TestBarcodesCard";
import { LookupStatusCard } from "./LookupStatusCard";
import {
  IDLE_STATUS,
  SCAN_MODES,
  isValidBarcode,
  type ScanMode,
  type ScannerStatus,
} from "./scannerConfig";

const MODE_ICONS = {
  camera: Camera,
  manual: Keyboard,
  upload: ImageUp,
} as const;

export function ScannerView() {
  const router = useRouter();
  const [mode, setMode] = useState<ScanMode>("camera");
  const [status, setStatus] = useState<ScannerStatus>(IDLE_STATUS);
  const lastHandled = useRef<string | null>(null);

  const reportStatus = useCallback((next: ScannerStatus) => {
    setStatus(next);
  }, []);

  const openProduct = useCallback(
    (barcode: string) => {
      const code = barcode.trim();

      if (!isValidBarcode(code)) {
        setStatus({
          kind: "error",
          barcode: code,
          message:
            "That code is not a product barcode. A product barcode is 4 to 14 digits.",
        });
        return;
      }

      if (lastHandled.current === code) return;
      lastHandled.current = code;

      setStatus({
        kind: "reading",
        barcode: code,
        message: `Barcode ${code} read. Opening the product analysis…`,
      });
      router.push(`/product/${code}`);
    },
    [router]
  );

  const selectMode = (next: ScanMode) => {
    setMode(next);
    setStatus(IDLE_STATUS);
  };

  const handleTabKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    event.preventDefault();
    const currentIndex = SCAN_MODES.findIndex((item) => item.id === mode);
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + offset + SCAN_MODES.length) % SCAN_MODES.length;
    selectMode(SCAN_MODES[nextIndex].id);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Barcode Scanner
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-400">
            Scan with your camera, type an EAN/UPC code, or upload a package
            photo.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scanner input modes"
          onKeyDown={handleTabKeys}
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1 md:self-auto dark:border-slate-800 dark:bg-slate-900"
        >
          {SCAN_MODES.map((item) => {
            const Icon = MODE_ICONS[item.id];
            const isActive = mode === item.id;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`scan-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`scan-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectMode(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] sm:px-4 ${
                  isActive
                    ? "bg-white font-semibold text-[#0F172A] shadow-sm dark:bg-slate-800 dark:text-white"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div
            role="tabpanel"
            id={`scan-panel-${mode}`}
            aria-labelledby={`scan-tab-${mode}`}
          >
            {mode === "camera" && (
              <LiveCameraPanel onDetected={openProduct} onStatus={reportStatus} />
            )}
            {mode === "manual" && (
              <ManualEntryPanel onSubmit={openProduct} onStatus={reportStatus} />
            )}
            {mode === "upload" && (
              <UploadPanel onDetected={openProduct} onStatus={reportStatus} />
            )}
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-4">
          <TestBarcodesCard onPick={openProduct} />
          <LookupStatusCard status={status} />
        </aside>
      </div>
    </div>
  );
}
