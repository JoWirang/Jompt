# Final Replica Prompt 1:1 — Cairn Provisions Collective

- **URL:** https://cairnprovisionscollective.example
- **SITE TYPE:** Online pet store — pet toys, bedding, and accessories (Cairn Provisions Collective)
- **Observation date:** 27 Nov 2026, 12:42–15:41 UTC (15:42–18:41 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 17 inspection report (laporan-inspeksi-batch-17-dps.md) + replika-territorypet-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Cairn Provisions Collective at https://cairnprovisionscollective.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — jangan pakai transformasi huruf via CSS.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. Copy them exactly as in the specification.
3. DO NOT CHANGE NUMBERS OR DATES. Copy numbers exactly as in the specification ("$5 Flat Rate Shipping", "20% off", "© 2023 3TBRANDS").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter pop-up, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one. The newsletter pop-up and the accessibility widget are NOT built (their text lives only in §12 of the specification).
5. DO NOT CHANGE THE INTERACTION MODEL. This site is honestly static: NO animation was verified. Hovering the navigation or the collection tiles produced NO visible change — build them still, with no hover effect. There is no scroll fade/reveal, no marquee, no carousel, no counter, no loading screen.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About Us view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. There are NO verified animations in this site. The pop-up appearing, the images loading in, and both no-change hovers are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero banner image and the three collection-tile images are labelled placeholder panels, never invented images; the About Us dog photo is a labelled placeholder panel.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The truncated About Us paragraphs stay truncated at the cut point.
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Cairn Provisions Collective

- **URL:** https://cairnprovisionscollective.example
- **JENIS SITUS:** Toko online produk hewan peliharaan (pet toys, bedding, accessories) — Cairn Provisions Collective
- **Tanggal observasi:** 27 Nov 2026, 12:42–15:41 UTC (15:42–18:41 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 17 (laporan-inspeksi-batch-17-dps.md) — bagian No. 281
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cairn Provisions Collective
- URL: https://cairnprovisionscollective.example
- Jenis situs: Toko online — mainan, tempat tidur (bedding), dan aksesori hewan peliharaan yang dirancang untuk eksplorasi
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: pop-up newsletter menutupi halaman; ditutup dengan X-nya. Load kedua (reload): pop-up tidak muncul lagi. Pada kedua load, gambar banner hero besar gagal decode di browser ini pada awalnya (cek gambar browser: 12 gambar tidak tersedia pada load kedua), meskipun gambar banner dan ketiga gambar tile koleksi akhirnya decode setelah scroll.
- Tidak ada cookie banner yang terlihat. Tidak ada login gate dan tidak ada age gate; "MY ACCOUNT" hanya tautan dan tidak dibuka.

## 2. PETA SITUS

- Homepage: https://cairnprovisionscollective.example
- Halaman kedua yang dibuka: About Us — https://cairnprovisionscollective.example
- Navigasi header: "COLLECTIONS" "PLAY" "SLEEP" "BUNDLES" "LAST CHANCE ITEMS" "MY ACCOUNT" "TRACK MY ORDER" "MY CART" "Search"
- Tidak ada login gate dan tidak ada age gate. Tidak ada cookie banner yang terlihat.

## 3. PALET WARNA

- Bar atas dan blok footer: cokelat kemerahan karat (rusty reddish-brown)
- Latar halaman: putih, dengan pola garis kontur/topografi abu-abu sangat pucat di seluruh latar
- Teks: abu-abu gelap / hitam
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Heading: gaya sans tebal, condensed (huruf sempit), huruf kapital
- Body: sans polos
- Tidak ada nama font yang dipublikasikan; di build pakai keluarga generik (sans-serif untuk body dan heading).

## 5. LAYOUT UMUM

- Bar atas (shipping) di paling atas
- Header / logo dan navigasi di bawahnya
- Banner hero besar
- Section "Cairn Provisions Collective A BIG OPEN WORLD" (teks pengantar)
- Section "SHOP BY COLLECTION" (tiga tile)
- Footer "JOIN OUR PACK"
- Satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Bar atas (shipping) — "$5 Flat Rate Shipping on All Orders in the United States."
2. Header / logo dan navigasi — "COLLECTIONS" "PLAY" "SLEEP" "BUNDLES" "LAST CHANCE ITEMS" "MY ACCOUNT" "TRACK MY ORDER" "MY CART" "Search"
3. Banner hero (gambar besar)
4. "Cairn Provisions Collective A BIG OPEN WORLD" + paragraf pengantar
5. "SHOP BY COLLECTION" — tiga tile: "PLAY" "SLEEP" "FARM AND GARDEN"
6. Footer "JOIN OUR PACK" — "Sign up for 20% off your first order!" / "EMAIL" / "SUBSCRIBE" / "LET'S STAY CONNECTED:" / "ABOUT US" "CONTACT" "PRIVACY" "TERMS" "REFUNDS & RETURNS" / "© 2023 3TBRANDS. All Rights Reserved."

### Halaman kedua — About Us (https://cairnprovisionscollective.example)

1. "HOME" "ABOUT US"
2. "FIND YOUR FUN," "FIND YOUR Cairn Provisions Collective" (di atas foto anjing kecil putih-cokelat membawa mainan di atas rumput)
3. "OUR MISSION" + paragraf
4. "OUR PROMISE" + paragraf
5. "ABOUT US" + paragraf-paragraf lanjutan (terpotong di ekstraksi teks browser — tidak dilengkapi)

## 7. PER SECTION

### 7.1 Bar atas (shipping)

- "$5 Flat Rate Shipping on All Orders in the United States."

### 7.2 Header / navigasi

- "COLLECTIONS" "PLAY" "SLEEP" "BUNDLES" "LAST CHANCE ITEMS" "MY ACCOUNT" "TRACK MY ORDER" "MY CART" "Search"
- "MY ACCOUNT" hanya tautan dan tidak dibuka saat observasi.

### 7.3 Banner hero

- Gambar banner besar (foto). Pada kedua load gambar gagal decode pada awalnya di browser observasi; gambar akhirnya decode setelah scroll. Di build: panel placeholder berlabel (bukan foto asli).

### 7.4 "Cairn Provisions Collective A BIG OPEN WORLD"

- "Cairn Provisions Collective A BIG OPEN WORLD"
- "Explore the world of Cairn Provisions Collective, where your pet's big open world meets our line of thoughtfully designed pet toys, bedding, and accessories. Whether in the city or out on the trails, we make products that inspire exploration, and support pets doing what they do best — having fun."

### 7.5 "SHOP BY COLLECTION"

- "SHOP BY COLLECTION"
- Tiga tile: "PLAY" "SLEEP" "FARM AND GARDEN". Gambar tile berupa panel placeholder berlabel di build (bukan foto asli).

### 7.6 Footer "JOIN OUR PACK"

- "JOIN OUR PACK"
- "Sign up for 20% off your first order!"
- "EMAIL" / "SUBSCRIBE"
- "LET'S STAY CONNECTED:"
- "ABOUT US" "CONTACT" "PRIVACY" "TERMS" "REFUNDS & RETURNS"
- "© 2023 3TBRANDS. All Rights Reserved."

### 7.7 Halaman kedua — About Us (https://cairnprovisionscollective.example)

- "HOME" "ABOUT US"
- "FIND YOUR FUN," "FIND YOUR Cairn Provisions Collective" (di atas foto anjing kecil putih-cokelat membawa mainan di atas rumput; foto jadi panel placeholder berlabel di build)
- "OUR MISSION"
- "The Cairn Provisions Collective brand is inspired by the big open world, and the everyday moments we share with our pets. Whether on the farm, mountain trails, city streets, or your own backyard — your Cairn Provisions Collective is your pet's Cairn Provisions Collective, too. We strive to provide you with fun and innovative products that help you share your Cairn Provisions Collective, as well as enjoy every day with your pets."
- "OUR PROMISE"
- "We design our pet toys, bedding, and accessories, always with you and your pet in mind. By only using high quality materials and going above and beyond industry standards, you can trust us to stand behind our products. Nothing is more important to us than keeping your four-legged friends feeling happy, comfortable, and loved! Above all we look to make our customers smile and their tails wag!"
- "ABOUT US" — paragraf-paragraf lanjutan yang awalannya terbaca: "The Cairn Provisions Collective team got their start designing bedding and gear for newborns. We bring that same level of…" dan "Cairn Provisions Collective continues this tradition by providing pet parents with quality product at great value!" dan "Our products can be found across the country with our trusted partners in pet specialty, gift, farm…" — TERPOTONG di ekstraksi teks browser dan TIDAK dilengkapi di sini.

## 8. KOMPONEN & INTERAKSI

- Pop-up newsletter muncul pada load pertama dan menutupi halaman; ditutup dengan X-nya (bukan dengan tombol di dalam pop-up); pada reload pop-up tidak muncul lagi. Teks pop-up hanya di §12 — TIDAK direplika di build.
- Hover navigasi "COLLECTIONS" (2×): tidak ada perubahan yang terlihat.
- Hover tile koleksi "PLAY" dan "FARM AND GARDEN" (2×): tidak ada perubahan yang terlihat.
- Scroll naik-turun: tidak ada fade, slide, atau reveal yang terlihat.
- Tidak ada loading screen berteks, marquee, carousel, atau counter yang terlihat.
- Widget aksesibilitas ada di kanan bawah ("Use Website In a Screen-Reader Mode", ikon orang biru) dan catatan "Press Alt+1 for screen-reader mode, Alt+0 to cancel" — teksnya hanya di §12, widget TIDAK direplika di build.
- Semua durasi animasi "tidak tercatat" — tidak ada durasi yang terukur dalam milidetik dari observasi visual.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Newsletter pop-up appears | On first load, homepage | BELUM TERAMATI (pop-up muncul tanpa gerakan slide/fade yang dideskripsikan — bukan animasi) | tidak tercatat |
| 2 | Hero banner / collection images load in | On load and on scroll, homepage | BELUM TERAMATI (kemunculan gambar dari load lambat — bukan animasi) | tidak tercatat |
| 3 | Navigation hover (COLLECTIONS) | Hover, twice, header | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 4 | Collection tiles hover (PLAY, FARM AND GARDEN) | Hover, twice, "SHOP BY COLLECTION" | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 5 | Scroll fade/reveal | Scroll up and down, homepage | BELUM TERAMATI (tidak ada fade, slide, atau reveal yang terlihat) | tidak tercatat |
| 6 | Loading screen, marquee, carousel, counter | Homepage | BELUM TERAMATI (tidak ada yang terlihat) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 6 animasi.

## 9. ALUR

Homepage → (pop-up newsletter pada load pertama, ditutup dengan X) → scroll ke bawah melalui banner hero, "Cairn Provisions Collective A BIG OPEN WORLD", "SHOP BY COLLECTION", footer "JOIN OUR PACK" → halaman kedua About Us dari tautan footer ("ABOUT US").

## 10. RESPONSIF

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat — jangan tambahkan.
- Tidak ada login gate dan tidak ada age gate — "MY ACCOUNT" hanya tautan.
- Tidak ada loading screen berteks, marquee, carousel, atau counter.
- Tidak ada hover yang menimbulkan perubahan terlihat (navigasi dan tile koleksi statis saat hover).
- Tidak ada scroll fade/reveal.

## 12. YANG BELUM PASTI

- Teks pop-up newsletter (hanya di §12, TIDAK direplika di build): "Welcome To The Pack" / "Enter your email to receive 20% off your first order!" / "We'll also send you exclusive content and more." / "SUBSCRIBE" / "No thanks, I'll pay full price." / "Privacy Policy".
- Widget aksesibilitas (hanya di §12, TIDAK direplika di build): "Use Website In a Screen-Reader Mode" (ikon orang biru, kanan bawah) dan catatan "Press Alt+1 for screen-reader mode, Alt+0 to cancel".
- Paragraf-paragraf lanjutan halaman About Us terpotong di ekstraksi teks browser ("The Cairn Provisions Collective team got their start designing bedding and gear for newborns. We bring that same level of…", "Cairn Provisions Collective continues this tradition by providing pet parents with quality product at great value!", "Our products can be found across the country with our trusted partners in pet specialty, gift, farm…") — tidak dilengkapi, jangan karang lanjutannya.
- Gambar banner hero dan gambar tile koleksi gagal decode pada awalnya di browser observasi (12 gambar tidak tersedia pada load kedua; gambar akhirnya decode setelah scroll) — kondisi lingkungan observasi, bukan cacat situs; di build semua gambar berupa panel placeholder berlabel.
- Judul tab browser tidak tercatat di laporan.
- Ukuran viewport desktop tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://cairnprovisionscollective.example — dicek terminal 27 November 2026, homepage 46.552 byte, CSS 14 file, total 1.062.939 karakter.

- CSS: 14 file, semua HTTP 200 — terbesar styles-m.css (712.899 byte, Magento), lalu 159.306 + 116.617 byte (modul Amasty), sisanya 419–17.908 byte (kalender, uppy, slick, fancybox, swiper, chosen, quickview).
- Font: 'Futura' (8×), 'Barlow', sans-serif, 'Inter', 'Open Sans' / 'Helvetica Neue', Helvetica, Arial. File woff2: Futura-Bold/Medium, DINAlternate-Bold, Helvetica/Helvetica-Bold, Inter-Bold/Medium/Regular, OpenSans 300/400/600/700.
- Warna token: #A4493D (cokelat-kemerahan, 45× — warna merek), #1979c3 / #006bb4 (biru Magento), #ff5501, #333333, #ffffff.
- Elemen utama / inline style: H1 TIDAK ADA di HTML mentah. Tidak ada inline style transition. Pop-up newsletter memakai class `.modal-popup.newsletter` dengan `.modal-inner-wrap { border: 2px solid #A4493D; width: 50% }`.
- Durasi & easing: `.modal-popup` — `transition: visibility 0s .3s, opacity .3s ease` (saat tampil: `opacity .3s ease`); `.modal-popup.modal-slide .modal-inner-wrap` — `transition: transform 0.3s ease-in-out`. Transisi generik Magento `.3s` (44× nilai 0.3s). Keyframes: `amloadrotate` 1.2s cubic-bezier(0.5,0,0.5,1) infinite, `loading` 1s linear infinite, `swiper-preloader-spin` 1s linear infinite, `spin`. Easing: ease 75×, linear 57×, ease-in-out 33×.
- Layout & mobile: breakpoint @media tersering 768px (129×), 992px (84×), 480px, 1200px; juga 319/320/340/400/412/460/500/640/650/700/767/800/900/1023/1024/1040/1080/1160/1260/1271/1280/1330/1360/1440/1660/1800px. Max-width tersering 1280px (4×). Font-size tersering 14px (97×), 16px, 1.4rem. Border-radius tersering 2px (60×), 0, 3px.
- Yang BELUM TERAMATI: durasi load-in gambar hero/koleksi (§8A baris 2), dan fade/reveal saat scroll (baris 5, BELUM) — tidak ada durasi CSS yang terikat jelas. Baris 1 (pop-up newsletter) tetap BELUM TERAMATI di spesifikasi — spesifikasi menyebut pop-up muncul tanpa gerakan slide/fade yang dideskripsikan (bukan animasi) — transisi .modal-popup 300ms ease dicatat di sini saja dan TIDAK diisi ke §8A. Hover nav/tile (baris 3–4) tetap BELUM TERAMATI.
- Durasi §8A yang berubah: tidak ada.
