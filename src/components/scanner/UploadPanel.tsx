"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { ImageUp, LoaderCircle } from "lucide-react";
import { isValidBarcode, type ScannerStatus } from "./scannerConfig";

const SUPPORTED_FORMATS = [
  Html5QrcodeSupportedFormats.EAN_13,
  Html5QrcodeSupportedFormats.EAN_8,
  Html5QrcodeSupportedFormats.UPC_A,
  Html5QrcodeSupportedFormats.UPC_E,
];

type UploadPhase = "idle" | "decoding" | "error";

interface UploadPanelProps {
  onDetected: (barcode: string) => void;
  onStatus: (status: ScannerStatus) => void;
}

export function UploadPanel({ onDetected, onStatus }: UploadPanelProps) {
  const regionId = `scanner-file-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const decodeFile = useCallback(
    async (file: File) => {
      setPhase("decoding");
      setMessage("");
      onStatus({
        kind: "reading",
        message: `Reading a barcode from ${file.name}…`,
      });

      const scanner = new Html5Qrcode(regionId, {
        verbose: false,
        formatsToSupport: SUPPORTED_FORMATS,
      });

      try {
        const decoded = await scanner.scanFile(file, false);

        if (!isValidBarcode(decoded)) {
          const notABarcode = `That image decoded to "${decoded}", which is not a product barcode.`;
          setPhase("error");
          setMessage(notABarcode);
          onStatus({ kind: "error", message: notABarcode });
          return;
        }

        setPhase("idle");
        onDetected(decoded);
      } catch {
        const notFound =
          "No barcode was found in that image. Move closer, avoid glare, and keep the whole code in frame.";
        setPhase("error");
        setMessage(notFound);
        onStatus({ kind: "error", message: notFound });
      } finally {
        try {
          scanner.clear();
        } catch {
          // Nothing to release when the scan failed before rendering.
        }
      }
    },
    [onDetected, onStatus, regionId]
  );

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void decodeFile(file);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void decodeFile(file);
  };

  const isDecoding = phase === "decoding";

  return (
<<<<<<< HEAD
    <div className="rounded-[20px] border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6 dark:border-slate-800 dark:bg-[#141C26]">
=======
    <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
>>>>>>> upstream/main
      <div id={regionId} className="hidden" />

      <label
        htmlFor={`${regionId}-input`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
<<<<<<< HEAD
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-all duration-300 ${
          isDragging
            ? "border-[#047857] bg-[#ECFDF5] dark:border-emerald-500 dark:bg-emerald-500/10"
            : "border-[#E2E8F0] bg-[#F4F7F5] hover:border-[#047857] dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-500"
        }`}
      >
        <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857] dark:bg-emerald-500/10 dark:text-emerald-300 ${isDragging ? "scale-125 -rotate-6" : "float-soft"} transition-transform duration-300`}>
=======
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
          isDragging
            ? "border-[#047857] bg-[#ECFDF5] dark:border-emerald-500 dark:bg-emerald-500/10"
            : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#047857] dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-500"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857] dark:bg-emerald-500/10 dark:text-emerald-300">
>>>>>>> upstream/main
          {isDecoding ? (
            <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : (
            <ImageUp className="h-5 w-5" />
          )}
        </span>

        <span className="text-sm font-semibold text-[#0F172A] dark:text-white">
          {isDecoding ? "Reading the barcode…" : "Choose a barcode photo"}
        </span>
        <span className="max-w-xs text-xs text-[#475569] dark:text-slate-400">
          Drop an image here or tap to browse. JPG, PNG or WebP with the whole
          barcode visible.
        </span>
      </label>

      <input
        ref={inputRef}
        id={`${regionId}-input`}
        type="file"
        accept="image/*"
        onChange={handleInput}
        className="sr-only"
      />

      {phase === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          {message}
        </p>
      )}
    </div>
  );
}
