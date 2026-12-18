# Spesifikasi Replika — Velora Co (#84)

- **URL:** https://veloraco.example
- **JENIS SITUS:** Web3/DEX (DEX aggregator)
- **Tanggal observasi:** 26 Nov 2026 (09:44–09:52 +03, Asia/Riyadh; desktop, viewport 1919×998)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 17 (`inspeksi-visual-batch17-2026-11-26.md`), bagian Velora Co. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan.

## 1. IDENTITAS

- **Nama situs:** Velora Co
- **URL:** https://veloraco.example
- **Judul homepage:** "Velora Co | DEX aggregator by Hexa"
- **JENIS SITUS:** Web3/DEX — DEX aggregator by Hexa
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** dinamis sebagian — harga token live (snapshot saat observasi, bukan live di replika). Bahasa: Inggris. Mode gelap: "Dark mode on Velora Co" disebut sebagai judul post blog, tetapi tampilan mode gelap tidak teramati di halaman yang dibuka — tidak tercatat.
- **Harga token LIVE saat observasi 09:44–09:52:** ETH $1,684.84, +1.68%. Replika memakai nilai teramati ini + catatan jujur "live prices change — snapshot at observation time". JANGAN buat harga live sungguhan.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://veloraco.example | logo / "Go to homepage" |
| Swap Tokens (halaman produk) | https://veloraco.example | footer "Swap tokens"; menu Features "Swap tokens" |
| About | https://veloraco.example | footer "Company" |
| Blog (eksternal) | https://veloraco.example | footer/header "Blog" |
| 404 (Page not found) | dipakai untuk /pricing, /about, /contact, /careers | URL langsung (tidak ada tautan ke halaman-halaman ini) |

