import { Scissors, Users, Clock, Award } from "lucide-react";
import { FadeUp, Pop } from "./motion";
import { SafeImage } from "./safe-image";

const FEATURES = [
  {
    icon: Award,
    title: "Oficio comprobado",
    text: "4.9 de calificación en Google. El acabado habla por nosotros.",
  },
  {
    icon: Users,
    title: "Para toda la familia",
    text: "Cortes para hombres, jóvenes y niños, con paciencia y estilo.",
  },
  {
    icon: Scissors,
    title: "Barba y navaja",
    text: "Afeitado tradicional, perfilado y toalla caliente.",
  },
  {
    icon: Clock,
    title: "Agenda sin esperas",
    text: "Aparta tu cita por WhatsApp en segundos.",
  },
];

export function Features() {
  return (
    <section id="nosotros" className="bg-parchment-100 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Imagen con marco */}
        <Pop>
          <div className="relative">
            <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-sm border-2 border-wood-400 lg:block" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm border-4 border-wood-500 shadow-soft">
              <SafeImage
                src="/images/nosotros.jpg"
                alt="Interior cálido de la barbería El Pelitos"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </Pop>

        {/* Texto + features */}
        <div>
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
              Por qué El Pelitos
            </span>
            <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
              Barbería de oficio,
              <br />
              de las de antes
            </h2>
          </FadeUp>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <FadeUp key={feature.title} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-sm border-l-2 border-barber-500 bg-parchment-50 p-5 shadow-soft">
                  <feature.icon
                    className="h-7 w-7 text-barber-500"
                    strokeWidth={1.7}
                  />
                  <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-tight text-walnut-800">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-wood-500">{feature.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
