"use client";

<<<<<<< HEAD
import { useCallback, useEffect, useRef, useState } from "react";
=======
import { useCallback, useRef, useState } from "react";
>>>>>>> upstream/main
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
<<<<<<< HEAD
  barcodeBars,
=======
>>>>>>> upstream/main
  isValidBarcode,
  type ScanMode,
  type ScannerStatus,
} from "./scannerConfig";

const MODE_ICONS = {
  camera: Camera,
  manual: Keyboard,
  upload: ImageUp,
} as const;

<<<<<<< HEAD
/** How long the 3D cinema plays before the product page opens (ms). */
const CINEMA_MS = 2050;
const CINEMA_REDUCED_MS = 250;

/** Particle burst positions (deterministic, so server and client agree). */
const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const radius = 150 + ((i * 53) % 130);
  return {
    x: Math.round(Math.cos(angle) * radius),
    y: Math.round(Math.sin(angle) * radius * 0.7),
    z: ((i * 97) % 260) - 80,
  };
});

/**
 * Full-screen 3D "cinema" shown the moment a barcode is read:
 * the barcode slab flies out of the dark, a laser decodes it bar by bar,
 * the digits lock in, then the camera pushes through into the product page.
 */
function ScanCinema({ code }: { code: string }) {
  const bars = barcodeBars(code, 40);
  const digits = code.split("");

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const renderBars = (className: string) => (
    <div className={`cine-bars ${className}`} aria-hidden="true">
      {bars.map((width, index) => (
        <i
          key={index}
          className={index % 2 === 0 ? "k" : ""}
          style={{ flexGrow: width, flexBasis: 0 }}
        />
      ))}
    </div>
  );

  return (
    <div className="cine" role="status" aria-live="polite" aria-label={`Barcode ${code} read. Opening product analysis.`}>
      <div className="cine-floor" aria-hidden="true" />
      <div className="cine-grain" aria-hidden="true" />
      <div className="cine-vignette" aria-hidden="true" />
      <span className="cine-corner tl" aria-hidden="true" />
      <span className="cine-corner tr" aria-hidden="true" />
      <span className="cine-corner bl" aria-hidden="true" />
      <span className="cine-corner br" aria-hidden="true" />

      <div className="cine-stage" aria-hidden="true">
        <span
          className="cine-ring"
          style={{ "--d": "min(118vw, 600px)", "--t": "9s", "--rx": "72deg", "--ry": "0deg" } as React.CSSProperties}
        />
        <span
          className="cine-ring"
          style={{ "--d": "min(98vw, 480px)", "--t": "6s", "--rx": "72deg", "--ry": "28deg" } as React.CSSProperties}
        />
        <span
          className="cine-ring"
          style={{ "--d": "min(80vw, 380px)", "--t": "12s", "--rx": "64deg", "--ry": "-34deg" } as React.CSSProperties}
        />

        <div className="cine-plate">
          <div className="f">
            <div className="cine-bar-area">
              {renderBars("dim")}
              {renderBars("lit")}
              <span className="cine-laser" />
            </div>
            <span className="cine-digits">{code}</span>
          </div>
          <div className="b" />
          <span className="e e-l" />
          <span className="e e-r" />
          <span className="e e-t" />
          <span className="e e-b" />
        </div>

        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="cine-p"
            style={
              {
                "--i": index,
                "--x": `${particle.x}px`,
                "--y": `${particle.y}px`,
                "--z": `${particle.z}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <span className="cine-flare" aria-hidden="true" />

      <div className="cine-hud">
        <p className="cine-tag">NUTRILENS · DECODING</p>
        <p className="cine-code" aria-hidden="true">
          {digits.map((digit, index) => (
            <span key={index} style={{ "--i": index } as React.CSSProperties}>
              {digit}
            </span>
          ))}
        </p>
        <div className="cine-progress" aria-hidden="true">
          <i />
        </div>
        <p className="cine-sub">Barcode locked · building the product analysis</p>
      </div>

      <div className="cine-flash" aria-hidden="true" />
    </div>
  );
}

=======
>>>>>>> upstream/main
export function ScannerView() {
  const router = useRouter();
  const [mode, setMode] = useState<ScanMode>("camera");
  const [status, setStatus] = useState<ScannerStatus>(IDLE_STATUS);
<<<<<<< HEAD
  const [cinemaCode, setCinemaCode] = useState<string | null>(null);
  const lastHandled = useRef<string | null>(null);
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (pushTimer.current) clearTimeout(pushTimer.current);
    };
  }, []);
=======
  const lastHandled = useRef<string | null>(null);
>>>>>>> upstream/main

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
<<<<<<< HEAD

      // Play the 3D cinema while the product page is prefetched in the background.
      setCinemaCode(code);
      router.prefetch(`/product/${code}`);

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (pushTimer.current) clearTimeout(pushTimer.current);
      pushTimer.current = setTimeout(
        () => router.push(`/product/${code}`),
        reduceMotion ? CINEMA_REDUCED_MS : CINEMA_MS
      );
=======
      router.push(`/product/${code}`);
>>>>>>> upstream/main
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
<<<<<<< HEAD
      {cinemaCode && <ScanCinema code={cinemaCode} />}

      <div className="rise flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18222C] dark:text-white">
            Barcode Scanner
          </h1>
          <p className="mt-1 text-sm text-[#4D5D69] dark:text-slate-400">
=======
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Barcode Scanner
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-400">
>>>>>>> upstream/main
            Scan with your camera, type an EAN/UPC code, or upload a package
            photo.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scanner input modes"
          onKeyDown={handleTabKeys}
<<<<<<< HEAD
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl border border-slate-200 bg-slate-100/80 p-1 backdrop-blur-sm md:self-auto dark:border-slate-800 dark:bg-slate-900"
=======
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1 md:self-auto dark:border-slate-800 dark:bg-slate-900"
>>>>>>> upstream/main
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
<<<<<<< HEAD
                className={`btn-press inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] sm:px-4 ${
                  isActive
                    ? "bg-white font-semibold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "icon-pop" : ""}`} key={isActive ? "on" : "off"} />
=======
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] sm:px-4 ${
                  isActive
                    ? "bg-white font-semibold text-[#0F172A] shadow-sm dark:bg-slate-800 dark:text-white"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
>>>>>>> upstream/main
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
<<<<<<< HEAD
        <div className="rise lg:col-span-8" style={{ "--d": "120ms" } as React.CSSProperties}>
          <div
            key={mode}
            role="tabpanel"
            id={`scan-panel-${mode}`}
            aria-labelledby={`scan-tab-${mode}`}
            className="tab-in"
=======
        <div className="lg:col-span-8">
          <div
            role="tabpanel"
            id={`scan-panel-${mode}`}
            aria-labelledby={`scan-tab-${mode}`}
>>>>>>> upstream/main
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

<<<<<<< HEAD
        <aside
          className="rise flex flex-col gap-6 lg:col-span-4"
          style={{ "--d": "240ms" } as React.CSSProperties}
        >
=======
        <aside className="flex flex-col gap-6 lg:col-span-4">
>>>>>>> upstream/main
          <TestBarcodesCard onPick={openProduct} />
          <LookupStatusCard status={status} />
        </aside>
      </div>
    </div>
  );
}
