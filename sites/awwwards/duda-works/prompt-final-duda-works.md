Bangun ulang website Nolan Reyes 86 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau ““memperbaiki”” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Nolan Reyes 86

- URL: https://nolanreyes86.example
- Jenis situs: Portfolio — Staff Product Designer (Nolan Reyes 86, São Paulo)
- Tanggal observasi: 27 Nov 2026 (04:58–05:32 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah; /pricing, /about, /blog, /contact dan /careers masing-masing dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Nolan Reyes 86 (nolanreyes86.example)
- URL: https://nolanreyes86.example
- Jenis situs: Portfolio — Staff Product Designer
- Tanggal observasi: 27 Nov 2026 (04:58–05:32 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage = satu galeri foto interaktif full-screen. /about TERMUAT. /pricing, /blog, /contact, /careers 404 Vercel putih polos yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 Vercel (“This page doesn’t exist”) |
| About | /about | Termuat |
| Blog | /blog | 404 Vercel (identik) |
| Contact | /contact | 404 Vercel (identik) |
| Careers | /careers | 404 Vercel (identik) |

- Header: fixed di atas, teks putih di atas hitam — kiri “Nolan Reyes 86”, tengah “Projects” dan “About”, kanan “LinkedIn ↗” (TIDAK diklik). Strip Awwwards putih vertikal fixed di tepi tengah-kiri, bertuliskan “W.” di atas dan “Honors” ditulis vertikal di bawahnya. Tidak ada navigasi, search, cart, sign-in atau tombol call-to-action lain.
- Dialog cookie: TIDAK ADA di titik mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam murni | #000000 | Latar homepage dan About |
| Putih / off-white | #FFFFFF / #F2F0EC | Teks, strip Awwwards |
| Abu-abu-putih | #CCCCCC | Teks “DRAG TO EXPLORE”, teks sekunder |
| Oranye-merah | #D94F2B | “and Wander” italic di About |
| Kuning cerah, merah-oranye, merah, biru | — | Warna tile galeri yang jenuh |

## §4. TIPOGRAFI

- Header dan “DRAG TO EXPLORE”: sans-serif kecil yang bersih.
- About: heading utama serif sangat besar (“Design, Art” off-white + “and Wander” serif italic oranye-merah).
- Tidak ada heading display besar di homepage.

## §5. LAYOUT UMUM

- Homepage: satu lapangan tile gambar persegi panjang yang tersebar dan bertumpuk di atas latar hitam murni, setiap tile miring pada sudut kecil yang berbeda, beberapa terpotong oleh tepi viewport.
- About: latar hitam, teks putih/abu-abu, daftar pengalaman tiga kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage: Header → Interactive photo gallery (satu-satunya section; TIDAK ADA heading, section, atau footer lain).
About: Header → “Design, Art and Wander” → Nolan Reyes 86 / São Paulo → Intro → Daftar pengalaman (6 baris) → ruang hitam kosong.
404: “This page doesn’t exist” → teks → “404 NOT_FOUND” → “VIEW DOCUMENTATION” / “COPY DEBUG PROMPT”.

## §7. PER SECTION

### Homepage — Interactive photo gallery (full-screen)
- TIDAK ADA heading hero konvensional, paragraf pengantar, daftar section atau footer.
- Satu-satunya teks: “DRAG TO EXPLORE”, kapital kecil, berjarak lebar, abu-abu-putih, berpusat di bawah.
- Tile gambar (set kecil yang sama BERULANG saat field di-pan):
  - Wanita pirang tersenyum, atasan putih, latar oranye, memegang objek berbentuk kunci oranye (tile tengah/terbesar, juga berulang di tepi kiri)
  - Pisang kuning dengan kaki dan wajah seperti burung di atas latar merah (berulang dalam dua orientasi)
  - Tangan kuning memegang outline kartu di atas kuning cerah
  - Turbin angin berlatar langit biru (berulang)
  - Anak kecil berbaju kotak-kotak dipegang dewasa berrajut mustard
  - Bintang/geometri 3D hitam berkilau di atas hitam
  - Anjing cokelat di atas latar abu-abu pucat
  - Orang berambut kepang memegang kartu hijau (tepi bawah)
- TIDAK ADA caption, judul proyek, tanggal, harga atau angka uang di mana pun di homepage.
- Gambar hanya menjadi terlihat setelah scroll pertama (29 gambar pending saat load pertama, 31 setelah reload, 33 decoded setelah scroll) — replika tampilkan gambar langsung + catatan.
- Scrolling ke bawah sekitar Nolan Reyes 86 layar TIDAK mengungkapkan section, heading, blok teks atau footer baru — scroll meng-pan field galeri yang sama ke atas; scroll kembali ke atas mengembalikan ke susunan awal; TIDAK ADA akhir halaman/footer yang tercapai.

### About — /about (judul “About | Nolan Reyes 86”)
- Latar hitam, teks putih/abu-abu, header yang sama + strip putih “W. / Honors” yang sama di tepi kiri.
- Heading utama sangat besar: “Design, Art and Wander” — “Design, Art” serif off-white, “and Wander” serif italic oranye-merah.
- Di bawahnya: heading “Nolan Reyes 86”, “São Paulo, Brasil”, foto potret berlabel “Nolan Reyes 86”, tautan “WhatsApp” dan “Email” (TIDAK diklik).
- Teks pengantar diringkas — Staff Product Designer dengan pengalaman 14+ tahun mengubah masalah yang ambigu dan berisiko tinggi menjadi produk, mengkhususkan diri membawa produk dari 0→1, termasuk memimpin strategi/desain 0→1 untuk platform kredit energi Liora dan mendesain ulang dompet digital Creditas.
- Logo “C” Creditas hijau kecil muncul inline di samping “Creditas” di daftar pengalaman (teks saja).
- Daftar pengalaman (baris tiga kolom: tanggal kiri, peran tengah, deskripsi kanan):
  - 2025–2026 — “Founding Designer @ Liora Energia” — memimpin strategi/desain 0→1 platform, mengubah regulasi kredit energi yang kompleks menjadi landing page dan produk.
  - 2023–2024 — “Staff Product Designer @ Medway” — memimpin pembuatan DoctoDoc, marketplace karier medis dengan data pekerjaan transparan dan review rumah sakit crowdsourced, dari konsep hingga launch.
  - 2021–2023 — “Founding Designer @ Melvi” — mendirikan praktik desain dan memimpin pengembangan dari nol aplikasi untuk menemukan/mengelola perawatan medis, plus platform web dan landing page akuisisi klien.
  - 2021–2021 — “Staff Product Designer @ Creditas” — menyusun redesain dompet digital aplikasi, menyatukan rekening giro, kartu kredit dan benefit fleksibel menjadi satu ekosistem pembayaran.
  - 2020–2021 — “Staff Product Designer @ iFood” — kepemimpinan teknis aplikasi Delivery Partners, memberi kurir visibilitas ke metrik yang memengaruhi standing mereka dan menetapkan standar desain di seluruh produk logistik.
  - 2019–2020 — “Founding Designer @ Loft” — membangun area desain dari nol, memimpin desain/pengembangan platform yang memungkinkan broker real-estate mengelola negosiasi secara mandiri, plus produk inti.
- Scrolling About ke bawah TIDAK mengungkapkan section, footer, blok kontak atau tautan sosial lebih lanjut; halaman berakhir di ruang hitam kosong setelah Loft. TIDAK ADA harga atau angka uang di About.

### 404 (404.html — template yang sama untuk /pricing /blog /contact /careers)
- Halaman putih polos bergaya Vercel, tanpa header atau branding Nolan Reyes 86.
- Heading: “This page doesn’t exist”; teks: “It may have been moved, removed, or never existed.”; “404 NOT_FOUND”; tautan/tombol footer “VIEW DOCUMENTATION” dan “COPY DEBUG PROMPT”.
- Keempat 404 tetap di URL yang diminta dengan trailing slash, tanpa redirect ke homepage.
- TIDAK ADA harga atau konten pricing/blog/contact/lowongan.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scroll-pan galeri mengikuti scroll | Scroll | Field galeri yang sama ter-pan ke atas mengikuti input scroll segera; baris baru tile yang sama masuk ke tampilan, baris sebelumnya terpotong | tidak tercatat | Terverifikasi |
| 2 | Kursor kustom bundar putih | Hover di atas tile potret tengah | Kursor bundar putih dengan glyph drag/hand kecil muncul di atas tile potret tengah | 0.2s ease (opacity), 0.25s ease (background/border) — .custom-cursor | Terverifikasi |
| 3 | Gambar tile hanya terlihat setelah scroll pertama | Scroll pertama | 29 gambar pending saat load pertama, 31 setelah reload, 33 decoded setelah scroll pertama | tidak tercatat | Terverifikasi |
| 4 | Drag-to-explore dengan mouse | Drag | TIDAK diuji — hanya scroll-pan yang diamati; drag dengan mouse tidak dicoba | tidak tercatat | BELUM terverifikasi |
| 5 | Hover effect lain | Hover | Tidak ada efek hover lain yang diuji atau teramati | 0.4s ease (box-shadow, filter — .mwg_effect107 .media:hover) | BELUM terverifikasi |
| 6 | Loader / splash / intro | Page load | TIDAK ADA loader, splash, progress bar atau intro — halaman hampir sepenuhnya hitam dengan hanya header yang terlihat saat load | tidak tercatat | TIDAK ada |
| 7 | Carousel / auto-play / slideshow | Page load | TIDAK ADA carousel, auto-play atau slideshow yang teramati | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (14 tag <video>, 1 src unik liora-sphere-cover.mp4); durasi klip tidak tercatat | TIDAK ada |
| 8 | Footer / akhir halaman | Scroll | TIDAK ADA akhir halaman/footer yang tercapai setelah scroll sekitar Nolan Reyes 86 layar | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://nolanreyes86.example — dicek terminal 27 Nov 2026, homepage 58.034 byte, CSS 0 file eksternal, 1 blok <style> inline 12.140 karakter.
- Font: "Aeonik Pro" (otf: fonts/aeonik-pro-regular.otf; tanpa woff2 di HTML mentah).
- Warna token: --bg #060403, --text #fff, --text-dim rgba(255, 255, 255, 0.62), --border rgba(255, 255, 255, 0.1), --border-strong rgba(255, 255, 255, 0.28).
- Prompt box / elemen utama: tidak ada form/prompt box; elemen utama galeri .mwg_effect107 (100dvh; tile .media 14vw x 14vw, border-radius 8px, box-shadow 0 18px 36px rgba(0, 0, 0, 0.5)); header fixed .site-header (padding 24px clamp(20px, 6vw, 71px), min-height 78px).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | View-transition hero image (klik tile ke halaman proyek) | 0.6s | cubic-bezier(0.22, 1, 0.36, 1) | inline <style> (::view-transition-group(project-hero-image)) |
  | Tile hover (.media:hover: box-shadow, filter) | 0.4s | ease | inline <style> |
  | Nav dropdown mobile (<720px: max-height, opacity) | 0.35s / 0.25s | ease | inline <style> (nav[aria-label="Primary"]) |
  | Tautan nav / LinkedIn (warna) | 0.3s | ease | inline <style> (.nav-links a, .linkedin-link) |
  | Kursor kustom (.custom-cursor: opacity; background, border) | 0.2s / 0.25s | ease | inline <style> |
  | Ikon kursor media / label "Soon" (opacity) | 0.2s | ease | inline <style> |
  | Overlay transisi halaman (.transition-overlay, opacity) | 0.45s | ease | inline <style> |
  | Video tile | autoplay + muted + loop + playsInline (14 tag, 1 src unik) | — | HTML mentah |
- Layout & mobile: tile 14vw x 14vw desktop; 200x200px pada 501–1400px; 64x64px <=500px; breakpoint 500/720/1400px; header grid 1fr auto auto (<720px) / 1fr auto 1fr (>=720px); H1: tidak ada tag <h1> di HTML mentah; prefers-reduced-motion: tidak ada (0 aturan); tidak ada @keyframes di CSS.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal (seluruh CSS di 1 blok <style> inline); durasi scroll-pan galeri (digerakkan JS/scroll, tanpa durasi waktu di CSS); durasi drag-to-explore (tidak ada nilai di CSS); durasi loader (tidak ada loader di situs).
- Temuan: HTML mentah berisi 14 tag <video> (1 src unik liora-landing/media/liora-sphere-cover.mp4, autoplay muted loop playsInline) — tile galeri mencakup video autoplay, BERBEDA dari observasi browser yang mencatat tile sebagai gambar (29 gambar pending saat load, 33 decoded setelah scroll pertama). Status §8A baris 7 TIDAK diubah (tetap "TIDAK ada"); perlu verifikasi ulang.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout. Tidak ada form di situs.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Perilaku tablet/mobile BELUM terverifikasi — jangan ditebak.

## §11. YANG TIDAK ADA

- Tidak ada heading hero, section, atau footer di homepage.
- Tidak ada caption, judul proyek, tanggal, harga atau angka uang di homepage maupun About.
- Tidak ada loader, dialog cookie, search, cart, atau sign-in.

## §12. YANG BELUM PASTI

- Durasi animasi TIDAK tercatat — tidak ada durasi yang dapat ditiming dari tampilan diam dan langkah scroll.
- Request ID halaman 404 TIDAK direplikasi di build (hanya dicatat di sini): /pricing “pdx1::2rh2n-1795745688416-7f35afa37967”, /blog “pdx1::fvk4n-1795745835936-28e524ba37e8”, /contact “pdx1::b5fl9-1795745860626-c9bba1ab3686”, /careers “pdx1::fvk4n-1795746010556-b9aec73fa9c3”.
- Drag-to-explore dengan mouse TIDAK diuji — hanya scroll-pan yang diamati.
- Tujuan tautan yang tidak diklik (Projects, About, LinkedIn, WhatsApp, Email, VIEW DOCUMENTATION, COPY DEBUG PROMPT) tidak diperiksa.
- Tidak ada rute selain homepage dan kelima path yang diperiksa.
