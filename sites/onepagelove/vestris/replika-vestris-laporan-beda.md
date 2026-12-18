# Laporan Beda — VergeCloud Collective

- **URL:** https://vergecloudcollective.example (redirect ke https://vergecloudcollective.example)
- **JENIS SITUS:** Landing SaaS properti (satu halaman + halaman Pricing terpisah)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage satu halaman + halaman Pricing sebagai view kedua dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Animasi placeholder mengetik sendiri** — di situs asli placeholder kotak pencarian mengetik sendiri, bergiliran contoh alamat, dengan keadaan terekam "907 Elm St, Richmond, VA 23220", lalu "21", lalu "2148 Linden Ave, Austin, TX 787", lalu "2148 Linden Ave, Austin, TX 78702". Di build animasi ini diimplementasikan sebagai placeholder yang mengetik sendiri dua alamat lengkap secara bergiliran ("907 Elm St, Richmond, VA 23220" dan "2148 Linden Ave, Austin, TX 78702"); keadaan "21" dan "2148 Linden Ave, Austin, TX 787" adalah keadaan tengah mengetik dan muncul secara alami saat animasi berjalan — bukan alamat lengkap. Tidak ada durasi yang diklaim (semua durasi "tidak tercatat").
2. **Redirect vergecloudcollective.example → vergecloudcollective.example** — redirect dicatat di spesifikasi §2 dan §12; build dibuka langsung sebagai halaman vergecloudcollective.example (tidak ada halaman redirect terpisah).
3. **Dialog cookie Google Ads** — di situs asli dialog tampil di tengah bawah dengan teks "We use Google Ads cookies to measure our ads only if you accept. See our Privacy Policy." + tombol "Accept" / "Decline" + link "Privacy Policy", dibiarkan tanpa diklik. Di build dialog dirender apa adanya (data-dead, tidak diklik); kemunculannya bukan animasi dan tidak masuk §8A sebagai Terverifikasi.
4. **Harga VergeCloud Collective "$49" vs "Up to $200 per home"** — kedua angka tampil di kartu VergeCloud Collective yang sama di halaman Pricing; halaman tidak menjelaskan hubungan keduanya di teks yang terekam. Di build keduanya dirender apa adanya di kartu yang sama, tanpa penjelasan tambahan.
5. **Footnote Pricing terpotong** — "One price per property, charged by card when you order. Prices are shown before you order. If we can…" ditulis sampai titik terpotong persis seperti laporan; tidak dilengkapi.
6. **FAQ jawaban tertutup** — 5 pertanyaan FAQ homepage tidak dibuka saat observasi. Di build hanya pertanyaannya yang dirender (data-dead); jawabannya TIDAK ADA.
7. **Gambar skor dan laporan properti** — gambar skor di 3 kartu "Why homeowners check" dan gambar laporan properti besar di seksi "Why it matters" tidak tersedia sebagai aset; di build diganti panel placeholder deskriptif berlabel. Tidak ada gambar/preview yang dibuat.
8. **Navigasi antar-halaman** — link header "Pricing" membuka view Pricing dalam file yang sama (bukan file terpisah); judul tab halaman Pricing tidak masuk build (sesuai aturan). Link "How it works", "FAQ", "Sign in"; tombol "Check your VergeCloud Collective — Free", "Check My VergeCloud Collective"; tombol "Accept" / "Decline"; tombol paket Pricing ("Get Your VergeCloud Collective", "Request a Quote", "Contact Sales") — semuanya dibuat data-dead (efek klik BELUM TERAMATI).
9. **Footer halaman Pricing** — isi footer halaman Pricing tidak tercatat terpisah di laporan; di build dipakai footer yang sama dengan homepage (dicatat di spesifikasi §12 sebagai belum terverifikasi).
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
12. **Tidak ada login, tidak ada form yang diisi** — sesuai laporan; kotak pencarian alamat tidak diisi di build.
