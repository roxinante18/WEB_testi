# Kopi Tiam Bangkalan — Landing Page

Landing page satu halaman (single-page) untuk showcase produk kedai kopi.

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — styling & design token (warna, font)
- **Framer Motion** — animasi reveal on-scroll & menu mobile

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build Production

```bash
npm run build
npm run start   # menjalankan hasil build secara lokal (opsional, untuk cek sebelum deploy)
```

## Struktur Folder

```
app/
  layout.tsx        → root layout, metadata (SEO/OG), font
  page.tsx           → homepage, menyusun urutan section
  globals.css        → Tailwind base + reset tipis
  icon.tsx           → favicon (digenerate otomatis, huruf "K")
  apple-icon.tsx     → apple touch icon (versi besar dari favicon)

components/
  layout/            → Navbar, Footer
  sections/          → Hero, Menu, About, Testimonials, Contact
                       (masing-masing 1 section homepage)
  ui/                → Container, MotionReveal (helper layout & animasi)
  MenuItem.tsx        → satu baris item menu (dipakai berulang oleh Menu.tsx)

lib/
  constants.ts        → nomor WhatsApp & link Google Maps (satu sumber, dipakai
                       Hero, Menu, dan Contact)
  fonts.ts             → konfigurasi font (Playfair Display, Inter, Lora)
  motion.ts            → varian animasi Framer Motion

public/images/         → aset gambar (hero-coffee.jpg, about-roasting.jpg)
```

## Catatan Sebelum Go-Live

- **Gambar Hero dan About masih foto stok placeholder** (`public/images/hero-coffee.jpg`,
  `public/images/about-roasting.jpg`) — ganti dengan foto asli klien. Cukup timpa file
  dengan nama yang sama, tidak perlu ubah kode.
- **Nomor WhatsApp dan link Google Maps** terpusat di [`lib/constants.ts`](lib/constants.ts)
  (`WHATSAPP_NUMBER` dan `MAPS_URL`) — cukup update di satu file itu, otomatis berlaku
  ke tombol di Hero, Menu, dan Contact.
- **Embed Google Maps** di `components/sections/Contact.tsx` masih `src="about:blank"`
  (placeholder) — ganti dengan link embed asli dari Google Maps.
- **Canonical URL & Open Graph** di `app/layout.tsx` masih pakai domain placeholder
  (`https://kopitiambangkalan.com`) — ganti dengan domain asli setelah live.
- Link Instagram di `components/layout/Footer.tsx` masih `href="#"` — ganti dengan link asli.

## Deploy ke Vercel

Lihat instruksi lengkap dari asisten di sesi chat, ringkasnya:

```bash
git init && git add . && git commit -m "Initial commit"
git remote add origin <url-repo-github-anda>
git push -u origin main
```

Lalu import repo tersebut di [vercel.com/new](https://vercel.com/new), atau via CLI:

```bash
npx vercel --prod
```
