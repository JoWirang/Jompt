# Prompt Final — Kestrel Works 21 (batch 210, #1050)

Replika website https://kestrelworks21.example (Kestrel Works 21 — Investment mit Anklang). Semua copy ditulis dari laporan inspeksi visual batch 210 bagian #1050 (build = versi FRESH LOAD; varian first pass dicatat di spec §12); tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap versi fresh load: header, hero foto gedung, seksi Haus, properti, Glockenspiel, kontak penutup, dialog Kontakt (listing-only), footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 server Spanyol yang sama: H1 "ERROR 404: ARCHIVO NO ENCONTRADO" + "El documento solicitado no ha sido encontrado." + panel catatan, halaman putih kosong.

## Struktur homepage
- Header: logo "Kestrel Works 21", nav DAS HAUS / GESCHICHTE / DIE IMMOBILIE / GLOCKENSPIEL, kanan atas "+49 201 858 90 90 6" + "KONTAKT".
- Hero: panel foto gedung berlabel (slideshow kenBurnsCycle 24s di CSS; fade tidak diterapkan ke panel tunggal — lihat spec §12); eyebrow "GLOCKENSPIEL AM Kestrel Works 21"; H1 "Investment mit Anklang — das Kestrel Works 21 mit seinem berühmten Glockenspiel"; copy hero ("Das historische Kestrel Works 21 an der Kettwiger Straße 22 in Essen – bekannt für sein einzigartiges Glockenspiel und seine bewegte Geschichte – steht jetzt zum Verkauf."); tombol emas "INFORMATIONEN ANFORDERN" + tautan telepon.
- Panel catatan: H2/H3/H5 di bawah hero listing-only di fresh load + varian first pass (lihat spec §12).
- H2 "Ein Haus, das mehr ist als Architektur" + ringkasan (carillon 1920-an, lonceng 1926–1929, tempat sekarang 1949, dibangun ulang 1955/56, teluk carillon Alfred Pegels); H2 "Vom Werbemittel zur Sehenswürdigkeit"; H2 "Neubeginn und architektonische Vision".
- H2 "Das Haus in der Kettwiger Straße 22" + fakta properti listing-only (BAUJAHR 1955/56, GEWERBEFLÄCHE 1.900 m², ZUSTAND Gepflegt, GEWERBEEINHEITEN 10, KELLER & AUFZUG Vorhanden) + panel catatan; H5 "DIRK LANGENSIEPEN Vendum Immobilien GmbH".
- H2 "Ein Theater aus Bronze, Klang & Bewegung" + ringkasan (26 lonceng, figur penambang, mosaik kaca biru); H2 "Ein Denkmal, das klingt!".
- Kontak penutup: H3 "Interesse an diesem einzigartigen Objekt?", H5 "+49 201 858 90 90 6", "Mo – Fr, 9 – 16 Uhr".
- Dialog Kontakt (listing-only, hidden, tidak dibuka): H3 "Wir freuen uns auf Ihre Anfrage", Dirk Langensiepen, +49 201 858 90 90 6, "MO – FR, 9 – 16 UHR", hello@kestrelworks21.example, "Vendum.de" + panel catatan (email hanya dari dialog ini).
- Footer: "© 2026 Kestrel Works 21, ESSEN. ALLE RECHTE VORBEHALTEN" + DATENSCHUTZ / IMPRESSUM / AGB / "NACH OBEN ↑" (JS scroll ke atas).
- Tanpa harga jual (tidak ada di listing mana pun).

## Gaya
- Latar putih; emas #cea84e; overlay banner rgba(14,43,70,0.55→0.35→0.65).
- Font: 'EB Garamond', Georgia, serif (judul); Jost, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b210-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks21.example — dicek terminal 29 Nov 2026, homepage 17.906 byte, CSS 1 file (styles.css 46.813 byte), total 44.574 karakter; 0 blok inline `<style>`.
- Font: 'EB Garamond', Georgia, serif; 'Jost', sans-serif.
- Warna token: --gold #cea84e; overlay banner linear-gradient rgba(14,43,70,0.55) 0%, rgba(14,43,70,0.35) 50%, rgba(14,43,70,0.65) 100%.
- Durasi & easing: kenBurnsCycle 24s infinite (0% opacity 0 scale 1.08; 5% opacity 1; 25% opacity 1 scale 1.0; 30% opacity 0; 100% opacity 0); transisi tersering 0.2s (10×), 0.25s (8×), 0.4s, 0.5s ease-in-out, 0.35s, 0.3s; transform 0.4s cubic-bezier(0.5,0,0.2,1); easing tersering ease (26×), ease-in-out (3×), linear (1×).
- Keyframes: kenBurnsCycle saja.
- Layout & mobile: breakpoint max-width 1100px / 991px / 768px / 767px / 480px / 380px; min-width 992px / 769px–1200px / 1201px–1400px.
- Yang BELUM TERAMATI: ukuran H1 mentah yang pasti (satu aturan 5rem di CSS, tidak dipetakan pasti ke elemen); gerakan carillon yang teramati (hanya dideskripsikan di copy).
- Raw: 0 `<video>`; 0 `<iframe>`; 14 `<img>`; 0 literal "USD". H1 mentah sama dengan listing fresh load; H2/H3/H5 mentah sama dengan listing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Slideshow hero kenBurnsCycle (24s infinite; scale 1.08→1.0 + fade) | 24 detik | linear (tidak dinyatakan; infinite) | Terverifikasi |
| 2 | Transisi tersering 0,2s ease | 0,2 detik | ease | Terverifikasi |
| 3 | Transisi 0,25s ease | 0,25 detik | ease | Terverifikasi |
| 4 | Transisi transform 0,4s cubic-bezier(0.5,0,0.2,1) | 0,4 detik | cubic-bezier(0.5,0,0.2,1) | Terverifikasi |
| 5 | Transisi opacity/visibility 0,5s ease-in-out | 0,5 detik | ease-in-out | Terverifikasi |
| 6 | Transisi opacity 0,35s ease | 0,35 detik | ease | Terverifikasi |
| 7 | Transisi transform 0,3s ease | 0,3 detik | ease | Terverifikasi |
| 8 | Transisi all 0,4s ease | 0,4 detik | ease | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Tidak ada @kestrelworks21 lain selain kenBurnsCycle (terverifikasi) | tidak ada @kestrelworks21 lain di CSS | tidak ada @kestrelworks21 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.
