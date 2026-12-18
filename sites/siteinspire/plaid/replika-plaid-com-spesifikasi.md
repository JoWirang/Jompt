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
