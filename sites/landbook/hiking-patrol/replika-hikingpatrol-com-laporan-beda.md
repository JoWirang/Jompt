# Laporan Beda — Kopi Senja North (kopisenjanorth.example)

- Nomor gabungan: 311 (DPS-500 #111), Landbook.
- Sumber: laporan inspeksi batch 23 (observasi live 27 Nov 2026).
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Bar pengumuman: "Free shipping on orders over €250 / $250 / £180" (ditampilkan berulang secara statis; tidak ada pergeseran atau pergantian pesan yang teramati).
2. Header: "SHOP STORIES LOOKBOOK COLLABORATIONS ARCHIVE SALE" kiri; "USD/EN LOGIN CART 0" dan simbol pencarian kanan.
3. Hero: grid empat placeholder foto model berlatar abu-abu sedang.
4. Jam live di kaki hero: jam nyata zona waktu Oslo (Europe/Oslo) yang berdetak tiap 1 detik, format "HH:MM:SS Oslo Norway Weekday MM.DD.YYYY" sesuai contoh yang teramati ("16:49:20 Oslo Norway Friday 11.27.2026"). Nilai jam tidak di-hardcode.
5. Bagian: "Top Pics" / "AUTUMN WINTER 2025", "MORE IN STORIES", "SEE MORE", "Autumn Winter 2025", "NEW PRODUCTS".
6. Produk: "WAYPOINT 2200 NOK", "EXPEDITION VEST 1990 NOK", "FIELD JACKET 3490 NOK", "BASEBALL CAP 590 NOK", "THE NORTH FACE X Kopi Senja North", "Fleece Cap 490 NOK".
7. Hover kartu "WAYPOINT": ganti foto (model → tampilan depan datar jaket hitam) dan baris ukuran "XS S M L XL" + "Quick add" muncul — sebagai keadaan hover (CSS), bukan animasi.
8. Footer: empat kolom "JOIN OUR COMMUNITY", "OUR BRAND", "ACCOUNT AREA", "LEGAL AREA" beserta tautannya; "© 2026 • Kopi Senja North •"; "Shipping to — Canada (CA) $"; "Connect: Instagram".
9. Halaman About sebagai tampilan kedua di file yang sama (tautan "ABOUT" di footer): keempat paragraf verbatim; foto About sebagai placeholder berlabel.

## Yang tidak direplika / berbeda

1. Banner cookie TIDAK ada di build (teksnya hanya di §12 spesifikasi).
2. Pop-up newsletter ("JOIN OUR COMMUNITY / 10% OFF YOUR FIRST ORDER") TIDAK ada di build (teksnya hanya di §12 spesifikasi).
3. Semua foto (hero, produk, About) adalah placeholder berlabel, bukan gambar asli.
4. Hover "SHOP" di header tidak membuka menu — sesuai observasi (tidak ada perubahan).
5. Tidak ada fade saat scroll di build — sesuai observasi (tidak ada fade yang terlihat).
6. "Top Pics" / "AUTUMN WINTER 2025" direplika sebagaimana tercatat (judul terpotong di data halaman); bentuk lengkapnya tidak terverifikasi dan tidak dikarang.
7. Durasi animasi: hanya jam live yang terukur (1000 ms per detak); semua durasi lain "tidak tercatat".
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