- **TIDAK ADA halaman pricing:** /pricing, /about, /contact, /careers = 404. JANGAN buat pricing.html / contact.html / careers.html — halaman 404 dipakai untuk URL itu.
- **Halaman yang tidak dibuka / tidak terverifikasi:** Limit orders (/limit-orders), Cross chain (/cross-chain-swaps), Velora Co Auto (/velora-auto), Liquidity (/liquidity), Developer APIs (https://veloraco.example), Terms, Privacy, Help center, FAQs, Getting started, Brand assets, Hexa careers (https://veloraco.example), semua post blog individual, semua 39 short video blog. Halaman-halaman itu hanya dicatat namanya/URL-nya dari menu/footer; isinya tidak tercatat.
- **Halaman utama yang direplika:** index (homepage), swap-tokens, about, blog, not-found.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama semua halaman |
| Hitam / teks utama | #111111 | teks utama, judul, tombol pil "Connect Wallet" |
| Hitam pekat | #000000 | tombol pil hitam, teks tombol |
| Abu-abu muda (panel) | #F5F5F7 | panel token ETH, panel widget swap, kartu |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Hijau (naik / chat) | #16A34A | "+1.68%", "+0.53%", tombol chat Relay hijau |
| Hijau muda (latar chat) | #DCFCE7 | aksen tombol chat (perkiraan) |
| Biru tautan | #2563EB | tautan (perkiraan visual, tidak tercatat persis) |

- Tema keseluruhan: putih/terang, teks hitam, aksen hitam (tombol pil) dan hijau untuk angka naik dan tombol chat.
- Warna chart ETH: garis chart tidak tercatat warnanya secara persis — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage:** "Swap any token in seconds" — besar, rata kiri (teramati).
- **H1 About:** "Get to know Velora Co". **H1 Swap Tokens:** "Swap Tokens".
- **Alignment:** umumnya rata kiri; statistik dan kartu rata kiri.
- **Line-height / ukuran relatif:** tidak tercatat persis — tidak tercatat.
- **Huruf besar/kecil:** salin verbatim sesuai teks yang dikutip di §7 (mis. "Every DEX, Every Launchpad", "Gasless Swaps").

## 5. LAYOUT UMUM

- Container tengah, lebar maksimum perkiraan ~1200 px (tidak tercatat persis), padding sisi.
- Header satu baris, di atas semua halaman veloraco.example.
- Hero homepage: dua kolom — panel token ETH (kiri) + widget swap (kanan).
- Kartu fitur homepage: 3 kolom sejajar.
- Garis pemisah tipis abu-abu antar section/footer.
- Radius sudut: kecil–sedang pada panel/kartu/tombol pil (tidak tercatat persis).
- Bayangan: minimal / tidak teramati menonjol — tidak tercatat.
- Blog (veloraco.example): layout blog eksternal, header sendiri, carousel hero, grid kartu per section.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://veloraco.example)
1. Header
2. Hero: H1 "Swap any token in seconds" + panel token ETH (kiri) + widget swap (kanan)
3. Tiga kartu: "Every DEX, Every Launchpad" / "Instant Cross Chain Bridging" / "Gasless Swaps"
4. Footer (Learn / Support / Legal / Community + disclaimer)
5. Pop-up "RWA Ecosystem Week" (kanan bawah, semua halaman) + widget chat Relay (tombol hijau kanan bawah)

### Swap Tokens (https://veloraco.example)
1. Header
2. Hero: eyebrow "Search, trade, done", H1 "Swap Tokens", intro (terpotong), link "Start trading"
3. "The best trade prices are on Velora Co." + contoh trade
4. "MEV protection"
5. "Smart Routing"
6. "Deep liquidity. AMM and RFQ combined."
7. "Low cap and airdropped tokens?"
8. "Across 20 chains"
9. "New trade mode: Velora Co Auto"
10. "Need help with something?" + footer standar
11. Pop-up RWA + widget chat Relay

### About (https://veloraco.example)
1. Header (nav berbeda: "Features" dropdown, "Company", "Blog ↗", "Open App")
2. Eyebrow "DEX aggregator by Hexa", H1 "Get to know Velora Co", intro (terpotong), statistik
3. "What is Velora Co?" + preview AVAX
4. "Our story" + timeline accordion
5. "Meet the team behind Velora Co" (8 foto)
6. "Our culture"
7. Form "Sign up to hear more"
8. "Need help with something?" + footer standar
9. Pop-up RWA + widget chat Relay

### Blog (https://veloraco.example)
1. Header blog (logo Velora Co, "Search by name or topic", "Open App")
2. Carousel hero (5 slide)
3. "Recent posts" (12 kartu)
4. "DeFi simplified" (12 kartu)
5. "Networks and Wallets" (12 kartu)
6. "Trading" (5 kartu)
7. "Short videos" (39 item)
8. "Subscribe for an instantly better inbox" (form subscribe)
9. Tab "Categories" ("All, Trading, Exchanges, Networks, DeFi, Wallets, Web3", "See all categories")
10. "Need help with something?" + footer ("App, Help, Terms, Privacy")

### 404 (untuk /pricing, /about, /contact, /careers)
1. Header
2. "404 / Page not found", tombol "Back to home"
3. Heading "Need help with something?" + "Getting Started, FAQs, Wallets, Chatroom, x.com, Blog"
4. Footer standar

## 7. PER SECTION

### 7.1 Homepage — Header
- Logo: "Velora Co" ("Go to homepage").
- Nav: "Trade", "Profile", "Search tokens" (⌘K /), "Connect Wallet" (pil hitam), "•••" ("Additional Options").
- Tidak ada paragraf subtext hero yang terlihat.

### 7.2 Homepage — Hero
- H1: "Swap any token in seconds"
- **Panel ETH (kiri):** "Ethereum / ETH", "Liquidity score: 9", "$1,684.84", "+1.68%", "Market cap $206.22B", "24h Volume $13.35B", "Holders 3.3M", "Age 11y", sumbu chart "$1,600.00–$1,720.00", waktu "12:00 PM … Nov 26 … 8:00 AM", kontrol "Line chart / Candlestick chart", "Price / MCap", "1H 1D 1W 1M 1Y All" (1D terpilih), "Switch to USDC".
- Catatan jujur di bawah panel: "live prices change — snapshot at observation time".
- **Widget swap (kanan):** tab "Swap" (terpilih) / "Limit" / "Advanced"; "From Ethereum / USDC", "50%", "Max", "Sell Amount" 0.0 / "$0.00"; "To Ethereum / ETH", "Buy Amount" 0.0 / "$0.00"; tombol "Connect EVM wallet" — TIDAK berfungsi (jangan replika koneksi wallet sungguhan; klik menampilkan catatan "wallet connection not available in replica").

### 7.3 Homepage — Tiga kartu
- "Every DEX, Every Launchpad" — "No matter where the liquidity is: an AMM, propAMM, RFQ, or a pre-graduation bonding curve, Velora Co has it all."
- "Instant Cross Chain Bridging" — "No funds on Hoodchain or BNC or Solara? No problem. Bridge instantly to every chain."
- "Gasless Swaps" — "Don't think about gas and don't pay for reverts. Just swap."

### 7.4 Homepage — Footer
- "Learn": "Swap tokens", "Limit orders", "Cross chain", "Blog", "Company", "Developer APIs".
- "Support": "Help center", "FAQs", "Getting started", "Brand assets".
- "Legal": "Terms", "Privacy".
- "Community": "X.com", "Chatroom".
- Disclaimer: "Trending tokens are ranked by tokenindex.example … Do your own research before making any purchase decisions." [tidak tercatat seluruhnya] — teks penuh terpotong, tulis sepotong yang teramati + "[tidak tercatat seluruhnya]".

### 7.5 Swap Tokens — Hero dan contoh trade
- Eyebrow: "Search, trade, done"
- H1: "Swap Tokens"
- Intro: "Zero fee trades on 9+ million tokens across 20 chains. Get the best prices by tapping into 130+ liquid …" [terpotong — tidak tercatat]
- Link: "Start trading"
- Section: "The best trade prices are on Velora Co." ("How can traders like you get the best prices?", "Scouts everywhere for best price", "Protects you against sandwich attacks", "Slippage and price impact warnings", "Quote expires in 20s"; contoh "253.63 USDC $253.44", "0.06 ETH $253.44", "Liquidity provider Hexa RFQ", "Rate 1 ETH = 1562.76 USDC ($1562.77)", "Ethereum fees $23").
- "MEV protection" ("RFQ private settlement", "No public mempool - no MEV bots!", "Enhanced protection with Velora Co Auto").
- "Smart Routing" ("Velora Co sources the market for the best prices", "Statistical models by Hexa optimize trade routes", "Split trades across multiple sources").
- "Deep liquidity. AMM and RFQ combined." ("Velora Co combines liquidity from 130+ exchanges, intelligently splitting trades across AMM and RFQ for …" [terpotong — tidak tercatat], link "See all liquidity sources").
- "Low cap and airdropped tokens?" ("Find new coins before anyone else.")
- "Across 20 chains" ("Velora Co is available on all your favorite chains." — ikon: Ethereum, Hoodchain Chain, Base, BNB Chain, Elysium, Solara, Arbitrum One, Polygon, HyperEVM, Arc, Monad, Ink, OP Mainnet, Avalanche, Unichain, Plasma, Linea Mainnet, Abstract, Mantle, Scroll).
- "New trade mode: Velora Co Auto" ("Great prices, with more speed and less worry.", "Faster trade confirmation", "Reduce failed trades by 85%", "Velora Co handles the gas").
- Lalu "Need help with something?" dan footer standar.
- Produk disajikan GRATIS: "Zero fee trades", "Gasless Swaps".

### 7.6 About — Hero dan statistik
- Header nav di halaman ini: "Features" (dropdown), "Company", "Blog ↗", "Open App".
- Eyebrow: "DEX aggregator by Hexa"
- H1: "Get to know Velora Co"
- Intro: "Velora Co is the ultimate DEX with over 9 million tokens across 20 chains, matching you with the deepest …" [terpotong — tidak tercatat]
- Link: "Go to Hexa careers" → https://veloraco.example (halamannya sendiri tidak dibuka).
- Statistik: "+502k Wallets Traded", "+5m Tokens", "130+ liquidity sources", "+$62b Traded Volume".

### 7.7 About — "What is Velora Co?"
- Teks: "Velora Co is a DEX aggregator. We aggregate liquidity from all across web3 to get the optimal price for your trade, no matter what you're looking for."
- Gambar "What is Velora Co Preview" (screenshot AVAX di dalamnya: "Avalanche AVAX $35.10 +0.53% Past 24 hours") — replika sebagai panel placeholder berlabel, bukan foto asli.

### 7.8 About — "Our story" + timeline accordion
- Teks: "Founded in 2020 by DEX infrastructure provider Hexa, Velora Co is the most frictionless experience for searching and trading tokens. Search, trade, done!"
- Timeline accordion:
  - "2017 0 Wallets / Hexa Foundation / Foundation" (diperluas: "Hexa was launched in 2017 with a mission to build a tokenized world where all value can flow freely. …" [terpotong — tidak tercatat])
  - "2020 200k Wallets / Seed round / Velora Co v1" ("Velora Co launched in April 2020 … aggregating liquidity from 15 …" [terpotong — tidak tercatat])
  - "2021 400k Wallets / Series A / Velora Co v2" ("Version 2 brought a multi-chain experience with support for Ethereum, BNC, and Polygon. …" [terpotong — tidak tercatat])
  - "2023 500k Wallets / Series B / Velora Co v3" ("Over 5 million tokens on 9 networks - and growing! …" [terpotong — tidak tercatat])
- Keadaan teramati: 2017 diperluas; 2020/2021/2023 terlipat.

### 7.9 About — "Meet the team behind Velora Co" dan "Our culture"
- "Meet the team behind Velora Co" ("We believe in building a world where tokenized value flows freely. Join the mission!") dengan 8 foto berjudul "A photograph of the Hexa team" — replika sebagai 8 panel placeholder berlabel.
- "Our culture" — "Do the right thing", "Consistently ship", "Create enduring value".

### 7.10 About — Form "Sign up to hear more"
- Field "Email address", tombol "Submit email", teks "By signing up, you consent to receiving newsletters sent from our team. You may unsubscribe at any t…" [terpotong — tidak tercatat]. Form tidak dikirim di replika.

### 7.11 Blog — Carousel hero (5 slide)
- Slide: "Swap on Solara!", "How to research a crypto token before you buy | 5-step checklist", "Trade on Monad", "Plasma: the stablecoin network", "Zora coins" — masing-masing dengan tombol "Go to article" dan "Go to slide 1–5".
- Auto-advance disimpulkan (slide berubah sendiri 09:46→09:49; interval tidak tercatat — replika dengan interval 6 detik sebagai pilihan build yang diungkap, catat jujur).
- Tombol "Previous slide / Next slide" ada, tidak diklik saat observasi.

### 7.12 Blog — Section kartu
- "Recent posts" (12 kartu, termasuk "Gold-backed crypto tokens: how to compare and buy tokenized gold", "Smart price charts by TradingView", "Protect from malicious tokens with onpage security audits", "Unichain on Velora Co", "Decentralized social media", "Dark mode on Velora Co", "Bridge from Ethereum to Base", "See all posts"). Judul 5 kartu lainnya tidak tercatat — jangan karang.
- "DeFi simplified" (12 kartu, termasuk "AI agents and AI crypto tokens", "Liquid staking and restaking", "Governance tokens and onchain voting", "Introduction to crypto ETFs", "Velora Co partners with Nouns Esports"). Judul 7 kartu lainnya tidak tercatat — jangan karang.
- "Networks and Wallets" (12 kartu, termasuk "Rainbow wallet limit orders", "Mode Network: the chain for AI Agents", "Mantle Network Layer-2", "Base: the fastest growing Layer-2 ecosystem"). Judul 8 kartu lainnya tidak tercatat — jangan karang.
- "Trading" (5 kartu, "See all updates"). Judul kartu tidak tercatat — jangan karang.
- "Short videos" (39 item, "open lightbox", mis. "Lensen Interview: Velora Co OG Lounge TokenSummit", "Meet Velora Co: Search and trade millions of tokens.", "See all videos") — TIDAK diklik: replika sebagai kartu berlabel, bukan video. Judul 37 item lainnya tidak tercatat — jangan karang.
- "Subscribe for an instantly better inbox" — form subscribe blog: field "Enter your email" (wajib), tombol "->", teks "By submitting you're confirming that you agree with our Terms and Conditions."; plus pencarian blog "Search by name or topic".
- Tab "Categories": "All, Trading, Exchanges, Networks, DeFi, Wallets, Web3", "See all categories".
- "Need help with something?" — "Getting started, FAQs, Request a feature, Wallets, Telegram, Twitter"; footer "App, Help, Terms, Privacy".
- Tanggal/penulis post TIDAK tercatat — jangan karang.

### 7.13 Halaman 404
- Judul: "Page not found | Velora Co DEX aggregator"
- Teks: "404 / Page not found", tombol "Back to home", heading "Need help with something?" + "Getting Started, FAQs, Wallets, Chatroom, x.com, Blog".
- Tidak ada harga di halaman 404.

### 7.14 Elemen di semua halaman veloraco.example
- Pop-up "RWA Ecosystem Week" (kanan bawah): body "Trade rTokens on Velora Co and earn up to 2.5% in rewards with Bitvault Wallet.", link "Learn more", tutup "Dismiss promotion" (×) — replika bisa ditutup.
- Widget chat Relay (tombol hijau kanan bawah, iframe di situs asli): "Welcome to Velora Co Support!", "Start new chat", "We're offline. We'll be back soon.", "Powered by Relay" — tidak dibuka: replika sebagai tombol statis berlabel.

## 8. KOMPONEN & INTERAKSI

- Widget swap: tab Swap / Limit / Advanced (Swap terpilih); tombol "50%", "Max"; field "Sell Amount" / "Buy Amount"; tombol "Connect EVM wallet" (klik → catatan "wallet connection not available in replica", bukan koneksi sungguhan).
- Panel chart ETH: kontrol "Line chart / Candlestick chart", "Price / MCap", "1H 1D 1W 1M 1Y All" (1D terpilih), "Switch to USDC" — ada, tidak diklik saat observasi.
- Carousel blog: auto-advance (disimpulkan) + tombol Previous/Next + "Go to slide 1–5".
- Carousel section blog: Recent posts (12), DeFi simplified (12), Networks and Wallets (12), Trading (5), Short videos (39) — tombol "Previous slide / Next slide", tidak diklik.
- Timeline About: accordion (2017 diperluas, sisanya terlipat).
- Pop-up RWA: bisa ditutup ("Dismiss promotion").
- Widget chat Relay: tombol statis berlabel di replika (tidak dibuka di observasi).
- Form: form swap homepage, form About "Sign up to hear more", form subscribe blog — semuanya terlihat, tidak ada yang diisi/dikirim saat observasi; di replika tidak dikirim.
- Pencarian: "Search tokens" (⌘K /) di header, "Search by name or topic" di blog — tidak dibuka saat observasi.
- Harga: tulis "$" saja. TIDAK ADA harga plan/langganan di halaman mana pun.
- Loader: TIDAK terlihat — jangan buat preloader.
- Cookie banner: TIDAK ada — jangan buat.
- Video: TIDAK ada elemen `<video>` yang teramati — jangan buat tag video.
- Tidak ada marquee, kata berputar, atau counter animasi yang teramati.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel hero blog auto-advance | Otomatis, tanpa klik | Slide berganti sendiri (slide "5 / 5 Swap on Solara!" pukul 09:46, lalu "1 / 5 How to research a crypto token before you buy…" pukul 09:49/09:52); replika memakai interval 6 detik sebagai pilihan build yang diungkap | tidak tercatat | V |
| 2 | Timeline About accordion — 2017 diperluas, 2020/2021/2023 terlipat | Keadaan teramati saat halaman dibuka | Item 2017 tampil diperluas, item 2020/2021/2023 tampil terlipat | tidak tercatat | V |
| 3 | Carousel hero blog — tombol Previous / Next slide | Klik tombol Previous / Next | Mengganti slide hero blog | tidak tercatat | B |
| 4 | Carousel section blog — tombol Previous / Next slide (Recent posts, DeFi simplified, Networks and Wallets, Trading, Short videos) | Klik tombol Previous / Next | Menggeser kartu-kartu dalam section | tidak tercatat | B |
| 5 | Chart ETH homepage — update data pasar live | Otomatis (data live) | Harga/chart berubah mengikuti data pasar live | tidak tercatat | B |
| 6 | Kontrol chart ETH — Line chart / Candlestick chart, Price / MCap, 1H 1D 1W 1M 1Y All | Klik kontrol | Mengganti jenis chart / metrik / rentang waktu | tidak tercatat | B |
| 7 | Tab widget swap — Swap / Limit / Advanced | Klik tab | Mengganti mode widget swap | tidak tercatat | B |
| 8 | Pop-up "RWA Ecosystem Week" — Dismiss promotion (×) | Klik "Dismiss promotion" | Menutup pop-up | tidak tercatat | B |
| 9 | Widget chat Relay — membuka chat dukungan | Klik tombol chat hijau | Membuka panel "Welcome to Velora Co Support!" / "Start new chat" | tidak tercatat | B |
| 10 | Short videos blog — "open lightbox" | Klik item video | Membuka lightbox video | tidak tercatat | B |
| 11 | Dialog "Search tokens" (⌘K /) | Klik / tekan ⌘K | Membuka dialog pencarian token | tidak tercatat | B |
| 12 | Tombol "Connect Wallet" / "Connect EVM wallet" | Klik tombol | Memulai koneksi wallet | tidak tercatat | B |
| 13 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 14 | Marquee / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, kata berputar, atau counter animasi yang teramati | tidak tercatat | X |
| 15 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi yang teramati | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 13 gerakan/elemen.

## 9. ALUR

- **Swap (homepage):** pilih token From (Ethereum / USDC) → isi "Sell Amount" → pilih token To (Ethereum / ETH) → lihat "Buy Amount" → klik "Connect EVM wallet". Koneksi wallet TIDAK diselesaikan saat observasi dan TIDAK direplika sebagai koneksi sungguhan.
- **Jelajah situs:** header/footer → Homepage / Swap Tokens / About / Blog (eksternal) / 404 untuk URL yang tidak ada.
- **Form email (About/Blog):** isi email → klik Submit / "->" — tidak diisi/dikirim saat observasi; di replika tidak dikirim.
- **Pop-up RWA:** muncul di semua halaman → klik "Dismiss promotion" (×) untuk menutup (tidak diklik saat observasi).
- Tidak ada alur keranjang/checkout/pembelian.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing, plan, tier, atau harga langganan.
- Tidak ada halaman /about, /contact, /careers (semuanya 404).
- Tidak ada paragraf subtext hero di homepage.
- Tidak ada loader/preloader.
- Tidak ada banner cookie/consent.
- Tidak ada elemen `<video>`, autoplay, atau tombol play.
- Tidak ada marquee, kata berputar, atau counter animasi.
- Tidak ada link Contact di header/footer mana pun.
- Tidak ada harga plan/langganan; produk disajikan gratis ("Zero fee trades", "Gasless Swaps").
- Tidak ada tanggal/penulis post blog yang ditampilkan di tampilan yang teramati.

## 12. YANG BELUM PASTI

- Teks penuh disclaimer footer homepage ("Trending tokens are ranked by tokenindex.example …" — terpotong).
- Intro About ("…matching you with the deepest …" — terpotong), intro Swap Tokens ("…tapping into 130+ liquid …" — terpotong), teks "Deep liquidity…" ("…for …" — terpotong), isi timeline 2017/2020/2021/2023 setelah "…" (terpotong), teks persetujuan signup About ("…You may unsubscribe at any t…" — terpotong).
- Durasi/interval carousel blog (auto-advance disimpulkan; interval tidak tercatat — replika 6 detik adalah pilihan build).
- Perilaku/durasi update live chart ETH; warna garis chart; nama font persis; hex persis; lebar container persis; ukuran font/line-height persis.
- Layout mobile/tablet.
- Apa pun di balik sign-in/koneksi wallet ("Connect Wallet", "Profile", "Trade", "Connect EVM wallet").
- Halaman/link yang tidak dibuka (Limit orders, Cross chain, Velora Co Auto, Liquidity, Developer APIs, Terms, Privacy, Help center, FAQs, Getting started, Brand assets, Hexa careers, semua post blog individual, semua 39 short video).
- Kontrol yang tidak diklik (dialog pencarian, kontrol chart, "Learn more", chat dukungan, "Start trading").
- Tanggal/penulis post blog; harga token setelah 09:50 (harga live berubah).
- Isi di balik "Learn more" pop-up RWA dan di balik chat Relay (tidak dibuka).
