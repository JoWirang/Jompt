# Prompt Final — Meridian Studio 255 (batch 222, #1109)

Replika website https://meridianstudio255.example (Meridian Studio 255 — aplikasi macOS untuk screenshot). Semua copy ditulis dari laporan inspeksi visual batch 222 bagian #1109; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero (H1 "Capture. Polish. Done." + $39) + 7 bagian fitur + 6 tile + FAQ 6 pertanyaan + pricing + CTA + footer + pill "Looking for the web app?" + tombol "Open chat".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Next.js identik, H1 "404" + H2 "This page could not be found.".

## Struktur homepage
- Elemen mengambang: pill kiri bawah "Looking for the web app?" + tombol close "X"; tombol bundar hitam "Open chat" kanan bawah.
- Header: "Meridian Studio 255" + logo; Features, Pricing, Download.
- Hero: H1 "Capture. Polish. Done."; "A macOS app to take and polish screenshots in seconds. Backgrounds, annotations, compositions, and more."; tombol "Download for Mac $39" dan "See features"; "Early bird pricing. 97 spots left before price increases to $49."; "One-time purchase · Fully offline · macOS Sonoma 14+"; baris 9 avatar (panel berlabel); "Loved by creators and indie hackers"; gambar produk ungu/pink (panel berlabel).
- Fitur (H2 SEEN): "Always one shortcut away"; "Combine multiple images" (+ "One app. Every layout you need."); "180+ wallpapers. Gradients. Your own."; "Arrows, shapes, text, emojis"; "Remove backgrounds privately"; "Censor, crop, and flip"; "CLI for agents and scripts" (+ "Use it from anywhere — Raycast, Alfred, Shortcuts, and any tool that can run a shell command.").
- "And a whole lot more" (H2): 6 tile H3 (Shadows, Inset borders, Direct Edit mode, Flexible export, Reusable presets, Keyboard-first) + copy tile.
- FAQ: H2 "Frequently asked questions"; 6 pertanyaan + jawaban ringkasan "(Ringkasan.)".
- Pricing: H2 "Early bird pricing"; "$39"; "One-time payment"; "Everything you need to polish screenshots, forever."; "Pay once, own it forever. No subscriptions, no renewals."; "97 spots left before the price increases to $49"; 5 item; pembanding ScreenStudio $89, CleanShot X $29/year.
- CTA: H2 "Ready to try Meridian Studio 255?"; "Download Meridian Studio 255 for free and try all features for 7 days. No credit card required."; tombol "Download for Mac $39" dan "See features"; testimoni nama Nico Jeannen saja + panel "quote text not verified".
- Footer: "Meridian Studio 255"; Features, Download; Legal, Notice, Privacy Policy, Terms of Service; "© 2026 Meridian Studio 255"; "Featured on tinyshelf".

## Struktur 404 Next.js
- H1 "404"; garis vertikal tipis; H2 "This page could not be found."; tombol bundar "Open chat"; tanpa header/navigasi/footer.

## Gaya
- Latar putih; tombol gelap; aksen ungu/pink.
- Font: "Gabarito"; "Geist"; "Geist Mono".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b222-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio255.example — dicek terminal 29 Nov 2026, homepage 70.112 byte, CSS eksternal 1 file (46.114 karakter).
- Font: "Gabarito" (+ Gabarito Fallback); "Geist" (+ Geist Fallback); "Geist Mono" (+ Geist Mono Fallback).
- Durasi & easing: keyframes `fade-in`, `hero-cursor-drag`, `hero-cursor-enter`, `hero-rect-grow`; pemakaian terukur `.animate-toast{animation:.15s ease-out fade-in}`; kelas durasi duration-200 / duration-300 / duration-700; transisi default 0.15s cubic-bezier(.4,0,.2,1); position:fixed 1× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem.
- Yang BELUM TERAMATI: durasi keyframes hero-cursor-drag / hero-cursor-enter / hero-rect-grow tidak tercatat (kelasnya tidak ada di HTML mentah).
- Raw: H1 ×1 ("Capture. Polish. Done." — cocok dengan browser); H2 ×11; H3 ×6; 0 tag `<video>`; 0 `<iframe>`; 21 `<img>`; TIDAK ADA loader di HTML mentah (atribut loading= pada img adalah lazy-loading).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Toast fade-in | 0,15 detik | ease-out | Terverifikasi |
| 2 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 3 | Kelas durasi duration-200 / duration-300 / duration-700 | 0,2 detik / 0,3 detik / 0,7 detik | tidak dinyatakan | Terverifikasi |
| 4 | position:fixed terverifikasi di CSS (1×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Keyframes hero-cursor-drag / hero-cursor-enter / hero-rect-grow TANPA durasi terukur | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.
