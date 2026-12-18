# Final Replica Prompt 1:1 — Terra & Clay West

- **URL:** https://terraclaywest.example
- **SITE TYPE:** Online technical cycling apparel store — Terra & Clay West
- **Observation date:** 27 Nov 2026, Env 1 (live browser, loaded twice)
- **Source:** DPS batch 22 inspection report (laporan-inspeksi-batch-22-dps.md) + replika-pasnormalstudios-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Terra & Clay West at https://terraclaywest.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — jangan pakai transformasi huruf via CSS.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. Copy them exactly as in the specification.
3. DO NOT CHANGE NUMBERS OR DATES. Copy numbers exactly as in the specification ("€320", "€200", "CVR no.: 36440473", "© Terra & Clay West 2026").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter pop-up, badge, eyebrow label, marquee/ticker beyond the one in the specification, arrow icon, or any decoration not in the specification. The cookie banner and the newsletter pop-up are NOT built (their text lives only in §12 of the specification).
5. DO NOT CHANGE THE INTERACTION MODEL. Only ONE animation was verified: the top ticker scrolling (text position shifted left between loads). The carousel "Previous" / "Next" controls were never clicked — build them visible but inert. Hover effects on "Shop" and on product cards were NOT verified (blocked by the cookie overlay) — build them still, with no hover effect. There is no scroll fade/reveal.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The images loading in from grey placeholders, the pop-up appearing, the untested carousel slide, the unverified hovers, and the scroll reveal are BELUM TERAMATI — build them still, with no motion. Only the top ticker scrolls.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero and product images are labelled placeholder panels, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The truncated "Best sellers" prices, the truncated section headings, and the truncated "New Stories" titles stay truncated at the cut point.
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Terra & Clay West

- **URL:** https://terraclaywest.example
- **JENIS SITUS:** Toko online pakaian sepeda teknis — Terra & Clay West
- **Tanggal observasi:** 27 Nov 2026, Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 22 (laporan-inspeksi-batch-22-dps.md) — bagian No. 306
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Terra & Clay West
- URL: https://terraclaywest.example
- Jenis situs: Toko online — pakaian sepeda teknis kontemporer (cycling apparel)
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: beberapa gambar produk tampil sebagai placeholder abu-abu polos, lalu termuat setelah jeda. Cookie banner "Before browsing" terlihat sepanjang observasi dan halaman di belakangnya redup abu-abu; upaya hover dan klik pada "Shop" dan pada sebuah produk dilaporkan browser sebagai "covered" oleh overlay ini, sehingga efek hover tidak dapat diverifikasi di sini. Pop-up newsletter "Join the ride" muncul saat scroll kembali ke atas; ditutup dengan X-nya.
- Tidak ada login gate dan tidak ada age gate.

## 2. PETA SITUS

- Homepage: https://terraclaywest.example
- Halaman kedua yang dibuka: About — https://terraclaywest.example
- Navigasi header: kiri "Shop" "Gift Shop" "Stories", kanan "Search" "Account" "Cart"
- Baris navigasi kedua: "New Arrivals" "Bestsellers" "Bundles" "Autumn/Winter 26" "Jerseys" "Bibs" "Base Layers" "Jackets & Gilets" "Speedsuits" "Arm & Leg Warmers" "Socks" "Accessories" "Helmets" "T-shirts" "Sweatshirts & Hoodies" "Outerwear" "Pants & Shorts" "Gym & Training" "T.K.O." "Mechanism" "Mechanism Pro" "Essential" "Escapism" "PAS" "Off-Race" "Balance" "Salomon" "Breakfast Club" "Sweet Protection" "Steve Tilford Foundation Racing" "PORTER" "Fizik" "Winter Riding" "Hot Weather Riding" "Changing Weather" "Rain" "Everyday Commuting" "Off-Bike Training"
- Tidak ada login gate dan tidak ada age gate. Cookie banner terlihat sepanjang observasi (teks hanya di §12).

## 3. PALET WARNA

- Latar halaman: putih
- Teks: hitam
- Bar atas (ticker) dan tombol footer: hitam
- Placeholder gambar saat load: abu-abu polos
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Heading: sans tebal, ukuran besar
- Body dan navigasi: sans polos, ukuran kecil
- Logo: huruf kapital bertumpuk di tengah, "Terra & Clay West" dengan "INTERNATIONAL CYCLING CLUB" di bawahnya
- Tidak ada nama font yang dipublikasikan; di build pakai keluarga generik (sans-serif untuk body dan heading).

## 5. LAYOUT UMUM

