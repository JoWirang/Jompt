# Prompt Final — Ridgeline 90 (batch 225, #1123)

Situs: https://ridgeline90.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: hero navy gelap, logo lime "Ridgeline 90" + tombol putih "Download"; nav "Home", "How it works", "Why fans love it", "FAQ", "Download"; H1 "First-class seats for less." ("for less." lime) + sub-copy + 3 tombol; rating "4.8 ★★★★★ 12K+ reviews"; foto kursi kabin premium (panel); strip lime "As featured in" (CNN, Forbes, TIME, NYT, TechCrunch, VOGUE).
- H2 (10), H3 (3 langkah + 5 testimoni + 3 blog). Harga kursi Economy $249 / Premium Economy $449 / Business $849 / First $1,249; slider $120/$150/$210/$500; 6 rute + harga upgrade.
- Testimoni: nama saja Sarah M., James T., Emily R., Michael K., David L. Footer email hello@ridgeline90.example; "JumpSeat© 2025".
- Widget Cloudflare di listing — TIDAK dibangun.
- /pricing, /about, /blog, /contact, /careers: 404 putih polos yang sama (H1 "Page not found"), tab title "404 - Page not found".

## Struktur halaman
- `index.html` — homepage (header + hero + press strip + how it works + live bids + seen in + slider/harga + rute + testimoni + blog + why fans + FAQ + CTA + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos.
- `style.css`, `script.js` — gaya + FAQ toggle.

## Homepage
- Header: logo "Ridgeline 90" (lime); "Home", "How it works", "Why fans love it", "FAQ", "Download"; tombol putih "Download".
- H1 "First-class seats for less." ("for less." lime); sub-copy; "Download on the App Store", "Get it on Google Play", "See how it works"; "4.8 ★★★★★ 12K+ reviews"; foto kursi kabin premium (panel berlabel).
- Strip lime "As featured in": CNN, Forbes, TIME, The New York Times, TechCrunch, VOGUE.
- H2 "HOW IT WORKS" (listing-only) + 3 H3 langkah + ringkasan + panel catatan.
- H2 "Real fans upgrade in real time" + "Live Bids" + ringkasan; 6 rute + harga upgrade; "Explore", "Sign up".
- H2 "As seen in" (listing-only) + ringkasan strip pers.
- H2 "How much is a better Ridgeline 90 worth to you?" + slider $120/$150/$210/$500; 4 harga kursi; statistik 500K+ / 2,500+ / 40%; "Save up to 70% on premium seats".
- H2 "No matter where you fly, there's a better Ridgeline 90." + ringkasan.
- H2 "What our users say" + 5 nama testimoni saja + panel "quote text not verified".
- H2 "The latest from Ridgeline 90" + 3 H3 artikel blog + ringkasan.
- H2 "Why fans love Ridgeline 90" + ringkasan.
- H2 "Frequently asked questions" + 6 pertanyaan saja + panel catatan.
- H2 "Ready to upgrade your next flight?" + tombol download.
- Footer: "Ridgeline 90"; 16 tautan; hello@ridgeline90.example; "JumpSeat© 2025". TIDAK ADA telepon/alamat.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 putih polos — teks "404" kiri atas, H1 "Page not found", "The page you are looking for doesn't exist or has been moved." Tab title "404 - Page not found".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 20 `<img>`.
- Animasi terukur (terminal): spin 0,8 detik linear infinite; transisi 0,1–0,35 detik (easing tidak dinyatakan); GSAP + ScrollTrigger (data-w-id ×42); TIDAK ADA elemen loader.
- Gerakan teramati (browser): tidak ada gerakan/animasi yang bisa dikonfirmasi dari screenshot; durasi tidak dinyatakan.

## Warna dan tipografi (terukur dari terminal)
- Font: "Nohemi", "Product Sans", Arial/Helvetica.
- Warna: navy #0a1633; lime #c6f135.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin | 0,8 detik | linear | Terverifikasi |
| 2 | GSAP + ScrollTrigger (data-w-id ×42, JS-driven) | tidak tercatat (GSAP JS-driven) | tidak tercatat (GSAP JS-driven) | Terverifikasi |
| 3 | Transisi default (all) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 4 | Transisi background-color / color | 0,1 detik | tidak dinyatakan | Terverifikasi |
| 5 | Transisi opacity | 0,35 detik | tidak dinyatakan | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 20 `<img>` di HTML mentah | 20 `<img>` di HTML mentah | 20 `<img>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 13/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline90.example — dicek terminal 29 Nov 2026, homepage 45.779 byte (Webflow), CSS 1 file 73.798 karakter + 4 blok `<style>` inline (4.722 karakter).
- Font: "Nohemi", "Product Sans", Arial/Helvetica.
- Warna token: navy #0a1633; lime #c6f135.
- Durasi & easing: @ridgeline90 spin; animation 0,8 detik linear infinite spin; transisi all 0,3 detik / background-color 0,1 detik, color 0,1 detik / opacity 0,35 detik (easing tidak dinyatakan di CSS); GSAP + ScrollTrigger (data-w-id ×42) — durasi/easing JS-driven tidak tercatat di CSS.
- Layout & mobile: position:fixed ×3 di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Raw: H1 ×1 ("Don’t just" — BERBEDA dari H1 browser); H2 ×9; H3 ×6; 0 `<video>`; 0 `<iframe>`; 20 `<img>`; TIDAK ADA elemen loader.
- Yang BELUM TERAMATI: H1/heading mentah berbeda dari listing browser — menunggu verifikasi Moy.

## Catatan dan perbedaan
- **Raw vs browser — H1/heading:** H1 mentah "Don’t just"; H2/H3 mentah berbeda dari listing browser — build memakai data browser; menunggu Moy.
- **Cloudflare:** widget verifikasi di listing — tidak dibangun (aturan widget page-data).
- **Tab title:** lihat §12 spesifikasi.
