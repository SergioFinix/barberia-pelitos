# La Barbería "El Pelitos" — Sucursal Pachuca (landing)

Landing page para **La Barbería "El Pelitos"** en Pachuca de Soto, Hidalgo.
Construida con **Next.js (App Router) + Tailwind CSS + Framer Motion + Lucide**.
Estilo **vintage cálido**: base pergamino, madera, acento rojo poste de barbero
y tipografía gótica (como su sello).

> DEMO creada por Eskaivor. Algunos datos (horarios, precios, barberos,
> testimonios) son de ejemplo y se reemplazan con los reales en `lib/data.ts`.

## Requisitos

- Node.js 18.18 o superior

## Instalación y uso

```bash
cd barberia-pelitos
npm install
npm run dev
```

Abre http://localhost:3000

## Build de producción

```bash
npm run build
npm run start
```

## Cómo personalizar

| Qué cambiar | Dónde |
| --- | --- |
| Nombre, teléfono, dirección, rating, horarios, redes | `lib/data.ts` (`BUSINESS`) |
| Servicios y precios reales | `lib/data.ts` (`SERVICES`) |
| Barberos (nombres + fotos) | `lib/data.ts` (`TEAM`) y `public/images/barber-*.jpg` |
| Galería | `lib/data.ts` (`GALLERY`) y `public/images/g*.jpg` |
| Testimonios | `lib/data.ts` (`TESTIMONIALS`) |
| Logo (sello de madera) | colocar `public/logo.png` (respaldo a texto gótico) |
| Colores | `tailwind.config.ts` (`parchment`, `wood`, `walnut`, `barber`) |
| SEO / Schema.org | `app/layout.tsx` |

## Datos reales usados

- Dirección: Avenida 6, Plutarco Elías Calles 2a Sección, 42035 Pachuca de Soto, Hgo.
- Teléfono / WhatsApp: +52 771 162 2814
- Calificación: 4.9 (15 reseñas) · Facebook El Pelitos Pachuca
- Coordenadas: 20.1151183, -98.7624563

## Pendientes por confirmar (placeholders)

- Horarios reales
- Precios de los servicios
- Nombres y fotos de los barberos
- Reseñas reales (los testimonios son de ejemplo)

## Notas

- Las fotos son de Pexels (licencia libre para uso comercial), alojadas en
  `public/images/`. Reemplázalas por fotos reales del local.
```
