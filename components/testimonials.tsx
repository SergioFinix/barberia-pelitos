import { Quote } from "lucide-react";
import { BUSINESS, TESTIMONIALS } from "@/lib/data";
import { FadeUp, Pop } from "./motion";
import { Stars } from "./stars";

export function Testimonials() {
  return (
    <section className="bg-parchment-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
                Reseñas
              </span>
              <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
                Lo que dicen
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-sm bg-walnut-800 px-5 py-2.5 text-parchment-50">
              <Stars rating={BUSINESS.rating} size={16} />
              <span className="text-sm font-medium">
                {BUSINESS.rating.toFixed(1)} · {BUSINESS.reviews} reseñas reales
              </span>
            </div>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Pop key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-sm border-t-2 border-barber-500 bg-parchment-50 p-7 shadow-soft">
                <Quote className="h-8 w-8 text-barber-500" strokeWidth={1.6} />
                <blockquote className="mt-4 flex-1 text-walnut-700">
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-walnut-800/10 pt-4">
                  <span className="font-heading text-base font-semibold uppercase tracking-tight text-walnut-800">
                    {t.name}
                  </span>
                  <Stars rating={5} size={14} />
                </figcaption>
              </figure>
            </Pop>
          ))}
        </div>
      </div>
    </section>
  );
}
