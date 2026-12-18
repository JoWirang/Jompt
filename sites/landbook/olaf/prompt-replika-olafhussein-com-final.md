# Final Replica Prompt 1:1 — Hearth & Mill Craft

- **URL:** https://hearthmillcraft.example
- **SITE TYPE:** E-commerce fashion store — Hearth & Mill Craft, an Amsterdam fashion label (menswear, womenswear, accessories; Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection "Tangled Traditions")
- **Observation date:** 27 Nov 2026, ~12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 19 inspection report (laporan-inspeksi-batch-19-dps.md) + replika-olafhussein-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Hearth & Mill Craft at https://hearthmillcraft.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "OURLIFEASFRIENDS" (no space) stays exactly as shown; "Cart Cart 0 items in cart" stays; all truncated sentences ("'Tangled T…", "blending old tra…", "From…", "creat…", "Don’t miss it an…") stay cut off at the cut point.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("1,007.00 SR", "546.00 SR", "672.00 SR", "1,259.00 SR", "10% off", "© 2026"). Prices are in SR (Saudi Riyal) — do not convert them.
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one.
5. DO NOT CHANGE THE INTERACTION MODEL. The WOMEN dropdown panel opens on hover and shows instantly (no slide/fade was observed); the MEN dropdown was observed to open but its contents were not recorded, so hover on MEN only underlines it and no panel is built; scrolling is a plain vertical scroll with the header at the top and the black promo bar fixed at the bottom.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification. The newsletter block "STAY IN THE LOOP" appears TWICE on the homepage, with different intro text each time — keep both.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. This site is honestly static: NO animation was verified (0/7). The dropdown openings, the nav underline, the hero image, any marquee, any scroll reveal and any loading screen are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero photograph, product photos, friend photos and About photos are labelled placeholders describing the scene, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The cut-off sentences stay cut off at the cut point; the MEN dropdown contents stay unbuilt.
15. THE CONTRADICTIONS stay as-is on both sides: "OURLIFEASFRIENDS" (no space) vs "OUR LIFE AS FRIENDS" (spaced heading); the two newsletter blocks with different intro text.
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Hearth & Mill Craft

- **URL:** https://hearthmillcraft.example
- **JENIS SITUS:** Toko e-commerce fashion (label Amsterdam — koleksi Hearth & Mill Craft/Hearth & Mill Craft 26 Hearth & Mill Craft, platform "Our Life As Friends")
- **Tanggal observasi:** 27 Nov 2026, ~12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 19 (laporan-inspeksi-batch-19-dps.md) — bagian No. 292
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Hearth & Mill Craft
- URL: https://hearthmillcraft.example
- Jenis situs: Toko e-commerce fashion — label Amsterdam (pakaian pria/wanita/aksesori, koleksi Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft "Tangled Traditions")
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan.
- Kedua load berhasil. Pada load awal beberapa gambar hero dilaporkan unavailable/pending dalam pengecekan browser, lalu ter-decode pada reload. Tidak ada cookie banner yang terlihat. Tidak ada login gate atau age gate; "ACCOUNT" dan "WISHLIST [0]" / "CART [0]" ada di header, tetapi tidak ada sign-in yang dicoba.

## 2. PETA SITUS

