import type { Metadata } from "next";
import { Pirata_One, Anton, Work_Sans } from "next/font/google";
import { BUSINESS } from "@/lib/data";
import "./globals.css";

// Gótica (Old English) para la marca, como el sello.
const black = Pirata_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-black",
  display: "swap",
});

// Condensada robusta para títulos.
const heading = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-heading",
  display: "swap",
});

// Cuerpo limpio.
const sans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://el-pelitos-pachuca.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Barbería en Pachuca | La Barbería "El Pelitos"',
  description:
    'La Barbería "El Pelitos" en Pachuca: cortes de cabello, barba y afeitado tradicional para toda la familia. 4.9 de calificación. Agenda por WhatsApp.',
  keywords: [
    "barbería en Pachuca",
    "barbería El Pelitos",
    "corte de cabello Pachuca",
    "barba Pachuca",
    "barbería Plutarco Elías Calles",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'La Barbería "El Pelitos" | Barbería en Pachuca',
    description:
      "Cortes, barba y afeitado tradicional para toda la familia en Pachuca de Soto. 4.9 en Google. Agenda por WhatsApp.",
    url: SITE_URL,
    siteName: 'La Barbería "El Pelitos" — Sucursal Pachuca',
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: 'La Barbería "El Pelitos" | Barbería en Pachuca',
    description:
      "Cortes, barba y afeitado tradicional en Pachuca de Soto. Agenda por WhatsApp.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${BUSINESS.name} "${BUSINESS.brand}" — ${BUSINESS.subtitle}`,
  description:
    "Barbería en Pachuca de Soto: cortes, barba y afeitado tradicional para toda la familia.",
  image: `${SITE_URL}/logo.png`,
  url: SITE_URL,
  telephone: `+${BUSINESS.whatsapp}`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida 6, Plutarco Elías Calles 2a Sección",
    addressLocality: "Pachuca de Soto",
    addressRegion: "Hidalgo",
    postalCode: "42035",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviews,
    bestRating: 5,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "15:00",
    },
  ],
  sameAs: [BUSINESS.social.facebook],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${black.variable} ${heading.variable} ${sans.variable}`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
