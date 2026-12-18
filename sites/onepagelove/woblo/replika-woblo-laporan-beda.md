# Laporan Beda — BriefcaseOps 95

- **URL:** https://briefcaseops95.example (tidak ada redirect)
- **JENIS SITUS:** Landing SaaS / ekstensi Chrome (satu halaman + halaman Pricing terpisah)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage satu halaman + halaman Pricing sebagai view kedua dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Baris kecil hero "Free. 30,000+ developers, 5 stars."** — di ekstraksi spasinya tampil sebagai "Free.30,000+developers,5stars." (artefak ekstraksi, bukan teks di layar). Di build ditulis bentuk normal di layar ("Free. 30,000+ developers, 5 stars."); bentuk ekstraksi dicatat di spesifikasi §12.
2. **Footer "©2026Woblo"** — ditulis persis tanpa spasi seperti diekstrak, tidak "diperbaiki" menjadi "© 2026 BriefcaseOps 95".
3. **Panel hero** — di situs asli panel menampilkan desain website yang sedang diekstrak, dengan swatch warna beserta kodenya, sampel type dan nilai spacing. Kode-kode warna TIDAK direproduksi (instruksi warna dalam kata-kata saja). Di build panel diganti placeholder deskriptif berlabel yang menjelaskan isinya dengan kata-kata (swatch warna, sampel type, nilai spacing, satu kata besar bergaya tulisan tangan biru). Teks kata besar bergaya tulisan tangan biru itu tidak tercatat verbatim di laporan, jadi tidak dikarang.
4. **Video / demo "See BriefcaseOps 95 in action"** — area video tampil dengan kontrol play; video tidak diputar saat observasi. Di build area dirender sebagai panel placeholder berlabel dengan kontrol play data-dead; tidak ada video yang diputar.
5. **FAQ jawaban tidak dibuka** — 5 pertanyaan FAQ homepage dan 4 pertanyaan FAQ halaman Pricing tidak dibuka saat observasi. Di build hanya pertanyaannya yang dirender (data-dead); jawabannya TIDAK ADA.
6. **Toggle Yearly / Monthly** — di halaman Pricing toggle "Yearly (Save 20%)" / "Monthly" tampil dengan tampilan tahunan yang teramati. Di build toggle dirender dengan Yearly terpilih (tampilan tahunan); efek toggle BELUM TERAMATI, jadi tombol Monthly dibuat data-dead (tidak mengubah tampilan).
7. **Harga Pro "$24 /year" + "$2 /month"** — keduanya tampil di kartu Pro homepage dan cocok dengan "$24 /year" di halaman Pricing; di build keduanya dirender apa adanya di kedua tempat.
8. **Navigasi antar-halaman** — link header "Pricing" membuka view Pricing dalam file yang sama (bukan file terpisah); judul tab halaman Pricing tidak masuk build (sesuai aturan). Link "Features", "Showcase", "FAQ", "Blog"; tombol "Add to Chrome — It's Free", "See It In Action"; tombol paket Pricing ("Get started free", "Upgrade to Pro", "Get Lifetime Access") — semuanya dibuat data-dead (efek klik BELUM TERAMATI).
9. **Footer halaman Pricing** — isi footer halaman Pricing tidak tercatat terpisah di laporan; di build dipakai footer yang sama dengan homepage (dicatat di spesifikasi §12 sebagai belum terverifikasi).
10. **Tidak ada animasi** — §8A 0 Terverifikasi / 12 BELUM TERAMATI. Build statis; tidak ada gerakan yang ditambahkan.
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
12. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
13. **Tidak ada banner/popup cookie** — sesuai laporan; tidak ada dialog cookie di build.
