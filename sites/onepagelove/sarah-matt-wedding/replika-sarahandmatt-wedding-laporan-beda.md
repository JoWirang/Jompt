# Laporan Beda — Solstice Works 73

- **URL:** solsticeworks73.example (redirect ke solsticeworks73.example)
- **JENIS SITUS:** Landing pernikahan satu halaman (situs undangan)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage satu halaman dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris, termasuk typo situs.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Alamat venue terpotong** — di situs asli baris alamat terpotong di ekstraksi setelah "100 South" (dua kali: di hero dan di teks kartu undangan). Di build ditulis persis "100 South…" sampai titik potong; tidak dilengkapi.
2. **Countdown statis** — di situs asli angka countdown berbasis waktu ("275 Days", "01 Hours", "19 Minutes", "51 Seconds" saat dilihat) dan berubah seiring waktu. Di build angka yang tercatat saat observasi dirender sebagai nilai statis; tidak ada hitung mundur live. Ini bukan animasi desain.
3. **Foto bunga hero** — foto bunga besar di hero tidak tersedia sebagai aset; di build diganti panel placeholder deskriptif berlabel ("[floral photograph — large floral photo in the hero]"). Tidak ada gambar/preview yang dibuat.
4. **Bagian atas kartu undangan terpotong viewport** — di screenshot observasi bagian atas kartu terpotong ("Solstice Works 73 Marlowe" sebagian terlihat di tepi atas). Di build kartu ditampilkan penuh; tidak ada pemotongan buatan.
5. **Tombol RSVP data-dead** — di situs asli klik tombol "RSVP" tidak berpindah ke mana-mana dan tidak membuka tab baru dalam sesi observasi; tujuannya form Registria (tidak diisi). Di build tombol "RSVP" (header dan seksi RSVP) dibuat data-dead; form Registria TIDAK dirender.
6. **Tombol "View our Registry" data-dead** — perilaku kliknya tidak teramati; di build dibuat data-dead.
7. **Jawaban FAQ Q6 terpotong** — "Yes, you will see us after the ceremony during cocktail hour and reception, but we will be quite busy!…" ditulis sampai titik potong persis seperti laporan; tidak dilengkapi.
8. **Kontradiksi tanggal book-by hotel** — kedua tanggal dirender apa adanya, tidak direkonsiliasi: Maple Stay Express & Suites Fairbrook "Book By July 28, 2026"; Elmgate Inn & Suites Fairbrook "Book By July 27, 2026".
9. **Typo situs dipertahankan** — "bought new a house Westmoor", "trip the mountains", dan heading "RSVP ifyoucan" (tanpa spasi) ditulis persis seperti tampil; tidak diperbaiki.
10. **Header tampil dua kali** — di laporan header tampil dua kali di halaman (versi desktop dan mobile). Di build hanya satu header yang dirender (versi desktop); versi mobile tidak diduplikasi karena isinya sama dan perilaku mobile BELUM TERAMATI.
11. **Tidak ada animasi terverifikasi** — §8A 0 Terverifikasi / 11 BELUM TERAMATI. Tidak ada gerakan scroll/klik yang diklaim; aksi scroll dan klik saat observasi berulang kali mengembalikan "outcome unknown (deadline)" dan screenshot tetap di hero.
12. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
13. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
14. **Tidak ada harga, tidak ada login, tidak ada banner cookie** — sesuai laporan.
