import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        black: ["var(--font-black)", "serif"], // gótica (Old English)
        heading: ["var(--font-heading)", "sans-serif"], // condensada robusta
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        // Pergamino / crema cálida
        parchment: {
          50: "#FAF1E1",
          100: "#F3E7D3",
          200: "#E7D5BA",
          300: "#D8C09B",
        },
        // Madera
        wood: {
          300: "#C9A06B",
          400: "#A87C4F",
          500: "#7A5734",
          600: "#5A3E2B",
        },
        // Nogal oscuro (tinta)
        walnut: {
          700: "#3A2A1C",
          800: "#2A1D12",
          900: "#1E150C",
        },
        // Rojo poste de barbero (acento único)
        barber: {
          500: "#C0392B",
          600: "#A33125",
          700: "#86271D",
        },
      },
      boxShadow: {
        soft: "0 24px 50px -28px rgba(58,42,28,0.45)",
        seal: "0 18px 40px -18px rgba(58,42,28,0.55)",
      },
      backgroundImage: {
        "paper":
          "radial-gradient(circle at 1px 1px, rgba(58,42,28,0.05) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
