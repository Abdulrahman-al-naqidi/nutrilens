"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductThumbProps {
  src?: string;
  alt: string;
  className?: string;
<<<<<<< HEAD
  /** Lift the image toward the viewer when a parent `.group` is hovered */
  lift?: boolean;
=======
>>>>>>> upstream/main
}

const PLACEHOLDER = "/placeholder-product.svg";

<<<<<<< HEAD
export function ProductThumb({ src, alt, className = "", lift = false }: ProductThumbProps) {
=======
export function ProductThumb({ src, alt, className = "" }: ProductThumbProps) {
>>>>>>> upstream/main
  const [failed, setFailed] = useState(false);
  const url = !src || failed ? PLACEHOLDER : src;

  return (
    <div
<<<<<<< HEAD
      className={`relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 ${lift ? "img-lift" : ""} ${className}`}
=======
      className={`relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 ${className}`}
>>>>>>> upstream/main
    >
      <Image
        src={url}
        alt={alt}
        fill
        sizes="(max-width: 640px) 50vw, 200px"
<<<<<<< HEAD
        className="img-fade object-contain p-2"
=======
        className="object-contain p-2"
>>>>>>> upstream/main
        unoptimized
        onError={() => setFailed(true)}
      />
    </div>
  );
}
