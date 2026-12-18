# Laporan Beda — Tessa Mercer One

- **URL:** https://tessamercerone.example
- **JENIS SITUS:** Portofolio studio brand — studio branding (banyak halaman: homepage + About)
- **Tanggal observasi:** Jumat 28 Nov 2026 ~00:28–00:35 +03 (live browser, load 2×, scroll penuh, desktop 1919×998, Environment 1)
- **Hasil:** Build meniru homepage + halaman About sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Jam live menampilkan waktu berjalan saat ini** — jam teramati "4:34:10pm EST" → "4:34:56pm EST" antar screenshot (§8A baris 1 TERVERIFIKASI, durasi tidak tercatat). Di build jam berjalan dengan JS nyata (detik berjalan, zona EST, format "4:34:10pm EST" + "Friday, 27, 2026"), bukan angka 4:34:10 yang dibekukan.
2. **Hanya kartu Duneflare yang dirender** — kartu-kartu work sebelumnya tidak tertangkap dengan teks yang terbaca di screenshot dan tidak dikutip judulnya; tidak ditambah kartu work lain. Jeda putih yang sangat besar antar kartu dipertahankan (viewport putih kosong antar kartu saat scroll).
3. **Tidak ada video di build** — 13 tag `<video>` ada di HTML mentah, tetapi laporan browser tidak melihat video bermain di homepage; durasi video tidak tercatat. Dicatat di §12 spesifikasi saja.
4. **Gambar poster Duneflare dan gambar About berupa placeholder berlabel** — poster kartu Duneflare (gelap, dengan figur) diganti "[GAMBAR] poster Duneflare"; gambar office/potret di halaman About diganti "[GAMBAR]". Tidak ada gambar yang dikarang.
5. **Bar hitam di bawah hero dirender kosong** — area bar hitam tidak menampilkan gambar/teks di screenshot.
6. **Heading About lanjutan dirender tanpa body** — "Brand Enablement", "BRAND BUILDING BLOCKS" ("Strategy", "Brand Identity", "Product-Brand Integration", "Brand Enablement"), "Studio", "HOW WE WORK", "GET IN TOUCH" terlihat di daftar halaman tetapi body-nya tidak terlihat di screenshot; tidak dikarang isinya.
7. **Tidak ada animasi lain di build** — §8A 1 Terverifikasi / 3 BELUM. Transisi inline 200ms dari inspeksi terminal tidak dipakai untuk baris §8A mana pun (bukan milik gerakan yang terverifikasi). Pill active state dan scroll appearance kartu BELUM — dirender statis.
8. **Pil selain "About" tidak ada halamannya di build** — "New: Ledgerly", "Pathbox", "Cashlane", "Longread", "Duneflare" tidak dibuka saat observasi; pil-pil itu data-dead. Hanya "About" yang dibuka sebagai view kedua.
9. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, red, grey) dan font generik sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
10. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
11. **Tidak ada popup/banner cookie, tidak ada harga, tidak ada login** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header + jam | Pil "About" (hitam), "New: Ledgerly", "Pathbox", "Cashlane", "Longread", "Duneflare"; ikon rumah dalam pil hitam; jam live "4:34:10pm EST" + "Friday, 27, 2026" | Sama; jam berjalan dengan JS nyata (waktu saat ini, zona EST, format sama) | Tidak ada | Low |
| 2 | Homepage | Hero | Bar hitam kosong, wordmark raksasa "Tessa Mercer One", "BRANDS MADE TO SHARE" | Sama | Tidak ada | Low |
| 3 | Homepage | Kartu work | Kartu-kartu besar dipisah jeda putih sangat besar; hanya kartu Duneflare terbaca ("DITCH THE RULES. UNLEASH CHAOS.", "READ MORE →") | Hanya kartu Duneflare; jeda putih dipertahankan; poster berupa placeholder berlabel | Tidak ada — kartu lain tidak tercatat | Low |
| 4 | Homepage | Footer | "MADE TO SHARE" raksasa, "Instagram ↗", "Linkedin ↗", "hello@tessamercerone.example", "Sign up for updates" | Sama; link data-dead | Tidak ada | Low |
| 5 | About | "WHAT WE'RE ABOUT" | "We build brands made to share." + 2 paragraf | Sama | Tidak ada | Low |
| 6 | About | "WHAT WE DO" | "↑ Brand 2.0" — "FOR COMPANIES ENTERING THEIR NEXT STAGE OF GROWTH." + paragraf | Sama | Tidak ada | Low |
| 7 | About | Heading lanjutan | "Brand Enablement", "BRAND BUILDING BLOCKS", "Studio", "HOW WE WORK", "GET IN TOUCH" (body tidak terlihat) | Heading saja tanpa body | Tidak ada — body tidak tercatat | Low |
| 8 | Semua | Video | Tidak ada video yang terlihat bermain (13 tag video di HTML mentah) | Tidak ada video di build | Tidak ada | Low |
| 9 | Semua | Animasi | Live clock TERVERIFIKASI (tidak tercatat); sisanya BELUM | Jam live JS nyata; tidak ada animasi lain | Tidak ada | Low |
| 10 | Semua | Warna / font | Putih, hitam, pil merah, "MADE TO SHARE" abu-abu pucat; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
