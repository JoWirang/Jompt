# Final Replica Prompt 1:1 — Tidewater Goods Works

- **URL:** https://tidewatergoodsworks.example
- **SITE TYPE:** Online bag store (Australia) — Tidewater Goods Works
- **Observation date:** 27 Nov 2026, Env 1 (live browser, loaded twice)
- **Source:** DPS batch 24 inspection report (laporan-inspeksi-batch-24-dps.md) + replika-crumpler-com-spesifikasi.md + terminal inspection data (terminal-inspeksi-batch-24.md)
- **Colours & fonts note:** colours and fonts are described in words only in the specification; measured values from terminal inspection (font names, colour tokens, durations, easing) are listed in the INSPEKSI TERMINAL section below.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Tidewater Goods Works at https://tidewatergoodsworks.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — jangan pakai transformasi huruf via CSS.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. Copy them exactly as in the specification.
3. DO NOT CHANGE NUMBERS OR DATES. Copy numbers exactly as in the specification ("$109.95", "$49.95", "$89.95", "$99.95", "FREE SHIPPING FOR ORDERS ABOVE $100 AUD", "Established in 1995").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter pop-up, badge, eyebrow label, marquee/ticker beyond the one in the specification, arrow icon, or any decoration not in the specification. The country dialog is NOT built (its text lives only in §12 of the specification). No cookie banner was seen — do not build one.
5. DO NOT CHANGE THE INTERACTION MODEL. NO animation was verified on this site. The bottom "FREE SHIPPING" strip is fixed and its text does not move — build it fixed, still. The "PONG" button was never clicked — build it visible but inert. The email signup field was never filled — build it visible but disabled. There is no scroll fade/reveal, no nav dropdown, no product hover change.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The hero/product images, the country dialog appearing, the untested "PONG" button, and the scroll reveal are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero and product images are labelled placeholder panels, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name in the BUILD. Colours and fonts are word descriptions only in the build; measured values from terminal inspection may appear as TEXT in the prompt/specification (INSPEKSI TERMINAL section) but never as CSS values in the build.
13. Animation durations ONLY when observed or measured in the INSPEKSI TERMINAL section AND clearly belonging to that animation; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was assigned to any §8A row.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The country dialog text stays in §12 only; the unrecorded section contents ("FOR EVERY OCCASION", "BRACE", "SHOP THE COLLAB", "Tidewater Goods Works Radio") stay as headings only.
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Tidewater Goods Works

