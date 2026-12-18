# Final Replica Prompt 1:1 — Loom & Field 83

- **URL:** https://loomfield83.example
- **SITE TYPE:** Online Loom & Field 83 apparel store — Loom & Field 83
- **Observation date:** 27 Nov 2026, Env 1 (live browser, loaded twice)
- **Source:** DPS batch 22 inspection report (laporan-inspeksi-batch-22-dps.md) + replika-headgolf-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Loom & Field 83 at https://loomfield83.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — jangan pakai transformasi huruf via CSS.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. Copy them exactly as in the specification.
3. DO NOT CHANGE NUMBERS OR DATES. Copy numbers exactly as in the specification ("50% OFF SELECT STYLES", "$119.00 USD", "ENDS Loom & Field 83 11:59 PM PT", "© Loom & Field 83. All rights reserved 2025").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter pop-up, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one. The newsletter dialog is NOT built (its text lives only in §12 of the specification).
5. DO NOT CHANGE THE INTERACTION MODEL. Only ONE animation was verified: the hero slideshow slide change on clicking "Go to slide 2". The MEN mega-menu opened instantly (no motion) — build it as an instant hover menu. The "Pause slideshow" control was never used to time an auto-advance — build it visible but inert. Product hover produced NO visible change — build product cards still. There is no scroll fade/reveal and no auto-advance.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About Us view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The auto-advance, the mega-menu opening, the product hover, the scroll reveal, and the newsletter dialog appearing are BELUM TERAMATI — build them still, with no motion. Only the slideshow slide change on click is a verified change.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero photograph is a labelled placeholder panel, never an invented image.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The truncated product prices and the truncated "SHOP THE COLLECTION" heading stay truncated at the cut point. The About Us second paragraph is shown ONCE in the build (its duplication in the page's accessible text is a page-data artefact, recorded in §12).
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Loom & Field 83

- **URL:** https://loomfield83.example
- **JENIS SITUS:** Toko online pakaian Loom & Field 83 — Loom & Field 83
- **Tanggal observasi:** 27 Nov 2026, Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 22 (laporan-inspeksi-batch-22-dps.md) — bagian No. 307
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Loom & Field 83
- URL: https://loomfield83.example
- Jenis situs: Toko online — pakaian Loom & Field 83 (polo, celana, jaket, aksesori)
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: dialog newsletter "JOIN THE LIST" muncul di kanan bawah; ditutup dengan Close control-nya. Hero slideshow menampilkan slide "1 / 2". Tidak ada cookie banner yang terlihat di homepage maupun halaman About.
- Tidak ada login gate dan tidak ada age gate.

## 2. PETA SITUS

- Homepage: https://loomfield83.example
- Halaman kedua yang dibuka: About Us — https://loomfield83.example
- Navigasi header: "MEN" "WOMEN" "JOURNEY" "FABRICS" "BLACK Loom & Field 83" (merah), logo tengah "HEAD", kanan "ACCOUNT" "SEARCH" "CART (0)"
- Tidak ada login gate dan tidak ada age gate. Tidak ada cookie banner yang terlihat.

## 3. PALET WARNA

- Latar halaman: putih abu-abu sangat pucat
- Teks: hitam
- Bar pengumuman: merah tua, teks putih
- "BLACK Loom & Field 83" di navigasi: merah
- Logo "HEAD": hitam tebal, miring
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Heading: sans tebal, polos
- Body: sans polos, ukuran kecil
- Logo: huruf kapital tebal, miring
- Tidak ada nama font yang dipublikasikan; di build pakai keluarga generik (sans-serif untuk body dan heading).

## 5. LAYOUT UMUM

- Bar pengumuman (merah) di paling atas
- Header / logo dan navigasi di bawahnya
- Hero slideshow (2 slide) dengan kontrol "Go to slide 1" "Go to slide 2" "Pause slideshow" dan penanda "1 / 2"
- Section "SHOP BY CATEGORY"
- Section "FEATURED" — "BEST SELLERS" — "BLACK Loom & Field 83" (baris produk)
- Section "SHOP THE LOOK" — "The Full Fit"
- Section "FIT FOR THE COURSE AND BEYOND" — "OUR FABRICS"
- Section "EXPLORE THE JOURNEY" — "THE Loom & Field 83 JOURNEY"
- Section "SHOP THE COLLECTION"
- Footer "JOIN THE LIST"
- Satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Bar pengumuman (merah) — "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES" — "30% OFF EVERYTHING ELSE" — "ENDS Loom & Field 83 11:59 PM PT" — "Close"
2. Header — "MEN" "WOMEN" "JOURNEY" "FABRICS" "BLACK Loom & Field 83" (merah), logo tengah "HEAD", kanan "ACCOUNT" "SEARCH" "CART (0)"
3. Hero slideshow — slide 1: "BLACK Loom & Field 83" — "UP TO 50% OFF" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "SHOP BLACK Loom & Field 83" — "ENDS Loom & Field 83 AT 11:59 PM PT"; slide 2: "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "NO CODE NEEDED" — "FREE GIFT WITH PURCHASE" — "FREE SOCKS WITH $150+ FREE CAP WITH $250+ FREE POLO WITH $300+ *While supplies last" — "SHOP BLACK Loom & Field 83"; kontrol "Go to slide 1" "Go to slide 2" "Pause slideshow"; penanda "1 / 2" / "2 / 2"
4. "SHOP BY CATEGORY" — "MEN" "WOMEN" "ACCESSORIES"
5. "FEATURED" — "BEST SELLERS" — "BLACK Loom & Field 83" — baris produk: "Signature Polo" "$119.00 USD" (terpotong) / "Signature Polo" "$109.00 USD" (terpotong) / "Signature Polo" "$109.00 USD" (terpotong) / "Signature Polo" "$109.00 USD" (terpotong)
6. "SHOP THE LOOK" — "The Full Fit" — "SHOP THE LOOK" — "A refined take on athleticism, featuring our best-selling polo and pants in Midnight, Olive and Glacier."
7. "FIT FOR THE COURSE AND BEYOND" — "OUR FABRICS" — "Lightweight fabrics, a refined fit, and versatile styling designed to move with you, on and off the course." — "SHOP OUR FABRICS"
8. "EXPLORE THE JOURNEY" — "THE Loom & Field 83 JOURNEY" — "OUR FABRICS"
9. "SHOP THE COLLECTION" (terpotong) — "MEN" "WOMEN" "ACCESSORIES"
10. Footer "JOIN THE LIST" — "Join the list to get 15% off your first order" — kolom "Email Address" — "SUBSCRIBE" — "By subscribing you agree to Loom & Field 83's Privacy Policy and Terms of Service apply."; "SHOP" "Mens" "Womens" "Accessories"; "ABOUT" "Journey" "About us" "Careers"; "CONNECT" "Contact Us" "Affiliates" "Instagram" "Youtube"; "SUPPORT" "FAQs" "Returns & Exchanges" "Wholesale"; "USD ($) / EN"; "Loom & Field 83 is under license by Hele Management LLC" — "© Loom & Field 83. All rights reserved 2025"

### Halaman kedua — About Us (https://loomfield83.example)

1. "ABOUT US" — "Loom & Field 83"
2. Paragraf 1 (lihat §7.9)
3. Paragraf 2 (lihat §7.9)
4. Paragraf 3 (lihat §7.9)
5. Paragraf 4 (lihat §7.9)

## 7. PER SECTION

### 7.1 Bar pengumuman

- Bar merah, teks putih: "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES" — "30% OFF EVERYTHING ELSE" — "ENDS Loom & Field 83 11:59 PM PT" — "Close"

### 7.2 Header / navigasi

- "MEN" "WOMEN" "JOURNEY" "FABRICS" "BLACK Loom & Field 83" (merah), logo tengah "HEAD", kanan "ACCOUNT" "SEARCH" "CART (0)"
- Hover "MEN" (2×): mega-menu putih lebar penuh terbuka seketika, judul "SHOP MEN" "SHOP BY CATEGORY" "MORE TO EXPLORE", tautan termasuk "NEW ARRIVALS" "BEST SELLERS" "BLACK Loom & Field 83" "POLOS" "PANTS" "SHORTS" "JACKETS" "SWEATERS" "VESTS" "T-SHIRTS" "FABRICS" "FIT GUIDE" "Loom & Field 83 JOURNEY"

### 7.3 Hero slideshow

- Penanda slide "1 / 2", kontrol "Go to slide 1" "Go to slide 2" "Pause slideshow"
- Slide 1: "BLACK Loom & Field 83" — "UP TO 50% OFF" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "SHOP BLACK Loom & Field 83" — "ENDS Loom & Field 83 AT 11:59 PM PT"
- Slide 2 (setelah klik "Go to slide 2"): "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "NO CODE NEEDED" — "FREE GIFT WITH PURCHASE" — "FREE SOCKS WITH $150+ FREE CAP WITH $250+ FREE POLO WITH $300+ *While supplies last" — "SHOP BLACK Loom & Field 83"
- Foto hero: pria berbaju hijau mengayunkan stik Loom & Field 83 dengan latar langit cerah; di build foto berupa panel placeholder berlabel (bukan foto asli).
- Tidak ada perubahan slide otomatis yang terlihat selama observasi; kontrol "Pause slideshow" tidak dipakai untuk mengukur waktu.

### 7.4 "SHOP BY CATEGORY"

- "SHOP BY CATEGORY" — "MEN" "WOMEN" "ACCESSORIES"

### 7.5 "FEATURED" — "BEST SELLERS" — "BLACK Loom & Field 83"

- "FEATURED" — "BEST SELLERS" — "BLACK Loom & Field 83"
- Baris produk (empat kartu, semua bernama "Signature Polo"; harga terpotong di teks halaman):
  - "Signature Polo" "$119.00 USD" (terpotong)
  - "Signature Polo" "$109.00 USD" (terpotong)
  - "Signature Polo" "$109.00 USD" (terpotong)
  - "Signature Polo" "$109.00 USD" (terpotong)
- Hover kartu produk "Signature Polo" (2×): tidak ada perubahan yang terlihat.

### 7.6 "SHOP THE LOOK"

- "SHOP THE LOOK" — "The Full Fit" — "SHOP THE LOOK"
- "A refined take on athleticism, featuring our best-selling polo and pants in Midnight, Olive and Glacier."

### 7.7 "FIT FOR THE COURSE AND BEYOND"

- "FIT FOR THE COURSE AND BEYOND" — "OUR FABRICS"
- "Lightweight fabrics, a refined fit, and versatile styling designed to move with you, on and off the course."
- "SHOP OUR FABRICS"

### 7.8 "EXPLORE THE JOURNEY"

- "EXPLORE THE JOURNEY" — "THE Loom & Field 83 JOURNEY" — "OUR FABRICS"

### 7.9 "SHOP THE COLLECTION" dan footer

- "SHOP THE COLLECTION" (terpotong) — "MEN" "WOMEN" "ACCESSORIES"
- Footer "JOIN THE LIST":
  - "JOIN THE LIST"
  - "Join the list to get 15% off your first order"
  - Kolom "Email Address" — "SUBSCRIBE"
  - "By subscribing you agree to Loom & Field 83's Privacy Policy and Terms of Service apply."
  - "SHOP" "Mens" "Womens" "Accessories"
  - "ABOUT" "Journey" "About us" "Careers"
  - "CONNECT" "Contact Us" "Affiliates" "Instagram" "Youtube"
  - "SUPPORT" "FAQs" "Returns & Exchanges" "Wholesale"
  - "USD ($) / EN"
  - "Loom & Field 83 is under license by Hele Management LLC" — "© Loom & Field 83. All rights reserved 2025"

### 7.10 Halaman kedua — About Us (https://loomfield83.example)

- "ABOUT US" — "Loom & Field 83"
- "Loom & Field 83 is part of the iconic HEAD brand, renowned worldwide for its excellence in sports equipment and apparel. With a legacy rooted in innovation and performance, HEAD has been a pioneer in athletic design, shaping the worlds of skiing, tennis, and now Loom & Field 83. Loom & Field 83 builds on this heritage, redefining modern Loom & Field 83 wear with a seamless fusion of elegance, functionality, and cutting-edge technology."
- "Designed for both the course and beyond, the Loom & Field 83 collection offers a refined take on sportswear. Crafted from premium fabrics selected for their durability and comfort, the wardrobe is highly versatile–the clean lines, technical features, and subtle textures allow pieces to transition effortlessly between active and everyday wear."
- "Inspired by the precision and discipline of Loom & Field 83, the designs draw elements from classic athletic attire, combining retro sophistication with modern performance features."
- "The palette centers on earthy tones, muted neutrals, and crisp accents, enhancing the refined aesthetic of the collection."

## 8. KOMPONEN & INTERAKSI

- Hero slideshow: klik "Go to slide 2" mengganti isi dan foto slide, penanda berubah "1 / 2" menjadi "2 / 2" (terverifikasi). Tidak ada perubahan slide otomatis yang terlihat; kontrol "Pause slideshow" tidak dipakai untuk mengukur waktu.
- Hover "MEN" (2×): mega-menu putih lebar penuh terbuka seketika (tanpa gerakan slide/fade yang dideskripsikan — bukan animasi).
- Hover kartu produk "Signature Polo" (2×): tidak ada perubahan yang terlihat.
- Dialog newsletter "JOIN THE LIST" muncul di kanan bawah pada load pertama; ditutup dengan Close control-nya. Teks dialog hanya di §12 — TIDAK direplika di build.
- Scroll naik-turun: section-section muncul saat dicapai; tidak ada fade atau slide yang terlihat.
- Tidak ada cookie banner yang terlihat.
- Semua durasi animasi "tidak tercatat" — tidak ada durasi yang terukur dalam milidetik dari observasi visual.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero slideshow, slide 1 to slide 2 | Click "Go to slide 2", homepage hero | Terverifikasi | tidak tercatat |
| 2 | Hero slideshow, auto-advance / "Pause slideshow" | On load, homepage hero | BELUM TERAMATI (tidak ada perubahan otomatis yang terlihat; kontrol pause tidak dipakai untuk mengukur waktu) | tidak tercatat |
| 3 | MEN mega-menu, full-width white panel | Hover MEN, 2x, header | BELUM TERAMATI (panel muncul seketika tanpa gerakan slide/fade yang dideskripsikan — bukan animasi) | tidak tercatat |
| 4 | Hover, product card "Signature Polo" | Hover, 2x, product row | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |
| 5 | Scroll reveal of sections | Scroll down / up, homepage | BELUM TERAMATI (tidak ada fade atau slide yang terlihat) | tidak tercatat |
| 6 | Newsletter dialog, bottom right | On load, homepage | BELUM TERAMATI (dialog muncul tanpa gerakan slide/fade yang dideskripsikan — bukan animasi) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 5 animasi.

## 9. ALUR

Homepage → (dialog newsletter muncul di kanan bawah, ditutup dengan Close control) → hero slideshow (klik "Go to slide 2" mengganti slide) → hover "MEN" membuka mega-menu → scroll ke bawah melalui "SHOP BY CATEGORY", "FEATURED" / "BEST SELLERS", "SHOP THE LOOK", "FIT FOR THE COURSE AND BEYOND", "EXPLORE THE JOURNEY", "SHOP THE COLLECTION", footer "JOIN THE LIST" → halaman kedua About Us dari tautan footer ("About us").

## 10. RESPONSIF

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat — jangan tambahkan.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada perubahan slide otomatis yang terverifikasi.
- Tidak ada scroll fade/reveal.
- Tidak ada loading screen berteks, marquee, atau counter.
- Tidak ada hover produk yang menimbulkan perubahan terlihat.

## 12. YANG BELUM PASTI

- Teks dialog newsletter (hanya di §12, TIDAK direplika di build): "JOIN THE LIST" — "Join the list to get 15% off your first order" — kolom "Email Address" — "SUBSCRIBE" — "By subscribing you agree to Loom & Field 83's Privacy Policy and Terms of Service apply."
- Paragraf kedua halaman About Us ("Designed for both the course and beyond…") tercatat DUA KALI di teks aksesibilitas halaman (duplikasi data halaman, bukan desain) — di build paragraf tampil SATU kali; duplikasi hanya dicatat di sini.
- Harga keempat kartu "Signature Polo" terpotong di teks halaman ("$119.00 USD" / "$109.00 USD" ×3, semua terpotong) — tidak dilengkapi, jangan karang.
- Judul section "SHOP THE COLLECTION" terpotong di teks halaman — tidak dilengkapi.
- Foto hero (pria berbaju hijau mengayunkan stik Loom & Field 83) berupa panel placeholder berlabel di build — bukan foto asli.
- Judul tab browser tidak tercatat di laporan.
- Ukuran viewport desktop tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### 307 — Loom & Field 83

- Sumber: https://loomfield83.example — dicek terminal 27 Nov 2026, homepage 481.163 byte, CSS 19 href, 18 file berisi (total 239.739 karakter). SATU file gagal: `css8` — Klaviyo app.css (https://loomfield83.example) mengembalikan HTTP 200 tetapi 0 byte (1× percobaan, tidak di-retry).
- Font: "Interstate Regular", sans-serif (2×), var(--font-primary), var(--font-tertiary-family). File: InterstateRegular/Light .woff2.
- Warna token: --primary, --secondary, --color-white, --color-grey, --color-black, --color-medium-grey, --color-dark-grey, --color-sale, --color-sale-accent, --color-price-struck, --color-error, --color-overlay. Hex tersering #eee (30×), #fff (14×), #000 (14×), #ddd (9×), #111, #ccc.
- Elemen utama / inline style: inline style dengan transition: 0. Hero adalah Swiper: `<section-hero class="hero" data-delay="8000" …>`; tiap slide `data-swiper-autoplay="16000"`. Transisi slide Swiper: `transition-property: transform`, `transition-timing-function: ease-out` — TANPA durasi di CSS (durasi di-set inline oleh JS Swiper saat jalan, bukan nilai terukur terminal). Jadi durasi ganti slide klik TIDAK terukur.
- Durasi & easing (terukur):
  | Animasi / elemen | Nilai terminal |
  | Hero auto-advance | `data-delay="8000"` (section) dan `data-swiper-autoplay="16000"` per slide — jeda auto-advance, BUKAN durasi transisi; baris §8A No. 2 status BELUM, TIDAK diisi ke §8A |
  | menu-hover (underline link) | .5s (keyframes menu-hover, width 0 → 100%) |
  | cta-hover | 1s |
  | gift-feedback-in | 140ms ease-out |
  | jdgm-spin | 0.8s infinite linear (14×) |
  | animateAmbient | 30s linear infinite |
  | shopify-rotator / dash | 1.4s linear / 1.4s ease-in-out infinite |
  | Skeleton (Shopify) | 4s |
  | Easing tersering | linear 27×, ease-in-out 16×, ease 14×, ease-out 8×; cubic-bezier(0.4, 0, 0.2, 1) 3×, cubic-bezier(0.455, 0.03, 0.515, 0.955) 2× |
- Layout & mobile: H1 `<h1>` tanpa class. Bukan Tailwind. Breakpoint min-width 960px (88×), 768px (15×); max-width 767px (10×). Radius tersering 5px (35×), 50% (19×), 4px (11×). Font-size tersering 12px (21×), 16px (15×), 14px (15×). `prefers-reduced-motion` 4×. Inline <style> 8 blok.
- Yang BELUM TERAMATI (tidak ada durasi terminal yang jelas milik baris §8A-nya): durasi transisi ganti slide hero saat klik (§8A No. 1 — Swiper, tanpa durasi CSS); durasi auto-advance (jeda 8000/16000 tercatat di atas tapi barisnya BELUM); durasi buka mega-menu MEN; durasi hover produk; durasi scroll reveal; durasi muncul dialog newsletter. TIDAK ADA perubahan §8A di situs ini.
