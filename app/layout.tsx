import type { Metadata } from "next";
import { fontDisplay, fontSans, fontSerif } from "@/lib/fonts";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const SITE_TITLE = "Kopi Tiam Bangkalan | Kopi Asli Madura";
const SITE_DESCRIPTION =
  "Kopi tubruk dan kopi susu tradisional dari Bangkalan, Madura. Diseduh sederhana, tanpa bahan kimia. Pesan via WhatsApp.";
// TODO: ganti dengan domain asli begitu situs sudah live.
const SITE_URL = "https://kopitiambangkalan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Kopi Tiam Bangkalan",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero-coffee.jpg",
        width: 1600,
        height: 1067,
        alt: "Seduh kopi tubruk tradisional Bangkalan",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontSerif.variable}`}
    >
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
