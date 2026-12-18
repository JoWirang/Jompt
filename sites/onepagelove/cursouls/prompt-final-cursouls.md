# Prompt Final — Alder Systems 40 (batch 223, #1114)

Situs: https://aldersystems40.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: satu halaman pendek, latar krem polos; pixel-art café shelf/counter hitam-putih di tengah atas (panel berlabel) dengan tanda kecil gelap di tengahnya (tulisan tidak terbaca) dan dua karakter pixel kecil di ujung kiri dan kanan bawahnya; H1 "Alder Systems 40" (font pixel); paragraf 3 baris; tombol hitam "Install Extension"; grid ilustrasi pixel kecil (meja dengan laptop, vending machine/fridge, tanaman, meja kecil dengan kursi, karakter mirip kucing) — semuanya panel berlabel; footer "Created by Vlad Temian and Marius Balaj."
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 identik — "404" besar + "This page could not be found."; tanpa navigasi, heading, copy, produk, harga, form, atau kontak; tab title "Alder Systems 40".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## Struktur halaman
- `index.html` — homepage (panel café + H1 + paragraf + tombol + grid ilustrasi + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 ("404" + "This page could not be found.").
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## Homepage
- Latar krem polos (#fdf6e3).
- Pixel-art café shelf/counter hitam-putih di tengah atas (panel berlabel); tanda kecil gelap di tengahnya (tulisan tidak terbaca di screenshot); dua karakter pixel kecil menggantung di bawah ujung kiri dan kanan.
- H1 "Alder Systems 40" (SEEN, font pixel).
- Paragraf: "Turn your Cursor AI agents into tiny pixel characters who live in a cozy café, reacting, assisting, and keeping you company while you work."
- Tombol hitam "Install Extension".
- Grid ilustrasi pixel kecil (panel berlabel): meja dengan laptop; vending machine/fridge; tanaman; meja kecil dengan kursi; karakter mirip kucing di ujung kiri baris tengah.
- Footer: "Created by Vlad Temian and Marius Balaj." ("Vlad Temian" dan "Marius Balaj" sebagai tautan). Tidak ada email/alamat/telepon.
- Tidak ada produk, harga, atau testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 identik — "404" besar + "This page could not be found."; tanpa navigasi, heading, copy, produk, harga, form, atau kontak; tab title "Alder Systems 40" di semua halaman.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>` (ilustrasi pixel bukan `<img>` di HTML).
- Animasi terukur (terminal): TIDAK ADA @aldersystems40 di CSS; TIDAK ADA deklarasi animation; kelas durasi duration-100 / duration-200; transition-duration .1s / .15s / .2s; default transition-duration .15s; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan yang jelas; screenshot di posisi scroll yang sama menunjukkan ilustrasi pixel di posisi yang sama.

## Warna dan tipografi (terukur dari terminal)
- Font: "Pix32" (pixel, monospace); fallback ui-sans-serif/system-ui.
- Warna: latar krem #fdf6e3; teks #0f0e0a (hampir hitam); tombol hitam #0f0e0a.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kelas durasi duration-100 / duration-200 | 0,1 detik / 0,2 detik | tidak dinyatakan | Terverifikasi |
| 2 | Transisi default | 0,15 detik | tidak dinyatakan | Terverifikasi |
| 3 | Tidak ada @aldersystems40 di CSS | tidak ada @aldersystems40 di CSS | tidak ada @aldersystems40 di CSS | Terverifikasi |
| 4 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | Ilustrasi pixel statis antar screenshot (posisi sama setelah reload) | tidak ada gerakan teramati | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems40.example — dicek terminal 29 Nov 2026, homepage 14.632 byte, CSS 1 file Next.js, total 9.777 karakter.
- Font: "Pix32" (pixel, monospace).
- Warna token: latar krem #fdf6e3; teks #0f0e0a; tombol hitam #0f0e0a.
- Durasi & easing: kelas duration-100 / duration-200; transition-duration .1s / .15s / .2s; default transition-duration .15s; easing ease / ease-out / cubic-bezier(0,0,.2,1) / cubic-bezier(.4,0,.2,1); TIDAK ADA @aldersystems40; TIDAK ADA deklarasi animation.
- Layout & mobile: satu halaman pendek, sedikit lebih dari satu viewport.
- Raw: H1 ×1; H2 ×0; H3 ×0; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; TIDAK ADA elemen loader di HTML mentah.
- Yang BELUM TERAMATI: tidak ada.

## Catatan dan perbedaan
- **Tab title:** semua 6 halaman "Alder Systems 40".
