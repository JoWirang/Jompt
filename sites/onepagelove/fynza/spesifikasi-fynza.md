# Spesifikasi — Lumen Craft 91 (batch 215, #1074)

Situs: https://lumencraft91.example — working capital untuk tour operator. Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: H1 "Working Capital for Tour Operators"; hero "Get paid before the trip even begins."; "No credit card required • No obligations • Results in 60 seconds"; "Trusted by 300+ tour operators across Europe"; 10 H2; statistik 60 detik / 95% / €2.4M+ / 1-3 hari / $0 / €250k / 5 tahun; video 1 di listing "Unable to play media." [disabled] — poster terlihat (biru gelap, logo Lumen Craft 91, tombol play oranye) → panel berlabel; spinner "Loading Lumen Craft 91" saat load pertama + reload.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) PUTIH KOSONG (bukan 404): tanpa H1/H2, tanpa copy, refs=0, setelah tunggu 5 detik; tab title tetap judul homepage.
- Tanpa email, alamat, telepon, testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman putih kosong yang sama (tanpa H1/H2, tanpa copy).
- `style.css`, `script.js` — gaya + overlay "Loading Lumen Craft 91" yang hilang saat load.

## §3 Homepage
- H1 "Working Capital for Tour Operators".
- Header: logo Lumen Craft 91; navigasi "Pricing", "About", "Blog", "Contact", "Careers", "Sign In" + tombol oranye "Get Started".
- Hero: "Get paid before the trip even begins."; "No credit card required • No obligations • Results in 60 seconds"; "Trusted by 300+ tour operators across Europe".
- H2 "The Travel Payments Cycle" — H3 "Collect", "Operate", "Deliver".
- Statistik: "60 seconds", "95% Approval rate", "€2.4M+ Funded to tour operators", "1-3 days to funding", "$0 Hidden fees", "Up to €250k", "Up to 5 years".
- H2 "How It Works" — H3 "Connect Your Business", "Get an Instant Credit Assessment", "Unlock Instant Funding". Seksi ini sempat area putih kosong besar lalu 3 langkahnya muncul (dicatat di §12).
- H2 "Designed for tour operators" — H3 "Flexible Repayment", "No Collateral Required", "Grow Without Limits"; "Zero Fees & No Hidden Costs" listing-only (kartu ke-4 carousel) — teks biasa, BUKAN H3.
- H2 "See Lumen Craft 91 in Action" — video 1 di listing "Unable to play media." [disabled] — poster SEEN (biru gelap, logo Lumen Craft 91, tombol play oranye, "Sign up and discover how much credit you have available") → panel berlabel, BUKAN video.
- H2 "Built for the Way Tour Operators Work" — H3 "Tour Operator Dashboard", "Funding History", "Payments".
- H2 "Banks Say No. Lumen Craft 91 Says Yes." — H3 "Banks", "Lumen Craft 91".
- H2 "The Lumen Craft 91 Growth Cycle" — H3 "Instant funding", "Pay Suppliers", "Earn Revenue", "Repay".
- H2 "Why Tour Operators Choose Lumen Craft 91" — statistik "$0 Hidden fees", "Up to €250k", "Up to 5 years" (label "repayment terms"); baris "Zero Fees. Full Transparency.".
- H2 "See How Lumen Craft 91 Powers Your Business" — H3 "Tour Operator Dashboard", "Funding History", "Payments".
- H2 "Stop Waiting on Payments. Start Growing."
- Footer: "© 2026 Lumen Craft 91 Ventures S.L.", "Privacy Policy", "Terms of Use", "Registration QR".
- Spinner "Loading Lumen Craft 91" saat load pertama + reload (durasi tidak terukur).

## §4 Sub-halaman
- Semua 5 sub-halaman PUTIH KOSONG (bukan 404): tanpa H1/H2, tanpa copy, refs=0, setelah tunggu 5 detik; tab title tetap judul homepage. Dibangun sebagai halaman kosong dengan judul yang sama.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing ("Unable to play media." [disabled]) — poster terlihat, dibangun sebagai panel berlabel, BUKAN video. Iframe: 0 di listing.
- Spinner "Loading Lumen Craft 91" muncul saat load pertama dan reload, lalu hilang (durasi tidak terukur).
- Satu langkah scroll setelah video sempat kembali ke seksi sebelumnya lalu maju lagi (tanpa durasi).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: system-ui, sans-serif.
- Warna: biru gelap + tombol play oranye pada poster video yang terlihat (warna situs tidak terukur dari CSS — dicatat di §12).
- Breakpoint CSS: 40 / 48 / 64 / 80 / 96rem + 375 / 476 / 1080px. Tidak ada `prefers-reduced-motion`.

## §7 Animasi — ringkasan
- Keyframes: pulse (--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite), spin (--animate-spin: spin 1s linear infinite).
- Transisi: default .15s; kelas duration-100 / 150 / 200 / 300 (1× masing-masing).
- Easing: ease (13×), ease-out (5×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Kelas duration-100 / 150 / 200 / 300 | 0,1 / 0,15 / 0,2 / 0,3 detik | tidak dinyatakan | Terverifikasi |
| 3 | Pulse (2s infinite) | 2 detik | cubic-bezier(.4, 0, .6, 1) | Terverifikasi |
| 4 | Spin (1s linear infinite) | 1 detik | linear | Terverifikasi |
| 5 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | Spinner "Loading Lumen Craft 91" (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Seksi "How It Works" sempat area putih kosong lalu muncul (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Sub-halaman putih kosong persisten (tidak terisi setelah tunggu 5 detik) | Putih kosong persisten (tidak terisi setelah tunggu 5 detik) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Satu langkah scroll sempat kembali ke seksi sebelumnya lalu maju lagi (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di HTML mentah; 1 di listing ("Unable to play media." [disabled]) — dibangun sebagai panel berlabel. Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Responsif
- Breakpoint 40 / 48 / 64 / 80 / 96rem + 375 / 476 / 1080px di CSS. Grid 3 kolom desktop, 1 kolom ≤900px.

## §11 Catatan teknis
- Terminal OK (Vite SPA shell): homepage 2.935 byte; CSS 1 file (/assets/index-Vv9lJN-V.css, 115.386 byte/karakter). 0 literal "USD" di HTML mentah.
- Tidak ada H1/H2 di HTML mentah (JS-rendered).

## §12 Perbedaan dan yang menunggu Moy
- **Sub-halaman putih kosong:** bukan 404 — dibangun sebagai halaman kosong dengan judul homepage.
- **"How It Works" sempat area putih kosong besar** lalu 3 langkahnya muncul — dibangun lengkap; fenomena load dicatat di sini.
- **Satu langkah scroll setelah video sempat kembali ke seksi sebelumnya** lalu maju lagi — dicatat di sini.
- **Warna situs:** tidak terukur dari CSS (SPA shell); palet biru gelap + oranye diambil dari poster video yang terlihat — menunggu verifikasi Moy.
- **Video "Unable to play media." [disabled]** — dibangun sebagai panel berlabel dengan tombol play oranye.
- **"Zero Fees & No Hidden Costs" listing-only** (kartu ke-4 carousel) — teks biasa, BUKAN H3.
- Tanpa email, alamat, telepon, testimoni — tidak dibangun.
