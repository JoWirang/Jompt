# Prompt Replika 1:1 — Freja Lind Press — https://frejalindpress.example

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

# Spesifikasi Replika 1:1 — Freja Lind Press — https://frejalindpress.example

Gabungan No. 285 (DPS batch 17, Landbook). Diobservasi live 27 Nov 2026 (12:42–15:41 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Pricing & Fees). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup. Cookie banner ADA di kiri bawah pada kedua load dan dibiarkan tanpa disentuh.

## 1. Identitas

- Nama situs: Freja Lind Press
- URL: https://frejalindpress.example
- Jenis: situs pialang diskon online Kanada (perdagangan saham/ETF, opsi, managed portfolio), satu homepage + halaman kedua Pricing & Fees.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; "Log in" hanya tautan dan tidak dipakai.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang hijau sage pucat / hijau-abu-abu, teks hitam.
- Tombol aksen hijau terang ("Open an account", "Try Plus for free").
- Jenis huruf sans polos; huruf headline besar gaya serif.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Banner kontes atas: "Deposit to win a Porsche 911 GT3, Hermès Birkin, Rolex, and more. $1 = 1 entry." / "Learn more about Season 01."
- Navigasi: logo "Freja Lind Press" / "Trade" "Invest" "Tools & Features" / "EN" / "Log in" / "Open an account".
- Hover "Trade" dan "Invest" 2× masing-masing: tidak ada perubahan yang terlihat.

## 4. Hero

- "Tilt finance in your favour".
- "Trade and invest with zero commissions on stocks and ETFs, and enjoy cashback, RRSP match, and more with Freja Lind Press Plus."
- "Open an account" / "Explore plans".
- Hero adalah video layar penuh yang diputar terus-menerus (load pertama: seorang wanita di koridor dengan seekor anjing; load kedua: orang-orang di lift — frame berubah antar tangkapan).
- Marquee highlight yang menggulir di bawah hero: "Balance Sheet" "Stocks & ETFs" "Cash Accounts" "Margin" "Options" "Bonds & GICs" "Managed Portfolios" "Pre-IPO" (item bergeser posisi antar tangkapan, yaitu menggulir).

## 5. Isi homepage

### 5.1 "Join 3 million+ Canadians investing with Freja Lind Press"

- "Join 3 million+ Canadians investing with Freja Lind Press" / "Our story starts in a kitchen in 1999. Since then, we've grown to become Canada's largest independently-owned discount brokerage." / "Find out why".
- "Freja Lind Press ranked #1 online brokerage by MoneySense readers' choice in 2025" / "Freja Lind Press voted Best in Class by StockBrokers.com" / "Freja Lind Press ranked #1 in mobile by Investor's Business Daily".

### 5.2 Carousel bertab ("Trade with conviction" / "Invest with intention" / "Take control of your money")

- Tab 1 "Trade with conviction": "Free stock and ETF trades. Top-tier platforms. Powerful tools. Zero commissions on US equities options. Built for the way you trade." / "Start trading" / "Trade stocks & ETFs" / "Trade options" / "Trade futures" / "Explore margin".
- Tab 2 "Invest with intention": "Choose what you do best, and make a plan for the rest. Invest with confidence and zero commissions on US-listed stocks and ETFs, and our low-fee managed portfolios." / "See our investing tools" / "Invest in stocks & ETFs" / "Invest in managed portfolios" / "Plan retirement" / "Invest for education".
- Tab 3 "Take control of your money": "Set your money in motion. Cashback on the everyday, high interest on your savings, plus an RRSP match — your money works as hard as you do." / "Learn more" / "Save" / "Spend" / "Grow".
- Carousel ini maju otomatis sendiri: tab 1 "Trade with conviction" terpilih, lalu kemudian tab 4 "Fast-track your goals" terpilih tanpa klik di antaranya.
- Klik tab "Invest with intention" mengganti panel dan memunculkan "See our investing tools".

### 5.3 "Get more, from a name you can trust" — tab perbandingan

