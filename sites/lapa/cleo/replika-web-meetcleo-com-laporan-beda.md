# Laporan Beda — Replika 1:1 Northstack Prime

- **URL:** https://northstackprime.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh; observasi di Environment 2)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md, bagian #106 "TERAMATI PENUH (Environment 2)")

## Ringkasan

- Build mereplika homepage + halaman New Releases sebagai dua view terpisah dalam satu file.
- Semua teks disalin verbatim dari laporan inspeksi. Tidak ada teks yang dikarang.
- Foto dan video asli diganti panel deskriptif (lihat "Perbedaan representasi" di bawah) — build ini tidak memakai aset eksternal sama sekali.

## Perbedaan representasi (foto/video → panel)

1. Hero "Northstack Prime makes money better": langit berawan biru-abu gelap asli diganti gradasi abu-biru gelap (panel warna deskriptif). Teks hero, "Scroll", dan panah bawah bertitik direplika.
2. Layar loading: outline pill putih yang menggambar dirinya sendiri direplika sebagai animasi SVG stroke (menggambar progresif, lalu overlay memudar) — durasi animasi tidak dicatat di laporan, jadi durasi di build adalah representasi, bukan nilai teramati.
3. Scene chat padang hijau: foto padang (rumput hijau, pohon, langit biru pucat, tiga orang kecil) diganti panel hijau terang; mock-up smartphone putih dan chat direplika sebagai teks; chat berubah (bubble muncul bertahap) saat scroll — sesuai perilaku yang teramati.
4. "TALK THERAPY FOR YOUR WALLET": video-player asli direplika sebagai panel dengan mock-up phone; bubble chat muncul bertahap saat scroll; kontrol "Play video", slider "Seek video", "Unmute video" ditampilkan tapi tidak berfungsi (tidak dipakai saat observasi — data-dead). Frame gradasi peach/krem kosong di antara status chat dicatat di spek, tidak direplika sebagai frame terpisah.
5. Foto "Northstack Prime gets to know you": foto dua wanita (piggyback) dan foto kepala berambut keriting diganti panel deskriptif; panel gradasi hijau-mint direplika sebagai panel hijau-mint kosong — tanpa gambar atau teks, sesuai laporan.
6. Area video-player di "Let Northstack Prime's machine learning conquer your machine spending.": isi video tidak dideskripsikan di laporan — direplika sebagai panel dengan catatan deskriptif; tidak ada isi video yang dikarang.
7. Panel video oranye "FALL '26": direplika sebagai panel gradasi oranye/coral statis dengan "5% · $250", "3% · $175", "every payday" — sesuai frame statis yang teramati; panel ini TIDAK dibuat jalan (apakah videonya jalan BELUM TERAMATI).
8. "Smart mind, smart mouth.": frame video (smartphone terbaring miring di latar cokelat hangat) diganti panel deskriptif; panel krem kanan + teks + tombol "Get Northstack Prime" direplika.
9. Foto latar tab produk: hutan dan danau (Save), close-up mata dan dahi (Northstack Prime Card*), dua pria muda (Debt) diganti catatan deskriptif di bawah tiap panel — foto tidak direplika sebagai gambar.
10. Foto review (headshot melingkar kecil) tidak direplika — kartu review menampilkan bintang, kutipan, nama, dan toko saja.
11. Foto kartu video "How Northstack Prime Works" / "Building Northstack Prime's Memory" diganti panel deskriptif; kartu "How Northstack Prime Works" menaut ke URL YouTube asli yang terverifikasi (https://northstackprime.example).
12. Gambar "QR Code" di CTA penutup diganti panel deskriptif (kode QR tidak di-scan saat observasi).
13. Foto-foto di halaman New Releases (mock-up phone Pay Later, gambar blog) diganti panel deskriptif; mock-up phone Pay Later direplika sebagai panel phone dengan nav bawah "Spend / Plan / Ask Northstack Prime / Save / Request" dan baris pill "FAQs".
14. Video hero New Releases: direplika sebagai panel dengan pill "Oh hey, it's you" + kontrol; autoplay disimulasikan — kontrol berubah "Play video" → "Pause video" dan slider "Seek video" maju 3 → 14.8, sesuai yang teramati. Nilai seek 3 dan 14.8 adalah nilai yang tertangkap di laporan.
15. Strip carousel New Releases: 3 tombol pill ("View Save³ with Northstack Prime.", "View Meet Northstack Prime Pay Later.¹", "View Invest² with Northstack Prime.") masing-masing diulang 10 kali di struktur halaman (rendering infinite-loop) — di build di-generate dari array JS dengan 3 label verbatim, diulang 10×.
16. Reveal blur-ke-tajam heading "Split up with credit cards.": direplika dengan filter blur yang hilang saat heading masuk viewport (IntersectionObserver) — durasi transisi di build adalah representasi, bukan nilai teramati.
17. Header: pill gelap di atas, pill terang/transparan + pill nav tengah hilang setelah scroll — direplika dengan class "scrolled" saat scroll > 120px (ambang scroll adalah representasi; laporan hanya mencatat pill tengah menghilang setelah scroll ke bawah).
18. Banner cookie: ditampilkan terbuka dan sticky di bawah layar, persis seperti saat observasi; tombol "OK" / "Do not sell or share my personal information" / "Show details" tidak berfungsi (tidak diklik saat observasi — data-dead).
19. Dialog "Legal disclaimers": direplika sebagai dialog yang dibuka dari tombol "See legal disclaimers" dan ditutup tombol "×" — sesuai yang dilakukan saat observasi.
20. Navigasi antar view: tombol "Learn more" di bawah "FALL '26 NEW RELEASES" berpindah ke view New Releases; logo header "Northstack Prime" kembali ke view homepage. Ini representasi navigasi antar halaman; di situs asli keduanya adalah halaman terpisah.

## Yang TIDAK direplika sebagai konten (sesuai laporan)

- Paragraf kolom kiri "Money talks. Northstack Prime talks back." yang sebagian tertutup banner cookie — tidak dikarang; hanya artikel "Talk about money, not numbers." yang direplika.
- Baris tampilan teks yang penempatannya tidak terverifikasi di screenshot ("Let Northstack Prime's machine learning work its magic..." + paragrafnya; kutipan Jasmine P. / "Verified Northstack Prime User"; harga Northstack Prime Plus $14.99/mo / Northstack Prime Builder $29.99/mo; "Yes! Northstack Prime connects to over 11,000 financial institutions...") — TIDAK dimasukkan ke seksi manapun; dicatat di spek §12.
- Isi dialog "Get the app" — tidak dibuka saat observasi; tombol ditampilkan data-dead.
- Isi dropdown "Products" / "About" dan link "Learn" — tidak dibuka; ditampilkan data-dead.
- Tujuan 5 link sosial footer hanya-ikon — tidak diidentifikasi di laporan; ditampilkan tanpa tautan tujuan.
- Emoji di chat ("My finances are hot garbage 🗑️🔥", "You say this every Sunday 🙂") adalah isi chat asli dari laporan — disalin verbatim di spek dan build, bukan hiasan tambahan.

## Diskrepansi internal (dicatat kedua sisi, tidak dikoreksi)

- Dialog legal-disclaimers memakai cicilan 63 USD dan total 260 USD (bagian-bagiannya dijumlahkan jadi 259 USD); footnote 1 New Releases memakai cicilan $62.50 dan total "$257.50".
- Kalimat suku bunga dialog menampilkan "effective as of [today's date]" dan menghilangkan angka bunga Pro/Builder ("2.95% APY (Pro/Builder tiers)"); footnote 5 New Releases memberikan "2.91% interest, 2.95% APY (Pro/Builder tiers), effective as of September 17, 2026".
- Footnote 1 footer terpotong di "Direct Deposit banking servi…" di footer; kalimat lengkapnya hanya tersedia sebagai kalimat setara di footnote 4 New Releases.

## Catatan observasi Environment 1 (arsip, bukan konten situs)

- Di Environment 1 situs ini terblokir Cloudflare Turnstile ("Just a moment...", "Performing security verification", Ray ID pertama "a607247d2d530f98"); checkbox "Verify you are human" diklik berkali-kali tapi selalu reset ke checkbox kosong dengan Ray ID baru; tidak ada konten situs yang tercapai. Di Environment 2 cek Turnstile TIDAK MUNCUL sama sekali dan situs langsung termuat. Seluruh isi spek, prompt, dan build ini berasal dari observasi Environment 2 saja.

## Verifikasi sendiri

- §8A identik byte-per-byte spek↔prompt final (prompt dirakit dengan `cat` dari file spek). Summary: "Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen." — cocok dengan jumlah baris Status (8 Terverifikasi / 7 BELUM TERAMATI). Semua sel durasi = "tidak tercatat".
- `node --check` pada JS inline index.html: LOLOS.
- Nol kode hex, nol rgba/rgb, nol nama font di keempat file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik). Satu-satunya yang cocok pola hex di file .md adalah "#106" (nomor situs di teks prosa), bukan kode warna.
- Verbatim spot-check 218 string terhadap laporan (speks + build): 215 lolos langsung; 3 "miss" awal adalah false alarm skrip cek (regex penghapus tag menelan isi JS di antara `<` dan `>` — label carousel "View Save³ with Northstack Prime." / "View Meet Northstack Prime Pay Later.¹" / "View Invest² with Northstack Prime." terkonfirmasi ada di file mentah build, baris 694, di-generate 10× oleh JS).
- Hitungan: 5 kartu review (5 nama + 5 App Store + 1 Play Store), 9 kartu news, 4 FAQ, 8 kartu blog, 5 footnote New Releases, 5 paragraf dialog legal-disclaimers — semua ada di spek dan build.
- Baris tampilan teks yang tidak terverifikasi penempatannya ($14.99/mo, $29.99/mo, Jasmine P., "11,000 financial institutions") terkonfirmasi TIDAK ADA di build — hanya di spek §12.
