# Laporan Beda — Meridian Studio 25

- **URL:** https://meridianstudio25.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page business center — banyak halaman (homepage + halaman selector kantor /en/parametric-selector-office)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage + halaman selector sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris/Rusia dari laporan observasi ulang batch 39.
- **Catatan observasi ulang:** Ini observasi ULANG di URL BENAR https://meridianstudio25.example Observasi batch 17 salah mengecek meridianstudio25.example (parkir domain); file status-parkir lama sudah dihapus dan diganti deliverable replika ini.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Kecepatan count-up preloader adalah pilihan implementasi** — di situs asli persentase preloader menghitung naik (terlihat 88% → 99% → 100%) sebelum hero muncul. Di build angka menghitung 0 → 100 dalam waktu yang dipilih implementasi; durasi asli "tidak tercatat", jadi kecepatan bukan nilai yang teramati. Gugusan kubus kaca di tengah preloader digambar sebagai kotak-kotak CSS tembus pandang (perkiraan visual, susunan persis tidak tercatat).
2. **Foto dan denah lantai berupa placeholder berlabel** — di situs asli hero memakai foto gedung kaca biru gelap saat senja, dan tiap kartu kantor menampilkan gambar denah lantai putih; ada juga foto gym, ikon teater dan foto courtyard di seksi INFRASTRUCTURE. Isi tiap foto tidak tercatat piksel per piksel. Di build semuanya diganti kotak berlabel (mis. "[foto gedung kaca biru gelap saat senja]", "[denah lantai №401]"). Tidak ada gambar yang dikarang.
3. **Garis berjalan diaproksimasi dengan marquee CSS** — di situs asli garis "PRICELESS IDEAS ARE BORN IN COMFORT…" berjalan di bawah seksi offices dan terpotong di tepi viewport. Di build garis yang sama berjalan dengan animasi marquee (kecepatan = pilihan implementasi, durasi asli "tidak tercatat") dan terpotong di tepi viewport.
4. **Scroll-jacked lambat diaproksimasi** — di situs asli setiap scroll atau PageUp hanya menggerakkan animasi yang dipin sedikit (scrolling lambat). Di build dipakai scroll halus biasa (smooth scrolling); perilaku pin yang lambat tidak direplikasi persis karena laju dan ambangnya "tidak tercatat".
5. **Teks tumpang tindih header dirender normal** — di situs asli selama transisi scroll kata header "Meridian Studio 25" kadang menumpuk teks seksi dan nama tim ditumpuk header. Itu perilaku transisi yang teramati, bukan cacat build; di build teks dirender normal tanpa tumpang tindih yang disengaja.
6. **Heading "INFRASTRUCTURE" dirender dengan kontras rendah yang sama** — di situs asli heading ini putih di atas overlay putih di foto udara, hampir tidak terlihat, hanya garis samar yang terbaca. Di build heading ditulis putih di atas placeholder foto udara yang terang, dengan catatan jujur di bawahnya bahwa heading hampir tidak terlihat di situs asli.
7. **Menu hamburger membuka panel putih** — panel berisi 9 link anchor + tombol "SELECT OFFICE SPACE" dan "SELECT PARKING SPACE" + "CLOSE THE MENU". Di build link anchor yang punya seksi bernama (MASTER PLAN, ARCHITECTURE, LOBBY, OFFICES, TECHNOLOGY, INFRASTRUCTURE, TEAM) menggulir ke seksi yang sesuai; "ABOUT US" dan "LOCATION" tidak punya seksi bernama yang teramati sehingga dibuat data-dead; "SELECT OFFICE SPACE" berpindah ke view selector; "SELECT PARKING SPACE" data-dead (tujuan/efek klik BELUM TERAMATI). Label Rusia "Открыть меню" / "Закрыть меню" dipakai sebagai label aksesibel tombol buka/tutup menu.
8. **"CONTACT US" data-dead** — di situs asli tombol ini membuka modal callback yang TIDAK dibuka saat observasi; isi modal BELUM TERAMATI. Di build kliknya dicegah; tidak ada modal yang dikarang.
9. **Carousel data-dead** — carousel ARCHITECTURE (1 dari 5), OFFICES (1 dari 5), INFRASTRUCTURE (1 dari 3) tidak diklik saat observasi; efek pergantian slide BELUM TERAMATI. Di build tombol "Назад" / "Вперед" dan penanda "1 dari 5" / "1 dari 3" dirender sebagai teks, kliknya dicegah.
10. **Filter / sort / "RESET" / "Notify Me" / "SHOW MORE" di halaman kedua data-dead** — efeknya tidak teramati; di build kliknya dicegah. Daftar 9 kantor dirender apa adanya (tab "OFFICE 11" vs 9 kantor + "SHOW MORE" — kontradiksi dicatat kedua sisi, tidak direkonsiliasi).
11. **Kontradiksi (a)–(e) dirender kedua sisi** — tab "OFFICE 11" vs 9 kantor; filter luas mulai "98" vs №416 "97.8 М²"; sort "PRICE (LOW TO HIGH)" vs semua "PRICE ON DEMAND"; filter tinggi langit-langit "3m"/"4.2m"/"5.6m"/"8m" vs semua kantor "4.2 М" vs lobby 12 m; filter lantai "2–8" vs kantor hanya lantai 4–8. Build menampilkan keduanya apa adanya, tidak direkonsiliasi.
12. **"[... ]KAMEN" tidak dilengkapi** — nama tim pertama terpotong header di situs asli; di build ditulis persis "[...]KAMEN" dengan catatan.
13. **Awal kiri disclaimer footer** — di situs asli awal kiri disclaimer terpotong di tepi viewport dalam tampilan footer. Teks lengkap dikutip dari laporan dan dirender penuh di build; bagian yang terpotong di viewport dicatat BELUM TERAMATI di spesifikasi §12.
14. **Artefak ekstraksi tidak direproduksi** — gabungan kata "ONTHEEDGE", "TRANSFORMSTHE", "YOUWITH", "WORKINGQUIET" hanya muncul di tampilan terstruktur halaman; tampilan prose menunjukkan kata-kata itu berspasi normal. Build memakai bentuk berspasi.
15. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, navy, midnightblue, grey, lightgrey, gainsboro, gold, lightblue) dan font generik sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
16. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
17. **Tidak ada harga numerik, tidak ada login** — sesuai laporan; semua kantor "PRICE ON DEMAND".

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Preloader | Latar navy gelap, kubus kaca, "Meridian Studio 25", % menghitung naik (88% → 99% → 100%) | Sama, via JS count-up 0 → 100 | Tidak ada — kecepatan count-up adalah pilihan implementasi, durasi asli "tidak tercatat" | Low |
| 2 | Homepage | Hero | "WHERE FUTURE GAINS MOMENTUM", "Meridian Studio 25" besar, 3 kalimat, foto gedung kanan; foto melebar ke lebar penuh saat scroll; header transparan → navy gelap | Sama; foto placeholder berlabel; lebar penuh + header gelap via scroll | Tidak ada — foto asli diganti placeholder berlabel | Low |
| 3 | Semua | Slide/fade masuk | Heading besar dan foto slide/fade masuk saat memasuki tampilan | Sama, via IntersectionObserver | Tidak ada — durasi asli "tidak tercatat" | Low |
| 4 | Homepage | Offices | Garis berjalan "PRICELESS IDEAS ARE BORN IN COMFORT…", terpotong di tepi viewport | Sama, marquee CSS, terpotong di tepi | Tidak ada — kecepatan marquee pilihan implementasi | Low |
| 5 | Homepage | Scroll | Scrolling lambat / scroll-jacked | Scroll halus biasa (diaproksimasi) | Tidak ada — laju dan ambang "tidak tercatat" | Low |
| 6 | Homepage | Transisi scroll | Teks kadang tumpang tindih header ("Meridian Studio 25" menumpuk teks seksi; nama tim ditumpuk header) | Dirender normal, tanpa tumpang tindih disengaja | Tidak ada — perilaku transisi, bukan cacat build | Low |
| 7 | Homepage | Menu | Hamburger membuka panel putih (9 anchor + 2 tombol + "CLOSE THE MENU") | Sama; anchor menggulir ke seksi; "SELECT PARKING SPACE" data-dead | Tidak ada — tujuan "SELECT PARKING SPACE" BELUM TERAMATI | Low |
| 8 | Homepage | Cookie | Kotak putih kiri bawah "THIS WEBSITE USES COOKIES" + tombol hitam "ACCEPT", tetap terlihat di semua seksi | Sama, tombol data-dead (tidak diklik) | Tidak ada | Low |
| 9 | Homepage | INFRASTRUCTURE | Heading hampir tidak terlihat (putih di atas overlay putih) | Sama, kontras rendah + catatan jujur | Tidak ada | Low |
| 10 | Homepage | OUR TEAM | Kartu "[...]KAMEN", "500 LUX", "KONONENKO" | Sama, nama pertama tidak dilengkapi | Tidak ada | Low |
| 11 | Homepage | Kontradiksi | 5 kontradiksi (a)–(e) | Kedua sisi dirender apa adanya | Tidak ada — tidak direkonsiliasi | Low |
| 12 | Selector | Kantor | 9 kantor, semua "PRICE ON DEMAND", semua ceiling 4.2 M, denah lantai putih | Sama, denah berupa placeholder berlabel | Tidak ada | Low |
| 13 | Selector | Filter | OFFICE 11, SQ M 98–290, FLOOR 2–8, CEILING HEIGHT, RESET, sort "PRICE (LOW TO HIGH)", "Coming soon: spaces with high ceilings. Notify Me" | Sama, semua kontrol data-dead | Tidak ada — efek filter BELUM TERAMATI | Low |
| 14 | Semua | Warna / font | Navy gelap, putih, abu-abu pucat, oranye-emas, biru pucat; sans-serif uppercase tipis; tanpa hex / nama font | Nama warna CSS generik + sans-serif generik | Tidak ada | Low |
