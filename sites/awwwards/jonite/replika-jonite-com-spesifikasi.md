# Spesifikasi Replika 1:1 — Velora Two — https://veloratwo.example

Gabungan No. 1006 (DPS batch 162, Awwwards 200-Tambahan-2 #6). Diobservasi live 29 Nov 2026 ~18:30 Makkah, browser cloud Env 1, desktop, load 1× (skip setelah load 1, aturan cookie — panel cookie menutupi halaman, scroll tidak bergerak, tanpa hover dan tanpa halaman kedua). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. PARTIAL (grup cookie #40). §8A 1/3.

## §1 Ringkasan

- Nama situs: Velora Two
- URL: https://veloratwo.example
- Jenis: situs perusahaan produk — decorative stone grating (grating batu dekoratif) untuk hunian urban modern.
- Bahasa: Inggris.
- Panel cookie menutupi halaman; situs di-skip setelah load 1 (PARTIAL, grup cookie #40).
- Bar atas hitam berisi pengumuman award; header berisi wordmark dan navigasi; hero berisi satu baris tagline, dua jam zona waktu (Amerika Serikat dan Port Selat) beserta nomor telepon, label "EST. 1994", dan tiga tombol aksi.

## §2 Struktur

Urutan halaman dari atas ke bawah (hanya yang tertangkap lewat overlay redup):

- Bar pengumuman award di atas.
- Header: wordmark "Velora Two" dan navigasi.
- Hero: tagline, jam Amerika Serikat, jam Port Selat, "EST. 1994", tombol "Our projects", "Shop", "Explore products".
- Bagian di bawah hero: TIDAK TERTANGKAP (scroll tidak bergerak karena panel cookie menutupi halaman).

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): bar atas hitam; area halaman abu muda terang yang diredupkan overlay; panel cookie hitam di kanan bawah dengan huruf putih; foto produk berwarna batu dan krem.
- Tipografi (dalam kata-kata saja, tanpa nama font): huruf besar tebal tegak untuk wordmark; huruf kapital kecil berjarak lebar untuk navigasi; huruf tegak reguler untuk baris hero.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Bar pengumuman: "Lattice Breeze Blocks wins the Form Design Award 2026 and Vermilion Dot Award 2026", "EXPLORE LATTICE".
- Header: "Velora Two", "PRODUCTS", "SPECS", "CASE STUDIES", "ABOUT", "CONTACT", "SHOP".
- Tujuan tautan navigasi: BELUM TERAMATI (tidak diklik; situs di-skip).

## §5 Hero

- Tagline: "Decorative stone grating for modern urban living."
- Jam Amerika Serikat: "UNITED STATES", "10 : 19 : 09", "+1 000 000 0000".
- Jam Port Selat: "PORT SELAT", "23 : 19 : 09", "+65 0000 0000".
- "EST. 1994".
- Tombol: "Our projects", "Shop", "Explore products".
- Foto produk berwarna batu dan krem terlihat redup di balik overlay.

## §6 Section demi section

- Bar pengumuman award (§4).
- Header (§4).
- Hero (§5).
- Section lain di bawah hero: BELUM TERAMATI (scroll tidak bergerak).

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Bar pengumuman: "Lattice Breeze Blocks wins the Form Design Award 2026 and Vermilion Dot Award 2026"
- "EXPLORE LATTICE"
- Header: "Velora Two" / "PRODUCTS" / "SPECS" / "CASE STUDIES" / "ABOUT" / "CONTACT" / "SHOP"
- Hero: "Decorative stone grating for modern urban living."
- "UNITED STATES" / "10 : 19 : 09" / "+1 000 000 0000"
- "PORT SELAT" / "23 : 19 : 09" / "+65 0000 0000"
- "EST. 1994"
- "Our projects" / "Shop" / "Explore products"

## §8 Animasi & Interaksi

- Jam: nilai detik berubah antar screenshot dalam satu load (09:59:24 menjadi 09:59:26, lalu terbaca 10:19:09) — §8A baris 1, Terverifikasi, durasi 1 detik (fill terminal).
- Hero reveal: area hero awalnya abu datar tanpa teks hero, lalu foto dan baris hero terlihat tapi masih redup — §8A baris 2, BELUM (loading/dimmed state, bukan slide/fade yang tertangkap).
- Scroll: halaman tidak bergerak, hero yang sama tetap terlihat — §8A baris 3, BELUM.
- Hover: TIDAK TERAMATI (tidak dilakukan; situs di-skip).

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load / waktu berjalan | Jam United States dan Singapore di bawah hero | Nilai detik berubah tiap 1 detik (09:59:24 menjadi 09:59:26, lalu terbaca 10:19:09) | Terverifikasi | 1 detik | setInterval 1e3 di app.min.js; zona America/New_York + UTC+8 |
| 2 | Page load | Foto hero dan baris hero | Area hero awalnya abu datar tanpa teks hero, lalu foto dan baris hero terlihat tapi masih redup | BELUM | tidak tercatat | Loading/dimmed state, bukan slide/fade yang tertangkap; terminal: tidak ada durasi reveal hero yang terikat ke elemen hero |
| 3 | Scroll satu layar ke bawah | Seluruh homepage | Halaman tidak bergerak — hero yang sama tetap terlihat | BELUM | tidak tercatat | Scroll tidak bergerak karena panel cookie menutupi halaman |

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## §9 Halaman Kedua

- Halaman kedua: TIDAK DIBUKA (situs di-skip setelah load 1; tidak ada hover dan tidak ada halaman kedua).
- Tautan "PRODUCTS", "SPECS", "CASE STUDIES", "ABOUT", "CONTACT", "SHOP", dan "EXPLORE LATTICE": tujuan BELUM TERAMATI — dibangun sebagai nav data-dead di build.

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- PARTIAL (grup cookie #40): header + hero tertangkap lewat overlay redup; scroll tidak bergerak, tanpa hover, tanpa halaman kedua. Build hanya berisi konten yang tertangkap; panel cookie TIDAK dibangun.
- Redup overlay pada observasi disebabkan panel cookie; build menampilkan konten hero tanpa overlay redup (panelnya tidak direplika).
- Jam dibangun hidup: tick tiap 1 detik, zona Amerika Serikat (New York) dan Port Selat — sesuai §8A baris 1 (fill terminal, 1 detik).
- Tombol "Our projects", "Shop", "Explore products" dan tautan navigasi dibangun tanpa aksi (data-dead) — tujuannya BELUM TERAMATI.
- Foto produk: hanya terlihat redup sebagai foto berwarna batu dan krem — build memakai placeholder berlabel, bukan gambar karangan.
- Tidak ada stand-in berdurasi di build; durasi §8A baris 2 dan 3 "tidak tercatat".
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 1.522.277 B, 7138x — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Teks cookie/privasi terlihat di panel kanan bawah (tidak pernah diklik, TIDAK dibangun di build):
  - "We value your privacy"
  - "We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our Cookie Policy"
  - "Accept" / "Reject" / "Preferences"
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~18:40 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 1.522.277 byte.

- CSS: `main.min.css` 203.404 karakter; `choices.min.css` 7.934 karakter; total 211.338 karakter. Inline `<style>` 25 blok di HTML (berisi antara lain timeline GSAP ScrollTrigger hero).
- Font: grotesque sans, sans-serif (75x); monospace, monospace (32x).
- Warna token (hex terbanyak): #E6E7E8 / #e6e7e8 (9x + 8x), #0E0E0E / #0e0e0e (6x + 6x), #1F1F1F (8x), #1E1E1E (5x), #E1E3E3 (5x), #D7D8D9 (5x), #000 (11x), #fff (8x), #4c90e9 (10x, dari choices lib).
- Durasi/easing/keyframes terukur (main.min.css): waktu di deklarasi transition/animation: .15s (34x), .3s (10x), .7s (4x), .8s (2x), .2s (2x), .5s (1x), .6s (1x), .4s (1x), 1s (1x), 2s (1x), 0s (1x), .01ms (2x). @keyframes: `pulse` — `.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}` (opacity .5 di 50%); `spin` — `.animate-spin{animation:spin 1s linear infinite}`; `awards-float` — `.awards-float{animation:awards-float 2.4s ease-in-out infinite}` (delay .4s pada `.awards-float--2`); `scroll` — `.marquee__content{animation:scroll var(--speed) linear infinite}` (durasi dari variabel `--speed`, bukan angka literal). Easing terbanyak: cubic-bezier(.4,0,.2,1) (42x), linear (26x), cubic-bezier(.71,0,.03,1) (7x), ease (6x), ease-in-out (4x). Jebakan: `5000000s` (2x) HANYA trik autofill (`-webkit-transition:background-color 5000000s ease-in-out 0s!important`), BUKAN durasi animasi. `2.4s` adalah durasi `awards-float`, bukan 24 detik. Inline style di HTML (2x): `--swiper-wrapper-transition-timing-function: cubic-bezier(0.97, 0, 0.29, 1)`. GSAP di app.min.js: timeline `.footer-morph` defaults duration 2.2 (4x, footer — terminal-only).
- Layout: `.container{max-width:2400Px}`; display:grid 7x, display:flex 10x (di main.min.css; mayoritas utility Tailwind); H1: "Decorative stone grating for modern urban living."; breakpoint utama min-width 62rem (59x) / max-width 61.938rem, max-width 767px (8x); border-radius 0 (6x), 2.5rem (3x), 624.938rem / pill (3x), .5rem (2x), 3.5rem (1x); font-size terbanyak .75rem (27x), .875rem (20x), 1rem (18x), 8.75rem (3x, display).
- JS jam: `app.min.js` 128.455 byte (di-download 1x).
- CATATAN PEMETAAN §8A:
  - r1 jam US + Port Selat — TERPETAKAN. Nilai terukur: `setInterval(..., 1e3)` = 1.000 ms = 1 detik di `app.min.js`, plus inline script homepage: `Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})` dan `timeZone:"UTC+8"` yang sama, memecah `formatToParts` ke `hour`/`minute`/`second` dan menampilkannya di span `x-text="time1/time2.hour|minute|second"`. Mekanisme cocok persis dengan yang teramati: detik berubah tiap 1 detik (09:59:24 menjadi 09:59:26 = 2 tick dalam satu load).
  - r2 hero reveal (BELUM) dan r3 scroll (BELUM): terminal-only, tanpa label fill. Catatan terminal: tidak ada durasi reveal hero yang terikat ke elemen hero; hero digerakkan timeline GSAP ScrollTrigger inline (label step1 0.5, step2 ">+=0.2" — berbasis scroll, bukan waktu).
- Fill TERPETAKAN: r1 — durasi 1 detik.
