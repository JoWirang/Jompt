# Laporan Beda — Freja Lind Collective (replika vs situs asli)

- **URL:** https://frejalindcollective.example
- **JENIS SITUS:** Portofolio seniman multidisiplin (artist portfolio)
- **Tanggal observasi:** 29 Nov 2026 ~22:18 Makkah
- **Sumber:** laporan inspeksi DPS batch-183-dps-siteinspire (laporan-inspeksi-batch-183-dps.md) + file spesifikasi
- **Build yang dibandingkan:** index.html (satu file; homepage + overlay Information sebagai view terpisah dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Foto portofolio | Foto hitam-putih asli | Kotak placeholder abu-abu polos — di situs asli pun banyak foto tampil sebagai kotak abu-abu polos saat di-scroll (i7–i10), tapi foto aslinya tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu sangat pucat, hitam, abu-abu sedang — bukan kode hex); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Logo, overlay | Durasi/easing persis (nilai terminal ada untuk overlay, tapi §8A semua BELUM) | Durasi transisi di build adalah nilai placeholder — §8A semua BELUM, durasi "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Logo | Huruf logo saling terkait dan bertumpuk (interlocked) | Logo dirender sebagai huruf besar tebal dengan spasi rapat — bentuk interlock persis tidak direproduksi | Gambar ulang bentuk huruf interlock persis | Low |
| 5 | Semua | Semua | Homepage + overlay Information di URL yang sama | Satu file index.html; overlay Information sebagai view terpisah yang dibuka lewat tombol menu (keterbatasan kemasan satu file) | Pisahkan ke struktur asli bila kemasan mengizinkan | Low |
| 6 | Homepage | Theme toggle | Lingkaran setengah gelap / setengah terang kiri bawah (fungsi klik tidak teramati) | Lingkaran ditampilkan; klik mengganti tema terang/gelap sebagai perilaku build (fungsi aslinya BELUM TERAMATI) | Verifikasi fungsi klik theme toggle di situs asli | Low |
| 7 | Overlay Information | Tombol Contact | Tombol pill "Contact" (tujuan tidak teramati) | Tombol "Contact" ditampilkan; tidak mengarah ke mana pun (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tombol "Contact" di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Tampilan pertama abu-abu pucat tanpa teks, ikon menu kanan atas, lingkaran setengah gelap / setengah terang kiri bawah.
- Logo "Freja Lind Collective" besar dua baris di tengah; memudar hitam menjadi abu-abu saat scroll; foto menutupi logo yang tetap di tempatnya.
- Hover tombol menu dan theme toggle: tidak ada perubahan tampak.
- Overlay Information hitam dengan teks putih "Freja Lind Collective is a" / "multidisciplinary artist" / "based in Vancouver." dan tombol pill "Contact" persis.
- Tidak ada banner cookie yang dibangun (tidak ada teks cookie/privacy yang terlihat di screenshot mana pun).
- Animasi §8A: 0/5 Terverifikasi — semua BELUM, durasi "tidak tercatat" di spec dan prompt; nilai terminal (mis. overlay clip-path .56s) hanya ada di section INSPEKSI TERMINAL prompt, bukan di §8A.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Fungsi klik theme toggle.
- Tujuan tombol pill "Contact".
- Isi foto-foto portofolio yang tampil sebagai kotak abu-abu polos.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
