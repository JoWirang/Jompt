# Spesifikasi — The PixelDrift Plus (Batch 198)

## Informasi situs
- Nomor: #987
- Situs: The PixelDrift Plus — pixeldriftplus.example
- Sumber: the gallery
- Judul tab: "The PixelDrift Plus" (semua 6 halaman).
- Lingkungan observasi: Environment 1.
- Redirect: /pricing, /about, /blog, /contact, /careers SEMUA redirect ke homepage pixeldriftplus.example

## Struktur halaman
- index.html: homepage satu halaman (one-page); level heading TIDAK terverifikasi — semua judul dibangun sebagai teks biasa + panel catatan, BUKAN heading. pricing.html / about.html / blog.html / contact.html / careers.html: hero homepage yang sama + panel catatan redirect.
- Jumlah H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.

## Isi homepage
- Sampul krem gaya scrapbook: label "TSBI™ / ISSUE 001 / SUMMER 2026", "SAPPHICS SPOTS REVIEWED: 7", "LAST UPDATED: JULY 2026", judul besar "THE PixelDrift Plus™"; tiket pink "PORTO LUME COAST SUMMER 2026" + "0326"; tag "VERIFIED PixelDrift Plus HOTSPOT"; foto koktail miring + catatan "LOOKING FOR: * GOOD DRINKS * MORE WOMEN * DANCE FLOORS * LOW EX RISK"; tombol "Tonight's assignment"; label "SUBMIT" kanan atas. Tanpa menu navigasi konvensional.
- Intro diringkas: investigasi berkelanjutan untuk menemukan bar PixelDrift Plus, ruang, dan malam keluar di Porto Lume, dari riset lapangan, informasi komunitas, dan vermouth.
- Judul seksi (teks biasa, bukan heading): "THE INDEX", "KNOW A PixelDrift Plus BAR/EVENT WE SHOULD KNOW ABOUT?", "ABOUT THE RESEARCHER:" + "Hi, I'm Mira."
- 7 entri peringkat dengan SKOR (BUKAN harga): 01 SUGAR VELVET 99 CAMPUS @pixeldriftplus; 02 LUNA BONITA 98 GRID DISTRICT @pixeldriftplus; 03 HARBOUR BAR 95 GRID DISTRICT @pixeldriftplus; 04 INTERNATIONAL LESBIANS PORTO LUME 96 @pixeldriftplus; 05 QUEER PADDLE 97 @pixeldriftplus; 06 ROSE CORNER 82 GRID DISTRICT @pixeldriftplus.bcn; 07 LA FIORELLA 80 HILLSIDE @pixeldriftplus. "*Ranked by our highly qualified team of sapphics (me)".
- "END OF REPORT." / "For now." / "Follow us on Instagram!" (tanpa handle).
- Strip berulang "DESIGNED BY STUDIOMIRA.EXAMPLE" — dibangun sebagai strip teks statis + catatan (gerakannya TIDAK terobservasi berubah).
- Seputar researcher diringkas: Mira membuat indeks ini untuk membantu women-loving women menemukan tempat merasa di rumah dan bertemu orang, dan mengundang laporan hidden gems. Seputar submission diringkas: mengundang riset lapangan dan rekomendasi komunitas, menyebut community spotlights, Bar School, meme, dan update queer Porto Lume.
- TANPA harga/produk/testimoni/kontak/cookie banner. 0 video, 0 iframe. Blank putih transien saat load pertama, lalu termuat normal.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA redirect ke homepage; yang terlihat di atas adalah hero homepage yang sama. Tidak ada konten pricing/about/blog/contact/careers yang distinct, tidak ada 404 atau error.

## §8A — Durasi dan easing animasi (10 baris; filled 9/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (0 `<img>` di HTML mentah; konten di-render JS, gambar terlihat di browser) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (0 `<h1>` di HTML mentah; level heading tidak terverifikasi di listing) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Loader (CSS viewer) | 1,5 detik infinite (loader) (terukur di CSS viewer page-builder) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi dot-anim (CSS viewer) | 2,4 detik infinite (terukur di CSS viewer page-builder) | steps(1) (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS viewer) | 0,2 detik (terukur di CSS, tersering) | ease-out (terukur di CSS, tersering) | Terverifikasi |
| 9 | Strip marquee "DESIGNED BY STUDIOMIRA.EXAMPLE" | tidak tercatat (gerak strip tidak terobservasi berubah, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 9/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 0 `<img>`, 0 `<h1>`, 0 `<iframe>` di HTML mentah — konten situs di-render JS (page-builder), sehingga teks dan gambar tidak ada di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Terminal: OK parsial — CSS yang diambil adalah stylesheet viewer page-builder generik (183.976 karakter), bukan CSS khusus situs; nilai animasi di §8A berasal dari stylesheet viewer itu. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Dua nilai "TBD" di listing untuk entri 04 (INTERNATIONAL LESBIANS PORTO LUME) dan 05 (QUEER PADDLE) berdampingan dengan skor 96 dan 97 yang terlihat besar di layar — dicatat; skor yang dibangun adalah yang terlihat.
- Level heading tidak terverifikasi di listing (elemen tercatat sebagai teks generik) — semua judul dibangun sebagai teks biasa + panel catatan.
- Strip "DESIGNED BY STUDIOMIRA.EXAMPLE" tampak seperti marquee, tetapi gerakannya tidak terobservasi berubah antar screenshot — dibangun sebagai strip statis + catatan.
- Blank putih transien saat load pertama (homepage, /pricing, /blog) — bukan gagal permanen; setelah termuat tidak ada blank area, gambar rusak, atau error.