- "Get more, from a name you can trust" / "Find your rhythm" / "Grow beyond cash" / "Lower your rate as you trade" / "Profit in any market" / "Exceptional by design".
- Tab perbandingan "Features" "Pricing" "Bonuses" — klik tab "Pricing" menampilkan tabel Pricing.
- Tabel Pricing (tiga kolom, urutan nilai persis seperti di laporan):
  - "Stocks & ETFs" — "Commissions" — "$0" "$0" "$0"
  - "Options" — "$0" "$0" "$0"
  - "Stock research" — "Comprehensive" "Comprehensive" "Comprehensive"
  - "Fractional shares" — "No" "Yes" "No"
  - "Live streaming data" — "$9.95/mo" "$0 with Plus" "$9.95/mo"
  - "Cashback on options" — "No" "Yes" "No"
  - "RRSP deposit match" — "No" "Up to 1%" "No"
  - "Plus" — "No" "$19.99/mo" "No"
- "Explore plans".

### 5.4 "Where ambition is unlocked" — carousel video

- "Where ambition is unlocked" — carousel video dengan tombol "Go to slide 1" sampai "Go to slide 6".
- Pergantian slide TIDAK diuji (tombol terlihat, perubahan slide tidak dites) — carousel ditampilkan dengan tombol inert dan placeholder berlabel.

### 5.5 Penutup homepage

- "Find your fit" / "Tilt finance in your favour" / "Open an account".

## 6. Footer

- "Accounts": "TFSA" "RRSP" "FHSA" "RESP" "Margin" "Cash Account".
- "Assets": "Stocks & ETFs" "Options" "Pre-IPO" "Private Credit" "Managed Portfolios".
- "Products": "Freja Lind Press Pro" "Agentic Finance" "Custom Indexing" "Freja Lind Press Plus" "Equity Engine".
- "Resources": "Learning" "Support" "Newsroom" "Privacy & Security" "Legal Notices & Disclosures" "CIRO Advisor Report".
- "Accessibility Tool" "Accessibility Statement".
- "About Us": "Why Freja Lind Press" "Promotions" "Pricing & Fees" "Careers".
- "Logos": "CIPF" "CIRO".
- "Expand disclaimers" / "The Contest is open to legal residents of Canada (excluding Quebec) who have reached the age of majo" [terpotong, tidak dilengkapi].
- "© 2026, Freja Lind Press, Inc.".

## 7. Halaman kedua — Pricing & Fees (https://frejalindpress.example)

- "How Freja Lind Press adds up to outdo average" / "Lower fees. Better benefits. Here, the math is in your favour."
- "Default" / "Freja Lind Press" / "Everything you need to trade and invest." / "$0" "/month" / "Open an account".
- "Trading" / "$0 commissions" "on stocks and ETFs" / "$0 options" "for most contracts" / "$9.95 per journaling request" / "Free access to Freja Lind Press Pro".
- "Data" / "Free snap quotes" / "Free Level 1 streaming data".
- "Accounts" / "No annual account fees" / "No inactivity fees" / "Dual-currency enabled for free".
- "Popular" / "Freja Lind Press Plus" / "The fast track for all your money and life goals." / "$19.99" "/month" / "Try Plus for free" / "Everything in Freja Lind Press, plus".
- "Cashback on most options" "5¢/US equities contract" / "1% RRSP deposit match" "up to CRA annual limit" / "Unlimited free journaling" "to avoid FX fees" / "Expanded market data" "includes OPRA" / "Pre-IPO first access" "dibs on private shares" / "Premium services" "from select partners".
- "Keep what's yours" / "Our low fees keep your upside high."
- "Stocks and ETFs" "$0 to buy and sell Canadian and US listed stocks and ETFs."
- "Options" "$0 commissions on US equity options contracts and assignment fees. Cashback for Freja Lind Press Plus subsc" [terpotong, tidak dilengkapi].
- "Journaling" "Flat rate of $9.95 per online journaling request. Or free and unlimited with Freja Lind Press Plus."
- "Bonds" "$24.95 per trade." / "GICs" "No cost to buy or sell." / "Mutual funds" "$9.95 per trade."
- "Save on currency conversion" "Hold USD directly in your registered accounts. Once it's there, trade US stocks and ETFs with no for" [terpotong, tidak dilengkapi].
- "Triple your buying power" "Leverage your assets to unlock up to 3x more buying power. Margin rates as low as Prime -2.5%."
- "Explore the market with more precision" / "Real-time quotes are always free. Upgrade to unlock real-time streaming and depth."
- "Live market data" "Real-time bid, ask, and last price for all stocks and ETFs, plus free snap quotes for options" "Free".
- "Expanded" "Everything in free, plus direct streaming from every major US exchange and live US options data." "CAD $9.95/mo ($0 with Freja Lind Press Plus)".
- "Advanced" "The order book itself. Level 2 depth on US and Canadian markets, plus S&P indices." "USD $44.95/mo".
- "Learn more about our pricing" / "Review our full schedule of Administrative Fees for account services and transfers, or check current Margin Interest rates for leveraged trading. For trade execution details, explore our standard Transaction Fees or learn more about Forex & CFD pricing."

