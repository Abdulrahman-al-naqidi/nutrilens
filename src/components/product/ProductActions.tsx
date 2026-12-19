"use client";

import { useEffect, useRef, useState } from "react";
import { Share2, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useScanHistory } from "@/hooks/useScanHistory";

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const { addScan } = useScanHistory();
  const [copied, setCopied] = useState(false);
  const savedCodeRef = useRef<string | null>(null);

  useEffect(() => {
    if (!product?.code || savedCodeRef.current === product.code) return;
    try {
      addScan(product);
      savedCodeRef.current = product.code;
    } catch {}
  }, [product, addScan]);

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const shareUrl = window.location.href;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${product.product_name || "Product"} — NutriLens Analysis`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {}
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
<<<<<<< HEAD
      className="btn-press inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#1D2733] dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {copied ? (
        <>
          <Check className="icon-pop h-3.5 w-3.5 text-emerald-500" />
=======
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
>>>>>>> upstream/main
          <span className="text-emerald-600 dark:text-emerald-400">
            Link Copied
          </span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" />
          <span>Save / Share</span>
        </>
      )}
    </button>
  );
}