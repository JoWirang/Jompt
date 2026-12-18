# Prompt Replika 1:1 — Quarry Ledger (quarryledger.example)

Replika situs Quarry Ledger (gabungan No. 377) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Quarry Ledger (quarryledger.example)

- Nomor gabungan: 377 (DPS-500 #177)
- Sumber: Godly
- Jenis: Perusahaan crypto market-making / likuiditas aset digital (institusional).
- URL: https://quarryledger.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Insights — https://quarryledger.example).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Quarry Ledger
- Deskripsi: situs perusahaan market-making crypto institusional — hero gelap teal, headline scroll-zoom raksasa, kartu solusi, grid partner, statistik jaringan, insights, careers, CTA, footer.
- Bahasa tampilan: Inggris.
- Tagline: "Making Digital Markets Liquid".

## 2. Peta Situs

- Homepage: https://quarryledger.example
- Halaman kedua yang dibuka: Insights — https://quarryledger.example (lihat §10).
- Navigasi header: "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS" (dropdown), "INSIGHTS", "CAREERS", "OUR TEAM"; tombol "PARTNER WITH US".

## 3. Header & Navigasi

- Top navigation bar (teal gelap): logo "Quarry Ledger" kiri; "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS" (dropdown), "INSIGHTS", "CAREERS", "OUR TEAM"; tombol "PARTNER WITH US" kanan.
- Hover "LIQUIDITY SOLUTIONS": dropdown muncul dengan "OTC", "STRATEGIC MARKET MAKING", "VENTURES", "DEFI", "ENGINEERING" — muncul instan, tanpa gerakan terlihat.
- Tombol "PARTNER WITH US": pill pucat yang memudar dari mint green ke pale pink/lilac; hover 2×: tidak ada perubahan terlihat.
- "PARTNER WITH US" adalah satu-satunya tombol header dengan gradasi; tombol lain ("UNLOCK LIQUIDITY") adalah pill outline putih.

## 4. Hero

- Heading besar: "Making Digital Markets Liquid".
- Subheading, verbatim: "Quarry Ledger is a leading algorithmic trading and market making firm that delivers liquidity for digital asset markets. Operating 24/7, we are a trusted partner to token projects, exchanges and institutions, combining cutting-edge technology with world-class execution to make digital markets liquid."
- Tombol: "UNLOCK LIQUIDITY" (pill outline putih).
- Area hero video/grafik: video TIDAK memutar ("Unable to play media" di page data); hero menampilkan gradien teal gelap statis, bukan video yang berjalan.

## 5. Bagian Homepage

- "Trusted by the best in the business" — baris logo partner/exchange: "PYTH", "TOKEN2049", "AETHIR", "GTE", "KRAKEN", "BINANCE", "COINBASE", "BYBIT", "BITSTAMP", "CRYPTO.COM".
- Headline sangat besar: "We Drive Liquidity" — membesar mengisi layar saat scroll ke bawah, mengecil saat scroll ke atas (scroll-linked zoom).
- "Our solutions" — "Discover a smarter approach to digital asset liquidity. From spot markets to complex structured products, we design bespoke solutions that empower our partners to unlock value and achieve their objectives." Tiga kartu:
  - "OTC — Deep liquidity across a full range of digital assets."
  - "Strategic Market Making — Creating efficient markets for digital assets."
  - "Ventures — Empowering the next generation of projects."
  - Masing-masing kartu bertombol "LEARN MORE".
- "Partnering with the best in the business" — "We're trusted by some of the most established names in digital assets." Grid logo partner dua kolom: "TOKEN2049", "DERIBIT", "BYBIT", "KRAKEN", "STONE X", "OKX", "COINBASE", "WINTERMUTE", "BINANCE", "BITSTAMP", "CRYPTO.COM", "PYTH", "AETHIR", "GTE".
- "The power of our network" — "With offices around the world, our network is the backbone of our business." Statistik:
  - "$2.5bn+ — Combined Quarry Ledger Network Trading Volume"
  - "$1.7tn — All-time Trading Volume"
  - "80+ — Exchanges Covered"
  - "8,000+ — Trading Pairs"
  - Tombol counter: "01 / 03".
- "Our insights" — tiga kartu artikel, dengan tautan "SEE ALL INSIGHTS":
  - "Inside Aurora: Anatomy of an Institutional Crypto Trade" — "In digital asset execution, the quoted spread is only a reference point. Execution quality is won or lost in the gap between quote and fill. Here's where Aurora comes in." — "NOVEMBER 10, 2026"
  - "Quarry Ledger Launches Aurora, Bringing Institutional-Grade Execution to Digital Asset Markets" — "Quarry Ledger launches Aurora, an institutional OTC portal with access to liquidity across major CeFi and DeFi venues." [cut off] — "SEPTEMBER 29, 2026"
  - "The State of Institutional Crypto – Watchlists, Workflows, and Whitespaces" — "73% of institutional investors plan to increase digital asset allocations in 2026. The focus is now shifting to how insti..." [cut off] — "SEPTEMBER 28, 2026"
- "Explore opportunities at Quarry Ledger" — "Join our world class team and build the future of digital asset markets" — tombol "JOIN US TODAY".
- "Making digital markets liquid" — "Connect with our team" — tombol "GET IN TOUCH".

## 6. Statistik Jaringan

- Statistik ditampilkan sebagai angka sangat besar dengan label kecil (lihat §5): "$2.5bn+", "$1.7tn", "80+", "8,000+".
- Angka-angka ini statis di layar — tidak ada animasi counter angka yang teramati; tombol "01 / 03" adalah tombol counter yang tidak menunjukkan animasi angka.
- Jangan bangun angka counter beranimasi.

## 7. Footer

- Wordmark "Quarry Ledger", navigasi "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS", "CAREERS", "BRAND ASSETS", "PRIVACY POLICY", tautan sosial LinkedIn dan X (ikon saja, tanpa label teks), dan "©2026 Quarry Ledger" / "BUILT BY OTHERLIFE".
- Teks footer juga tercatat sebagai "©2026AUROS" (tanpa spasi) di ekstraksi halaman — kedua bentuk dicatat apa adanya.

## 8. Animasi & Interaksi

- Scroll: headline raksasa "We Drive Liquidity" membesar mengisi layar saat scroll ke bawah, mengecil saat scroll ke atas — scroll-linked zoom; durasi tidak tercatat (terikat posisi scroll, bukan transisi berwaktu).
- Scroll: heading section, kartu, dan statistik ("Our solutions", "Partnering with the best…", "The power of our network", kartu artikel, careers section) fade/slide masuk viewport saat masuk layar; durasi tidak tercatat.
- Hover "LIQUIDITY SOLUTIONS": dropdown muncul instan, tanpa gerakan — perubahan state instan, bukan animasi.
- Hover "PARTNER WITH US": tidak ada perubahan terlihat setelah 2× hover — perubahan state instan paling banter, tanpa gerakan.
- Hero video: tidak memutar ("Unable to play media") — elemen media gagal, bukan animasi; hero tetap gradien statis.
- Baris logo partner ("Trusted by the best in the business"): tidak ada gerakan terverifikasi antar screenshot yang diambil selang beberapa detik; mungkin baris statis — tidak ada loop yang diklaim.
- Tidak ada durasi animasi berwaktu yang bisa diukur di homepage mana pun.
- Reload mempertahankan posisi scroll — kembali ke tengah halaman di headline "We Drive Liquidity" yang membesar, bukan ke atas (perilaku browser, hanya §12).

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Scroll: headline raksasa "We Drive Liquidity" membesar mengisi layar saat scroll ke bawah, mengecil saat scroll ke atas (scroll-linked zoom) | Scroll, homepage | TERVERIFIKASI (scroll-linked; JS/scroll-driven, tanpa durasi) | tidak tercatat |
| 2 | Scroll: heading section, kartu, statistik ("Our solutions", "Partnering with the best…", "The power of our network", kartu artikel, careers) fade/slide masuk viewport | Scroll, homepage | TERVERIFIKASI (scroll-linked; tanpa durasi) | tidak tercatat |
| 3 | Hover LIQUIDITY SOLUTIONS: dropdown muncul instan, tanpa gerakan | Hover, header | BELUM TERAMATI (perubahan state instan, bukan gerakan) | tidak tercatat |
| 4 | Hover PARTNER WITH US: tidak ada perubahan terlihat | Hover 2×, header | BELUM TERAMATI (perubahan state instan paling banter, tanpa gerakan) | tidak tercatat |
| 5 | Hero video: tidak memutar ("Unable to play media") — elemen media gagal, bukan animasi | Load/otomatis, hero | BELUM TERAMATI (media gagal, bukan animasi) | tidak tercatat |
| 6 | Baris logo partner ("Trusted by the best…"): tidak ada gerakan terverifikasi | Otomatis, homepage | BELUM TERAMATI (kemungkinan statis; tidak ada loop yang diklaim) | tidak tercatat |
| 7 | Counter statistik jaringan (tombol "01 / 03"): tidak ada animasi angka teramati | Homepage, section network | BELUM TERAMATI (angka statis) | tidak tercatat |

Terverifikasi: 2. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar teal sangat gelap hingga hampir hitam, dengan soft glowing teal radial wash di hero.
- Heading besar, tebal, putih, sans-serif geometris yang bersih; body text lebih kecil, putih keabu-abuan pucat.
- Tombol "PARTNER WITH US": pill pucat memudar dari mint green ke pale pink/lilac. Tombol "UNLOCK LIQUIDITY": pill outline putih.
- Label section: huruf kapital kecil dengan spasi lebar. Kartu: teal gelap di atas latar gelap. Statistik: angka putih sangat besar dengan label pucat kecil.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Insights

- URL: https://quarryledger.example
- Heading: "INSIGHTS", "Insights and Perspectives", "Explore thought pieces, market perspectives, and the latest from Quarry Ledger"
- Daftar artikel (judul, excerpt, tanggal — excerpt yang terpotong ditandai [cut off], tidak dilengkapi):
  - "Inside Aurora: Anatomy of an Institutional Crypto Trade" — "In digital asset execution, the quoted spread is only a reference point. Execution quality is won or lost in the gap between quote and fill. Here's where Aurora comes in." — "NOVEMBER 10, 2026"
  - "Quarry Ledger Launches Aurora, Bringing Institutional-Grade Execution to Digital Asset Markets" — "Quarry Ledger launches Aurora, an institutional OTC portal with access to liquidity across major CeFi and DeFi venues." [cut off] — "SEPTEMBER 29, 2026"
  - "The State of Institutional Crypto – Watchlists, Workflows, and Whitespaces" — "73% of institutional investors plan to increase digital asset allocations in 2026. The focus is now shifting to how insti..." [cut off] — "SEPTEMBER 28, 2026"
  - "Crypto Rules Are Here, But Regulatory Clarity Alone Isn't Enough" — "Digital asset regulation is entering a more consequential phase. As stablecoin rules, MiCA, and Asia..." [cut off] — "AUGUST 4, 2026"
  - "Stablecoins Won the Mainstream Adoption Argument. Now Liquidity Has to Catch Up" — "As stablecoins become the settlement layer between traditional finance and digital assets, liquidity..." [cut off] — "JULY 20, 2026"
  - "Security Beyond Smart Contracts: What Protocols Need to Know to Attract Long-Term Liquidity" — "As DeFi's attack surface expands beyond smart contracts, liquidity providers are increasingly evalua..." [cut off] — "JULY 6, 2026"
  - "When Access Becomes Ubiquitous, Execution is Everything" — "Access to crypto markets alone is no longer a meaningful edge. It's the table stakes to earn a seat..." [cut off] — "MAY 14, 2026"
  - "The Block × Quarry Ledger Liquidity Mastery Series" — "In digital assets, liquidity defines market integrity - yet selecting the right market maker remains..." [cut off] — "APRIL 20, 2026"
  - "Strategic Selection: A Practical Guide to Choosing the Right Market Maker" — "Quarry Ledger' third Block Research guide helps projects pick liquidity partners - core depth plus OTC desks..." [cut off] — "MARCH 30, 2026"
  - "Markets in a Breakout Year: Quarry Ledger' 2025 Milestones & the Roadmap to Resilience" — "Advanced trading expertise and technology power Quarry Ledger strategies, driving precision, resilience, and..." [cut off] — "JANUARY 14, 2026"
  - "Numbers and Narratives: An Evaluation Framework For Crypto Liquidity" — "Crypto shifted to balance-sheet asset in 2025 - despite exploits and regs - with DeFi TVL climbing." — "OCTOBER 29, 2025"
  - "Algorithmic OTC Trading: Why Execution Quality Is Everything" — "OTC trading lets institutions move size with minimal market impact - but execution quality is what u..." [cut off] — "AUGUST 25, 2025"
  - "An Quarry Ledger 2025 Mid-Year Stocktake: Markets in Flux, Liquidity with Conviction" — (excerpt tidak tercatat) — "AUGUST 7, 2025"
  - "Hyperliquid Listing 101" — (excerpt tidak tercatat) — "JUNE 30, 2025"
  - "SGX's venture into crypto derivatives could give it an edge over other bourses" — "The exchange plans to launch Bitcoin perpetual futures in the second half of 2025, targeting institu..." [cut off] — "APRIL 22, 2025"
  - "Quarry Ledger Chief Investment Officer and Co-Founder, Ben Roth, to Transition to Non-Executive Role" — (excerpt tidak tercatat) — "APRIL 7, 2025"
  - "Foundations of Digital Assets Market Making: An In-Depth Introduction" — (excerpt tidak tercatat) — "MARCH 26, 2025"
  - "Busting the Myths of Crypto Market Makers: Misunderstood yet Indispensable" — (excerpt tidak tercatat) — "MARCH 17, 2025"
  - "2024 Unwrapped: Quarry Ledger Highlights & Horizons" — (excerpt tidak tercatat) — "JANUARY 23, 2025"
  - "Digital assets expected to charge on in 2025 amid bullish sentiment, say industry players" — (excerpt tidak tercatat) — "DECEMBER 21, 2024"
  - "From Risk to Resilience: Crypto's Path to a Sustainable Future" — "As digital assets continue to gain prominence in the financial landscape, the convergence of traditi..." [cut off] — "OCTOBER 30, 2024"
  - "AI crypto has room to rip after Nvidia's $250bn washout" — (excerpt tidak tercatat) — "SEPTEMBER 6, 2024"
  - "Digital Asset Trader Quarry Ledger to Invest Over $50M in Crypto Startups Through Its Newly Established VC Arm" — "Quarry Ledger Ventures aims to make concentrated bets on crypto startups to help them scale with Quarry Ledger being..." [cut off] — "JULY 8, 2024"
  - "Institutions Remain Steadfast Through Fourth Bitcoin Halving: Insights from Bybit, Quarry Ledger, and Nine Blocks" — (excerpt tidak tercatat) — "JUNE 5, 2024"
  - "Hong Kong's Shaky Crypto ETF Debuts Dent Global Hub Aspirations" — (excerpt tidak tercatat) — "MAY 17, 2024"
  - "Paradigm Shifts: Navigating Crypto Capital Market Cycles" — "TOKEN2049 Dubai 2024 Panel Discussion" — "APRIL 29, 2024"
  - "Bitcoin seen surging to $450,000 — if this halving trend plays out" — (excerpt tidak tercatat) — "APRIL 15, 2024"
  - "Traders Look to Bitcoin ETFs to Patch 'Alameda Gap' in Crypto Market" — (excerpt tidak tercatat) — "FEBRUARY 5, 2024"
  - "Bitcoin volumes reach a 2021 high in sign sophisticated investors are piling in" — "Exploding daily Bitcoin volumes allude "to a growing presence of institutional investors and capital..." [cut off] — "FEBRUARY 1, 2024"
  - "A need for speed? How major traders and venues think about latency in today's crypto market" — (excerpt tidak tercatat) — "DECEMBER 26, 2023"
  - "Bitcoin Price Tops $41,000, Reaching Highest in More Than a Year" — "Gold hovers near record-high levels..." [cut off] — "DECEMBER 4, 2023"
  - "Bitcoin dominance rises to 2.5-year high as price pierces $35K" — "Bitcoin's heady price action on Monday is reflecting broader optimism surrounding a US spot ETF for..." [cut off] — "OCTOBER 24, 2023"
  - "Lifting the Lid on Liquidity" — (excerpt tidak tercatat) — "SEPTEMBER 26, 2023"
  - "Institutional crypto adoption in Asia is growing as the US market remains a question mark" — (excerpt tidak tercatat) — "SEPTEMBER 12, 2023"
  - "Crypto Market-Making Profit Margins Sink 30% in 'Wake-Up Call'" — (excerpt tidak tercatat) — "SEPTEMBER 6, 2023"
- Footer halaman ini: "Making digital markets liquid", "Connect with our team", "GET IN TOUCH", "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS", "CAREERS", "BRAND ASSETS", "PRIVACY POLICY", "BUILT BY OTHERLIFE", "©2026 Quarry Ledger".
- Dua thumbnail gambar artikel dilaporkan gagal load/pending. Animasi di halaman ini: tidak ada yang teramati — halaman dimuat statis; tidak ada elemen bergerak yang terlihat. Durasi: tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Hero video diganti gradien statis (bukan video) karena video tidak memutar ("Unable to play media"); jangan tambah elemen video/audio di build.
- Angka statistik jaringan dibangun statis — jangan bangun angka counter beranimasi.
- Baris logo partner dibangun sebagai baris statis — JANGAN sebagai marquee berjalan (tidak ada gerakan terverifikasi).
- Fade/slide masuk viewport (§8A #2) dibangun scroll-linked via JS (posisi elemen terhadap viewport, tanpa durasi berwaktu) — bukan transisi berdurasi yang dikarang.
- Headline "We Drive Liquidity" dibangun scroll-linked via JS (ukuran mengikuti posisi scroll, tanpa durasi) — membesar saat scroll ke bawah, mengecil saat scroll ke atas.
- Dropdown "LIQUIDITY SOLUTIONS" dibangun muncul instan saat hover (tanpa transisi), sesuai observasi.
- Semua tautan/header di build data-dead kecuali anchor "INSIGHTS" ke section Insights dan "SEE ALL INSIGHTS" ke daftar artikel lengkap.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Banyak excerpt artikel Insights terpotong ([cut off]) — BELUM TERAMATI, jangan dilengkapi; excerpt yang tidak tercatat di laporan ditulis "(excerpt tidak tercatat)".
- Reload mempertahankan posisi scroll (kembali ke tengah halaman di headline "We Drive Liquidity") — perilaku browser, hanya §12.
- Tidak ada pop-up atau cookie banner yang terlihat selama observasi.
- Daftar artikel halaman Insights berisi 35 entri (lihat §10); judul "Crypto Rules Are Here, But Regulatory Clarity Alone Isn't Enough" muncul satu kali ("AUGUST 4, 2026").
- Nilai CSS terminal (32 token durasi; marquee 10s yang class-nya tidak dipakai elemen homepage mana pun) hanya tercatat di section INSPEKSI TERMINAL pada prompt final — kandidat dropdown 200ms (§8A #3) dan tombol gradient 600ms/200ms (§8A #4) TIDAK dimasukkan ke durasi §8A karena observasi mencatat kemunculan instan / tidak ada perubahan terlihat; semua durasi §8A tetap "tidak tercatat".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://quarryledger.example — dicek terminal 27 Nov 2026, homepage 87.682 byte, HTTP 200, tidak diblokir. CSS total 128.473 karakter: `auros-staging.695e7fa2a8a6762fbe0a0b90.70628163e.opt.min.css` (66.632 karakter, CSS utama Webflow), `auros-staging.shared.658e29afa.min.css` (31.070 karakter, CSS shared Webflow), inline `<style>` di homepage (1 blok, 30.780 karakter, custom CSS situs — tombol, accordion, marquee).
- Font: **Matter** 4× (font utama; tidak ada `@font-face` Matter di CSS yang diunduh — font dilayani Webflow di luar file ini); variabel tipografi `--_typography---h1--font` dkk.; fallback `Arial, Helvetica Neue, Helvetica, sans-serif` (Webflow).
- Warna token (80 token unik; paling sering): **#fff** 17×, **#0000** (transparan) 16×, **#01534f** 14× (teal gelap — warna dasar situs), **#012624** 11×, **#bbc7c6** 10×, **#ebcbef** 10×, **#edfffe** 9×, **#fad1ff** 9×, **#cbfffc** 8×, **#06bfb6** 4×, **#003b38** 4×, **#bcebe9** 6×, **#f2dec0** 6×. Cocok dengan observasi: latar teal sangat gelap + aksen mint/pink pucat.
- Durasi & easing (terukur dari CSS — 32 token durasi total):
  | Nilai mentah | = ms | Jumlah | Pemilik |
  |---|---|---|---|
  | `.1s` | 100 ms | 2× | `.w-slider-dot` background/color (default Webflow) |
  | `.2s` / `0.2s` / `200ms` | 200 ms | 20× | Hover fade: nav link, dropdown link, social, partner card, insights card, footer link, tombol (color), form field/option |
  | `.3s` | 300 ms | 1× | `.w-lightbox-control` all (default Webflow) |
  | `0.4s` | 400 ms | 1× | `.form_field` placeholder opacity (Firefox) |
  | `600ms` / `0.6s` | 600 ms | 6× | Tombol gradient `background-position`; accordion `grid-template-rows`/`transform`/`opacity` |
  | `.8s` | 800 ms | 1× | `.w-lightbox-spinner` spin (default Webflow) |
  | `10s` | 10000 ms | 1× | `.scroll` marquee (lihat catatan di bawah) |
  Detail aturan (yang bukan default Webflow): `.button[data-wf--button--variant='green-gradient']` — `background-position 600ms ease, color 200ms ease`; `.button[data-wf--button--variant='pink-gradient']` — `background-position 600ms ease`; `.button.is-submit.is-active` — `background-position 600ms ease, color 200ms ease`; `.swiper.is-partners .partner_card::before` / `.parter_card` — `0.2s ease-in-out`; `.insights_item` — `0.2s ease-in-out`; `.accordion-css__item-bottom` — `grid-template-rows 0.6s cubic-bezier(0.625, 0.05, 0, 1)`; `.accordion-css__item-icon` — `transform 0.6s cubic-bezier(0.625, 0.05, 0, 1)`; `.accordion-open-icon` — `opacity 0.6s cubic-bezier(0.625, 0.05, 0, 1)`; `.scroll` — `scroll 10s linear infinite` (inline `<style>`); `.header_nav-link` — `background-color .2s ease-in-out`; `.header_nav-dropdown-link` — `opacity .2s ease-in-out`.
- Easing: `ease-in-out` 17×, `linear` 29× (mayoritas dari default Webflow), `ease` 7×, `cubic-bezier(0.625, 0.05, 0, 1)` 3× (accordion).
- Keyframes: `@keyframes spin` 1× (Webflow lightbox spinner, `.8s linear infinite`); `@keyframes scroll` 1× (inline custom): `from { transform: translateX(0) }` → `to { transform: translateX(calc(-100% - 1rem)) }`; dipakai `.scroll { animation: scroll 10s linear infinite }`; `.reverse { animation-direction: reverse }`.
- Layout: breakpoint `@media (max-width: 991px)` 18× (breakpoint utama Webflow), `@media screen and (max-width:479px)` 4×, `(max-width:991px)` 3×, `(max-width:767px)` 3×, `(max-width: 768px)` 3×, `(max-width: 1180px)`, `(max-width: 1380px)`, `(max-width: 1280px)`, `(min-width: 992px)`, `(min-width:768px)` masing-masing 1×; radius `16px` 12×, `6px` 8×, `8px` 5×, `0` 4×, `4px` 2×, `100px` 2×, `50%` 2×, `12px` 1×, `3px` 2×, `100%` 1×; ukuran teks paling sering `14px` 9×, `16px` 9×, `24px` 7×, `18px` 6×, `12px` 4×, `20px` 4×, `28px` 3×, `96px` 2×, `40px` 2×; heading memakai `clamp()` via variabel: H1 `2.5rem` (min) – `3.8rem` (max); Display `3rem` (min) – `6rem` (max); H1: `h1 { font-family:var(--_typography---h1--font); font-size:var(--_typography---h1--font-size); ... }` (clamp 2.5–3.8rem); `.heading-style-h1` sama; default Webflow `h1 { margin-top:20px; font-size:38px; line-height:44px }` juga ada; hero H1 memakai class `text-color-white text-center`; container `.container { max-width:1440px; margin-left:auto; margin-right:auto; padding-left:40px; padding-right:40px }`; `.container.is-header { max-width:1392px }`; `.container-2/.container-3/.container-4 { max-width:728px }`; grid: `display:grid` 4×; `grid-template-columns: 1fr` 15×, `1fr 1fr` 5×, `1fr 1fr 1fr` 1×, `repeat(3, 1fr)` 1×; inline style: 0 atribut `style=` di homepage.
- Kaitan dengan §8A (377: 2/7) — **tidak satu pun durasi §8A terisi dari CSS**:
  - §8A #1 (headline "We Drive Liquidity" zoom scroll-linked, TERVERIFIKASI): tidak ada nilai CSS yang cocok. Tidak ada `animation-timeline`, tidak ada `data-w-id` (Webflow IX2) di HTML; zoom digerakkan JS. Durasi tetap **tidak tercatat**.
  - §8A #2 (heading/kartu/statistik fade/slide masuk viewport, TERVERIFIKASI): tidak ada nilai CSS yang cocok. Tidak ada keyframes reveal di CSS. Nilai 200ms yang ada adalah transisi hover (opacity/color), bukan scroll reveal — jangan dikaitkan paksa. Durasi tetap **tidak tercatat**.
  - §8A #3 (dropdown LIQUIDITY SOLUTIONS): kandidat CSS `.header_nav-dropdown-link` opacity `.2s` (200ms) ease-in-out — tapi observasi mencatat dropdown muncul instan tanpa gerakan terlihat; dicatat sebagai kandidat saja, BUKAN durasi terukur §8A.
  - §8A #4 (hover PARTNER WITH US): kandidat CSS tombol gradient `background-position 600ms ease, color 200ms ease` — tapi observasi mencatat tidak ada perubahan terlihat setelah 2× hover; kandidat saja.
  - §8A #6 (baris logo partner): `@keyframes scroll` 10s linear infinite ADA di CSS, tapi **class `.scroll` tidak dipakai elemen mana pun di homepage HTML** (elemen terkait memakai class `text_scroll-wrap` / `text_scroll-text`, tanpa animation di CSS). Jadi 10s ini tidak bisa dikaitkan ke baris logo; konsisten dengan observasi (tidak ada gerakan terverifikasi). Durasi tetap **tidak tercatat**.
  - §8A #5 (hero video) dan #7 (counter "01 / 03"): tidak ada nilai CSS terkait.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Quarry Ledger sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan header teal gelap (logo "Quarry Ledger", "PROPRIETARY TRADING", "LIQUIDITY SOLUTIONS" dengan dropdown instan saat hover berisi "OTC", "STRATEGIC MARKET MAKING", "VENTURES", "DEFI", "ENGINEERING", "INSIGHTS", "CAREERS", "OUR TEAM", tombol "PARTNER WITH US" pill gradasi mint ke pink/lilac), hero "Making Digital Markets Liquid" + subheading + tombol "UNLOCK LIQUIDITY" + area hero sebagai gradien teal gelap statis (bukan video), baris logo "Trusted by the best in the business" sebagai baris STATIS (bukan marquee), headline raksasa "We Drive Liquidity" dengan scroll-linked zoom via JS (membesar saat scroll ke bawah, mengecil saat scroll ke atas, tanpa durasi), section "Our solutions" dengan tiga kartu + "LEARN MORE", grid partner "Partnering with the best in the business", statistik jaringan "The power of our network" dengan angka STATIS + tombol "01 / 03" statis, section "Our insights" dengan tiga kartu artikel + "SEE ALL INSIGHTS", section careers "Explore opportunities at Quarry Ledger" + "JOIN US TODAY", CTA "Making digital markets liquid" + "GET IN TOUCH", footer "Quarry Ledger" + navigasi + "©2026 Quarry Ledger" / "BUILT BY OTHERLIFE", dan section Insights dengan daftar 35 artikel lengkap verbatim (excerpt yang [cut off] jangan dilengkapi). Fade/slide masuk viewport dibangun scroll-linked via JS (posisi elemen terhadap viewport, tanpa durasi berwaktu). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
