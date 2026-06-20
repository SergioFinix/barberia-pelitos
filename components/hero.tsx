import { CalendarCheck, MessageCircle, Scissors } from "lucide-react";
import { BUSINESS, WHATSAPP_LINK } from "@/lib/data";
import { FadeUp, Pop } from "./motion";
import { SafeImage } from "./safe-image";
import { Stars } from "./stars";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-parchment-100">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[48fr_52fr] lg:gap-16 lg:pb-28 lg:pt-16">
        {/* Texto */}
        <div className="text-left">
          <FadeUp>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
              <Scissors className="h-4 w-4" strokeWidth={2} />
              Sucursal Pachuca · 4.9 en Google
            </span>
          </FadeUp>

          <FadeUp delay={0.06}>
            <h1 className="mt-6">
              <span className="gothic block text-5xl text-walnut-800 sm:text-6xl">
                La Barbería
              </span>
              <span className="display mt-1 block text-7xl text-barber-500 sm:text-8xl lg:text-9xl">
                El Pelitos
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.12}>
            <p className="mt-6 max-w-md text-lg text-walnut-700">
              {BUSINESS.claim} Cortes, barba y afeitado tradicional para toda la
              familia, con el oficio de siempre en el corazón de Pachuca.
            </p>
          </FadeUp>

          <FadeUp delay={0.18}>
            <div className="mt-7 flex items-center gap-3">
              <Stars rating={BUSINESS.rating} size={18} />
              <span className="text-sm font-bold text-walnut-800">
                {BUSINESS.rating.toFixed(1)}
              </span>
              <span className="text-sm text-wood-500">
                · {BUSINESS.reviews} reseñas en Google
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reservar"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-barber-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-parchment-50 transition-all duration-300 hover:bg-barber-600 active:scale-[0.97]"
              >
                <CalendarCheck className="h-4 w-4" strokeWidth={2} />
                Agendar mi cita
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-walnut-800/20 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-walnut-800 transition-all duration-300 hover:border-barber-500 hover:text-barber-600 active:scale-[0.97]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                WhatsApp
              </a>
            </div>
          </FadeUp>
        </div>

        {/* Visual: foto con marco de madera */}
        <Pop delay={0.15}>
          <div className="relative">
            <div className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-sm border-2 border-wood-400 sm:block" />
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-sm border-4 border-wood-500 shadow-soft">
              <SafeImage
                src="/images/hero.jpg"
                alt="Barbero realizando un corte con navaja en El Pelitos"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-walnut-900/50 via-transparent to-transparent" />
            </div>
            {/* Sello redondo */}
            <div className="absolute -bottom-5 -left-5 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-parchment-100 bg-walnut-800 text-center text-parchment-50 shadow-seal">
              <span className="gothic text-lg leading-none">Est.</span>
              <span className="font-heading text-2xl font-bold leading-none text-barber-500">
                PEL
              </span>
            </div>
          </div>
        </Pop>
      </div>
    </section>
  );
}
