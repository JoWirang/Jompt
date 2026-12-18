# Spesifikasi — Cinder Works 62 (batch 219, #1094)

Situs: cinderworks62.example (tanpa redirect). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage VARIANT A (loading screen persisten, dibangun): full-screen ungu gelap, loader berputar + "CREDITS WILL DO FINE…", kiri bawah "Cinder Works 62 / PRODUCT DESIGNER / @cinderworks62", kanan bawah mock-up telepon dengan tombol play di latar hijau. TIDAK ADA heading di mana pun (index H1 count 0); scroll TIDAK bergerak; TANPA footer, TANPA harga, TANPA testimoni, TANPA email/alamat/telepon.
- Varian B (scene 3D "webspace") hanya terlihat sekali (setelah kembali dari /careers, 06:35) dan hilang setelah satu scroll — dicatat LENGKAP di §12 + laporan beda SAJA, TIDAK dibangun di HTML.
- Semua 5 sub-halaman Cinder Works 62 404: H1 "Page not found" + "This page doesn’t exist or has moved." + "Back to home" (latar putih, logo Cinder Works 62 kiri atas).
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 10 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage Varian A (loading screen).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Cinder Works 62 yang sama.
- `style.css`, `script.js` — gaya + loader CSS (durasi putaran adalah pilihan replika, lihat §7).

## §3 Homepage
- Full-screen ungu gelap (fixed, tidak scroll); loader kecil berputar di tengah di atas teks "CREDITS WILL DO FINE…"; kiri bawah "Cinder Works 62" / "PRODUCT DESIGNER" / "@cinderworks62"; kanan bawah mock-up telepon kecil (144 × 180 px) dengan tombol play di latar hijau (panel berlabel).
- TIDAK ADA heading: page listing hanya berisi tiga link tanpa heading, level tidak dinyatakan — tidak ada teks yang dibangun sebagai heading (H1 count 0).
- Loader berputar (orientasi berbeda di tiap capture) — state persisten, tidak pernah selesai selama ~45 detik (load pertama) dan ~50 detik (setelah scroll); durasi putaran tidak terukur — durasi di build (1,2 detik linear infinite) adalah pilihan replika, dicatat di §7.
- Pada capture pertama 1 gambar pending (mock-up telepon); pada capture berikutnya 4 gambar decoded. Sisa layar latar ungu gelap polos; tidak ada seksi di bawah top yang pernah terlihat.
- TIDAK ada paragraf marketing, TANPA harga, TANPA testimoni, TANPA footer, TANPA email/alamat/telepon; satu-satunya teks terkait kontak adalah "@cinderworks62".

## §4 Sub-halaman
- Semua 5 sub-halaman 404 Cinder Works 62 identik: latar putih, logo Cinder Works 62 kiri atas, H1 "Page not found" (level 1 dinyatakan di page listing) di tengah, "This page doesn’t exist or has moved.", link "Back to home". Tab title semua halaman 404: "Page Not Found | Cinder Works 62".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 10 `<img>` (dibangun sebagai panel berlabel).
- Tanpa @cinderworks62 di CSS; tanpa animation shorthand; sitekit-appear 12× (JS-driven); tanpa elemen loader di HTML mentah (loader di-render JS).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Heavy Display', 'Soft Grotesk', 'Neutral Grotesk'.
- Warna: latar ungu gelap; teks terang; mock-up telepon latar hijau; 404 latar putih.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 0 (tidak ada @cinderworks62 di CSS inline Cinder Works 62).
- sitekit-appear 12× — kemunculan elemen JS-driven (durasi tidak tercatat di CSS).
- "rotate" muncul 50× di kode mentah (JS/CSS) — bukan durasi terukur.
- Loader berputar persisten (terverifikasi di browser, orientasi berubah antar capture, durasi tidak terukur). Durasi putaran di build (1,2 detik linear infinite) adalah PILIHAN REPLIKA, bukan nilai terukur — dicatat di sini.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Cinder Works 62 JS-driven (sitekit-appear 12×) | tidak tercatat (Cinder Works 62 JS-driven) | tidak tercatat (Cinder Works 62 JS-driven) | Terverifikasi |
| 2 | Loader berputar persisten (tidak pernah selesai) | loader persisten (tidak pernah selesai, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | Tanpa @cinderworks62 di CSS | tidak ada @cinderworks62 di CSS | tidak ada @cinderworks62 di CSS | Terverifikasi |
| 5 | 10 `<img>` di HTML mentah (jumlah, bukan timing) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Scroll tidak bergerak (fixed full-screen) | fixed full-screen (terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Varian B 3D muncul sekali lalu hilang (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | 4 gambar unavailable di Variant B (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Gambar phone mock-up pending saat load pertama (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Posisi header (tidak ada header terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=5, B=5, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 10 `<img>` (panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tidak ada produk (tas belanja hijau di Varian B adalah objek 3D di scene, bukan produk terdaftar).

## §12 Catatan dan perbedaan
- **Varian B — scene 3D "webspace" (dicatat LENGKAP di sini, TIDAK dibangun di HTML):** terlihat sekali saja, segera setelah kembali ke cinderworks62.example dari /careers pukul 06:35; hilang setelah satu scroll. Scene terang 3D memenuhi layar: tiga ikon kecil (social, network, mail) dalam pill hitam di kiri atas; teks hijau besar "WELCOME TO MY WEBSPACE"; figur duduk di tengah di antara kubus biru, dengan tas belanja hijau di dekatnya; teks oranye "MAKE ME JUMP THROUGH HOOPS" (kiri atas, dengan panah) dan "TAKE ME FOR A SPIN" (tengah bawah); petunjuk kontrol di tengah bawah termasuk "SPACE TO JUMP" dan "TO LOOK"; kiri bawah "Cinder Works 62 / PRODUCT DESIGNER / @cinderworks62"; kanan bawah mock-up telepon dengan tombol play; objek hijau 3D sebagian terlihat di kanan atas. Level heading tidak dinyatakan untuk "WELCOME TO MY WEBSPACE" (teks display, bukan heading). Di capture ini 4 gambar dilaporkan unavailable (tiga ikon kiri atas + mock-up telepon) meskipun terlihat di screenshot.
- **Raw HTML (terminal):** "CREDITS WILL DO FINE" ADA di HTML mentah; "WELCOME TO MY WEBSPACE" TIDAK ADA di HTML mentah (Varian B di-render JS 3D); 0 H1; 0 tag `<video>`; 0 `<iframe>`; 10 `<img>`; sitekit-appear 12×; tanpa animation-name di CSS.
- **Tab title:** homepage "Cinder Works 62 / Product Designer"; 404 "Page Not Found | Cinder Works 62".
- **§8A counts:** V=5, B=5, X=0. Filled: 10/20.
