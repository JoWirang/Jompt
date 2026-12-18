# Laporan Beda — Framehouse 72 (MONOM / Funkhaus)

- **URL:** https://framehouse72.example (tidak ada redirect)
- **JENIS SITUS:** Landing event Framehouse 72 musik (satu halaman + anchor #tickets)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage satu halaman dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris, termasuk typo situs.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Animasi huruf "Framehouse 72" saat load** — di situs asli huruf raksasa miring/berputar 3D saat load dan kata yang sama diulang lima kali di halaman dalam state putar yang berbeda. Di build kelima kata "Framehouse 72" dirender dengan sudut putar berbeda (CSS 3D statis per kata, dengan animasi tilt/rotate saat load yang berakhir di state masing-masing); tidak ada durasi yang diklaim (semua durasi "tidak tercatat").
2. **Strip gambar hero berubah** — di situs asli strip gambar (kolase foto gelap) berbeda antar load. Di build strip dirender sebagai panel placeholder deskriptif berlabel ("[hero image strip — dark photographic collage]"); pergantian antar load tidak ditiru karena gambar aslinya tidak tersedia.
3. **Pemeriksaan browser otomatis di load pertama** — judul tab "One moment, please...", pil hijau "Please wait while your request is being verified..." dengan spinner, di halaman putih kosong; pemeriksaan lolos dengan sendirinya dan reload menampilkan homepage langsung. Ini pemeriksaan browser, BUKAN bagian situs — tidak dirender di build. Spinner pil verifikasi juga bukan animasi situs dan tidak masuk §8A sebagai Terverifikasi.
4. **Header sticky menutupi "FAQs"** — di satu posisi scroll header hitam sticky "Framehouse 72" menutupi heading "FAQs". Di build header juga sticky; heading "FAQs" ditampilkan penuh (tidak ada pemotongan buatan) — dicatat di spesifikasi §12.
5. **Anchor #tickets** — klik link header "TICKETS" melompat ke area program/artis (hero "12, 13, 14 September" dengan daftar artis dan label kecil "TICKETS"). Di build link "TICKETS" adalah anchor ke #tickets yang melompat ke area yang sama. Bukan halaman terpisah; tidak ada harga tiket yang ditampilkan.
6. **Accordion INFO tidak dibuka** — 10 tombol ("What are Listening Sessions?", "MONOM", "Framehouse 72 Information", "FAQs", "Technology", "Tickets", "Directions", "Media Partners", "Team", "Cookies and Privacy Policy") tidak ada yang dibuka saat observasi. Di build hanya tombolnya yang dirender (data-dead); isinya TIDAK ADA.
7. **Teks terpotong** — teks About (4 paragraf), teks Funkhaus, dan bio kartu ("Note on Contraindications: This session is not suitable for individuals with cardiovascular conditio") ditulis sampai titik terpotong persis seperti laporan; tidak dilengkapi.
8. **Kontradiksi program vs kartu artis** — kedua versi dirender apa adanya, tidak direkonsiliasi: program menampilkan waktu/tempat satu versi, sedangkan kartu artis menampilkan versi lain (Aïsha Devi, Rrose, Origin Te Yon'ton, IOANN); jam heading hari vs item pertama; ejaan nama ("Bobby Beethoven" vs "Bobby Bethoven", "Romain Azzaro" vs "Roman Azzaro", "Richie Culver" vs "Richie Culvier", "Croatian Amor iis"). Semua dicatat di spesifikasi §12.
9. **"James Allister Sprang"** — di ekstraksi tampil "18:40" dengan awal "17:55" tercatat terpisah; di build ditulis "17:55 - 18:40" sesuai tampilan yang dilaporkan.
10. **"Shedhalle" / "shedhalle"** — heading ditulis "Shedhalle"; bentuk huruf kecil "shedhalle" di satu tempat dicatat di spesifikasi §7.12 dan §12.
11. **"Rrose — Saturday 19:30h - 17:15"** — tanggal/waktu kacau seperti ditampilkan di kartu (sic); ditulis persis, tidak diperbaiki.
12. **Foto asli tidak tersedia** — strip gambar hero dan foto artis/venue tidak tersedia sebagai aset; di build diganti panel placeholder deskriptif berlabel. Tidak ada gambar/preview yang dibuat.
13. **Navigasi antar-anchor** — nav "ABOUT", "PROGRAM", "ARTISTS", "PPP", "PASSAGE", "FUNKHAUS", "INFO", "MONOM"; link "Tickets" per artis (90 link); link footer "MONOM", "Instagram"; tombol "Cookies and Privacy Policy" — semuanya dibuat data-dead (efek klik BELUM TERAMATI).
14. **Judul tab tampilan kedua** — "Framehouse 72" tidak berubah saat anchor #tickets; tidak ada judul tab halaman kedua yang masuk build (sesuai aturan).
15. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
16. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
17. **Tidak ada harga tiket, tidak ada login, tidak ada banner cookie di homepage** — sesuai laporan.
