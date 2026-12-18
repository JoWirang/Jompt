# Prompt Replika 1:1 — Ledgerly Group — https://ledgerlygroup.example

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

# Spesifikasi Replika 1:1 — Ledgerly Group — https://ledgerlygroup.example

Gabungan No. 490 (DPS #290, batch 58, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:38 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Pricing). Tidak ada form yang diisi, tidak ada login. Cookie bar dibiarkan apa adanya (tidak diklik).

## 1. Identitas

- Nama situs: Ledgerly Group
- URL: https://ledgerlygroup.example
- Jenis: situs SaaS fintech / jaringan keuangan, homepage + halaman kedua Pricing (/pricing/).
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat; "Log in" tidak digunakan.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar biru-putih pucat, teks hitam, aksen biru gelap dan teal; tombol "Get started" hitam; panel gelap biru navy.
- Judul besar, teks isi polos.
- Tidak ada kode hex yang dicatat; nama font tercatat di terminal (lihat bagian 11) — tidak dipakai sebagai nama font di build.

## 3. Header dan navigasi

- Navigasi atas bentuk pil: logo "Ledgerly Group", "Products", "Use cases", "Developers", "Resources", "Pricing", "Log in", dan tombol hitam "Get started".

## 4. Hero

- Headline, verbatim dari laporan browser: "The network for smarter financial products"
- "Ledgerly Group connects financial accounts and powers smarter decisions with trusted data, from anywhere in the world."
- Tombol: "Explore products" dan "Talk to our team".
- "Trusted by 12,000+ banks and credit unions and 8,000+ fintechs" dengan logo "Venmo", "Cash App", "SoFi", "American Express", "Rocket", "Chime", "Zelle", "Gusto", "Wells Fargo", "JPMorganChase", "Robinhood", "Fidelity", "Vanguard", "Charles Schwab" dan "Walmart".
- H1 SSR berbeda dari headline browser — lihat bagian 11 dan 12.

## 5. Isi homepage

### 5.1 Produk

- "Powered by the largest financial network. Built for every financial need."
- "See all products"
- "Bank payments designed for fast connection and high conversion" dengan "Pay by bank instantly", "Bank login", "Manual entry", "Search 12,000+ institutions", "Gingham Bank", "Brocade".
- "Credit scoring & underwriting that reflects real-time financial behavior" dengan "LEND score 1863", "RANGE: 1000-2000", "CORE", "HOME", "AUTO", "SHORT TERM", "ARC".

### 5.2 AI dan jaringan

- "The AI infrastructure behind smarter financial products", "Explore intelligent finance", dan panel biru gelap dengan globe jaringan.
- "A network that makes your products better" dengan kartu "Venmo" bertuliskan "for late night 🌮🌮🌮" dan "2m ago".

### 5.3 API

- "One API for every financial use case", "Explore our API" — panel navy gelap bertajuk "ledgerlygroup.example" dan "POST /accounts/balance/get", dengan tab "Auth", "Balance", "Identity", "Transactions", "Investments".

### 5.4 Load kedua

- Load kedua kembali ke tengah bagian produk, bukan ke atas; kartu yang terlihat: "Fraud protection for faster onboarding and fewer fraud losses", "Instant onboarding that verifies accounts and identity", "Personal financial management that turns raw transaction data into personal insights", "WonderWallet uses Ledgerly Group to connect your accounts", "(•••) ••• 5040", "Continue", "LOW RISK", "HIGH RISK", "MEDIUM RISK", dan transaksi "Magic Rides -$182", "Sprout Market -$322", "Argyle Co. +$1,200".

### 5.5 Signup

- "Take Ledgerly Group for a spin" dan "Sign up to start building with Ledgerly Group today — no credit card required." dengan field "Work email", "First name", "Last name", "Password", "Company name", "Country" berisi "United States", dan tombol "Create account"; form tidak pernah diisi — dibangun statis.

## 6. Footer

- Grup tautan footer: Products, About us, Use cases, For consumers, Resources, Developers dan For financial institutions.
- "© 2026 Ledgerly Group Inc.", "United States", "Your Privacy Choices".

## 7. Halaman kedua — Pricing (https://ledgerlygroup.example)

- "PRICING PLANS"
- "Simple, scalable plans for businesses of all sizes"
- Tiga kartu:
  - "Pay as You Go" — "Best for individuals & solo developers", "Month to month with no commitment. No caps on usage. Only pay for what you use.", "Get started for free", "$0/month, pay-as-you-go."
  - "Growth" — "Best for startups & new businesses", "Annual plan with access to discounted rates, support, and dedicated account management for qualified contracts.", "Talk to our team", "Discounted rates with annual commitment"
  - "Custom" — "Best for flexible billing & regulated industries", "Flexible plan with custom solutions and tailored pricing.", "Talk to our team", "Lowest rates available"
- Baris fitur yang terlihat: "Access to core Ledgerly Group products", "Self-service support", "Link customization", "No monthly minimum", "Account management" dan "Support contact or SLAs" di bawah "DOESN'T INCLUDE".

## 8. Animasi

- Scroll: kartu produk dan fitur terungkap saat masuk tampilan.
- Hover 2× (pada "Products" dan "Pricing" di navigasi atas): tidak ada dropdown atau perubahan warna yang teramati di screenshot.
- Load halaman Pricing: tidak ada gerakan timed yang teramati.
- Tidak ada animasi timed lain yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll reveal — product and feature cards revealed as they entered view | Scroll, homepage product/feature cards | Terverifikasi | tidak tercatat |
| 2 | Hover nav (Products, Pricing) | Hover, top navigation | BELUM TERAMATI (tidak ada dropdown atau perubahan warna yang teramati) | tidak tercatat |
| 3 | Pricing load — pricing cards on page load | Page load, Pricing | BELUM TERAMATI (tidak ada gerakan timed yang teramati) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: nav pil ("Ledgerly Group", "Products", "Use cases", "Developers", "Resources", "Pricing", "Log in", "Get started") — hero "The network for smarter financial products" ("Explore products", "Talk to our team") — "Trusted by 12,000+ banks and credit unions and 8,000+ fintechs" — "Powered by the largest financial network. Built for every financial need." — kartu bank payments dan credit scoring — "The AI infrastructure behind smarter financial products" — "A network that makes your products better" — "One API for every financial use case" — "Take Ledgerly Group for a spin" (form statis) — footer. Halaman kedua Pricing: "PRICING PLANS" — "Pay as You Go" $0 — "Growth" — "Custom" — baris fitur.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- HEADLINE BROWSER MENANG: headline laporan browser "The network for smarter financial products" dipakai di build; H1 SSR "Turn data into revolutionary financial products" dicatat di bagian 12 sebagai perbedaan SSR vs render (preseden 435/448) — kontradiksi dua arah, dicatat apa adanya.
- Seksi statistik dan seksi stories "See what's possible" tidak teramati di screenshot — tidak dibangun, hanya dicatat di bagian 12.
- Scroll reveal Terverifikasi tetapi durasinya "tidak tercatat": keluarga keyframes scroll-reveal di terminal (Uh5oKa slide-up/fade-in + GeEAHW animation-timeline:view()) tidak memberi satu durasi per elemen; build memakai durasi stand-in 0.5s ease untuk reveal — nilai stand-in ini diungkap di sini dan di laporan-beda, §8A tetap "tidak tercatat".
- Form signup dibangun statis (tidak pernah diisi).
- Cookie bar hanya dicatat di bagian 12 — TIDAK direplika di build.
- Nama font tercatat di terminal (lihat INSPEKSI TERMINAL di prompt) — tidak dipakai sebagai nama font di build; build memakai keluarga generik saja.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie bar (OneTrust, strip bawah, terlihat di semua screenshot homepage): "Ledgerly Group uses cookies & third-party tools for our website, advertising & marketing, user data collection, session recording & online instructions. Manage your preferences here." dengan "Manage", "Ok" dan tombol tutup "X". Tidak ada yang diklik (Accept/Ok, Reject, Manage, tutup). Bar tidak terlihat di screenshot halaman Pricing. Cookie bar TIDAK PERNAH direplika di build.
- H1 SSR: `<h1>Turn data into revolutionary financial products</h1>` — berbeda dari headline laporan browser "The network for smarter financial products"; kemungkinan varian hero/rotasi atau A/B. Drafting mengacu laporan browser.
- Seksi statistik dan seksi stories "See what's possible" dilewati dalam lompatan scroll dan tidak teramati di screenshot — tidak dikutip di sini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://ledgerlygroup.example (Next.js) — dicek terminal 28 Nov 2026 ~02:50–03:00 Makkah, HTTP 200, homepage 248.212 byte. Next.js (Turbopack) — CSS di `_next/static/chunks/*.css`, JS di `_next/static/chunks/*.js`.
- **H1 SSR berbeda dari laporan browser**: HTML SSR berisi `<h1 style="background-clip:text" class="css-r2b1s2">Turn data into revolutionary financial products</h1>` (1× `<h1>`), sedangkan laporan browser mencatat headline "The network for smarter financial products". Kemungkinan varian hero/rotasi atau A/B — drafting tetap mengacu laporan browser; dicatat di sini sebagai perbedaan SSR vs render.
- Cookie bar: teks "Ledgerly Group uses cookies…" **tidak ada di HTML SSR** (0 kemunculan "uses cookies") — bar dimuat lewat OneTrust JS (`cookielaw.org`, `otSDKStub.js` di homepage); tidak ada durasi animasi cookie bar di CSS yang diperiksa.
- CSS (6 file, total 631.691 byte): `_next/static/chunks/076bw6u_o3w8b.css` — HTTP 200, 805 byte. `_next/static/chunks/1y5q6zve9dx8e.css` — HTTP 200, 65.546 byte. `_next/static/chunks/2mmwhueurhmt8.css` — HTTP 200, 116.440 byte. `_next/static/chunks/3118z-10b4of2.css` — HTTP 200, 116.348 byte. `_next/static/chunks/33riyq91gvgdg.css` — HTTP 200, 40.748 byte. `_next/static/chunks/44l2zkw1uc_i2.css` — HTTP 200, 291.904 byte. Inline `<style>` di homepage: 225 blok (mayoritas Emotion/MUI, kecil-kecil; sebagian besar tanpa animasi).
- JS utama (dari `_buildManifest.js`, route `/` → `static/chunks/3uryslxn7zgy2.js`, HTTP 200, 341 byte — hanya loader `__turbopack_load_page_chunks__` yang memuat): `static/chunks/0i5prrbgy0mzc.js` — HTTP 200, 1.023.721 byte (chunk halaman utama). `static/chunks/2ht9ojy9uekrn.js` — HTTP 200, 131.344 byte. `static/chunks/36175ha-f_-md.js` — HTTP 200, 95.633 byte. `static/chunks/3z82luu96wdh_.js` — HTTP 200, 17.868 byte. Total JS homepage yang dirujuk di HTML: 29 file `<script src>` (termasuk manifest + runtime Turbopack).
- Durasi / easing / keyframes terukur:
  - @keyframes di 6 CSS gabungan (45 nama): `bell`, `bounceOut`, `cta-arrow-in`, `cta-arrow-out`, `descriptionFadeIn`, `drawArrow`, `fade-in`, `fade-out`, `fadeIn`, `fadeInDown`, `fadeInDownPhone`, `fadeInUp`, `fadeInUpPhone`, `fadeOut`, `propertyFadeIn`, `refresh`, `screenOn`, `slideInDown`, `slideInRight`, `slideInUp`, `slideInUpActions`, `slideOutDown`, `slideOutUp`, `zoomIn`, `zoomOut`, `GeEAHW_sub-fill`, `IYSfGq_yt-dock`, `KkUQPa_dropdownFadeIn`, `Uh5oKa_draw-path`, `Uh5oKa_fade-in`, `Uh5oKa_slide-up-8`, `Uh5oKa_slide-up-16`, `Uh5oKa_slide-up-40`, `Uh5oKa_slide-up-bounce`, `Uh5oKa_slide-up-eighth`, `Uh5oKa_slide-up-quarter`, `Uh5oKa_slide-up-half`, `_1b6CDG_rotate`, `_iawvW_slideIn`, `dUxxza_openAnimation`, `i1CgdG_fadeInPop`, `jIRzyq_dropdownSlideIn`, `m0WBFW_slide-up`, `pPObhW_animation-colors`, `jpCLRW_fadeIn`.
  - Keluarga `Uh5oKa_*` (scroll-reveal): `fade-in` (opacity 0→1); `slide-up-8/16/40` (opacity 0 + translateY(8/16/40px) → opacity 1, translateY none); `slide-up-bounce` (dari translateY(40px), 40% translateY(-16px), lalu 0 — ada pantulan); `slide-up-eighth/quarter/half` (translateY 12.5%/25%/50% → 0); `draw-path` (stroke-dashoffset 600px → 1200px).
  - `GeEAHW_sub-fill`: `clip-path:inset(100% 0 0)` → `inset(0)`; dipakai dengan **`animation-timeline:view(); animation-range:entry 20% cover 55%`** — scroll-driven animation (1× di CSS).
  - `pPObhW_animation-colors`: siklus warna latar `0% #0a85ea → 20% #7646ec → 40% #f44e66 → 60% #f2d211 → 80% #23d09c → to #0a85ea`.
  - `bell`: goyang rotate 35° → -30° → 25° → -20° → 15° → -10° → 5° → 0; `refresh`: rotate 0 → 360°; `screenOn`/`zoomIn`/`zoomOut`/`bounceOut`: scale3d .3 → 1.1 → 1 (pop).
  - `fadeInUp/Down (+Phone)`, `slideInUp/Down/Right`, `slideOutUp/Down`: opacity 0 + translateY(±50%/±100%) → opacity 1, translateY(0); `fadeOut`: opacity 1 → 0.
  - `cta-arrow-in/out`: opacity .5 + translate(0,0) scale(.8) ↔ opacity 1 + translate(8px) scale(.8).
  - `dUxxza_openAnimation`: scale(.8) → scale(1), opacity 0 → 1; `m0WBFW_slide-up`: translateY(110vh) → 0; `i1CgdG_fadeInPop`: scale(.2) → 1.05 → .95 → 1.03 → .97 → 1.
  - `_1b6CDG_rotate`: rotate(-5deg) ↔ rotate(10deg); `KkUQPa_dropdownFadeIn` / `jIRzyq_dropdownSlideIn`: opacity 0 + translateY(-4px) → 1/0; `_iawvW_slideIn`: translateY(100%) → 0.
  - Durasi di properti transition/animation (6 CSS gabungan, hitungan kemunculan): 0.1s ×65, 0.5s ×61, 0.25s ×36, 0.2s ×35, 0.3s ×30, 0.6s ×19, 0.15s ×17, 0s ×16, 0.4s ×12, 0.35s ×10, 5000(s) ×8 — nilai `5000` muncul sebagai `animation-duration:5000s`-style di aturan marquee/ticker (nilai mentah "5000" tanpa satuan detik yang wajar; dicatat apa adanya, kemungkinan artefak durasi sangat panjang untuk loop), 1s ×7, 0.9s ×5, 1.5s ×4, 0.12s ×4, 0.45s ×4, 4.4s ×4, 35s ×4, 1.2s ×3, 1.8s/2.1s/2.7s/3.3s/3.9s ×2, 1.4s ×2, 0.18s ×2, 0.55s ×2, 1.6s ×2, 60s ×2, 2s ×2, 4s ×2, 2.4s ×1, 3.6s ×1, 10s ×1.
  - Durasi bernama di file individual: 25s ×6 (loop/marquee), 10s ×2, 6s ×8, 3s ×7–15, 1s ×17–22, 2s ×9–13, 15s ×4–7, 45s ×2, 55s ×2, 60s ×2, 5s ×52, 35s ×8, 1.2s ×3, 1.4s ×2–8, 300ms ×8, 200ms ×2, 150ms ×2, 100ms ×2, 350ms ×1.
  - Aturan site-specific penting:
    - `.jpCLRW_schemaRow .jpCLRW_viewCode`: `animation:.35s cubic-bezier(.23,1.2,.32,1) jpCLRW_fadeIn`.
    - `.KRfOjq_band`: `transition:clip-path 1s cubic-bezier(.2,.8,.2,1) .1s` (garis highlight, delay 0.1s).
    - `.KRfOjq_pol`: `transition:rotate .9s cubic-bezier(.22,1,.36,1), transform .9s …`.
    - `.uWc7uG_panels`: `transition:top var(--dur) cubic-bezier(.65,.02,.2,1), height var(--dur) …` dengan `--dur:.75s`.
    - `.GeEAHW_isReady .GeEAHW_fill`: `transition:clip-path 1.6s cubic-bezier(.65,0,.35,1) .15s` (atau scroll-driven `animation-timeline:view()` bila didukung).
    - `.q-4Tzq_btnPrimary:before` / `svg`, `.IYSfGq_btnPrimary:before` / `svg`: `transition:transform .3s cubic-bezier(.2,.8,.2,1)` (tombol utama, latar `#42f0cd` scaleX 0→1).
    - `.IYSfGq_yt.IYSfGq_docked`: `animation:.25s ease-out IYSfGq_yt-dock`; `.IYSfGq_player`: `transition:opacity .3s ease-out, translate .3s ease-out`.
    - Link/teks: `transition:color .1s ease-in-out` (sangat umum); pagination `transform .5s ease-out`; `background 250ms, color 250ms` (JS chunk).
  - Easing (gabungan): `linear` ×85, `ease-out` ×76, `ease-in-out` ×74, `ease` ×20, `cubic-bezier(.65,.02,.2,1)` ×19, `cubic-bezier(.2,.8,.2,1)` ×10, `cubic-bezier(.23,1.2,.32,1)` ×8, `ease-in` ×6, `cubic-bezier(.33,1,.68,1)` ×4, `cubic-bezier(.22,1,.36,1)` ×3, `cubic-bezier(.65,0,.35,1)` ×2, `cubic-bezier(0,0,.2,1)` ×2, `cubic-bezier(.11,0,.5,0)` ×2, `cubic-bezier(.34,1.56,.64,1)` ×1.
  - Durasi/keyframes di JS utama:
    - `0i5prrbgy0mzc.js` (1.023.721 byte): keyframes modul `ChartLoader-module_pulse`, `Modal-module_modalOpen/modalClose/backdropFadeIn/backdropFadeOut`, `Skeleton-module_sheen`, `Toast-module_slideDownFadeIn/slideUpFadeIn/fadeOut`, `TextInput-module_fadeIn/fadeOut/slideFadeIn/slideFadeOut`; `duration: 500` ×2, `50` ×3, `5` ×2, `0` ×3, `1` ×1; `setTimeout` 500ms/300ms/10ms/1ms/0ms/13ms; `cubic-bezier(0,0,.01,1)` ×8, `cubic-bezier(.23,1.2,.32,1)` ×4, `cubic-bezier(.32,-.03,.5,0)` ×2–3; `animate(` ×37; `requestAnimationFrame` ×3.
    - `36175ha-f_-md.js` (95.633 byte): `duration: 300` ×3, `7500` ×1 (7,5 detik — kemungkinan interval rotasi/karosel), `0` ×1; `transition: opacity 0.3s ease-in-out` ×6, `all 0.1s ease-in-out` ×3, `box-shadow .25s ease, background-color .25s ease, scale .25s ease, opacity .5s ease`; **`IntersectionObserver` ×2** (pemicu reveal saat masuk viewport); `requestAnimationFrame` ×4; `setTimeout` 25ms/50ms.
    - `2ht9ojy9uekrn.js` (131.344 byte): `duration: 100` ×2, `200` ×2, `0` ×2; `transition: transform 0.3s ease`, `color 0.1s ease-in-out`.
    - `3z82luu96wdh_.js` (17.868 byte): `setTimeout` 5ms ×1; `transition: background, box-shadow, transform` (tanpa durasi eksplisit di potongan ini).
- Font: `Cern` — @font-face 10 varian (regular/italic/medium/mediumitalic/semibold/semibolditalic/bold/bolditalic/extrabold/extrabolditalic, `cern-*.woff2`); dipakai ×76 di CSS gabungan. `Ledgerly Group Sans` — dipakai ×21, antara lain hero H1; `Bowery Lane` ×13, `Bowery Street` ×4, `Monaspace Neon` ×3, `Inconsolata` ×39 / `Consolas` ×27 / `Courier` ×25 / `Monaco` ×7 (kode/API), fallback `Helvetica, Arial, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Noto Sans, Ubuntu, Cantarell`. H1 hero (`.css-r2b1s2`, Emotion inline): `font-family:Ledgerly Group Sans, Cern, "Avenir Next", Avenir, "Proxima Nova", "Jakarta Plus Sans", Futura, "Avant Garde", Montserrat, "Helvetica Neue", Helvetica, "Nimbus Sans", system-ui, -apple-system, BlinkMacSystemFont, Arial, "Segoe UI", Roboto, Oxygen, sans-serif; font-size:7.6rem; font-weight:500; letter-spacing:-3.4px; line-height:112%`. H1 lain di CSS: `.IYSfGq_introText h1`: `600 76px/80px Ledgerly Group Sans…` (≤breakpoint: `56px/60px`, lalu `40px/44px`); `.P7jHDq_docs h1`: `6rem/1.2` (800) dan `3.6rem/4.8rem` (700, Ledgerly Group Sans); `.gYLTtq_markdown h1`: `36px/48px` (≤breakpoint `24px/40px`).
- Warna token (hex, top 25 dari 6 CSS): `#fff` ×324, `#111` ×192, `#0a85ea` ×75, `#dcdcdc` ×66, `#232424` ×56, `#383838` ×52, `#555` ×43, `#949494` ×39, `#f44e66` ×39, `#fafafa` ×32, `#f6f6f6` ×32, `#0072cf` ×32, `#63daff` ×31, `#ededed` ×28, `#767676` ×27, `#4b4b4b` ×24, `#b3d4fc` ×24, `#7646ec` ×23, `#9b9b9b` ×23, `#c5c5c5` ×22, `#ffaab9` ×20, `#b1eefc` ×19, `#abffdb` ×19, `#ffd7dc` ×19, `#ff7885` ×18. Warna merek/aksen: biru `#0a85ea` / `#0072cf`, ungu `#7646ec`, merah muda `#f44e66`, kuning `#f2d211`, hijau `#23d09c`, teal tombol `#42f0cd`, teks `#111`, latar `#fff`/`#fafafa`/`#f6f6f6`. (Juga muncul di keyframes `pPObhW_animation-colors`.)
- Breakpoint: gabungan 6 CSS: 640px ×313, 1024px ×305, 639px ×161, 1023px ×42, 1078px ×45, 1100px ×31, 1280px ×25, 760px ×31, 40em ×15, 750px ×14, 1440px ×11, 64em ×8, 39.9988em ×5, 500px ×9, 375px ×4, 1400px ×6, 1128px ×6, 1500px ×3, 1380px ×2, 1250px ×2, 67.375em ×1 (main-nav-breakpoint), 80em ×1, 90em ×1, 1600px ×1, 1680px ×1, 320px ×1, 385px ×1, 421px ×1, 550px ×2, 768px ×5, 810px ×3, 820px ×1, 880px ×1, 1279px ×1, 1224px ×1, 1101px ×1, 751px ×1, 762px ×1. Breakpoint utama: 640 / 760 / 1024 / 1100 / 1280 / 1400px (plus 40em/64em/80em dari sistem lama).
- Radius: `2px` ×52, `50%` ×17, `.2rem` ×16, `8px` ×15, `4px` ×14, `999px` ×7, `12px` ×7, `0` ×7, `6px` ×7, `16px` ×6, `.8rem` ×5, `100px` ×3, `10px` ×3.
- Ukuran teks: paling sering: `1.4rem` ×75, `1.6rem` ×57, `1.8rem` ×32, `1.2rem` ×28, `14px` ×28, `16px` ×26, `2.4rem` ×20, `2rem` ×19, `1.65rem` ×16, `24px` ×12, `3.6rem` ×10, `1.3rem` ×8, `36px` ×6, `18px` ×6, `3.2rem` ×5, `12px` ×5, `2.2rem` ×4, `62.5%` ×4 (html root), `48px` ×3, `6rem` ×3, `60px` ×3. H1 hero: 7.6rem (lihat Font).
- H1 / container / grid: H1 `<h1 class="css-r2b1s2">Turn data into revolutionary financial products</h1>` — Ledgerly Group Sans 7.6rem/112%, weight 500, letter-spacing -3.4px (Emotion inline). Catatan: teks H1 SSR ini berbeda dari headline di laporan browser ("The network for smarter financial products"). Container: tidak ada satu class `.container` global — lebar konten tersebar: `max-width:104.6rem` ×9, `1128px` ×5, `1400px` ×8, `62.4rem` ×5, `39.9988em` ×5; grid Foundation `.grid-x/.cell` (`.cell.medium-6` = 50% − 1.2rem, 100% di mobile) untuk form. Grid: campuran Foundation grid + CSS grid/flex kustom per komponen; tidak ada satu sistem grid bernama `.grid` global yang terukur.
- Catatan untuk §8A (490): scroll reveal didukung kuat — keluarga keyframes `Uh5oKa_slide-up-*/fade-in` (translateY 8/16/40px + opacity), `GeEAHW_sub-fill` dengan `animation-timeline:view()` (scroll-driven, range entry 20% → cover 55%), `IntersectionObserver` ×2 di JS chunk `36175ha-f_-md.js`, durasi umum 0.3s/0.5s dengan easing `cubic-bezier(.65,.02,.2,1)` / `cubic-bezier(.2,.8,.2,1)`. Hover nav: transisi yang terukur hanya `color .1s ease-in-out` (link) dan `transform .3s cubic-bezier(.2,.8,.2,1)` (tombol, scaleX latar `#42f0cd`) — tanpa dropdown terukur di CSS (dropdown keyframes `KkUQPa_dropdownFadeIn`/`jIRzyq_dropdownSlideIn` ada tapi tanpa durasi pemakaian yang terurai); konsisten dengan "hover BELUM" di laporan. Pricing load: tidak ada durasi load khusus pricing yang terukur di CSS/JS yang diperiksa — tetap "tidak tercatat".
