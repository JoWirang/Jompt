# Prompt Replika 1:1 — Bramble & Oak Craft — https://brambleoakcraft.example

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

---

# Spesifikasi Replika 1:1 — Bramble & Oak Craft — https://brambleoakcraft.example

Gabungan No. 313 (DPS batch 23, Landbook). Diobservasi live 27 Nov 2026 (15:48–15:58 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Our story). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup. Cookie banner ADA di bagian bawah dan dibiarkan tanpa disentuh. Situs mengarahkan sendiri (geo-location) ke https://brambleoakcraft.example (Arab Saudi / SAR) setelah kotak lokasi pengiriman dikonfirmasi dengan Enter.

## 1. Identitas

- Nama situs: Bramble & Oak Craft
- URL: https://brambleoakcraft.example (mengarah sendiri ke https://brambleoakcraft.example setelah konfirmasi lokasi).
- Jenis: situs e-commerce sepatu (sneaker), satu homepage + halaman kedua Our story.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Bar pengumuman hitam, header putih, wordmark "Bramble & Oak Craft" hitam besar.
- Footer biru gelap.
- Foto produk berlatar abu-abu pucat.
- Jenis huruf sans polos; huruf kecil semua untuk navigasi; huruf sangat besar untuk hero.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bar pengumuman hitam (berputar): "Black Friday: 30% Off Sitewide | New arrivals + Extra 30% off sale." / "Shop New Arrivals".
- Navigasi: wordmark besar "Bramble & Oak Craft" / "Women" "Men" (kontrol "Opens submenu for Women" tetap tertutup).
- Hover "Women" 2×: tidak ada submenu yang terbuka dan tidak ada perubahan yang terlihat.
- Halaman kedua dicapai lewat tautan "About" di footer.

## 4. Hero

- "Black Friday. 30% Off Sitewide."
- "Find your next pair with 30% off sitewide, including new arrivals. Take an extra 30% off sale — for" [terpotong, tidak dilengkapi].
- Tombol: "Shop Women's" / "Shop Men's".
- Hero adalah foto split dua foto gaya hidup (wanita berjas karat di atas sepeda; pria berjaket oranye dengan anjing cokelat).

## 5. Isi homepage

### 5.1 "Black Friday Picks" — "Shop Now"

- "Black Friday Picks" / "Shop Now".
- Produk (harga dalam riyal Saudi seperti yang terlihat di situs live, setelah geo-confirmation):
  - "John Hairy - Green — Men's — 1,550.00 SR"
  - "John Delavè - Grey — 1,500.00 SR"
  - "John Pearl - Cream — Women's — 1,400.00 SR"
  - "Monza Anthracite — 1,500.00 SR"
  - "Monza Patent - Burgundy — 1,550.00 SR"
  - "Monza Frost — 1,500.00 SR"
  - "Monza Hairy - Brown — 1,650.00 SR"
  - "Jack Nappa - Brown — 1,400.00 SR"
  - "Jack Suede - Blue — 1,500.00 SR"
- Masing-masing dengan badge "30% OFF" dan beberapa dengan "+1 Color".
- Hover tile produk "John Hairy - Green" 2×: tidak ada perubahan yang terlihat (tidak ada pergantian gambar, tidak ada quick-add).
- Foto produk pertama kali tampil sebagai kotak abu-abu kosong dan baru muncul (sneaker di atas latar abu-abu) setelah di-scroll ke dalam tampilan dan ditunggu — efek lazy-load / skeleton, bukan fade yang didokumentasikan.

### 5.2 Bagian fitur

- "John Ovine" — "Hand-brushed leather and tonal suede detailing give this classic style a refined finish. Understated" [terpotong, tidak dilengkapi].
- "John Delavè" — "Soft rose tones and a gently faded finish. The John returns in washed suede, accented with smooth na" [terpotong, tidak dilengkapi].
- "On Repeat" — "Best sellers and standout styles worth a closer look."
- "Explore the Icons".

### 5.3 Newsletter / penutup

- "Free shipping on US orders $200+" / "Holiday Return Extended" / "Step Into Our World" / "Sign up today and enjoy 30% off sitewide, including new arrivals." / "Be the first to discover exclusive launches, news & offers."
- Form newsletter: "First name*" / "Last name*" / "Your email address*" / "Subscribe" / "I confirm that I have read and understand the privacy policy".

## 6. Footer

- Judul footer: "Customer services" / "About & Legal" / "Socials".
- "SHIPPING TO: Saudi Arabia / SAR" / "NYC/BOS" / "© 2026 | Bramble & Oak Craft s.r.l. | P.IVA 04339810402".

## 7. Halaman kedua — Our story (https://brambleoakcraft.example)

