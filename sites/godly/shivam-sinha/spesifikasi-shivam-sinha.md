# SPESIFIKASI REPLIKA — Loom Works Group

- URL: https://loomworksgroup.example
- JENIS SITUS: Portofolio pribadi — Loom Works Group, Designer, Creative Coder, & Thinker
- Tanggal observasi: 27 Nov 2026 (15:48–15:49 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Loom Works Group
- URL: https://loomworksgroup.example (tidak ada redirect)
- Judul tab homepage: "Loom Works Group — Graphic Designer"
- Judul tab /about: "Information — Loom Works Group — Graphic Designer"
- Bahasa: Inggris.
- Jenis: portofolio pribadi satu layar, latar swirl berwarna di atas dasar gelap.

## §2. PETA SITUS

- /pricing → menampilkan konten homepage (redirect/fallback ke homepage), dibangun sebagai konten homepage + anotasi.
- /about → termuat dengan konten sendiri (empat paragraf Info + tautan-tautan, lihat §6). H1 yang terekstraksi hanyalah H1 situs — dibangun dengan H1 situs saja, TIDAK ada h1 "Information" yang diinventarisasi.
- /blog → menampilkan konten homepage (redirect/fallback), dibangun sebagai konten homepage + anotasi.
- /contact → menampilkan konten homepage (redirect/fallback), dibangun sebagai konten homepage + anotasi.
- /careers → menampilkan konten homepage (redirect/fallback), dibangun sebagai konten homepage + anotasi.

## §3. PALET WARNA

- Latar gelap dengan swirl/gradient berwarna (ungu, biru, magenta, oranye perkiraan visual) yang berubah antar view.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 besar empat baris: "Loom Works Group Designer, Creative Coder, & Thinker."; H2 "Currently a Designer at Field&Form".

## §5. LAYOUT UMUM

- TIDAK ada announcement bar. TIDAK ada loader atau spinner.
- Homepage satu layar penuh: panel swirl/gradient (CSS, tanpa <img> dan tanpa video) menutupi latar, H1 di tengah, H2 di bawahnya, "©2026" di kanan atas.
- TIDAK ada blok footer — hanya "©2026" di kanan atas.
- Header: tidak ada header navigasi yang terlihat di homepage.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu layar):
1. Panel swirl/gradient berwarna di atas dasar gelap (CSS gradient, diacak sedikit saat load) + anotasi bahwa latar berubah antar view.
2. H1 "Loom Works Group Designer, Creative Coder, & Thinker." (empat baris).
3. H2 "Currently a Designer at Field&Form" ("Field&Form" adalah tautan, tidak diklik).
4. "©2026" di kanan atas.

/about (konten sendiri):
1. H1 situs "Loom Works Group Designer, Creative Coder, & Thinker." (satu-satunya H1 yang terekstraksi).
2. Empat paragraf Info, dikutip lengkap dari laporan observasi:
   - "Hello, I'm Loom Works Group, a designer and creative coder with a passion for design and technology."
   - "I'm currently a Designer at Field&Form, working with great digital products. I was previously a designer at Octavo, working with Team Varley and Osric."
   - "I graduated from the Harlow School of Design, New York, with double honors and a BFA in Communication Design. My past experiences include Bramble, Orchard Computing, The Westbrook School, and NCU, working in various design capacities."
   - "I am most interested in the intersection of design and technology, helping create tools and experiences to pragmatically alleviate anxiety and humanize technology and design."
   Anotasi: paragraf terakhir terpotong di screenshot pada kata "alleviate"; lanjutannya dikutip dari page text yang terekstraksi di tampilan yang sama.
3. Tautan-tautan: Field&Form, Octavo, Varley, Osric, Harlow School of Design, Bramble, Orchard Computing, The Westbrook School, NCU, Email, Resume, Linkedup, Shotfolio, Portboard, Instaframe.

Sub-page /pricing, /blog, /contact, /careers: konten homepage (H1 + H2 + "©2026" + panel swirl) + anotasi redirect/fallback.

## §7. HARGA & STATISTIK

