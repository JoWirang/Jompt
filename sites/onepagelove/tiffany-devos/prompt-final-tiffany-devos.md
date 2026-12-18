# Prompt Final — Harbor Craft 549 (batch 211, #1052)

Replika website https://harborcraft549.example (Harbor Craft 549 — portofolio desainer grafis). Semua copy ditulis dari laporan inspeksi visual batch 211 bagian #1052; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage satu layar: header (H1, "Graphic Designer", intro terpotong, tautan sosial, ikon menu) + pola geometrik 3 blok (klik membuka konten listing-only sebagai teks biasa).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: H1 "Page not found" + tautan "Back to the homepage".

## Struktur homepage
- H1 "Harbor Craft 549" — SEEN, kiri atas; "Graphic Designer" di bawahnya.
- Intro: "HI — I'm a creative and passionate graphic designer, based in Antwerp, Belgium. I specialise in…" — SEEN, terpotong di viewport (panel catatan).
- Tautan sosial: Instagram, Linkedin, Behance, Pinterest, Dribbble, Email (teks tautan; tanpa alamat email yang teramati). Ikon menu (≡) kanan atas.
- Pola geometrik full-width: 3 blok grid berisi bentuk berwarna (merah, biru, hijau, kuning, pink, hitam) di atas putih — grid div CSS, bukan gambar; berubah susunan/warna di tiap load (tanpa timer).
- Label "ABOUT ME", "SELECTED WORK", "MORE PROJECTS", "LET'S WORK TOGETHER!", "CLICK TO COPY MY E-MAIL" adalah TEKS BIASA, bukan heading. Proyek listing-only: De Zalm, MOOOV, Aalter, Jef Neve, Studio 100, Kinepolis, De Bende.
- Scroll tidak bergerak sama sekali di situs asli — halaman satu viewport + panel catatan. Tidak ada email/alamat/telepon yang teramati.
- Sub-halaman: 404 putih kosong, teks di tengah, H1 "Page not found", tautan "Back to the homepage".

## Gaya
- Putih; teks hitam #000.
- Font: "Geist", sans-serif; body 16px/26px; H1 20px/20px weight 400.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b211-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft549.example — dicek terminal 29 Nov 2026, homepage 11.040 byte, CSS 1 file (37.481 karakter); 0 blok inline `<style>`.
- Font: Geist (woff2, Google Fonts), sans-serif; body 16px/26px, weight 400, warna #000.
- Transisi: `.full-grid .block .grid` all 0.7s cubic-bezier(0.66,0,0.34,1); `.content` all 0.7s ease (opacity 0→1, scale 0.9→1, delay 0.5s saat open); tautan/button svg all 0.3s ease (rotate 45deg saat hover).
- Tidak ada @harborcraft549 di CSS.
- Layout: `.container` min-height 100svh, grid rows 1fr 2fr; header grid 2fr 1fr, info max-width 350px; H1 `font-size:20px;line-height:20px;font-weight:400` (aturan kedua `h1{font-size:2em;margin:0.67em 0}` juga ada); `.errorpage` flex 100svw/100svh tengah; breakpoint max-width 1200px dan 750px.
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur.
- Raw: 0 `<img>`; 0 H2; 0 `<video>`; 0 USD. Label seksi dan nama proyek tidak ada di HTML mentah (JS-rendered).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Pola geometrik berubah susunan/warna antar screenshot (regenerasi teramati, interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Transisi grid pola (all 0.7s cubic-bezier(0.66,0,0.34,1)) | 0,7 detik | cubic-bezier(0.66,0,0.34,1) | Terverifikasi |
| 3 | Transisi konten blok pola (all 0.7s ease, delay 0.5s saat open, opacity 0→1, scale 0.9→1) | 0,7 detik (delay 0,5 detik saat open) | ease | Terverifikasi |
| 4 | Transisi tombol/tautan (all 0.3s ease, svg rotate 45deg saat hover) | 0,3 detik | ease | Terverifikasi |
| 5 | Tidak ada @harborcraft549 di CSS | tidak ada @harborcraft549 di CSS | tidak ada @harborcraft549 di CSS | Terverifikasi |
| 6 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Scroll tidak bergerak (viewport tetap di atas) | viewport tetap di atas (teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Halaman 404 statis (putih kosong) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 10 | Konten atas tetap (tidak ada gerakan teramati saat scroll dicoba) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 14/20.
