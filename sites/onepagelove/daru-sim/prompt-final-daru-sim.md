# Prompt Final — Solstice Works 17 (batch 215, #1073)

Replika website https://solsticeworks17.example (Solstice Works 17 — product designer). Semua copy ditulis dari laporan inspeksi visual batch 215 bagian #1073; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header, H1, ilustrasi pixel-art, 5 proyek, freelance, footer "Get in touch".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — Vercel 404 yang sama: H1 "This page doesn’t exist".

## Struktur homepage
- Header: "Solstice Works 17" / "Detail Nerd"; jam live MYT (JS, nilai saat ini — bukan nilai observasi); toggle tema sun/moon.
- H1 "Product designer who turns complex problems into simple interfaces that scale"; tombol "Email", "LinkedIn", "Resume".
- Ilustrasi pixel-art (pria di meja, monitor, rak buku, tanaman, anjing) — panel berlabel.
- H2 "Airbase" — spend-management, navigasi terpadu, design system baru.
- H2 "DBS" — "Principal Product Designer, DBS Bank, 2022 — 2023"; "DBS Connect", component library.
- H2 "Workato" — "Principal Product Designer, Workato, 2019 — 2022"; recipe-creation flow.
- H2 "Hide.me" — "Principal Product Designer, Hide.me, 2017 — 2019"; brand identity + design system, VPN.
- H2 "Bookya" — "Product Designer, Bookya, 2012 — 2014"; booking/voucher flows.
- "View project" tiap proyek; "View all projects"; H2 "Freelance & side projects".
- Footer H2 "Get in touch"; "© 2026 Kuala Lumpur, Malaysia".
- Email hello@solsticeworks17.example listing-only (tombol "Email" memakai mailto). Tanpa telepon.

## Gaya
- Latar putih; teks #1a1a1a; aksen #2563eb; garis #e5e5e5.
- Font: Public Sans.
- Hero 2 kolom desktop, 1 kolom ≤800px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b215-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks17.example — dicek terminal 29 Nov 2026, homepage 63.616 byte, CSS 1 file (/_astro/index.B2o-LYYA.css, 36.479 byte) + 2 blok `<style>` inline, total 36.912 karakter (Astro).
- Font: Public Sans.
- Durasi & easing: default transition .15s; opacity / transform .15s ease-out; opacity / transform 1.2s cubic-bezier(.16, 1, .3, 1); kelas duration-200 / duration-300 (1× masing-masing); easing ease (7×), ease-out (6×), cubic-bezier(.16, 1, .3, 1) (3×).
- Keyframes: vt-wipe saja (--theme-wipe-duration: 1s).
- Layout & mobile: breakpoint 40 / 48 / 64 / 80 / 96rem; `prefers-reduced-motion` ada (2 aturan).
- Yang BELUM TERAMATI: interval jam live header; gerakan apa pun di browser (halaman statis).
- Raw: 6 tag `<video>` (listing browser 0); 0 `<iframe>`; 80 `<img>`; 0 literal "USD". H1 mentah == H1 browser. H2 mentah 7, H3 mentah 0.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default (--default-transition-duration) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Reveal (opacity / transform 1.2s) | 1,2 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 3 | Theme wipe (vt-wipe, var --theme-wipe-duration) | 1 detik | tidak dinyatakan | Terverifikasi |
| 4 | Kelas duration-200 / duration-300 | 0,2 / 0,3 detik | tidak dinyatakan | Terverifikasi |
| 5 | Transisi opacity / transform .15s | 0,15 detik | ease-out | Terverifikasi |
| 6 | Hanya 1 @solsticeworks17 di CSS (vt-wipe) | Hanya 1 @solsticeworks17 di CSS | Hanya 1 @solsticeworks17 di CSS | Terverifikasi |
| 7 | 6 <video> di HTML mentah (0 di listing browser) | 6 <video> di HTML mentah | 6 <video> di HTML mentah | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | Jam live header (perubahan tidak teramati) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada gerakan teramati di browser (halaman statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 14/20.
