# Prompt Final — Northbound Group (batch 255, #1272, CSSDA)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundgroup.example — dicek terminal 30 Nov 2026. PERHATIAN: curl terminal BERHASIL me-resolve domain ini (berbeda dari observasi browser).
- Homepage mentah: 318.758 byte; judul "Northbound Group – официальный сайт интернет-магазина одежды, обуви и аксессуаров"; 3 file CSS Next.js (/_next/static/css/1c3907553707d69c.css, 30d701fbc231d390.css, e3c87b699d695a95.css), total 28.748 karakter.
- HTML mentah: H1 ×1 ("Интернет магазин одежды Northbound Group"); 3 `<video>` (loop + muted, dengan poster); 0 `<iframe>`.
- CSS mentah: keyframe swiper-preloader-spin 1s linear infinite.
- Nilai-nilai terminal ini TIDAK dipakai untuk §8A: build mengikuti observasi browser (halaman error DNS di kedua environment), bukan situs live. Temuan mentah dicatat di §12 menunggu Moy.

## Struktur
- 6 halaman error Chrome yang identik (index, pricing, about, blog, contact, careers): halaman putih, ikon dokumen, H1 "This site can't be reached", teks "northboundgroup.example's DNS address could not be found. Diagnosing the problem.", kode "DNS_PROBE_FINISHED_NXDOMAIN", tombol biru "Reload".
- pricing.html menampilkan kode "DNS_PROBE_STARTED" (kode pada percobaan https://northboundgroup.example).
- about/blog/contact/careers: panel catatan bahwa path tidak dicoba terpisah (kegagalan domain root menentukan hasilnya).

## Beranda (urutan)
1. Halaman error Chrome saja — tidak ada header, footer, navigasi, hero, produk, atau harga Northbound Group.

## Sub-halaman
- Semua sub-halaman: halaman error DNS yang sama. Tidak ada konten pricing/about/blog/contact/careers yang dimuat.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Tidak ada konten Northbound Group yang dikarang. Tidak ada harga, testimoni, atau kontak. Situs ini kandidat wholesale-replacement.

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

## §12 Perbedaan dan catatan
- KANDIDAT WHOLESALE-REPLACEMENT: domain northboundgroup.example tidak ter-resolve dari browser/jaringan ini di kedua environment — setiap percobaan mendarat di halaman error DNS Chrome yang sama. Ini kegagalan DNS, BUKAN bot check, sign-in wall, atau 404 situs, dan TIDAK membuktikan situs tidak ada.
- TEMUAN TERMINAL (berbeda dari observasi browser, menunggu Moy): curl terminal 30 Nov 2026 BERHASIL me-resolve northboundgroup.example — homepage 318.758 byte, judul "Northbound Group – официальный сайт интернет-магазина одежды, обуви и аксессуаров", 3 file CSS Next.js (total 28.748 karakter), H1 mentah ×1 ("Интернет магазин одежды Northbound Group"), 3 `<video>` (loop + muted), 0 `<iframe>`. CSS mentah memuat keyframe swiper-preloader-spin 1s linear infinite. Nilai-nilai ini TIDAK dipakai untuk §8A karena build mengikuti observasi browser (halaman error), bukan situs live.
- Teks hasil pencarian Bing (BUKAN konten halaman Northbound Group): heading hasil "Northbound Group – официальный сайт интернет-магазина одежды, обуви и …" (H2 di Bing) — hanya teks hasil pencarian, tidak dibangun sebagai konten situs.
