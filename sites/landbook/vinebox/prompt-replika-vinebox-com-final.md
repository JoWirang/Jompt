# Spesifikasi Replika 1:1 — Loom & Field Plus — https://loomfieldplus.example

Gabungan No. 746 (DPS batch 110, Landbook). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2×. Observasi BERHENTI di dialog cookie (PARTIAL, grup cookie #20) — tidak ada scroll, hover, atau halaman kedua yang dilakukan. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik.

## 1. Identitas

- Nama situs: Loom & Field Plus
- URL: https://loomfieldplus.example
- Jenis: toko wine online (wine advent calendar, langganan, corporate gifting).
- Bahasa: EN.
- Observasi PARTIAL — grup cookie #20: dialog cookie menutupi kiri bawah halaman dan overlap hero; observasi dihentikan setelah bagian atas tertangkap.

## 2. Struktur

- Announcement bar hitam di atas.
- Header putih dengan wordmark "Loom & Field Plus" hitam dan navigasi.
- Hero foto burgundy gelap: kotak advent wine terbuka dengan detail pink dan emas, gelas wine, dan tangan mengangkat sebuah tube; teks putih di kiri.
- Dialog cookie menutupi kiri bawah + overlap hero (tidak dibangun; teksnya di §12).
- Urutan halaman: announcement bar — header — hero.

## 3. Warna

- Announcement bar hitam; header putih dengan wordmark hitam; hero berlatar foto burgundy gelap dengan detail pink dan emas, teks putih.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark "Loom & Field Plus" hitam tebal di header putih; judul hero putih besar di atas foto; teks pendukung putih.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Announcement bar satu baris penuh lebar di atas.
- Header satu baris: wordmark "Loom & Field Plus" di kiri, navigasi "Holiday Shop", "Shop", "Subscription", "Corporate Gifting", "Sale", "Early Black Friday".
- Hero foto penuh lebar dengan teks putih di kiri.

## 6. Komponen

- Announcement bar: "BLACK FRIDAY STARTS NOW | 20% Off Sitewide, Applied At Checkout".
- Header: "Loom & Field Plus" — "Holiday Shop" — "Shop" — "Subscription" — "Corporate Gifting" — "Sale" — "Early Black Friday".
- Hero: "12 Nights of Wine" — "ENJOY 20% OFF SITEWIDE" — "Shop Holiday" — "20% OFF Everything" — "12 NIGHTS OF WINE" — "THE wine experience of the holiday season is back, and they're going fast!" — paragraf "The world's first wine advent and annual sell-out sensation, 12 Nights of Wine™ is here and you won't want to miss this year's Velvet and Vine collections. These sell out every year for a reason!"

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Announcement bar: "BLACK FRIDAY STARTS NOW | 20% Off Sitewide, Applied At Checkout"
- Header: "Loom & Field Plus" / "Holiday Shop" / "Shop" / "Subscription" / "Corporate Gifting" / "Sale" / "Early Black Friday"
- Hero: "12 Nights of Wine" / "ENJOY 20% OFF SITEWIDE" / "Shop Holiday" / "20% OFF Everything" / "12 NIGHTS OF WINE" / "THE wine experience of the holiday season is back, and they're going fast!" / "The world's first wine advent and annual sell-out sensation, 12 Nights of Wine™ is here and you won't want to miss this year's Velvet and Vine collections. These sell out every year for a reason!"

## 8. Animasi

- Tidak ada gerak yang tertangkap dalam dua keadaan (dua load menunjukkan keadaan yang sama).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load | Hero slideshow | Tidak ada gerak tertangkap dalam dua keadaan | BELUM | tidak tercatat | Slideshow hanya 1 slide, autoplay mati — tidak tercatat |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak teramati — observasi berhenti di dialog cookie sebelum halaman kedua dibuka. Tidak ada halaman kedua yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — grup cookie #20: dialog cookie menutupi kiri bawah halaman dan overlap hero; observasi dihentikan setelah announcement bar, header, dan hero tertangkap. Dialog cookie TIDAK dibangun; teksnya hanya di §12.
- Hover tidak dites dan halaman kedua tidak dibuka (observasi berhenti di dialog cookie) — keduanya tertunda, menunggu keputusan Jo.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; satu-satunya baris §8A BELUM, durasi "tidak tercatat").

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie — teks yang terlihat di screenshot: "This website uses cookies", "We use cookies to personalize content and ads and to analyze our traffic. We also share information about your use of our site with our advertising and analytics partners who may combine it with other information you have provided to them or that they have collected from your use of their services. Read more", tombol "Accept all", "Decline all", "SHOW DETAILS" — TIDAK dibangun; teksnya hanya dicatat di sini.
- Hover (semua elemen) — tidak dites.
- Halaman kedua — tidak dibuka.
- Bagian halaman di bawah hero — tidak teramati (observasi berhenti di dialog cookie).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 268.962 B (curl 1×, UA Mozilla/5.0 X11 Chrome). Shopify (tema Dawn). Cek silang curl: "12 Nights of Wine" 6×. File mentah hanya di /tmp/vinebox-cek, sudah dihapus setelah selesai.

