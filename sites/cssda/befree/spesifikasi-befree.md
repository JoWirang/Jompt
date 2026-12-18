# Spesifikasi — Northbound Group (batch 255, #1272, CSSDA)

- URL: https://northboundgroup.example (juga https://northboundgroup.example dan https://northboundgroup.example — semuanya gagal DNS di browser).
- Judul tab: "northboundgroup.example" (beranda dan sub-halaman); "northboundgroup.example" (varian www). Tab menampilkan chrome-error://chromewebdata/.
- Build ini adalah build halaman catatan error (error-page note build), mengikuti preseden b239 natoco dan b242 mednso.

## §1 Struktur halaman
- `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — keenamnya halaman error Chrome yang sama (H1 "This site can't be reached", "northboundgroup.example's DNS address could not be found. Diagnosing the problem.", kode "DNS_PROBE_FINISHED_NXDOMAIN", tombol biru "Reload").
- /pricing dicoba sebagai https://northboundgroup.example — kode yang ditampilkan pada percobaan itu "DNS_PROBE_STARTED" (dibangun di pricing.html).
- /about, /blog, /contact, /careers tidak dicoba secara terpisah (kegagalan domain root sudah menentukan hasilnya); masing-masing dibangun sebagai halaman error yang sama + panel catatan.

## §2 Header & footer
- Tidak ada header, footer, widget chat, atau badge — halaman error tidak memuatnya.

## §3 Hero & bagian beranda
- Tidak ada heading, navigasi, teks hero, produk, layanan, atau harga Northbound Group yang terlihat — tidak ada halaman Northbound Group yang dimuat.
- Satu-satunya heading yang terlihat adalah H1 halaman error Chrome "This site can't be reached".

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- Semua halaman: H1 "This site can't be reached".
- Tidak ada heading Northbound Group level mana pun (H1/H2/H3/H4) yang terlihat.

## §5 Formulir
- Tidak ada formulir. Hanya tombol biru "Reload" (tidak memuat ulang situs apa pun).

## §6 Harga
- Tidak ada harga yang terlihat — tidak ada konten produk atau pricing yang dimuat.
- Literal "USD" ×0 di HTML mentah.

## §7 Testimoni
- Tidak ada testimoni yang terlihat; tidak ada nama.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Halaman error DNS (statis, tanpa animasi — halaman error langsung tampil, terverifikasi di browser) | tidak berlaku (halaman error statis, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | 0 `<video>` di halaman error (0 video, terverifikasi di browser) | tidak berlaku (0 video di halaman error, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 3 | 0 `<iframe>` di halaman error | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Reload" biru (tombol statis; tidak memuat ulang situs apa pun) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Header (tidak ada header di halaman error, terverifikasi di browser) | tidak berlaku (tidak ada header) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | Loader/splash (tidak ada loader di halaman error, terverifikasi di browser) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Kode error "DNS_PROBE_FINISHED_NXDOMAIN" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion (tidak ada CSS situs yang berlaku — halaman error browser) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Ikon dokumen error (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | Judul tab "northboundgroup.example" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 8/20.

## §9 Media
- Video: 0 di halaman error (browser). Iframe: 0 di halaman error (browser). Gambar: 0 `<img>` di build.
- Seluruh viewport adalah halaman error Chrome: halaman putih dengan ikon dokumen, heading, teks DNS, kode error, dan tombol "Reload" biru.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- KANDIDAT WHOLESALE-REPLACEMENT: domain northboundgroup.example tidak ter-resolve dari browser/jaringan ini di kedua environment (Environment 1 dan Environment 2) — setiap percobaan (https://northboundgroup.example https://northboundgroup.example klik dari hasil Bing, Reload, tunggu 30 detik, https://northboundgroup.example percobaan ulang environment kedua) mendarat di halaman error DNS Chrome yang sama. Ini kegagalan DNS, BUKAN bot check, sign-in wall, atau 404 situs, dan TIDAK membuktikan situs tidak ada.
- TEMUAN TERMINAL (berbeda dari observasi browser, menunggu Moy): curl terminal 30 Nov 2026 BERHASIL me-resolve northboundgroup.example — homepage 318.758 byte, judul "Northbound Group – официальный сайт интернет-магазина одежды, обуви и аксессуаров", 3 file CSS Next.js (total 28.748 karakter), H1 mentah ×1 ("Интернет магазин одежды Northbound Group"), 3 `<video>` (loop + muted), 0 `<iframe>`. CSS mentah memuat keyframe swiper-preloader-spin 1s linear infinite. Nilai-nilai ini TIDAK dipakai untuk §8A karena build mengikuti observasi browser (halaman error), bukan situs live.
- Teks hasil pencarian Bing (BUKAN konten halaman Northbound Group): heading hasil "Northbound Group – официальный сайт интернет-магазина одежды, обуви и …" (H2 di Bing) — hanya teks hasil pencarian, tidak dibangun sebagai konten situs.
