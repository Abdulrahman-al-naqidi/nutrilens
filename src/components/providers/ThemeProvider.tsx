"use client";

<<<<<<< HEAD
import { useEffect } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

/**
 * Global motion engine (no extra files, no extra dependencies).
 * - Any element with `data-tilt` gets a 3D pointer tilt + a soft spotlight.
 * - `--px / --py` (-1..1) are exposed so children can use parallax (`.depth`).
 * - Marks <html data-scrolled> so the header can react to scrolling.
 */
function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onScroll = () => {
      root.dataset.scrolled = window.scrollY > 8 ? "true" : "false";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduceMotion.matches) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    let active: HTMLElement | null = null;
    let frame = 0;

    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const target = event.target as Element | null;
      const el = (target?.closest?.("[data-tilt]") as HTMLElement | null) ?? null;

      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const max = Number(el.dataset.tilt) || 6;

        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        el.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3));
        el.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3));
      });
    };

    const onLeaveWindow = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, []);

  return null;
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <MotionEffects />
      {children}
    </NextThemesProvider>
  );
}
=======
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
>>>>>>> upstream/main
