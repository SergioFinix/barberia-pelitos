"use client";

import { useState } from "react";

// Logo desde /public/logo.png (el sello de madera) con respaldo en texto gótico.
export function Logo({
  className = "h-14 w-auto",
  textClassName = "text-xl",
  tone = "dark",
}: {
  className?: string;
  textClassName?: string;
  tone?: "dark" | "light";
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`leading-tight ${
          tone === "dark" ? "text-walnut-800" : "text-parchment-50"
        }`}
      >
        <span className={`gothic block ${textClassName}`}>La Barbería</span>
        <span className="block font-heading text-xs uppercase tracking-[0.3em] text-barber-500">
          El Pelitos
        </span>
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt='La Barbería "El Pelitos" — Sucursal Pachuca'
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
