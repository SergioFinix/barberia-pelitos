"use client";

import { useEffect, useState } from "react";
import { Menu, X, CalendarCheck } from "lucide-react";
import { Logo } from "./logo";

const LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#equipo", label: "Equipo" },
  { href: "#galeria", label: "Galería" },
  { href: "#ubicacion", label: "Ubicación" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-walnut-800/10 bg-parchment-100/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#top" aria-label="Inicio">
          <Logo className="h-20 w-auto" textClassName="text-2xl" tone="dark" />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-walnut-700 transition-colors hover:text-barber-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reservar"
            className="hidden items-center gap-2 rounded-sm bg-barber-500 px-6 py-3 text-xs font-bold uppercase tracking-wide text-parchment-50 transition-all duration-300 hover:bg-barber-600 active:scale-95 sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={2} />
            Agendar
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-walnut-800/15 text-walnut-800 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-walnut-800/10 bg-parchment-100 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-walnut-800/5 py-3.5 text-sm font-semibold uppercase tracking-wide text-walnut-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
