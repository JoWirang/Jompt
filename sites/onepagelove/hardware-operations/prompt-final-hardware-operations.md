# Prompt Final — Lumen Craft 47 (batch 217, #1083)

Replika website https://lumencraft47.example (Lumen Craft 47 — portofolio Vincent Wagner). Semua copy ditulis dari laporan inspeksi visual batch 217 bagian #1083; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header status + hero video panel + seksi INFORMATION/CLIENTS/SERVICES/CONTACT + footer. LEVEL heading TIDAK tercatat — semua baris display teks biasa, TANPA H1 di mana pun.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama ("404" + "PAGE NOT FOUND" teks biasa + "← BACK TO Lumen Craft 47" + header/footer sama).

## Struktur homepage
- Header: titik hijau "Available for new projects" + titik merah "Currently offline" + "→ hello@lumencraft47.example".
- Hero: panel video berlabel (objek mekanik 3D gelap yang meledak; "Unable to play media.").
- "Visualizing future relics *" (teks biasa); "01 — INFORMATION" (teks biasa); "Hi, I am Vincent. I create product visualization and animations."
- "02 — CLIENTS" (teks biasa); marquee klien (nama tidak tertangkap — tidak dibangun).
- "03 — SERVICES" (teks biasa); "Stills and video for product launches, advertising and social media."; "Still" / "Video" / "Interact" (teks biasa).
- "04 — CONTACT" (teks biasa); "Let's talk" (teks biasa); "Send me a mail. Let's find out if I'm the right person for your project."
- Footer: "*) Great products facilitate a meaningful human experience and stand the test of time. I aim to do my part in bringing these products to life and getting them in front of the people who need to see them."; "VINCENT WAGNER, SCHOENBRUNNER STRASSE 59–61/23, 1050 VIENNA"; jam Vienna live (JS, nilai tidak di-hardcode); "LinkedIn ↗" / "Instagram ↗" / "IMPRINT" / "PRIVACY" / "GTC" (listing-only).

## Gaya
- Latar #e4e2de; teks #0e0e0e; hijau #2cc956; merah #ff5343; kuning #f5c842.
- Font: "GT Pressura Extended", "Geist Mono".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b217-base` tepat 1× di style.css.
- TANPA H1 di halaman mana pun (semua H1 count 0).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft47.example — dicek terminal 29 Nov 2026, homepage 9.161 byte, CSS 1 file (styles.css, 23.994 karakter) + 1 blok inline `<style>` (289 karakter), total 24.285 karakter.
- Font: "GT Pressura Extended", "Geist Mono".
- Warna token: --bg-2 #DDD9D3; --ink #0E0E0E; --ink-2 #1a1a1a; --muted #6A6862; hijau #2cc956; merah #ff5343; kuning #f5c842.
- Durasi & easing: fade-in 0.5s ease-out both; fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both; scroll 28s linear infinite (marquee .clients); preloader-spin 2s linear infinite (#preloader); transisi tersering opacity 0.2s; opacity/transform 0.7s cubic-bezier(0.16,1,0.3,1); transform 0.35s cubic-bezier(0.2,0.7,0.2,1).
- Layout & mobile: container max-width 1720px; breakpoint max-width 1100px / 900px / 640px; #preloader position:fixed inset:0; header BUKAN fixed/sticky di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi hilangnya seksi WORK + KIND WORDS setelah reload; interval jam/cuaca live; durasi hero hitam/blank sesaat.
- Raw: 0 H1 / 0 H2 / 0 H3; 0 tag `<video>` (vs 1 di listing browser — video di-inject JS); 0 `<iframe>`; 0 `<img>`; 0 literal "USD"; ada `<div id="preloader">`; TIDAK ada "WORK" / "KIND WORDS" di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both | 0,7 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 2 | fade-in 0.5s ease-out both | 0,5 detik | ease-out | Terverifikasi |
| 3 | scroll 28s linear infinite (marquee .clients) | 28 detik | linear | Terverifikasi |
| 4 | preloader-spin 2s linear infinite (#preloader) | 2 detik | linear | Terverifikasi |
| 5 | Transisi tersering opacity 0.2s | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | 0 <video> di HTML mentah (listing browser: 1 video "Unable to play media") | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Video hero tidak dapat diputar ("Unable to play media") | video tidak dapat diputar (terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Seksi WORK + KIND WORDS hilang setelah reload (konten berubah antar load) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Jam/cuaca Vienna live (interval tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Hero hitam/blank sesaat setelah reload (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 14/20.
