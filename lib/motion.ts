import type { Variants } from "framer-motion";

// Set variant animasi terbatas & konsisten.
// Sengaja TIDAK memakai pola "fade-up" (translateY besar) di semua section
// agar tidak terasa generik/berlebihan. Gerakan dibuat halus & minim jarak.

// Reveal default: opacity + scale halus, dipakai untuk section/card.
export const reveal: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// Fade murni tanpa pergeseran posisi, untuk elemen teks/label.
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Reveal horizontal tipis, untuk variasi (mis. gambar/panel besar).
export const revealFromSide: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// Stagger container untuk anak-anak yang muncul berurutan.
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};