- Ticker atas (bar hitam) di paling atas
- Header / logo dan navigasi di bawahnya
- Baris navigasi kedua (daftar panjang)
- Hero "New in" / "T.K.O."
- Baris produk utama dengan kontrol carousel "Previous" / "Next"
- Section "Best sellers"
- Section-section editorial ("New for the season", "From the cold, into the warmth", "From Copenhagen, with love", "For Every Ride", "New Stories")
- Footer "JOIN THE RIDE"
- Satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Ticker atas (bar hitam) — "Free shipping on orders above €200" — "Subscribe for 10% off" — "The best gifts for cyclists." + tautan "Shop now"
2. Header — kiri "Shop" "Gift Shop" "Stories", kanan "Search" "Account" "Cart"; logo tengah bertumpuk "Terra & Clay West" / "INTERNATIONAL CYCLING CLUB"
3. Baris navigasi kedua — daftar panjang (lihat §2)
4. Hero — "New in" — "T.K.O. Terra & Clay West and Terra & Clay West, featuring the new Dark Cherry colourway." — tautan "Shop the Collection"
5. Baris produk utama — "T.K.O. Mechanism Pro Long Sleeve Jersey" "€320"; "T.K.O. Mechanism Long Sleeve Jersey" "€280"; "T.K.O. Mechanism Long Sleeve Bibs" "€260"; "T.K.O. Mechanism Thermal Long Sleeve Jersey" "€320"; "T.K.O. Essential Long Sleeve Jersey" "€210" — kontrol carousel "Previous" / "Next"
6. "Best sellers" (nama dan harga produk terpotong di teks halaman — tidak dilengkapi)
7. "New for the season. Winter riding essentials, refined." — "SHOP WINTER RIDING"
8. "From the cold, into the warmth. Our new Winter Warmer guide is live." — "Read more"
9. "From Copenhagen, with love" (terpotong)
10. "For Every Ride" (terpotong)
11. "New Stories: A Journey Through the 2026 Tour de France Femmes" (terpotong)
12. "New Stories: The 2026 Tour de France: Behind the Scenes with the Breakaway" (terpotong)
13. "New Stories: What Does It Take to Win the Tour?" (terpotong)
14. Footer "JOIN THE RIDE" — "Sign up to enjoy 10% off your first order." — "SUBSCRIBE"; "SHIPPING TO: INTERNATIONAL (EUR)"; "Destination Everywhere (opens in a new tab)" "Sponsored Teams (opens in a new tab)" "Find Stores (opens in a new tab)"; "CUSTOMER CARE" "Get in Touch" "Gift Shop" "FAQ" "Returns" "Shipping" "Crash Replacement" "Care Guide"; "ABOUT Terra & Clay West" "About" "Press" "Career" "Stores" "International Cycling Club" "Impact & Responsibility" "Industry Programme"; "TERMS & CONDITIONS (OPENS IN A NEW TAB)" "PRIVACY POLICY (OPENS IN A NEW TAB)" "COOKIE POLICY (OPENS IN A NEW TAB)"; "© Terra & Clay West 2026"

### Halaman kedua — About (https://terraclaywest.example)

1. "About" / "Terra & Clay West"
2. Paragraf 1 (lihat §7.9)
3. Paragraf 2 (lihat §7.9)
4. Fakta perusahaan: "Company Name: Terra & Clay West" "Legal Name: Terra & Clay West ApS" "CVR no.: 36440473" "Year Founded: 2014" "Address: Århusgade 126, DK-2150, Copenhagen, Denmark" "Office Tel.: +45 3133 3338" "General Info: hello@terraclaywest.example" "Customer Support: hello@terraclaywest.example" "Press Requests: hello@terraclaywest.example"
5. "Press releases" — "Archive and Terra & Clay West Sign a Strategic Partnership" (terpotong)

## 7. PER SECTION

### 7.1 Ticker atas

- Bar hitam, teks putih, berulang: "Free shipping on orders above €200" — "Subscribe for 10% off" — "The best gifts for cyclists." + tautan "Shop now"
- Ticker bergeser ke kiri antar load (terverifikasi bergerak).

### 7.2 Header / navigasi

- Kiri "Shop" "Gift Shop" "Stories", kanan "Search" "Account" "Cart"
- Logo tengah bertumpuk: "Terra & Clay West" dengan "INTERNATIONAL CYCLING CLUB" di bawahnya
- Hover pada "Shop" dan pada sebuah produk tidak dapat diverifikasi — target dilaporkan browser sebagai tertutup overlay cookie (lihat §12).

### 7.3 Baris navigasi kedua

