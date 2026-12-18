# Laporan Beda — ClearLedger Lab

- **URL:** https://clearledgerlab.example
- **JENIS SITUS:** Company profile / landing page (SaaS AI — homepage panjang + halaman Platform)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://clearledgerlab.example) sebagai view utama: header krem pucat (logo "ClearLedger Lab" + nav + "Request a demo"), hero (label "YOUR AI OPERATING SYSTEM" + heading + body + 2 tombol + "TRUSTED BY THE WORLD'S MOST AMBITIOUS COMPANIES"), seksi "Your industry's AI operating system." (+ tombol "Explore industries"), 6 kartu industri, pita outcome (2.3× / 67% / 31% / 90%), seksi logo ("Trusted by operators across the world's most complex industries"), seksi Platform (label "PLATFORM" + heading + 3 paragraf body + 4 langkah), strip keamanan (01 SOC 2 / 02 ISO 27001 / 03 GDPR + "Learn more about security"), testimoni ("Global Head of Operations, Aerospace Leader"), seksi News (3 artikel + "View all news"), CTA final, footer (3 kolom + "© 2026 ClearLedger Lab TECHNOLOGIES" + "LINKEDIN"), dan banner cookie kanan bawah.
- Build juga mereplika HALAMAN KEDUA "Platform" (https://clearledgerlab.example) sebagai view terpisah dalam satu file: label "PLATFORM", heading "The AI OS for real-world operations", body identik, ilustrasi isometrik berlapis dengan label samping ("STRATEGIC COMMAND", "EXECUTION HUB", "GOVERNANCE LOGIC", "WORKFLOW LOGIC", "DATA INTAKE", "01–05"), langkah 01–04, strip keamanan, penutup "The future is knowledge-native." + "Request a demo", footer, dan banner cookie.
- §8A spek ↔ prompt final: IDENTIK (5 Terverifikasi / 10 BELUM TERAMATI, 15 baris).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna deskriptif; font hanya serif/sans-serif generik).
- Durasi terukur dari inspeksi terminal: judul hero 1200 ms cubic-bezier(.22,1,.36,1), stagger 150 ms. Durasi lain masih "tidak tercatat".

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Heading hero + body | Fade/slide in kata demi kata saat load | Kata-kata heading dan body dianimasikan masuk satu per satu saat load (JS) | Sesuai aslinya. |
| 2 | Ilustrasi Platform | Tumpukan isometrik biru gelap dari lapisan transparan, merakit berlapis-lapis saat load; label samping STRATEGIC COMMAND, EXECUTION HUB, GOVERNANCE LOGIC, WORKFLOW LOGIC, DATA INTAKE, 01–05; logo produk kecil (SAP, Box, sebagian terbaca) | Lapisan digambar sebagai panel miring (CSS transform) yang muncul berlapis-lapis saat load; label samping ditampilkan verbatim; logo produk kecil diganti panel deskriptif "[logo produk — gambar, sebagian terbaca: SAP, Box]" | Tanpa aset eksternal; tidak ada logo yang dikarang. |
| 3 | Foto kartu industri | Tiap kartu industri dengan foto | Panel deskriptif "[foto: …]" per kartu (deskripsi isi foto tidak tercatat di laporan) | Foto asli tidak bisa dipakai ulang; tidak ada deskripsi yang dikarang. |
| 4 | Logo "Trusted by" | Logo hanya gambar, nama perusahaan tidak terbaca | Baris teks "TRUSTED BY THE WORLD'S MOST AMBITIOUS COMPANIES" + panel deskriptif "[logo perusahaan — gambar]" (dua tempat) | Tidak ada nama perusahaan yang dikarang. |
| 5 | Dropdown "Industries" | Terbuka saat hover, berisi 6 industri dengan ikon kecil | Dropdown terbuka saat hover (CSS), 6 item dengan mark kecil | Sesuai aslinya. |
| 6 | Banner cookie | Kotak cokelat gelap/hitam kanan bawah, heading "COOKIES", teks, tombol "Got it"; tampil di kedua halaman; tidak diklik | Banner ditampilkan persis di kanan bawah pada kedua view; tombol "Got it" data-dead | Tidak diklik saat observasi, jadi tidak ada efek yang dibuat. |
| 7 | Kontradiksi angka | Testimoni 40% vs pita outcome 67% | Kedua angka ditampilkan di tempatnya masing-masing | Tidak direkonsiliasi. |
| 8 | Angka outcome | 2.3× / 67% / 31% / 90% tanpa periode, sampel, atau sumber | Ditampilkan persis tanpa tambahan periode/sumber | Tidak ada keterangan yang ditambah. |
| 9 | Tombol dan link | "Request a demo", "Explore the platform", "Explore industries", "Learn more about security", "View all news", judul artikel News, nav "Industries"/"Security"/"About"/"News", link footer — efek kliknya BELUM TERAMATI | Semua tombol/link tersebut data-dead, kecuali nav "Platform" yang mengganti view (teramati) | Tidak ada alur yang dikarang. |
| 10 | Footer halaman Platform | Tidak dicatat terpisah di laporan; diasumsikan sama seperti homepage | Footer yang sama dipakai di kedua view | Dicatat di spek §12 sebagai belum pasti. |
| 11 | Judul tab | Homepage "This is the industrial world, reengineered for the frontier \| ClearLedger Lab"; Platform "The AI OS for real-world operations \| ClearLedger Lab" | Judul tab tidak masuk build (hanya heading view) | Sesuai instruksi. |
| 12 | Warna | Header krem pucat, body biru navy gelap, heading putih serif tipis, body abu biru pucat, banner cookie cokelat gelap/hitam | Nama warna deskriptif saja (cream, navy, white, lightsteelblue, darkslategrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA harga — tidak ada harga di mana pun di situs asli.
- TIDAK ADA form — tidak ada form di situs asli.
- TIDAK ADA FAQ — tidak ada FAQ di situs asli.
- TIDAK ADA nama perusahaan pada logo "Trusted by" — hanya gambar, tidak terbaca.
- TIDAK ADA isi halaman lain yang disebut di nav/footer (Security, About, News, Careers, Terms of Service, Cookie Policy, per industri) — tidak dibuka saat observasi; link-nya data-dead.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
- TIDAK ADA periode/sampel/sumber untuk angka pita outcome.
