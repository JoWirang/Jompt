# Spesifikasi Replika 1:1 — Fieldnotes 54

- **URL:** https://fieldnotes54.example
- **JENIS SITUS:** Situs personal desainer, teks saja (tanpa foto, tanpa footer, tanpa scroll)
- **DPS:** DPS #269 (gabungan No. 469)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03 (live browser Env 1, load 2×, desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Fieldnotes 54
- URL: https://fieldnotes54.example
- Jenis situs: Situs personal desainer, teks saja
- Tanggal observasi: 28 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://fieldnotes54.example)
- Halaman kedua: About (https://fieldnotes54.example) — dicapai dari tautan "About".
- Tautan "Studio Fieldnotes 54", "The Shape of Design", "Dust", "Post Archive": tujuan BELUM TERAMATI (tidak diklik).
- Seluruh homepage muat dalam satu viewport dan tidak scroll.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Panel kiri: hijau-abu gelap yang redup, teks putih / putih pudar.
- Panel kanan: abu pucat, teks gelap.
- Tautan di halaman About: bergaris bawah.
- Tidak ada warna aksen lain yang terlihat.

## 4. TIPOGRAFI

(described, no font names published)

- Seluruh teks kecil, tampak seperti monospace.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Dua kolom: panel gelap kiri (sekitar separuh lebar) dan panel pucat kanan.
- Tidak ada hero foto, tidak ada headline besar, tidak ada footer di homepage.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://fieldnotes54.example)
1. Kolom kiri gelap — "Fieldnotes 54" / "New York-based designer"
2. Kolom kanan pucat — daftar lima proyek/halaman (lihat §7.2)

### Halaman About (https://fieldnotes54.example)
1. Navigasi kiri (sama seperti homepage)
2. Kolom konten pucat — heading "About", empat paragraf, blok "Contact" (lihat §7.3)

## 7. PER SECTION

### 7.1 Kolom kiri (navigasi)
- Verbatim:
  - "Fieldnotes 54"
  - "New York-based designer"
- Panel gelap, sekitar separuh lebar halaman.

### 7.2 Kolom kanan homepage
- Verbatim, lima tautan teks:
  - "Studio Fieldnotes 54"
  - "My design practice"
  - "The Shape of Design"
  - "Book · 2012"
  - "Dust"
  - "Collages · 2017–2020"
  - "About"
  - "Profile & Contact"
  - "Post Archive"
  - "2009–2025"
- Dua tautan eksternal di antaranya membawa tanda panah kecil (tautan mana yang dimaksud tidak tercatat di laporan — lihat §12).
- Tidak ada tombol. Hanya lima tautan teks.

### 7.3 Halaman About (https://fieldnotes54.example)
- Navigasi kiri sama, kolom konten pucat dengan heading "About".
- Verbatim:
  - "Hi, I'm Fieldnotes 54, a designer based in New York. I run Studio Fieldnotes 54, a design practice for early-stage teams."
  - "For two decades, I've made brands, interfaces, and illustrations for companies like Wikipedia, Microsoft, Nike, The New York Times, and NPR, shaping corners of the internet most people use every day. I helped design a few things you've probably used, like NPR's online audio player and Wikipedia's article pages."
  - "My work has been recognized by the Art Directors Club, Print Magazine, and Commercial Arts, and select projects have been featured by The Atlantic, T: The New York Times Style Magazine, Time, Slate, Monocle, and adopted by The New Yorker. (It's a long story.) I've been fortunate to speak around the world about my work and design practice. You can see a list of lectures below."
  - "In 2012, I wrote, designed, illustrated, and published The Shape of Design, a little book for new designers about the design mindset and making things for other people. Since the book's launch, it has become a staple text in design education and found an enthusiastic audience beyond the design community."
  - "Contact"
  - "Email", "hello@fieldnotes54.example"
  - "Newsletter", "Subscribe"
  - "Instagram", "@fieldnotes54"
  - "Threads", "@fieldnotes54"
  - "Bluesky" [terpotong di tepi bawah screenshot]
- Section lanjutan (Experience, interviews, awards, press, speaking) berada di bawah fold dan tidak dikutip → §12.

### 7.4 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)
- Tidak ada kontradiksi internal yang tercatat di laporan untuk situs ini.

## 8. KOMPONEN & INTERAKSI

- Tidak ada tombol.
- Lima tautan teks di homepage; tautan "Contact" di halaman About (Email, Newsletter, Instagram, Threads, Bluesky).
- Tidak ada harga. Tidak ada form yang diisi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover pada "Studio Fieldnotes 54" dan "Dust" — tidak ada perubahan yang terlihat di screenshot | Hover — tautan "Studio Fieldnotes 54", "Dust" | BELUM | tidak tercatat |
| 2 | Scroll — tidak ada; halaman tidak scroll | Scroll — homepage | BELUM | tidak tercatat |
| 3 | Load / reload — tidak ada efek fade atau entrance yang terukur; load kedua identik dengan yang pertama | Load / reload — homepage | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum: 3 gerakan/elemen. Tidak ada animasi yang terdeteksi di homepage ini.

Catatan §8A: Transisi hover 0.2s di CSS situs (INSPEKSI TERMINAL di prompt.md) tidak diisi ke §8A karena hover BELUM terverifikasi di observasi browser.

## 9. ALUR

1. Load halaman → tampil instan, identik di kedua load, tanpa gambar yang bisa gagal.
2. Scroll → tidak berpengaruh karena halaman muat satu layar.
3. Klik "About" → halaman About (https://fieldnotes54.example).
4. Alur "Studio Fieldnotes 54", "The Shape of Design", "Dust", "Post Archive", dan tautan kontak: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada foto, tidak ada hero, tidak ada headline besar.
- Tidak ada footer di homepage.
- Tidak ada harga.
- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada form yang diisi; tidak ada login wall.
- Tidak ada animasi yang terdeteksi.

## 12. YANG BELUM PASTI

- Section About di bawah fold (Experience, interviews, awards, press, speaking) tidak dikutip → §12 saja, TIDAK dibangun.
- Teks "Bluesky" terpotong di tepi bawah screenshot — kelanjutan barisnya BELUM TERAMATI.
- Dua tautan eksternal membawa tanda panah kecil — tautan mana yang dimaksud tidak tercatat di laporan.
- Tujuan tautan "Studio Fieldnotes 54", "The Shape of Design", "Dust", "Post Archive", "Subscribe", dan tautan sosial: BELUM TERAMATI.
- Durasi/easing semua animasi: tidak tercatat (nilai CSS hanya di INSPEKSI TERMINAL di prompt.md).
- Page title homepage dan halaman About: tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
