# Prompt Replika 1:1 — Nolan Reyes East — https://nolanreyeseast.example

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

# Spesifikasi Replika 1:1 — Nolan Reyes East — https://nolanreyeseast.example

Gabungan No. 523 (DPS batch 65, OnePageLove). Diobservasi live 28 Nov 2026 (~03:07–03:19 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Koval SEO, situs eksternal kovalseo.com). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Inspeksi terminal DIBLOKIR (HTTP 429, security check) — tidak ada nilai CSS terukur untuk situs ini.

## 1. Identitas

- Nama situs: Nolan Reyes East
- URL: https://nolanreyeseast.example
- Jenis: situs portofolio praktik digital independen, satu homepage + halaman kedua eksternal (Koval SEO).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate. Tidak ada banner cookie yang teramati di homepage.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar atas putih; section tengah biru terang; footer kontak hitam.
- Teks hitam di atas putih, teks putih di atas biru dan hitam; headline sans-serif besar; label kecil monospace.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat (terminal diblokir).

## 3. Header dan navigasi

- Header: "Nolan Reyes East" di kiri, tombol "MENU" di kanan.
- Hover tombol "MENU": tidak ada perubahan yang terlihat di screenshot.

## 4. Hero

- "01" / "Signal".
- "Digital products, interfaces and systems—" / "shaped from first idea to working form."
- "An independent digital practice shaping product thinking, visual direction and technical execution i" — kalimat terpotong di tepi kanan screenshot (kata terakhir yang terlihat adalah "i"); tidak dilengkapi.
- "BASED IN UKRAINE", "02:11 LVIV" (jam live; waktunya berubah antar tampilan).
- "Let's talk".

## 5. Isi homepage

### 5.1 "Selected Work" (biru)

- "02" / "Selected Work".
- "Selected work," / "shaped as systems."
- "Product, interface and web-system work —" / "resolved as one connected surface."
- "ACTIVE 01 / 05" saat hover.
- Baris work:
  - "Koval SEO" / "SEO PRODUCT" / "01"
  - "CryptOwl" / "PRODUCT SYSTEM" / "02"
  - "Hey Victor" / "BUILDER SYSTEM" / "03"
  - "Koval Web" / "STUDIO SYSTEM" / "04"
  - "One Green Way" / "REAL ESTATE EXPERIENCE" / "05"
- Saat hover "Koval SEO", teks tambahan muncul: "[ 2026 · PRODUCT FROM SCRATCH" / "PRODUCT · INTERFACE · BUILD ]" dan "SEO problems, explained in plain words and backed by proof." Judul baris berubah putih terang/tebal, chip putih "01" muncul, dan panah "↗" muncul di kanan.
- Saat hover "CryptOwl", teks tambahan muncul: "[ 2024-2026 · SAAS FROM SCRATCH" / "PRODUCT · INTERFACE · BUILD ]" dan "Market intelligence, built end to end."
- Catatan observasi: pada scroll pertama, judul-judul work belum terlihat di screenshot (baris tampak kosong kecuali nomornya); judul menjadi terbaca setelah scroll/reload.

### 5.2 "Practice / System" (biru, bawah)

- "03" / "Practice / System".
- "IN FOCUS 01 / 04".
- "Surface is what people see." / "System is what makes it work."
- "I shape both: the visible experience and the operating logic behind it."
- "Product logic" / "The shape of the product before the screen."
- "Visual direction" / "A clear visual language with rhythm and restraint."
- "Technical execution" / "Interfaces built into fast, stable working form."
- "Maintainable systems" / "Reusable structures built to evolve over time."

### 5.3 "About"

- "04" / "About".
- "One continuous line from idea to working form."
- "Product thinking, visual direction and technical execution — held in one line."
- "That line stays intact from" / "the first idea to working form."
- "WORKING FORM".

### 5.4 "Contact" (hitam)

- "05" / "Contact".
- "Let's shape something precise."
- "For product, interface and web-system work that needs clear direction and careful execution."
- "Start a conversation", "or write directly", "hello@nolanreyeseast.example".

## 6. Footer

- Footer hitam di bawah section kontak: "Nolan Reyes East", "© 2026", "PRIVACY", "TERMS", "BASED IN UKRAINE", "02:11 LVIV".

## 7. Halaman kedua — Koval SEO (EKSTERNAL, https://nolanreyeseast.example)

- Halaman kedua ini adalah situs EKSTERNAL, bukan bagian dari nolanreyeseast.example — didokumentasikan di sini, TIDAK dibangun di build.
- Dibuka dari baris work "Koval SEO". Latar putih berbintik, teks hitam. Nav: "www kovalseo.com", "/ how-it-works", "/ rulebook", "/ blog", "/ en", "/ login".
- "KOVAL SEO", headline "AN SEO CHECK" / "THAT READS YOUR SITE AND" / "finds what needs attention."
- "Koval SEO Console is a free SEO audit: the exact page, the proof, the next step."
- Kolom URL "https://" / "your-site.com", tombol "Check my site", "No account required."
- Teks besar berbintik "We only read what's public."
- Form tidak diisi.