- "The World Of Bramble & Oak Craft" / "Bramble & Oak Craft blends timeless design, thoughtful details and modern influence to create more than just footwe" [terpotong, tidak dilengkapi].
- "Founded in 2014 in Forli, Italy, Bramble & Oak Craft has always been an exploration of creativity, personal style," [terpotong, tidak dilengkapi].
- "HOW IT ALL BEGAN" / "You Can Surf Later" / "LATEST FROM Bramble & Oak Craft" / "SS26 Campaign" / "Our Spring/Summer 2026 collection is shaped by a slower rhythm, where every detail speaks for itself" [terpotong, tidak dilengkapi].
- "Meticulously crafted across Europe, each Bramble & Oak Craft pair is created for those who make standing out their" [terpotong, tidak dilengkapi].
- "REDEFINING MODERN FOOTWEAR" / "Commitment" / "Bramble & Oak Craft is a forward-thinking brand dedicated to designing and making products that contribute to a cle" [terpotong, tidak dilengkapi].
- "Packaging & Shipping" / "Excess packaging is a thing of the past. You can expect Bramble & Oak Craft orders to be packed in our patented reu" [terpotong, tidak dilengkapi].
- "Our Pillars" / "Craftsmanship. Comfort. Culture."
- Kedua video di halaman ini menampilkan teks "Unable to play media." (kondisi lingkungan) — diganti placeholder berlabel di build.

## 8. Animasi

