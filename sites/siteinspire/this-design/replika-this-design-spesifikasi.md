# Spesifikasi Replika 1:1 — Cinder Press 21

- **URL:** https://cinderpress21.example
- **JENIS SITUS:** Portfolio studio desain
- **Tanggal observasi:** 29 Nov 2026 (laporan inspeksi batch 183 DPS, Gelombang 37)
- **Sumber:** laporan inspeksi DPS batch 183 (laporan-inspeksi-batch-183-dps.md) — bagian No. 1115
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Press 21 (Cinder.)
- URL: https://cinderpress21.example
- Jenis situs: Portfolio studio desain
- Tanggal observasi: 29 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://cinderpress21.example)
- Halaman kedua: About (https://cinderpress21.example) — dicapai dengan klik "About"; konten seperti di §7.6.
- Tujuan tautan "Start a Project ↗": BELUM TERAMATI (tidak diklik).
- Tujuan klik pada tile proyek: BELUM TERAMATI (tidak diklik; hover hanya menampilkan caption).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background hitam; teks putih.
- Tanda kurung sudut di sekitar kata "technology" berwarna abu-abu.
- Pill "About" abu-abu.
- Foto proyek berwarna-warni.
- Pill kecil abu-abu dengan teks putih.
- Caption hover: teks putih tebal dengan subteks abu-abu.

## 4. TIPOGRAFI

(described, no font names published)

- "Cinder." memakai huruf miring dengan kaki kecil (serif).
- Hero sangat besar, tebal, tegak; "design studio" tebal miring; "empathy" miring bergaya tulisan tangan.
- Pill kecil: teks putih di atas abu-abu.
- Caption hover: putih tebal dengan subteks abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: kiri atas "Cinder.", kanan atas pill "About"; header tetap di atas saat grid di-scroll.
- Hero: pernyataan besar "Cinder® is a thoughtful design studio driving brands toward distinction with art, <technology>, and empathy."
- Di bawah hero: grid tile foto proyek; judul/caption proyek TIDAK terlihat di grid kecuali saat tile di-hover (grid selebihnya image-only).
- Tile membawa pill kecil ("✳ New", "✳ Update") dan sebagian teks di dalam foto ("P7", "IRON MERIDIAN", "ASHFORD HALL", "Ember", "Skyward", "Rallier", "SWELL" / "EVERYTHINGS").
- Footer: "Start a Project ↗" dan "©2026 cinderpress21.example".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cinderpress21.example)
1. Header ("Cinder.", pill "About")
2. Hero — pernyataan studio
3. Grid tile proyek (foto, pill "✳ New" / "✳ Update", teks di dalam foto)
4. Footer — "Start a Project ↗", "©2026 cinderpress21.example"

### Halaman About (https://cinderpress21.example)
1. Pernyataan studio (2 kalimat)
2. "Forged in friendship™" / "by Milo Hartwell" / "& Felix Dorn."
3. Kontrol "Back" (hanya ikon panah, tanpa kata yang terlihat)

## 7. PER SECTION

### 7.1 Header (homepage)
- Kiri atas: "Cinder."
- Kanan atas: pill "About".
- Header tetap di atas saat grid di-scroll.
- Hover "About": tidak ada perubahan yang terlihat.

### 7.2 Hero (homepage)
- Verbatim: "Cinder® is a thoughtful design studio driving brands toward distinction with art, <technology>, and empathy."
- "design studio" tebal miring; "empathy" miring bergaya tulisan tangan; tanda kurung sudut di sekitar "technology" abu-abu.
- Di tepi bawah: foto proyek dengan pill "✳ New", "✳ Update", "✳ New".
- Tidak ada perubahan antara load 1 dan load 2.

### 7.3 Grid proyek (homepage)
- Grid tile foto proyek; judul/caption proyek hanya terlihat saat tile di-hover.
- Teks yang terlihat di dalam foto tile (verbatim):
  - "Cinder." (di dalam sebuah foto tile)
  - "P7" (di atas snowboard)
  - "IRON MERIDIAN" / "ASHFORD HALL" (di dalam foto stasiun)
  - "Ember" (di atas disc kecil dalam sebuah foto)
  - "Cinder" (di dalam sebuah tile)
  - "Skyward" (di dalam sebuah tile)
  - "Rallier" (di dalam sebuah tile)
  - "SWELL" / "EVERYTHINGS" (di dalam sebuah tile)
- Pill kecil pada tile: "✳ New", "✳ Update".
- Enam gambar masih loading saat screenshot pertama diambil.

