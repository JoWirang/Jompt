# Spesifikasi Replika 1:1 — Verdant Market Co — https://verdantmarketco.example

Gabungan No. 928 (DPS batch 146, CSSDA). Diobservasi live 29 Nov 2026 ~15:48–16:02 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua Shop / All assets (internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Kartu cookie pink kanan-bawah terlihat di sebagian besar screenshot — TIDAK diklik, TIDAK dibangun (teks §12 saja).

## 1. Identitas

- Nama situs: Verdant Market Co (ditulis "Verdant Market Co")
- URL: https://verdantmarketco.example
- Jenis: toko mockup (plug-and-play mockups, "Cool Mockups") — aset desain untuk kreator.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; kartu cookie terlihat (lihat §12).

## 2. Struktur

- Top bar: "Menu [+]", "All assets", "VS Goods", "Account (0)", "Verdant Market Co©", "MOVE FAST DESIGN RIGHT".
- Hero: "Plug-and-play mockups created by hot designers for real creators.", "Shop Now", video hero (frame berubah antar screenshot), caption video sebagian terpotong di tepi.
- Kartu kanan: "Specular Devices", "149,00 €", "NEW", "NOW OR NEVER", "One year's price. Lifetime access.", "199 €", "399 €", "649 €".
- Section: "Ready to Glow", "Specular Devices", "Branding", "Just Landed", "The community's freshest work", "Fresh drops in your inbox", "Sign up", "All created with our mockups.", "Explore Community".
- Footer: "VS Goods©", "Contact", "Instagram", "Linkedin", "TikTok", "X", "Youtube", "Website", "Manage Cookies", "Legal Center" + jam footer (jarum detik; perubahan tidak jelas — statis di build, §11).
- Kartu cookie pink kanan-bawah menutupi sebagian nama/harga produk kanan (§11) — TIDAK dibangun.
- Halaman kedua Shop (internal, dibangun sebagai view kedua).
- Urutan halaman: top bar — hero + video — kartu kanan — "Ready to Glow" — "Specular Devices" — "Branding" — "Just Landed" — "The community's freshest work" — "Fresh drops in your inbox" — footer.

## 3. Warna

- Latar hitam dengan huruf display krem sangat besar dan membulat, bentuk pink berbulu, kartu krem dan pink, aksen oranye dan kuning di gambar produk, teks kecil gelap di atas krem.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf tebal, membulat, dan playful di judul; teks kecil polos di isi.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Top bar satu baris di atas.
- Hero lebar penuh dengan judul krem sangat besar di kiri dan video di kanan/tengah.
- Kartu produk berjejer horizontal.
- Section komunitas berupa kolase gambar.
- Footer gelap dengan tautan dan jam.

## 6. Komponen

- Top bar: "Menu [+]", "All assets", "VS Goods", "Account (0)", "Verdant Market Co©", "MOVE FAST DESIGN RIGHT".
- Hero: "Plug-and-play mockups created by hot designers for real creators.", "Shop Now"; video hero dengan caption sebagian terpotong di tepi, mis. "Reel 9:16" dan caption panjang tentang video sinematik perempuan muda di lapangan outdoor, berakhir di tepi — tidak dilengkapi.
- Kartu kanan: "Specular Devices", "149,00 €", "NEW", "NOW OR NEVER", "One year's price. Lifetime access.", "199 €", "399 €", "649 €".
- Section: "Ready to Glow", "Specular Devices", "Branding", "Just Landed", "The community's freshest work" (kolase gambar komunitas), "Fresh drops in your inbox", "Sign up", "All created with our mockups.", "Explore Community".
- Footer: "VS Goods©", "Contact", "Instagram", "Linkedin", "TikTok", "X", "Youtube", "Website", "Manage Cookies", "Legal Center" + jam footer.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "Menu [+]" / "All assets" / "VS Goods" / "Account (0)" / "Verdant Market Co©" / "MOVE FAST DESIGN RIGHT"
- Hero: "Plug-and-play mockups created by hot designers for real creators." / "Shop Now"
- Caption video hero: "Reel 9:16" [sebagian terpotong di tepi] + caption panjang tentang video sinematik perempuan muda di lapangan outdoor, berakhir di tepi — tidak dilengkapi
- Kartu kanan: "Specular Devices" / "149,00 €" / "NEW" / "NOW OR NEVER" / "One year's price. Lifetime access." / "199 €" / "399 €" / "649 €"
- Section: "Ready to Glow" / "Specular Devices" / "Branding" / "Just Landed" / "The community's freshest work" / "Fresh drops in your inbox" / "Sign up" / "All created with our mockups." / "Explore Community"
- Footer: "VS Goods©" / "Contact" / "Instagram" / "Linkedin" / "TikTok" / "X" / "Youtube" / "Website" / "Manage Cookies" / "Legal Center"

## 8. Animasi

- Load: video hero — frame berubah antar screenshot dalam satu load tanpa scroll (intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni) — Terverifikasi, durasi file video tidak tercatat.
- Klik: transisi halaman ke Shop — pixel dissolve tertangkap mid-transition setelah klik "All assets" — Terverifikasi, durasi terisi dari terminal (lihat §8A).
- Hover "Shop Now" dan kartu "Specular Devices": tidak ada highlight atau gerak terlihat (BELUM).
- Load: jam footer, jarum detik — tidak ada perubahan jelas antar dua screenshot dekat (BELUM).
- Scroll: kolase komunitas — tidak ada perubahan posisi terlihat (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Video hero | Frame video berubah antar screenshot dalam satu load tanpa scroll: intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni | Terverifikasi | tidak tercatat | Video HLS loop (terminal: muted loop playsinline, playlist.m3u8, renditions 480/720/1080); durasi file video tidak tercatat di kode |
| 2 | Klik | Transisi halaman ke Shop | Pixel dissolve tertangkap mid-transition setelah klik "All assets" | Terverifikasi | 0,45 detik (fade GSAP 300+150 ms, ease none); vt-fade-in 0,01 detik / vt-fade-out 0,3 detik; pixel reveal default 600 ms (0,6 detik), sel 4 px, jitter 0,3 | Nilai terukur terminal (app.js + app.css): fade GSAP Tl = ad 300 + ld 150 ms, ease none; View Transitions API vt-fade-in .01s linear both / vt-fade-out .3s ease-in-out both; pixel reveal default J0 = 600 ms, sel Q0 = 4 px, jitter .3 |
| 3 | Hover | "Shop Now" | Tidak ada highlight atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 4 | Hover | Kartu "Specular Devices" | Tidak ada highlight atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 5 | Load | Jam footer | Jarum detik; tidak ada perubahan jelas antar dua screenshot dekat | BELUM | tidak tercatat | Nilai terminal cocok elemen (jam analog JS real-time) tapi baris BELUM — terminal-only, JANGAN isi §8A |
| 6 | Scroll | Kolase komunitas | Tidak ada perubahan posisi terlihat | BELUM | tidak tercatat | Gerak tidak terlihat |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Shop / All assets — https://verdantmarketco.example (internal, dibangun sebagai view kedua di file index.html yang sama; klik "All assets" membuka view kedua dengan transisi pixel dissolve, §8A r2; kembali ke homepage dari view kedua).
- "Shop your vibe", filter "All Assets", "AI workflows", "Pitch decks", "Social media", "Web components", "Filter [+]", "Specular Vertical DOOH Interactive Mockups", "39,00 €", "NEW", "Specular Horizontal DOOH Interactive Mockups", "39,00 €", "Specular Tablet Interactive Mockups", "39,00 €".

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero dibangun sebagai area video yang jalan (frame berubah; build memakai placeholder berlabel + animasi pergantian frame, BUKAN video asli) + §11 — frame: intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni; load 1 video hero menampilkan mockup ponsel, load 2 menampilkan intro hitam lalu frame berbeda (§8A r1 Terverifikasi, durasi "tidak tercatat"). STAND-IN — interval pergantian frame di build 4 detik per frame, DINYATAKAN di sini (§11 spec), di prompt final, dan di laporan-beda; §8A r1 tetap "tidak tercatat" karena durasi file video tidak tercatat di kode.
- Transisi pixel dissolve ke Shop dibangun sebagai wipe saat klik "All assets" + §11 — build memakai overlay blok piksel yang dissolve mengikuti durasi terukur §8A r2 (fade 0,45 detik, ease none; vt-fade-in 0,01 detik / vt-fade-out 0,3 detik; pixel reveal 600 ms, sel 4 px, jitter 0,3).
- Kartu cookie pink kanan-bawah TIDAK dibangun — menutupi sebagian nama/harga produk kanan di beberapa screenshot (§11); teks kartu hanya di §12.
- Gambar produk ke-3/ke-4 di Shop sempat putih-kosong lalu termuat setelah observasi lanjutan — build menampilkan ketiganya terisi + §11; hanya 3 produk yang nama/harganya terbaca (lihat §9), produk ke-4 tidak dikutip.
- Final reload halaman Shop tertangkap mid-transition (heading dissolve) — dicatat di sini; build menampilkan Shop terisi penuh setelah transisi selesai.
- Jam footer dibangun statis + §11 (§8A r5 BELUM).
- Kolase komunitas dibangun statis + §11 (§8A r6 BELUM).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Kartu cookie pink kanan-bawah: "We use Cookies", "Some are essential, some help us improve. Set your preferences anytime.", "Accept All", "Reject non-essential" — tidak diklik, TIDAK dibangun; hanya teks di sini.
- Caption video hero — sebagian terpotong di tepi — ditampilkan terpotong, JANGAN dilengkapi.
- Nama/harga produk kanan yang tertutup kartu cookie dan kartu "NOW OR NEVER" di beberapa screenshot — tidak dilengkapi.
- Produk Shop ke-4 — nama/harga tidak terbaca — tidak dibangun.
- Tautan footer "Manage Cookies" dan "Legal Center" terlihat — dibangun sebagai teks footer.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:07–16:30 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3, hanya baca). **Status: TERINSPEKSI.**

- Homepage: 240.727 byte (curl 1×, HTTP 200). CSS: 1 file tema `app-D2dcSzpN.css` 355.242 byte = 355.242 karakter. JS utama: `app-I2HMRN3P.js` 290.653 byte (diunduh untuk durasi transisi + jam footer).
- Platform: WordPress + WooCommerce, tema custom `vs-assets` (dist v7.1.4). Inline `<style>` di HTML hanya WP/WooCommerce (9.335 karakter :root preset WP + kecil-kecil), bukan CSS tema.
- Sumber: https://verdantmarketco.example — dicek terminal 29 Nov 2026.

- Font: Roobert (satu-satunya font-family tema; `font-family:Roobert,sans-serif`). Preload: `Roobert-Medium.woff2`. Tidak ada nama file woff2 lain di HTML.
- Warna token (hex tersering di CSS tema): #A8A094 (3×), #222423 (2×), #dad1c3 (2×), #8c8c8a (2×), #79fba1 (2×), #5c8afd (2×), #ff6a4d (2×), #e8e2d9 (2×), #a8a094 (2×), #5dda7e (2×), #F5F3EF, #BFB9B0, #847A6B, #f7f5f2, #7e7b73. Variabel warna tema: `--black_900`, `--grey_700` (dipakai hero). Meta theme-color #000000, color-scheme dark.
- Durasi & easing: easing (variabel :root, `app.css`): `--ease-out-cubic: cubic-bezier(.215,.61,.355,1)` (tersering di CSS, 41×); `--ease-out-expo: cubic-bezier(.19,1,.22,1)`; `--ease-out-quad: cubic-bezier(.25,.46,.45,.94)`; `--ease-out-quart: cubic-bezier(.165,.84,.44,1)`; `--ease-out-quint: cubic-bezier(.23,1,.32,1)`; `--ease-in-out-cubic: cubic-bezier(.645,.045,.355,1)`; `--ease-in-out-quad: cubic-bezier(.455,.03,.515,.955)`; `--easeSplit: cubic-bezier(.445,.05,.55,.95)`; `--ease-jitter-smooth: cubic-bezier(.5,0,0,1)`; `--ease-jitter-accelerate: cubic-bezier(1,0,1,1)`. Easing tersering mentah: `ease` (169×), `cubic-bezier(.215,.61,.355,1)` (41×), `ease-out` (26×), `ease-in-out` (18×). `transition-duration`: 0s (5×), .8s (4×), .6s (4×), .2s (2×), .3s (1×), .4s (1×). Transition shorthand umum: `all .3s var(--ease-out-cubic)`, `all .3s var(--ease-out-expo)`, `all .8s var(--ease-out-expo)`, `all .25s ease`, `background .3s ease`, `color .2s ease`, `opacity .15s/.2s ease`.
- **Transisi halaman (pixel dissolve) — dari `app.js` + `app.css`:**
  - View Transitions API: `html.pt-arrive::view-transition-new(root) { animation: vt-fade-in .01s linear both; }` (0,01 detik); `vt-fade-out .3s ease-in-out both` (0,3 detik); keyframes vt-fade-in/out = opacity 0↔1.
  - Overlay gelap saat transisi: `html.pt-cover:before { background:#222423 }`, isi halaman `opacity:0`.
  - Fade GSAP saat pindah halaman: `C.to(..., {opacity:s, duration:Tl/1e3, ease:"none"})` dengan `Tl = ad + ld`, `ad=300`, `ld=150` → **Tl = 450 ms = 0,45 detik**, ease none.
  - Jendela sessionStorage `vs-pt`: `Date.now() - f.ts < 5000` = 5 detik.
- **Pixel reveal (efek dissolve per-piksel, `data-pixel-reveal`) — dari `app.js`:**
  - Default: durasi `J0 = 600` ms (0,6 detik), ukuran sel `Q0 = 4` (px), jitter default `.3`, urutan default "center" (atau `data-pixel-order`).
  - Mode mosaic: langkah per level `sp = 110` ms, ukuran grid per level `ip=[192,96,48,24,8]` (desktop) / `rp=[96,32,8]` (tablet/mobile).
  - Fallback CSS (kalau JS belum siap): `animation: pixel-reveal-fallback-bg 0s 4s forwards` dan `pixel-reveal-fallback-show 0s 4s forwards` (delay 4 detik, durasi 0 detik).
  - Dipicu IntersectionObserver threshold .1; klaim manual via `br.play(r, n*.06)` (stagger 0,06 detik per elemen).
- Marquee: `--marquee-duration: 20s`; `animation: marquee-rtl var(--marquee-duration, 20s) linear infinite`; `c-tag-marquee 8s linear infinite`.
- Animasi lain: `fill-glow 1.6s ease-in-out infinite alternate`; `fill-shimmer 5s cubic-bezier(.45,0,.2,1) infinite paused`; `loadingContactForm 1s cubic-bezier(.215,.61,.355,1) infinite`; `ripple 5s ease-out infinite`; `tag-vibrate 5.5s ease-in-out infinite`.
- Keyframes (14): arrow-trim, c-tag-marquee, fadeIn, fill-glow, fill-shimmer, loadingContactForm, marquee-ltr, marquee-rtl, pixel-reveal-fallback-bg, pixel-reveal-fallback-show, ripple, tag-vibrate, vt-fade-in, vt-fade-out.
- **Jam footer (`.c-footer__clock`) — dari `app.js` (class Nm):** jam analog JS real-time, update per requestAnimationFrame (`FRAME_MS = 1e3/60` = 16,67 ms/frame); kecepatan jarum: jam `degPerMs = 360/432e5` (43.200.000 ms = 12 jam per putaran), menit `360/36e5` (3.600.000 ms = 1 jam), detik `360/6e4` (60.000 ms = 1 menit); fisika ikut mouse: `SPRING=.04`, `DAMPING` (nilai di kode), inertia jarum .2, damp jam .93 / menit .95 / detik .97. Bukan animasi berdurasi tetap — kontinu mengikuti waktu nyata + gerakan mouse.
- Video hero: `<video class="c-homepage-hero__media" data-src=".../playlist.m3u8" muted loop playsinline>` (Bunny CDN, renditions 480/720/1080) — video HLS loop, tanpa durasi di HTML (durasi = durasi file video, tidak tercatat di kode).
- `setTimeout` di `app.js`: 500, 250, 200, 150, 1500 ms (berbagai, bukan durasi animasi utama); `setInterval` 2× (250 ms — polling, dan GSAP ScrollTrigger syncInterval).
- Layout & mobile: hero `.c-homepage-hero { height:100svh; min-height:600px; background:var(--black_900); }`; judul `.c-homepage-hero__title { font-family:Roobert,sans-serif; font-weight:500; line-height:1.25; font-size:2.0833333333vw }` (desktop), 30px (breakpoint mobile); margin-bottom 2.7777777778vw / 40px / 30px. Judul adalah **H2** (`<h2 class="c-homepage-hero__title" data-text-mask ...>`), bukan H1. Breakpoint @media: min-width 1440px (304 aturan), max-width 1023px (269×), max-width 1440px (209×), max-width 767px (34×), max-width 999px (19×), min-width 1024px–1279px, max-width 1152px/720px/960px/864px; `hover:hover and pointer:fine` (26×). Radius tersering: 1.2rem (51×), .6rem (26×), 50% (14×), 2.4rem (12×), 12px (10×), 1.6rem (7×), .8rem (6×). Font-size tersering: 14px (95×), 16px (92×), 19px (76×), 15px (55×), 40px (43×), 13px (40×), 30px (30×), 20px (14×), 29px (12×), 60px (11×), 50px (10×), 79px (6×), 100px (5×), 70px (5×). Inline style transition di HTML: 0. Tidak ada `max-w-[...]` / `grid-cols-*` Tailwind (tema custom, bukan Tailwind).

- CATATAN PEMETAAN §8A (2/6 Terverifikasi):
  - r1 video hero — **TERPETAKAN**: video HLS `muted loop playsinline` (class `c-homepage-hero__media`, Bunny CDN playlist.m3u8, renditions 480/720/1080) — video benar-benar jalan/loop; durasi video = durasi file, **tidak tercatat** di kode. (Nilai yang terpetakan = sifat loop video, bukan angka durasi.)
  - r2 transisi halaman ke Shop, pixel dissolve — **TERPETAKAN**: transisi = View Transitions API + pixel overlay + fade GSAP **0,45 detik (Tl = ad 300 + ld 150 ms), ease none**; `vt-fade-in .01s linear both` (halaman baru) / `vt-fade-out .3s ease-in-out both` (halaman lama); overlay `#222423`; pixel reveal default **600 ms** (0,6 detik), sel 4px, jitter .3; fallback 0s delay 4 detik. (Pixel dissolve yang tertangkap mid-transition di observasi = efek `data-pixel-reveal` + view-transition ini.)
  - r3 hover "Shop Now" — BELUM — nilai terminal-only, JANGAN isi §8A. (Nilai hover generik ada: `all .3s var(--ease-out-cubic)`, `color .2s ease` — kandidat, bukan bukti hover "Shop Now".)
  - r4 hover kartu "Specular Devices" — BELUM — nilai terminal-only, JANGAN isi §8A. (Nilai hover generik sama — kandidat.)
  - r5 jam footer — BELUM — nilai terminal-only, JANGAN isi §8A. Kandidat (kecocokan belum pasti): jam footer `.c-footer__clock` adalah jam analog JS real-time — jarum detik 60.000 ms/putaran, menit 3.600.000 ms/putaran, jam 43.200.000 ms/putaran, update 16,67 ms/frame + fisika mouse (SPRING .04). Nilai ini cocok dengan elemen jam footer, tapi baris BELUM (tidak ada perubahan jelas antar screenshot) → terminal-only, JANGAN isi §8A.
  - r6 kolase komunitas scroll — BELUM — nilai terminal-only, JANGAN isi §8A. (Kandidat generik: pixel reveal 600 ms + IntersectionObserver threshold .1 — bukan bukti gerak kolase.)
