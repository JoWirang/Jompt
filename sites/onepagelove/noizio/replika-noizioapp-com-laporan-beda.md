# Laporan Beda — PulsePlay House (gabungan No. 522)

Perbandingan antara situs asli (laporan inspeksi batch 65) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll reveal | Section fade/slide masuk saat masuk pandangan | Reveal via IntersectionObserver, 0.75s cubic-bezier(.16,1,.3,1), translateY(42px)→0 | Tidak — nilai terukur dari CSS situs |
| 2 | Homepage | Hover tombol Download | Tidak ada perubahan terlihat | Tidak ada perubahan saat hover | Tidak — konsisten dengan observasi |
| 3 | Homepage | Hover baris mixer October Rain | Tidak ada perubahan terlihat | Tidak ada perubahan saat hover | Tidak — konsisten dengan observasi |
| 4 | Homepage | Panel mixer | Panel putih, header "Mon Feb 18 22:03" + "100%", 7 baris suara + slider volume | Panel sama, dibangun statis; slider tanpa suara | Tidak — slider tidak dites di situs asli; tanpa audio |
| 5 | Homepage | Header panel "Mon Feb 18 22:03" / "100%" | Teks mockup statis | Ditampilkan apa adanya, bukan jam/baterai live | Tidak |
| 6 | Homepage | Mockup aplikasi | Mockup aplikasi/gambar | Placeholder berlabel "[GAMBAR]" | Tidak — gambar asli tidak tersedia |
| 7 | Homepage | Logo press | Logo media asli | Nama media sebagai teks | Tidak — logo asli tidak tersedia |
| 8 | Homepage | Ulasan | 3 kutipan, tanpa nama pengulas yang terbaca | 3 kutipan tanpa nama | Tidak — nama tidak teramati |
| 9 | Homepage | Judul blog ketiga | "What Does ‘ASMR’ Stand For?" + ekor terpotong | Hanya "What Does ‘ASMR’ Stand For?" | Tidak — sisa judul terpotong, tidak dilengkapi |
| 10 | Homepage | Harga | Tidak ada harga yang terbaca di screenshot mana pun | Tidak ada harga di build | Tidak |
| 11 | /play | Grid Full mixer | 39 tile suara verbatim | 39 tile verbatim, dibangun statis | Tidak — hitungan 39 dari daftar laporan; brief menyebut 37 (lihat §11 spec) |
| 12 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Suara ambien dan perilaku slider: panel mixer statis, tanpa audio; slider tidak dites di situs asli.
- Gambar/mockup aplikasi dan logo media: diganti placeholder "[GAMBAR]" dan teks nama media; tidak ada aset asli di build.
- Judul blog ketiga: terpotong di screenshot; hanya bagian terbaca yang dibangun, tanpa melengkapi.
- Nama pengulas: tidak terbaca di screenshot; kutipan dibangun tanpa nama.
- Harga: tidak ada yang teramati; tidak ada harga di build.