- Homepage: https://hearthmillcraft.example
- Halaman kedua yang dibuka: About — https://hearthmillcraft.example
- Navigasi header: "MEN", "WOMEN", "ACCESSORIES", "FRIENDS", "LOYALTY", "SEARCH", "ACCOUNT", "WISHLIST[0]", "CART [0]"; bar hitam bawah dengan teks promo (lihat §7.1).
- Kontrol bahasa/region footer: "Saudi Arabia [English]".
- Tidak ada login gate dan tidak ada age gate.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Header putih dan halaman putih, wordmark "O L A F" hitam tebal dengan spasi lebar, navigasi hitam huruf kapital, teks hitam di atas putih.
- Foto-foto hangat dan kalem (knitwear hijau zaitun, mantel hitam, sweater abu-abu, topi kotak-kotak).
- Wordmark "Hearth & Mill Craft" putih sangat besar di atas foto hero.
- Bar promo bawah hitam.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Huruf sans polos dan bersih; wordmark "O L A F" hitam tebal dengan spasi lebar antar huruf; huruf putih sangat besar "Hearth & Mill Craft" di atas foto hero.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Bar promo hitam bawah (teks promo) → header putih → foto hero layar penuh (pria berkardigan cokelat di meja dengan kartu remi; "Hearth & Mill Craft" raksasa di tengah; strip tiga panel "MENSWEAR" / "WOMENSWEAR" / "ACCESSORIES" di bawahnya) → heading "This Hearth & Mill Craft season…" / "DISCOVER COLLECTION" → produk baru Hearth & Mill Craft/Hearth & Mill Craft 26 Hearth & Mill Craft (empat produk, harga SR) → "Tangled Traditions" / "SHOP COLLECTION" → "Hearth & Mill Craft X KINFORMS" / "CONCEPT" → "OUR LIFE AS FRIENDS" (enam profil teman) → newsletter "STAY IN THE LOOP" → footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage
1. Bar hitam bawah (teks promo): "For a limited time only you will receive a free pair of running socks with every Running item purchase."
2. Header putih: "MEN", "WOMEN", "ACCESSORIES", "FRIENDS", "LOYALTY", "SEARCH", "ACCOUNT", "WISHLIST[0]", "CART [0]"
3. Hero foto layar penuh + "Hearth & Mill Craft" raksasa + strip tiga panel "MENSWEAR", "WOMENSWEAR", "ACCESSORIES"
4. Heading "This Hearth & Mill Craft season, familiar traditions take on a new meaning as we explore the world of 'Tangled T…" (terpotong) + "DISCOVER COLLECTION"
5. "Hearth & Mill Craft / Hearth & Mill Craft 26 Hearth & Mill Craft NEW ARRIVAL" — empat produk dengan harga SR
6. "Tangled Traditions. Our Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection celebrates coming home, blending old tra…" (terpotong) + "SHOP COLLECTION"
7. "COLLECTION", "Hearth & Mill Craft X KINFORMS", "CONCEPT"
8. "OUR LIFE AS FRIENDS" — enam profil teman + "READ MORE"
9. "STAY IN THE LOOP" (newsletter) — teks newsletter yang sama diulang di bawah dengan kalimat pengantar berbeda
10. Footer: "BRAND" / "INFO" / "POLICIES" / "SOCIALS" / "HI FRIEND"

### Halaman kedua — About (https://hearthmillcraft.example)
- Judul: "About – Hearth & Mill Craft"
- Hero "ABOUT US" di atas empat orang berkemeja/knitwear — "Our Life As Friends" — heading "Founded in 2015, Hearth & Mill Craft is an Amsterdam-based fashion label dedicated to crafting contemporary garment…" (terpotong) — kartu "FW26 Hearth & Mill Craft", "RUNNING CAPSULE", "FRIENDS PLATFORM" (lihat §7.11).

## 7. PER SECTION

### 7.1 Bar hitam bawah (teks promo)
- Teks, verbatim: "For a limited time only you will receive a free pair of running socks with every Running item purchase."
- Bar tetap di bawah saat scroll (fixed) menurut laporan.

### 7.2 Header
- Tautan header: "MEN", "WOMEN", "ACCESSORIES", "FRIENDS", "LOYALTY", "SEARCH", "ACCOUNT", "WISHLIST[0]", "CART [0]".
- Header tetap di atas saat scroll.

### 7.3 Hero
- Foto layar penuh: pria berkardigan cokelat di meja dengan kartu remi; wordmark "Hearth & Mill Craft" putih sangat besar di tengah.
- Strip tiga panel di bawah hero: "MENSWEAR", "WOMENSWEAR", "ACCESSORIES".
- Foto hero statis — tidak ada gerakan/carousel (lihat §8A No. 4).

