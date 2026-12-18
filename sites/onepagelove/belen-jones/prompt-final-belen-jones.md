# Prompt Final — Clearway 88 (batch 206, #1029)

Replika website https://clearway88.example (Clearway 88) — portofolio 3D artist dan desainer Berlin. Semua copy ditulis dari laporan inspeksi visual batch 206 bagian #1029; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap, TANPA `<h1>` (tidak ada H1 yang terverifikasi visual).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", "THIS PAGE DOESN'T EXIST", tombol "/HOME".

## Struktur homepage
- Loading screen hitam: "LOADING: 96%" (first load) / "LOADING: 22%" (reload) + pill "Clearway 88", hilang sendiri.
- Header: "Clearway 88" + pill "CONTACT".
- Stage: kubus 3D hitam miring (panel berlabel; sisi atas "HIGHSNOBIETY", sisi depan close-up mata — gambar tidak dibangun), daftar 10 proyek ber-outline (proyek aktif terisi biru), "BERLIN, GERMANY" + jam CET live (dirender script, zona Europe/Berlin).
- Daftar proyek: SENSE, TRIDENT, VIBE CHECK, GEMINI, NOT IN MIAMI, KSAWERY, BVLGARI, B.ZERO1, ASAP ROCKY, HIGHSNOBIETY — nama saja, tanpa deskripsi.
- About (listing-only, teks biasa + panel catatan): ringkasan 3D artist Berlin (fashion, teknologi, budaya; 3D design, interactive, CGI, AR, animation, motion design), klien Bvlgari, Highsnobiety, Meta, Google, Gemini, Trident, A$AP Rocky, Sense.
- Footer (listing-only): "Clearway 88 © 2025", "E-MAIL", "hello@clearway88.example", "INSTAGRAM", "LINKEDIN", "X".

## Gaya
- Latar biru pucat; berubah per proyek saat scroll (biru pucat, kuning, dan warna lain — nilai tepat tidak tercatat).
- Teks gelap; daftar proyek ber-outline; proyek aktif biru.
- Font: system-ui (tidak ada CSS yang dapat dijangkau terminal).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b206-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kubus 3D berputar / berganti sisi | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | Warna latar berubah per proyek | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | Daftar proyek berputar (loop) saat scroll | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Jam Berlin live (CET) | jam live Berlin (CET) — interval tick tidak dinyatakan (hanya perubahan menit 00:31 → 00:32 → 00:33 yang teramati) | tidak tercatat | Terverifikasi |
| 5 | Loading screen hitam (LOADING: 96% / 22%) | tidak tercatat (durasi hilang tidak diukur; hilang sendiri) | tidak tercatat | Terverifikasi |
| 6 | Footer tidak pernah tercapai (scroll looping daftar proyek) | keadaan loop persisten (scroll tidak mencapai footer) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Kubus 3D: tilt awal | tidak tercatat (posisi statis di screenshot; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Proyek aktif terisi biru | tidak tercatat (perubahan status saat scroll; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada panel pemblokir / banner | tidak tercatat (tidak ada panel pemblokir yang teramati; bukan elemen berwaktu) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 7/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 18.693 byte. TIDAK ADA href CSS dan TIDAK ADA inline `<style>` di HTML mentah (Next.js/Turbopack — CSS diinjeksikan lewat JS, tidak ada file CSS yang dapat dijangkau); 0 `<h1>` di HTML mentah.
- Nilai terukur: TIDAK ADA — §8A Durasi/Easing diisi dari observasi browser saja ("tidak tercatat" kecuali fakta yang terverifikasi di browser).
- JSON-LD di HTML mentah: Person, jobTitle "Creative Web Developer", Berlin, knowsAbout Three.js / WebGL / GLSL / React / GSAP (dicatat; build mengikuti browser).
- Raw: 0 `<video>`; 0 `<iframe>`; literal "USD" 0×.
