"use client";

import { useState } from "react";
import { Scissors } from "lucide-react";

// Imagen con respaldo: si el src falla, muestra un placeholder de madera con icono.
export function SafeImage({
  src,
  alt,
  className = "",
  imgClassName = "",
}: {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-parchment-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="h-10 w-10 text-wood-400" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`}
    />
  );
}
