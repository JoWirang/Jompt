# Prompt Final — Ridgeline 50 (Batch 198)

## Informasi situs
- Nomor: #990
- Situs: Ridgeline 50 — ridgeline50.example
- Sumber: OnePageLove
- Judul tab: "Ridgeline 50®" (semua 6 halaman).
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect; kelima sub-halaman memuat 404 di URL masing-masing.

## Struktur halaman
- index.html: homepage hitam (layar pembuka hanya wordmark "Ridgeline 50®"; level heading TIDAK bisa ditentukan — 5 label seksi dibangun sebagai teks biasa + panel catatan, BUKAN heading). pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama (teks besar "— 404 — 404 —" di atas; H1 "404" HANYA dari listing + panel catatan).
- Jumlah H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Layar pembuka: halaman hitam penuh dengan wordmark besar putih bergaris "Ridgeline 50®" di tengah; logo pembuka tampak statis.
- 5 label seksi (teks biasa + panel catatan, BUKAN heading): "ONE - PEOPLE RULE" (01 / 05), "TWO - COPY BY DESIGN" (02 / 05), "THREE - BIG IDEAS ≠ BIG BUDGETS" (03 / 05), "FOUR - RESOURCEFULNESS BEATS TALENT" (04 / 05), "FIVE - TECHNOLOGY IS OUR TOOL, NOT OUR MASTER" (05 / 05).
- Teks manifesto tiap seksi DIRINGKAS: (1) studio people-led, kecil dan senior, bekerja dekat dengan klien, bukan menyerahkan pekerjaan ke bawah rantai; (2) design-led dan multidisiplin, copy tetap penting, penulis dan desainer bekerja bersama sejak awal, tanpa buzzword atau tambal sulam; (3) ide yang mudah dilupakan itu mahal berapa pun harganya, konsep kuat dan relevan harus didahulukan, produksi disesuaikan dengan anggaran realistis; (4) menentang bakat alami, resourcefulness, belajar, dan penguasaan sebagai jalannya, memakai topi sebagai gambar; (5) membahas pertandingan Go Lee Sedol vs AlphaGo 2016 dan langkah satu-dalam-10.000, teknologi dan AI harus mengangkat kerja kreatif sementara keputusan kreatif akhir tetap manusia.
- Gambar tengah per seksi (panel berlabel, 5 gambar, semua termuat): 1) orang tersenyum berambut keriting, kemeja pucat, latar turquoise; 2) screenshot artikel New York Times tentang bahasa marketing modern; 3) koin dime AS besar "LIBERTY" / "IN GOD WE TRUST"; 4) topi hitam di latar putih; 5) Lee Sedol di papan Go (pertandingan AlphaGo, bendera UK + Korea Selatan).
- Scroll-driven: teks berubah blur/abu → putih tajam, kata-kata berubah merah (seksi 1) / teal (seksi 2), gambar tengah berganti per seksi — durasi TIDAK diukur.
- Email di bawah: "hello@ridgeline50.example" dan "hello@ridgeline50.example" (tombol menurut listing). Label "Copy component" / "Copied" HANYA dari listing, tidak terlihat — dicatat di §12, tidak dibangun sebagai teks terlihat.
- Wordmark bawah terpotong tepi viewport — dibangun + catatan.
- TANPA nav/cookie banner/produk/harga/testimoni/alamat/telepon. 0 video, 0 iframe. Reload mempertahankan posisi scroll bawah.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 yang sama — halaman hitam, teks besar "— 404 — 404 —" di atas, area hitam kosong, 2 email yang sama, wordmark terpotong; heading "404" level 1 HANYA dari listing — dibangun sebagai H1 + panel catatan listing-only.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (8 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (0 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Loader | tidak tercatat (tidak ada loader teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi (Framer JS-driven) | tidak tercatat di CSS (Framer JS-driven; tidak ada @ridgeline50 di CSS) | tidak tercatat | Terverifikasi |
| 8 | Transition (inline style) | 0,12 detik (terukur di inline style, tersering) | linear (terukur di inline style, tersering) | Terverifikasi |
| 9 | Scroll-driven (teks + gambar per seksi) | terikat posisi scroll (teramati) + transition 0,12 detik linear terukur di inline style | linear (terukur di inline style) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK parsial. Homepage 145.826 byte; 1 file CSS eksternal hanya lenis.css (library smooth scroll, 513 byte); style situs di 5 blok `<style>` inline, total 101.978 karakter.
- Jumlah mentah: 0 `<video>`, 8 `<img>`, 0 `<h1>`, 0 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur: TIDAK ADA @ridgeline50 di CSS (situs Framer, animasi JS-driven); Lenis smooth scroll dipakai (library).
- Transition terukur (atribut inline style di HTML): opacity 0,12 detik linear + filter 0,12 detik linear (49 kali, tersering); opacity 0,7 detik ease (5 kali).
- Font: Inter, "Inter Display".
- Yang BELUM TERAMATI: durasi/easing animasi Framer (JS-driven, tidak ada di CSS); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 8 `<img>`, 0 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Label "Copy component" / "Copied" untuk tombol email HANYA dari listing, tidak terlihat di screenshot — dicatat, tidak dibangun sebagai teks terlihat.
- Level heading homepage tidak bisa ditentukan (listing tidak memberi level) — 5 label seksi dibangun sebagai teks biasa + panel catatan.
- Heading "404" di sub-halaman level 1 HANYA dari listing — dibangun sebagai H1 + panel catatan listing-only.
- Reload di homepage mempertahankan posisi scroll (bawah), bukan kembali ke atas.
