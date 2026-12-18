# Prompt Final — Meridian Studio 63 (Meridian Studio 63) (batch 215, #1075)

Replika website https://meridianstudio63.example (Meridian Studio 63 — Meridian Studio 63; asal https://meridianstudio63.example REDIRECT ke meridianstudio63.example). Semua copy ditulis dari laporan inspeksi visual batch 215 bagian #1075; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage Meridian Studio 63: layout fixed full-viewport, wordmark "Meridian Studio 63", reel foto hitam-putih, pill kontrol.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 custom yang sama: H1 "You found the page I forgot to capture".

## Struktur homepage
- Loading screen "Meridian Studio 63" + "0%" (overlay yang hilang saat load).
- H1 "Meridian Studio 63" (wordmark putih raksasa).
- "Explore this collection" listing-only — teks biasa, BUKAN H2.
- Pill "Meridian Studio 63" kiri-atas; "Flow" / "Grid" / "Map" kanan-atas; "Reel" / "Wall" / "Trail" / "Drift" kanan-bawah ("Reel" terpilih); "Instagram" + kontrol dark-mode kiri-bawah ("Dark" terpilih, "Light" listing).
- Reel melengkung foto hitam-putih (panel berlabel): Colosseum, street scene, hut on hill, A-frame house; caption foto "BOYS WILL BE BOYS", "ROUGH PATCH", "SHE COULDA LEFT" (teks di dalam foto, BUKAN copy halaman); foto tengah pixelated/blur (efek desain).
- Scroll memutar reel (JS); tanpa footer, tanpa seksi baru, tanpa email/alamat/telepon.

## Gaya
- Latar hitam #0a0a0a; teks putih; panel #1a1a1a.
- Font: GeistSans, GeistMono.
- Layout fixed full-viewport; panel foto mengecil ≤800px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b215-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio63.example — dicek terminal 29 Nov 2026, homepage 483.895 byte, CSS 16 file, 120.322 byte / 120.338 karakter (Next.js).
- Font: GeistSans, GeistMono.
- Durasi & easing: cover-counter-in .6s .2s both; cover-digit-in 1.1s cubic-bezier(.16, 1, .3, 1) both; cover-digit-out .75s cubic-bezier(.7, 0, .84, 0) both; cover-failsafe 0s 8s forwards; flip-clock-fall/land var(--flip-clock-duration: .3s); huge-letter-in .9s cubic-bezier(.16, 1, .3, 1) both; shot-flow-drift 120s linear infinite; easing ease (30×), cubic-bezier(.16, 1, .3, 1) (6×).
- Keyframes: cover-counter-in, cover-digit-in, cover-digit-out, cover-failsafe, flip-clock-fall, flip-clock-land, huge-letter-in, shot-flow-drift.
- Layout & mobile: `prefers-reduced-motion` ada di CSS.
- Yang BELUM TERAMATI: durasi loading screen "Meridian Studio 63" + "0%"; H1 tidak ada di HTML mentah (JS-rendered).
- Raw: 0 tag `<video>`; 0 `<iframe>`; 1 `<img>`; 0 literal "USD". H2 mentah: "The beautiful dark of life." (1 H2).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Huge letter in (huge-letter-in .9s both) | 0,9 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 2 | Cover digit in (cover-digit-in 1.1s both) | 1,1 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 3 | Cover digit out (cover-digit-out .75s both) | 0,75 detik | cubic-bezier(.7, 0, .84, 0) | Terverifikasi |
| 4 | Cover counter in (cover-counter-in .6s .2s both) | 0,6 detik | tidak dinyatakan | Terverifikasi |
| 5 | Flip clock (var --flip-clock-duration) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 6 | Shot flow drift (shot-flow-drift 120s linear infinite) | 120 detik | linear | Terverifikasi |
| 7 | Cover failsafe (cover-failsafe 0s 8s forwards) | 8 detik | tidak dinyatakan | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Reel melengkung berputar saat scroll (scroll-driven) | scroll-driven | tidak dinyatakan | Terverifikasi |
| 10 | Loading screen "Meridian Studio 63" + "0%" (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 14/20.