- CSS diunduh: `base.css` (HTTP 200, 54.140 B) + `component-slider.css` (8.061 B) + `component-slideshow.css` (3.688 B) + `section-image-banner.css` (7.346 B) + `component-card.css` (5.729 B). Total 5 file, 78.969 karakter. 29 blok `<style>` inline di homepage (termasuk token tema). File CSS lain yang dirujuk homepage (component-cart, newsletter, dsb.) TIDAK diunduh — bukan elemen hero.
- Font: `--font-body-family: "Nunito Sans", sans-serif`; `--font-heading-family: "Playfair Display", serif` (keduanya dari `<style>` inline tema di homepage; "Inter" juga muncul di HTML sebagai font fallback aplikasi). Heading banner `.banner__heading` class `h0`: `font-size: calc(var(--font-heading-scale) * 4rem)` mobile / `* 5.2rem` desktop; `.h1`: 3rem / 4rem.
- Warna token: token warna Shopify berupa variabel (`--color-base-text`, `--color-base-background-1`, `--color-base-accent-1/2`, `--color-base-solid-button-labels`) — nilai hex-nya TIDAK ada di CSS yang diunduh (didefinisikan di settings tema, bukan di base.css); satu-satunya hex literal di 5 file CSS: `#000` (3×). Banner box desktop transparan: `--color-foreground: 255, 255, 255`.
- Breakpoint: `(min-width: 750px)` 32×, `(max-width: 749px)` 19×, `(min-width: 990px)` 15×, `(max-width: 989px)` 7×, `(min-width: 1400px)` 1×; `(prefers-reduced-motion: reduce)` 4×.
- Border-radius: `50%` (2×), `.4rem` (2×), `100%` (1×); radius kotak teks banner mengikuti `var(--text-boxes-radius)` (nilai tidak tercatat di CSS yang diunduh).
- Ukuran teks: `1.4rem` (9×), `1.2rem` (5×), `1.6rem` (5×), `1.5rem` (3×), `1rem` (3×), `1.8rem` (2×).
- H1: `<h1 class="header__heading">` — berisi logo `<img … alt="Loom & Field Plus">`, BUKAN teks. Judul hero "Early Black Friday" adalah `<h2 class="banner__heading h0">` (class `banner__heading h0` juga muncul 2× lagi sebagai `h0`).
- Container/grid: `.page-width { max-width: var(--page-width); margin: 0 auto; padding: 0 1.5rem }`, `--page-width: 120rem`, `--page-width-margin: 0rem`; padding desktop `0 5rem`. Slideshow `.slideshow__text.banner__box` `max-width: 54.5rem` (desktop 71rem, ≥1400px 90rem); banner medium `min-height: 56rem` desktop / 34rem mobile; `.banner__box` padding `4rem 3.5rem`.
- Keyframes: `animateMenuOpen` (1×, dipakai `animation: animateMenuOpen var(--duration-default) ease` — menu drawer, bukan hero).
- CATATAN PEMETAAN §8A:
  - r1 — hero slideshow, no motion (BELUM): tidak tercatat (konsisten dengan observasi — memang tidak ada gerak). Slideshow homepage HANYA 1 slide (`aria-label="1 of 1"` 1×) dengan `data-autoplay="false"` dan `data-speed="3"` pada `#Slider-template--15407885156449__slideshow` — autoplay MATI dan tidak ada slide kedua untuk diganti. Tidak ada transition/animation pada `.slideshow__slide` / `.slideshow__media` di `component-slideshow.css`. Nilai `data-speed="3"` adalah setting tema Shopify (detik, saat autoplay aktif) — autoplay mati di sini, jadi BUKAN durasi gerak yang teramati.
  - Terminal-only, jangan isi §8A: token durasi tema `--duration-short: .1s`, `--duration-default: .2s`, `--duration-long: .5s`; transisi umum `transition: opacity .4s cubic-bezier(.25,.46,.45,.94)`, `transition: transform .15s ease, opacity .15s ease`, `transition: transform .2s ease-in-out`, `transition: transform var(--duration-long) ease`; kontrol autoplay `.slideshow__autoplay .icon-play/.icon-pause { transition: transform .15s ease, opacity .15s ease }`, hover `svg { transform: scale(1.1) }`.
