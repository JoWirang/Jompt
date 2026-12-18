# Laporan Beda — Haven Supply Plus (gabungan No. 614)

Perbandingan antara situs asli (laporan inspeksi batch 83) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Top bar — pesan berotasi | Bar hitam tipis, teks mesin ketik putih, berotasi antara "Complimentary shipping from €500*" dan "Welcome into my world", dengan "X" close di kanan | Dua pesan berotasi JS nyata dengan interval 5000 (data-interval, milidetik); tombol "X" menyembunyikan bar | Tidak — sesuai §8A baris 1 |
| 2 | Homepage | Marquee merah | Pita merah diagonal, kapital condensed putih sangat besar, bergerak ke kiri; teks "NO BIG LIPS. NO BLABLA. NO IA. NO FAKE BODIES." | Marquee CSS 60 detik linear infinite; teks lengkap hasil penyusunan fragmen (§11) | Tidak — sesuai §8A baris 2 (hero 60 detik) |
| 3 | Homepage | Pita kuning FREE WOMEN | Pita kuning dengan kapital condensed merah "FREE WOMEN" berulang | Pita kuning, marquee 60 detik reverse (hero bawah) | Tidak — sesuai §8A baris 2 (hero bawah 60 detik) |
| 4 | Homepage | Hero | Foto warna full-bleed, close-up celana pendek denim potong dengan dinding kayu, tanpa headline | Placeholder gambar berlabel isi fotonya; H1 tersembunyi "Haven Supply Plus" | Tidak — foto asli tidak dipakai (§11); tidak ada H1 visual di situs asli |
| 5 | Homepage | COLLECTIONS | Kapital condensed hitam sangat besar "COLLECTIONS" di atas kuning; daftar 01–08 dikutip ("01 FRENCH RIVIERA" s.d. "08 MONOCHROME"), tiap baris dengan foto hitam-putih kecil miring | Dibangun apa adanya; baris 01–08 dengan thumbnail placeholder miring | Tidak — baris 09 tidak dibangun (§12) |
| 6 | Homepage | Hover baris koleksi | Baris di bawah pointer berubah merah dengan badge nomor hitam dan crop mark sudut biru (terlihat pada "03 SPORTING LIFE" dan "08 MONOCHROME") | Hover state: baris merah, badge nomor hitam, crop mark biru; tanpa durasi | Tidak — §8A baris 3 BELUM, hover state |
| 7 | Homepage | BACKSTAGE | "BACKSTAGE" besar, lingkaran merah "ALL COLLECTIONS" double underline, foto hitam-putih full-bleed, tombol lingkaran hitam besar "DISCOVER THE BACKSTAGE" | Dibangun apa adanya; tombol membesar scroll-linked tanpa durasi, warna merah→hitam 0,3 detik cubic-bezier(.165,.84,.44,1) | Tidak — sesuai §8A baris 7 (SEBAGIAN) |
| 8 | Homepage | FREE WOMEN | "FREE WOMEN" putih besar di atas hitam; kutipan kiri "'My next husband will be / rich and young.'" dan kanan "'Yes, I'm married, / but it's not serious.'" | Dibangun verbatim | Tidak |
| 9 | Homepage | BOOK | "BO" dan "OK" terbelah di tepi; foto buku "Haven Supply Plus" spine "FREE WOMEN"; potret wanita berkacamata hitam; lingkaran merah "ORDER NOW" dan "'I need money for my fees'"; pita marquee merah "ORDER NOW ORDER NOW ORDER NOW…" | Dibangun apa adanya; dua pita ORDER NOW (40 detik dan 50 detik reverse) | Tidak — sesuai §8A baris 2 (preorder 40 detik, preorder bawah 50 detik) |
| 10 | Homepage | Foto pantai | Foto warna full-bleed tiga orang berjemur, di bawah pita kuning "FREE WOMEN" | Placeholder gambar berlabel + pita kuning "FREE WOMEN" statis | Tidak — foto asli tidak dipakai |
| 11 | Homepage | ABOUT ME | Daftar condensed hitam sangat besar: "NO IA.", "NO MAKE UP…", "NO RETOUCHING.", "NO BLABLA."; pita marquee diagonal merah "ABOUT ME" | Dibangun apa adanya; marquee ABOUT ME 40 detik | Tidak — sesuai §8A baris 2 (about 40 detik); frasa lain tidak dikutip (§12) |
| 12 | Homepage | GIFTS | "GIFTS" besar; grid enam produk, stiker merah "COMMING SOON"; "INDIANA MATCHBOX / $28", "CAP RED / $56", "RED STRAY MATCHBOX / $28", "FREE MEN CANDLE / $68", "PLAYING CARDS / $34", "CAP YELLOW / $56"; teks cap/matchbox verbatim | Dibangun verbatim, "COMMING SOON" dieja apa adanya; foto produk sebagai placeholder berlabel | Tidak |
| 13 | Homepage | Header / nav | Header putih; "HS" merah; nav "NEW ARRIVAL", "PHOTOGRAPHIES", "COLLECTIONS", "BACKSTAGE", "BOOK", "POSTERS", "GIFTS", "ABOUT"; "Log in" dan "Cart" dengan bibir merah dan tas kuning | Dibangun apa adanya; "COLLECTIONS" membuka view kedua; "BACKSTAGE", "BOOK", "GIFTS", "ABOUT" anchor ke section; warna nav berubah saat scroll (simulasi colour-blend, tanpa durasi) | Tidak — §8A baris 6 BELUM (colour-blend); "NEW ARRIVAL", "PHOTOGRAPHIES", "POSTERS" tanpa target teramati, dibangun sebagai teks |
| 14 | Homepage | Hover COLLECTIONS / BOOK nav | Hover "COLLECTIONS" dan "BOOK": tidak ada perubahan terlihat | Hover state underline; tanpa perubahan warna | Tidak — §8A baris 4 dan 5 BELUM |
| 15 | Homepage | Custom cursor | Titik merah kecil dengan corner bracket mengikuti pointer | Titik merah mengikuti pointer (JS); background-color 0,2 detik cubic-bezier(.165,.84,.44,1) | Tidak — sesuai §8A baris 8 |
| 16 | Homepage | Footer | Kolom SITEMAP / CUSTOMER CARE / CONTACT US; tiga lingkaran hitam "INSTAGRAM", "JOIN MY HEROINE'S FAMILY", "BOOK A SHOOTING"; "hello@havensupplyplus.example"; "Haven Supply Plus" raksasa dengan lingkaran "HS" merah; "Terms & conditions", "Cookie settings", "Copyright 2026", "Made by Studio Example" | Dibangun verbatim | Tidak |
| 17 | Collections | Halaman kedua | H1 "COLLECTIONS" besar di tengah di atas putih; nav "COLLECTIONS" aktif hitam-putih; grid dua kolom: "01 WILD HER", "02 FRENCH RIVIERA", "03 FRENCH ALPS", "04 Poolside & seaside" | Dibangun sebagai view kedua (klik "COLLECTIONS"); foto sebagai placeholder berlabel | Tidak — kartu di bawah fold tidak dibangun (§12) |
| 18 | Semua | Elemen "Welcome into my world" + tombol Close | Ada di halaman tapi tidak terlihat di screenshot desktop mana pun | Tidak dibangun sebagai elemen terpisah | Tidak — hanya §12; pesan top bar "Welcome into my world" yang berotasi tetap dibangun (baris 1) |
| 19 | Semua | Cookie banner | Tidak ada cookie banner | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Teks marquee "NO BIG LIPS. NO BLABLA. NO IA. NO FAKE BODIES." (§11): disusun dari fragmen yang saling tumpang tindih di dua tampilan; setiap kata terlihat, hanya sambungannya dari overlap — build memakai teks lengkap hasil penyusunan ini.
- Top bar (§8A baris 1, Terverifikasi, 5000 (data-interval, milidetik)): interval dari atribut data-interval — build memakai JS setInterval 5000 milidetik.
- Marquee (§8A baris 2, Terverifikasi): kecepatan per instance dari inline style — hero 60 detik, hero bawah 60 detik, preorder 40 detik, preorder bawah 50 detik, about 40 detik; default CSS 30 detik. Build memakai durasi itu per pita.
- Tombol DISCOVER THE BACKSTAGE (§8A baris 7, Terverifikasi SEBAGIAN): warna merah→hitam memakai 0,3 detik cubic-bezier(.165,.84,.44,1); membesar tetap "tidak tercatat" — build memakai scale scroll-linked tanpa durasi.
- Custom cursor (§8A baris 8, Terverifikasi): background-color 0,2 detik cubic-bezier(.165,.84,.44,1).
- Hover baris koleksi, hover nav, dan colour-blend header (§8A baris 3, 4, 5, 6, BELUM, "tidak tercatat"): dibangun sebagai hover state / simulasi warna saat scroll, tanpa durasi.
- Baris koleksi ke-09: nama tidak dikutip (di bawah viewport) — tidak dibangun.
- Teks kuning section BOOK yang terpotong di bawah viewport — tidak dilengkapi.
- Kartu koleksi di bawah fold pada halaman /collections — tidak dibangun.
- Frasa manifesto ABOUT ME selain empat yang dikutip — tidak dibangun.
- Foto asli (termasuk subjek nude) — tidak dipakai; build memakai placeholder gambar berlabel.
- Elemen "Welcome into my world" dengan tombol "Close" — tidak terlihat di screenshot mana pun — tidak dibangun sebagai elemen terpisah.
- Tidak ada cookie banner, pop-up newsletter, atau widget chat yang teramati — tidak dibangun.