- TIDAK ada harga yang terverifikasi di mana pun.
- TIDAK ada statistik yang terverifikasi di mana pun.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage tampil sebagai satu layar dengan swirl berwarna | Load | Homepage tampil sebagai satu layar penuh dengan latar swirl/gradient berwarna di atas dasar gelap; swirl berubah antar view | latar canvas full-screen position:fixed (JS/WebGL); 0 @keyframes/animasi di CSS | Terverifikasi |
| 2 | H1 tampil empat baris: nama, peran, dan "Thinker." | Load | H1 "Loom Works Group Designer, Creative Coder, & Thinker." tampil empat baris di atas swirl | H1 38px (32px ≥1920px); tidak ada animasi H1 di CSS | Terverifikasi |
| 3 | Baris "Currently a Designer at Field&Form" terlihat | Load | Di bawah H1 tampil H2 "Currently a Designer at Field&Form" | H2 38px (32px ≥1920px); tidak ada animasi H2 di CSS | Terverifikasi |
| 4 | "©2026" tampil di kanan atas, tanpa blok footer | Load | Tidak ada blok footer; hanya "©2026" di kanan atas | tidak ada animasi di CSS | Terverifikasi |
| 5 | Sub-page tampil sebagai konten homepage | Load | Sub-page /pricing, /blog, /contact, dan /careers menampilkan konten homepage (redirect/fallback ke homepage) | redirect/fallback di JS (framework situs statis); tidak ada durasi transisi halaman di CSS | Terverifikasi |
| 6 | Halaman /about menampilkan empat paragraf Info dan tautan-tautan | Load | Halaman /about menampilkan empat paragraf Info dan tautan Field&Form, Octavo, Varley, Osric, Harlow School of Design, Bramble, Orchard Computing, The Westbrook School, NCU, Email, Resume, Linkedup, Shotfolio, Portboard, Instaframe | tidak ada animasi di CSS | Terverifikasi |
| 7 | Tautan-tautan di /about | Klik | Tautan-tautan di /about tidak diklik — tujuan dan perilakunya tidak terverifikasi | underline tautan width .3s ease; color .25s ease | BELUM terverifikasi |
| 8 | Tautan "Work", "Information", "Linkedup", "Instaframe" di homepage | Klik | Tautan-tautan di homepage tidak diklik — tujuan dan perilakunya tidak terverifikasi | underline tautan width .3s ease; color .25s ease | BELUM terverifikasi |
| 9 | Tautan "Field&Form" di H2 homepage | Klik | Tautan "Field&Form" di H2 homepage tidak diklik — tujuannya tidak terverifikasi | underline tautan width .3s ease; color .25s ease | BELUM terverifikasi |
| 10 | Animasi swirl / gerakan latar | Load | Tidak ada animasi yang terverifikasi — latar swirl berubah antar view tetapi durasi dan gerakannya tidak terverifikasi | 0 @keyframes/animasi di CSS; swirl digerakkan JS (canvas), durasi tidak ada di CSS/HTML | BELUM terverifikasi |
| 11 | Form kontak / newsletter | Klik | Tidak ada form kontak atau newsletter yang terlihat | 0 <form> di HTML mentah | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen loader di HTML mentah ('loader' hanya id script-loader framework) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Latar swirl berubah antar view; durasi dan gerakan animasinya tidak terverifikasi — dibangun sebagai gradient CSS yang diacak sedikit saat load + anotasi.
- Tautan "Field&Form" di H2 homepage dan tautan-tautan di /about TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada blok footer (hanya "©2026" di kanan atas).
- Tidak ada harga, statistik, form, loader, atau spinner.
- Tidak ada konten pricing/plan di /pricing, tidak ada lowongan di /careers (keduanya fallback ke homepage).

## §12. YANG BELUM PASTI

- Paragraf terakhir Info di /about terpotong di screenshot pada kata "alleviate"; lanjutannya dikutip dari page text yang terekstraksi di tampilan yang sama.
- Durasi dan gerakan animasi swirl tidak terverifikasi.
- Mekanisme redirect/fallback sub-page (server atau client-side) tidak diverifikasi.
