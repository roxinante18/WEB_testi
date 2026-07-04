import Image from "next/image";
import Container from "@/components/ui/Container";
import { WHATSAPP_NUMBER, MAPS_URL } from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const HERO_IMAGE_URL = "/images/hero-coffee.jpg";

export default function Hero() {
  return (
    <section className="bg-brown-900">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <span className="font-sans text-sm uppercase tracking-wider text-accent-500">
            Kopi Asli Bangkalan
          </span>

          <h1 className="font-display text-4xl leading-tight text-brown-100 md:text-5xl">
            Dari Tangan Petani Lokal, ke Cangkir Anda
          </h1>

          <p className="max-w-md font-sans text-base text-white/90 md:text-lg">
            Kami hanya pakai biji kopi pilihan dari kebun Bangkalan. Diseduh
            sederhana, tanpa bahan kimia, tanpa gimmick. Cuma rasa kopi yang
            jujur.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-accent px-8 py-3.5 font-sans font-medium text-white transition-transform duration-200 hover:scale-105"
            >
              Pesan via WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-brown-100 bg-transparent px-8 py-3.5 font-sans font-medium text-brown-100 transition-transform duration-200 hover:scale-105"
            >
              Cek Google Maps
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-[3/4]">
          <Image
            src={HERO_IMAGE_URL}
            alt="Seduh kopi tubruk tradisional Bangkalan"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
