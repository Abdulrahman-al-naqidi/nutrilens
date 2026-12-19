"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { CameraOff, LoaderCircle, RotateCcw } from "lucide-react";
import type { ScannerStatus } from "./scannerConfig";

type CameraState = "starting" | "running" | "stopped" | "denied" | "missing" | "failed";

type CameraErrorKind = "denied" | "missing" | "failed";

const SUPPORTED_FORMATS = [
  Html5QrcodeSupportedFormats.EAN_13,
  Html5QrcodeSupportedFormats.EAN_8,
  Html5QrcodeSupportedFormats.UPC_A,
  Html5QrcodeSupportedFormats.UPC_E,
];

const CAMERA_ERROR_COPY: Record<CameraErrorKind, { detail: string; status: string }> = {
  denied: {
    detail: "Camera access is blocked.",
    status:
      "Camera access is blocked. Allow the camera for this site in your browser, then start it again.",
  },
  missing: {
    detail: "No camera was found on this device.",
    status:
      "No camera was found on this device. Enter the barcode manually or upload a photo instead.",
  },
  failed: {
    detail: "The camera could not be started.",
    status:
      "The camera could not be started. Close any other app using it, then try again.",
  },
};

function classifyCameraError(error: unknown): CameraErrorKind {
  const name = error instanceof Error ? error.name : "";
  const message =
    typeof error === "string"
      ? error
      : error instanceof Error
        ? error.message
        : "";
  const text = `${name} ${message}`;

  if (/notallowed|permissiondenied|permission|denied|security/i.test(text)) {
    return "denied";
  }

  if (
    /notfound|devicesnotfound|overconstrained|no camera|requested device|found no/i.test(
      text
    )
  ) {
    return "missing";
  }

  return "failed";
}

interface LiveCameraPanelProps {
  onDetected: (barcode: string) => void;
  onStatus: (status: ScannerStatus) => void;
}

