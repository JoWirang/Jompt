# Prompt Final — Velora 643 (#1006, batch 202)

Replika website Velora 643 (https://velora643.example) — AI buddy untuk Mac dan Windows. Latar pucat dotted/sky; top bar bergaya menu bar komputer (kiri nav "Velora 643"/"features"/"pricing"/"trust"/"changelog"/"careers", tengah logo hitam kecil, kanan ikon Wi-Fi/headphone/Bluetooth/baterai + jam live + tautan biru "get Velora 643"); panel gelap bulat besar berisi jendela "Velora 643" mengambang + figur merah + kartu dokumen + persegi hitam besar; pill "NEW · NOW WITH SUPER AGENT"; H1 "meet clicky.".

## Struktur
- index.html: hero, fitur ("clicky learns your app — and quietly does the busywork for you.", "your mouse's new best friend", "your apps, your words, your way", "built to protect your privacy"), kepercayaan ("trust us", "clicky is a buddy for your computer"), "your computer is your oyster", "do it with Velora 643", pricing ("Velora 643 pro", "one price. every trick in the book."), FAQ ("questions, answered"), unduhan ("get clicky for your mac or pc", "download now", "start your 7-day trial"), footer 3 kolom + disclaimer privasi + "© Humansongs, Inc. 2026".
- pricing.html: seksi pricing — "Velora 643 free" "$0" "free forever"; "Velora 643 pro" "$20/month", "7 days free, then $20/month", "save 20% when you pay yearly", "one-time payment", "pay once, keep it forever". Catatan: /pricing di situs live adalah anchor homepage #pr, bukan halaman sendiri.
- about.html: pill "ABOUT", H1 "the story so far", intro diringkas, timeline "sep 14 2025" / "the beginning" dan "oct 2 2025" / "right by your cursor"; H2 "how we think" + "we're hiring" (listing-only).
- blog.html: hero homepage lagi (redirect; tanpa konten blog).
- contact.html: hero homepage lagi (redirect; tanpa form/kontak).
- careers.html: pill "CAREERS", H1 "join the team", intro diringkas, foto kantor besar, tombol "see open roles"; H2 "find a spot" + peran "product engineer"/"mobile engineer"/"designer"/"ads"/"ig + tiktok creator"/"intern"/"invent a role" + "sf / remote"/"remote" + "full-time"/"part-time"/"internship" + "0.25%-2.5% equity" (listing-only).

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 202. Jangan mengarang teks testimoni: testimoni hanya 12 nama (Olivia K, Priya S, Maya R, James T, Sam D, Noah P, Ethan W, Chris L, Daniel M, Liam H, Grace C, Ava M) + panel "quote text not verified".
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, harga, nama, statistik).
- Jangan membangun `<h1>` di halaman yang tidak punya H1 live (pricing.html: 0 H1).
- Heading yang hanya dari listing dibangun sebagai heading + panel catatan listing-only.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa email/alamat/telepon. Tanpa cookie banner.
- Harga dengan simbol "$" ditulis apa adanya. Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero entrance (hero-in) | 0,45 detik (delay var --enter-delay, default 0,11 detik) | ease-out | Terverifikasi |
| 2 | Hero modal fade (hero-modal-fade) | 0,18–0,36 detik | ease-out | Terverifikasi |
| 3 | Logo blink & squish (logo-look, logo-squish) | 7 detik | ease (default CSS; shorthand tanpa easing) | Terverifikasi |
| 4 | Caret blink (caretblink) | 0,8 detik | step-end | Terverifikasi |
| 5 | Eye wink (eyewink) | 0,45 detik (delay 0,35 detik) | ease-in-out | Terverifikasi |
| 6 | Equalizer pulse (np-eq) | 0,9 detik | ease-in-out | Terverifikasi |
| 7 | Builder blink (pr-builder-blink) | 1,06 detik | step-end | Terverifikasi |
| 8 | Beachball spin (beachball-spin) | 0,8 detik (paused) | linear | Terverifikasi |
| 9 | Default transition | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 10 | Live clock menu bar | 1 menit per tick (teramati: 1:20 AM → 1:22 AM) | tidak ada easing (perubahan teks jam, bukan animasi CSS) | Terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 73.084 byte, HTTP 200. CSS eksternal 2 file, 93.513 karakter (a.css 682 byte; b.css 92.829 byte); inline `<style>` 0 karakter.
- Transition-duration tersering: 0.15s. Easing tersering: linear (62×), lalu ease-out (9×), ease (4×).
- 13 keyframes: beachball-spin, blink-open, blink-shut, caretblink, eye-dart, eyewink, hero-in, hero-modal-fade, hero-modal-pop, logo-look, logo-squish, np-eq, pr-builder-blink.
- Animasi terukur: hero-in 0.45s ease-out var(--enter-delay, 0.11s) backwards; hero-modal-fade 0.18s ease-out dan 0.36s cubic-bezier(.2,.7,.25,1); eyewink 0.45s ease-in-out 0.35s both; caretblink 0.8s step-end infinite; np-eq 0.9s ease-in-out infinite; pr-builder-blink 1.06s step-end infinite; blink-open/blink-shut/logo-look/logo-squish 7s infinite; beachball-spin 0.8s linear infinite paused.
- Variabel durasi: --default-transition-duration 0.15s; --default-transition-timing-function cubic-bezier(.4, 0, .2, 1); --ease-out cubic-bezier(0, 0, .2, 1).
- Font: Inter, Instrument Serif, Geist Mono (+ fallback). Border-radius tersering 999px (28×). Font-size tersering 16px (19×). Breakpoint: max-width 1023px; min-width 40/48/64/80/96rem; prefers-reduced-motion 10 aturan.
- Raw HTML: 13 `<video>`, 157 `<img>`, 1 `<h1>` ("Velora 643"), 0 `<iframe>`, literal "USD" 2× (keduanya di JSON-LD: priceCurrency, harga "0").
