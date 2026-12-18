# Prompt Replika 1:1 — Terra & Clay Two Terra & Clay Two — https://terraclaytwo.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Terra & Clay Two Terra & Clay Two — https://terraclaytwo.example

Gabungan No. 497 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 ~02:28–02:35 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/collections/best-sellers). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Terra & Clay Two
- URL: https://terraclaytwo.example
- Jenis: situs e-commerce perawatan kulit, satu homepage + halaman kedua /collections/best-sellers.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Bar pengumuman hijau pucat; header krem; hero latar hitam dengan huruf kuning pucat/krem.
- Bentuk starburst kuning dengan teks "25% OFF EVERYTHING!".
- Panel promo hijau pucat; kartu produk di latar krem.
- Tanda "25% OFF EVERYTHING!" merah pada tiap kartu produk.
- Harga sale dengan harga reguler dicoret.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bar pengumuman hijau pucat: "BLACK FRIDAY DEAL! FREE MICELLAR WITH ORDERS $95+ →".
- Header krem: "Terra & Clay Two Terra & Clay Two" di kiri; navigasi "SHOP SALE", "BEST SELLERS", "3-STEP SYSTEM", "BUNDLES & SETS", "SKIN QUIZ", "PRO TIPS"; "Search" dan "CART" di kanan.
- Hover navigasi 2×: pertama "BEST SELLERS" — tidak ada perubahan dropdown yang terlihat di screenshot akhir; kedua "SHOP SALE" — dropdown krem terbuka menampilkan "CLEANSE", "TREAT", "HYDRATE", "PROTECT", "BUNDLES & SETS", "SHOP ALL" dan kartu unggulan "THE 3 STEP SYSTEM FOR CLEAR SKIN — $106.50-$114.00" (reguler "$142.00-$152.00").

## 4. Hero

- Latar hitam, huruf kuning pucat/krem: "we ONLY DO THIS once A YEAR" dan, pada bentuk starburst kuning, "25% OFF EVERYTHING!", dengan foto produk, foto model, dan pil "SHOP SALE".

## 5. Isi homepage

### 5.1 Panel promo

- Panel hijau pucat "TODAY ONLY! WE'RE GIVING AWAY FREE STUFF" — "*with every order over $95, you'll get a FREE MICELLAR CLEANSING PADS jar while supplies last" dan "MICELLAR CLEANSING PADS".

### 5.2 "25% OFF: BEST SELLERS"

- "25% OFF: BEST SELLERS" dengan kartu-kartu berikut (harga sale Black Friday 25% OFF dari screenshot; harga reguler dicoret):
  - "MANDELIC CLEARING SERUM — Glass skin in a bottle. — $40.50-$69.00" (reguler "$54.00-$92.00")
  - "OMEGA RICH MOISTURIZER — $48.00" (reguler "$64.00")
  - "STUDIO-SMOOTH MICRODERMABRASION TREATMENT SCRUB — $33.00" (reguler "$44.00")
  - "SCREENTIME NON-COMEDOGENIC HYDRATING SUNSCREEN SPF30 — $28.50" (reguler "$38.00")
  - "MICELLAR CLEANSING PADS — $18.00" (reguler "$24.00")
  - "CLEAN CLEAN CLEANSER — $12.00-$25.50" (reguler "$16.00-$34.00")
  - "THE SYSTEM MINI KIT — $28.50" (reguler "$38.00")
- Tiap kartu ditandai "25% OFF EVERYTHING!" merah, dengan tombol "ADD TO CART" atau "CHOOSE OPTIONS" dan rating bintang di screenshot, contoh "(366)", "(634)" (rating tidak dilekatkan ke produk tertentu dalam laporan).

### 5.3 "MEET Terra & Clay Two"

- "MEET Terra & Clay Two" — "Terra & Clay Two knows good skin. As a licensed esthetician and New York's Acne Whisperer, she's transformed the skin of thousands." dan "Learn more about Terra & Clay Two".

### 5.4 Press dan Instagram

- Pita press dengan "InStyle", "New York" dan "VOGUE" yang sebagian terlihat.
- Grid Instagram "@terraclaytwo" — sebagian besar gambarnya masih memuat / tile krem kosong di screenshot (lihat bagian 12).

