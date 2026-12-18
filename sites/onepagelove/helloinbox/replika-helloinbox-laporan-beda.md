# Laporan Beda — Traceline 53

- **URL:** https://traceline53.example (tidak ada redirect)
- **JENIS SITUS:** SaaS / landing page — tumpukan alat deliverability email (banyak halaman: homepage + halaman Blog)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage (hero + kartu cek email + statistik + fitur + pricing + review + About/FAQ + footer) dan halaman Blog sebagai view kedua, dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **FAQ hanya pertanyaan** — 5 pertanyaan FAQ tampil di situs asli dengan jawaban tertutup; jawaban tidak dibuka saat observasi. Di build hanya pertanyaan yang dirender; tidak ada jawaban yang dikarang.
2. **Teks review terpotong** — teks review tercatat hanya sampai "The warmup tool took our domain from spam to"; akhir lengkapnya tidak terbaca. Di build teks ditulis sampai titik potong itu, tidak dilengkapi.
3. **Nama reviewer tanpa pemetaan** — nama "Sarah Mitchell", "Marcus Chen", "Elena Rodriguez", "David Kim", "Priya Sharma" tampil tanpa pemetaan ke teks review tertentu. Di build nama-nama itu dicatat sebagai daftar reviewer, tanpa dikaitkan ke teks review.
4. **Body artikel Blog 3–5 tidak tercatat** — "How to Fix Salesforce Emails Going to Spam", "Google Workspace DKIM Setup Guide", "Best Email Warmup Tools for 2026" hanya tercatat judul, tanggal, dan durasi baca. Di build ketiganya dirender dengan judul + tanggal + durasi baca saja, tanpa body karangan.
5. **Gambar gagal dimuat diganti placeholder berlabel** — dua gambar gagal dimuat di homepage (area logo dan gambar kecil 65×65 dekat hero); logo dirender sebagai teks wordmark "hello!nbox". Gambar artikel Blog pertama yang gagal dimuat (panel kosong krem) diganti placeholder berlabel; gambar artikel kedua (pria berjas, "100% Job Success on Upwork", lima bintang) juga diganti placeholder deskriptif berlabel.
6. **Interaksi data-dead** — kartu cek email (field "Your Email" + tombol "Check Now"), toggle pricing "Monthly" / "Yearly (Save 20%)", FAQ, filter Blog, pagination Blog, tombol "Get Started Free" / "Free 7-Day Trial", dan link "Log In" — efek klik semuanya BELUM TERAMATI; di build dibuat data-dead. Tampilan bulanan pricing yang dirender (STARTER $19/mo, GROWTH $49/mo, SCALE $99/mo).
7. **Nav anchor data-dead** — "Pricing", "Features", "Reviews", "About", "Contact" adalah anchor dalam halaman; efek scroll-nya BELUM TERAMATI, jadi di build dibuat data-dead. Klik "Blog" berpindah ke view Blog (judul dokumen berubah sesuai judul tab yang tercatat).
8. **Kontradiksi dipertahankan kedua sisi** — angka "7,000+" tampil dua kali dengan label berbeda: hero "Trusted by 7,000+ businesses" vs statistik "7,000+ Sending Domains Tested". Keduanya dirender apa adanya, tidak direkonsiliasi.
9. **Label tombol trial ganda** — label tombol trial hero tampil sebagai "Free 7-Day Trial" dan juga sebagai "Start Your Free 7-Day Trial". Di build tombol hero memakai "Free 7-Day Trial"; label alternatif dicatat di spesifikasi §7.2 dan di laporan ini, tidak dirender sebagai tombol kedua.
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, navy, darkblue, crimson, lightgrey). Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Judul tab tampilan kedua** — judul tab homepage "Email Deliverability Stack for Serious Senders | Traceline 53"; judul tab halaman Blog "Blog · Traceline 53". Di build judul dokumen berubah lewat JS saat berpindah view (sesuai judul tab yang tercatat).
12. **Tidak ada animasi** — tidak ada animasi yang terverifikasi di situs ini; build statis. §8A 0 Terverifikasi.
13. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
14. **Tidak ada popup/banner cookie** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | FAQ | 5 pertanyaan, jawaban tertutup | Hanya 5 pertanyaan | Tidak ada — jawaban BELUM TERAMATI | Low |
| 2 | Homepage | Review | Teks review terpotong di "…from spam to" | Ditulis sampai titik potong | Tidak ada — tidak boleh dilengkapi | Low |
| 3 | Homepage | Review | 5 nama reviewer tanpa pemetaan ke teks | Daftar nama tanpa pemetaan | Tidak ada — pemetaan tidak tercatat | Low |
| 4 | Blog | Artikel 3–5 | Judul + tanggal + durasi baca saja | Judul + tanggal + durasi baca saja | Tidak ada — body tidak tercatat | Low |
| 5 | Homepage | Gambar | 2 gambar gagal dimuat | Placeholder berlabel / teks wordmark | Tidak ada — gambar asli tidak tersedia | Low |
| 6 | Blog | Gambar artikel 1 | Panel kosong krem (gagal dimuat) | Placeholder berlabel | Tidak ada | Low |
| 7 | Semua | Interaksi | Toggle, FAQ, filter, pagination, tombol trial — efek tidak teramati | Semua data-dead | Tidak ada — efek BELUM TERAMATI | Low |
| 8 | Semua | Animasi | Tidak ada yang terverifikasi | Tidak ada animasi | Tidak ada | Low |
