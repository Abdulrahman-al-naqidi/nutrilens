"use client";

import { useState, useEffect, useCallback } from "react";
import { Product, ScannedItem } from "@/types/product";

const STORAGE_KEY = "nutrilens_scan_history_v1";

export function useScanHistory() {
  const [history, setHistory] = useState<ScannedItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setHistory(JSON.parse(raw));
      }
    } catch {
      setHistory([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const addScan = useCallback((product: Product) => {
    setHistory((prev) => {
      const entry: ScannedItem = {
        code: product.code,
        product_name: product.product_name,
        brands: product.brands || "Unknown Brand",
        quantity: product.quantity,
        image_url: product.image_front_small_url || product.image_front_url,
        nutriscore_grade: product.nutriscore_grade || "unknown",
        nova_group: product.nova_group || null,
        scanned_at: new Date().toISOString(),
      };

      const filtered = prev.filter((item) => item.code !== product.code);
      const updated = [entry, ...filtered].slice(0, 50);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}

      return updated;
    });
  }, []);

  const removeScan = useCallback((code: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.code !== code);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return { history, isLoaded, addScan, removeScan, clearHistory };
}