### 7.4 Heading musim liburan
- Heading, verbatim (terpotong di tampilan browser, jangan dilengkapi): "This Hearth & Mill Craft season, familiar traditions take on a new meaning as we explore the world of 'Tangled T…"
- Tautan: "DISCOVER COLLECTION".

### 7.5 Hearth & Mill Craft / Hearth & Mill Craft 26 Hearth & Mill Craft NEW ARRIVAL
- Heading: "Hearth & Mill Craft / Hearth & Mill Craft 26 Hearth & Mill Craft NEW ARRIVAL".
- Produk (verbatim, harga dalam SR): "OVERSIZED UTILITY JACKET | NAVY 1,007.00 SR"; "TIE CHECK SHIRT | CHECK 546.00 SR"; "ESSENTIAL KNITTED POLO | KOMBU GREEN 672.00 SR"; "WOOL BOXY JACKET | CHARCOAL 1,259.00 SR".

### 7.6 Tangled Traditions
- Teks, verbatim (terpotong di tampilan browser, jangan dilengkapi): "Tangled Traditions. Our Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection celebrates coming home, blending old tra…"
- Tautan: "SHOP COLLECTION".

### 7.7 COLLECTION / Hearth & Mill Craft X KINFORMS / CONCEPT
- Teks: "COLLECTION", "Hearth & Mill Craft X KINFORMS", "CONCEPT" (tidak ada deskripsi lebih lanjut yang tercatat di laporan).

### 7.8 OUR LIFE AS FRIENDS
- Heading: "OUR LIFE AS FRIENDS" / "OURLIFEASFRIENDS" (tanpa spasi — tulis persis).
- Enam profil teman (biografi terpotong di tampilan browser, jangan dilengkapi):
  - "CALVIN STENGS" — "Calvin Stengs has built his career on creativity, instinct and staying true to himself. From…"
  - "TAYS" — "Tays is a Dutch musician whose work blends introspective lyricism with atmospheric production, creat…"
  - "YURI LEAL" — "Yuri Leal is a Brazilian artist based in Amsterdam whose work explores the relationship between…"
  - "CHELO" — "Rooted in a childhood steeped in music and culture, Chelo has grown from a teenage…"
  - "DAVEY DONOVAN" — "Davey Donovan is an Amsterdam-based music producer known for his versatile and emotionally-driven be…"
  - "EDITH BEURSKENS" — "Edith Beurskens is a multidisciplinary artist and designer known for her sculptural works that explo…"
- Tautan: "READ MORE".

### 7.9 STAY IN THE LOOP (newsletter)
- Heading: "STAY IN THE LOOP".
- Teks (terpotong, jangan dilengkapi): "Sign up for the Hearth & Mill Craft newsletter and receive 10% off your first order. Be the first to discover new c…"
- Kolom: "Email address", tombol "Subscribe", "We will never share your email with anyone else."
- Teks newsletter yang sama diulang di bawah dengan pengantar berbeda (terpotong, jangan dilengkapi): "I say it almost every time, but once again, we’ve created something we’re proud of. Don’t miss it an…"

### 7.10 Footer
- "BRAND" — "About", "Loyalty", "Careers".
- "INFO" — "FAQ", "Contact Us", "Returns", "Shipping", "Payments".
- "POLICIES" — "Terms of Service", "Privacy Policy", "Cookie Policy", "Warranty".
- "SOCIALS" — "Instagram", "TikTok".
- "HI FRIEND" — "Account", "Cart Cart 0 items in cart", "Saudi Arabia [English]", "© 2026", "Hearth & Mill Craft".

