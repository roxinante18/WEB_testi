import { WHATSAPP_NUMBER } from "@/lib/constants";

export interface MenuItemProps {
  name: string;
  description: string;
  price: string;
}

function buildOrderHref(name: string) {
  const message = `Halo, saya mau pesan ${name}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="relative border-b border-brown-900/20 py-8 md:pr-28">
      <h3 className="font-display text-lg font-bold text-brown-900">{name}</h3>

      <p className="mt-2 max-w-md font-serif text-sm text-[#1B1B1B]/80">
        {description}
      </p>

      <span className="mt-3 block font-serif text-base font-bold text-accent-500 md:absolute md:right-0 md:top-8 md:mt-0">
        {price}
      </span>

      <a
        href={buildOrderHref(name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block font-sans text-sm text-brown-900 underline-offset-4 hover:underline"
      >
        Pesan Ini
      </a>
    </div>
  );
}
