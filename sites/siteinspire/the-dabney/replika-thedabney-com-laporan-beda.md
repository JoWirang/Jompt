# Laporan Beda — Stackline 63 (gabungan No. 465)

Perbandingan antara situs asli (laporan observasi batch 53 + inspeksi terminal) dan build replika di `index.html`.

1. Hero: halaman mustard/gold, wordmark serif "Stackline 63" di tengah atas, kolom nav kanan vertikal — build sama; wordmark sebagai teks serif generik; nav kanan fixed di sisi kanan dan tetap terlihat saat scroll.
2. Kartu pengumuman krem: "STACKNOG IS BACK!", foto botol, "PRE-ORDER YOUR BOTTLES HERE", "HOLIDAYS HOURS AND CLOSINGS", "Stackline 63 will be closed the following dates for private events:", "Tuesday, December 1st", "Thursday, December 3rd", "We will be closed Thanksgiving and December 24-26th for the Holidays.", "We will be OPEN the following Sundays and Mondays:" — build sama, verbatim; kalimat terakhir dibangun persis seperti terlihat (berakhir di titik dua, tanpa kelanjutan dan tanpa penanda); foto botol sebagai blok warna polos.
3. Tiga seksi teks: "FROM THE LAND" / "TO OUR KITCHEN" / "AT YOUR TABLE" beserta ketiga paragraf verbatim — build sama, verbatim; judul sebagai heading serif, paragraf sebagai teks biasa.
4. Foto section (§8A.1 BELUM): di situs asli foto hanya tampil sebagai strip tipis dan tidak pernah muncul penuh (gambar pending 0×0) — build memakai strip tipis berwarna sebagai pengganti foto, sesuai yang teramati; tidak ada reveal/expand saat scroll.
5. Today's Menus: "TODAY'S MENUS" / "à La Carte" / "Drinks" / "Wine" — build sama, verbatim; "à La Carte" diberi data-dead dan tidak bernavigasi (halaman kedua adalah PDF, bukan halaman web).
6. Our Team: "OUR TEAM" / "Elias Marrow Owner & Chef" / "Rowan Pike Owner & Director of Operations" / "Theo Quill Bar Director" — build sama, verbatim; potret sebagai strip tipis (di situs asli foto tim juga hanya strip/pending).
7. Location: "LOCATION" / "63 Lantern Row, Harbor City, Eastmere" — build sama, verbatim.
8. Hours/Contact (footer): "HOURS" / "Tues - Thurs, 5:30 - 9:30PM Fri - Sat, 5:30 - 10:00pm" / "Contact" / "555-010-0263" / "hello@stackline63.example" / "Join Our Team" / "Press Inquiries" / "Gift Cards" / "Private Events" / "The Cellar" / "Instagram", lalu "Make a reservation" dan "STAR GUIDE 2025"; tidak ada baris copyright — build sama, verbatim.
9. Kolom nav kanan (§8A.2 BELUM): di situs asli kolom tetap terlihat saat scroll (sticky/fixed) — build memakai position fixed kanan setinggi viewport; tidak ada durasi karena ini bukan animasi.
10. Hover (§5): hover MENUS dan "Make a reservation" tidak menunjukkan perubahan terlihat — build tidak memberi efek hover pada kedua tautan itu.
11. Halaman kedua (menu PDF): PDF à la carte 1 halaman dengan seluruh isi §9 — didokumentasikan di spec §9, TIDAK dibangun sebagai halaman web; tautan "à La Carte" di build tidak bernavigasi.
12. Cookie/consent: tidak ada banner cookie di kedua load — tidak ada di build.
13. Tipografi/warna: situs asli memakai serif elegan besar untuk heading dan huruf kapital kecil berjarak untuk label/nav di latar mustard dengan kartu krem — build memakai generic serif/sans-serif dan warna bernama CSS saja; nol kode hex, nol nama font, tanpa audio.
14. Foto dan emblem: foto-foto section, foto botol, foto tim, dan emblem bunga tidak ada asetnya di build; diganti strip/blok warna polos.

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto section, foto botol, dan potret tim: di situs asli hanya tampil sebagai strip tipis / pending 0×0 — build memakai strip tipis polos, sesuai yang teramati; isi penuh foto tidak teramati.
- Kelanjutan "We will be OPEN the following Sundays and Mondays:" dan akhir daftar PDF setelah "HOLLOW RIDGE FARMS WAGYU TENDERLOIN 12 per ounce": terpotong di observasi — tidak dilengkapi.
- Menu PDF à la carte: dokumen PDF, bukan halaman web — didokumentasikan di §9, TIDAK dibangun; tautan di build tidak bernavigasi.
- Durasi transisi tema 100–250ms (nav, menu mobile, kartu pengumuman, border menu, ganti foto tim) dan reveal scroll: tidak ada yang teramati sebagai gerakan; §8A tetap "tidak tercatat" dan build tidak menganimasikannya.
- Footer fixed yang tersingkap saat scroll (page data): build memakai footer biasa di bawah konten agar seluruh teks footer tetap terbaca; perilaku tersingkap tidak dibangun.
- Emblem bunga di samping "Make a reservation": bentuknya tidak teramati cukup detail — tidak dibangun.