## 8. Animasi

- Saat hover baris work: judul berubah putih terang/tebal, chip nomor putih muncul, baris meta dan deskripsi muncul, panah "↗" muncul.
- Saat scroll: judul work dan item practice sempat kosong/tidak terlihat pada scroll pertama, lalu muncul pada scroll/reload berikutnya.
- Jam live "02:11 LVIV" berubah seiring waktu berjalan.
- Hover tombol "MENU": tidak ada perubahan yang terlihat.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover tombol "MENU" — tidak ada perubahan yang terlihat | Hover, header | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 2 | Hover baris work (Koval SEO): judul putih terang/tebal, chip putih "01" muncul, baris meta + deskripsi + panah "↗" muncul | Hover, daftar Selected Work | BELUM TERAMATI (dibangun sebagai hover state di build) | tidak tercatat |
| 3 | Scroll reveal — judul work dan item practice kosong lalu muncul (fade/reveal-in) | Scroll, homepage | Terverifikasi | tidak tercatat |
| 4 | Jam live "02:11 LVIV" berubah seiring waktu | Waktu berjalan, hero dan footer | Terverifikasi | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header "Nolan Reyes East" + "MENU" — hero "01 / Signal" — "02 / Selected Work" (biru) — "03 / Practice / System" (biru) — "04 / About" — "05 / Contact" (hitam) — footer hitam. Halaman kedua Koval SEO adalah situs eksternal (kovalseo.com) dan tidak dibangun.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Jam live dibangun di build dengan JavaScript nyata yang berdetak tiap detik (waktu Lviv saat ini), bukan angka beku "02:11" — karena jam asli memang jam live yang berubah; durasi §8A tetap "tidak tercatat" (jam live adalah JS, bukan durasi CSS).
- Judul hero dibiarkan terpotong di "technical execution i" persis seperti yang terlihat; tidak dilengkapi.
- Judul-judul work dibangun dalam keadaan terlihat (bukan kosong lalu muncul); scroll reveal di build memakai fade stand-in 0.6s yang diungkap di sini, di laporan-beda, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Hover baris work dibangun sebagai hover state CSS (chip nomor, meta, deskripsi, panah "↗" muncul saat hover); status §8A tetap BELUM TERAMATI.
- Halaman kedua Koval SEO (kovalseo.com) adalah situs eksternal — didokumentasikan di §7, TIDAK dibangun di build; baris "Koval SEO" di build tidak menavigasi ke mana pun.
- Tidak ada foto produk yang teramati di homepage; tidak ada placeholder gambar yang dibutuhkan.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Halaman kedua eksternal kovalseo.com (lihat §7): teksnya didokumentasikan, halamannya tidak dibangun.
- Form URL "Check my site" di kovalseo.com tidak diisi.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Judul work "tidak terlihat pada scroll pertama (baris kosong kecuali nomor)" vs "terlihat setelah scroll/reload" — keduanya seperti yang teramati.
  - "02:11 LVIV" (hero) vs "02:11 LVIV" (footer) — jam yang sama di dua tempat, keduanya seperti yang teramati.
- Inspeksi terminal DIBLOKIR (HTTP 429, halaman security check) — tidak ada nilai CSS terukur; semua durasi §8A "tidak tercatat".
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://nolanreyeseast.example — dicek terminal 28 Nov 2026 (~03:30 WIB), satu percobaan dengan browser User-Agent (Mozilla/5.0 Macintosh Chrome/120).
- Status: **DIBLOKIR — HTTP 429**, homepage 7.348 byte. Body halaman adalah halaman **"Перевірка безпеки" (security check / proteksi bot, berbahasa Ukraina)** — bukan homepage asli. Tidak di-retry, tidak ganti UA, tidak diakali.
- Tidak ada file CSS yang bisa diunduh. Ukuran homepage asli, font, warna, durasi: **tidak ada yang terukur**.
- Pemetaan §8A: 0 dari 4 berhasil dipetakan — semua "tidak tercatat (terminal diblokir)":
  - (1) Hover tombol Menu tanpa perubahan — tidak tercatat (terminal diblokir).
  - (2) Hover baris Koval SEO: judul putih terang/tebal, chip putih "01" muncul, baris meta + deskripsi + panah "↗" muncul — tidak tercatat (terminal diblokir).
  - (3) Scroll: judul work + item practice kosong lalu muncul (fade/reveal-in) — tidak tercatat (terminal diblokir).
  - (4) Waktu berjalan: jam live "02:11 LVIV" berubah — tidak tercatat (terminal diblokir); jam live adalah JS, bukan CSS.
- Observasi browser berdiri sendiri (situs render penuh 2× load, tanpa masalah).
