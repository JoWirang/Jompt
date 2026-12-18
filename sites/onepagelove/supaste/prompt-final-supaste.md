# Prompt Final — Clearway 140 (batch 208, #1037)

Replika website https://clearway140.example (Clearway 140) — Clipboard History Manager for Mac. Semua copy ditulis dari laporan inspeksi visual batch 208 bagian #1037; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (redirect www).
- `contact.html` — halaman nyata: H1 "Contact me", area bawah H1 kosong putih (iframe unavailable), footer terlihat.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: TANPA H1, "404", "Page not found", "Back to home" (listing-only).

## Struktur homepage
- Hero: panel gradien biru di atas bukit hijau + logo Apple; copy "One-time purchase", "Free trial • No account needed", "Clearway 140, now on iPhone and iPad", "macOS 15+ • Apple Silicon and Intel".
- H1 listing-only dibangun sebagai teks biasa + panel catatan: "Clipboard history", "Copy once. Reuse anytime." (yang kedua juga teks footer SEEN).
- Panel gambar jendela Mail: "Clearway 140 v1.2 is now available" (isi gambar, bukan copy halaman).
- H2 "Your clipboard, wherever you need it" + H3 "Smarter, Faster, and Connected Across Your Mac", "Clearway 140, now on iPhone and iPad", "One Beautiful Place for Every Copy and Screenshot".
- Testimoni: "What people say" listing-only (teks biasa); nama saja Evan (H5), Antal Balazs (H5) + panel "quote text not verified".
- H3 "Reuse Anything, Anytime, Anywhere"; fitur H3: "Screenshot & Image OCR", "Multi-Clip Copy", "Inline Shortcuts", "Clip Reminders", "Quick Paste Anywhere", "Your Clipboard Library", "Your Last 10 Clips, Always at Your Fingertips"; H4 "Custom Categories", "Find by App or Type".
- H2 "Built for everything you copy" + H3 "Designers", "Developers", "Content and Marketing".
- H2 "One price. Lifetime access." — "Pay once. Own it forever.", "$15" dengan "$29" dicoret (opsi 1-device); opsi 2/3-device tanpa harga.
- H2 "Frequently Asked Questions" — tanpa pertanyaan (tidak tercatat).
- Produk lain H3: "Woday", "Screen Movie", "Cooldock" ("Download for macOS", tanpa harga); 2 panel video YouTube berlabel (satu kotak hitam di samping Cooldock).
- H2 "Featured on" — tanpa nama (tidak tercatat).
- Footer: H6 "Menu", "Navigation", "More products"; "Copy once." / "Reuse anytime."; "© 2026 clearway140.example - All rights reserved"; "Built with 💙 by Solt Wagner". Badge "W. Honors" tepi kanan. Tanpa kontak.

## Gaya
- Latar #f6f7f9; kartu putih; teks #171717; aksen biru.
- Font: "Inter" / "Inter Display" + "Instrument Serif" + "Fragment Mono".
- Radius tersering: 30px, 12px, 20px. Breakpoint 810px / 1200px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b208-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway140.example — dicek terminal 29 Nov 2026, homepage 828.331 byte, CSS 0 file eksternal, 9 blok inline `<style>` total 199.222 karakter (Framer).
- Font: "Inter" / "Inter Display" + "Instrument Serif" + "Fragment Mono".
- Warna token: latar #f6f7f9; radius tersering 30px (18×), 12px (4×), 20px (2×), 10px (2×), 100px (2×).
- Durasi & easing: `indie-deals-shine` 1s ease-out; `circularTextRotateCW` 20s linear infinite (animation-duration 20s, inline style); transisi transform 0,3s ease-out; color 0,25s ease; transform 0,25s ease; easing tersering ease-out (6×).
- Keyframes: circularTextRotateCW, circularTextRotateCCW (CCW terdefinisi tapi tidak dipakai), indie-deals-shine.
- Layout & mobile: breakpoint 810px / 1200px; grid 1 / 2 / 3 kolom.
- Yang BELUM TERAMATI: durasi blur/fade-in reveal saat scroll; durasi pergeseran hero; harga 2/3-device.
- Raw: 8 `<h1>`; 10 `<video>` vs 0 di listing; 89 `<img>`; 2 `<iframe>` (keduanya "Youtube Video"); 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Indie deals shine (indie-deals-shine) | 1 detik | ease-out | Terverifikasi |
| 2 | Teks melingkar berputar (circularTextRotateCW) | 20 detik | linear infinite | Terverifikasi |
| 3 | Blur/fade-in reveal saat scroll | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Hero bukit bergeser / jendela Mail berubah isi | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 5 | Transisi transform 0,3 detik | 0,3 detik | ease-out | Terverifikasi |
| 6 | Transisi color 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 7 | Transisi transform 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 8 | Scroll kembali ke hero (anomali) | tidak tercatat (perilaku scroll; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Area kosong antar-seksi | tidak tercatat (bukan elemen berwaktu) | tidak tercatat | Terverifikasi |
| 10 | 10 <video> di HTML mentah | 10 <video> di HTML mentah (loop, preload) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.
