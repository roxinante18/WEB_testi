import MotionReveal from "@/components/ui/MotionReveal";

interface Testimonial {
  quote: string;
  name: string;
  align: "left" | "right";
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Kopinya tidak pahit berlebihan, justru ada rasa gula aren yang pas. Tempatnya juga enak buat nugas.",
    name: "Rina, Mahasiswa UTM",
    align: "left",
  },
  {
    quote:
      "Saya suka karena baristanya tidak sok. Ngobrol soal kopi juga asyik, jadi terasa kayak warung kopi beneran.",
    name: "Pak Tono, Warga Setempat",
    align: "right",
  },
  {
    quote:
      "Harganya ramah di kantong mahasiswa. Rp 12 ribu dapat kopi se-enak ini, susah cari yang lain.",
    name: "Andi, Pelanggan Regular",
    align: "left",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-brown-900">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <MotionReveal>
          <h2 className="font-display text-3xl text-brown-100 md:text-4xl">
            Kata Mereka
          </h2>

          <div className="mt-16 flex flex-col gap-16 md:mt-20 md:gap-20">
            {TESTIMONIALS.map((item) => {
              const isRight = item.align === "right";
              return (
                <div
                  key={item.name}
                  className={`relative max-w-xl ${
                    isRight ? "ml-auto text-right" : "mr-auto text-left"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-10 select-none font-display text-8xl text-accent-500/20 md:text-9xl ${
                      isRight ? "right-0" : "left-0"
                    }`}
                  >
                    &ldquo;
                  </span>

                  <p className="relative font-display text-2xl italic text-brown-100">
                    {item.quote}
                  </p>
                  <p className="relative mt-4 font-serif text-sm text-accent-500">
                    — {item.name}
                  </p>
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
