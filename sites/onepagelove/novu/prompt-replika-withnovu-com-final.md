# Prompt Replika 1:1 — Atlas Courses Systems — https://atlascoursessystems.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Atlas Courses Systems — https://atlascoursessystems.example

Gabungan No. 520 (DPS batch 64, OnePageLove). Diobservasi live 28 Nov 2026 ~03:07–03:11 Makkah, viewport 1919×998, brief screenshot-only (hanya teks yang terlihat di screenshot desktop yang dikutip; tidak memakai text view / page data). Halaman dimuat 2× (load awal + reload) dan isinya identik kedua kali. Scroll ke bawah dan ke atas tidak mengubah apa pun — tidak ada konten lebih lanjut. Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Atlas Courses Systems
- URL: https://atlascoursessystems.example
- Jenis: halaman pengumuman discontinued — halaman putih kosong dengan tiga baris teks, tanpa halaman kedua.
- Bahasa: Inggris.
- Situs HIDUP (HTTP 200), BUKAN mati; tidak ada file status-mati untuk situs ini.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Halaman putih polos, hampir seluruhnya kosong.
- Baris pertama: teks hitam huruf sans, lebih besar.
- Baris kedua: teks abu-abu huruf sans, lebih kecil.
- Baris ketiga: teks abu-abu muda huruf serif, paling kecil.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nilai font dan hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 3. Header dan navigasi

- Tidak ada navigasi, tidak ada logo, tidak ada tombol, tidak ada gambar, tidak ada footer.

## 4. Hero

- Tidak ada hero terpisah; seluruh halaman hanya tiga baris teks yang terpusat di tengah layar.
- Verbatim, lengkap: "Atlas Courses Systems is being discontinued." / "Thank you to everyone who was part of the journey." / "— Timo & Alpi"

## 5. Isi homepage

- Hanya tiga baris teks di atas. Tidak ada bagian lain, tidak ada harga/angka, tidak ada tautan.

## 6. Footer

- Tidak ada footer.

## 7. Halaman kedua

- Tidak ada halaman kedua. Tidak ada yang bisa di-hover dan tidak ada tautan ke halaman kedua, jadi tidak ada halaman kedua untuk dilaporkan.

## 8. Animasi

- Tidak ada animasi yang teramati. Tidak ada animasi, efek hover, efek scroll, atau elemen bergerak yang terlihat di kedua load; durasi: tidak tercatat.
- Inspeksi terminal mengonfirmasi: nol transition, nol animation, nol keyframes di CSS (lihat section INSPEKSI TERMINAL pada prompt final).

(Tidak ada tabel §8A — halaman statis, tanpa animasi; §8A 0 baris.)

## 9. Alur

Halaman tunggal: tiga baris teks terpusat — "Atlas Courses Systems is being discontinued." — "Thank you to everyone who was part of the journey." — "— Timo & Alpi". Tidak ada alur lanjutan.

## 10. Responsif

Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Batasan yang jujur

- Build adalah halaman putih kosong dengan tiga baris teks terpusat, tanpa elemen lain — sesuai yang teramati.
- Tidak ada animasi di build, karena tidak ada animasi yang teramati (§8A 0 baris) dan inspeksi terminal mengonfirmasi nol transition/animation/keyframes di CSS.
- Tidak ada nav, logo, tombol, gambar, atau footer yang ditambahkan, karena tidak ada satu pun yang teramati.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Situs HIDUP (HTTP 200) — bukan situs mati; jangan dibuatkan file status-mati.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.
- Tidak ada halaman kedua; tidak ada yang bisa di-hover.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://atlascoursessystems.example — dicek terminal 28 Nov 2026 ~03:12 Makkah, homepage HTTP 200, 10.312 byte, Next.js (1 file CSS, 14.615 byte; 7 script JS).
- Durasi: NOL. Tidak ada `transition`, `animation`, atau `@keyframes` sama sekali di CSS (0 kemunculan).
- Easing: tidak ada.
- Keyframes: tidak ada.
- Font: Inter (14×, `@font-face` 14×; `--font-inter`, fallback `ui-sans-serif, system-ui, …`) untuk H1 + baris 2; Lora (7×, `--font-lora`, fallback `Georgia, "Times New Roman", serif`) untuk baris 3 ("— Timo & Alpi", class `font-serif`).
- Warna (hex): #fff (3×, latar), #000 (2×), #0000 (2×), #00000073, #0009. Teks: `text-black` (H1), `text-black/60` (baris 2), `text-black/45` (baris 3). Total 5 hex unik.
- Breakpoint: `48rem` (768px, `md:`) 1× — satu-satunya breakpoint.
- Border-radius: `0` (2×).
- Ukuran teks (terpetakan ke elemen, dari class Tailwind di body HTML):
  - H1 "Atlas Courses Systems is being discontinued.": `text-[32px]`, `md:text-[44px]`, `leading-[1.15]`, `tracking-[-0.01em]`, `font-weight: 300` (`h1{font-weight:300}` di CSS).
  - Baris 2 "Thank you to everyone who was part of the journey.": `text-[17px]`, `md:text-[19px]`, `leading-relaxed`, `text-black/60`, `mt-8`.
  - Baris 3 "— Timo & Alpi": `font-serif` (Lora), `text-[16px]`, `md:text-[17px]`, `text-black/45`, `mt-14`.
- H1 / container / grid: `<main class="flex flex-1 items-center justify-center px-6 py-24">`, wadah `<div class="max-w-xl text-center">` (max-w-xl = 36rem / 576px); body `min-h-full flex flex-col bg-white text-black`; tidak ada grid, tidak ada inline style.
- Pemetaan §8A: tidak ada animasi yang teramati sama sekali (halaman pengumuman discontinued statis) — dan inspeksi terminal mengonfirmasi: nol transition, nol animation, nol keyframes di CSS. §8A 0 baris, sesuai laporan observasi.