## 6. Footer

- Footer dengan "Explore", "Help", "Get on the list" dan "© 2026, Terra & Clay Two Terra & Clay Two".

## 7. Halaman kedua — /collections/best-sellers (https://terraclaytwo.example)

- "Home > Best Sellers", judul "Best Sellers", "7 Items", "FILTERS" di kiri untuk "ALL PRODUCTS ARE" (Non-Comedogenic, Fragrance-Free, Vegan, Derm-Tested), "PRODUCT TYPE", "BENEFITS" dan "FORMULATED FOR", dan harga sale yang sama seperti di atas, contoh "MANDELIC CLEARING SERUM — $40.50-$69.00" dan "OMEGA RICH MOISTURIZER — $48.00".

## 8. Animasi

- Saat load: hero muncul di latar hitam; tanpa fade yang teramati.
- Saat scroll: kartu best-seller dan bagian-bagian berikutnya muncul saat masuk viewport (reveal).
- Hover navigasi: dropdown "SHOP SALE" terbuka (tanpa slide/fade teramati); hover "BEST SELLERS" tidak menunjukkan perubahan dropdown.
- Pop-up email muncul saat scroll: "BETTER SKIN FOR LESS: BLACK FRIDAY IS HERE!" dengan kolom email dan "SUBMIT" — ditutup dengan X tanpa mengisi; pop-up hanya §12 (lihat bagian 12).
- Reload kedua menampilkan hero dan bar pengumuman yang sama.
- Tidak ada durasi animasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero appears on load | Load, hero | BELUM TERAMATI (muncul tanpa fade teramati) | tidak tercatat |
| 2 | Scroll reveal best-seller cards + later sections | Scroll, homepage | Terverifikasi | 0.6s, cubic-bezier(0, 0, .3, 1), stagger 75ms (sumber: INSPEKSI TERMINAL) |
| 3 | Nav dropdown (SHOP SALE) opening | Hover, header nav | BELUM TERAMATI (dropdown terbuka tanpa slide/fade teramati) | tidak tercatat |
| 4 | Email pop-up appearing on scroll | Scroll, homepage | BELUM TERAMATI (pop-up overlay; hanya §12) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar pengumuman "BLACK FRIDAY DEAL! FREE MICELLAR WITH ORDERS $95+ →" — header "Terra & Clay Two Terra & Clay Two" — hero "we ONLY DO THIS once A YEAR" / "25% OFF EVERYTHING!" — panel "TODAY ONLY! WE'RE GIVING AWAY FREE STUFF" — "25% OFF: BEST SELLERS" (7 kartu) — "MEET Terra & Clay Two" — pita press — grid Instagram "@terraclaytwo" — footer ("Explore", "Help", "Get on the list", "© 2026, Terra & Clay Two Terra & Clay Two"). Halaman kedua /collections/best-sellers: "Home > Best Sellers" — "Best Sellers" / "7 Items" — "FILTERS" — harga sale yang sama.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Harga di build adalah harga SALE Black Friday 25% OFF dari screenshot. Harga katalog reguler dari agen Poppy / API (The System Mini Kit $38.00, Acne Essentials $78.00, Mandelic Clearing Serum $54.00–$92.00, Double Cleanse Bundle $70.00, The 3 Step System for Clear Skin $142.00–$152.00, Temp Check Hot & Cold Therapy Mask Duo $90.00, Nice Ice Toner Pods $15.00–$48.00, Screentime Sunscreen SPF30 $38.00, Fridge to Terra & Clay Two Blemish Defense Mist $38.00) adalah data API / page data — hanya §12, bukan build.
- Foto produk, foto model, dan foto "MEET Terra & Clay Two" diganti placeholder berlabel (bukan foto asli).
- Bentuk starburst kuning digambar sebagai bentuk dekoratif (bukan aset asli).
- Rating bintang contoh "(366)", "(634)" tidak dilekatkan ke produk tertentu; rating tidak dibangun per produk.
- Jenis tombol per produk ("ADD TO CART" vs "CHOOSE OPTIONS") tidak dilekatkan satu per satu dalam laporan; di build, produk berharga rentang memakai "CHOOSE OPTIONS" dan produk harga tunggal memakai "ADD TO CART".
- Dropdown nav "SHOP SALE" di build muncul instan saat hover (tanpa animasi), sesuai pengamatan bahwa dropdown terbuka tanpa slide/fade teramati; durasi 0.2s dari terminal tidak dipakai karena gerakannya tidak terverifikasi.
- Reveal saat scroll di build memakai nilai terukur terminal: slideIn/fadeIn 0.6s, cubic-bezier(0, 0, .3, 1), stagger 75ms per urutan.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pop-up email: "BETTER SKIN FOR LESS: BLACK FRIDAY IS HERE!" dengan kolom email dan "SUBMIT" — muncul saat scroll, ditutup dengan X tanpa mengisi; tidak ada di build.
- Harga katalog dari agen Poppy (API, bukan screenshot): The System Mini Kit $38.00, Acne Essentials $78.00, Mandelic Clearing Serum $54.00–$92.00, Double Cleanse Bundle $70.00, The 3 Step System for Clear Skin $142.00–$152.00, Temp Check Hot & Cold Therapy Mask Duo $90.00, Nice Ice Toner Pods $15.00–$48.00, Screentime Sunscreen SPF30 $38.00, Fridge to Terra & Clay Two Blemish Defense Mist $38.00 — semuanya USD dan in stock; itu harga reguler, sedangkan harga di screenshot adalah harga sale 25% OFF.
- Sebagian besar gambar grid Instagram masih memuat / tile krem kosong di screenshot (satu tile abu-abu dengan ikon Instagram terlihat); teks kutipan press tidak penuh.
- Detail potret "MEET Terra & Clay Two" tertutup pop-up di satu tampilan.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://terraclaytwo.example — dicek terminal 28 Nov 2026 ~02:50 Makkah, homepage HTTP 200, 513.818 byte, Shopify (tema Dawn turunan + blok kustom `ia-*`).
- File CSS: total 90 link stylesheet di HTML; yang diunduh & dibedah (11 file utama + inline `<style>`): `base.css` — 70.659 byte; `component-card.css` — 12.684 byte; `component-slider.css` — 7.869 byte; `section-footer.css` — 7.395 byte; `component-slideshow.css` — 3.647 byte; `ia-banner.css` — 2.822 byte; `component-mega-menu.css` — 2.588 byte; `ia-typography.css` — 2.332 byte; `section-product-carousel.css` — 2.237 byte; `section-press.css` — 1.492 byte; `ia-button.css` — 824 byte. Inline `<style>` di homepage: 70.993 karakter (variabel tema color-scheme + okeReviews). File CSS lain yang TIDAK dibedah (di luar 11 di atas, mis. component-cart-*, component-price, quantity-popover, app-insta-feed, freegifts): tidak tercatat — bukan bagian animasi §8A (hero / scroll reveal / dropdown nav / pop-up email).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Variabel `:root` di base.css: `--duration-short: .1s`, `--duration-default: .2s`, `--duration-medium: .3s`, `--duration-long: .5s`, `--duration-extra-long: .6s`, `--duration-extra-longer: .75s`, `--duration-extended: 3s`, `--duration-announcement-bar: .25s` | `.1s` / `.2s` / `.3s` / `.5s` / `.6s` / `.75s` / `3s` / `.25s` | — | base.css |
| `--ease-out-slow: cubic-bezier(0, 0, .3, 1)` | — | cubic-bezier(0, 0, .3, 1) | base.css |
| `--animation-slide-in: slideIn var(--duration-extra-long) var(--ease-out-slow) forwards` (= slideIn .6s cubic-bezier(0,0,.3,1) forwards) | `.6s` | cubic-bezier(0, 0, .3, 1) | base.css |
| `--animation-fade-in: fadeIn var(--duration-extra-long) var(--ease-out-slow)` (= fadeIn .6s cubic-bezier(0,0,.3,1)) | `.6s` | cubic-bezier(0, 0, .3, 1) | base.css |
| Keyframes: `slideIn`, `fadeIn`, `animateMenuOpen`, `animateAmbient` (30s linear infinite — rotasi 0→360° + translate/scale 1.2), `animateLocalization`, `appear-down`, `pageFly`, `rotator`, `spin`, `translateAnnouncementSlideIn`, `translateAnnouncementSlideOut`, `dash`, `fly`, `indeterminateAnimation`, `animated-checkmark-fill`, `oke-fade-in`, `oke-spin` | `animateAmbient 30s` | linear, infinite | file yang dibedah |
| Announcement bar (pita "BLACK FRIDAY DEAL"): `animation-duration: var(--duration-announcement-bar)` (= .25s), `animation-timing-function: ease-in-out`; slide masuk/keluar `translateAnnouncementSlideIn/Out` dengan `animation-delay: var(--duration-announcement-bar)` | `.25s` | ease-in-out | base.css |
| Scroll reveal: `.scroll-trigger:not(.scroll-trigger--offscreen).animate--slide-in` → `animation: var(--animation-slide-in)`; `.animate--fade-in` → `var(--animation-fade-in)`; `animation-delay: calc(var(--animation-order) * 75ms)` (stagger 75ms per urutan) | `.6s`, stagger 75ms | cubic-bezier(0, 0, .3, 1) | base.css |
| Mega-menu / dropdown nav: `animation: animateMenuOpen var(--duration-default) ease` (= .2s); submenu `.header__submenu` — `transition: opacity var(--duration-default) ease, transform var(--duration-default) ease`; header search/modal `transform .15s ease, opacity .15s ease` | `.2s` / `.15s` | ease | component-mega-menu.css |
| Slideshow/hero: `.slideshow__slide` — `transition: transform .15s ease, opacity .15s ease`; slider — `transition: transform .2s ease-in-out` | `.15s` / `.2s` | ease / ease-in-out | component-slideshow.css |
| Kartu produk: `.media` img — `transition: opacity .4s cubic-bezier(.25,.46,.45,.94)`; hover card — `transition: transform var(--duration-long) ease, box-shadow var(--duration-long) ease` (= .5s) | `.4s` / `.5s` | cubic-bezier(.25,.46,.45,.94) / ease | component-card.css |
| Tombol/link: `transition: box-shadow var(--duration-short) ease` (= .1s); `.underlined-link` — `transition: text-decoration-thickness ease .1s`; panah — `transition: transform var(--duration-short) ease` | `.1s` | ease | base.css / ia-button.css |

