# SPESIFIKASI REPLIKA — Kestrel Works 67 (#809, Batch 162)

- **Situs asli:** https://kestrelworks67.example
- **Sumber:** Lapa
- **Tanggal observasi:** 28 Nov 2026
- **Metode:** observasi visual live (browser) + inspeksi terminal (curl homepage + CSS, 28 Nov 2026)

## §1 RINGKASAN

Kestrel Works 67 adalah suite kreatif profesional gratis (foto, desain, ilustrasi) dari Palette Co/Quill — satu aplikasi untuk vector, raster, dan layout, desktop + tablet, tanpa langganan/iklan/akun. Homepage + /about + /blog live; /pricing, /contact, /careers 404.

## §2 H1 PER HALAMAN

| Halaman | H1 |
|---|---|
| index | "Kestrel Works 67" (1) |
| pricing | "Not found (404)" (1) |
| about | tanpa H1 (H2 manifesto) |
| blog | "Inspired.zine" (1) |
| contact | "Not found (404)" (1) |
| careers | "Not found (404)" (1) |

Total H1: 1/1/0/1/1/1.

## §3 STRUKTUR HALAMAN (HOMEPAGE)

1. **Header:** logo "Kestrel Works 67", tombol "Try it for free" (nav lain tidak tercatat — tidak dibangun).
2. **Hero:** H1 "Kestrel Works 67". Copy (diringkas): suite kreatif profesional gratis untuk foto, desain, ilustrasi; desktop + tablet; tanpa langganan, tanpa iklan, tanpa syarat akun di area hero. Area video hero: "Unable to play media." (panel berlabel). Tombol: "Try it for free", "Try for free", "Get Kestrel Works 67 free".
3. **H2s (berurutan):** "No more app switching", "The new standard", "A Brigade of creatives", "Made for the big screen", "Pro power, zero price", "Kestrel Works 67 Essentials", "Inspired.zine", "Free your files"; footer H2s "Product", "Discover", "Help", "Connect".
4. **Fitur (diringkas):** satu aplikasi untuk vector, raster, layout; non-destructive editing, brushes, typography, colour tools, artboards, export. Karya studio/kreator bernama (nama tidak tercatat — tidak dibangun).
5. **Label/tombol lain:** "Learn more", "Explore the collection", "Browse all features", "Explore the essentials", "Read the stories", "Explore more", "Zero bucks. Forever.", "$0", "$0.00", "10x", "1000s", "1", "100%".
6. **Harga:** "$0" dan "$0.00" di section "Pro power, zero price". Tidak ada harga lain.
7. **Testimoni:** nama saja — Vera Fontaine, Oren Shai + panel "quote text not verified".
8. **Area kosong/blank (terverifikasi):** area demo/video besar di bawah "No more app switching" abu-abu kosong; tiga kartu di bawah "The new standard" berupa persegi panjang kosong (grey, cream, pink); area video hero "Unable to play media." — semua dibangun sebagai panel berlabel.
9. **Kontrol cookie:** kontrol lingkaran hijau "Manage Cookies" di kanan bawah (tidak diklik) — dibangun sebagai tombol statis. Tanpa banner cookie.
10. **Footer:** wordmark besar "Kestrel Works 67" + CTA "Get Kestrel Works 67 free" di atasnya. Item: "by Palette Co", "©2026 Quill Europe Ltd. All rights reserved", "Cookies", "Privacy", "EULA", "Terms", "Terms of sale", "Manage Cookies".

## §4 SUB-PAGES

- **/pricing, /contact, /careers — 404:** judul "Error", H1 "Not found (404)", tanpa H2, teks "Sorry, the page you are looking for does not exist.", link "Go back to the homepage". **Kode error TIDAK dibangun** (request ID per kunjungan: [a618a80b8e37724c-DEN] dst). /pricing: 1 gambar unavailable (108×32), logo Kestrel Works 67 di atas error tampak distorted/glitched — dicatat di build sebagai panel catatan.
- **/about — live, tanpa H1:** judul "The Kestrel Works 67 Manifesto – For Creatives, By Creatives". H2 utama: "Creative freedom shouldn't come with a price tag. So we made sure it doesn't." H2 lain: "Inspired.zine", "Free your files", footer H2s "Product", "Discover", "Help", "Connect". Label: "The Kestrel Works 67 Manifesto", "Made in Quill", "We're with you", "Our mission", "Our history", "Our team", "We're hiring". Copy (diringkas): asal-usul Kestrel Works 67 sebagai suite kreatif buatan kreator, perpindahan ke software gratis, sejarah 1980-an sampai sekarang, artwork oleh Scott Bramwell. Tanpa harga.
- **/blog — live:** judul "Inspired.zine | Stories, Ideas & Creative Voices from Kestrel Works 67". H1 "Inspired.zine". H2s: "Inspiration", "Switching to Kestrel Works 67", "Pixel-perfect worlds", "Kestrel Works 67 Essentials for Desktop", "Kestrel Works 67 Essentials for tablet", "Stories", "Topics", "Browse all topics", "Community", "Product", "Create together.", "Free your files", footer H2s. Label: "Fresh Drops", "Latest", "Read article", "Read story", "Browse all stories". Copy (diringkas): artikel tentang switching ke Kestrel Works 67, karya pixel-art desainer, round-up fitur V2.7, panduan Kestrel Works 67 Essentials. Tanpa harga.

