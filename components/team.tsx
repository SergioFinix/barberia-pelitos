import { TEAM } from "@/lib/data";
import { FadeUp, Pop } from "./motion";
import { SafeImage } from "./safe-image";

export function Team() {
  return (
    <section id="equipo" className="bg-parchment-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
              El equipo
            </span>
            <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
              Manos con oficio
            </h2>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((barber, i) => (
            <Pop key={barber.name} delay={i * 0.08}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm border-4 border-wood-500 shadow-soft">
                  <SafeImage
                    src={barber.image}
                    alt={`Barbero ${barber.name}`}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-walnut-900/80 via-walnut-900/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="gothic text-2xl text-parchment-50">
                      {barber.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-barber-500">
                      {barber.specialty}
                    </p>
                  </div>
                </div>
              </article>
            </Pop>
          ))}
        </div>

        <FadeUp delay={0.1}>
          <p className="mt-8 text-center text-sm text-wood-500">
            Nombres y fotos de ejemplo — se reemplazan por el equipo real.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
