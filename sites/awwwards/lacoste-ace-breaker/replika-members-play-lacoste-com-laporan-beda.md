# Laporan Beda — ChronoBox (replika vs situs asli)

- **URL asli:** https://chronobox.example (redirect ke https://chronobox.example)
- **Halaman kedua:** Panel Menu (overlay di URL yang sama)
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Loader dipercepat: bar loading terisi dalam sekitar 2 detik di replika (asli: loading screen lalu scene court muncul; waktu tunggu tidak diukur persis). Bola tenis bercahaya dan bar yang sama dipertahankan.
- Court 3D asli disederhanakan: replika memakai court datar dengan perspektif CSS (dinding bata biru sebagai pola garis, bola kuning-hijau yang memantul, paddle yang bergeser) dan kamera melayang pelan. Bentuk 3D, sudut kamera, dan jalur bola persis tidak direplika — jalur bola asli tidak dilacak frame demi frame.
- Logo bangau ChronoBox memakai placeholder berlabel "[logo bangau]" (teks dalam kotak) — bukan gambar logo asli; tidak ada aset gambar eksternal.
- Ikon speaker di panel Menu memakai placeholder berlabel "[ikon suara]".
- Efek zoom saat menutup dialog cookie diimplementasikan sebagai scale kamera 1.6× lalu kembali (perkiraan visual dari deskripsi "zoom cepat ke dinding bata lalu tarik kembali").
- Tombol "Agree and close" di dialog cookie juga menutup dialog di replika (asli: hanya "Disagree and close" yang diklik saat observasi; "Agree" tidak pernah diklik). Kedua tombol tampil verbatim.
- Tombol "PLAY" (homepage dan panel Menu) tidak menjalankan game di replika — tombol "PLAY" tidak diklik saat observasi, dan apakah bermain butuh sign-in member tidak teramati.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "ChronoBox", "ACE ChronoBox", "PLAY", "Welcome to undefined Consent Management" (kata "undefined" dipertahankan sebagai bug), seluruh body dialog cookie, "our 3 partners", "Learn More →", "Disagree and close", "Agree and close", "HOW TO PLAY", "THE PRIZES", "GAME RULES", "FAQ", "PRIVACY POLICY", "COOKIES SETTINGS", "chronobox.example", "UNITED KINGDOM (EN)".
- URL yang diobservasi adalah /ace-breaker (redirect ke /ace-breaker/gb/en/) — BUKAN /ace-breaker-rg (alamat itu tidak pernah dibuka).
- Panel Menu meluncur masuk dari kanan (selebar sekitar sepertiga layar), sisi kiri meredup, judul "ChronoBox" berubah menjadi abu zaitun redup.
- Kontradiksi dipertahankan: heading "Welcome to undefined Consent Management"; domain "ChronoBox" + menu "THE PRIZES"/"GAME RULES" tetapi landing page tidak menanyakan login dan tidak menampilkan status member.
- §8A: 4 Terverifikasi (bar loading + bola bercahaya, kamera melayang + bola/paddle bergerak, zoom tutup cookie, panel Menu meluncur), 2 BELUM TERAMATI (hover "PLAY", scroll tanpa perubahan).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada tombol "PLAY" (2× tanpa perubahan terlihat).
- Perubahan layout saat scroll (tidak ada perubahan — halaman satu layar tetap).
- Apakah bermain (tombol "PLAY") membutuhkan sign-in member (tombol tidak diklik).
- Isi tiap item menu (tidak dibuka).
- Kata-kata hadiah (tiket Clay Open, polo ChronoBox) — berasal dari HASIL PENCARIAN, bukan teks halaman; hanya dicatat di spesifikasi §12, tidak masuk build.
- Jalur bola persis di scene (tidak dilacak frame demi frame).
- Durasi / easing semua animasi: tidak tercatat.
