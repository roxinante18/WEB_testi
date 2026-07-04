import type { Config } from "tailwindcss";

// Palette brand kopi tradisional: coklat tua, krem, aksen oranye (+ netral hitam-putih).
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        black: "#000000",
        // Netral: gradasi hitam -> putih, dipakai untuk teks & background.
        ink: {
          950: "#0A0A0B",
          900: "#121214",
          800: "#1D1D20",
          700: "#2E2E32",
          600: "#48484D",
          500: "#69696F",
          400: "#8E8E94",
          300: "#B7B7BC",
          200: "#DEDEE1",
          100: "#EFEFF1",
          50: "#F8F8F9",
        },
        // Coklat kopi: dipakai untuk background gelap & teks heading di atasnya.
        // brown-900 = warna hero brief (#3E2723), brown-100 = krem brief (#D7CCC8).
        brown: {
          950: "#2A1B18",
          900: "#3E2723",
          800: "#4E342E",
          700: "#5D4037",
          600: "#6D4C41",
          500: "#795548",
          400: "#8D6E63",
          300: "#A1887F",
          200: "#BCAAA4",
          100: "#D7CCC8",
          50: "#EFEBE9",
        },
        // Aksen oranye untuk CTA utama & highlight.
        accent: {
          DEFAULT: "#FF6F00",
          hover: "#E65100",
          50: "#FFF3E0",
          100: "#FFE0B2",
          200: "#FFCC80",
          300: "#FFB74D",
          400: "#FFA726",
          500: "#FF6F00",
          600: "#F57C00",
          700: "#EF6C00",
          800: "#E65100",
          900: "#BF360C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      letterSpacing: {
        wide: "0.04em",
        wider: "0.08em",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
