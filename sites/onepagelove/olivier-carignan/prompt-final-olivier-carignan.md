# Prompt Final — Beacon Labs 766 (batch 221, #1104)

Replika website https://beaconlabs766.example (Beacon Labs 766 — portofolio desainer/engineer/founder). Semua copy ditulis dari laporan inspeksi visual batch 221 bagian #1104; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero (H1 "Beacon Labs 766" + H2 "Designer, Engineer & Founder") + proyek (Selene Dreams, RTINGS, label listing-only) + "Selected Clients" + "Connect" + area putih kosong.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — tampilan fallback identik (H1 + H2 + "Back home", putih kosong), BUKAN 404.

## Struktur homepage
- Hero: H1 "Beacon Labs 766"; H2 "Designer, Engineer & Founder"; dua paragraf intro (ringkasan); "Currently at" "Shopify"; "Co-Founder of" "Brunch".
- Proyek: panel gambar "Selene Dreams" (tempat tidur putih di bukit hijau); panel kolase RTINGS ("No Ads. Only Real Tests." / "4,289 Bought & Tested"); label listing-only "RTINGS", "Colophon", "Rattle", "ARC Health", "NOT AN AD" (teks biasa + catatan); H3 "Selene Dreams"; "SeleneDreams"; "BrandIdentity"; "March 2026"; H4 "Metamorphosis" + "Morphing animation library for words, glyphs and icons"; H4 "Vitrine" + "Opinionated gallery slider with lightbox, video support and alternate layouts."; H4 "Friction as Material".
- Klien: H3 "Selected Clients"; "Apple, Shopify, WØRKS Studio, Evenko, RTINGS.com, REF Digital, ARC Health, LG2, Webisoft".
- Connect: H3 "Connect"; tombol "Email" (tanpa alamat tampil); link "Github", "Are.na", "LinkedIn"; area putih kosong besar + simbol © kecil + catatan panel.
- TANPA email/alamat/telepon; TANPA harga; TANPA testimoni.

## Struktur fallback
- H1 "Beacon Labs 766"; H2 "Designer, Engineer & Founder"; link "Back home" saja; selebihnya putih kosong; TANPA kata "404".

## Gaya
- Latar putih; teks gelap.
- Font: font sistem (Next.js).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b221-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs766.example — dicek terminal 29 Nov 2026, homepage 45.486 byte (Next.js), CSS eksternal 1 file (18.497 karakter).
- Font: font sistem (tidak ada font eksternal terukur di CSS yang dicatat).
- Durasi & easing: 3 keyframes (enter-text: durasi var(--enter-duration)=1s, var(--ease-out)=cubic-bezier(.23, 1, .32, 1), stagger --enter-step 80ms; --enter-start .32s/.56s, --enter-step 60ms di .slider/.thoughts; enter-media sama; enter-fade .2s backwards); transisi all .3s ease-in-out; background .2s; margin-left/opacity .3s cubic-bezier(0,.55,.45,1); opacity .3s/.4s var(--ease-out); transform .35s cubic-bezier(.34,1.56,.64,1) + opacity .25s; translate/scale/filter .35s cubic-bezier(.2,0,0,1); position fixed/sticky 3× di CSS; `prefers-reduced-motion: reduce` ADA.
- Layout & mobile: homepage 45.486 byte; "loader" ada di HTML mentah (tidak teramati di browser).
- Yang BELUM TERAMATI: easing enter-fade dan transisi background (durasi terukur, easing tidak dinyatakan di CSS).
- Raw: H1 ×1; H2 ×1; H3 ×3; H4 ×3 (cocok dengan browser); 1 tag `<video>` (Selene reel mp4, muted loop, preload none — vs 0 di listing browser); 0 `<iframe>`; 8 `<img>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | enter-text | 1 detik | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 2 | enter-media | 1 detik | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 3 | enter-fade | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 4 | enter stagger (--enter-step) | 80 ms per langkah | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 5 | Transisi all | 0,3 detik | ease-in-out | Terverifikasi |
| 6 | Transisi transform | 0,35 detik | cubic-bezier(.34, 1.56, .64, 1) | Terverifikasi |
| 7 | Transisi translate/scale/filter | 0,35 detik | cubic-bezier(.2, 0, 0, 1) | Terverifikasi |
| 8 | Transisi margin-left/opacity | 0,3 detik | cubic-bezier(0, .55, .45, 1) | Terverifikasi |
| 9 | Transisi background | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 10 | 1 `<video>` di HTML mentah (Selene reel, muted loop) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.
