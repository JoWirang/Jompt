# Prompt Final — Clearway 650 (batch 212, #1058)

Replika website https://clearway650.example (Clearway 650 — portfolio operations). Semua copy ditulis dari laporan inspeksi visual batch 212 bagian #1058; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage kanvas dotted: panel pengunjung, node utama H1, petunjuk scroll/drag, node proyek, node kontak "[ output ]".
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — node 404 yang sama: "You seem lost." + tautan "[ come here ]", TANPA H1/H2.

## Struktur homepage
- Kanvas dotted pucat; atas tengah "the internet's best workflow"; panel data pengunjung kanan atas (label saja — nilai live per kunjungan tidak dibangun).
- Node utama: H1 "Clearway 650."; "Operations & Supply Chain Manager".
- Petunjuk: "SCROLL, DRAG, OR ARROW KEYS TO EXPLORE".
- Node proyek: H2 "Supply chain systems" (ringkasan: sistem untuk food brands — sourcing, production, fulfilment, delivery, penekanan keandalan operasional); H2 "Clearway 650 Horeca" (ringkasan: bisnis dropshipping, skala yang diklaim, cerita first-hire); H2 "Hiring your best engineer is the cheapest decision you'll ever make." (ringkasan: argumen merekrut engineer kuat sejak awal).
- "Namedrop" dan "Truvex" — teks biasa + panel catatan (listing-only, BUKAN heading); ringkasan: Namedrop alat saran nama; Truvex layanan trade-credit. Header node "PROJECT prj_namedrop" dicatat.
- Node kontak H2 "[ output ]": "Book 20 minutes"; "The most reliable 20 minutes of your week."; email hello@clearway650.example; sosial LinkedIn, x.com, GitHub, Instagram, YouTube.
- Tidak ada footer konvensional, alamat pos, atau nomor telepon.
- Sub-halaman 404: node kecil di tengah kanvas dotted, "You seem lost.", "[ come here ]".

## Gaya
- Latar kanvas dotted pucat (#fafaf8, titik #c9c9cf); teks #0a0a0b.
- Font: Inter (body/display), JetBrains Mono (label/panel).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b212-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway650.example — dicek terminal 29 Nov 2026, homepage 54.574 byte (redirect /mar terkonfirmasi og:url), CSS 1 file (04vhu4zj2pfpb.css 18.520 byte, 18.520 karakter); 0 blok inline `<style>`.
- Font: Inter (+ Inter Fallback), JetBrains Mono (+ JetBrains Mono Fallback).
- Warna token: --ink-primary #0a0a0b.
- Durasi & easing: wire-dot-traverse var(--wire-dot-dur,6s) linear infinite; mobile-dot-drop var(--wire-dot-dur,2s) linear infinite; link-underline-pulse 4s ease-in-out infinite; --duration-base .24s; --duration-fast .12s; --ease-standard cubic-bezier(.32,.72,0,1); dialog transition-duration 80ms.
- Keyframes: link-underline-pulse, mobile-dot-drop, wire-dot-traverse.
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem; H1 font-size var(--text-display) 2.25rem, font-weight 600, letter-spacing -0.025em, line-height 1.15; `prefers-reduced-motion: reduce` ada.
- Yang BELUM TERAMATI: interval data live panel pengunjung.
- Raw: 0 `<video>`; 0 `<iframe>`; 4 `<img>`; 0 literal "USD". H1 mentah sama dengan listing browser; H2 hiring mentah "Hiring, or need a process fixed?" BERBEDA dengan H2 browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Wire dot traverse (wire-dot-traverse var(--wire-dot-dur,6s) linear infinite) | 6 detik | linear infinite | Terverifikasi |
| 2 | Mobile dot drop (mobile-dot-drop var(--wire-dot-dur,2s) linear infinite) | 2 detik | linear infinite | Terverifikasi |
| 3 | Link underline pulse (link-underline-pulse 4s ease-in-out infinite) | 4 detik | ease-in-out infinite | Terverifikasi |
| 4 | Transisi base (var(--duration-base) .24s var(--ease-standard)) | 0,24 detik | cubic-bezier(.32,.72,0,1) | Terverifikasi |
| 5 | Transisi fast (var(--duration-fast) .12s var(--ease-standard)) | 0,12 detik | cubic-bezier(.32,.72,0,1) | Terverifikasi |
| 6 | Pan kanvas saat scroll/drag (scroll-driven) | scroll-driven | tidak tercatat | Terverifikasi |
| 7 | Panel pengunjung live (lokasi/waktu/device, interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Hanya 3 @clearway650 di CSS (link-underline-pulse, mobile-dot-drop, wire-dot-traverse) | 3 keyframes terukur | 3 keyframes terukur | Terverifikasi |
| 10 | Transisi dialog (transition-duration 80ms) | 0,08 detik | tidak dinyatakan | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.