### 7.11 Halaman kedua — About
- Judul: "About – Hearth & Mill Craft".
- Hero "ABOUT US" di atas empat orang berkemeja/knitwear. "Our Life As Friends".
- Heading (terpotong, jangan dilengkapi): "Founded in 2015, Hearth & Mill Craft is an Amsterdam-based fashion label dedicated to crafting contemporary garment…"
- Kartu/tautan (verbatim, terpotong, jangan dilengkapi):
  - "FW26 Hearth & Mill Craft" — "Tangled Traditions. Our Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection is a celebration of returning home and b…"
  - "RUNNING CAPSULE" — "‘A Decade in Motion’ is a story about celebrating the pursuit of growth, whilst reminding you to enj…"
  - "FRIENDS PLATFORM" — "FRIENDS is our space where we come TOGETHER with like-minded creatives to EXPLORE what it means to l…"

## 8. KOMPONEN & INTERAKSI

- Hover "WOMEN" dua kali: membuka panel dropdown putih dengan "Highlighted" — "Core Collection", "New arrivals", "FW26 Hearth & Mill Craft", "Puffers" — dan "Womens Clothing" — "View all", "Jackets", "Sweaters", "Knitwear", "Shirts", "Tees", "Tops", "Pants" — serta underline pada "WOMEN". Panel muncul saat hover (tanpa gerakan — lihat §8A No. 1).
- Hover "MEN" dua kali: perilaku dropdown yang sama (menu terbuka); isi panel MEN tidak tercatat rinci di laporan — lihat §12.
- Scroll adalah scroll vertikal polos; header tetap di atas dan bar promo bawah tetap fixed; tidak ada reveal/fade saat scroll (lihat §8A No. 6).
- Tidak ada marquee, carousel, counter, atau gerakan looping (lihat §8A No. 5).
- Kolom "Email address" di newsletter adalah kolom formulir (tidak diisi saat observasi); tidak ada pengiriman formulir.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Panel dropdown WOMEN terbuka | Hover, header, dua kali | BELUM TERAMATI | tidak tercatat |
| 2 | Panel dropdown MEN terbuka | Hover, header, dua kali | BELUM TERAMATI | tidak tercatat |
| 3 | Underline nav saat hover | Hover, header | BELUM TERAMATI | tidak tercatat |
| 4 | Gerakan gambar hero / carousel | Hero | BELUM TERAMATI | tidak tercatat |
| 5 | Marquee / strip looping | Di mana pun | BELUM TERAMATI | tidak tercatat |
| 6 | Scroll reveal / fade | Scroll, seluruh homepage | BELUM TERAMATI | tidak tercatat |
| 7 | Loading screen | Page load, dua kali | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

- Load → bar promo hitam bawah → header putih → hero foto layar penuh + strip tiga panel → heading "This Hearth & Mill Craft season…" → produk baru Hearth & Mill Craft/Hearth & Mill Craft 26 Hearth & Mill Craft → Tangled Traditions → COLLECTION / Hearth & Mill Craft X KINFORMS / CONCEPT → OUR LIFE AS FRIENDS → STAY IN THE LOOP → footer.
- Hover "WOMEN" membuka panel dropdown (muncul seketika, tanpa gerakan); hover "MEN" membuka dropdown yang sama jenisnya (isi tidak tercatat).
- Halaman kedua: About (tautan "About" di kolom BRAND footer) — hero "ABOUT US", "Our Life As Friends", kartu FW26 Hearth & Mill Craft / RUNNING CAPSULE / FRIENDS PLATFORM.
- Semua tombol di build inert kecuali dropdown WOMEN (terbuka saat hover, tanpa gerakan).

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner.
- Tidak ada loading screen.
- Tidak ada login gate atau age gate.
- Tidak ada marquee, carousel, counter, atau gerakan looping.
- Tidak ada scroll reveal / fade.
- Tidak ada pop-up email.

## 12. YANG BELUM PASTI

