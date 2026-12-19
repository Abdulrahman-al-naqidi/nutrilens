"use client";

import { useId, useState, type FormEvent } from "react";
import { Delete, Search } from "lucide-react";
import { isValidBarcode, type ScannerStatus } from "./scannerConfig";

const KEYPAD = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "clear",
  "0",
  "back",
] as const;

type KeypadKey = (typeof KEYPAD)[number];

interface ManualEntryPanelProps {
  onSubmit: (barcode: string) => void;
  onStatus: (status: ScannerStatus) => void;
}

export function ManualEntryPanel({ onSubmit, onStatus }: ManualEntryPanelProps) {
  const inputId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const isValid = isValidBarcode(value);

  const pressKey = (key: KeypadKey) => {
    setError("");

    if (key === "clear") {
      setValue("");
      return;
    }

    if (key === "back") {
      setValue((current) => current.slice(0, -1));
      return;
    }

    setValue((current) => (current.length >= 14 ? current : current + key));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValid) {
      const message =
        "That barcode is not valid. A product barcode is 4 to 14 digits.";
      setError(message);
      onStatus({ kind: "error", message });
      return;
    }

    setError("");
    onSubmit(value);
  };

  return (
    <div className="rounded-[20px] border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6 dark:border-slate-800 dark:bg-[#141C26]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor={inputId}
            className="block text-sm font-semibold text-[#0F172A] dark:text-white"
          >
            Barcode number
          </label>
          <input
            id={inputId}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            spellCheck={false}
            value={value}
            onChange={(event) =>
              setValue(event.target.value.replace(/\D/g, "").slice(0, 14))
            }
            placeholder="3017620422003"
            aria-describedby={`${inputId}-hint`}
            aria-invalid={error ? true : undefined}
            className="mt-2 h-14 w-full rounded-xl border border-[#E2E8F0] bg-[#F4F7F5] px-3 text-center font-mono text-xl tracking-[0.25em] text-[#0F172A] placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#047857] focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500"
          />
          <p
            id={`${inputId}-hint`}
            className="mt-1.5 text-xs text-[#475569] dark:text-slate-400"
          >
            4 to 14 digits, numbers only.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {KEYPAD.map((key, keyIndex) => {
            const isAction = key === "clear" || key === "back";

            return (
              <button
                key={key}
                type="button"
                onClick={() => pressKey(key)}
                style={{ "--i": keyIndex % 3, "--d": "120ms" } as React.CSSProperties}
                aria-label={
                  key === "clear"
                    ? "Clear barcode"
                    : key === "back"
                      ? "Delete last digit"
                      : `Digit ${key}`
                }
                className={`pop btn-press flex h-12 items-center justify-center rounded-xl border text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#141C26] ${
                  isAction
                    ? "border-[#E2E8F0] bg-[#ECFDF5] text-[#065F46] hover:bg-emerald-100 dark:border-slate-800 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                    : "border-[#E2E8F0] bg-white font-mono text-[#0F172A] hover:border-[#047857] hover:bg-[#F4F7F5] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:border-emerald-500"
                }`}
              >
                {key === "clear" && <span className="text-sm font-semibold">C</span>}
                {key === "back" && <Delete className="h-4 w-4" />}
                {key !== "clear" && key !== "back" && key}
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="pop text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!isValid}
          className="btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#047857] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:focus-visible:ring-offset-[#141C26] dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
        >
          <Search className="h-4 w-4" />
          Look up product
        </button>
      </form>
    </div>
  );
}
