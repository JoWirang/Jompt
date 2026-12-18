# Laporan Beda — Ridgeline Two (replika vs situs asli)

- **URL asli:** https://ridgelinetwo.example
- **Halaman kedua:** Nuestra historia — https://ridgelinetwo.example
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Splash intro dipercepat: panel merah menyusut dan hilang dalam sekitar 2,5 detik di replika (asli: hilang dalam sekitar 6–8 detik pada load homepage). Tampilan dan efeknya sama; hanya kecepatannya dipercepat.
- Foto-foto asli (hero paprika isi, tiga foto "PRUEBA EL SABOR", paprika di wajan, foto hero /about/ tangan memegang paprika) tidak memakai foto asli — tidak ada aset gambar eksternal. Replika memakai panel placeholder berlabel dengan deskripsi kata-kata dari laporan. Bentuk dan isi foto yang sebenarnya tidak dapat direplika tanpa aset gambar.
- Efek scale/parallax headline hero dan fade/slide masuk section diimplementasikan dengan scroll listener + IntersectionObserver (perkiraan visual dari deskripsi laporan, bukan nilai kode asli).
- Pergantian tab format FRASCO → LATA diimplementasikan sebagai pergantian view instan (kemasan + daftar isian + underline pindah) — sesuai laporan yang menyebut pergantian itu "terlihat instan antar screenshot, bukan animasi gerak terukur".
- Tombol cookie kecil hijau/putih kanan bawah ditampilkan sebagai tombol statis berlabel "Cookie" dan tidak melakukan apa-apa (asli: tidak diklik saat observasi).
- Tautan yang tujuannya tidak teramati ("PRODUCTOS" di nav mengarah ke section produk di homepage sebagai pemetaan build; "CONTACTICO", "LA IMPORTANCIA DEL SABOR", "SABER MÁS", "VEN A PROBAR", "PUNTOS DE VENTA", "INSTAGRAM", "DERECHOS ARSOL", "AVISO LEGAL", "COOKIES", "POLÍTICA DE COOKIES") tidak melakukan apa-apa di replika.
- Tombol pita "VEN A PROBAR" / "PUNTOS DE VENTA" hanya ditampilkan sekali (di section paragraf "VEN A PROBAR…"); laporan mencatat tombol ini berulang di halaman, tetapi lokasi pengulangan kedua tidak tercatat — tidak dikarang lokasinya.
- Stall splash /about/ pada navigasi pertama (>11 detik, hero gagal decode, pulih setelah satu reload) TIDAK direplika — itu ketidakstabilan sesaat, bukan perilaku situs yang normal.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "INICIO", "PRODUCTOS", "NUESTRA HISTORIA", "CONTACTICO" [sic], "DESDE 1987 / Ridgeline Two / NUEVA TRADICIÓN", "DESDE NAVARRA A TODA ESPAÑA", "DESCUBRE NUESTRA HISTORIA", "LA IMPORTANCIA DEL SABOR", "PRUEBA EL SABOR", paragraf "VEN A PROBAR NUESTROS PIMIENTOS DEL PIQUILLO RELLENOS…", "VEN A PROBAR" / "PUNTOS DE VENTA", "EL SABOR ES LO IMPORTANTE", "SABER MÁS", "NUESTROS PRODUCTOS", "CONOCE NUESTRA GAMA DE PRODUCTOS", tab "FRASCO" / "LATA" / "BOLSA" / "PANDERETA", "PIMIENTOS DEL PIQUILLO", label kemasan "Ridgeline Two / TERNERA Y CERDO / 2 UNIDADES DE PIMIENTOS DEL PIQUILLO RELLENOS / DESDE 1987 / NUEVA TRADICIÓN", isian FRASCO "SALMON", "ATUN", "QUINOA", "CARNE" dan isian LATA "MERLUZA", "BACALAO", "CARNE", "14 VARIEDADES Y FORMATOS", "CONSERVAS ARTESANAS", "UNA GAMA DE PRODUCTOS DELICIOSOS Y LISTOS PARA CONSUMIR", "NUESTRO SABOR, RECONOCIDO.", "PREMIO A LA MEJOR IDEA 2022" / "FIESTA DEL PIMIENTO DEL PIQUILLO DE LODOSA", "PREMIO GOURMET" / "SABOR A VICTORIA", "LOS ÚNICOS CON 3 ESTRELLAS EN SABOR SUPERIOR TASTE AWARD 2022, 2023 Y 2024", "+25 PAÍSES", "+35 AÑOS DE EXPERIENCIA" / "MÁS DE 30 AÑOS", footer "SÍGUENOS EN NUESTRAS REDES SOCIALES", "@ridgelinetwo", "INSTAGRAM", "DERECHOS ARSOL", "AVISO LEGAL", "COOKIES" / "POLÍTICA DE COOKIES", "AVDA DE LA ESTACIÓN N° 34 • 31340 MARCILLA", "FINCA DE LAS HERAS S/N • TUDELA", "VIRU EUROPA", teks dana EU lengkap, "COFINANCIADO POR EL FONDO EUROPEO DE DESARROLLO REGIONAL" / "FEDER".
- Halaman /about/ lengkap: "INNOVACIÓN EN EL CORAZÓN DE LA TRADICIÓN", "1987" / "2024", dua paragraf cerita, "LA TRADICIÓN COMO BANDERA" / "LA INNOVACIÓN COMO CAMINO", penghargaan yang sama, "MÁS DE 30 AÑOS" / "DESDE 1987", footer sama.
- Kontradiksi dipertahankan: "CONTACTICO" [sic] vs "CONTACTO"; "+35 AÑOS DE EXPERIENCIA" vs "MÁS DE 30 AÑOS"; "NUEVA TRADICIÓN" sebagai slogan; "DERECHOS ARSOL" dan "VIRU EUROPA" apa adanya seperti hasil ekstraksi.
- §8A: 4 Terverifikasi (splash intro, scale/parallax hero saat scroll, fade/slide masuk section, pergantian view tab format), 2 BELUM TERAMATI (hover tab format, hover tombol pita).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isian tab "BOLSA" dan "PANDERETA" (tidak diklik; tab ditampilkan tetapi tidak mengubah apa-apa di replika).
- Efek hover pada tab format "LATA"/"FRASCO" (2× tanpa perubahan terlihat).
- Efek hover pada tombol pita "VEN A PROBAR" / "PUNTOS DE VENTA" (tidak ada efek jelas tercatat).
- Tujuan tautan nav "PRODUCTOS" (dipetakan ke section produk sebagai pemetaan build, bukan hasil observasi), tombol "LA IMPORTANCIA DEL SABOR", "SABER MÁS", "VEN A PROBAR", "PUNTOS DE VENTA", dan tautan footer "INSTAGRAM", "AVISO LEGAL", "COOKIES" / "POLÍTICA DE COOKIES", "CONTACTICO".
- Wording lengkap "DERECHOS ARSOL" dan "VIRU EUROPA" di footer (sebagian tidak teramati).
- Paragraf panjang halaman /about/ selain dua paragraf yang dikutip.
- Durasi / easing animasi: hanya §8A No. 1 (splash 1250 ms + 1350 ms expo.inOut) dan No. 2 (foto hero 3000 ms expo.out) yang terukur dari terminal (GSAP); sisanya tidak tercatat.
