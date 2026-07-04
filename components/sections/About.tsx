import Image from "next/image";
import MotionReveal from "@/components/ui/MotionReveal";
import { revealFromSide } from "@/lib/motion";

const ABOUT_IMAGE_URL = "/images/about-roasting.jpg";

export default function About() {
  return (
    <section id="tentang" className="scroll-mt-20 bg-brown-100">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <MotionReveal variants={revealFromSide}>
          <div className="grid gap-10 lg:grid-cols-5 lg:items-center lg:gap-14">
            <div className="lg:col-span-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={ABOUT_IMAGE_URL}
                  alt="Proses sangrai biji kopi lokal Madura"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-3xl text-brown-900 md:text-4xl">
                Dari Tanah Madura, untuk Bangkalan
              </h2>

              <p className="mt-6 font-sans text-base text-[#1B1B1B] md:text-lg">
                Kopi Tiam Bangkalan dimulai dari keinginan sederhana:
                menyajikan kopi yang enak tanpa perlu pakai nama besar. Kami
                bekerja sama langsung dengan petani kopi di lereng-lereng
                Madura.
              </p>

              <p className="mt-4 font-sans text-base text-[#1B1B1B] md:text-lg">
                Setiap cangkir yang kami seduh adalah hasil dari proses
                sangrai tradisional yang kami pelajari bertahun-tahun. Tidak
                ada mesin canggih, hanya api, waktu, dan keuletan.
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
