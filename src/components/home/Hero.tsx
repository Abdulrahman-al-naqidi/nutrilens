<<<<<<< HEAD
import { BadgeCheck, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { QuickTestChips } from "./QuickTestChips";

const HEADLINE = ["Know", "What’s", "Really", "Inside", "Your", "Food"];

export function Hero() {
  return (
    <section className="hero-scene mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div
        data-tilt="2.5"
        className="relative rounded-3xl border border-slate-200/70 bg-white/80 px-5 py-10 text-center shadow-sm backdrop-blur-sm sm:px-10 sm:py-14 dark:border-slate-800 dark:bg-slate-900/70"
      >
        {/* Depth layer: glow orbs + floating 3D chips that follow the pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        >
          <span className="hero-orb -left-10 -top-10 h-56 w-56" />
          <span
            className="hero-orb -bottom-16 -right-10 h-64 w-64"
            style={{ animationDelay: "-3s" }}
          />
        </div>

        <span
          aria-hidden="true"
          className="hero-chip depth left-[5%] top-[22%]"
          style={{ "--z": 26, "--t": "6.5s" } as React.CSSProperties}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#038141] text-[10px] font-black text-white">
            A
          </span>
          Nutri-Score
        </span>
        <span
          aria-hidden="true"
          className="hero-chip depth right-[6%] top-[18%]"
          style={{ "--z": -22, "--t": "7.5s", "--dl": "-2s" } as React.CSSProperties}
        >
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          E-number safe
        </span>
        <span
          aria-hidden="true"
          className="hero-chip depth bottom-[26%] left-[7%]"
          style={{ "--z": -30, "--t": "8s", "--dl": "-4s" } as React.CSSProperties}
        >
          <Leaf className="h-3.5 w-3.5 text-lime-500" />
          NOVA 1
        </span>
        <span
          aria-hidden="true"
          className="hero-chip depth bottom-[30%] right-[5%]"
          style={{ "--z": 30, "--t": "6s", "--dl": "-1s" } as React.CSSProperties}
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Healthier swap
        </span>

        <span
          className="badge-shimmer rise relative inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400"
        >
=======
import { BadgeCheck } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { QuickTestChips } from "./QuickTestChips";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div className="rounded-3xl border border-slate-200/80 bg-white px-5 py-10 text-center shadow-sm sm:px-10 sm:py-14 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400">
>>>>>>> upstream/main
          <BadgeCheck className="h-3.5 w-3.5" />
          Powered by Open Food Facts · 3M+ Products
        </span>

<<<<<<< HEAD
        <h1 className="relative mx-auto mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {HEADLINE.map((word, i) => (
            <span key={word} className="word" style={{ "--i": i } as React.CSSProperties}>
              {word}
              {i < HEADLINE.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h1>

        <p
          className="rise relative mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400"
          style={{ "--d": "650ms" } as React.CSSProperties}
        >
=======
        <h1 className="mx-auto mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Know What&rsquo;s Really Inside Your Food
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
>>>>>>> upstream/main
          Scan any grocery barcode or search by product name to inspect
          Nutri-Score grades, processing levels, additives, and healthier
          category swaps.
        </p>

<<<<<<< HEAD
        <div
          className="rise relative mx-auto mt-8 max-w-2xl"
          style={{ "--d": "800ms" } as React.CSSProperties}
        >
          <SearchBar variant="hero" />
        </div>

        <div className="rise relative" style={{ "--d": "950ms" } as React.CSSProperties}>
          <QuickTestChips />
        </div>
=======
        <div className="mx-auto mt-8 max-w-2xl">
          <SearchBar variant="hero" />
        </div>

        <QuickTestChips />
>>>>>>> upstream/main
      </div>
    </section>
  );
}
