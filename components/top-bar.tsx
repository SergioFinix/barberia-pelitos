import { MapPin, Clock, Phone, Facebook } from "lucide-react";
import { BUSINESS, TEL_LINK } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden bg-walnut-800 text-parchment-100 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs">
        <div className="flex items-center gap-6 text-parchment-100/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-barber-500" strokeWidth={1.9} />
            Plutarco Elías Calles, Pachuca
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-barber-500" strokeWidth={1.9} />
            Lun–Sáb 10–20h · Dom 10–15h
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={BUSINESS.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-parchment-100/70 transition-colors hover:text-barber-500"
            aria-label="Facebook"
          >
            <Facebook className="h-4 w-4" strokeWidth={1.9} />
          </a>
          <a
            href={TEL_LINK}
            className="inline-flex items-center gap-1.5 font-semibold text-parchment-50 transition-colors hover:text-barber-500"
          >
            <Phone className="h-3.5 w-3.5 text-barber-500" strokeWidth={1.9} />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
