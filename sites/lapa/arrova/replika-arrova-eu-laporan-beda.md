# Laporan Beda — Ridgeline 46 (gabungan No. 854)

Perbandingan antara situs asli (laporan inspeksi batch 131) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layout | Satu viewport tetap; halaman TIDAK scroll sama sekali | Dibangun sebagai satu viewport (tinggi viewport penuh, tanpa scroll) | Tidak |
| 2 | Homepage | Wordmark | "_arrova" tebal hitam di kiri atas | Dibangun apa adanya | Tidak |
| 3 | Homepage | Gambar rak | Gambar garis isometris rak tinggi dengan model arsitektur mini, buku, tangga, papan bersandar | Dibangun sebagai placeholder ilustrasi berlabel | Tidak — §11 |
| 4 | Homepage | Model rumah + papan "_a" | Saat hover langsung terisi hitam pekat ("_a" putih), tanpa gerak | Dibangun sebagai elemen hover dengan instant swap (tanpa gerak) | Tidak — §8A r2 BELUM |
| 5 | Homepage | Logo "_arrova" | Hover tanpa perubahan terlihat | Hover tanpa perubahan dibangun | Tidak — §8A r3 BELUM |
| 6 | Homepage | Drag rak | Tidak ada rotasi atau gerakan | Tidak ada perilaku drag yang dibangun | Tidak — §8A r4 BELUM |
| 7 | Homepage | Intro "Ridgeline 46" | Huruf raksasa memenuhi layar saat load, lalu rak tampil (~15 detik) | TIDAK dibangun (loader) | Tidak — §8A r1 BELUM |
| 8 | Homepage | Halaman kedua | TIDAK ADA yang bisa dibuka dari kontrol terlihat (klik tidak navigasi; tombol tanpa nama tertutup canvas) | Tidak ada halaman kedua yang dibangun | Tidak — §9 |
| 9 | Homepage | Teks alamat/kontak | Ada di page data, TIDAK terlihat di screenshot | TIDAK dikutip dan TIDAK dibangun | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Gambar rak (§11): gambar garis isometris rak adalah seluruh situs — dibangun sebagai placeholder ilustrasi berlabel, tanpa menggambar ulang detail isi rak yang tidak terverifikasi; model rumah dan papan "_a" dibangun sebagai elemen hover di dalam placeholder.
- Intro huruf raksasa "Ridgeline 46" (§8A baris 1, BELUM): loader — TIDAK dibangun. Nilai terminal (hideLogo 1,5 detik; fadeOut 0,65 detik delay 3,5 detik; dst.) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Hover isi-hitam (§8A baris 2, BELUM): observasi mencatat instant swap tanpa gerak — build dengan instant swap (tanpa gerak). KETIDAKCOCOKAN: CSS menyatakan transition 0,33 detik pada hover fill — status BELUM parent berlaku; 0,33 detik terminal-only, hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Hover logo (§8A baris 3, BELUM): tidak ada perubahan terlihat — build tanpa perubahan hover; tidak ada aturan hover logo di CSS terminal.
- Drag rak (§8A baris 4, BELUM): tidak ada rotasi atau gerakan — tidak ada perilaku drag yang dibangun; tidak ada durasi drag di CSS terminal.
- Halaman kedua (§9): tidak ada yang bisa dibuka dari kontrol terlihat — tidak ada view kedua yang dibangun, tanpa halaman yang dikarang.
- Teks alamat/kontak (§12): ada di page data tetapi TIDAK terlihat di screenshot — TIDAK dikutip sebagai copy teramati dan TIDAK dibangun.
- Hasil final reload TIDAK TERKONFIRMASI (§11): tab berulang kali gagal mengembalikan tampilan (browser read error) bahkan setelah tunggu 10 detik; homepage sudah tertangkap dua kali sebelumnya.
- Tidak ada modal cookie di situs ini.
