# Prompt Final — monaka-design (#1014, batch 203)

Replika website 鳥獣戯間 — MA / The Space Between (https://halftonestudiotwo.example) — halaman eksperimental Jepang tentang "Ma" (ruang/jeda di antara). Latar hampir putih dengan ink wash abu-abu; header "鳥獣戯間" + "間— The space between" + jam Saitama JST live + kontrol tema; kaligrafi besar "鳥獣戯間"; H2 italic "In between"; seksi "Pause" coklat gelap; video interlude; lukisan scroll Chōjū-giga; penutup "When two meet, a blank space becomes colour." + "The Halftone Studio Two".

## Struktur
- index.html: header (jam JST live + kontrol tema Light/Dark), hero ink wash (H1 "鳥獣戯間" + H2 "In between" + "A story unfolds in the blank space." + "物語は、余白で進む。" + "Scroll"), H2 "Designing the space where colour and craft meet." + H3 "Colour, shape, and the space in between." + ringkasan "Ma", seksi "Pause" (H2), H2 "A story unfolds in the blank space." + panel video "An abstract motion study — the space between" + panel lukisan scroll, penutup (H2 "When two meet, a blank space becomes colour." + bentuk warna + H3 "The Halftone Studio Two" + baris Jepang penutup + "Let's talk"), footer ("Saitama, Japan", "© 2026 Halftone Studio Two.", "Ryota Shito", "Independent since 2026", "Back to top", "Copied").
- pricing.html / about.html / blog.html / careers.html: 404 Netlify yang sama — H1 "Page not found" + "This page doesn't exist or has been moved." + "Go to homepage" + "Netlify".
- contact.html: halaman note — header "間— Contact" + "Saitama" + jam JST + kontrol tema + link "BACK" saja, TANPA H1 + panel catatan (atas halaman hitam kosong saat capture).

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 203. Teks Jepang dikutip TEPAT seperti terlihat; jangan menerjemahkan string kutipan (gloss Inggris singkat hanya di panel catatan).
- Paragraf panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, label, baris Jepang).
- "In between" terdaftar H2 walau tampil sebagai subtitle italic besar — bangun sebagai H2.
- Heading yang hanya dari listing dibangun sebagai heading + panel catatan listing-only.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa email/alamat/telepon. Tanpa cookie banner. Tanpa harga/testimoni.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Footer pulse (footer-pulse) | 2,4 detik | ease-in-out | Terverifikasi |
| 2 | Hero scroll nudge (hero-scroll-nudge) | 2,4 detik | cubic-bezier(.65, .05, .36, 1) (var --ease-inout) | Terverifikasi |
| 3 | MA FOUC failsafe (ma-fouc-failsafe) | 0 detik (delay 2,5 detik) | linear | Terverifikasi |
| 4 | Colour transition | 0,3–0,4 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 5 | Opacity transition | 1,1 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 6 | Border-color transition | 0,35 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 7 | Transform / box-shadow transition | 0,3 detik | cubic-bezier(.16, 1, .3, 1) (var --ease-out) | Terverifikasi |
| 8 | Ink wash berubah bentuk | tidak tercatat (berubah antar screenshot; durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 9 | Jam Saitama berjalan | tidak tercatat (jam berjalan 07:38:47 → 07:42:20 antar view; interval tidak dinyatakan) | tidak tercatat | BELUM TERAMATI |
| 10 | Scroll-driven ink expansion / Pause | terikat posisi scroll (durasi tidak tercatat) | tidak tercatat | Terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 17.893 byte, HTTP 200. CSS eksternal 1 file, 31.522 karakter (pageTransition-BJ5yeHxp.css); inline `<style>` 2 blok, 805 karakter.
- Transition tersering: color 0.4s var(--ease-out) (3×), color 0.3s var(--ease-out) (3×), border-color 0.35s var(--ease-out) (2×), background-color 0.5s var(--ease-out) + color 0.5s var(--ease-out), opacity 1.1s var(--ease-out), transform 0.3s var(--ease-out) + box-shadow 0.3s var(--ease-out).
- 3 keyframes: footer-pulse, hero-scroll-nudge, ma-fouc-failsafe.
- Animasi terukur: footer-pulse 2.4s ease-in-out infinite; hero-scroll-nudge 2.4s var(--ease-inout) infinite; ma-fouc-failsafe 0s linear 2.5s forwards.
- Variabel: --ease-inout cubic-bezier(.65, .05, .36, 1); --ease-linear linear; --ease-out cubic-bezier(.16, 1, .3, 1); --ease-pause cubic-bezier(.83, 0, .17, 1).
- Font: "Hina Mincho", serif (kanji/display/body). Border-radius tersering: 50% (4×), 999px (2×). Breakpoint: max-width 640px / 720px / 768px / 940px; prefers-reduced-motion 2 aturan.
- Raw HTML: 1 `<h1>` ("鳥獣戯間"), 1 `<video>` (interlude.mp4, muted, loop, playsinline, aria-label "An abstract motion study — the space between"), 2 `<img>` (monakagiga.webp, monakagiga2.webp), 0 `<iframe>`, literal "USD" 0×.
