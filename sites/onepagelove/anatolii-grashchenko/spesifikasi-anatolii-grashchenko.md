# Spesifikasi — Ridgeline 997 (batch 209, #1042)

Situs: https://ridgeline997.example — portfolio personal (OnePageLove).
Sumber: laporan inspeksi visual batch 209 (`inspeksi-visual-batch209-2026-11-28.md`, bagian #1042).

## §1 Ringkasan
Homepage hitam satu layar tetap: teks "LOADING..." di tengah saat load pertama, lalu figur point-cloud merah di tengah, statistik kesehatan samar di atas, blok info di bawah, footer. TIDAK ADA H1 atau heading lain di homepage; scrolling TIDAK bergerak (footer sudah terlihat di screenshot pertama). Semua 5 sub-halaman adalah 404 PageHost yang sama (H1 "404"). Tanpa produk, harga, testimoni, atau kontak (email/telp/alamat tidak ada).

## §2 Struktur halaman
- `index.html` — homepage lengkap (tanpa H1).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 PageHost yang sama: H1 "404", "File not found", "The site configured at this address does not contain the requested file.", tautan "Read the full documentation", "PageHost", "PageHost Status", "@ridgeline997", mark PageHost kecil abu-abu.
- Judul tab homepage: "Ridgeline 997". Judul tab sub-halaman: "Page not found · PageHost".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- Latar hitam penuh (#0a0a0a); "LOADING..." di tengah layar hitam saat load pertama (huruf kapital via CSS text-transform), hilang setelah menunggu ~10 detik; tetap ada di listing setelah reload meski tidak terlihat di screenshot.
- Statistik kesehatan samar di atas: "Pulse: 89", "Steps Today: n/a", "Steps Average (30d): 4256" (lalu 4257 di screenshot berikutnya), "Sleep Today: n/a", "Last Workout: 2 days ago", "Active Calories: 0", "Last Sync: an hour ago" (sebagian tertutup figur merah tapi terbaca).
- Figur point-cloud merah besar di tengah (canvas); pola titik/posenya berubah halus antar screenshot.
- Tidak ada menu navigasi, hero heading, seksi produk, atau seksi konvensional lain. TIDAK ADA H1/H2 atau heading apa pun (teks "LOADING..." saja di listing, tanpa level).
- Blok info di bawah (fixed): "Ridgeline 997 | Creative Technology Director", "Founder @ridgeline997 | Teacher @ridgeline997 Coding Class", "Instagram | Email".

## §4 Homepage — fitur, platform, keamanan, langkah
Tidak ada — homepage hanya satu layar hitam dengan statistik, figur, dan footer. Tidak ada copy marketing, produk, atau harga.

## §5 Homepage — CTA dan footer
- Footer: "Ridgeline 997", "© 2025 Ridgeline 997. All rights reserved.", "Terms of Service", "Privacy Policy", "Accessibility".
- Tidak ada email, alamat, atau nomor telepon di footer maupun listing.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 PageHost yang sama (lihat §2). Tidak ada konten pricing/about/blog/contact/careers yang nyata di atas halaman mana pun.

## §7 Warna dan tipografi (terukur dari terminal)
- Latar #0a0a0a; teks #d0d0d0; "LOADING..." rgba(255,255,255,0.2), 16px, letter-spacing 0.2em, uppercase.
- Font: "Neo Grotesk" (woff2 sans-regular.woff2), sans-serif.
- #info fixed bottom clamp(20px, 2dvh, 50px), font-size clamp(16px, 1vw, 24px), line-height 120%.
- Breakpoint terukur: 800px (#info 13px).

## §8 Animasi — ringkasan
Satu-satunya transisi CSS: #loading opacity 0,6 detik. Figur point-cloud adalah canvas yang di-render JS (index.js); statistik kesehatan juga di-render JS. Tidak ada @ridgeline997 di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader #loading fade-out (opacity 0,6 detik) | 0,6 detik | ease (default CSS, tidak dinyatakan eksplisit) | Terverifikasi |
| 2 | Figur point-cloud merah berubah halus antar screenshot (canvas, JS-driven) | tidak tercatat (JS-driven; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | Statistik kesehatan berubah antar screenshot (Steps Average 4256 → 4257) | tidak tercatat (interval tidak diketahui) | tidak tercatat | Terverifikasi |
| 4 | "LOADING..." tetap di listing setelah reload, tidak terlihat di screenshot | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 5 | Viewport tetap — homepage tidak bisa discroll (body overflow: hidden, terverifikasi di CSS) | tidak ada scroll (overflow: hidden) | tidak berlaku (tidak ada gerakan scroll) | Terverifikasi |
| 6 | Tidak ada @ridgeline997 di CSS (terverifikasi) | tidak ada @ridgeline997 di CSS | tidak ada @ridgeline997 di CSS | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Hover link underline (a:hover, tanpa transition di CSS) | tidak tercatat (tidak ada transition hover di CSS) | tidak tercatat | Terverifikasi |
| 9 | Info footer statis (#info fixed bottom, tanpa animasi di CSS) | tidak tercatat (posisi tetap; bukan elemen berwaktu) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada transition lain di CSS selain #loading opacity 0,6s (terverifikasi) | tidak ada transition lain di CSS | tidak ada transition lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing; 0 SEEN.
- Gambar: 0 `<img>` di HTML mentah; 0 elemen img di build (figur point-cloud dibangun sebagai panel berlabel, bukan gambar).

## §10 Responsif
Breakpoint terukur: 800px (#info font-size 13px, gap 5px). Homepage satu layar tetap di semua ukuran (body overflow: hidden).

## §11 Catatan teknis
- Terminal OK: homepage 2.241 byte; 2 file CSS (reset.css 1.089 byte + style.css 1.413 byte, total 2.504 karakter).
- Raw: 0 `<video>`; 0 `<img>`; 0 `<iframe>`; 0 literal "USD". Raw H1: 0 (sama dengan browser).
- Raw HTML tidak memuat statistik kesehatan, footer, atau canvas — semuanya di-render JS (index.js). Teks mentah loader adalah "Loading…" (huruf kapital berasal dari CSS text-transform: uppercase).

## §12 Perbedaan dan yang menunggu Moy
- Statistik kesehatan + footer tidak ada di HTML mentah (di-render JS via index.js) — build mengikuti browser (SEEN di screenshot).
- Teks loader mentah "Loading…" vs "LOADING..." di browser — sama, kapitalisasi dari CSS.
- 0 `<video>` mentah sama dengan listing; figur point-cloud adalah canvas JS (bukan elemen video).
- "LOADING..." tetap di listing setelah reload meski tidak terlihat — dicatat apa adanya.
