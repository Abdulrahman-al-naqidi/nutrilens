"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductThumbProps {
  src?: string;
  alt: string;
  className?: string;
  /** Lift the image toward the viewer when a parent `.group` is hovered */
  lift?: boolean;
}

const PLACEHOLDER = "/placeholder-product.svg";

export function ProductThumb({ src, alt, className = "", lift = false }: ProductThumbProps) {
  const [failed, setFailed] = useState(false);
  const url = !src || failed ? PLACEHOLDER : src;

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 ${lift ? "img-lift" : ""} ${className}`}
    >
      <Image
        src={url}
        alt={alt}
        fill
        sizes="(max-width: 640px) 50vw, 200px"
        className="img-fade object-contain p-2"
        unoptimized
        onError={() => setFailed(true)}
      />
    </div>
  );
}
