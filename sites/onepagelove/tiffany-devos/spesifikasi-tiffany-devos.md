# Spesifikasi — Harbor Craft 549 (batch 211, #1052)

Situs: https://harborcraft549.example — portofolio desainer grafis (OnePageLove).
Sumber: laporan inspeksi visual batch 211 (`inspeksi-visual-batch211-2026-11-29.md`, bagian #1052).

## §1 Ringkasan
Portofolio satu layar: header putih dengan H1 "Harbor Craft 549", "Graphic Designer", intro terpotong, tautan sosial dan ikon menu; di bawahnya pola geometrik berwarna full-width (3 blok grid) yang berubah susunan/warnanya di tiap screenshot. Scroll TIDAK bergerak sama sekali — konten di bawah top tidak pernah terlihat; semua seksi bawah listing-only. Tidak ada H2–H6. Kelima sub-halaman adalah 404 yang sama: H1 "Page not found" + tautan "Back to the homepage". Tidak ada email/alamat/telepon yang teramati.

## §2 Struktur halaman
- `index.html` — homepage satu layar: header + pola geometrik 3 blok (klik membuka konten listing-only sebagai teks biasa).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: H1 "Page not found" + tautan "Back to the homepage", halaman putih kosong, teks di tengah.
- Judul tab: keenam halaman "Harbor Craft 549" — SEEN.

## §3 Homepage — header
- H1 "Harbor Craft 549" — SEEN, kiri atas, besar, hitam (aturan mentah: `font-size:20px;line-height:20px;font-weight:400`; ada juga aturan generik `h1{font-size:2em;margin:0.67em 0}` — keduanya dicatat, tidak diklaim berlebihan).
- "Graphic Designer" di bawah H1 — SEEN.
- Intro: "HI — I'm a creative and passionate graphic designer, based in Antwerp, Belgium. I specialise in…" — SEEN, terpotong di viewport; kelanjutannya tidak teramati (panel catatan).
- Tautan sosial di header: Instagram, Linkedin, Behance, Pinterest, Dribbble, Email — SEEN (teks tautan; tanpa alamat email yang teramati).
- Ikon menu (≡) di kanan atas — SEEN.

## §4 Homepage — pola geometrik
- Pola geometrik full-width di bawah header: 3 blok grid (kiri/tengah/kanan) berisi bentuk persegi, persegi panjang, lingkaran dan setengah lingkaran berwarna (merah, biru, hijau, kuning, pink, hitam) di atas putih — dibangun sebagai grid div CSS (bukan gambar).
- Pola BERUBAH susunan dan warnanya di tiap screenshot — animasi/regenerasi teramati, tanpa durasi (interval tidak terukur; dibangun sebagai acak saat load, tanpa timer).
- Klik blok membuka konten (opacity 0→1, scale 0.9→1, transisi 0.7s ease, delay 0.5s) — aturan CSS mentah.

## §5 Seksi bawah — listing-only
- TIDAK ada H2–H6 di listing. Label "ABOUT ME", "SELECTED WORK", "MORE PROJECTS", "LET'S WORK TOGETHER!", "CLICK TO COPY MY E-MAIL" adalah TEKS BIASA, bukan heading — dibangun sebagai teks biasa di dalam konten blok.
- Proyek listing-only: De Zalm, MOOOV, Aalter, Jef Neve, Studio 100, Kinepolis, De Bende — dibangun sebagai teks biasa.
- Scroll TIDAK BERGERAK sama sekali (berulang kali dicoba: 0.7-screen, 2-screen, End, PageDown) — homepage di bawah top tidak pernah terlihat; dibangun sebagai panel catatan + halaman satu viewport.
- TIDAK ada email/alamat/telepon yang teramati — tidak dikarang.

## §6 Sub-halaman
- Kelima sub-halaman 404 yang sama: H1 "Page not found" + tautan "Back to the homepage", halaman putih kosong, teks di tengah (class mentah `.errorpage`: flex, 100svw/100svh, tengah).

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Geist (woff2, Google Fonts), sans-serif; body 16px/26px, weight 400, warna #000.
- H1: 20px/20px, weight 400.
- Warna pola: hitam/putih + warna (merah, biru, hijau, kuning, pink).
- Transisi: grid pola all 0.7s cubic-bezier(0.66,0,0.34,1); konten blok all 0.7s ease; tombol/tautan all 0.3s ease (svg rotate 45deg saat hover).
- Breakpoint: max-width 1200px, max-width 750px.

## §8 Animasi — ringkasan
Pola geometrik berubah susunan/warna antar screenshot (regenerasi, interval tidak terukur); transisi grid 0.7s cubic-bezier; konten blok 0.7s ease (delay 0.5s saat open); tautan 0.3s ease. Tidak ada @harborcraft549; tidak ada video.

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

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 `<img>` di HTML mentah.

## §10 Responsif
Breakpoint CSS: max-width 1200px (grid 2 kolom), max-width 750px (kolom tunggal, header padding 30px). Replica memakai keduanya.

## §11 Catatan teknis
- Terminal OK: homepage 11.040 byte; 1 file CSS 37.481 karakter; 0 blok inline `<style>`.
- Raw: 0 `<img>`; 0 H2; 0 `<video>`; 0 USD. Label seksi dan nama proyek TIDAK ada di HTML mentah (JS-rendered) — dibangun sebagai teks biasa dari listing.
- H1 mentah: `font-size:20px;line-height:20px;font-weight:400` (aturan kedua `h1{font-size:2em;margin:0.67em 0}` juga ada — keduanya dicatat).
- Tidak ada @harborcraft549 di CSS.

## §12 Perbedaan dan yang menunggu Moy
- Homepage di bawah top tidak pernah terlihat (scroll tidak bergerak) — semua seksi bawah listing-only, dibangun sebagai teks biasa di dalam blok pola + panel catatan.
- Intro terpotong di viewport — kelanjutannya tidak teramati.
- Pola geometrik berubah susunan/warna antar screenshot — interval regenerasi tidak terukur; dibangun sebagai acak saat load.
- Tidak ada email/alamat/telepon yang teramati — tidak dikarang.
