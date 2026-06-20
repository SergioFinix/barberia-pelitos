import { Facebook, MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS, TEL_LINK } from "@/lib/data";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-walnut-800 pb-28 pt-16 text-parchment-100 md:pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <span className="inline-flex rounded-sm bg-parchment-50 p-3">
              <Logo className="h-16 w-auto" tone="dark" />
            </span>
            <p className="mt-4 max-w-xs text-sm text-parchment-100/60">
              {BUSINESS.claim} Barbería de oficio en {BUSINESS.city}. Cortes para
              toda la familia.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-parchment-100/15 text-parchment-100/80 transition-colors hover:border-barber-500 hover:text-barber-500"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wide text-parchment-100/40">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment-100/70">
              <li><a href="#servicios" className="hover:text-barber-500">Servicios</a></li>
              <li><a href="#equipo" className="hover:text-barber-500">Equipo</a></li>
              <li><a href="#galeria" className="hover:text-barber-500">Galería</a></li>
              <li><a href="#reservar" className="hover:text-barber-500">Agendar</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wide text-parchment-100/40">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-parchment-100/70">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-barber-500" strokeWidth={1.6} />
                {BUSINESS.address}
              </li>
              <li className="flex gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-barber-500" strokeWidth={1.6} />
                Lun–Sáb 10–20h · Dom 10–15h
              </li>
              <li>
                <a href={TEL_LINK} className="inline-flex items-center gap-2 hover:text-barber-500">
                  <Phone className="h-4 w-4 text-barber-500" strokeWidth={1.6} />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-parchment-100/10 pt-6 text-xs text-parchment-100/40 sm:flex-row">
          <p>© {BUSINESS.name} "{BUSINESS.brand}". Todos los derechos reservados.</p>
          <p>DEMO creada por Eskaivor · Datos de ejemplo donde se indica.</p>
        </div>
      </div>
    </footer>
  );
}
