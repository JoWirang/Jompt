# Prompt Final — Right-Click Logo (batch 206, #1026)

Replika website https://kestrelworks87.example (Right-Click Logo) — alat untuk menambahkan menu brand lewat klik kanan pada logo website. Semua copy ditulis dari laporan inspeksi visual batch 206 bagian #1026; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (split-screen).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — replika homepage yang sama di bagian atas + panel catatan (tidak ada konten berbeda, 404, atau redirect di URL tersebut).

## Struktur homepage
- Panel kiri: lukisan pemandangan berlabel (tidak dibangun sebagai gambar), logo "Kestrel Works 87" kiri atas, "by @kestrelworks87" kiri bawah.
- Panel kanan krem: H1 "Add a right-click brand menu to your website logo.", paragraf ringkasan (tempel prompt ke Claude/Cursor/ChatGPT/Copilot), fitur "✓ ~5KB lite script", "✓ No dependencies", "✓ MIT license", tombol "Copy prompt", "Watch trailer 72s" (tombol + panel catatan, tanpa video), "Expand ↓", "Open menu builder".
- Blok kode gelap: ringkasan prompt tugas integrasi (bukan kutipan panjang).
- H2 "Using a no-code platform?" + ringkasan (Framer, Webflow, Wix, Squarespace).
- Builder collapsed: H2 "LOGO TARGET" sebagai teks biasa + panel catatan (listing-only), kontrol "Insert item here", "COPY-SVG", "DOWNLOAD", "SEPARATOR", "PALETTE", "Selector" "[data-rcl-logo]", "Scope" "First match" / "All matches", "Theme" "Auto" / "Light" / "Dark", tip "Tip: add data-rcl-logo to your logo so this never breaks."
- Menu klik kanan: "Copy mark (SVG)", "Copy logo (SVG)", "Download mark (SVG)", "Download logo (SVG)", "Download all (.zip)", "Brand palette" — Ink #0C0C0D, Olive Dark #4D4830, Olive #625C3B, Cream #F8F3EB.
- Testimoni nama saja: Pablo, Mateus, Liam + panel catatan "quote text not verified".
- Area putih kosong di bawah testimoni Liam + panel catatan footer tidak tercapai ("© 2026 Kestrel Works 87" listing-only).

## Gaya
- Panel kanan krem #F8F3EB; teks gelap; blok kode gelap; palet brand Ink #0C0C0D / Olive Dark #4D4830 / Olive #625C3B / Cream #F8F3EB.
- Font: Inter + system-ui fallback; mono untuk blok kode.
- Animasi terukur dari terminal: pop-in 0,16 detik ease, frame-in 0,24 detik cubic-bezier(.22,.61,.36,1), cursor press 0,26 detik ease, fade-in 0,2 detik ease, hop 0,5 detik ease, pulse 0,55 detik ease-out, expand/collapse 0,3/0,42 detik cubic-bezier(.22,.61,.36,1), transform panel 0,95 detik, opacity 0,3 detik ease.
- Breakpoint 640px / 1024px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b206-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Menu pop-in (rcl-pop-in) | 0,16 detik | ease | Terverifikasi |
| 2 | Menu frame-in (rcl-frame-in) | 0,24 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 3 | Cursor press (rcl-cursor-press) | 0,26 detik | ease | Terverifikasi |
| 4 | Fade-in (rcl-fade-in) | 0,2 detik | ease | Terverifikasi |
| 5 | Hop (rcl-hop) | 0,5 detik | ease | Terverifikasi |
| 6 | Pulse (rcl-pulse) | 0,55 detik | ease-out | Terverifikasi |
| 7 | Expand/collapse baris grid | 0,3 detik; 0,42 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 8 | Transform panel | 0,95 detik | cubic-bezier(.22,.61,.36,1) | Terverifikasi |
| 9 | Transisi default (opacity) | 0,3 detik | ease | Terverifikasi |
| 10 | Scroll tidak bergerak (viewport fixed-height) | tidak ada scroll (viewport fixed-height; scroll tidak bergerak di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 48.443 byte. CSS: 1 file eksternal (`/_astro/index.CW5VOdUR.css`), 21.616 karakter + 1 blok inline style.
- Font: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; mono ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.
- Token: palet brand Ink #0C0C0D, Olive Dark #4D4830, Olive #625C3B, Cream #F8F3EB.
- Nilai terukur: rcl-pop-in 0,16 detik ease both; rcl-frame-in 0,24 detik cubic-bezier(.22,.61,.36,1) both; rcl-cursor-press 0,26 detik ease; rcl-fade-in 0,2 detik ease both; rcl-hop 0,5 detik ease; rcl-pulse 0,55 detik ease-out; grid-template-rows 0,3 detik / 0,42 detik cubic-bezier(.22,.61,.36,1); transform 0,95 detik cubic-bezier(.22,.61,.36,1); opacity 0,3 detik / 0,35 detik ease; width 0,42 detik; duration classes 300ms / 500ms.
- Keyframes: rcl-cursor-press, rcl-fade-in, rcl-frame-in, rcl-hop, rcl-pop-in, rcl-pulse.
- Easing tersering: cubic-bezier(.4,0,.2,1) (7), cubic-bezier(.22,.61,.36,1) (6), ease (8).
- Raw: H1 sama dengan browser; 4 `<img>`; 0 `<video>`; 0 `<iframe>`; literal "USD" 0×.
- Breakpoint: 640px, 1024px; prefers-reduced-motion: 2 aturan.
