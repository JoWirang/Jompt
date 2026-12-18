# Laporan Beda — Lina Bergstrom House (replika vs situs asli)

- **URL asli:** https://linabergstromhouse.example
- **Halaman kedua:** About — https://linabergstromhouse.example
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Loader dipercepat: counter "000%" menghitung naik dalam sekitar 3 detik di replika (asli: homepage muncul setelah tunggu sekitar 12 detik). Counter dan tampilannya sama; hanya kecepatannya dipercepat.
- Loader halaman About dipercepat dengan cara yang sama (counter "020%" → "060%" → 100% dalam waktu singkat).
- Lukisan-lukisan (hero MEDITANTS, 11 band seri, dan sekitar 100 karya grid) tidak memakai foto asli — tidak ada aset gambar eksternal. Replika memakai panel placeholder warna (deskripsi warna kata-kata dari laporan: biru, hijau, oranye, merah muda, ungu, kuning) dengan judul karya sebagai teks. Bentuk lukisan yang sebenarnya tidak dapat direplika tanpa aset gambar.
- Deskripsi visual tiap lukisan band seri selain hero MEDITANTS tidak tercatat di laporan, jadi panel placeholder tiap band memakai variasi warna yang sama tanpa deskripsi lukisan yang dikarang.
- Efek slide/reveal band dan parallax hero diimplementasikan dengan IntersectionObserver + translasi scroll (perkiraan visual dari deskripsi laporan, bukan nilai kode asli).
- Tanda gaya tulisan tangan di tengah loader diganti huruf serif miring "J." (tanda asli tidak dideskripsikan bentuk pastinya).
- Header menjadi hitam saat halaman About tampil (asli: navigasi putih di atas lukisan, hitam di halaman About putih) — perilaku ini mengikuti logika laporan.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "Lina Bergstrom House", "BY SERIES", "BYCOLORS", "ARTWORK", "DRAWINGS", "EMBROIDERIES", "ABOUT", "CONTACT", "PANIER (0)", "2024 / MEDITANTS / 21 / PIECES", 11 band seri dengan tahun + jumlah karya, 100 judul karya grid (bentuk lower + caps, "fleurs / FLEURS" 5×), "No items found." setelah tiap tautan seri di daftar bawah, "© Lina Bergstrom House 2025", "LOGO NOIR", "INSTAGRAM", "LEGALS".
- Halaman About lengkap: 5 paragraf body, "ARTIST CV", "EXHIBITIONS" + tahun 2026–2013, 17 entri pameran terpilih, "CV / education" (2012, 2016), "EXHIBITIONS / SELECTED GROUP SHOWS", footer "©2026" + "CONTACT" + "INSTAGRAM" + "© Lina Bergstrom House 2025".
- Kontradiksi dipertahankan: "No items found." di daftar bawah vs jumlah karya di atas; "VERLAC — FRANCE" / "NEW CALDER — FRANCE"; typo "Protraits", "La révelation", "Le garcon triste", "CHAPELLE DES SOEURS BANCHES", "BYCOLORS"; "© Lina Bergstrom House 2025" vs "©2026".
- §8A: 3 Terverifikasi (counter loader homepage, slide/reveal band + parallax, counter loader About), 2 BELUM TERAMATI (hover "WORLD TOUR", konten "BYCOLORS").

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada band seri "WORLD TOUR" (2× tanpa perubahan terlihat).
- Konten filter "BYCOLORS" (tidak dibuka).
- Tujuan tautan header "ARTWORK", "DRAWINGS", "EMBROIDERIES", "CONTACT" dan tautan footer "INSTAGRAM", "LEGALS".
- Deskripsi visual tiap lukisan band seri selain hero MEDITANTS.
- Durasi / easing semua animasi: tidak tercatat.
