import { GALLERY } from "@/lib/data";
import { FadeUp, Pop } from "./motion";
import { SafeImage } from "./safe-image";

export function Gallery() {
  return (
    <section id="galeria" className="bg-parchment-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-barber-600">
              Galería
            </span>
            <h2 className="display mt-3 text-4xl text-walnut-800 lg:text-5xl">
              Nuestro trabajo
            </h2>
          </div>
        </FadeUp>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY.map((item, i) => (
            <Pop
              key={item.src + i}
              delay={(i % 3) * 0.06}
              className={i === 0 ? "col-span-2 row-span-2 lg:col-span-2" : ""}
            >
              <div className="group h-full overflow-hidden rounded-sm border-2 border-wood-500">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  className={`w-full ${i === 0 ? "aspect-square lg:aspect-[2/1.45]" : "aspect-square"}`}
                  imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Pop>
          ))}
        </div>
      </div>
    </section>
  );
}