## §5 YANG TIDAK TERAMATI / TIDAK DIBANGUN

- Kode error 404 (request ID per kunjungan).
- Nama studio/kreator karya (tidak tercatat).
- Tanpa iframe (tidak teramati).
- Tanpa cookie banner (hanya kontrol "Manage Cookies").

## §6 WARNA, FONT, LAYOUT (TERUKUR — INSPEKSI TERMINAL)

- Font: Kestrel Works 67 Serif Variable, CN Kestrel Works 67 Serif, Palette Sans, Generic Arabic Sans.
- Breakpoints: 600 / 900 / 1200 / 1650 px.
- Warna: #fff, #8b3dff, #db142c, #a7f175, #000, #7630d7, #a370fc.
- Radius: 12px, 9999px, 20px, 6px.
- Easing tersering: ease-in-out (37×).
- prefers-reduced-motion: 5 aturan.
- Homepage: 340,892 byte (Palette Co); 1 file CSS, 206,749 karakter + 1 blok inline style (1,526 karakter).
- **KONFLIK H1:** H1 mentah = "Create freely" (class `HBUB_w qS3C8A _1tMEdg inYqFQ NAlDmg`) — BERBEDA dari H1 browser "Kestrel Works 67". Build mengikuti H1 browser; varian mentah dicatat di §12 (preseden Paperclip).
- 11 `<video>` di HTML mentah (loop, playsInline, preload="metadata"; aria-label antara lain "Shows the zoom in effect in Kestrel Works 67", reel motion-graphics QRX, ilustrasi 3D pixel-style Orb) — browser melihat elemen video ada di page data tapi tidak ada yang diputar; hero "Unable to play media." — dicatat, TIDAK dibangun sebagai video.
- "cookie" 2× di HTML mentah. 0 iframe, 0 loader.

## §7 GAMBAR / MEDIA

Semua gambar/video dibangun sebagai panel berlabel (bukan `<img>`/`<video>`). Area blank (grey/cream/pink) dibangun sebagai panel kosong berlabel.

## §8 ANIMASI / GERAKAN

Lihat §8A. Tidak ada gerakan yang terverifikasi dari stills; nilai animasi terukur di CSS (1.3s, 2.6s, 8s, .1s).

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video di HTML mentah | 11 <video> di HTML mentah (loop, playsInline, preload metadata); hero "Unable to play media", tidak ada video yang diputar (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Animasi 1.3s | animation 1.3s cubic-bezier(.95,-.1,.68,1.17) infinite alternate (×2) ada di CSS | cubic-bezier(.95,-.1,.68,1.17) | terverifikasi |
| 3 | Animasi 2.6s | animation 2.6s cubic-bezier(0,.55,.45,1) forwards ada di CSS | cubic-bezier(0,.55,.45,1) | terverifikasi |
| 4 | Animasi H6WRRg | animation H6WRRg var(--s5b8aA,8s) linear infinite ada di CSS | linear | terverifikasi |
| 5 | Animasi .1s | animation .1s ease-in-out forwards ada di CSS | ease-in-out | terverifikasi |
| 6 | Transisi | transition transform .2s ease-in-out, opacity .15s/.3s ease-in-out, background-color .2s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 7 | Press-logo row / kartu produk / karya Brigade | tampak sebagai still image/frame; gerakan tidak terverifikasi dari stills | tidak tercatat | terverifikasi |
| 8 | Area demo blank | area demo abu-abu kosong; 3 kartu blank (grey, cream, pink) di bawah "The new standard" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Logo 404 distorted | 1 gambar unavailable 108×32; logo Kestrel Works 67 di atas error tampak distorted/glitched (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Keyframes x...-B | 12 keyframes x...-B ada di CSS; pemakaian tidak tercatat | tidak tercatat | terverifikasi |

§8A: 10 baris — 10V / 0B / 0X. Filled: 14/20.

## §9 NAVIGASI

Header: logo Kestrel Works 67, "Try it for free". Footer: Product, Discover, Help, Connect, Cookies, Privacy, EULA, Terms, Terms of sale, Manage Cookies.

## §10 FORM

Tidak ada form teramati.

## §11 COOKIE

Tanpa banner. Kontrol lingkaran hijau "Manage Cookies" di kanan bawah (tidak diklik). "cookie" 2× di HTML mentah.

## §12 CATATAN & KONFLIK

- **Konflik H1 (mentah vs browser):** H1 mentah "Create freely" vs H1 browser "Kestrel Works 67". Build memakai H1 browser; varian mentah dicatat di sini.
- **11 video mentah:** elemen video ada di page data (loop, playsInline) tapi tidak ada yang diputar; hero "Unable to play media." — dicatat, tidak dibangun sebagai video.
- **Mata uang:** harga "$0" / "$0.00" ditulis apa adanya (bukan "USD" literal); token "USD" tidak muncul di situs ini.
- **Testimoni:** hanya nama (Vera Fontaine, Oren Shai); teks kutipan tidak pernah ditulis ulang.
- **Inspeksi terminal:** homepage + 1 file CSS berhasil diunduh (28 Nov 2026), tidak ada yang diblokir. Nilai var --s5b8aA tidak ditemukan di CSS (default 8s dipakai).
- **H1 counts:** 1/1/0/1/1/1. **§8A:** 10V/0B/0X, filled 14/20.
