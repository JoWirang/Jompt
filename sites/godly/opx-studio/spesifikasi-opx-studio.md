# SPESIFIKASI REPLIKA — Mateo Cruz House

- URL: https://mateocruzhouse.example
- JENIS SITUS: Portofolio studio desain — Mateo Cruz House
- Tanggal observasi: 27 Nov 2026 (15:48 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Mateo Cruz House
- URL: https://mateocruzhouse.example (tidak ada redirect)
- Judul tab homepage: "Mateo Cruz House Ltd — Create great."
- Bahasa: Inggris.
- Jenis: portofolio studio desain, hitam, image-led, daftar proyek besar.

## §2. PETA SITUS

- /pricing → halaman 404 polos putih: page text "404 - Not found", tautan "Mateo Cruz House", "Projects", "Studio", mark Mateo Cruz House besar di tengah; TIDAK ADA H1. Tidak ada pricing, harga, atau plan.
- /about → sama persis (404 polos, mark Mateo Cruz House, "404 - Not found", TIDAK ADA H1).
- /blog → sama persis.
- /contact → sama persis.
- /careers → sama persis.
- Kelima sub-page dibangun dengan mark Mateo Cruz House sebagai text art ("O" dan "X" di baris atas, karakter berbentuk "U" di bawahnya), teks "404 - Not found" dari page data + anotasi bahwa teks itu tidak terbaca jelas di screenshot.

## §3. PALET WARNA

- Homepage hitam pekat (latar #0A0A0A perkiraan visual), teks putih; footer hitam; halaman 404 putih polos dengan mark hitam.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; hero line "We invent, reinvigorate and transform brands." adalah H5 (bukan h1); judul proyek besar; teks kecil untuk label.

## §5. LAYOUT UMUM

- TIDAK ada announcement bar. TIDAK ada loader atau spinner.
- Header (tetap terlihat): "Projects" di kiri atas dan "Studio" di kanan atas, keduanya abu-abu di atas hitam. Page data juga mencantumkan tautan bernama "Mateo Cruz House" — wordmark di tengah header tidak terbaca jelas di screenshot, dibangun sebagai tautan teks + anotasi.
- Hero: H5 "We invent, reinvigorate and transform brands." (teks putih di atas hitam); di bawahnya gambar proyek pertama mulai masuk ke viewport.
- Footer: teks "Mateo Cruz House A3, Studio 103 Design District 6 Soames Walk LondonSE10 0AX"; "Project enquiries: hello@mateocruzhouse.example Careers: hello@mateocruzhouse.example"; "Social Instagram"; "Create Great. Mateo Cruz House –© 2026"; di bawahnya wordmark "Mateo Cruz House" sangat besar yang terpotong di bawah viewport.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero: H5 "We invent, reinvigorate and transform brands." (BUKAN h1 — di halaman ini TIDAK ADA H1) + anotasi.
2. Daftar proyek (13 entri, masing-masing dengan panel gambar berlabel + nama proyek; 12 tautan "View case study" — laporan mencatat 12 tautan untuk 13 entri, dan entri mana yang tidak bertautan tidak terverifikasi, jadi kartu "Pause" sebagai entri terakhir dibangun tanpa tautan + anotasi):
   - "KB&Co" — gambar besar tangan memegang tablet yang menampilkan "kb&co".
   - "CÉ LA VI" — video player; gambar skyline.
   - "Foundry Æterna" — gambar gelap dengan huruf emas.
   - "Ophelia Wynne" — gambar potret.
   - "World Design Congress 2025" — gambar poster kuning/oranye; in-image copy "London 9—12 September 2025".
   - "Henry Smith Foundation" — gambar telepon; in-image copy "Elevate your impact".
   - "University of Leeds" — video player; gambar kolase.
   - "Trussell" — gambar tangan memegang kertas; in-image copy "Ending hunger together".
   - "Uncommon" — gambar anjing.
   - "Create great podcasts 1—18" — heading, dengan gambar podcast di bawahnya.
   - "Arup Annual Report 2023" — heading; in-image copy "Our year in numbers" dan "ARUP".
   - "Imperial Business School" — heading; in-image copy "Future you leads an industry that doesn't exist yet".
   - "Pause" — video player; gambar cangkir kopi (tanpa tautan "View case study", lihat anotasi di atas).
   Anotasi: copy dalam gambar di atas dilabeli sebagai in-image copy dan tidak diklaim sebagai teks halaman. Sebagian besar kata lain di dalam gambar proyek berukuran kecil atau terpotong di screenshot dan tidak dapat dibaca dengan andal, jadi tidak dilengkapi.
3. Footer (lihat §5).

Sub-page (kelimanya identik): halaman putih polos, header putih dengan tautan "Mateo Cruz House", "Projects", "Studio", mark "Mateo Cruz House" besar di tengah sebagai text art, page text "404 - Not found" + anotasi bahwa teks itu berasal dari page data dan tidak terbaca jelas di screenshot. TIDAK ADA H1 di halaman mana pun.

## §7. HARGA & STATISTIK

- TIDAK ada harga yang terverifikasi di mana pun.
- TIDAK ada statistik yang terverifikasi di mana pun.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero line tampil sebagai H5, bukan H1 | Load | Kalimat hero "We invent, reinvigorate and transform brands." tampil sebagai H5 di page data, BUKAN h1 — tidak ada H1 di halaman mana pun | 0 <h1> di HTML mentah (hero line adalah H5) | Terverifikasi |
| 2 | Gambar proyek besar bergerak naik saat scroll | Scroll | Gambar-gambar proyek besar bergerak ke atas saat halaman di-scroll dan masuk ke viewport dari bawah; tiga entri video player ("CÉ LA VI", "University of Leeds", "Pause") menampilkan frame diam yang berbeda antar screenshot | scroll-linked (tanpa durasi waktu); coverZoom 50 detik linear infinite; 3 <video> autoplay+loop+muted+playsInline di HTML mentah | Terverifikasi |
| 3 | Daftar proyek tampil dengan "View case study" | Scroll | Homepage menampilkan 13 entri proyek dengan gambar; 12 di antaranya bertautan "View case study" (KB&Co, CÉ LA VI, Foundry Æterna, Ophelia Wynne, World Design Congress 2025, Henry Smith Foundation, University of Leeds, Trussell, Uncommon, Create great podcasts 1—18, Arup Annual Report 2023, Imperial Business School, Pause — entri mana yang tidak bertautan tidak terverifikasi) | transisi umum all .2s linear / .3s ease di CSS tema; tidak ada animasi khusus daftar proyek | Terverifikasi |
| 4 | In-image copy tampil di dalam gambar proyek | Load | Copy dalam gambar terlihat di dalam gambar dan dilabeli sebagai in-image copy: "Elevate your impact" (Henry Smith Foundation), "Our year in numbers" dan "ARUP" (Arup), "Future you leads an industry that doesn't exist yet" (Imperial Business School), "Ending hunger together" (Trussell), "London 9—12 September 2025" (World Design Congress 2025) | tidak ada animasi in-image copy di CSS | Terverifikasi |
| 5 | Footer tampil dengan alamat dan email | Load | Footer menampilkan "Mateo Cruz House A3, Studio 103 Design District 6 Soames Walk LondonSE10 0AX", "Project enquiries: hello@mateocruzhouse.example Careers: hello@mateocruzhouse.example", "Social Instagram", dan "Create Great. Mateo Cruz House –© 2026" | tidak ada animasi footer di CSS | Terverifikasi |
| 6 | Sub-page tampil sebagai 404 dengan mark Mateo Cruz House besar di tengah | Load | Semua sub-page menampilkan halaman 404 polos putih dengan mark Mateo Cruz House besar di tengah; teks "404 - Not found" hanya dari page data, tidak terbaca jelas di screenshot | tidak ada animasi halaman 404 di CSS | Terverifikasi |
| 7 | Animasi/gerakan di homepage | Load | Tidak ada loader, animasi, atau gerakan dengan durasi terukur yang terlihat — hanya gambar proyek yang bergerak naik mengikuti scroll dan frame video player yang berbeda antar screenshot | coverZoom 50 detik linear infinite (gambar cover); gerakan scroll tanpa durasi waktu; nprogress-spinner .4s linear infinite | Terverifikasi |
| 8 | Tombol "View case study" (12 tautan) | Klik | Semua tautan "View case study" tidak diklik — tujuan dan isinya tidak terverifikasi | transisi umum all .2s linear; tidak ada animasi khusus tautan di CSS | BELUM terverifikasi |
| 9 | Tautan menu ("Projects", "Studio", "Mateo Cruz House") | Klik | Semua tautan menu tidak diklik — tujuan dan perilakunya tidak terverifikasi | navbar background-color .2s linear; tidak ada animasi khusus menu di CSS | BELUM terverifikasi |
| 10 | Tautan email footer dan Instagram | Klik | Tautan email footer (hello@mateocruzhouse.example, hello@mateocruzhouse.example) dan Instagram tidak diklik — tujuan dan perilakunya tidak terverifikasi | transisi umum .2s linear; tidak ada animasi khusus tautan footer di CSS | BELUM terverifikasi |
| 11 | Form newsletter / kontak | Klik | Tidak ada form newsletter atau kontak yang terlihat | 0 <form> dan 0 <input> di HTML mentah | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen page loader di HTML mentah (hanya preloader PhotoSwipe, donut-rotate 1 detik) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Gambar-gambar proyek besar bergerak naik mengikuti scroll; frame video player berbeda antar screenshot; tidak ada durasi atau timing yang diukur.
- Tiga entri adalah video player menurut page data ("CÉ LA VI", "University of Leeds", "Pause") — apakah videonya autoplay, bersuara, atau merespons interaksi tidak diuji di observasi.
- Semua tautan menu, "View case study", dan tautan footer TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada H1 di halaman mana pun (hero line adalah H5).
- Tidak ada harga, statistik, form, loader, atau spinner.
- Tidak ada konten pricing/plan di /pricing, tidak ada lowongan di /careers (keduanya 404).

## §12. YANG BELUM PASTI

- Teks "404 - Not found" pada sub-page hanya dari page data, tidak terbaca jelas di screenshot.
- Laporan mencatat 13 entri proyek tetapi hanya 12 tautan "View case study" — entri mana yang tidak bertautan tidak terverifikasi; kartu "Pause" dibangun tanpa tautan + anotasi.
- Copy dalam gambar ("Elevate your impact", "Our year in numbers", "ARUP", "Future you leads an industry that doesn't exist yet", "Ending hunger together", "London 9—12 September 2025") adalah in-image copy, bukan teks halaman.
- Kode pos footer ditulis sesuai page text ("SE10 0AX"); di screenshot font menampilkan angka nol dengan garis miring sehingga tampak "SE1Ø 0AX".
- Perilaku video player (autoplay, suara, interaksi) tidak diuji di observasi.
