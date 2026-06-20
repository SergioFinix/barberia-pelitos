import { SERVICES } from "@/lib/data";
import { FadeUp } from "./motion";

export function Services() {
  return (
    <section id="servicios" className="bg-parchment-200 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <FadeUp>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
              La carta
            </span>
            <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
              Servicios
            </h2>
            <p className="mx-auto mt-4 max-w-md text-walnut-700">
              Precios a confirmar al agendar, según el servicio. Cortes para
              hombres, jóvenes y niños.
            </p>
          </div>
        </FadeUp>

        {/* Tablero de madera */}
        <FadeUp delay={0.1}>
          <div className="mt-12 rounded-sm border-4 border-wood-500 bg-parchment-50 p-6 shadow-soft sm:p-10">
            <ul className="divide-y divide-walnut-800/10">
              {SERVICES.map((service) => (
                <li
                  key={service.name}
                  className="flex items-baseline gap-3 py-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-semibold uppercase tracking-tight text-walnut-800">
                      {service.name}
                    </h3>
                    <p className="text-sm text-wood-500">{service.blurb}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mx-2 flex-1 translate-y-[-4px] border-b border-dotted border-walnut-800/30"
                  />
                  <span className="shrink-0 font-heading text-xl font-bold text-barber-600">
                    {service.price ?? "Consultar"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="mt-10 text-center">
            <a
              href="#reservar"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-walnut-800 px-8 py-4 text-sm font-bold uppercase tracking-wide text-parchment-50 transition-all duration-300 hover:bg-barber-500 active:scale-[0.97]"
            >
              Agendar un servicio
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
