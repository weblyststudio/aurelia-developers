"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/**
 * next/image with a graceful architectural gradient fallback:
 * the gradient sits underneath and is revealed if the photo fails to load.
 */
export default function SmartImage({ src, alt, sizes, className = "", eager = false }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_90%_at_20%_10%,#2a3346_0%,#121721_45%,#0a0d12_100%)]">
      {failed ? (
        <div className="blueprint-grid absolute inset-0 opacity-70" aria-hidden="true" />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}