export function LiveCameraPanel({ onDetected, onStatus }: LiveCameraPanelProps) {
  const regionId = `scanner-live-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isMounted = useRef(false);
  const lastRead = useRef<{ code: string; at: number } | null>(null);
  const [state, setState] = useState<CameraState>("starting");
  const [detail, setDetail] = useState("Starting the camera…");

  const failCamera = useCallback(
    (kind: CameraErrorKind) => {
      setState(kind);
      setDetail(CAMERA_ERROR_COPY[kind].detail);
      onStatus({ kind: "error", message: CAMERA_ERROR_COPY[kind].status });
    },
    [onStatus]
  );

  const stopCamera = useCallback(async () => {
    const scanner = scannerRef.current;
    scannerRef.current = null;
    if (!scanner) return;

    try {
      if (scanner.isScanning) {
        await scanner.stop();
      }
      scanner.clear();
    } catch {
      // The scanner is already stopped or its element is gone.
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (!isMounted.current) return;

    // Listing cameras first surfaces the real permission or hardware error,
    // which html5-qrcode otherwise wraps in a generic start() failure.
    let cameras: Awaited<ReturnType<typeof Html5Qrcode.getCameras>> = [];

    try {
      cameras = await Html5Qrcode.getCameras();
    } catch (error) {
      if (!isMounted.current) return;
      failCamera(classifyCameraError(error));
      return;
    }

    if (!isMounted.current) return;

    if (cameras.length === 0) {
      failCamera("missing");
      return;
    }

    const scanner = new Html5Qrcode(regionId, {
      verbose: false,
      formatsToSupport: SUPPORTED_FORMATS,
      useBarCodeDetectorIfSupported: true,
    });
    scannerRef.current = scanner;

    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10 },
        (decodedText) => {
          const now = Date.now();
          const previous = lastRead.current;
          if (
            previous &&
            previous.code === decodedText &&
            now - previous.at < 4000
          ) {
            return;
          }
          lastRead.current = { code: decodedText, at: now };
          onDetected(decodedText);
        },
        () => {
          // Missing a frame is the normal state while the user aims.
        }
      );

      if (!isMounted.current) return;

      setState("running");
      setDetail("");
      onStatus({
        kind: "scanning",
        message: "Camera is live. Align a barcode inside the frame.",
      });
    } catch (error) {
      if (!isMounted.current) return;
      failCamera(classifyCameraError(error));
    }
  }, [failCamera, onDetected, onStatus, regionId]);

  const handleStop = async () => {
    await stopCamera();
    setState("stopped");
    setDetail("Camera stopped.");
    onStatus({
      kind: "idle",
      message: "Camera stopped. Start it again when you are ready to scan.",
    });
  };

  const handleRetry = async () => {
    await stopCamera();
    setState("starting");
    setDetail("Starting the camera…");
    onStatus({ kind: "scanning", message: "Starting the camera…" });
    await startCamera();
  };

  useEffect(() => {
    isMounted.current = true;
    // Wait one frame so the viewfinder element has its final size before html5-qrcode measures it.
    const frame = requestAnimationFrame(() => {
      void startCamera();
    });

    return () => {
      isMounted.current = false;
      cancelAnimationFrame(frame);
      void stopCamera();
    };
  }, [startCamera, stopCamera]);

  const isRunning = state === "running";

  return (
<<<<<<< HEAD
    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-slate-200 bg-[#0D131A] shadow-md dark:border-slate-800">
=======
    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-[#0B0F19] dark:border-slate-800">
>>>>>>> upstream/main
      <div
        id={regionId}
        className="h-full w-full [&_video]:!h-full [&_video]:!w-full [&_video]:object-cover"
      />

      {isRunning ? (
        <>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 pb-16 pt-6">
<<<<<<< HEAD
            <div className="scan-frame relative h-[40%] max-h-[220px] w-[78%] max-w-[420px] rounded-2xl border border-emerald-300/60">
              <span className="scan-laser" aria-hidden="true" />
=======
            <div className="relative h-[40%] max-h-[220px] w-[78%] max-w-[420px] rounded-2xl border border-emerald-300/60 shadow-[0_0_0_9999px_rgba(2,6,23,0.45)]">
>>>>>>> upstream/main
              <span className="absolute -left-0.5 -top-0.5 h-6 w-6 rounded-tl-2xl border-l-2 border-t-2 border-emerald-300" />
              <span className="absolute -right-0.5 -top-0.5 h-6 w-6 rounded-tr-2xl border-r-2 border-t-2 border-emerald-300" />
              <span className="absolute -bottom-0.5 -left-0.5 h-6 w-6 rounded-bl-2xl border-b-2 border-l-2 border-emerald-300" />
              <span className="absolute -bottom-0.5 -right-0.5 h-6 w-6 rounded-br-2xl border-b-2 border-r-2 border-emerald-300" />
            </div>
            <p className="text-center text-xs font-medium text-white/90 sm:text-sm">
              Align product barcode inside the frame
            </p>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex justify-center p-4">
            <button
              type="button"
              onClick={() => void handleStop()}
<<<<<<< HEAD
              className="btn-press inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
=======
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
>>>>>>> upstream/main
            >
              <CameraOff className="h-4 w-4" />
              Stop camera
            </button>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
          {state === "starting" ? (
            <LoaderCircle className="h-6 w-6 animate-spin text-emerald-300" />
          ) : (
            <CameraOff className="h-6 w-6 text-slate-400" />
          )}

          <p className="max-w-sm text-sm text-white/80">{detail}</p>

          {state !== "starting" && (
            <button
              type="button"
              onClick={() => void handleRetry()}
<<<<<<< HEAD
              className="btn-shine inline-flex items-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
=======
              className="inline-flex items-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
>>>>>>> upstream/main
            >
              <RotateCcw className="h-4 w-4" />
              {state === "stopped" ? "Start camera" : "Try again"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