## 8. Animasi

- Video hero layar penuh diputar terus-menerus (frame berubah antar tangkapan pada kedua load).
- Marquee highlight di bawah hero menggulir (item bergeser posisi antar tangkapan).
- Carousel "Trade with conviction" maju otomatis sendiri (tab 1 ke tab 4 tanpa klik).
- Klik tab carousel ("Invest with intention") mengganti panel — pergantian tampilan biasa, tanpa gerakan slide/fade yang dideskripsikan.
- Klik tab perbandingan ("Pricing") mengganti tabel — pergantian tampilan biasa, tanpa gerakan slide/fade yang dideskripsikan.
- Hover "Trade" dan "Invest" 2× masing-masing: tidak ada perubahan yang terlihat.
- Carousel video "Where ambition is unlocked" (slide 1–6): tombol terlihat, pergantian slide tidak diuji.
- Banner cookie muncul saat load — kemunculan banner, bukan animasi.
- Tidak ada loading screen atau counter yang terlihat.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero full-screen video, playing continuously | Autoplay on load, hero | Terverifikasi | tidak tercatat |
| 2 | Scrolling highlights marquee ("Balance Sheet", "Stocks & ETFs", …) | Automatic, bottom of hero | Terverifikasi | tidak tercatat |
| 3 | "Trade with conviction" carousel auto-advance (tab 1 to tab 4) | Automatic, mid-page carousel | Terverifikasi | tidak tercatat |
| 4 | Carousel tab switch on click ("Invest with intention") | Click tab, mid-page carousel | BELUM TERAMATI (pergantian panel biasa; tanpa gerakan slide/fade yang dideskripsikan) | tidak tercatat |
| 5 | Comparison tabs switch ("Features" / "Pricing" / "Bonuses") | Click "Pricing", "Exceptional by design" | BELUM TERAMATI (pergantian tabel biasa; tanpa gerakan slide/fade yang dideskripsikan) | tidak tercatat |
| 6 | Hover on "Trade" and "Invest" | Hover, twice each, header | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |
| 7 | "Where ambition is unlocked" video carousel, slides 1–6 | Click slide buttons | BELUM TERAMATI (tombol terlihat; pergantian slide tidak diuji) | tidak tercatat |
| 8 | Cookie banner appears | On load, bottom left | BELUM TERAMATI (kemunculan banner; banner tidak pernah direplika di build) | tidak tercatat |
| 9 | Loading screen, counter | Homepage | BELUM TERAMATI (tidak ada yang terlihat) | tidak tercatat |

Terdokumentasi: 3 animasi. Belum teramati: 6 animasi.

## 9. Alur

