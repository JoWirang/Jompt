# Laporan Beda — Lumen Craft 799 (lumencraft799.example)

- Nomor gabungan: 482 (DPS-500 #282), SiteInspire.
- Sumber: laporan inspeksi batch 57 (observasi live 28 Nov 2026) + inspeksi terminal batch 57.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Hero peach-oranye: headline serif cokelat gelap "Cocina vegetariana sin dogmas ni complejos.", kartu ungu "Zumos 100% naturales #sinfiltros" di atas placeholder foto hitam-putih, teks kiri bawah "En Lumen Craft 799 manifestamos que la cocina vegetariana es atractiva, sorprendente, sana y placentera para todos.", dan "28 de noviembre. 0°C" kanan atas.
2. Logo lingkaran "Lumen Craft 799" bergaris di tepi kiri (fixed) yang berotasi/bergeser mengikuti scroll (scroll-driven, tanpa durasi waktu).
3. Section-section colour-block sesuai urutan teramati: kutipan anggur "Me gustaría ser todo de vino y beberme yo mismo." / "Federico García Lorca" (latar hitam); "Sano, sabroso y sexy." + paragraf produk ekologis (kuning mustard); "Lanzando sus raíces al cielo, Lumen Craft 799 es un lugar de encuentro donde compartir el gusto por los valores de la vida sana, un espacio para ser y estar." / "Una dulce revolución." dengan oval di kata "dulce" (lilac pucat); "Toda la cocina de Lumen Craft 799 también está disponible para llevar."; "Nuestro restaurante pretende ser ese estímulo para los sentidos, provocando sensaciones que nos nutran e inspiren."; Localización + Horario + transportasi ("Línea 1 / Líneas 35, 42, 22 y 41 / Pza. San Francisco").
4. Section masuk (slide-in) saat scroll via IntersectionObserver.
5. Bar bawah putih fixed: "Nuestra carta / Menú degustación / Localización" kiri, "Reservas y pedidos" kanan, teks biru gelap; "Nuestra carta" membuka tampilan Carta, "Localización" menggulir ke bagian Localización.
6. Halaman Carta sebagai tampilan kedua di file yang sama: latar krem pucat, heading oranye "Picar y entrantes", baris ikon "DEGUSTA / ENTRANTES / SOPAS / ENSALADAS / PRINCIPALES / POSTRES / ZUMOS / BEBIDAS / VINOS / CAFÉS Y TÉS / MENÚ" ("ENTRANTES" digarisbawahi oranye), hanya tiga hidangan teramati ("HUMMUS DE CALABAZA" 13,80€; "CROQUETA DE MORCILLA." 3,00€/u.; "BOLAS DE DRAGÓN." tanpa harga teramati), bar bawah "Comparte en Facebook, Twitter o Email" + tombol oranye "Menú".
7. Tautan footer "Política de cookies / Política de privacidad / Aviso legal" sebagai tautan biasa (bukan banner).
8. Seluruh halaman fade-in lambat saat load (homepage dan tampilan Carta).

## Yang tidak direplika / berbeda

1. Durasi fade-in load di build adalah stand-in 2s dan durasi slide-in section adalah stand-in 0.8s; nilai asli keduanya tidak tercatat di observasi maupun terminal — diungkap di §11 spesifikasi dan di sini, §8A tetap "tidak tercatat" untuk ketiganya.
2. Nilai Slick dari terminal (speed 1000ms, autoplaySpeed 3000ms, fade: true) tidak dipakai di build maupun §8A — tidak ada carousel yang teramati di observasi browser yang cocok dengan nilai tersebut.
3. "28 de noviembre. 0°C" ditampilkan apa adanya sebagai teks beku dari saat observasi; di situs asli itu tanggal/suhu live.
4. Semua foto adalah placeholder berlabel, bukan gambar asli; oval gambar tangan di kata "dulce" didekati dengan garis oval (border).
5. Hidangan Carta selain tiga yang teramati tidak dibangun — tidak teramati, tidak dilengkapi.
6. "Menú degustación", "Reservas y pedidos", tombol "Menú" di Carta, dan ketiga tautan footer adalah tautan mati di build — isi/tujuan halamannya tidak teramati.
7. Jeda tampil sekitar sepuluh detik di halaman Carta tidak direplika sebagai blank screen — yang direplika hanya fade-in lambatnya.
8. Tidak ada modal cookie-consent di build — tidak ada yang terlihat di observasi (hanya tautan footer).
9. Durasi animasi: semua "tidak tercatat" di §8A (3/4 terverifikasi).
10. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
