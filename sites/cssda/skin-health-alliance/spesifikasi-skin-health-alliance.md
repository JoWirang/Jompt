# Spesifikasi — Brightwell (batch 236, #1176)

Situs: https://brightwell.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://brightwell.example (redirect dari domain tanpa www). Judul: "Brightwell | Home".
- Modal persetujuan cookie consent plugin by Usercentrics ada di SETIAP halaman: heading h2 "This website uses cookies"; tab "Consent" (terpilih), "Details", "About"; kategori "Necessary" (tercentang, dinonaktifkan), "Preferences" (mati), "Statistics" (mati), "Marketing" (mati); tombol "Deny", "Allow selection", "Allow all". Modal tidak ada di listing pada pemuatan homepage pertama, muncul setelah scroll pertama; setelah reload langsung ada di atas, dan muncul langsung di setiap sub-halaman. Modal tetap menempel dan terpusat di viewport sepanjang scroll homepage dari atas ke footer dan di setiap sub-halaman. Modal TIDAK pernah ditutup. Halaman di belakangnya tetap bisa di-scroll normal, tetapi bagian tengah halaman terus tertutup modal.
- TIDAK ADA H1 di homepage — tidak ada di listing halaman dan tidak ada yang terlihat.
- Header putih: logo Brightwell di kiri atas; navigasi "Latest on Brightwell", "Know your Brightwell", "What we do", "Our partners", "Get accredited"; tombol hijau gelap "#BrightwellForSkin" di kanan atas.
- Hero: persegi kosong lavender/ungu besar di kiri (tidak ada gambar atau video yang terlihat diputar di screenshot, sebelum maupun sesudah reload) dan, di kanan, teks statistik besar: H3 "71%", "62%", "81%" (SEEN). Modal cookie menutupi bagian tengah hero.
- Ringkasan: Brightwell adalah organisasi akreditasi kesehatan kulit independen dan peninjau dermatologi; jutaan orang hidup dengan kondisi kulit, banyak yang tidak tahu harus ke mana, dan Brightwell bertujuan memberi informasi terpercaya yang ditinjau dermatolog dan membantu orang menemukan produk dan merek yang bisa dipercaya. Bagian selanjutnya merangkum temuan riset, artikel kulit terbaru, merek mitra/terakreditasi, psikodermatologi, dan kampanye #BrightwellForSkin.
- TANPA produk/layanan bernama dan TANPA harga di homepage. TANPA testimoni. Footer: "hello@brightwell.example", "+44 (0)20 0000 0146", "40 Meadow Green Lane, Ashbury AB1 2CD, United Kingdom", "© 2026 Brightwell", tautan "Privacy Policy", "Cookie Policy", "Terms of use".
- 1 iframe di listing; 0 elemen <video> di listing. Tombol "Play the video" terlihat di bagian #BrightwellForSkin, tetapi tidak ada elemen video yang terdaftar.
- Kelima sub-halaman mengembalikan bagian atas 404 yang identik (H1 listing-only "404", salinan "The page you are looking for does not exist." + tautan "Return home", judul tab kosong); secara visual teks 404 tertutup modal cookie, jadi dilaporkan listing-only.

