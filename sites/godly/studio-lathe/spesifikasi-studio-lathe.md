# SPESIFIKASI REPLIKA — Papertrail Plus

- URL: https://papertrailplus.example
- JENIS SITUS: Studio desain & pengembangan — Papertrail Plus (satu layar, indeks proyek)
- Tanggal observasi: 27 Nov 2026 (16:15–16:20 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Papertrail Plus
- URL: https://papertrailplus.example (tidak ada redirect)
- Judul tab homepage: "Papertrail Plus — Design & Development" (dari teks halaman)
- Bahasa: Inggris.
- Jenis: studio desain & pengembangan; homepage adalah satu layar indeks proyek.

## §2. PETA SITUS

- /pricing → 404; H1 "Page not found"; template 404 generik Netlify yang sama dengan keempat sub-path lainnya: copy "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site." + baris panduan dukungan Netlify. TIDAK ada konten pricing.
- /about → 404; H1 "Page not found"; template 404 generik Netlify yang sama. TIDAK ada konten about.
- /blog → 404; H1 "Page not found"; template 404 generik Netlify yang sama. TIDAK ada konten blog.
- /contact → 404; H1 "Page not found"; template 404 generik Netlify yang sama. TIDAK ada konten contact.
- /careers → 404; H1 "Page not found"; template 404 generik Netlify yang sama. TIDAK ada konten careers.

## §3. PALET WARNA

- Kuning terang penuh viewport saat first load, memudar menjadi krem/kuning pucat; daftar yang di-scroll menjadi abu-abu sangat pucat, kecuali baris terdekat kursor yang hitam pekat dengan tag berbentuk pil berkotak.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; daftar proyek berupa baris teks kecil dengan nama proyek, kolaborator, tag, dan marker "◾".

## §5. LAYOUT UMUM

- Header: "Papertrail Plus" / "Design & Development" / "Information".
- Homepage adalah satu layar: header + indeks proyek 25 baris + footer.
- Footer: "hello@papertrailplus.example" / "+61.(2)432.338.417" / "Twitter, Are.na, Instagram".
- TIDAK ADA H1 di homepage — jangan bangun h1 di index.
- Keadaan kuning terang penuh viewport saat first load/reload memudar menjadi krem/kuning pucat — dibangun sebagai panel statis kuning-ke-krem + anotasi bahwa keadaan ini TIDAK terverifikasi sebagai loader (tidak ada kata atau spinner yang terlihat).
- Setelah scroll, daftar tampil abu-abu sangat pucat, hampir tidak terbaca, kecuali satu baris yang paling dekat dengan kursor yang tampil hitam pekat dengan tag berbentuk pil berkotak (terlihat untuk "NON Wines" dan kemudian "Flavedo & Albedo"); dalam tampilan menetap tanpa scroll setelah reload, ke-25 baris tampil hitam pekat — dibangun sebagai daftar hitam pekat yang sudah menetap + anotasi yang menjelaskan keadaan saat scroll. Saat scroll ke bawah header keluar dari tampilan; saat scroll kembali ke atas header muncul lagi.
- TIDAK ada loader. TIDAK ada cookie dialog.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Panel kuning-ke-krem (lihat §5) + anotasi.
2. Header: "Papertrail Plus" / "Design & Development" / "Information".
3. Indeks proyek — 25 baris, masing-masing dengan nama proyek + kolaborator + tag + marker "◾":
   1. "ZETR with Nightjar" — "DIGITAL", "IDENTITY"
   2. "United States Study Centre with Nightjar" — "DIGITAL", "IDENTITY"
   3. "ESR with Nightjar" — "DIGITAL", "IDENTITY"
   4. "Archer Office with Primary Works" — "DEVELOPMENT", "DIGITAL"
   5. "Graphic Services with GS and Decimal" — "DEVELOPMENT", "DIGITAL"
   6. "CRI with Moniker" — "DEVELOPMENT", "DIGITAL"
   7. "Fred Home" — "DEVELOPMENT", "DIGITAL"
   8. "Six Degrees Architects with Cam Norris" — "DEVELOPMENT", "DIGITAL"
   9. "Tomas Sabbatucci" — "DEVELOPMENT", "DIGITAL"
   10. "RE with Adam Vella" — "DEVELOPMENT", "DIGITAL"
   11. "Flavedo & Albedo" — "DEVELOPMENT", "DIGITAL", "E-COMMERCE"
   12. "Ebb Dunedin with MAUD" — "DEVELOPMENT", "DIGITAL", "E-COMMERCE"
   13. "NON Wines with TCYK" — "DEVELOPMENT", "DIGITAL", "E-COMMERCE"
   14. "Eym Naturals" — "DEVELOPMENT", "DIGITAL", "E-COMMERCE"
   15. "Bower Building Group" — "DEVELOPMENT", "DIGITAL", "IDENTITY"
   16. "Composition by Office Elias with OCLH" — "DEVELOPMENT", "DIGITAL"
   17. "OFG Architects with OCLH" — "DEVELOPMENT", "DIGITAL"
   18. "CC Babcoq" — "DEVELOPMENT", "DIGITAL", "IDENTITY"
   19. "James Tolich" — "DEVELOPMENT", "DIGITAL"
   20. "Sydney Dance Company with MAUD" — "DIGITAL"
   21. "Making Art Public with MAUD + Public Office" — "DIGITAL"
   22. "Angela Jessup with OCLH" — "DEVELOPMENT", "DIGITAL"
   23. "Rushi" — "DEVELOPMENT", "DIGITAL", "IDENTITY"
   24. "Lofi Wines" — "DEVELOPMENT", "DIGITAL"
   25. "SĀR Studio with MAUD + Public Office" — "DIGITAL"
   (Catatan: daftar di atas ditulis dari daftar isi halaman yang tercantum di laporan; setiap baris menampilkan marker "◾".)
4. Footer: "hello@papertrailplus.example" / "+61.(2)432.338.417" / "Twitter, Are.na, Instagram".

/pricing, /about, /blog, /contact, /careers (template 404 generik Netlify yang sama persis):
- H1 "Page not found".
- Copy: "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."
- Baris panduan dukungan Netlify.
- TIDAK ada konten pricing/about/blog/contact/careers.

## §7. HARGA & STATISTIK

- TIDAK ada harga di situs ini.
- TIDAK ada statistik di situs ini.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage tampil kuning terang saat first load, lalu memudar ke krem/kuning pucat | Load | Saat first load, halaman tampil kuning terang penuh viewport; setelah beberapa detik memudar menjadi krem/kuning pucat | splash all 1.25s cubic-bezier(.77,0,.18,1) (.splash, background #ff0; .hidden opacity 0) | Terverifikasi |
| 2 | Daftar proyek berubah warna saat scroll | Scroll | Saat scroll ke bawah, daftar proyek berubah menjadi abu-abu sangat pucat, kecuali baris yang paling dekat dengan kursor yang tampil hitam pekat dengan tag berbentuk pil berkotak | baris all .5s cubic-bezier(.23,1,.32,1); hover non-hover opacity .05, hovered 1; list opacity .85s | Terverifikasi |
| 3 | Daftar proyek di homepage | Load | Daftar 25 baris proyek dengan kolaborator dan tag terlihat di homepage | baris all .5s cubic-bezier(.23,1,.32,1) (.project-list) | Terverifikasi |
| 4 | Header "Papertrail Plus" / "Design & Development" / "Information" | Load | Header dengan "Papertrail Plus" / "Design & Development" / "Information" terlihat di atas homepage | nav-wrapper position:absolute (bukan sticky/fixed) | Terverifikasi |
| 5 | Footer kontak homepage | Load | Footer dengan "hello@papertrailplus.example" / "+61.(2)432.338.417" / "Twitter, Are.na, Instagram" terlihat di homepage | Tidak ditiming | Terverifikasi |
| 6 | Tautan header / footer (Information, Twitter, Are.na, Instagram) | Klik | Tautan header dan footer tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan nav/footer all .35s cubic-bezier(.77,0,.18,1); hover opacity .35 | BELUM terverifikasi |
| 7 | Baris proyek (kolaborator/tag) dapat diklik | Klik | Baris-baris proyek tidak diklik — tujuan dan perilakunya tidak terverifikasi | overlay transform .85s cubic-bezier(.77,0,.18,1) (.project-overlay, translate3d(0,100vh,0)) | BELUM terverifikasi |
| 8 | Tombol / tautan di halaman 404 | Klik | Tautan di halaman 404 tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | "◾" marker di setiap baris proyek | Load | Setiap baris proyek menampilkan marker "◾" di ujung baris | baris all .5s cubic-bezier(.23,1,.32,1) (marker di dalam baris) | Terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader yang terlihat (keadaan kuning terang di awal TIDAK terverifikasi sebagai loader — tidak ada kata atau spinner yang terlihat) | 0 'loader' di HTML mentah (splash #ff0 bukan loader — tanpa teks/spinner) | TIDAK ada |
| 11 | Cookie dialog | Load | Tidak ada cookie dialog yang muncul di kunjungan ini | 0 'cookie' di HTML mentah | TIDAK ada |
| 12 | Animasi / gerakan lain | Load | Tidak ada gerakan lain yang terlihat selain perubahan warna kuning dan perubahan warna daftar saat scroll | tidak ada animasi lain di CSS homepage (fade .5s; rotate 2.5s tidak dipakai di homepage) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Keadaan kuning terang penuh viewport saat first load/reload memudar menjadi krem/kuning pucat setelah beberapa detik.
- Saat scroll ke bawah, daftar proyek berubah menjadi abu-abu sangat pucat, kecuali baris yang paling dekat dengan kursor yang tampil hitam pekat dengan tag berbentuk pil berkotak.
- Tidak ada gerakan carousel, animasi, atau pergerakan lain yang terlihat.
- Semua tautan header/footer dan baris proyek TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan baris tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader atau cookie dialog.
- Tidak ada H1 di homepage.
- Tidak ada konten pricing/about/blog/contact/careers (semuanya 404 Netlify yang identik).
- Tidak ada harga atau statistik.
- Tidak ada gambar di homepage.

## §12. YANG BELUM PASTI

- Keadaan kuning terang di awal TIDAK terverifikasi sebagai loader — tidak ada kata atau spinner yang terlihat.
- Kolaborator/tag tiap baris proyek ditulis dari teks halaman yang tercantum di laporan; baris yang tidak tercantum lengkap dibangun hanya dengan nama + marker + anotasi.
- Tidak ada literal "USD" di situs ini; tidak ada harga yang dikonversi.
