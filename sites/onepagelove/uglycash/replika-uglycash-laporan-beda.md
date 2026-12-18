# Laporan Beda — Fathom Finance Plus

- **URL:** https://fathomfinanceplus.example (tidak ada redirect)
- **JENIS SITUS:** Landing page aplikasi fintech (banyak halaman: homepage Fathom Finance Plus + halaman /ridex)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage Fathom Finance Plus (header pil mengambang + hero + tiga kartu "How opportunity works" + tiga kartu "What Fathom Finance Plus enables" + "From the field" + "Your money working harder" + seksi "Fathom Finance Plus BUSINESS" + FAQ + "Still have questions?" + footer) dan halaman /ridex sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris, termasuk typo situs "Ridicously Exclusive" dan "How does it works?".

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Saldo berdetak adalah implementasi** — sen pecahan saldo hero berubah antar capture ("$2,400.20 33¢" → "31¢" → ".2031¢"), jadi saldo live yang berdetak itu Terverifikasi. Di build sen pecahan berubah setiap 1,5 detik ke nilai acak 00–99¢, mulai dari "33¢" (capture pertama). Laju detak asli "tidak tercatat"; 1,5 detik adalah pilihan implementasi, bukan nilai yang teramati.
2. **Layar ponsel berganti saat scroll adalah implementasi** — konten layar ponsel berubah saat halaman di-scroll (Terverifikasi). Di build layar berganti antara tampilan saldo dan tampilan kartu "9:41" berdasarkan posisi scroll (ambang 45% tinggi viewport). Ambang dan urutan pergantian adalah pilihan implementasi.
3. **Typo situs dipertahankan** — "Ridicously Exclusive" (kartu link homepage, huruf 'u' kedua hilang) ditulis persis seperti tampil; halaman /ridex mengejanya "Ridiculously Exclusive" (benar). "How does it works?" (sic) di /ridex dipertahankan. Tidak ada yang "diperbaiki".
4. **FAQ "What is Fathom Finance Plus Business?" muncul 2×** — kedua pertanyaan dan kedua jawaban yang berbeda dirender, sesuai laporan. Tidak dideduplikasi.
5. **Kontradiksi dipertahankan kedua sisi** — base 3% APY vs boosted "up to 7% APY" vs "BOOST TO 7%" di layar ponsel; batas "$2,000 spending → back to 1%" berdampingan dengan tier volume trading (2% $1K / 4% $10K / 6% $20K); "30,000 people" vs "30,000+ Users". Semuanya dirender apa adanya, tidak direkonsiliasi.
6. **Model FAQ tidak tercatat eksplisit** — laporan tidak mencatat apakah FAQ tampil sebagai accordion atau semua jawaban tampil sekaligus. Di build semua pertanyaan + jawaban dirender tampil sekaligus sebagai teks biasa (bukan accordion), sesuai urutan teks di laporan. Dicatat di spesifikasi §7.8 dan §12.
7. **Penanda "**" adalah artefak ekstraksi** — kalimat "Services and features described may vary for users in different countries and/or regions." diawali penanda bold "**" di ekstraksi teks browser; itu penanda format, bukan karakter di layar. Di build kalimat dirender tebal tanpa karakter asterisk.
8. **Mockup ponsel dan kartu metal adalah placeholder berlabel** — mockup ponsel miring, layar ponsel kedua, ilustrasi kantong uang, kartu leaderboard, dan kartu metal /ridex tidak dipakai sebagai gambar; di build diganti placeholder deskriptif berlabel. Ikon Reddit/Instagram di header diganti label teks "[Reddit]" / "[Instagram]".
9. **"Watch the video" tidak memutar video** — video TIDAK diputar saat observasi; di build dirender sebagai tombol data-dead, bukan pemutar video.
10. **Interaksi data-dead** — tombol "Get the APP", kartu-kartu "What Fathom Finance Plus enables" (kecuali link "Ridicously Exclusive" yang berpindah view ke /ridex), "Discover more", "Join", "Contact Support", link footer ("Legal", "Privacy Policy", "Terms", "Support"), dan link "Conditions apply" — efek klik semuanya BELUM TERAMATI; di build dibuat data-dead.
11. **Link "Ridicously Exclusive" berpindah view** — klik kartu/link ini menuju halaman /ridex; di build berpindah ke view /ridex (judul dokumen tetap "Fathom Finance Plus" sesuai judul tab yang tercatat untuk kedua halaman).
12. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (lightgrey, black, white, grey, dimgrey, deeppink, lightsteelblue, lightgreen, lightpink, plum). Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
13. **4 gambar di bawah lipatan dilaporkan belum dimuat/decode** saat satu capture scroll, meskipun terlihat di screenshot yang dirender. Gambar-gambar itu diganti placeholder berlabel di build; tidak ada gambar karangan.
14. **Reload pertama sempat error** — upaya reload pertama #199 mengembalikan error browser dan tidak me-reload; navigasi baru sesudahnya menampilkan halaman yang identik. Tidak ada dampak pada build.
15. **Tidak ada banner cookie** — sesuai laporan; build tidak menambahkan banner cookie.
16. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero — saldo | Sen pecahan berdetak (33¢ → 31¢ → .2031¢) | Berdetak tiap 1,5 detik, mulai 33¢ | Tidak ada — laju asli "tidak tercatat" | Low |
| 2 | Homepage | Hero — layar ponsel | Konten layar berubah saat scroll | Berganti saldo ↔ kartu "9:41" saat scroll | Tidak ada — ambang = pilihan implementasi | Low |
| 3 | Homepage | "What Fathom Finance Plus enables" | "Ridicously Exclusive" (typo situs) | Ditulis persis seperti tampil | Tidak ada — typo dipertahankan | Low |
| 4 | Homepage | FAQ | "What is Fathom Finance Plus Business?" 2×, jawaban berbeda | Keduanya dirender | Tidak ada — tidak dideduplikasi | Low |
| 5 | Homepage + /ridex | Angka | 3% vs up to 7% APY; $2,000 → 1% vs tier volume; 30,000 vs 30,000+ | Semua dirender kedua sisi | Tidak ada — tidak direkonsiliasi | Low |
| 6 | Homepage | FAQ | Model accordion vs tampil semua tidak tercatat | Semua jawaban tampil sekaligus | Tidak ada — model tidak terverifikasi | Low |
| 7 | Semua | Gambar | Mockup ponsel, kantong uang, kartu metal, ikon sosial | Placeholder berlabel | Tidak ada — gambar asli tidak dipakai | Low |
| 8 | Semua | Interaksi | Get the APP, Join, video, link footer — efek tidak teramati | Semua data-dead | Tidak ada — efek BELUM TERAMATI | Low |
| 9 | Semua | Animasi | Hanya saldo berdetak + layar ponsel saat scroll | Keduanya diimplementasikan | Tidak ada | Low |
| 10 | Semua | Responsif | Hanya desktop teramati | Tidak diklaim | Tidak ada | Low |