- Heading "This Hearth & Mill Craft season, familiar traditions take on a new meaning as we explore the world of 'Tangled T…" dan teks "Tangled Traditions. Our Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection celebrates coming home, blending old tra…" terpotong di tampilan browser — lanjutannya tidak tercatat; jangan dilengkapi.
- Biografi keenam teman di "OUR LIFE AS FRIENDS" terpotong di tampilan browser — lanjutannya tidak tercatat; jangan dilengkapi.
- Teks newsletter "Sign up for the Hearth & Mill Craft newsletter and receive 10% off your first order. Be the first to discover new c…" dan pengantar keduanya "I say it almost every time, but once again, we’ve created something we’re proud of. Don’t miss it an…" terpotong — lanjutannya tidak tercatat; jangan dilengkapi.
- Heading halaman About "Founded in 2015, Hearth & Mill Craft is an Amsterdam-based fashion label dedicated to crafting contemporary garment…" terpotong — lanjutannya tidak tercatat; jangan dilengkapi.
- Isi panel dropdown "MEN" tidak tercatat rinci di laporan (hanya "the same kind of dropdown behaviour") — panel MEN tidak dibangun dengan isi yang dikarang; hover MEN hanya memberi underline.
- Pada load awal beberapa gambar hero dilaporkan unavailable/pending dalam pengecekan browser, lalu ter-decode pada reload — dicatat sebagai kondisi lingkungan observasi, bukan cacat situs.
- Judul tab browser homepage tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### 292 — Hearth & Mill Craft

- Sumber: https://hearthmillcraft.example — dicek terminal 27 Nov 2026, homepage 332.897 byte, CSS 5 file (semua HTTP 200), total 164.582 karakter.
- Font: PP Mori (8×, utama), var(--wys-mono). File: PPMori-Extralight/Regular/SemiBold (+Italic) .woff2, Work Sans .woff2.
- Warna token: hex tersering #000 (69×), #fff (62×), #606060 (24×), #f7f7f7 (13×), #ccc. Token var: --wys-text, --wys-accent, --wys-muted-bg, --color-gray-100 s.d. --color-black/white.
- Elemen utama / inline style: inline style dengan transition: 0. `--default-transition-duration: .15s`. Duration classes di CSS: 120/200/300/350/600; di HTML `duration-200` 236×, `duration-300` 1×, `duration-350` 2×. Transisi generik yang terukur: `transform .3s ease, opacity .3s ease`; `transform .3s ease-out, opacity .3s ease-out`; `background .2s ease-in-out`; `opacity 175ms ease-in-out, visibility 175ms ease-in-out` (product-card controls). Aturan `mega-menu` yang terukur di CSS hanya milik cart drawer (bukan dropdown nav header); tidak ada aturan transisi yang jelas terikat panel dropdown WOMEN/MEN.
- Durasi & easing (terukur):
  | Animasi / elemen | Nilai terminal |
  | Default transition | 150 ms (`.15s`) |
  | Transisi transform/opacity generik | 300 ms ease / ease-out |
  | Product-card controls | 175 ms ease-in-out |
  | Spinner/skeleton | `shopify-rotator 1.4s linear infinite`, `shopify-dash 1.4s ease-in-out infinite`, skeleton 4s |
  | Easing tersering | ease 52×, ease-in-out 14×, ease-out 8×, linear 4×; cubic-bezier(.4, 0, .2, 1) 2×, cubic-bezier(.23, 1, .32, 1) 2× |
- Layout & mobile: TIDAK ADA tag `<h1>` di HTML mentah. Container `max-w-[210px]` (6×), `max-w-[90vw]` (1×). Grid: grid-cols-3 (3×), grid-cols-12 (1×), grid-cols-2 (1×). Prefix responsif di HTML: lg: 59×, sm: 18×, md: 11×. Breakpoint min-width 900/901/1100px (1100: 56×). Radius tersering 0 (8×), 4px (4×), 2px. Font-size tersering 12px (46×), 14px (20×), 24px (13×).
- Yang BELUM TERAMATI (tidak ada durasi terminal yang jelas milik baris §8A-nya): durasi buka panel dropdown WOMEN/MEN, durasi underline nav saat hover, durasi hero/marquee/scroll-reveal/loading (tidak ada keyframe/animation yang terikat elemen-elemen itu).