## §2 Struktur halaman
- `index.html` — homepage (header + hero tanpa H1 + statistik 71%/62%/81% + temuan riset + artikel terbaru + mitra/terakreditasi + psikodermatologi + #BrightwellForSkin + "Follow us" + footer; modal cookie menempel di tengah).
- `pricing.html` — 404 (H1 listing-only "404" + "The page you are looking for does not exist." + "Return home"; judul tab kosong).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, hijau gelap #0a4533, lavender hero; token terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header putih: logo "Brightwell"; nav "Latest on Brightwell", "Know your Brightwell", "What we do", "Our partners", "Get accredited"; tombol hijau gelap "#BrightwellForSkin".
- Hero: persegi kosong lavender/ungu besar di kiri (tidak ada gambar/video yang terlihat, sebelum maupun sesudah reload); di kanan H3 "71%", "62%", "81%" SEEN (label statistik tidak tercatat di laporan — dibangun hanya angkanya, tanpa label karangan).
- Ringkasan (Brightwell independen akreditasi kesehatan kulit + peninjau dermatologi; jutaan orang hidup dengan kondisi kulit; informasi terpercaya yang ditinjau dermatolog; membantu menemukan produk dan merek yang bisa dipercaya).
- H3 SEEN "Our latest partners and accredited brands" (merek mitra yang bernama hanya "Pellucid" di listing; logo lain tidak bernama/buram di screenshot — dibangun sebagai area logo berlabel kosong).
- H3 SEEN "Psychodermatology: Brightwell and Mind".
- H3 SEEN "We Stand For Brightwell"; H3 SEEN "#BrightwellForSkin"; tombol "Play the video" (tidak ada elemen video di listing — dibangun sebagai panel video berlabel, bukan video).
- H3 SEEN "Follow us"; grid postingan sosial (gambar pending/buram saat sampling — dibangun sebagai area berlabel kosong).
- H3 kosong untuk kartu artikel/mitra dan grid sosial ada di listing (judul terlihatnya adalah tautan/gambar, bukan teks heading — tidak dibangun sebagai heading).
- Modal cookie consent plugin menempel di tengah di semua tampilan (tidak ditutup).
- Footer: "hello@brightwell.example", "+44 (0)20 0000 0146", "40 Meadow Green Lane, Ashbury AB1 2CD, United Kingdom", "© 2026 Brightwell", tautan "Privacy Policy", "Cookie Policy", "Terms of use".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 yang identik — H1 listing-only "404" + "The page you are looking for does not exist." + tautan "Return home". Secara visual screenshot hanya menampilkan latar hijau gelap halaman dan modal cookie yang terpusat; teks 404 tertutup modal dan tidak terlihat di screenshot. Judul tab kosong / tidak ada judul. Dicoba ulang satu kali masing-masing, hasil 404 yang sama. Tidak ada konten pricing/about/blog/contact/careers.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing; 1 di HTML mentah (tag manager noscript, tersembunyi).
- Animasi teramati browser: tidak ada gerakan autoplay, video yang diputar, atau animasi terukur yang teramati di screenshot. Halaman di-scroll bertahap di balik modal yang menempel; gambar dimuat progresif saat scrolling, beberapa pending saat sampling, beberapa wajah/logo buram.
- Loader: tidak ada elemen loader yang teramati di browser; preloader Swiper ada di CSS (lihat §8A).
- Varian setelah reload: tidak ada perubahan material; header, hero, statistik, modal cookie, layout, dan footer yang sama; hanya referensi elemen yang dinomori ulang.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna tersering di CSS: #0a4533 (hijau gelap, 21×), #101828, #e5e7eb, #6a7282, #155dfc, #364153, #d1d5dc, #adc4cf, #4a5565.
- Font: "display serif", "display serif condensed", "geometric sans", sans-serif.
- Container: max-width 1000px / 1024px / 1120px / 1200px / 1280px / 1360px / 1400px / 1536px.
- Warna lavender hero tidak terukur di CSS (area hero kosong di browser) — dibangun sebagai panel lavender generik, dicatat di §12.

## §7 Animasi — ringkasan
- Keyframes: hanya 1 @brightwell di CSS (swiper-preloader-spin, 1s linear infinite).
- Transisi Tailwind: .15s / .2s / .22s / .3s / .5s / .7s; duration classes .duration-200/.duration-300/.duration-500/.duration-700.
- Hamburger: .hamburger--spin — top/bottom .1s ease-in .25s, transform .22s cubic-bezier(.55,.055,.675,.19); saat aktif .1s ease-out, transform .22s cubic-bezier(.215,.61,.355,1) .12s; transisi umum transform .4s cubic-bezier(.7,0,.3,1).
- Easing tersering: ease (14×), ease-in (7×), ease-out (7×), ease-in-out (7×); cubic-bezier(.4,0,.2,1) 2×.
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).
- Position: hanya utility Tailwind .fixed/.sticky di CSS situs — TIDAK ada aturan position untuk modal consent plugin atau header di CSS situs (modal diinjeksikan JS consent plugin).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal cookie consent plugin menetap di tengah (tidak pernah ditutup) | tidak tercatat (posisi tidak ada di CSS situs; modal consent plugin diinjeksikan JS) | tidak tercatat | Belum terverifikasi |
| 2 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 3 | 1 `<iframe>` di HTML mentah (tag manager noscript, tersembunyi) | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 4 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 5 | Jumlah @brightwell di CSS | Hanya 1 @brightwell di CSS (swiper-preloader-spin) | Hanya 1 @brightwell di CSS (swiper-preloader-spin) | Terverifikasi |
| 6 | Loader/preloader (swiper-preloader-spin) | 1s (swiper-preloader-spin, terukur di CSS) | linear | Terverifikasi |
| 7 | Transisi umum di CSS (Tailwind) | .15s / .2s / .3s / .5s / .7s (terukur di CSS) | ease | Terverifikasi |
| 8 | Hamburger menu (hamburger--spin) | .1s / .22s (terukur di CSS) | cubic-bezier(.55,.055,.675,.19) | Terverifikasi |
| 9 | Area hero kosong (tetap kosong sebelum dan sesudah reload) | area hero kosong (teramati browser, tetap kosong sebelum dan sesudah reload) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing; 1 di HTML mentah (https://brightwell.example height 0, width 0, display:none). Gambar: 0 `<img>` di HTML mentah; browser: 5 terdekod, 0 pending, 0 tidak tersedia setelah reload (1–6 pending saat scrolling).
- Tombol "Play the video" ada di bagian #BrightwellForSkin, tetapi tidak ada elemen video di listing maupun di HTML mentah.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- Bukan halaman toko; tidak ada produk, layanan bernama, atau harga di homepage. Tidak ada harga di halaman mana pun.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 24.168 byte; CSS 2 file, total 123.046 karakter (07j6q8421soju.css 110.571, typekit oof5sed.css 12.482). Situs Next.js (/_next/static/immutable/chunks/).
- **Raw HTML:** H1 mentah ×0 (tidak ada H1 di homepage, sesuai browser); video mentah 0; iframe mentah 1 (tag manager noscript); img mentah 0; TIDAK ada <title> di HTML mentah (judul tab "Brightwell | Home" dirender JS).
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 1 mentah = 1 listing (tag manager noscript).
- **Modal cookie:** markup modal TIDAK ada di HTML mentah (diinjeksikan JS consent plugin); TIDAK ada aturan position untuk modal di CSS situs → §8A R1 = 0 per preseden 8peach b229 (state fixed teramati browser tanpa aturan position di CSS).
- **H1 sub-halaman:** H1 "404" adalah listing-only (tertutup modal di screenshot) — dibangun dari teks listing, dicatat di sini.
- **Warna hero:** persegi lavender hero tidak terukur di CSS — panel dibangun dengan warna lavender generik.
- **Judul tab:** homepage "Brightwell | Home"; kelima sub-halaman judul tab kosong.
- **Redirect:** homepage → www.
- **§8A counts:** V=9, B=1, X=0. Filled: 14/20.
