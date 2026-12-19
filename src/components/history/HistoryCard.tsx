"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import type { ScannedItem } from "@/types/product";
import { NUTRISCORE_STYLES, getNovaInfo } from "@/lib/nutri-utils";
import { formatScanTime } from "./historyUtils";

interface HistoryCardProps {
  item: ScannedItem;
  onRemove: (code: string) => void;
<<<<<<< HEAD
  /** Position in the list, used to stagger the entrance animation */
  index?: number;
}

export function HistoryCard({ item, onRemove, index = 0 }: HistoryCardProps) {
=======
}

export function HistoryCard({ item, onRemove }: HistoryCardProps) {
>>>>>>> upstream/main
  const [imageFailed, setImageFailed] = useState(false);
  const score = NUTRISCORE_STYLES[item.nutriscore_grade] ?? NUTRISCORE_STYLES.unknown;
  const nova = getNovaInfo(item.nova_group);
  const imageSrc = !imageFailed && item.image_url ? item.image_url : "/placeholder-product.svg";

  return (
<<<<<<< HEAD
    <li
      className="reveal-flip group relative"
      style={{ "--i": index % 6 } as React.CSSProperties}
    >
      <Link
        href={`/product/${item.code}`}
        data-tilt="6"
        className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-4 pr-12 shadow-xs transition-colors hover:border-emerald-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-400/60"
=======
    <li className="group relative">
      <Link
        href={`/product/${item.code}`}
        className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 pr-12 transition-colors hover:border-emerald-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-400/60"
>>>>>>> upstream/main
      >
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
          <Image
            src={imageSrc}
            alt={item.product_name}
            fill
            sizes="96px"
<<<<<<< HEAD
            className="img-fade object-contain p-1"
=======
            className="object-contain p-1"
>>>>>>> upstream/main
            onError={() => setImageFailed(true)}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">
            {item.product_name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
            {item.brands}
            {item.quantity ? ` · ${item.quantity}` : ""}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
            <span
              title={score.description}
<<<<<<< HEAD
              className={`pop flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-sm font-bold ${score.bg} ${score.text}`}
=======
              className={`flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-sm font-bold ${score.bg} ${score.text}`}
>>>>>>> upstream/main
            >
              {score.label}
            </span>
            {item.nova_group && (
              <span
                title={nova.title}
                className={`rounded-md px-2 py-1 text-xs font-semibold ${nova.color}`}
              >
                NOVA {item.nova_group}
              </span>
            )}
            <time
              dateTime={item.scanned_at}
              className="ml-auto text-xs text-slate-400 dark:text-slate-500"
            >
              {formatScanTime(item.scanned_at)}
            </time>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onRemove(item.code)}
        aria-label={`Remove ${item.product_name} from history`}
<<<<<<< HEAD
        className="btn-press absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:rotate-90 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
=======
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
>>>>>>> upstream/main
      >
        <X className="h-4 w-4" />
      </button>
    </li>
  );
}