- "New Arrivals" "Bestsellers" "Bundles" "Autumn/Winter 26" "Jerseys" "Bibs" "Base Layers" "Jackets & Gilets" "Speedsuits" "Arm & Leg Warmers" "Socks" "Accessories" "Helmets" "T-shirts" "Sweatshirts & Hoodies" "Outerwear" "Pants & Shorts" "Gym & Training" "T.K.O." "Mechanism" "Mechanism Pro" "Essential" "Escapism" "PAS" "Off-Race" "Balance" "Salomon" "Breakfast Club" "Sweet Protection" "Steve Tilford Foundation Racing" "PORTER" "Fizik" "Winter Riding" "Hot Weather Riding" "Changing Weather" "Rain" "Everyday Commuting" "Off-Bike Training"

### 7.4 Hero

- "New in"
- "T.K.O. Terra & Clay West and Terra & Clay West, featuring the new Dark Cherry colourway."
- Tautan "Shop the Collection"
- Gambar hero/produk tampil sebagai placeholder abu-abu polos pada load pertama, lalu termuat setelah jeda; di build gambar berupa panel placeholder berlabel (bukan foto asli).

### 7.5 Baris produk utama

- Judul baris terpotong di teks halaman sebagai "New in" / "T.K.O."
- "T.K.O. Mechanism Pro Long Sleeve Jersey" "€320"
- "T.K.O. Mechanism Long Sleeve Jersey" "€280"
- "T.K.O. Mechanism Long Sleeve Bibs" "€260"
- "T.K.O. Mechanism Thermal Long Sleeve Jersey" "€320"
- "T.K.O. Essential Long Sleeve Jersey" "€210"
- Kontrol carousel: "Previous" / "Next" (tidak diklik saat observasi — perilaku slide tidak terverifikasi; di build tombol tampil tetapi inert)

### 7.6 "Best sellers"

- "Best sellers" — gaya produk sama dengan baris utama; nama dan harga produk terpotong di teks halaman dan TIDAK dilengkapi di sini.

### 7.7 Section editorial

- "New for the season. Winter riding essentials, refined." — "SHOP WINTER RIDING"
- "From the cold, into the warmth. Our new Winter Warmer guide is live." — "Read more"
- "From Copenhagen, with love" (terpotong)
- "For Every Ride" (terpotong)
- "New Stories: A Journey Through the 2026 Tour de France Femmes" (terpotong)
- "New Stories: The 2026 Tour de France: Behind the Scenes with the Breakaway" (terpotong)
- "New Stories: What Does It Take to Win the Tour?" (terpotong)

### 7.8 Footer "JOIN THE RIDE"

- "JOIN THE RIDE"
- "Sign up to enjoy 10% off your first order."
- "SUBSCRIBE"
- "SHIPPING TO: INTERNATIONAL (EUR)"
- "Destination Everywhere (opens in a new tab)" "Sponsored Teams (opens in a new tab)" "Find Stores (opens in a new tab)"
- "CUSTOMER CARE" "Get in Touch" "Gift Shop" "FAQ" "Returns" "Shipping" "Crash Replacement" "Care Guide"
- "ABOUT Terra & Clay West" "About" "Press" "Career" "Stores" "International Cycling Club" "Impact & Responsibility" "Industry Programme"
- "TERMS & CONDITIONS (OPENS IN A NEW TAB)" "PRIVACY POLICY (OPENS IN A NEW TAB)" "COOKIE POLICY (OPENS IN A NEW TAB)"
- "© Terra & Clay West 2026"

### 7.9 Halaman kedua — About (https://terraclaywest.example)

- "About" / "Terra & Clay West"
- "Terra & Clay West is a Copenhagen based brand of contemporary, technical cycling clothing. The concept of Terra & Clay West is to create technically perfect apparel, combined with visionary aesthetics. Through innovative designs, brand collaborations, and sourcing of new production methods, Terra & Clay West strives to bring out collections that define modern cycling in a different context."
- "The brand honours the great traditions of cycling, but is above all committed to the patterns and colours that define state of the art fashion today. The uncompromising attention to detail and hand-made, sustainable quality is paired with an inspired take on today's look and feel. Terra & Clay West produces high-end clothing with textiles and methods at the same level as demanded by professional riders - but at the same time, all styles are created for long-term usage and durability. Based in Scandinavia, but with a specific international element, Terra & Clay West can now be found throughout Europe, parts of Asia, and North America."
- "Company Name: Terra & Clay West" "Legal Name: Terra & Clay West ApS" "CVR no.: 36440473" "Year Founded: 2014" "Address: Århusgade 126, DK-2150, Copenhagen, Denmark" "Office Tel.: +45 3133 3338" "General Info: hello@terraclaywest.example" "Customer Support: hello@terraclaywest.example" "Press Requests: hello@terraclaywest.example"
- "Press releases" — "Archive and Terra & Clay West Sign a Strategic Partnership" (terpotong)

