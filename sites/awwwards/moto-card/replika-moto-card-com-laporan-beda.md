# Laporan Beda — Harbor Craft (harborcraft.example)

- **Nomor gabungan:** 211 (DPS #11, Awwwards)
- **URL:** https://harborcraft.example
- **Sumber:** laporan inspeksi batch 03 DPS (observasi live browser Env 1, 27 Nov 2026).

## Perbedaan yang disengaja

1. **Kartu 3D** — situs asli menampilkan kartu fisik dengan rendering 3D (berputar, membesar/mengecil, bertukar sisi saat scroll). Build menampilkan kartu sebagai bentuk persegi panjang (tanpa gambar) dengan rotasi dan skala yang digerakkan scroll — gerakan dan teks pada kartu sama, tetapi tidak ada foto/rendering kartu asli.
2. **Glob Bumi malam (halaman Partnership)** — situs asli menampilkan glob dengan lampu kota. Build menampilkan lingkaran gelap dengan titik-titik cahaya dan tiga label kota yang terverifikasi di layar.
3. **Tabel banding** — isi sel per plan (tanda centang/silang atau nilai per baris) tidak tercatat dalam laporan; laporan hanya mencantumkan label baris dan harga kedua plan. Build menampilkan label baris dengan sel bertuliskan "tidak tercatat".
4. **FAQ** — gerakan pembukaan jawaban tidak terukur di laporan; build membuka jawaban secara langsung tanpa animasi yang diklaim.
5. **Pasangan soal–jawaban FAQ** — mengikuti urutan jawaban seperti tercantum dalam laporan.

## Yang tidak dibuat

- Label "Hotel Bel-Air, Los Angeles" dan "Atlantis The Royal, Dubai" (halaman Partnership) hanya ada di teks halaman, tidak terverifikasi di layar — dicatat di §12 spesifikasi, tidak masuk build.
- Tidak ada foto, video, atau aset eksternal — semua visual dibuat dengan CSS/JS.
- Tidak ada form aplikasi yang berfungsi; tombol "Apply for Access" / "APPLY NOW" bersifat presentasional.

## Animasi

- Terverifikasi dan diimplementasikan: kemunculan kartu 3D + teks hero naik saat load; rotasi/skala kartu 3D dan pergantian teks hero mengikuti scroll; marquee bergerak mendatar berulang; fade/slide bagian kad dan faedah saat masuk viewport.
- Belum teramati (tidak diimplementasikan sebagai animasi): lompatan anchor "Benefits"/"Membership"; gerakan pembukaan jawaban FAQ.
- Semua durasi "tidak tercatat" — sesuai laporan.

## Kontradiksi internal

Dipertahankan apa adanya di spek, prompt, dan build: "Harbor Craft / Harbor Craft" vs "Harbor Craft Finance Inc." vs "Harbor Craft is not a bank. It is a private membership card."; "Available 24/7 Worldwide" vs approval "reviewed personally" dan "3–5 business days"; harga "PREMIUM — $ 1,499 /yr" / "Standard — $ 499 /yr" di bagian banding vs keanggotaan "by application" tanpa harga di hero.
