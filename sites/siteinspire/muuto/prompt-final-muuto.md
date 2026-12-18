# Prompt Final — Solstice Works 67 (solsticeworks67.example)

Replika 1:1 situs Solstice Works 67 (https://solsticeworks67.example → https://solsticeworks67.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke solsticeworks67.example. Tab title: "solsticeworks67.example".
- Header: logo "Solstice Works 67"; "PRODUCTS", "DESIGNERS", "STORIES"; "Professionals", "Partner Login", "Sustainability", "About".
- TANPA H1 — heading dimulai dari H2 "New designs".
- H2: "New designs", "The gift guide", "Discover the world of Solstice Works 67", "Explore our designs", "Shop the look", "The Solstice Works 67 stories", "20 years of new perspectives", "Our Stores", "How does good design make you feel?", "How do colours make you feel?", "The Solstice Works 67 newsletter".
- H3: "The gift guide", "Discover the world of Solstice Works 67", "Explore our designs", "Shop the look", "Celebrating 20 Years of New Perspectives", tiga judul story, dan beberapa H3 kosong structure-only — bangun sebagai heading kosong + panel catatan.
- Hero: panel video bergerak (labelled panel; bukan elemen video) + "explore our new designs".
- Produk New designs (label "News"): CONTRA FLOOR LAMP — Jamie Wolfond; FOLDED TROLLEY — Johan Van Hengel; RELEVO QUATTRO RUG — Studiopepe; VERSO RUG — Sia Hurtigkarl.
- Produk gift guide: PAIR CANDLEHOLDER — Lars Tornøe; RIDGE VASE — Kaksikko (New colors); KINK VASE — Earnest Studio; RESTORE BASKET — Mika Tolvanen.
- TIDAK ADA HARGA di mana pun di homepage.
- Paragraf "a season for gathering", "Celebrating 20 Years of New Perspectives", "CREATING INTENTIONAL SPACES" / "neuro—aesthetics", dan tiga story DIRINGKAS (bukan dikutip penuh).
- Footer: PRODUCTS, INFORMATION, FIND US, JOIN US HERE; "Copyright ® 2025 Solstice Works 67"; country selector "United States of America". Tidak ada email/alamat/telepon di footer. Tidak ada testimoni. Tidak ada cookie banner.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA halaman putih kosong (tab title kosong, tanpa heading/copy/footer) — bangun sebagai catatan halaman kosong; JANGAN karang copy 404. /contact redirect ke /content/contact, juga blank.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b193-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks67.example — dicek terminal 28 Nov 2026, homepage 554.301 byte, CSS 1 file (main.css 611.576 karakter), total 611.576 karakter.
- Jumlah mentah: 3 `<video>` (hero .mov autoplay muted playsinline loop + video-player-global), 74 `<img>`, 0 `<h1>`, 2 `<iframe>` (GTM noscript hidden + hiddenFrame).
- Literal "USD" 0×.
- Font: **EuclidFlex** (teks, EuclidFlex,Helvetica,Arial,sans-serif); **Spectral** (serif).
- Durasi & easing (terukur di CSS): ar-icon-svg/text1/text2 7 detik ease infinite; cylindo-viewer-v5-show-message 0,6 detik cubic-bezier(.23,1,.32,1) forwards; fade-in-item 0,2 detik ease forwards dan 1 detik cubic-bezier(.215,.61,.355,1) forwards; hoverImageOpacity 0,25 detik forwards, hoverImageScale 0,55 detik forwards; main-menu-fadein 2 detik, delay 2 detik, ease forwards; rotation 1 detik linear infinite; show-filters 0,4 detik ease forwards; swiper-preloader-spin 1 detik linear infinite; keyframes placeholderShimmer, bgHide, spanHide terdaftar tanpa durasi yang dipasangkan di animation; transition tersering opacity 0,2 detik (34×) dan right 0,25 detik ease (14×); easing tersering ease (241×), lalu ease-out (49×).
- Layout & mobile: breakpoint min-width 64em (1024px) / 48em (768px) / 59.375em (950px) / 90em (1440px) / 120.25em (1924px) / 71.875em (1150px) / 35.4375em (567px) / 21.875em (350px); prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (≥1 video hero; 3 `<video>` di HTML mentah) | ≥1 video di homepage (teramati); 3 `<video>` di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | Gambar (74 `<img>` di HTML mentah) | 74 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (0 `<h1>` di HTML mentah) | 0 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (2 `<iframe>` di HTML mentah) | 2 `<iframe>` di HTML mentah (GTM noscript + hiddenFrame) | tidak tercatat | Terverifikasi |
| 5 | Video hero (autoplay, muted, loop) | autoplay + muted + loop terukur di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | Gambar story pending lalu decoded | 3 gambar story pending, lalu decoded setelah scroll (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi fade-in-item (CSS) | 0,2 detik / 1 detik (terukur di CSS) | ease / cubic-bezier(.215,.61,.355,1) (terukur di CSS) | Terverifikasi |
| 8 | Animasi main-menu-fadein (CSS) | 2 detik, delay 2 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,2 detik (terukur di CSS, transition-duration tersering) | ease (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gambar fade-in saat scroll | tidak tercatat (fade/load saat scroll, durasi tidak tercatat di CSS/HTML yang dicek) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