## 8. KOMPONEN & INTERAKSI

- Ticker atas bergeser ke kiri antar load (terverifikasi bergerak); di build ticker berjalan sebagai marquee dengan tiga pesan yang berulang.
- Gambar hero/produk tampil sebagai placeholder abu-abu polos lalu termuat setelah jeda (kondisi load lambat — bukan animasi).
- Pop-up newsletter "Join the ride" muncul saat scroll kembali ke atas dan meredupkan halaman; ditutup dengan X-nya. Teks pop-up hanya di §12 — TIDAK direplika di build.
- Cookie banner "Before browsing" terlihat sepanjang observasi dan meredupkan halaman; tidak diterima atau ditolak. Teks banner hanya di §12 — TIDAK direplika di build. Overlay banner menutupi halaman sehingga hover pada "Shop" dan pada produk tidak dapat diverifikasi (dilaporkan browser sebagai "covered").
- Kontrol carousel "Previous" / "Next" tidak diklik saat observasi (halaman tertutup overlay cookie); perilaku slide tidak terverifikasi — di build tombol tampil tetapi inert.
- Scroll naik-turun: tidak ada fade, slide, atau reveal yang terlihat; konten sudah ada saat section dicapai.
- Semua durasi animasi "tidak tercatat" — tidak ada durasi yang terukur dalam milidetik dari observasi visual.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Top ticker, black bar, text shifting left, repeating | On load, homepage top | Terverifikasi | tidak tercatat |
| 2 | Hero / product images, grey placeholder to photograph | Scroll / load, homepage | BELUM TERAMATI (kemunculan gambar dari load lambat — bukan animasi) | tidak tercatat |
| 3 | "Join the ride" pop-up, appears and dims page | Scroll back toward top, homepage | BELUM TERAMATI (pop-up muncul tanpa gerakan slide/fade yang dideskripsikan — bukan animasi) | tidak tercatat |
| 4 | Product carousel, horizontal slide | "Previous" / "Next" controls, product row | BELUM TERAMATI (kontrol tidak diklik; halaman tertutup overlay cookie) | tidak tercatat |
| 5 | Hover, Shop menu / product card | Hover, 2x attempted, header / product row | BELUM TERAMATI (target tertutup overlay cookie; efek hover tidak terverifikasi) | tidak tercatat |
| 6 | Scroll reveal of sections | Scroll down / up, homepage | BELUM TERAMATI (tidak ada fade atau slide yang terlihat; konten sudah ada saat dicapai) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 5 animasi.

## 9. ALUR

Homepage → (pop-up newsletter muncul saat scroll kembali ke atas, ditutup dengan X) → scroll ke bawah melalui hero "T.K.O.", baris produk, "Best sellers", section editorial, footer "JOIN THE RIDE" → halaman kedua About dari tautan footer ("About").

## 10. RESPONSIF

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. YANG TIDAK ADA

- Tidak ada login gate dan tidak ada age gate.
- Tidak ada scroll fade/reveal.
- Tidak ada loading screen berteks atau counter.
- Tidak ada hover yang terverifikasi menimbulkan perubahan (hover tertutup overlay cookie — efeknya tidak diketahui, bukan "tidak ada efek").
- Tidak ada perilaku slide carousel yang terverifikasi.

## 12. YANG BELUM PASTI

- Teks cookie banner (hanya di §12, TIDAK direplika di build): judul "Before browsing" — "We and our partners use cookies to support site functionality, understand how our website is used and deliver a more personalised experience. You can accept all cookies or manage your preferences at any time. To learn more, see our Cookie Policy." — tombol "Accept" "Manage" "Only necessary".
- Teks pop-up newsletter (hanya di §12, TIDAK direplika di build): "Join the ride" — "Sign up to enjoy 10% off your first order, and be the first to hear about new launches, events and stories." — kolom "Email address" — "SUBSCRIBE" — "By signing up, you agree to receive marketing emails from Terra & Clay West. You can unsubscribe at any time. See our Terms of Use, Privacy Policy and Cookie Policy."
- Nama dan harga produk "Best sellers" terpotong di teks halaman — tidak dilengkapi, jangan karang.
- Judul section "From Copenhagen, with love" dan "For Every Ride" terpotong di teks halaman — tidak dilengkapi.
- Judul "New Stories" (tiga item) terpotong di teks halaman — tidak dilengkapi.
- Judul baris produk utama terpotong di teks halaman sebagai "New in" / "T.K.O." — tidak dilengkapi.
- "Press releases" — "Archive and Terra & Clay West Sign a Strategic Partnership" terpotong di teks halaman — tidak dilengkapi.
- Efek hover pada "Shop" dan pada kartu produk tidak terverifikasi karena tertutup overlay cookie — di build keduanya statis; jangan karang efek hover.
- Perilaku slide carousel "Previous" / "Next" tidak terverifikasi — di build tombol tampil tetapi inert.
- Gambar hero/produk tampil sebagai placeholder abu-abu polos lalu termuat setelah jeda pada load pertama — kondisi load lambat di browser observasi, bukan cacat situs; di build semua gambar berupa panel placeholder berlabel.
- Judul tab browser tidak tercatat di laporan.
- Ukuran viewport desktop tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### 306 — Terra & Clay West