- **URL:** https://tidewatergoodsworks.example
- **JENIS SITUS:** Toko online tas — Tidewater Goods Works (Australia, AUD)
- **Tanggal observasi:** 27 Nov 2026, Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 24 (laporan-inspeksi-batch-24-dps.md) — bagian No. 317 + data inspeksi terminal (terminal-inspeksi-batch-24.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di spesifikasi ini; nilai terukur dari inspeksi terminal (nama font, token warna, durasi, easing) tercantum di section INSPEKSI TERMINAL pada prompt-replika-crumpler-com-final.md.

## 1. IDENTITAS

- Nama situs: Tidewater Goods Works
- URL: https://tidewatergoodsworks.example
- Jenis situs: Toko online — tas (Australia)
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Saat reload muncul country dialog (bukan cookie banner): "Are you browsing from Saudi Arabia? If so, we recommend switching to the Saudi Arabia Tidewater Goods Works store for the ultimate experience. If you're where you need to be, close this window." — ditutup dengan tombol Close-nya; observasi berlanjut di toko Australia; tidak pindah toko.
- Tidak ada cookie banner. Tidak ada login gate dan tidak ada age gate.

## 2. PETA SITUS

- Homepage: https://tidewatergoodsworks.example
- Halaman kedua yang dibuka: About — https://tidewatergoodsworks.example (dari tautan "Read More" di footer)
- Navigasi header: "SHOP" "INFO" "HELP" "HOME" "SEARCH" — "Tidewater Goods Works Radio Player" — "CART (0)"
- Strip bawah tetap: "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" berulang + tombol "Close promotion banner" (dibiarkan, tidak ditutup)
- Tidak ada login gate dan tidak ada age gate. Country dialog hanya di §12.

## 3. PALET WARNA

- Latar halaman: putih
- Teks: hitam
- Blok hero: merah terang ("Tidewater Goods Works // NEW Tidewater Goods Works")
- Foto hero: tas oranye dan tas hitam
- Tombol "Shop Now": hitam, teks putih
- Warna dideskripsikan dengan kata-kata saja; nilai token terukur ada di section INSPEKSI TERMINAL pada prompt final.

## 4. TIPOGRAFI

- Heading: sans tebal, huruf kapital, ukuran besar
- Body dan navigasi: sans polos, huruf kapital kecil
- Nama produk: sans tebal, huruf kapital ("HEADAITCH" "$109.95")
- Tidak ada nama font yang dipublikasikan di spesifikasi ini; nama font terukur ada di section INSPEKSI TERMINAL pada prompt final; di build pakai keluarga generik (sans-serif).

## 5. LAYOUT UMUM

- Header putih: nav kiri/tengah, "Tidewater Goods Works Radio Player" dan "CART (0)" kanan
- Hero: foto split dua panel + blok merah "Tidewater Goods Works // NEW Tidewater Goods Works" + tombol "Shop Now"
- "BEST SELLERS" — grid offset/staggered dengan celah putih besar
- "FOR EVERY OCCASION"
- "Shop By Category" (delapan kategori)
- "BRACE" / "SHOP THE COLLAB"
- "Tidewater Goods Works Radio" "LISTEN IN"
- Footer (teks perkenalan + "Read More" + kolom tautan + tombol "PONG" + kolom email signup)
- Strip bawah tetap "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" di semua halaman
- Satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Header — "SHOP" "INFO" "HELP" "HOME" "SEARCH" — "Tidewater Goods Works Radio Player" — "CART (0)"
2. Hero — foto split (pria membawa tas oranye / pria dengan tas hitam) — blok merah "Tidewater Goods Works // NEW Tidewater Goods Works" — "Shop Now"
3. "BEST SELLERS" — "HEADAITCH" "$109.95" — "SLUDGE SLINGER" "$49.95" — "STING" "$89.95" — "LUMPY LUMP" "$109.95" — "GROMBLE" "$99.95"
4. "FOR EVERY OCCASION"
5. "Shop By Category" — "EVERYDAY" "LAPTOP" "TRAVEL" "TOTE" "TECH" "PHOTO" "ACCESSORIES" "COLLABS"
6. "BRACE" — "SHOP THE COLLAB"
7. "Tidewater Goods Works Radio" — "LISTEN IN"
8. Footer — "Tidewater Goods Works is the home to indestructible bags, beers & good design. Established in 1995 by three bike couriers, we have been on a spiritual and awakening journey of designing items that we can store our beloved objects in. Read More" — "AUSTRALIA - AUD $" — "FAQ" "CONTACT" "REPAIRS" "STORES" "POLICIES" "T&C'S" — tombol "PONG" — kolom email signup
9. Strip bawah tetap — "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" berulang — tombol "Close promotion banner"

### Halaman kedua — About (https://tidewatergoodsworks.example)

1. Judul halaman: "About | Bag Glory – Tidewater Goods Works Australia"
2. "Tidewater Goods Works" "(Since 1995)"
3. Paragraf 1 (lihat §7.9)
4. Paragraf 2 (lihat §7.9)
5. Gambar utama di separuh kanan (masih memuat / kosong saat observasi — di build berupa panel placeholder berlabel)

## 7. PER SECTION

### 7.1 Header / navigasi

- "SHOP" "INFO" "HELP" "HOME" "SEARCH"
- "Tidewater Goods Works Radio Player"
- "CART (0)"
- Hover pada "SHOP" dan "SEARCH" (2×): tidak ada dropdown yang terbuka dan tidak ada perubahan terlihat.

### 7.2 Hero

- Foto split dua panel: pria membawa tas oranye / pria dengan tas hitam
- Blok merah: "Tidewater Goods Works // NEW Tidewater Goods Works"
- Tombol hitam: "Shop Now"
- Foto hero tampil sebagai panel placeholder di build (bukan foto asli).

### 7.3 "BEST SELLERS"

- Grid offset/staggered dengan celah putih besar
- "HEADAITCH" "$109.95"
- "SLUDGE SLINGER" "$49.95"
- "STING" "$89.95"
- "LUMPY LUMP" "$109.95"
- "GROMBLE" "$99.95"
- Hover pada produk "HEADAITCH" (2×): tidak ada perubahan terlihat.

### 7.4 "FOR EVERY OCCASION"

- Judul section saja; isi tidak tercatat di laporan.

### 7.5 "Shop By Category"

- "EVERYDAY" "LAPTOP" "TRAVEL" "TOTE" "TECH" "PHOTO" "ACCESSORIES" "COLLABS"

### 7.6 "BRACE" / "SHOP THE COLLAB"

- Judul section saja; isi tidak tercatat di laporan.

### 7.7 "Tidewater Goods Works Radio"

- "Tidewater Goods Works Radio"
- "LISTEN IN"

### 7.8 Footer

- "Tidewater Goods Works is the home to indestructible bags, beers & good design. Established in 1995 by three bike couriers, we have been on a spiritual and awakening journey of designing items that we can store our beloved objects in. Read More"
- "AUSTRALIA - AUD $"
- "FAQ" "CONTACT" "REPAIRS" "STORES" "POLICIES" "T&C'S"
- Tombol "PONG" (tidak diklik saat observasi; di build tombol tampil tetapi inert)
- Kolom email signup (tidak diisi saat observasi; di build kolom tampil tetapi nonaktif)

### 7.9 Halaman kedua — About (https://tidewatergoodsworks.example)

- "Tidewater Goods Works" "(Since 1995)"
- "A fine Saturday afternoon in Melbourne, circa 1995, 3 bike couriers decided that the simple & tenacious messenger bags they were making for themselves should be available for everyone. That moment birthed Tidewater Goods Works, rooted in simplicity, bike practicality, sturdy construction, beers and fun for all. Slowly, over the next 20 years the 3 friends retired or sought fulfilment in other projects, leaving Tidewater Goods Works to the corporate gods."
- "For some strange reason those corporate gods lost the passion, vision and fun Tidewater Goods Works was known for, and replaced it with something a little too… straight edge. Luckily for those Tidewater Goods Works fanatics who fell for the biking heritage, practicality, and fun, Tidewater Goods Works has returned to safe hands, with one of those original 3 friends returning from the music biz. It's time to revive what Tidewater Goods Works does best: Simple, indestructible bags bursting with colour, fun, bike practicality, and most of all, love for beer."
- Gambar utama di separuh kanan masih memuat / kosong saat observasi — di build berupa panel placeholder berlabel.

### 7.10 Strip bawah tetap

- "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" berulang
- Tombol "Close promotion banner" (dibiarkan, tidak ditutup; di build tombol tampil tetapi inert)
- Strip tetap di bawah layar di semua halaman; teksnya diam di posisi yang sama antar screenshot (bukan marquee bergerak).

## 8. KOMPONEN & INTERAKSI

- Strip bawah "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" tetap di bawah layar; teksnya diam di posisi yang sama antar screenshot (bukan marquee bergerak).
- Country dialog muncul saat reload (bukan cookie banner); ditutup dengan tombol Close-nya; teks dialog hanya di §12 — TIDAK direplika di build.
- Hover pada "SHOP" dan "SEARCH" (2×): tidak ada dropdown yang terbuka dan tidak ada perubahan terlihat.
- Hover pada produk "HEADAITCH" (2×): tidak ada perubahan terlihat.
- Hero dan blok "Tidewater Goods Works" statis; tidak ada gerakan saat load.
- Scroll naik-turun: tidak ada fade, slide, atau reveal yang terlihat; produk sudah ada saat section dicapai.
- Tombol "PONG" di footer tidak diklik saat observasi; di build tombol tampil tetapi inert.
- Kolom email signup di footer tidak diisi saat observasi; di build kolom tampil tetapi nonaktif.
- Tidak ada durasi animasi yang terukur dari observasi visual; nilai CSS terukur ada di section INSPEKSI TERMINAL pada prompt final, tetapi tidak ada yang jelas milik animasi yang terverifikasi — semua sel durasi §8A "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Bottom strip, "FREE SHIPPING FOR ORDERS ABOVE $100 AUD", fixed at bottom | Fixed at bottom, all pages | BELUM TERAMATI (teks diam di posisi yang sama antar screenshot — bukan gerakan) | tidak tercatat |
| 2 | Hero image / red "Tidewater Goods Works" block | On load, hero | BELUM TERAMATI (foto dan blok statis; tidak ada gerakan) | tidak tercatat |
| 3 | Nav dropdown / "SHOP" | Hover, header | BELUM TERAMATI (tidak ada dropdown yang terbuka) | tidak tercatat |
| 4 | Product image change / "HEADAITCH" | Hover, Best Sellers grid | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 5 | Scroll reveal / staggered grid | Scroll, homepage | BELUM TERAMATI (produk sudah ada saat dicapai; tidak ada fade/slide) | tidak tercatat |
| 6 | Country dialog | Reload | BELUM TERAMATI (dialog muncul saat reload — kemunculan tanpa gerakan slide/fade yang teramati) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 6 animasi.

## 9. ALUR

Homepage → (country dialog muncul saat reload, ditutup dengan Close) → scroll ke bawah melalui hero, "BEST SELLERS", "FOR EVERY OCCASION", "Shop By Category", "BRACE", "Tidewater Goods Works Radio", footer → halaman kedua About dari tautan "Read More" di footer.

## 10. RESPONSIF

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada scroll fade/reveal.
- Tidak ada dropdown nav yang terbuka saat hover.
- Tidak ada perubahan gambar produk saat hover.
- Tidak ada marquee yang bergerak (strip bawah statis).

## 12. YANG BELUM PASTI

- Teks country dialog (hanya di §12, TIDAK direplika di build): "Are you browsing from Saudi Arabia? If so, we recommend switching to the Saudi Arabia Tidewater Goods Works store for the ultimate experience. If you're where you need to be, close this window." — "Country" "Saudi Arabia (﷼)" "Shop now".
- Tombol "PONG" di footer tidak diklik — perilakunya tidak terverifikasi; di build tombol tampil tetapi inert.
- Isi section "FOR EVERY OCCASION", "BRACE" / "SHOP THE COLLAB", dan "Tidewater Goods Works Radio" selain judul yang tercatat — tidak tercatat di laporan, tidak dilengkapi, jangan karang.
- Gambar utama halaman About masih memuat / kosong saat observasi — di build berupa panel placeholder berlabel.
- Gambar hero dan produk berupa foto asli di situs — di build berupa panel placeholder berlabel.
- Judul tab browser tidak tercatat di laporan.
- Ukuran viewport desktop tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://tidewatergoodsworks.example — dicek terminal 27 Nov 2026, homepage 490.654 byte, CSS 23 file, total 212.531 byte / 212.554 karakter.
- Font: Body + heading: 'Neue Haas Grotesk Text Pro', 'Neue Haas Fallback', sans-serif. File font: NeueHaasTextRegular.woff2, NeueHaasTextMedium.woff2, NeueHaasTextBold.woff2, assistant_n4.woff2, robotomono_n4/n7/i4/i7.woff2. Nama font lain yang muncul 1× di deklarasi font-family: 'Sixtyfour', 'Charm-Regular', 'Charm-Bold', 'Space Mono' (konteks pemakaian tidak tercatat). Tidak ada *_Variable*.woff2.
- Warna token: Token --ds-... / --v0-... tidak tercatat. Token tema Shopify: --color-foreground 110×, --color-background 32×, --color-shadow 14×, --color-button(-text) 7–8×, --color-link 7×. Hex tersering: #000 29×, #fff 19×, #eee 10×, #000000 8×, #c4c4c4 6×, #f60 4×, #f1f1f1 4×, #606060 3×, #3b3b3b 3×, #5198F9 2×, #f06 2×. --page-width: 160rem (homepage.html).
- Prompt box / elemen utama: Inline style="...transition..." di homepage: 0 (tidak tercatat). H1: <h1 class="header__heading"> (teks H1 tidak tercatat di tag pembuka). --buttons-radius-outset: 5px (homepage.html). Tidak ada class Tailwind max-w-[...] / grid-cols-*.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
| --duration-short | 100ms | — | base.css |
| --duration-default | 200ms | — | base.css |
| --duration-long | 500ms | — | base.css |
| --duration-extra-long | 600ms | — | base.css |
| --duration-extra-longer | 750ms | — | base.css |
| --duration-announcement-bar | 250ms | — | base.css |
| box-shadow | var(--duration-short) = 100ms | ease | base.css |
| transform | var(--duration-default) = 200ms | ease | base.css |
| text-decoration-thickness | var(--duration-short) = 100ms | ease | base.css |
| transition: all | .3s (3×) / .5s (2×) | tidak tercatat | gabungan CSS |
| background | .2s | ease-in-out | gabungan CSS |
| top | 0.15s | ease-out | gabungan CSS |
| opacity | 0.4s | cubic-bezier(0.25, 0.46, 0.45, 0.94) | gabungan CSS |
| width | 0.3s | cubic-bezier(0.52, 0, 0.61, 0.99) | gabungan CSS |
| transform / opacity | 150ms | ease | gabungan CSS |
| --animation-fade-in (fadeIn) | 600ms | var(--ease-out-slow) — nilai tidak tercatat | base.css |
| --animation-slide-in (slideIn) | 600ms | var(--ease-out-slow) — nilai tidak tercatat | base.css |
| animateMenuOpen | 200ms (5×) | ease | base.css |
| animateLocalization | 200ms (2×) | ease | base.css |
| gradientFlow | 4s | linear, infinite | base.css |
| gradientFlowHover | 2s | linear, infinite | base.css |
| animateAmbient | 30s | linear, infinite | base.css |
| indeterminateAnimation | 750ms | ease-in-out, infinite | base.css |
| rotator / dash (checkout Shopify) | 1.4s | linear / ease-in-out, infinite | accelerated-checkout-backwards-compat.css (library) |
| cubic-bezier lain | — | (0, 0, 0.3, 1), (0.2, 0.7, 0.2, 1) — 1× tiap | base.css |
| --default-transition-duration | tidak tercatat | — | — |

- Layout & mobile: Breakpoint min-width tersering: 750px (58×), 990px (21×), 768px (9×), 1025px (2×); max-width: 749px (25×), 1024px (12×), 767px (9×), 989px (9×). Border-radius tersering: var(--inputs-radius) 8×, 0 (8×), 4px (5×), var(--media-radius) 4×, 8px (3×), 7px (3×), 6px (2×), 999px (2×). Font-size tersering: 13px (19×), 1.3rem (12×), 1.4rem (12×), 1.2rem (10×), 1.6rem (9×), 26px (6×), 16px (6×), 2.6rem (5×). Tidak ada class responsif Tailwind — tema Shopify; pemisah HP/desktop terukur di breakpoint 750px/749px.
- Yang BELUM TERAMATI: Nilai px --inputs-radius / --media-radius / --text-boxes-radius; nilai --ease-out-slow; teks isi H1; durasi keyframes yang hanya didefinisikan tanpa pasangan durasi di shorthand (crumplerMenuIn, playTextMarquee, cartCheckoutSheen).

## GENERATION PROMPT

Bangun replika 1:1 situs ini sebagai satu file HTML mandiri (index.html) berdasarkan spesifikasi di atas dan nilai terukur di section INSPEKSI TERMINAL. Satu file, CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio. Teks terlihat hanya copy situs (verbatim termasuk typo); huruf kapital ditulis persis huruf besar, jangan pakai CSS text-transform. Jangan karang kode hex atau nama font di build (pakai warna bernama dan font generik saja). Durasi animasi di §8A hanya dari section INSPEKSI TERMINAL; yang tidak terukur tetap "tidak tercatat". Jangan replika banner cookie/privasi, pop-up, atau chat widget — teksnya hanya ada di §12 spesifikasi. Halaman kedua dibuka sebagai tampilan kedua di file yang sama.
