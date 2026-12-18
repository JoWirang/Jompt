# Prompt Final — Solstice Works 99 (#1008, batch 202)

Replika portfolio Solstice Works 99 (https://solsticeworks99.example) — Product Designer di Stripe. Latar biru terang (#0038FF) full-page grid, teks putih, tanpa menu nav konvensional; sepertiga kanan viewport kosong biru solid (bagian desain). Judul tab semua halaman: "Solstice Works 99 • Product Designer".

## Struktur
- index.html: header kiri atas (foto portrait kecil + "Solstice Works 99" + "Product Designer at Stripe"); kanan atas tombol panel kontrol biru kecil; pernyataan intro besar "I work in Extensibility at Stripe, helping shape how developers and users extend our platform with apps and extensions." + dua kolom intro diringkas; panel samping "LAST PLAYED" ("Babylon" / "David Gray"), "NOTTINGHAM, UK" ("22:22", "10°C · Cloudy"), "SAY HELLO" ("Email ↗"/"LinkedIn ↗"/"X ↗"), "MAKE IT YOURS" ("Redesign my site. I won’t take it personally." + "More controls"); "SELECTED WORK" (Tom Dixon "W3 Awards ×4", Belstaff "W3 Awards ×3", Somewhere Good "Awwwards Honourable Mention", Faber & Faber/White Cube/ParalympicsGB/BandAid 30 "Archived"; tiga pertama "View site ↗"); "KIND WORDS" (Alex Light — "Founder & Managing Director", "01/04", nama saja); "RECENTLY WATCHED" (poster film + "Letterboxd ↗"). TANPA footer.
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 error Next.js abu-abu terang yang sama, tanpa header/nav/konten/footer situs; H1 "404" + H2 "This page could not be found.".

## Aturan copy
- PENTING: level heading homepage TIDAK dilabeli di listing — SEMUA judul homepage dibangun sebagai teks biasa dengan panel catatan "heading level unverified", BUKAN sebagai heading dengan level tebakan. Homepage: 0 H1.
- Jangan pernah mengarang teks testimoni — "KIND WORDS" hanya nama Alex Light + panel "quote text not verified". Tiga kutipan lain tidak terlihat/tidak dibuka.
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek.
- "LAST PLAYED" dan jam/cuaca adalah data live per kunjungan — catat di §12, jangan klaim sebagai konten tetap.
- Daftar "SELECTED WORK" lengkap hanya dari listing — bangun + panel catatan.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Tanpa footer, tanpa email/alamat/telepon, tanpa cookie banner.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Vinyl spin (vinyl-spin) | 1,8 detik | linear | Terverifikasi |
| 2 | Colour drift (colour-drift) | 12 detik | ease-in-out | Terverifikasi |
| 3 | Brush colour (brush-colour) | 12 detik | step-end | Terverifikasi |
| 4 | Heartbeat (heartbeat) | 2,4 detik | ease-in-out | Terverifikasi |
| 5 | On-air (on-air) | 2,4 detik | ease-in-out | Terverifikasi |
| 6 | Radar (radar) | 2,8 detik | cubic-bezier(.2,.6,.4,1) | Terverifikasi |
| 7 | Cursor press (cursor-press) | 3,2 detik | ease-in-out | Terverifikasi |
| 8 | Wave (wave) | 4 detik | ease-in-out | Terverifikasi |
| 9 | Blink / glance (blink, glance) | 5 detik | ease-in-out | Terverifikasi |
| 10 | Tile entrance (tile-in) | 0,5 detik | cubic-bezier(.25,1,.5,1) | Terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 63.868 byte, HTTP 200. CSS eksternal 1 file, 40.023 karakter; inline `<style>` 0 karakter.
- Transition-duration: 0.15s / 0.3s / 0.5s. Duration classes: 300/500ms. Easing tersering: linear (9×), ease (8×), ease-in-out (8×).
- 17 keyframes: blink, blur-in, brush-colour, brush-dab, colour-drift, cursor-press, cursor-ring, glance, grid-draw, heartbeat, on-air, pop-in, radar, tile-in, vinyl-out, vinyl-spin, wave.
- Animasi terukur: vinyl-spin 1.8s linear infinite; colour-drift 12s ease-in-out infinite alternate; brush-colour 12s step-end infinite; heartbeat 2.4s ease-in-out infinite; on-air 2.4s ease-in-out infinite; radar 2.8s cubic-bezier(.2,.6,.4,1) infinite; cursor-press 3.2s ease-in-out infinite; cursor-ring 3.2s ease-out infinite; brush-dab 3s ease-in-out infinite; wave 4s ease-in-out infinite; blink 5s ease-in-out infinite; glance 5s ease-in-out infinite; blur-in 0.8s cubic-bezier(.2,.7,.2,1); grid-draw 1s cubic-bezier(.65,0,.25,1); pop-in 0.6s cubic-bezier(.2,.7,.2,1); tile-in 0.5s cubic-bezier(.25,1,.5,1); vinyl-out 0.7s cubic-bezier(.2,.8,.2,1).
- Variabel durasi: --default-transition-duration 0.15s; --default-transition-timing-function cubic-bezier(.4,0,.2,1); --tw-duration 0.3s / 0.5s.
- Font: Archivo Narrow, Bricolage Grotesque, Geist, Geist Mono (+ fallback). Border-radius tersering 50% (7×). Font-size tersering 11px (2×). Breakpoint: min-width 40/48/64/80/96rem; max-width 1023px; prefers-reduced-motion 2 aturan.
- Raw HTML: 0 `<video>`, 7 `<img>`, 0 `<h1>`, 0 `<iframe>`, literal "USD" 0×.