- Sumber: https://terraclaywest.example — dicek terminal 27 Nov 2026, homepage 580.711 byte, CSS 4 file (Next.js, semua HTTP 200), total 233.334 karakter.
- Font: var(--font-plain), Arial, sans-serif (13×, utama); "plain". File: Plain_Regular/Medium/Bold .woff2 (Next.js static media).
- Warna token: --background, --foreground, --color-primary, --color-secondary, --color-primary-foreground, --swiper-theme-color, --swiper-preloader-color. Hex tersering (dari gabungan CSS tema + Swiper): periksa ulang di file mentah bila perlu — hex terbanyak adalah utilitas Tailwind/Swiper, bukan palet merek; tidak dikutip rinci di sini.
- Elemen utama / inline style: inline style dengan transition: 0. Ticker bar atas: elemen `.group/slider` dengan inline `style="--slider-duration:0s"` (2×, desktop + mobile) dan `animation-duration:0s` inline; aturan CSS-nya `.animate-notification-slider{animation:marquee var(--slider-duration,20s) linear infinite}` + `@keyframes marquee{0%{transform:translate(0%)}to{transform:translate(-100%)}}`. Artinya durasi ticker DIHITUNG JS saat runtime (0s adalah nilai awal sebelum JS mengisinya); fallback CSS 20s TIDAK berlaku apa adanya — jadi TIDAK ADA durasi ticker yang terukur dari terminal.
- Durasi & easing (terukur):
  | Animasi / elemen | Nilai terminal |
  | Ticker (marquee) | TIDAK TERUKUR — `--slider-duration:0s` inline (JS runtime), fallback CSS 20s tidak dipakai |
  | blink | 1.4s infinite both |
  | bounce | 1s infinite |
  | fadeIn | .3s ease-in-out |
  | fadeInFromBottom | 1s forwards |
  | ping | 1s cubic-bezier(0, 0, .2, 1) infinite |
  | pulse | 2s cubic-bezier(.4, 0, .6, 1) infinite |
  | sizeFlash | 1.5s ease-in-out |
  | spin / swiper-preloader-spin | 1s linear infinite |
  | trophyRock | 6s ease-in-out infinite |
  | accordion-up / accordion-down | .2s ease-out |
  | slideInFromBottom/Right | .15s ease-out; slideOut .15s ease-in forwards |
  | cookiebot-fade-in | .3s ease-out .3s forwards |
  | Duration classes | 100/200/300/500/1000; `duration-200` 11× di HTML |
  | Easing tersering | ease 30×, linear 13×, ease-out 10×, ease-in-out 7×; cubic-bezier(.4, 0, .2, 1) 16×, cubic-bezier(0, 0, .2, 1) 6× |
- Layout & mobile: H1 `text-5xl font-medium tracking-[-0.03em] md:max-w-[600px] md:text-7xl pointer-events-none invisible absolute h-0 w-0 select-none overflow-hidden opacity-0` (tersembunyi). Container max-w-[600px] / max-w-[360px]. Grid: grid-cols-1, lg:grid-cols-2. Breakpoint min-width 640/768/1200/1280/1440/1800px; max-width 767/1279px. Radius tersering .3rem (11×), 4px (3×). Font-size tersering 1.5rem (8×), 1.125rem (7×), 1.25rem (7×).
- Yang BELUM TERAMATI (tidak ada durasi terminal yang jelas milik baris §8A-nya): durasi ticker bar atas (JS runtime), durasi carousel produk, durasi hover Shop/produk, durasi scroll reveal. TIDAK ADA perubahan §8A di situs ini; build ticker 30s tetap placeholder.
