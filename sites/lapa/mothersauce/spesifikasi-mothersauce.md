# SPESIFIKASI REPLIKA — Bramble Labs 83 (#812, Lapa, batch 163)

## 1. IDENTITAS
- Situs: Bramble Labs 83 — https://bramblelabs83.example
- Nomor: #812 (fase 2 Lapa)
- Folder: `lapa/Bramble Labs 83/`
- Judul tab homepage: "Bramble Labs 83"

## 2. RINGKASAN
Bramble Labs 83 adalah creative agency & production house berlatar hitam dengan wordmark pink ornamen besar. TANPA H1/H2 di mana pun dalam browser view — teks display "MOTHER SAUCE", "A Creative Agency & Production House", "For those who seek to reconnect to The Source". Splash "LOADING" singkat di load pertama dan setelah reload. Work grid hitam bergaris biru tipis ("DRAG TO EXPLORE") dengan 16 nama work; banyak sel grid hitam kosong. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 polos "Page not found". TIDAK ADA harga, statistik, testimoni, cookie banner, video, atau iframe.

## 3. STRUKTUR NAVIGASI
- Header: "CONNECT" di kanan atas; panel navigasi (saat terlihat): "CONNECT", "ABOUT", "WORK", "IG / BE / LN"; saat akhir kembali ke homepage panel menciut menjadi "+" dan "CONNECT".
- Footer: wordmark "MOTHER SAUCE" outline bercahaya besar; "DROP A LINE — hello@bramblelabs83.example"; "BACK TO TOP"; "ALL RIGHTS RESERVED (C) Bramble Labs 83 2025"; "site by ē𝔩๏ȳ̶̮̰̈́b".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): hitam #000, #12110d; putih #fff; abu #ddd, #222, #333, #ccc, #fafafa; pink/merah muda #d4415b, #ea384c; biru (garis grid, dari observasi); Webflow blue #3898ec, #0082f3.
- Font (terminal): "PP Mondwest", "Arimo", sans-serif.
- Ukuran teks: tidak tercatat di CSS (daftar font-size kosong — ukuran diatur via class Webflow/inline). Container max-width 940px. Breakpoint Webflow: 991/767/479 (max-width) + 768 (min-width). Radius: tidak tercatat di CSS. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): cubic-bezier(.455, .03, .515, .955) (13×), cubic-bezier(.215, .61, .355, 1) (6×), cubic-bezier(.25, .46, .45, .94) (3×), cubic-bezier(.86, 0, .07, 1) (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Splash "LOADING" singkat (preloader GSAP) di load pertama dan setelah reload.
2. Hero: latar hitam, wordmark "MOTHER SAUCE" pink ornamen besar di atas gambar metalik seperti kupu-kupu; "CONNECT" di kanan atas. Display text: "MOTHER SAUCE", "A Creative Agency & Production House", "For those who seek to reconnect to The Source".
3. Intro: kutipan pendek "We believe that art & artists are foundational and integral to the success of any creative or strategic process." Ringkasan: seni dan seniman disajikan sebagai fondasi pekerjaan kreatif dan strategis; agensi didukung hampir dua dekade pengalaman gabungan founder di digital/film, produksi foto dan video, strategi brand, creative direction, dan eksekusi experiential.
4. Transisi hitam panjang dengan garis vertikal biru tipis sebelum work grid.
5. Work grid: grid hitam bergaris biru tipis, instruksi "DRAG TO EXPLORE". 16 nama work (lihat §7), masing-masing SEKALI (di page text masing-masing terulang 12× — tidak diulang di build). Tile yang terlihat: tile Spotify "Find personalized Mixes for every moment.", tile "KAYALI" ungu, potret hitam-putih, wanita dengan kuda putih. Banyak sel grid hitam kosong.
6. Rentang hitam hampir kosong yang panjang antara work grid dan footer.
7. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mata uang apa pun. TIDAK ADA statistik. TIDAK ADA testimoni (tidak ada bagian testimoni atau nama personal di screenshot/page text).

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA (tidak ada heading element yang terekspos di browser view). H2s: TIDAK ADA.
- Display text: "MOTHER SAUCE", "A Creative Agency & Production House", "For those who seek to reconnect to The Source".
- Work (16 nama, masing-masing dibangun SEKALI): "OUIE", "TOPICALS", "BEAUTY OF JOSEON - SEPHORA", "THE NEXT WAVE", "TATCHA", "SPOTIFY", "KAYALI", "HENNESSY", "JULIETTE GROUP", "ICE STUDIOS", "BEAUTY OF JOSEON - DAY DEW", "AMIKA: X ELLIS IN BROOKLYN", "BEAUTY OF JOSEON - BUSY GIRL", "BEAUTY OF JOSEON - BUSY GIRL IRL ACTIVATION", "AMIKA SMOOTH OVER", "BUCI NYFW SS '25".
- Loading: splash "LOADING" singkat di load pertama dan setelah reload; setelah reload tampilan tetap di footer (posisi scroll dipertahankan). Di work grid, hanya 3–4 gambar HTML dilaporkan decoded per langkah scroll; 1 gambar dilaporkan pending di observasi pertama, lalu 0 pending dan 0 unavailable setelahnya. Banyak sel grid hitam kosong (bagian desain).
- Animasi/gerakan: teks intro fade-in baris demi baris dari abu-abu ke putih saat scroll; work grid bergeser horizontal saat scroll vertikal berlanjut; wordmark hero dan footer statis di screenshot. Transisi hitam panjang sebelum work grid hanya menunjukkan garis vertikal biru tipis.
- Reload: halaman reload berhasil dan menampilkan splash "LOADING" lagi; tampilan setelah reload tetap di footer.
- Cookie banner: TIDAK ADA — tidak ada teks/banner cookie yang teramati.
- Video/iframe: TIDAK ADA yang teramati.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Preloader LOADING | GSAP tlPreloader: logo fill 4s, logo scale 1.8s, preloader fade-out 1s | power1.inOut / power1.in | terverifikasi |
| 2 | Hero fade-in | GSAP hero-bg fade 1s (opacity 0→1, scale 0.93→1) | power1.out | terverifikasi |
| 3 | Hero footer lines | GSAP 0.4s, stagger 0.1 | power1.out | terverifikasi |
| 4 | Intro text fade | teks intro fade-in baris demi baris abu-abu→putih saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Work grid horizontal shift | grid bergeser horizontal saat scroll vertikal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Spin | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 7 | Transitions | transition all .3s; all .6s cubic-bezier(.86, 0, .07, 1); opacity .8s cubic-bezier(.25, .46, .45, .94) ada di CSS | cubic-bezier(.86, 0, .07, 1) / cubic-bezier(.25, .46, .45, .94) | terverifikasi |
| 8 | Gambar work grid | 3–4 gambar decoded per langkah scroll; 1 pending lalu 0 pending/0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | 0 gambar decoded, 0 pending, 0 unavailable di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Menu/nav toggle | timeline tlMenuOpen/tlLogoToggle ada di JS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Splash "LOADING" singkat di load (preloader GSAP; build menampilkan splash lalu menghilang).
- Navigasi "CONNECT" / "ABOUT" / "WORK" / "IG / BE / LN" (statis); panel menciut ke "+" dan "CONNECT".
- Work grid hitam bergaris biru dengan "DRAG TO EXPLORE" (scroll horizontal di build).
- "BACK TO TOP" (statis).
- TIDAK ADA cookie banner di build.

## 9. SUBPAGE
- /pricing — 404. H1 "Page not found"; H2s: none. Teks "The page you requested could not be found."; link "Go to Homepage". Halaman putih polos identik; tanpa navigasi, footer, cookie banner, harga, gambar, video, atau iframe.
- /about — 404. Sama persis dengan /pricing (H1 "Page not found", teks dan link yang sama).
- /blog — 404. Sama persis dengan /pricing.
- /contact — 404. Sama persis dengan /pricing.
- /careers — 404. Sama persis dengan /pricing.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Splash LOADING → hero → intro → transisi hitam → work grid → rentang hitam → footer. Semua sub-path 404 polos.

## 12. YANG BELUM PASTI
- 0 &lt;video&gt; di HTML mentah; 0 iframe; 0 "cookie"; 40 "loader" (kode GSAP preloader: `.preloader`, `tlPreloader`, `tlPreloaderM`); 0 "USD".
- 0 H1 di HTML mentah (konsisten dengan observasi browser).
- Nama work masing-masing terulang 12× di page text — build menampilkan masing-masing SEKALI.
- GSAP timelines lain di JS (tlAboutReveal, tlWorkIntro, tlWorkReveal, tlFooterReveal, tlHeroScroll, tlWCardLoop, tlMenuOpen, tlConnectOpen, tlLogoToggle) — durasi per timeline tidak dipetakan satu per satu; hanya durasi preloader/hero yang dikutip di §8A.
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 13.
