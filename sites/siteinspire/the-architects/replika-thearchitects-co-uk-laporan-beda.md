# Laporan Beda — The Tessa Mercer Prime (gabungan No. 488)

Perbandingan antara situs asli (laporan inspeksi batch 58) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline | Tidak ada headline di homepage | Tidak ada headline | Tidak — build apa adanya |
| 2 | Homepage | Hero | Foto besar rumah bata dengan halaman rumput hijau dan taman | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Scroll reveal | Teks dan foto bagian terungkap saat masuk tampilan | Reveal via IntersectionObserver, 0.3s ease-in-out (nilai terukur `.custom-group`) | Tidak |
| 4 | Homepage | Hover (Projects, About us) | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 5 | Homepage | Foto-foto bagian | Foto asli | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 6 | About us | Foto (potret Owen Hartley dkk.) | Hanya tampil sebagai placeholder abu-abu pucat, tidak teramati termuat | Placeholder berlabel abu-abu | Tidak — foto asli tidak teramati termuat |
| 7 | About us | Teks | "About us", teks Director Owen Hartley, "People & Places", "Owen Hartley, director and lead architect" | Sama | Tidak |
| 8 | Semua | Nama font heading | Tidak tercatat di terminal (variabel font hanya referensi, nilainya tidak ditemukan) | Keluarga generik saja | Tidak — nama font tidak dikarang |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto-foto lain: diganti placeholder berlabel; tidak ada gambar asli di build.
- Foto halaman About us: hanya teramati sebagai placeholder abu-abu pucat di situs asli; di build diganti placeholder berlabel abu-abu.
- Nama font heading: tidak tercatat di terminal; build memakai keluarga generik saja.
- Pemicu reveal `.custom-group`: tidak tercatat di file terminal yang diperiksa; build memakai pemicu scroll (IntersectionObserver) sesuai observasi browser, dengan durasi terukur 0.3s ease-in-out.