### 7.4 Caption hover — tile alpaca
- Saat tile alpaca di-hover, caption muncul di bawah tile:
  - Pill: "Branding", "UI/UX"
  - "Wildlands" / "Alliance →"
  - "Uniting Icons for the" / "Regenerative Fund" / "For Wild Places"
- Saat kursor meninggalkan tile, caption hilang.
- Caption muncul utuh dalam satu screenshot, tanpa frame slide/fade antara — instant swap menurut aturan yang dinyatakan.

### 7.5 Footer (homepage)
- "Start a Project ↗" di bagian bawah.
- "©2026 cinderpress21.example".
- Di i57, "Start a Project ↗" terpotong di tepi kiri screenshot (huruf pertama terpotong); di i58 tampil penuh — dikutip versi penuh.

### 7.6 Halaman About
- URL: https://cinderpress21.example
- Verbatim:
  - "Cinder® is an independent design studio with a decade of experience providing brand strategy, design systems, and campaign production."
  - "Forged in friendship™" / "by Milo Hartwell" / "& Felix Dorn."
- Kontrol "Back" hanya menampilkan ikon panah, tanpa kata yang terlihat.

## 8. KOMPONEN & INTERAKSI

- Load: hero statement tidak berubah antara dua load.
- Scroll: header (ikon menu, "About") tetap di atas saat grid di-scroll.
- Hover tile proyek: caption muncul di bawah tile dan hilang saat kursor pergi; muncul utuh dalam satu screenshot, tanpa frame slide/fade — instant swap.
- Hover "About": tidak ada perubahan yang terlihat; caption alpaca yang tampil sebelumnya hilang.
- Klik "About": halaman berubah ke halaman About utuh di screenshot berikutnya.
- Enam gambar masih loading saat screenshot pertama diambil.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hero statement — tidak ada perubahan antara dua load | Load — hero | BELUM | tidak tercatat |
| 2 | Header (ikon menu, "About") tetap di atas saat grid di-scroll | Scroll — header | BELUM | tidak tercatat |
| 3 | Caption proyek ("Wildlands Alliance →" dst.) muncul di bawah tile, dan hilang saat kursor pergi | Hover, tile alpaca | BELUM | tidak tercatat |
| 4 | "About" — tidak ada perubahan yang terlihat | Hover, "About" | BELUM | tidak tercatat |
| 5 | Halaman berubah ke halaman About utuh di screenshot berikutnya | Klik, "About" | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Load halaman → hero: "Cinder.", pill "About", pernyataan "Cinder® is a thoughtful design studio driving brands toward distinction with art, <technology>, and empathy.", pill "✳ New", "✳ Update", "✳ New" di tepi bawah.
2. Scroll → grid tile foto proyek; header tetap di atas; teks di dalam foto terlihat ("P7", "IRON MERIDIAN" / "ASHFORD HALL", "Ember", "Skyward", "Rallier", "SWELL" / "EVERYTHINGS").
3. Scroll ke bawah → "Start a Project ↗" (terpotong di i57, penuh di i58) dan "©2026 cinderpress21.example".
4. Hover tile alpaca → caption muncul di bawah tile ("Branding", "UI/UX", "Wildlands" / "Alliance →", "Uniting Icons for the" / "Regenerative Fund" / "For Wild Places").
5. Hover "About" → caption alpaca hilang; "About" tidak berubah.
6. Klik "About" → halaman About: pernyataan studio dan "Forged in friendship™" / "by Milo Hartwell" / "& Felix Dorn."; kontrol "Back" hanya ikon panah.
7. Kembali ke homepage → tampilan sama seperti load awal.
8. Alur "Start a Project ↗" dan klik tile proyek: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada judul/caption proyek yang terlihat di grid kecuali saat tile di-hover (grid selebihnya image-only).
- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada teks cookie/privacy yang terlihat di screenshot desktop mana pun.
- Tidak ada modal cookie yang menutupi halaman mana pun.

## 12. YANG BELUM PASTI

- Caption tile sebagai gerakan: BELUM (muncul utuh dalam satu screenshot, tanpa frame slide/fade — instant swap).
- Hero statement sebagai gerakan load: BELUM (tidak ada perubahan yang terlihat antara dua load).
- Header tetap sebagai gerakan: BELUM (sticky, scroll-linked).
- Hover "About": BELUM (tidak ada perubahan yang terlihat).
- Pindah ke halaman About sebagai gerakan: BELUM (tidak ada frame slide/fade yang tertangkap).
- Tujuan tautan "Start a Project ↗": BELUM TERAMATI (tidak diklik).
- Tujuan klik pada tile proyek: BELUM TERAMATI (tidak diklik).
- Enam gambar yang masih loading di screenshot pertama: tidak tercatat gambar yang mana.
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
