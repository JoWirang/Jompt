# Spesifikasi Replika 1:1 — Freja Lind Collective

- **URL:** https://frejalindcollective.example
- **JENIS SITUS:** Portofolio seniman multidisiplin (artist portfolio)
- **Tanggal observasi:** 29 Nov 2026 ~22:18 Makkah (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-183-dps-siteinspire (laporan-inspeksi-batch-183-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Freja Lind Collective
- URL: https://frejalindcollective.example
- Jenis situs: Portofolio seniman multidisiplin
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan (overlay Information di URL yang sama, bukan navigasi).

## 2. PETA SITUS

- Satu halaman utama + overlay.
- Halaman utama: homepage (https://frejalindcollective.example)
- Halaman kedua: overlay Information di URL yang sama (bukan navigasi ke halaman lain); dibuka dari tombol menu.
- Tujuan tombol theme toggle: BELUM TERAMATI (tidak ada perubahan tampak saat di-hover; fungsinya tidak terverifikasi dari screenshot).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar abu-abu sangat pucat.
- Logo dan teks: hitam; logo menjadi abu-abu sedang saat scroll.
- Foto portofolio: hitam-putih.
- Panel Information: hitam dengan teks putih.
- Placeholder foto: kotak abu-abu polos.

## 4. TIPOGRAFI

(described, no font names published)

- Logo "Freja Lind Collective": sangat besar, tebal, tegak, huruf saling terkait dan bertumpuk.
- Teks Information: besar, tebal, tegak, rata kiri.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Halaman abu-abu sangat pucat, hampir tanpa teks pada tampilan pertama.
- Ikon menu di kanan atas.
- Lingkaran setengah gelap / setengah terang di kiri bawah (theme toggle).
- Logo besar "Freja Lind Collective" dua baris di tengah halaman, tetap di tempatnya saat foto-foto di-scroll menutupinya.
- Foto-foto portofolio hitam-putih di-scroll menutupi logo.
- Klik menu membuka panel Information hitam full-layar dengan tombol pill "Contact".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://frejalindcollective.example)
1. Tampilan pertama — halaman abu-abu pucat, ikon menu kanan atas, lingkaran setengah gelap / setengah terang kiri bawah, tanpa teks terlihat
2. Logo besar — "Freja Lind Collective" dua baris di tengah
3. Foto-foto portofolio — hitam-putih, banyak tampil sebagai kotak abu-abu polos saat di-scroll
4. Logo di dekat bawah — "Freja Lind Collective" abu-abu pucat di belakang kotak placeholder abu-abu

### Overlay Information (URL sama)
1. Panel hitam dengan teks putih: "Freja Lind Collective is a" / "multidisciplinary artist" / "based in Vancouver."
2. Tombol pill "Contact"

## 7. PER SECTION

### 7.1 Tampilan pertama (load 1 dan load 2)
- i1 (load 1, tampilan pertama): no text visible; pale grey page, menu icon top right, half dark/half light circle bottom left.
- i11–i12 (load 2, tampilan pertama): no text visible; pale grey page, a photograph cut off at the bottom left.
- i13 (load 2, setelah 5 detik): "Freja Lind Collective" in black.

### 7.2 Logo besar
- i2: "Freja Lind Collective" — large black interlocked lettering, two lines, centre of page.
- i3 (after scroll): same logo, now mid-grey; no other text visible.
- i4–i7 (scrolling): only fragments of the large logo lettering, cut off by photographs, were visible; no complete readable text.
- i8 (near bottom): "Freja Lind Collective" in pale grey, behind grey placeholder rectangles; no other text.
- i15 (final reload): "Freja Lind Collective" in black; no other text.

### 7.3 Hover menu dan theme toggle
- i9 (hover 1, menu button): as i8, no change, no text.
- i10 (hover 2, theme toggle): as i8/i9, no change, no text.

### 7.4 Overlay Information
- i14 (second page, Information overlay): black panel with white bold text: "Freja Lind Collective is a" / "multidisciplinary artist" / "based in Vancouver." and a pill button "Contact".

## 8. KOMPONEN & INTERAKSI

- Load: halaman abu-abu pucat kosong, lalu logo "Freja Lind Collective" muncul hitam.
- Scroll: logo berubah hitam menjadi abu-abu; foto-foto bergerak menutupi logo yang tetap di tempatnya.
- Hover tombol menu: tidak ada perubahan tampak.
- Hover theme toggle (lingkaran kiri bawah): tidak ada perubahan tampak.
- Klik menu: panel Information hitam dengan teks putih muncul penuh di screenshot berikutnya.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Logo besar muncul (halaman kosong, lalu logo muncul hitam) | Load — tengah halaman | BELUM | tidak tercatat |
| 2 | Logo hitam menjadi abu-abu; foto menutupi logo | Scroll — homepage | BELUM | tidak tercatat |
| 3 | Tombol menu (tidak ada perubahan tampak) | Hover, menu button — kanan atas | BELUM | tidak tercatat |
| 4 | Theme toggle, kiri bawah (tidak ada perubahan tampak) | Hover, theme toggle — kiri bawah | BELUM | tidak tercatat |
| 5 | Overlay Information muncul penuh | Klik, Open information — overlay | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Load halaman → halaman abu-abu pucat tanpa teks, lalu logo "Freja Lind Collective" muncul hitam.
2. Scroll ke bawah → logo memudar hitam menjadi abu-abu; foto-foto portofolio menutupi logo.
3. Hover tombol menu → tidak ada perubahan tampak.
4. Hover theme toggle → tidak ada perubahan tampak.
5. Klik menu → overlay Information hitam muncul dengan teks "Freja Lind Collective is a" / "multidisciplinary artist" / "based in Vancouver." dan tombol pill "Contact".
6. Alur tombol "Contact" dan theme toggle (klik): BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di halaman yang dikunjungi (tidak ada teks cookie/privacy yang terlihat di screenshot mana pun; tidak ada tombol Accept/Reject yang diklik).
- Tidak ada teks lain selain logo dan teks overlay Information yang terlihat di screenshot mana pun.
- Tidak ada caption foto portofolio yang terlihat.
- Stand-in build (bukan dari situs asli): banyak foto portofolio tampil sebagai kotak abu-abu polos saat di-scroll (i7–i10) — di build, foto-foto itu diganti kotak placeholder abu-abu polos, dan dicatat sebagai perbedaan di laporan-beda.

## 12. YANG BELUM PASTI

- Fungsi klik theme toggle (lingkaran setengah gelap / setengah terang kiri bawah): BELUM TERAMATI.
- Tujuan tombol pill "Contact" di overlay Information: BELUM TERAMATI (tidak diklik).
- Isi foto-foto portofolio yang tampil sebagai kotak abu-abu polos: BELUM TERAMATI (tidak terlihat di screenshot).
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
