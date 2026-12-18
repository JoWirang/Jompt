# Laporan Beda — Beacon Labs 70 (gabungan No. 463)

Perbandingan antara situs asli (laporan observasi batch 53 + inspeksi terminal) dan build replika di `index.html`.

1. Hero: empat panel foto berwarna (hijau, kuning, biru, merah-merah muda) dengan logo hitam-putih "Beacon Labs 70" di tengah; tidak ada navigation bar — build sama, panel foto sebagai blok warna polos tanpa aset gambar, logo sebagai teks.
2. Menu № 1–4: "Beacon Labs 70 IM ARABISCHEN BROT" / "5,00" / "ZUTATEN:" / "Minze, Tomaten, Gurken und Sesamsauce"; "Beacon Labs 70 TELLER" / "9,00" / "Salat, Wildgurken, Hummus, Tabouleh und Sesamsauce"; "HUMMUS TAHINE" / "4,50" / "Kichererbsenpüree mit Sesamsauce und arabischem Brot"; "BABA GANOUSH" / "4,50" / "gegrillte und pürierte Aubergine mit Sesamsauce und arabischem Brot" — build sama, verbatim; harga dengan desimal superscript kecil; foto hidangan sebagai blok warna polos; ikon bahan sebagai lingkaran warna polos; mini logo "Beacon Labs 70" di tiap section.
3. Minuman № 5–10: "ALKOHOLFREIE GETRÄNKE" (Afri Cola 0,2l / Bluna Orange 0,2l / Spezi 0,2l / Vio Still 0,25l / Vio Mit Kohlensäure 0,25l) dan "ALKOHOLISCHE GETRÄNKE" (Augustiner Bier 0,33l) dengan harga 2,20 / 2,20 / 2,20 / 2,50 / 2,50 / 1,90 — build sama, verbatim, dua kolom.
4. Footer: blok ungu "ÖFFNUNGSZEITEN" / "Mo–So" / "09:00–21:00" / "KONTAKT" / "Augustenstraße 74" / "80333 München" / "089 54356957" / "✋ MADE BY FRM" — build sama, verbatim; nomor telepon sebagai tautan tel.
5. Peta footer: situs asli blank ungu dengan satu pin dan tanpa map tile — build sama: area ungu kosong dengan satu pin CSS, tanpa peta dan tanpa iframe.
6. Scroll-snap (§8A.1 Terverifikasi, 900ms): halaman asli melompat dari section ke section — build memakai scroll-snap antar section penuh layar dengan animasi scroll 900ms (easeInOutCubic) saat klik item menu.
7. Hover item menu (§8A.2 BELUM): hover № 2 dan № 3 tidak menunjukkan perubahan warna/ukuran — build tidak memberi efek hover apa pun pada item menu; durasi hover link 200ms dari CSS sengaja TIDAK dipakai di §8A maupun di build.
8. Anchor view № 1: klik № 1 membuka view anchor dengan teks yang sama seperti §2 — build memakai section yang sama sebagai anchor view (id anchor), bukan halaman terpisah.
9. Halaman kedua: tidak ada halaman kedua terpisah di situs asli — build tidak membuat halaman kedua; satu-satunya tautan eksternal adalah kredit "MADE BY FRM".
10. Cookie/consent: tidak ada banner cookie di kedua load — tidak ada di build.
11. Tipografi/warna: situs asli memakai huruf tebal condensed uppercase hitam di latar kuning terang dan footer ungu — build memakai generic sans-serif tebal dan warna bernama CSS saja; nol kode hex, nol nama font, tanpa audio.
12. Foto dan logo: foto hidangan, foto hero, dan logo asli tidak ada asetnya di build; diganti blok warna polos dan teks logo.

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto asli (panel hero, foto hidangan, foto minuman): tidak ada aset gambar di build; diganti blok warna polos.
- Peta footer: tile peta tidak termuat di situs asli — area dibangun blank ungu + pin saja, sesuai yang teramati.
- Posisi scroll menengah antar section: scroll-snap membuat posisi menengah sulit ditahan — build memakai snap penuh antar section.
- Durasi hover link 200ms dari CSS: tidak dipakai karena hover BELUM terverifikasi dan ganti warna bukan gerakan.
- H1: tidak ada elemen h1 di homepage asli — build juga tidak memakai h1.