- Bar pengumuman berputar: pesan berubah antar tangkapan ("Black Friday: 30% Off Sitewide | New arrivals + Extra 30% off sale." ↔ "Shop New Arrivals").
- Foto produk muncul dari kotak abu-abu kosong setelah di-scroll ke dalam tampilan dan ditunggu — tampilan lazy-load / skeleton, bukan fade yang didokumentasikan.
- Kotak lokasi pengiriman ("WELCOME / Please select your shipping location") muncul saat load — kemunculan gate, bukan animasi.
- Hover "Women" 2×: submenu tetap tertutup, tidak ada perubahan yang terlihat.
- Hover tile produk "John Hairy - Green" 2×: tidak ada perubahan yang terlihat.
- Panah carousel di baris produk (panah kiri nonaktif, panah kanan) tidak dipakai — pergantian tidak diuji.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Announcement bar message changing (Black Friday ↔ Shop New Arrivals) | Automatic, top of page | Terverifikasi | tidak tercatat |
| 2 | Product photographs appearing from empty grey rectangles | Scroll into view, Black Friday Picks / Explore the Icons | BELUM TERAMATI (tampilan lazy-load / skeleton; bukan fade yang didokumentasikan) | tidak tercatat |
| 3 | Welcome location box appearing / dimming the page | Load, homepage | BELUM TERAMATI (kemunculan gate; gate tidak pernah direplika di build) | tidak tercatat |
| 4 | "Women" submenu opening | Hover, header | BELUM TERAMATI (submenu tetap tertutup pada kedua hover) | tidak tercatat |
| 5 | Product hover image swap / quick-add | Hover, John Hairy - Green tile | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |
| 6 | Carousel arrows (disabled left arrow, right arrow) in product rows | Click, product carousels | BELUM TERAMATI (panah tidak dipakai; pergantian tidak diuji) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: kotak lokasi pengiriman (gate) — bar pengumuman — header "Bramble & Oak Craft" — hero "Black Friday. 30% Off Sitewide." — "Black Friday Picks" — bagian fitur "John Ovine" / "John Delavè" / "On Repeat" / "Explore the Icons" — newsletter "Step Into Our World" — footer. Halaman kedua Our story: "The World Of Bramble & Oak Craft" — "HOW IT ALL BEGAN" — "LATEST FROM Bramble & Oak Craft" — "REDEFINING MODERN FOOTWEAR" — "Packaging & Shipping" — "Our Pillars".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto produk, foto hero, dan video halaman Our story diganti placeholder berlabel (bukan foto/video asli; tidak ada pemutaran video di build).
- Kalimat yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.
- Interval rotasi bar pengumuman di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Kotak abu-abu kosong saat load tidak direplika sebagai efek; foto produk ditampilkan langsung sebagai placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Kotak lokasi pengiriman (gate, bukan cookie banner) muncul saat pertama tiba: "WELCOME" / "Please select your shipping location" / "Shipping To: Saudi Arabia / SAR". Tombol "Confirm Shipping Location" tidak merespons klik langsung (dilaporkan tertutup) dan tidak hilang setelah ditunggu 10 detik; menekan Enter pada tombol berhasil dan halaman berpindah ke brambleoakcraft.example Gate ini TIDAK direplika di build.
- Sebelum konfirmasi geo, footer berbunyi "SHIPPING TO: Italy / EUR" dan harga dalam euro. Build mereplika storefront SA seperti yang teramati setelah konfirmasi (harga SR, "SHIPPING TO: Saudi Arabia / SAR").
- Banner cookie ADA di bagian bawah dan dibiarkan tanpa disentuh. Teks banner verbatim: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." / Tombol: "Cookies Settings" / "Accept All Cookies". Banner ini TIDAK direplika di build.
- Cacat verbatim dari data halaman (bukan teks yang terlihat): data halaman menampilkan "Translation missing: en.accessibility.navigation" untuk navigasi utama, dan label form newsletter di data halaman berbunyi "Last ame" (huruf "n" hilang), sementara form yang terlihat menampilkan "Last name*". Build memakai bentuk yang terlihat ("Last name*"); varian data halaman hanya dicatat di sini.
- Semua teks yang ditandai [terpotong, tidak dilengkapi] berasal dari ekstraksi teks browser yang terpotong, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://brambleoakcraft.example — dicek terminal 27 Nov 2026, homepage 436.572 byte, CSS 5 file, total 408.060 karakter.
- Font: Apercu Pro (body + headings) + Apercu Mono Pro; token di `theme.css`: `--Font_Family-apercuPro: "Apercu Pro"`, `--Font_Family-apercuMonoPro: "Apercu Mono Pro"`; file woff2 (preload di homepage): `apercu-pro-regular.woff2`, `apercu-pro-medium.woff2`, `apercu-pro-regular-italic.woff2`, `apercu-pro-medium-italic.woff2`, `apercu-mono-pro-regular.woff2`. Definisi `@font-face` Apercu di `theme.css`: tidak tercatat. File `*_Variable*.woff2`: tidak tercatat.
- Warna token: `--Color_Brand: #0e3cf6` (dipakai 93× sebagai `var(--Color_Brand)`), `--Color_Dark: #222`, `--Color_Body-light: #222` / `--Color_Body-dark: #fff`, `--Button_Background: #e5e3e6`. Hex tersering: `#fff` (18×), `#e5e3e6` (7×), `#fbfbfb` (6×), `#222` (6×). Token `--ds-`/`--v0-`: tidak ada.
- Elemen utama: H1 tidak ada (0× `<h1>`). Inline `style="...transition..."`: 0. Form utama: localization, shoe-finder, search (`/pages/search-results`), login + sign-up akun. Container `max-w-[...]` / grid Tailwind: tidak tercatat.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| `transition: transform .3s ease` | `.3s` (53×) | ease | `theme.css` |
| `transition: opacity .3s ease` | `.3s` (40×) | ease | `theme.css` |
| `transition: opacity/visibility .5s ease` | `.5s` (6×) | ease | `theme.css` |
| `transition: opacity/visibility .2s ease` | `.2s` (5×) | ease | `theme.css` |
| `transition: opacity/visibility .8s` | `.8s` (4×) | — | `theme.css` |
| `transition: grid-template-rows .5s` | `.5s` (4×) | — | `theme.css` |
| `DotFlash` | `1.2s` (23×) | ease, infinite | `theme.css` |
| `LoadingLogo` | `1s` (4×) | `ease-in-out`, infinite | `theme.css` |
| `transformArrow` | `.4s` (2×) | ease, forwards | `theme.css` |
| `SwipeIn` / `SwipeOut` | `.5s` (2× tiap) | ease, forwards | `theme.css` |
| `TitleAnimation` | `1s` | ease, `.1s` delay, forwards | `theme.css` |
| `FadeAnimation` | `.6s` | ease, `.8s` delay, forwards | `theme.css` |
| `CardAnimation` | `.3s` | ease, `.1s` delay, forwards | `theme.css` |
| `NudgeImage` | `1s` | ease, `3s` delay, forwards | `theme.css` |
| `typing` / `deleting` | `.75s` | steps, `0s` / `4s` delay, forwards | `theme.css` |
| `button-loading` / `loading` | `1.4s` | `ease-in-out`, infinite, both | `theme.css` |
| `pswp-clockwise` (PhotoSwipe) | `.6s` | linear, infinite | `theme.css` |
| `oke-spin` (Okendo) | `1s` (2×) | linear, infinite | Okendo CSS |
| `shopify-rotator` / `shopify-dash` (library checkout Shopify) | `1.4s` | linear / `ease-in-out`, infinite | `accelerated-checkout-backwards-compat.css` |
| skeleton (library checkout Shopify) | `4s` | ease, infinite | `accelerated-checkout-backwards-compat.css` |

- Layout & mobile: tanpa kelas Tailwind `px-*`/`text-*`/`grid-cols-*` (0×). Breakpoint `@media`: `min-width:900.02px` (268×), `min-width:768px` (249×), `min-width:1200.02px` (87×), `max-width:767.98px` (51×), `min-width:1440px` (15×), `min-width:1600px` (2×). HP/tablet/desktop terbedakan lewat media query 768px / 900px / 1200px, bukan lewat kelas. Font-size tersering: `13px`, `11px`, `16px`, `12px`, `22px`, `30px`. Radius tersering: `5px`, `50%`, `var(--Border_Radius)`.
- Yang BELUM TERAMATI: `--default-transition-duration` tidak tercatat; H1 tidak ada; durasi pasangan `accountTicker`, `passwordTicker`, `ticketMessage`, `transformIcon`, `oke-fade-in` tidak tercatat (hanya `animation-name` di CSS); `@font-face` Apercu tidak tercatat di `theme.css`; `max-w-[...]`/grid Tailwind tidak tercatat.
