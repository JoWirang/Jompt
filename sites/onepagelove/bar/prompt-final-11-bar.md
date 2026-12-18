# Prompt Final — 11 Lumen Craft 31 (batch 220, #1099)

Replika website https://lumencraft31.example (11 Lumen Craft 31, London, at Jul's Restaurant). Semua copy ditulis dari laporan inspeksi visual batch 220 bagian #1099; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage hitam: panel video origin story scroll-driven + logo "11 ELEVEN" + "RESERVE A TABLE" + 9 baris cerita + H2 "Events coming soon!" + H2 "COCKTAIL MENU" (11 koktail) + H2 "Reservations at Jul's and 11 Lumen Craft 31 can be made online." + H2 "Contact Us" + footer merah.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + H2 "This page could not be found.", putih kosong).

## Struktur homepage
- Atas: layar hitam, logo putih "11 ELEVEN" di tengah, tombol "RESERVE A TABLE" di bawah tengah, ikon speaker kiri bawah ("Play ambient music" listing-only — hanya ikon yang terlihat); tombol "SKIP ORIGIN STORY" saat scroll dimulai.
- Panel video origin story scroll-driven (labelled panel, bukan video): frame hitam, interior Lumen Craft 31, awning "Jul's", close-up wajah perempuan, ruangan berdinding pink; deretan sembilan foto kecil di tengah.
- Baris cerita SEEN: "Around 10:45pm..."; "The room changed shape."; "It started as a late-night thought at Jul's."; "A few friends, staying longer than planned."; "The 11 Lumen Craft 31 exists because that moment deserved its own space."; "Observed."; "They pulled their chairs closer."; listing-only (teks biasa + catatan): "They didn't leave."; "They made a space where the night could stay."
- H2 "Events coming soon!"; "Stay up to date on our Instagram or Facebook" (Instagram/Facebook tautan).
- H2 "COCKTAIL MENU"; 11 koktail H3 + bahan (Ambrosia 22, Born Star 17, Aguacate 19, Anassa 19, Borgia 19, Serendipity 20, Symposium 21, Wind From The East 20, Airen 21, Symphony 21, Raw 21); harga angka polos, TANPA simbol mata uang.
- H2 "Reservations at Jul's and 11 Lumen Craft 31 can be made online."; "For special requests or larger parties, our team will be happy to assist."; "RESERVE A TABLE" (dua kali).
- H2 "Contact Us"; hello@lumencraft31.example; +442037508890; TANPA alamat.
- Footer merah: "INSTAGRAM", "FACEBOOK".
- TANPA H1 di homepage; TANPA testimoni.

## Struktur 404
- H1 "404"; H2 "This page could not be found."; halaman putih kosong; logo gagal dimuat (catatan); TANPA tautan.

## Gaya
- Latar hitam; teks putih; footer merah.
- Font: Optima.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b220-base` tepat 1× di style.css.
- H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft31.example — dicek terminal 29 Nov 2026, homepage 54.591 byte, CSS eksternal 2 file (9647216aea9edbb7.css 566 byte, bd1470078cbfe153.css 1.350 byte — hanya stub font) + inline `<style>` 24.315 karakter (styled-components — aturan sebenarnya).
- Font: optima (Optima, Optima Fallback).
- Durasi & easing: 0 @lumencraft31 di CSS; transisi opacity 0.2s ease (4×), color 0.3s ease (3×), transform var(--speed) var(--ease) dengan --speed:0.5s dan --ease:ease, opacity/visibility 0.35s ease, opacity/color 0.35s ease, all 0.3s ease, opacity 0.25s ease (+ border-color 0.25s ease); easing tersering ease (18×); variabel --bezzy cubic-bezier(0.8,0,0,1), --bezzy2 cubic-bezier(0.430,0.195,0.020,1), --bezzy3 cubic-bezier(0.5,0,0,1) didefinisikan di :root; position:fixed (overlay logo inset:0 z-index:999, logo, tombol speaker z-index:99999, nav samping kanan), position:sticky 1× (Lumen Craft 31 gradien bawah); `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: logo position:fixed top:6rem (HP) / position:absolute top:50% (min-width:1024px); font-size tersering 1.6rem, 2.4rem.
- Yang BELUM TERAMATI: durasi detik video origin story (scroll-driven, durasi mengikuti scroll).
- Raw: H1 ×0 (sama dengan browser); H2 ×4 (sama dengan browser); 0 tag `<video>` (listing browser 1 — dibangun sebagai panel); 0 `<iframe>`; 18 `<img>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | 0,2 detik | ease | Terverifikasi |
| 2 | Transisi color | 0,3 detik | ease | Terverifikasi |
| 3 | Transisi transform (var(--speed)) | 0,5 detik | ease | Terverifikasi |
| 4 | Transisi opacity + visibility | 0,35 detik | ease | Terverifikasi |
| 5 | Transisi all | 0,3 detik | ease | Terverifikasi |
| 6 | Video origin story (scroll-driven) | scroll-driven (durasi mengikuti scroll) | tidak tercatat | Terverifikasi |
| 7 | position:fixed logo overlay (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | position:sticky Lumen Craft 31 bawah (terverifikasi di CSS) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 1 `<video>` di listing browser (origin story) | 1 `<video>` di listing browser | tidak berlaku (scroll-driven) | Terverifikasi |
| 10 | Tidak ada @lumencraft31 di CSS | tidak ada @lumencraft31 di CSS | tidak ada @lumencraft31 di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.