- Font: heading/body `--font-heading-family: 'AkkuratMono', sans-serif`; `--font-body-family: 'AkkuratMono', sans-serif`; `--font-alt-family: 'Akkurat', sans-serif`. Nama font terukur di file: `Akkurat`, `AkkuratMono`, `Assistant` (dipakai di blok tertentu), font widget review `oke-widget-icons` (ikon). Skala font: `--font-heading-scale: 1`, `--font-body-scale: 1`.
- Warna token: skema default `.color-scheme-1` (inline style homepage): `--color-background: 236,233,227` (rgb — krem `#ece9e3`), `--color-foreground: 41,41,41`, `--color-background-contrast: 184,173,151`, `--color-shadow: 41,41,41`, `--color-button: 41,41,41`, `--color-button-text: 255,255,255`, `--color-secondary-button: 236,233,227`, `--color-secondary-button-text: 41,41,41`, `--color-link: 41,41,41`, `--color-badge-foreground: 41,41,41`, `--color-badge-background: 236,233,227`, `--color-badge-border: 41,41,41`, `--gradient-background: #ece9e3`. Hex yang sering muncul di CSS yang dibedah: `#303030` (75×), `#FFFFFF` (22×), `#292929` (13×), `#616161` (13×), `#000` (8×), `#F3F3F3`, `#2332D5`, `#d6cec2` (token okeReviews), `#867d70`, `#c0b9af`, `#F0F0F0`, `#005BD3`, `#DEE6FF`, `#8051FF`, `#24B263`, `#CDFEE1`, `#FFF8DB`, `#4F4700`, `#29845A`, `#f8981d`, `#B5B5B5`, `#dad6cf`, `#ece9e3`. Token okeReviews: `--oke-button-backgroundColor: #d6cec2`, hover `#c0b9af`, teks `#292929`, `--oke-text-primaryColor: #404040`, `--oke-highlightColor: #292929`.
- Breakpoint media query: `750px` (59×) / `749px` (25×) — batas mobile/desktop utama (standar Dawn); `990px` (22×) / `989px` (9×) — batas desktop lebar; `1024px` (9×), `1025px` (1×), `768px` (1×).
- Border-radius: `--buttons-radius: 36px`, `--inputs-radius: 40px`, `--media-radius: 0px`, `--popup-corner-radius: 0px`, `--badge-corner-radius: 4.0rem`. Di aturan: `var(--inputs-radius)` (6×), `var(--media-radius)` (4×), `50%` (4×), `var(--text-boxes-radius)` (3×), `var(--buttons-radius-outset)` (3×), `var(--product-card-corner-radius)` (1×), `var(--collection-card-corner-radius)` (1×), `var(--blog-card-corner-radius)` (1×), `0` (3×), `100%` (2×).
- Ukuran teks: variabel tipografi (`--ia-text-*`, inline style): `--ia-text-h0: 42px` (mobile) / `52px` (desktop), `--ia-text-h1: 32px` / `42px`, `--ia-text-h2: 24px` / `32px`, `--ia-text-h3: 20px` / `26px`, `--ia-text-h4: 15px`, `--ia-text-h5: 12px` / `13px`, `--ia-text-h6: 14px`. `h1, .h1 { font-size: var(--ia-text-h1, 2rem) }` → 32px mobile / 42px desktop; `.h0 { font-size: var(--ia-text-h0, 2rem) }` (42px/52px). Heading Dawn: h0 `clamp(calc(var(--font-heading-scale) * 5.6rem), 14vw, calc(var(--font-heading-scale) * 7.2rem))`, h2 `calc(var(--font-heading-scale) * 3rem)`, h3 `calc(var(--font-heading-scale) * 2rem)`. Body: 1.4rem (13×), 1.2rem (11×), 1.6rem (4×), 14px, 12px; caption 1rem; badge 1.1rem; harga kartu 1.5rem–1.675rem; quote 2.2rem (≥1024px) / 2.6rem. Grid spacing: `--grid-desktop-horizontal-spacing: 16px`, `--grid-desktop-vertical-spacing: 16px`, `--grid-mobile-horizontal-spacing: 8px`, `--grid-mobile-vertical-spacing: 8px`.
- H1 / container / grid: H1 homepage `<h1 class="heading">` (hero Black Friday) dan `<h1 class="header__heading">` (logo header). Aturan: `h1, .h1 { font-size: var(--ia-text-h1, 2rem) }`, `font-family: var(--font-heading-family)`, `letter-spacing: var(--ia-letter-spacing-heading, -.6px)`, `line-height: var(--ia-line-height-heading, 1.2)`. `.page-width { max-width: 100%; margin: 0 auto; padding: 0 1.6rem }` (desktop `padding: 0 6rem` / `padding-left/right: 3rem`); `.page-width--full { padding: 0 22px }` (desktop 3rem); `.page-width--narrow { padding: 0 9rem }`. Grid: `.grid--6-col-desktop .grid__item { width: calc(16.66% - var(--grid-desktop-horizontal-spacing) * 5 / 6) }`; `.grid--1-col-desktop { flex: 0 0 100% }` (kelas grid Dawn standar 1–6 kolom).
- Inline style relevan: inline `<style>` 70.993 karakter — definisi semua `.color-scheme-*` (skema 1–6+), variabel `--oke-*` (widget review), dan variabel `--ia-text-*` per breakpoint.
- Yang BELUM TERAMATI: durasi pop-up email tidak ada di CSS yang dibedah (kemungkinan di JS/app pihak ketiga) → tidak tercatat. Dari 90 stylesheet, 79 tidak dibedah (di luar animasi §8A). Durasi 15s / 20s / 120s / 25s / 6s / 1.4s yang muncul di hitungan mentah berasal dari animasi ambient/rotator/oke-widget di file yang dibedah — nilai pastinya per keyframes: `animateAmbient` 30s (tercatat di atas); sisanya tidak dipetakan ke selector §8A, jadi tidak dicatat sebagai durasi animasi situs.
