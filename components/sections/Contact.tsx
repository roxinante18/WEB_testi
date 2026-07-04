import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import { WHATSAPP_NUMBER, MAPS_URL } from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function Contact() {
  return (
    <section id="kontak" className="scroll-mt-20 bg-brown-100">
      <Container className="py-20 md:py-28">
        <MotionReveal>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <h2 className="font-display text-3xl text-brown-900 md:text-4xl">
                Mampir, Yuk
              </h2>

              <p className="font-sans text-base text-[#1B1B1B] md:text-lg">
                Jl. Raya Bangkalan No. 123, Bangkalan, Madura (Depan Kampus
                UTM)
              </p>

              <p className="font-sans text-base text-[#1B1B1B] md:text-lg">
                Senin–Sabtu: 07.00–22.00 | Minggu: 08.00–21.00
              </p>

              <div className="mt-2 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#25D366] px-8 py-3.5 font-sans font-medium text-white transition-transform duration-200 hover:scale-105 sm:w-auto"
                >
                  Chat WhatsApp
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brown-900 px-8 py-3.5 font-sans font-medium text-brown-100 transition-transform duration-200 hover:scale-105 sm:w-auto"
                >
                  Buka Google Maps
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-brown-900/10 lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {/* TODO: ganti src dengan link embed Google Maps asli */}
              <iframe
                src="about:blank"
                title="Lokasi Kopi Tiam Bangkalan"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="font-sans text-xs uppercase tracking-wider text-brown-900/50">
                  Google Maps Embed
                </span>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
