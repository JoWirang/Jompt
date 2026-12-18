# Spesifikasi Replika 1:1 — Maren Lind Works

- **URL:** https://marenlindworks.example
- **JENIS SITUS:** Portfolio (interaction designer — fotografia)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×, scroll / lompat ke bawah diuji)
- **Sumber:** laporan inspeksi DPS batch 110 Landbook (laporan-inspeksi-batch-110-dps.md) — bagian No. 750 — + terminal-inspeksi-batch-110-dps.md (bagian 750)
- **Status observasi:** PENUH (sebisanya teramati) — homepage adalah satu layar tetap, tidak bisa di-scroll.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Maren Lind Works
- URL: https://marenlindworks.example
- Jenis situs: Portfolio (interaction designer — fotografia)
- Tanggal observasi: 29 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Halaman utama: homepage (https://marenlindworks.example)
- Halaman kedua: /fotografia (https://marenlindworks.example) — dicapai dengan klik "Fotografia" di homepage.
- "Contact" adalah tombol (bukan tautan halaman) — tujuannya BELUM TERAMATI (tidak diklik).
- Jumlah halaman situs secara keseluruhan: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Homepage: halaman abu-abu pucat hampir kosong; teks hitam.
- Halaman /fotografia: background putih; teks hitam; caption abu-abu redup.
- Hover: tautan berubah dari hitam menjadi abu-abu terang saat di-hover, kembali hitam saat pointer menjauh.
- Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI

(described, no font names published)

- Typeface sans-serif polos, ukuran kecil; keempat baris homepage berukuran sama.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage: satu layar tetap, hampir seluruhnya kosong — empat baris teks pendek di kiri atas, tidak ada konten lain yang terlihat. Scroll dan tombol End tidak menggerakkan tampilan.
- Halaman /fotografia: dua foto di atas background putih, dengan teks pengantar dan caption di bawah kedua foto.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur dari observasi visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://marenlindworks.example)
1. Empat baris teks di kiri atas ("Maren Lind Works" / "Interaction Designer" / "Fotografia" / "Contact") — tidak ada section lain.

### Halaman /fotografia (https://marenlindworks.example)
1. Teks pengantar — "Time is continuous and can't be revisited." / "Unless frozen by a picture. From travels and" / "experiences, here's my attempt at freezing time."
2. Dua foto — bola-bola perak reflektif di antara semak hijau; ivy musim gugur oranye di pilar beton pucat
3. Caption di bawah kedua foto — "Naoshima, Japan"
4. "Maren Lind Works" (nama, di halaman ini)

## 7. PER SECTION

### 7.1 Homepage (https://marenlindworks.example)
- "Maren Lind Works"
- "Interaction Designer"
- "Fotografia" (tautan ke /fotografia/)
- "Contact" (tombol)
- Tidak ada teks lain di homepage. Tidak ada scroll.

### 7.2 Halaman /fotografia (https://marenlindworks.example)
- "Time is continuous and can't be revisited."
- "Unless frozen by a picture. From travels and"
- "experiences, here's my attempt at freezing time."
- "Maren Lind Works"
- "Naoshima, Japan" (caption di bawah kedua foto)
- Foto 1: bola-bola perak reflektif di antara semak hijau.
- Foto 2: ivy musim gugur oranye di pilar beton pucat.

## 8. KOMPONEN & INTERAKSI

- Load fade-in: keempat baris homepage muncul berurutan dari pudar menjadi hitam solid (lihat §8A r1 — Terverifikasi, terisi dari terminal).
- Hover (diuji 2× pada "Fotografia" dan 2× pada "Contact"): kata berubah dari hitam menjadi abu-abu terang saat di-hover dan kembali hitam saat pointer menjauh; tidak ada gerakan atau perubahan layout (lihat §8A r2 — BELUM).
- Scroll: tidak ada — homepage satu layar tetap; scroll dan tombol End tidak menggerakkan tampilan.
- Tidak ada banner cookie, modal, atau pop-up di kedua load.
- Tombol "Contact": BELUM TERAMATI tujuannya (tidak diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load fade-in baris teks homepage ("Fotografia" pudar + "Contact" belum terlihat → keempat baris hitam solid) | Load — homepage | Terverifikasi | tiap baris fade-in 1,5 detik, stagger 220ms (fill dari inspeksi terminal — menggantikan stand-in 0,6 detik) |
| 2 | Hover "Fotografia" dan "Contact" (hitam → abu-abu terang, tanpa gerakan) | Hover — homepage | BELUM | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

1. Load halaman → keempat baris teks fade-in berurutan dari pudar menjadi hitam solid (baris bawah "Contact" paling akhir muncul).
2. Hover "Fotografia" / "Contact" → kata berubah hitam menjadi abu-abu terang selama di-hover, kembali hitam saat pointer menjauh; tidak ada gerakan.
3. Klik "Fotografia" → halaman /fotografia (teks pengantar + dua foto + caption "Naoshima, Japan").
4. Scroll / tombol End di homepage → tidak ada gerakan (satu layar tetap).
5. Klik "Contact": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada scroll di homepage (satu layar tetap).
- Tidak ada banner cookie, modal, atau pop-up.
- Tidak ada section lain di homepage selain empat baris teks.
- Stand-in durasi §8A: TIDAK ADA LAGI — stand-in lama r1 (fade-in 0,6 detik, preseden 639) DIGANTI fill terminal 1,5 detik/baris, stagger 220ms.

## 12. YANG BELUM PASTI

- Hover "Fotografia" / "Contact" sebagai animasi: BELUM — efek perubahan warna teramati, durasinya tidak tercatat (nilai terminal: opacity 200ms, terminal-only, jangan isi §8A).
- Tujuan tombol "Contact": BELUM TERAMATI (tidak diklik).
- Durasi / easing animasi lain: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
