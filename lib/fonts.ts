import { Playfair_Display, Inter, Lora } from "next/font/google";

// Playfair Display: serif elegan, dipakai untuk heading/display.
export const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Inter: sans-serif bersih untuk body text & UI.
export const fontSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Lora: serif untuk deskripsi/harga di list menu.
export const fontSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});