Homepage: banner kontes — header — hero video layar penuh dengan marquee highlight — "Join 3 million+ Canadians…" — carousel bertab "Trade with conviction" / "Invest with intention" / "Take control of your money" — "Get more, from a name you can trust" — tab perbandingan "Exceptional by design" — carousel video "Where ambition is unlocked" — "Find your fit" — footer. Halaman kedua Pricing & Fees: paket Default ($0/bulan) dan Freja Lind Press Plus ($19.99/bulan) + rincian biaya perdagangan dan data pasar.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Video hero dan carousel video diganti placeholder berlabel (bukan video asli; tidak ada pemutaran video di build).
- Carousel video "Where ambition is unlocked" ditampilkan dengan tombol slide 1–6 yang inert; pergantian slide tidak direplika karena tidak diuji.
- Kecepatan marquee dan interval auto-advance carousel di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Kalimat yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.
- Tidak ada loading screen atau counter yang direplika (tidak ada yang teramati).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie ADA di kiri bawah pada kedua load dan dibiarkan tanpa disentuh. Teks banner verbatim: "This website uses cookies. Some are necessary for the site to function, while others are used for analytics and to improve your experience. We use them to enhance your experience and to better understand how you interact with our website. You can accept or reject non-essential cookies at any time. Read our Cookie Policy." / "Accept all cookies" / "Reject non-essential" / "Customise cookies". Banner ini TIDAK direplika di build.
- "Log in" hanya tautan; tidak ada login gate atau age gate.
- Semua teks yang ditandai [terpotong, tidak dilengkapi] berasal dari ekstraksi teks browser yang terpotong, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://frejalindpress.example — dicek terminal 27 November 2026, homepage 477.768 byte, CSS 5 file, total 482.667 karakter.

- CSS: 5 file Next.js (/contentful/_next/static/chunks/*.css), semua HTTP 200 — terbesar 187.445 + 135.010 byte, total 482.667 karakter.
- Font: QuestradeFlare (display), QuestradeSans (body), Roboto Mono — file QuestradeFlare_Regular, QuestradeSans_Book/Regular/Medium/Light (+Italic), roboto_mono_latin_wght_normal .woff2.
- Warna token: 537 token --color-* / --tw-* (skala red #fff1f3/#fee9ec, dsb.); --default-transition-duration .15s (3×).
- Elemen utama / inline style: H1 &lt;h1 class="... text-snt-h1 max-w-[16em] ... font-snt-display" style="opacity:1;transform:none"&gt;. Inline style transition-duration 0.4s, 0.2s (5×, elemen yang sama — kemungkinan panel/tab). Marquee highlights di bawah hero memakai `data-marqy` dengan `[data-marqy-content] style="animation-duration:0s"` — durasi 0s di HTML mentah (diisi/dihitung JS saat runtime, bukan nilai CSS).
- Durasi & easing: `--animate-marquee-x: scrollingX 75s linear infinite` (dan -reverse) — TETAPI class `animate-marquee-x` TIDAK dipakai satu kali pun di homepage HTML, jadi 75s tidak dapat dipetakan ke marquee highlights (§8A baris 2). Variabel animasi lain: --animate-show .15s cubic-bezier(.16,1,.3,1), --animate-mega-menu-in .2s ease-out, --animate-mega-menu-out .15s ease-in, --animate-collapsible-slide-down/up .3s cubic-bezier(.87,0,.13,1), --animate-slide-in-right .25s ease-in-out, --animate-modal-show .15s, --animate-scale-in/out .2s. Duration classes: 150/200/220/300/500 (masing-masing 3×). Keyframes: pulse, hide, show, collapsibleSlideDown/Up, modalShow, scaleIn/Out, scrollingX, slideInRight/OutRight, megaMenuIn/Out, marqyL/R/U/D. Easing tersering: cubic-bezier(.16,1,.3,1) (10×), cubic-bezier(.61,1,.88,1) (7×), cubic-bezier(.4,0,.2,1) (6×).
- Layout & mobile: breakpoint @media 765/800/840/1024/1200/1399/1400px; class md: 554×, lg: 57× di HTML. Max-width tersering 112rem, 16em (H1), 32em. Grid: grid-cols-1 (7×), grid-cols-2, md:grid-cols-3/2, lg:grid-cols-4, grid-cols-5. Border-radius: rounded-none (31×), rounded-full, rounded-[2px].
- Yang BELUM TERAMATI: durasi marquee highlights (baris 2 — animation-duration:0s di HTML mentah; --animate-marquee-x 75s tidak dipakai di homepage), auto-advance carousel "Trade with conviction" (baris 3 — tidak ada atribut interval di HTML), perpindahan tab/komparasi (baris 4–5 — variabel .15s/.3s generik, tidak terikat jelas ke panel tersebut), dan video carousel (baris 7, BELUM). Video hero (baris 1) adalah video, bukan CSS.
- Durasi §8A yang berubah: tidak ada.
