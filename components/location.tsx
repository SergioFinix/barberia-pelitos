import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { BUSINESS, MAPS_EMBED, MAPS_LINK, TEL_LINK } from "@/lib/data";
import { FadeUp, Pop } from "./motion";

export function Location() {
  return (
    <section id="ubicacion" className="bg-parchment-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[40fr_60fr] lg:gap-14">
          {/* Datos */}
          <FadeUp>
            <div className="text-left">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
                Visítanos
              </span>
              <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
                Dónde estamos
              </h2>

              <dl className="mt-10 space-y-5">
                <div className="flex gap-4 rounded-sm border-l-2 border-barber-500 bg-parchment-50 p-5 shadow-soft">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-barber-500"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-wood-500">
                      Dirección
                    </dt>
                    <dd className="mt-1 text-walnut-800">{BUSINESS.address}</dd>
                  </div>
                </div>

                <div className="flex gap-4 rounded-sm border-l-2 border-barber-500 bg-parchment-50 p-5 shadow-soft">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-barber-500"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-wood-500">
                      Horarios
                    </dt>
                    <dd className="mt-1 space-y-0.5 text-walnut-800">
                      {BUSINESS.hours.map((h) => (
                        <p key={h.days}>
                          <span className="text-wood-500">{h.days}:</span>{" "}
                          {h.time}
                        </p>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 rounded-sm border-l-2 border-barber-500 bg-parchment-50 p-5 shadow-soft">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-barber-500"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-wood-500">
                      Teléfono
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={TEL_LINK}
                        className="text-walnut-800 transition-colors hover:text-barber-600"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-sm bg-walnut-800 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-parchment-50 transition-all duration-300 hover:bg-barber-500 active:scale-[0.97]"
              >
                <Navigation className="h-4 w-4" strokeWidth={2} />
                Cómo llegar
              </a>
            </div>
          </FadeUp>

          {/* Mapa */}
          <Pop delay={0.12}>
            <div className="overflow-hidden rounded-sm border-4 border-wood-500 shadow-soft">
              <iframe
                title="Ubicación de El Pelitos en Google Maps"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full lg:h-[480px]"
              />
            </div>
          </Pop>
        </div>
      </div>
    </section>
  );
}
