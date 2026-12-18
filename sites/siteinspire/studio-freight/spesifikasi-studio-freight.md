# Spesifikasi — Camber Design Collective (#900, SiteInspire, batch 180)

Replika 1:1 homepage Camber Design Collective (https://camberdesigncollective.example) + 5 sub-halaman, dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Camber Design Collective — studio desain. Judul tab homepage: "Camber Design Collective".
- Homepage: nav (Home, Work, Info, News, Aeon, Contact) + indikator "• Home", H1 "Moving Missions Forward" (tetap di tengah), grid 20 tile proyek (hanya nama link struktur, tanpa tahun/kategori/tagline), bottom bar slim ("IG / LI", "Camber Design Collective", "©2026 / Terms").
- Sub-halaman: /contact LIVE (label "Inquire" + form + Links + Capabilities + FAQ collapsed); /pricing, /about, /blog, /careers 404 ("404", "BACK TO HOME →", gambar disc/cassette, "• Error").
- TIDAK ADA H2 di homepage. TIDAK ADA cookie banner. TIDAK ADA harga (form menanyakan budget, tanpa harga). TIDAK ADA testimoni. 0 video/iframe di semua halaman (browser).

## §2 Navigasi
- Header: Home, Work, Info, News, Aeon, Contact; indikator halaman di tengah atas ("• Home" di homepage, "• Error" di halaman 404).
- Bottom bar (fixed, di semua halaman): "IG / LI" kiri, "Camber Design Collective" tengah, "©2026 / Terms" kanan. TIDAK ADA email/alamat/telp di footer.

## §3 Homepage
- H1 (terlihat, level 1 di struktur): "Moving Missions Forward" — ditampilkan di struktur sebagai "MovingMissionsForward" dan diberi spasi secara visual.
- H2: tidak ada. Tidak ada level-2 heading di struktur homepage, dan tidak ada heading lain.
- Tidak ada paragraf panjang, tombol, label, atau statistik di homepage. Halaman selebihnya adalah grid gambar proyek tanpa label teks terlihat pada tile-nya; beberapa kata brand muncul di dalam gambar (misalnya "tabs", "Morph", "MAHOMES", "IRYS", "Brex", "la marzocco").
- 20 proyek (nama link di struktur homepage, dalam urutan struktur; bukan label teks di samping tile di screenshot): Esther, Battleface, Morph, Brex, zkPass, Irys, IYO, Tabs, Perplexity Comet, Argus Labs, Legend, Hyperbolic, Patrick Mahomes, Orderful, RRE, La Marzocco, Telemetric, Path Robotics, Psyop, Pelé Foundation. Tanpa tahun, kategori, atau tagline untuk proyek mana pun.
- Tile muncul progresif saat load/scroll dan bergeser posisi sedikit antar langkah — konsisten dengan reveal/parallax terkait scroll pada grid gambar; H1 tetap di tengah; nav atas dan bottom bar tetap di tempat. Tidak ada durasi yang diukur.
- Tile pending berupa persegi putih kosong hanya saat loading; tidak ada gambar yang pernah dilaporkan unavailable (0 unavailable di semua tampilan).

## §4 /pricing — 404
- Judul tab "Not found". TANPA H1/H2 di struktur atas. Atas menampilkan "404" dan, dengan huruf sangat besar, "BACK TO HOME →", di atas gambar hitam-putih disc/cassette (label gambar "Work Pre Footer"). Label navigasi tengah "• Error". Tidak ada copy intro.

## §5 /about — 404
- Identik bentuknya dengan §4: "404", "BACK TO HOME →" dengan gambar disc/cassette yang sama, "• Error" di navigasi. TANPA H1/H2, tanpa copy intro.

## §6 /blog — 404
- Identik bentuknya dengan §4 dan §5: "404", "BACK TO HOME →" dengan gambar yang sama, "• Error". TANPA H1/H2, tanpa copy intro.

## §7 /contact — LIVE
- Latar hitam. TANPA H1/H2 yang teridentifikasi di struktur atas; label atas "Inquire", diikuti form dengan field "Your name*", "Your email*", "Company name*", "Project description*", "What's your estimated budget?", "How did you find us?" dan tombol "Submit".
- Di kanan: "Links" — LinkedIn, Instagram, Twitter, Are.na, Vimeo — dan "Capabilities", dengan "Download (↓)" dan "View (↗)" di samping gambar line-art hitam-putih.
- Di bawah form: "FAQ", dengan heading collapsed "Job inquiries", "Press inquiries", "Collaboration inquiries", "Food recommendations", "Book recommendations", masing-masing ditandai "(+)". Konten halaman untuk item-item itu memberi alamat hello@camberdesigncollective.example (job inquiries), hello@camberdesigncollective.example (press inquiries), hello@camberdesigncollective.example (collaboration inquiries). Tidak ada jawaban yang tercatat untuk Food recommendations atau Book recommendations.

## §8 /careers — 404
- Identik bentuknya dengan §4–§6: "404", "BACK TO HOME →" dengan gambar yang sama, "• Error". TANPA H1/H2, tanpa copy intro.

## §9 Animasi & timing
- Tidak ada carousel dan tidak ada animated headline yang teramati; teks H1 tidak berubah.
- Tile muncul progresif saat load dan scroll (reveal/parallax terkait scroll); halaman 404 dan contact tidak menunjukkan gerakan di tampilan yang diobservasi. Tidak ada durasi yang diukur, tidak ada yang dinyatakan.
- Nilai CSS terukur (3 file Nuxt, total 44.825 karakter): TIDAK ADA @camberdesigncollective, TIDAK ADA animation shorthand. Transisi: opacity .1s, opacity .2s ease, transform .25s var(--ease-in-out-circ). Easing custom props --ease-* (termasuk --ease-in-out-circ cubic-bezier(.785,.135,.15,.86) dan keluarga ease lengkap).

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | .1s / .2s (terukur di CSS) | ease (untuk .2s; .1s tanpa easing tercatat) (terukur di CSS) | Terverifikasi |
| 2 | Transisi transform | .25s (terukur di CSS) | var(--ease-in-out-circ) cubic-bezier(.785,.135,.15,.86) (terukur di CSS) | Terverifikasi |
| 3 | Reveal/parallax grid saat scroll | reveal/parallax saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 4 | Easing vars --ease-* | tidak tercatat (daftar --ease-* terukur di CSS) | cubic-bezier(.785,.135,.15,.86) dst. (terukur di CSS, --ease-*) | Terverifikasi |
| 5 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 6 | 1 <img> di HTML mentah | 1 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 7 | 1 <iframe> di HTML mentah (GTM noscript saja) | 1 <iframe> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 8 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 9 | Grid tile muncul progresif saat load/scroll | muncul progresif, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 10 | H1 tetap di tengah, nav + bottom bar fixed | H1 tetap di tengah; nav + bottom bar fixed (terverifikasi observasi) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: 0 di semua halaman (browser). Iframe: 0 di semua halaman (browser).
- Gambar: grid 20 tile (panel berlabel); gambar disc/cassette di 404; line-art di /contact. Tile pending putih/kosong hanya saat loading.

## §11 Form & kontak
- Form /contact: Your name*, Your email*, Company name*, Project description*, What's your estimated budget?, How did you find us?, tombol Submit.
- Kontak: hello@camberdesigncollective.example (job inquiries), hello@camberdesigncollective.example (press inquiries), hello@camberdesigncollective.example (collaboration inquiries). TIDAK ADA alamat pos atau telp di mana pun. Footer hanya slim bar tanpa kontak.

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 1 &lt;iframe&gt; di HTML mentah = GTM noscript (display:none) vs 0 iframe di browser; (2) 1 &lt;img&gt; mentah (mark.png) vs 21 gambar browser di cek akhir (grid lazy-loaded); (3) 1 &lt;h1&gt; mentah = 1 H1 browser; (4) 0 &lt;video&gt; di kedua sisi.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7.
