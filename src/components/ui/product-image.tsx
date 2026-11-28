"use client";

import Image from "next/image";
import { useState } from "react";
import { BurgerIcon } from "@/components/ui/icons";

interface ProductImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Fills its (relatively positioned) parent. Shows a neutral fallback if the image fails. */
export function ProductImage({ src, alt, sizes, priority = false, className = "" }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid h-full w-full place-items-center bg-surface text-muted"
      >
        <BurgerIcon width={36} height={36} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
