# Laporan Beda — Kanso Objects Two

- **URL:** https://kansoobjectstwo.example
- **JENIS SITUS:** Barbershop — barbershop di Toronto, banyak lokasi (banyak halaman: homepage + halaman lokasi Queen St)
- **Tanggal observasi:** Jumat 28 Nov 2026 ~00:28–00:35 +03 (live browser, load 2×, scroll penuh, desktop 1919×998, Environment 1)
- **Hasil:** Build meniru homepage + halaman Queen St sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Video barber berupa video placeholder yang "memutar"** — video asli adalah embed Wistia yang bermain dan berganti frame antar screenshot (§8A baris 1 TERVERIFIKASI, durasi tidak tercatat). Di build diganti kotak berlabel "Video placeholder — barber cutting a client's hair" dengan animasi placeholder sederhana (bentuk bergerak + indikator putar), tanpa aset eksternal. Durasi animasi placeholder bukan durasi video asli.
2. **Hanya 10 dari 27 layanan yang dirender** — hanya 10 baris tab "HAIRCUT & BEARD TRIM" yang dikutip dalam laporan; baris lain, tab "COLOUR"/"EXTRAS", daftar barber "choose a professional", review Queen St, dan FAQ Queen St tidak dikutip — tidak dikarang. Tab "COLOUR"/"EXTRAS" data-dead tanpa baris.
3. **Kartu "Mutual St" diperluas secara statis** — kartu tampil diperluas berwarna oranye seperti di screenshot; pemicu ekspansi tidak terkonfirmasi (§8A baris 3 BELUM), jadi tidak ada interaksi ekspansi yang dikarang.
4. **Alamat "Yonge & Wellington" dicatat seperti tampil** — "100 King St W, Toronto, ON M5X 1C9" [nomor/nama jalan dikutip seperti terlihat]; tidak direkonsiliasi dengan nama lokasi.
5. **Kartu "Yonge & Wellington" tanpa jam/rating** — jam dan rating tidak dikutip dalam laporan untuk kartu ini; tidak dikarang. Kartu "Queen St" dan "Scarborough" hanya menampilkan "Today: 10:00 – 20:00" dan rating yang dikutip.
6. **Homepage tanpa harga** — harga hanya ada di halaman Queen St ($35–$75, 10 baris dikutip).
7. **Seksi FAQ homepage tidak dirender** — seksi terdaftar di halaman tetapi pertanyaannya tidak terlihat di screenshot dan tidak dikutip.
8. **Foto kartu lokasi dan mock-up ponsel berupa placeholder berlabel** — foto interior/eksterior kartu lokasi diganti "[GAMBAR] location photo"; mock-up ponsel di seksi aplikasi diganti "[GAMBAR] phone mock-up". Tidak ada gambar yang dikarang.
9. **Tombol "BOOK NOW" mengambang sticky tanpa animasi** — tombol tetap di kanan bawah saat scroll (§8A baris 4 BELUM — sticky, bukan animasi).
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (orange, white, black, grey, dimgrey) dan font generik serif/sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
12. **Tidak ada popup/banner cookie, tidak ada login, tidak ada booking yang dibuat** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Oranye terang, logo "RENDEZ" / "Vous", "DOWNLOAD APP ↗", hamburger, "A cut above" / "the rest.", "BARBERSHOPS IN TORONTO", intro, "BOOK NOW" / "FIND A LOCATION" | Sama; tombol data-dead | Tidak ada | Low |
| 2 | Homepage | Video | Video barber bermain, berganti frame antar screenshot | Video placeholder berlabel yang "memutar" (animasi placeholder) | Tidak ada — video asli embed Wistia, tanpa aset | Low |
| 3 | Homepage | Kartu lokasi | Queen St, Scarborough, Yonge & Wellington (100 King St W), Mutual St diperluas oranye dengan jam + tombol | Sama; "Mutual St" diperluas statis; foto berupa placeholder berlabel | Tidak ada | Low |
| 4 | Homepage | Review | "What Toronto says about us" + 1 review Muhammad Mubeen / Queen St | Sama | Tidak ada | Low |
| 5 | Homepage | Aplikasi | "Download the app", intro, "GET THE APP", "BOOK AN APPOINTMENT", mock-up ponsel | Sama; mock-up berupa placeholder berlabel; tombol data-dead | Tidak ada | Low |
| 6 | Homepage | Footer | "When you look good" / "you feel good", "Strategy by Born to Be", 8 link | Sama; link data-dead | Tidak ada | Low |
| 7 | Homepage | Tombol mengambang | "BOOK NOW" gelap tetap di kanan bawah saat scroll | Sama, sticky, tanpa animasi | Tidak ada | Low |
| 8 | Queen St | Hero | "Kanso Objects Two Queen St Barbershop", "CALL US", "ADDRESS:", "OPENING HOURS:", "4.9" / "based on 1,500+ Google reviews" | Sama; "CALL US" data-dead | Tidak ada | Low |
| 9 | Queen St | Layanan | "Services" / "27", tab HAIRCUT & BEARD TRIM / COLOUR / EXTRAS; 10 baris dikutip ($35–$75) | 10 baris yang sama; tab COLOUR/EXTRAS data-dead tanpa baris | Tidak ada — 17 layanan lain tidak tercatat | Low |
| 10 | Semua | Animasi | Video TERVERIFIKASI (tidak tercatat); hover, ekspansi, floating BELUM | Placeholder video "memutar"; tidak ada animasi lain | Tidak ada | Low |
| 11 | Semua | Warna / font | Oranye terang, putih, hitam, serif hero; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
