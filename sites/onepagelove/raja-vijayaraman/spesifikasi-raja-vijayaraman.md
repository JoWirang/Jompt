# Spesifikasi — Meridian Studio 45 (batch 220, #1097)

Situs: https://meridianstudio45.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage putih polos: tombol "Toggle theme" (bulan) kanan atas; wordmark besar "Meridian Studio 45" + lingkaran merah berisi logo putih (panel); H1 "Meridian Studio 45" (SEEN); intro "Indie app maker. Tinkering with Glowly, Tallyo and Coinvert. Writing to discover." (Glowly/Tallyo/Coinvert tautan biru); label "WRITING", "AWARDS & RECOGNITION", "CONNECT" (teks biasa, BUKAN heading); daftar Writing (4 tulisan + RSS); daftar Awards (4 penghargaan + MORE); daftar Connect (Email/Chirp/App Market/Photography/RSS); footer "↑ Top" + "© Lantern Works Studios".
- TANPA H2/H3; TANPA harga; TANPA testimoni; TANPA email/alamat/telepon sebagai teks; 0 video; 0 iframe.
- Semua 5 sub-halaman menyajikan konten homepage yang IDENTIK di URL-nya sendiri — BUKAN halaman berbeda, BUKAN 404.
- Halaman statis; tidak ada gerakan teramati di screenshot.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — replika homepage yang sama (masing-masing dengan catatan URL-nya), sesuai observasi live.
- `style.css`, `script.js` — gaya + toggle tema lokal.

## §3 Homepage
- Header: tombol "Toggle theme" (ikon bulan) kanan atas.
- Hero: wordmark besar "Meridian Studio 45" (panel berlabel) di samping lingkaran merah besar berisi logo putih (panel berlabel); H1 "Meridian Studio 45" (SEEN — wordmark/heading di atas); "Indie app maker. Tinkering with Glowly, Tallyo and Coinvert. Writing to discover." (Glowly, Tallyo, Coinvert tautan).
- Label "WRITING" (teks biasa, bukan heading); daftar Writing (SEEN): "Designing an App Icon That Feels Like an Album Cover" — "LATEST" — "2 Jun 2026"; "Mono no aware" — "7 Apr 2026"; "Designing for the Aliens" — "18 Mar 2026"; "Designing a Slider for Feeling" — "18 Feb 2026"; "RSS".
- Label "AWARDS & RECOGNITION" (teks biasa, bukan heading); daftar Awards (SEEN): "App Market Award / Glowly" — "2024"; "Featured in Platform Keynote / Glowly" — "2020"; "Platform Design Award / Tallyo" — "2018"; "Featured in UI Showcase Gallery / Pennix" — "2017"; "MORE".
- Label "CONNECT" (teks biasa, bukan heading); daftar Connect (SEEN): "Email" — "Say Hi"; "Chirp" — "Follow"; "App Market" — "Check"; "Photography" — "See"; "RSS" — "Add".
- Footer (SEEN): "↑ Top" dan "© Lantern Works Studios". TANPA email/alamat/telepon sebagai teks (hanya tautan "Email — Say Hi", tanpa alamat ditampilkan).
- Tidak ada copy listing-only: semua yang tercantum di atas terlihat jelas di screenshot.

## §4 Sub-halaman
- Semua 5 sub-halaman (pricing, about, blog, contact, careers) BUKAN halaman berbeda dan BUKAN 404: masing-masing mempertahankan URL-nya, tanpa pesan 404, dan menyajikan konten homepage yang identik di atas — H1, kalimat intro, dan daftar WRITING yang sama. Dibangun sebagai replika homepage di masing-masing file, dengan catatan URL.
- Tab title keenam halaman sama: "Meridian Studio 45".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 7 `<img>` (wordmark light/dark, logo, ikon penghargaan — dibangun sebagai panel berlabel).
- Animasi terukur (terminal): cherry-petal-fall-a var(--dur, 18s) linear infinite; fadeUp .6s ease-out forwards; transisi color/border-color .2s ease (tersering); opacity .45s ease-in-out; transform 1.55s cubic-bezier(.22,1,.36,1); opacity .2s ease + transform .15s/.2s ease. Keyframes (3): cherry-petal-fall-a, cherry-petal-fall-b, fadeUp.
- Gerakan: TIDAK ada gerakan teramati di screenshot (halaman statis).
- Diskrepansi image-check browser (3 gambar unavailable di tampilan atas, 2 di tampilan footer, padahal wordmark/logo/ikon terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: -apple-system, sans-serif (--font-body dan --font-display); ui-monospace, monospace (--font-mono).
- Warna: latar putih, teks gelap; mode gelap via prefers-color-scheme:dark (3 aturan).
- `prefers-reduced-motion: reduce` ADA (5 aturan).

## §7 Animasi — ringkasan
- Keyframes (3): cherry-petal-fall-a, cherry-petal-fall-b, fadeUp.
- Terukur: cherry-petal-fall-a var(--dur, 18s) linear infinite; fadeUp .6s ease-out forwards (kelas .animate-in pada H1); transisi color .2s ease; border-color .2s ease; opacity .45s ease-in-out; transform 1.55s cubic-bezier(.22,1,.36,1); opacity .2s ease + transform .15s ease.
- Tanpa durasi di CSS: keyframes cherry-petal-fall-b (tidak ada deklarasi animation yang memakainya di CSS).
- position:fixed 6× (tombol tema kanan atas, progress bar atas, overlay).
- Pilihan replika (dicatat, bukan nilai situs): animasi cherry-petal-fall-a 18s diterapkan pada lingkaran logo sebagai pilihan replika — elemen asli yang memakai keyframes ini tidak tercatat di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | cherry-petal-fall-a | 18 detik (var(--dur, 18s)) | linear | Terverifikasi |
| 2 | fadeUp | 0,6 detik | ease-out | Terverifikasi |
| 3 | Transisi color / border-color | 0,2 detik | ease | Terverifikasi |
| 4 | Transisi opacity | 0,45 detik | ease-in-out | Terverifikasi |
| 5 | Transisi transform | 1,55 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 6 | position:fixed (tombol tema + progress bar, terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati (halaman statis, terverifikasi di browser) | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | Keyframes cherry-petal-fall-b tanpa durasi di CSS | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 7 `<img>` (panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tidak ada produk (Glowly, Tallyo, Coinvert hanya disebut sebagai tautan di kalimat intro).

## §12 Catatan dan perbedaan
- **Raw H1 sama dengan browser:** H1 ×1 di HTML mentah ("Meridian Studio 45", kelas animate-in hero-name-row) — sama dengan browser.
- **Raw H2 sama dengan browser:** H2 ×0 — sama (tidak ada H2).
- **Diskrepansi image-check:** 3 gambar dilaporkan unavailable di tampilan atas (area wordmark, area logo lingkaran merah, 1 gambar 26×26) dan 2 gambar 26×26 di tampilan footer, padahal wordmark, logo, dan ikon penghargaan terlihat jelas — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×0; 0 tag `<video>`; 0 `<iframe>`; 7 `<img>`; CSS eksternal 1 file (31.898 karakter); homepage 13.911 byte.
- **Redirect:** tidak ada redirect; semua 6 URL final sama dengan yang diminta.
- **Tab title:** "Meridian Studio 45" di keenam halaman.
- **§8A counts:** V=9, B=1, X=0. Filled: 18/20.
