# Laporan Beda — Fieldnotes One

- **URL:** https://fieldnotesone.example (tidak ada redirect)
- **JENIS SITUS:** Direktori / Fieldnotes One — daftar blog personal & independen yang dikurasi manusia (banyak halaman: homepage daftar + halaman About)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage daftar (15 entri pertama) + halaman About sebagai view kedua, dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris, termasuk teks yang terpotong dan huruf kecil "portuguese"/"english".

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Hanya 15 dari 1.308 entri yang dirender** — di situs asli daftar berisi 1.308 entri; laporan observasi hanya mencatat 15 entri pertama verbatim. Di build hanya 15 entri itu yang dirender (judul + deskripsi + tag INTERVIEW/SUPPORTER pada entri 1). Sisa 1.293 entri TIDAK dikarang dan TIDAK dirender; build menampilkan catatan jujur: "This list contains 1308 entries on the live site. Only the first 15 entries are reproduced here, exactly as observed; the remaining 1293 entries were not recorded in the observation and are not rendered."
2. **Posisi interstitial** — di situs asli interstitial "Can I stop you for one second?" muncul setelah 100 entri. Di build interstitial ditempatkan setelah 15 entri yang direproduksi (sebagai penanda struktur), karena hanya 15 entri pertama yang tersedia dari observasi. Teks interstitial ditulis sampai titik potong persis seperti laporan ("It's safe to assume" + link + "." / "It helps more than you might think." / "Thank you 🫶"), tidak dilengkapi.
3. **Teks terpotong** — deskripsi entri 1 ("from lovely"), 4 ("along the w"), 11 ("I do"), 15 ("share my though"), paragraf About ("Behind each blog there's a person dedicating some…" dan "On blogs I read about dreams and goals as well as failure and loss. I read about immense happiness a…"), dan teks interstitial ("It's safe to assume") ditulis sampai titik potong persis seperti laporan; tidak dilengkapi.
4. **Entri contoh tengah daftar hanya di spesifikasi §12** — "Keenan", "Hypercritical", dan "The Works of Egan" terlihat di tengah daftar saat observasi, tetapi posisinya di dalam daftar TIDAK tercatat; ketiganya dicatat di spesifikasi §12 sebagai pengamatan tambahan dan TIDAK dirender di build.
5. **Tombol "Submit your blog" dan "Join the 1/mo club" data-dead** — isi/tujuan kedua tombol TIDAK teramati (tidak dibuka saat observasi); di build hanya tombolnya yang dirender, kliknya dicegah (data-dead).
6. **Tombol filter topik data-dead** — 14 tombol "Filter by topic" dirender lengkap dengan label verbatim; efek klik BELUM TERAMATI, jadi di build kliknya dicegah (data-dead). Tidak ada fungsi filter yang dikarang.
7. **Judul entri dan link sponsor data-dead** — judul entri blog bertaut ke blog masing-masing dan link "Micro.blog", "1/mo members", serta "consider becoming a supporter by joining the 1/mo club" — tujuan/efek klik BELUM TERAMATI; di build semuanya data-dead.
8. **Kolom kiri sticky** — di situs asli kolom kiri (header / filter) tetap terlihat saat daftar di-scroll; ini perilaku layout, bukan animasi bergerak. Di build kolom kiri juga sticky (CSS position: sticky); tidak ada animasi gerak yang ditambahkan. §8A 0 Terverifikasi.
9. **Tidak ada gambar** — tidak ada gambar di homepage situs asli; build tidak memakai gambar apa pun dan tidak membuat preview.
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (mintcream, darkgreen, palegoldenrod, palegreen, lightyellow, green, yellow). Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Judul tab tampilan kedua** — judul tab homepage "Fieldnotes One - Because blogs are the soul of the web"; judul tab halaman About "About this Fieldnotes One - Fieldnotes One". Di build judul dokumen berubah lewat JS saat berpindah view (sesuai judul tab yang tercatat).
12. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
13. **Tidak ada popup/banner cookie, tidak ada form/login/harga** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Daftar blog | 1.308 entri | 15 entri pertama + catatan jujur | Tidak ada — hanya 15 entri yang tercatat verbatim; sisanya tidak boleh dikarang | Low |
| 2 | Homepage | Interstitial | Setelah entri ke-100 | Setelah 15 entri yang direproduksi | Tidak ada — posisi asli tidak bisa dicapai tanpa 100 entri | Low |
| 3 | Homepage | Filter topik | 14 tombol, efek klik tidak teramati | 14 tombol, data-dead | Tidak ada — efek klik BELUM TERAMATI | Low |
| 4 | About | Body | 2 paragraf terpotong di tengah | Ditulis sampai titik potong | Tidak ada — tidak boleh dilengkapi | Low |
| 5 | Semua | Animasi | Tidak ada yang terverifikasi | Tidak ada animasi | Tidak ada | Low |
