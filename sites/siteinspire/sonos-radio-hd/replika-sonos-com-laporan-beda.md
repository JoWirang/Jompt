# Laporan Beda — Northbound 971 HD (gabungan No. 494, DPS #294)

Perbandingan antara situs asli (laporan inspeksi batch 59) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner Black Friday | Banner merah "Black Friday is on. Up to 25% off." + "Shop offers" (load kedua) | Sama, ditampilkan di atas navigasi | Tidak |
| 2 | Homepage | Hero | "Northbound 971 HD", "The ultimate Northbound 971 experience", tombol "Try it free*", 4 fitur; latar kolase ubin stasiun pada load kedua | Sama; ubin stasiun (Chill Beats, The Inner Now, Cozy Cuts, Lazy Day Country, BBQ Bounce) sebagai placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Sub-navigasi sticky | Sub-nav putih "Northbound 971 HD" + "Try it free*" muncul setelah scroll | Ditampilkan statis di bawah hero (tanpa perilaku muncul saat scroll) | Tidak — kemunculan saat scroll BELUM terverifikasi (§8A "tidak tercatat"); transisi .3s terminal-only |
| 4 | Homepage | Tabel perbandingan | 8 baris vs kolom "Northbound 971 HD" "$7.99/month" / "Northbound 971" "Free with Northbound 971" | Baris dan kolom header sama; sel isi dibiarkan kosong | Tidak — isi sel per kolom tidak tercatat di laporan, tidak dikarang |
| 5 | Homepage | Lossless audio | Judul + copy + speaker hitam dengan waveform vertikal putih | Judul + copy sama; speaker diganti placeholder dengan bilah waveform statis | Tidak — gambar asli tidak tersedia |
| 6 | Homepage | Exclusive Stations | Judul + copy + 8 ubin stasiun | Judul + copy sama; 8 ubin sebagai placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 7 | Homepage | Upgrade to Northbound 971 HD | Judul + copy + 2 catatan kaki | Sama persis | Tidak |
| 8 | Homepage | Footer | Footer penuh tidak teramati; terpotong di "Never miss a beat or an offer" | Tidak dibangun | Tidak — tidak teramati |
| 9 | Northbound 971 | Halaman kedua | Putih, "Northbound 971", 3 copy, mock-up ponsel "Stations" (Hit List / Northbound 971 / Now Playing — The Weeknd), bar negara "Choose your country or region." / "Saudi Arabia" / "Continue" | Sama; mock-up ponsel sebagai placeholder berlabel; bar negara ditampilkan apa adanya | Tidak |
| 10 | Semua | Animasi | 0 Terverifikasi / 2 | Build sepenuhnya statis | Tidak — tidak ada gerakan terverifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Gambar hero, speaker, dan ubin stasiun: diganti placeholder berlabel; gambar asli tidak tersedia.
- Isi sel tabel perbandingan per kolom: tidak tercatat di laporan — sel dibiarkan kosong, tidak dikarang.
- Perilaku sticky sub-nav dan kemunculan section saat scroll: tidak terverifikasi sebagai gerakan — sub-nav tampil statis, section langsung terlihat; durasi terminal (.3s sticky, fadeInReveal 2.25s) tidak dipakai.
- Footer penuh halaman Northbound 971 HD: tidak teramati — tidak dibangun.
- Nama stasiun di tepi bagian yang terpotong: tidak dikutip — tidak dilengkapi.
