# Laporan Beda — Loom Works Digital (loomworksdigital.example)

- Nomor gabungan: 476 (DPS-500 #276), SiteInspire.
- Sumber: laporan inspeksi batch 56 (observasi live 28 Nov 2026) + inspeksi terminal batch 56.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Bar atas hitam fixed: "Loom Works Digital®" kiri, "MENU" tengah, ikon speaker kanan.
2. Hero: headline "Loom Works Digital, DESIGN & DEVELOPMENT WELLINGTON, NEW ZEALAND" besar tebal oranye-merah di atas placeholder potret hitam-putih — fade-in saat load 650 ms, cubic-bezier(0.76,0,0.24,1).
3. Homepage satu kolom panjang: bagian proyek "Tom Gould", "SOME DESIGN GOALS.", "BEINGS" beserta paragrafnya, "Digital design, Digital development, Identity design", "2025—", "If this project didn't feel so good, would it look so good?", kutipan kolaborasi, "I spent the first 18 years of my life wanting to be an astronaut.", "By Colour", "By Type", "Lloyd Platt", "BEN PEARCE" — tiap bagian dengan placeholder foto berlabel; reveal saat scroll 650 ms, cubic-bezier(0.45,0,0.55,1).
4. Area "Draw Something" dekat kaki halaman: area gambar pucat dengan outline persegi oranye dan tombol pensil ungu, dibangun statis.
5. Overlay menu sebagai view kedua (klik "MENU"): daftar "Work", "About Loom Works Digital", "Draw Something", "Drawing Gallery", "Guestbook", "Instagram", teks studio, alamat "Level 1, 85 Victoria Street, Te Aro, Wellington, 6011, New Zealand", "hello@loomworksdigital.example", "Hello Visitor 41,219.", "1 Online." — dibuka tanpa animasi, sesuai observasi.
6. Halaman About sebagai view ketiga: 6 paragraf verbatim dan heading "Profile", "Clients", "Press", "Recognition" (tanpa isi di bawah heading, sesuai yang teramati).
7. Hover pada gambar proyek menampilkan outline oranye secara instan (tanpa transisi), sesuai observasi.

## Yang tidak direplika / berbeda

1. Semua foto proyek adalah placeholder berlabel, bukan gambar asli; potret hero adalah placeholder hitam-putih berlabel.
2. Tidak ada footer di build — teks footer tidak terbaca di screenshot observasi; isi footer tidak dikarang.
3. Tidak ada animasi buka overlay MENU di build — observasi browser tidak melihat slide/fade saat overlay terbuka, dan CSS situs juga tidak punya transisi buka overlay; §8A No. 4 tetap BELUM TERAMATI, "tidak tercatat".
4. Tidak ada animasi hover outline di build — outline muncul instan; CSS situs tidak punya aturan hover-outline (hanya outline untuk `:focus-visible`); §8A No. 3 tetap BELUM TERAMATI, "tidak tercatat".
5. Preloader 1,6 detik dan shimmer 1,4 detik tidak dibangun — keduanya indikator loading, bukan animasi §8A; nilainya hanya tercatat di section INSPEKSI TERMINAL prompt.md.
6. Penghitung "Hello Visitor 41,219." dan "1 Online." dibangun apa adanya sebagai teks statis tersebut (di situs asli angkanya dinamis/live).
7. Area "Draw Something" dibangun sebagai area gambar statis — fungsi menggambar tidak diuji di observasi dan tidak direplika.
8. Isi di bawah heading "Profile", "Clients", "Press", dan "Recognition" di halaman About tidak dibangun — tidak teramati secara legibel.
9. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
10. Durasi animasi: §8A 2/4 terverifikasi (No. 1 dan 2, masing-masing 650 ms); No. 3 dan 4 "tidak tercatat".
11. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
