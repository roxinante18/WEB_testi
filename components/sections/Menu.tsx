import MenuItem, { type MenuItemProps } from "@/components/MenuItem";
import MotionReveal from "@/components/ui/MotionReveal";

const MENU_ITEMS: MenuItemProps[] = [
  {
    name: "Kopi Tubruk",
    description: "Kopi hitam tradisional, diseduh langsung di cangkir",
    price: "Rp 12.000",
  },
  {
    name: "Kopi Susu Madura",
    description: "Perpaduan kopi lokal dan susu sapi segar",
    price: "Rp 15.000",
  },
  {
    name: "Es Kopi Tarik",
    description: "Kopi susu yang diseduh dengan teknik tarik khas",
    price: "Rp 15.000",
  },
  {
    name: "Kopi Jahe",
    description: "Kopi hitam dengan jahe bakar, cocok untuk sore hari",
    price: "Rp 13.000",
  },
  {
    name: "Roti Bakar Kaya",
    description: "Roti bakar dengan selai kaya homemade",
    price: "Rp 10.000",
  },
  {
    name: "Pisang Goreng Keju",
    description: "Pisang goreng renyah dengan taburan keju",
    price: "Rp 12.000",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <MotionReveal>
          <h2 className="font-display text-3xl text-brown-900 md:text-4xl">
            Menu Kami
          </h2>

          <div className="mt-10 md:grid md:grid-cols-2 md:gap-x-12">
            {MENU_ITEMS.map((item) => (
              <MenuItem key={item.name} {...item} />
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
