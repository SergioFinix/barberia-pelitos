// Datos de La Barbería "El Pelitos" — Sucursal Pachuca.
// Reales: nombre, dirección, teléfono, rating, coordenadas.
// Placeholders (marcados): horarios, precios y barberos -> reemplazar con los reales.

export const BUSINESS = {
  name: "La Barbería",
  brand: "El Pelitos",
  subtitle: "Sucursal Pachuca",
  claim: "Cortes con oficio.",
  city: "Pachuca de Soto, Hidalgo",
  address:
    "Avenida 6, Plutarco Elías Calles 2a Sección, 42035 Pachuca de Soto, Hgo.",
  phoneDisplay: "+52 771 162 2814",
  whatsapp: "527711622814",
  rating: 4.9,
  reviews: 15,
  geo: { lat: 20.1151183, lng: -98.7624563 },
  // Horarios placeholder — confirmar con el negocio.
  hours: [
    { days: "Lunes a Sábado", time: "10:00 – 20:00" },
    { days: "Domingo", time: "10:00 – 15:00" },
  ],
  social: {
    facebook: "https://www.facebook.com/LaBarberiaElPelitosPachuca/",
  },
} as const;

export const WHATSAPP_LINK = `https://wa.me/${BUSINESS.whatsapp}`;
export const TEL_LINK = `tel:+${BUSINESS.whatsapp}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${BUSINESS.geo.lat},${BUSINESS.geo.lng}&z=16&output=embed`;
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${BUSINESS.geo.lat},${BUSINESS.geo.lng}`;

export type Service = {
  name: string;
  blurb: string;
  price?: string; // sin dato real -> "Consultar"
};

// Servicios de ejemplo (típicos de barbería) — ajustar precios reales.
export const SERVICES: Service[] = [
  { name: "Corte de cabello", blurb: "Corte clásico o moderno a tu estilo." },
  { name: "Corte + barba", blurb: "El combo completo, perfilado fino." },
  { name: "Arreglo de barba", blurb: "Diseño, perfilado y toalla caliente." },
  { name: "Diseños y líneas", blurb: "Líneas, fade y detalles personalizados." },
  { name: "Corte para niño", blurb: "Paciencia y buen acabado para los peques." },
  { name: "Ritual de afeitado", blurb: "Afeitado tradicional con navaja." },
];

export type Barber = {
  name: string;
  specialty: string;
  image: string;
};

// Barberos de ejemplo — reemplazar por el equipo real y sus fotos.
export const TEAM: Barber[] = [
  { name: "El Maestro", specialty: "Fades y diseños", image: "/images/barber-1.jpg" },
  { name: "El Clásico", specialty: "Barba y navaja", image: "/images/barber-2.jpg" },
  { name: "El Moderno", specialty: "Cortes de tendencia", image: "/images/barber-3.jpg" },
];

export const GALLERY: { src: string; alt: string }[] = [
  { src: "/images/g1.jpg", alt: "Interior de la barbería El Pelitos" },
  { src: "/images/g2.jpg", alt: "Cliente recibiendo un corte de cabello" },
  { src: "/images/g3.jpg", alt: "Arreglo de barba con detalle" },
  { src: "/images/g4.jpg", alt: "Corte moderno con líneas" },
  { src: "/images/g5.jpg", alt: "Corte de cabello para niño" },
  { src: "/images/g6.jpg", alt: "Detalle del trabajo de la barbería" },
];

export type Testimonial = { name: string; text: string };

// Testimonios de ejemplo (DEMO) — reemplazar por reseñas reales de Google/Facebook.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Carlos R.",
    text: "El mejor corte que me han hecho en Pachuca. Atención de primera y buen ambiente.",
  },
  {
    name: "Jorge M.",
    text: "Llevo a mi hijo y a mí. Pacientes con los niños y un acabado impecable en la barba.",
  },
  {
    name: "Diego S.",
    text: "Se nota el oficio. Salí con exactamente el corte que pedí. Ya soy cliente fijo.",
  },
];
