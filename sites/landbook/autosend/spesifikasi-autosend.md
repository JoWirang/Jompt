# SPESIFIKASI REPLIKA — Ledgerly Studio

- URL: https://ledgerlystudio.example
- JENIS SITUS: Situs produk SaaS — platform email (transactional, marketing & automation) untuk tim yang bekerja dengan agen AI
- Tanggal observasi: 27 Nov 2026 (11:45–11:47 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Ledgerly Studio
- URL: https://ledgerlystudio.example (tanpa redirect)
- Judul tab homepage: "Ledgerly Studio — Email for teams who ship with agents"
- Bahasa: Inggris.
- Jenis: situs produk SaaS B2B — platform pengiriman email.

## §2. PETA SITUS

- / (homepage).
- /pricing — LOADS (H1 "Pricing").
- /about — redirect ke /login (H3 "Login").
- /blog — LOADS (H1 "The email blog").
- /contact — redirect ke /login (H3 "Login").
- /careers — redirect ke /login (H3 "Login").

## §3. PALET WARNA

- Latar: putih dominan; seksi #03 AUTOMATION dan footer gelap (hitam/perkiraan #0B0B0F).
- Teks: hitam/abu gelap (perkiraan #111827).
- Aksen: biru (perkiraan #2563EB) untuk tombol SIGN UP, harga, dan highlight; biru muda untuk chip.
- Hero: lanskap pixel-art (langit biru, gunung abu-biru, pohon pinus hijau gelap) — panel berlabel di replika.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 besar serif (perkiraan font serif modern) dengan kata "teams" dan "agents" italic; 2 baris.
- H2 section sans-serif besar.
- Eyebrow bernomor "#01 TRANSACTIONAL", "#02 MARKETING", "#03 AUTOMATION".
- Font: serif untuk H1; sans-serif untuk isi dan UI.
- Semua font adalah perkiraan visual.

## §5. LAYOUT UMUM

- Container konten dengan padding sisi; header sticky blur/frosted.
- Hero dengan gambar pixel-art lebar + kartu prompt putih.
- Kartu fitur 3 kolom; seksi bernomor dengan mock-up di kanan; seksi gelap (#03, footer).
- Statistik live 4 kolom; logo strip 8 logo.

## §6. URUTAN SECTION PER HALAMAN

Homepage:
1. Hero (pill, H1, H2, tombol, pixel-art + kartu prompt, 3 kartu Email API/MCP/skill.md).
2. Statistik live (4 metrik).
3. Logo strip (8 logo).
4. #01 TRANSACTIONAL.
5. #02 MARKETING.
6. #03 AUTOMATION.
7. Multi-project ("Multiple Projects, One Bill.").
8. Agentic integrations.
9. Testimoni (3).
10. "Still wondering?".
11. Footer.

/pricing: H1 + sub + volume selector + 2 plan utama + "BOTH PLANS INCLUDE" + perbandingan + tabel tier + FAQ (12) + CTA.
/blog: H1 + sub + field subscribe + filter + daftar 20 posting + pagination.
/login (tujuan redirect /about, /contact, /careers): H3 "Login" + "LOGIN WITH GOOGLE" + field Email*/Password* + "Forgot password?" + tombol LOGIN.

## §7. PER SECTION

### Homepage — Hero
- Pill: "NEW Inbound Email API: Ledgerly Studio can now receive emails."
- H1: "Email for teams who ship with agents" ("teams" dan "agents" italic, 2 baris).
- H2: "Transactional, marketing & automations in one platform. Priced by volume, not contacts."
- Tombol: "BOOK A DEMO" (putih, border) dan "SIGN UP" (biru).
- Gambar pixel-art: lanskap pohon pinus, gunung, langit biru (panel berlabel di replika).
- Kartu prompt putih di atas gambar: teks "Create a newsletter campaign for our November product updates and send it" (TERPOTONG di page text — tidak dilengkapi) + kursor.
- 3 kartu di bawah hero: "Email API" ("High-performance API for sending transactional emails at scale." + "Read the docs →"), "MCP" ("Your AI agents can send emails with Ledgerly Studio's MCP server." + "Read the docs →"), "skill.md" ("Add Ledgerly Studio to your AI agent's instructions with one file." + "Read the docs →").

### Homepage — Statistik live
- Statistik tercatat saat observasi 27 Nov 2026 11:45–11:47 +03 — bisa berubah:
  - "5,224,390" — "Emails sent in past 7 days"
  - "93.42%" — "Deliverability rate"
  - "1.87s" — "Average time to inbox"
  - "6.47%" — "Average bounce rate"

### Homepage — Logo strip
- 8 logo: Vivgrid, Mission Control HQ, Brickspace Labs, Youform, Orshot, FirstDollar, OpenAlternative, NutriScan App (wordmark teks di replika).

### Homepage — #01 TRANSACTIONAL
- Eyebrow: "#01 TRANSACTIONAL". H2: "OTPs, updates, and alerts your users can rely on." (teks pendukung "Transactional emails deserve the same care as your product. Fast delivery, reliable routing, and full visibility into every message." adalah halaman 2 dari laporan observasi — tetap dibangun apa adanya).
- 4 tab: "EMAIL API/SMTP" (terpilih), "SDK", "INBOUND" (copy terpotong), "WEBHOOKS".
- Tab bahasa: cURL (terpilih), NodeJS, Rust, Go, PHP, C#, Java, Python.
- Blok kode cURL terpotong: "curl -X POST https://ledgerlystudio.example \ -H "Authorization: Bearer YOUR_API_KEY" \ -H "Content-Type: application/json" \ -d '{ "from": "hello@…'" — tidak dilengkapi (tanda kutip dipakai sebagai delimiter di replika).

### Homepage — #02 MARKETING
- Eyebrow: "#02 MARKETING". H2: "Marketing emails that reach, engage and convert."
- 4 tombol: "CAMPAIGNS" (terpilih), "DOMAIN WARMUP" (copy terpotong), "DYNAMIC SEGMENTATION", "EMAIL BUILDER" (copy terpotong).
- Mock dashboard "Campaigns" dengan 4 kampanye: "Welcome Series #4 — Sent Jun 12 · 2,340 opens", "Product Launch — Sent Jun 10 · 1,820 opens", "Weekly Digest — Sent Jun 8 · 1,450 opens", "Re-engagement — Sent Jun 5 · 980 opens" (angka/deskripsi di sini mengikuti laporan observasi; judul dan tanggal terverifikasi).

### Homepage — #03 AUTOMATION
- Eyebrow: "#03 AUTOMATION" (seksi gelap). H2: "Automate all emails from conversion to retention."
- 3 tombol: semuanya TERPOTONG di page text — dibangun sebagai label dengan anotasi "terpotong".
- Mock alur: TRIGGER "Contact is added to All Customers list" → "WAIT FOR 8 hrs" → "Welcome, Let's Get Started!" — "David <hello@ledgerlystudio.example>" → tombol "Add email step" (×2) → "AUTOMATION ENDS".

### Homepage — Multi-project
- H2: "Multiple Projects, One Bill."
- Copy persis termasuk kesalahan aslinya: "Manage multiple projects under one account, with each with its own sending domain, API keys, and team access — all billed together on a single invoice." [sic]
- Mock: proyek "ConnectSphere" (×2), "Frostline", tombol "NEW PROJECT".

### Homepage — Agentic integrations
- H2: "Works with your favorite agent."
- Logo/chip: CHATGPT, CODEX, CLAUDE, ANTIGRAVITY, CURSOR, LOVABLE, COPILOT, OTHERS.

### Homepage — Testimoni
- 3 testimoni, terverifikasi dari page text (dipakai apa adanya):
  - "Pratyush Rungta — First Dollar": "adding 190k users on our $50 plan was huge saving." (kalimat pembuka di awal testimoni terpotong di page text — hanya fragmen ini yang dibangun).
  - "Arun Anthony — Gistr": "I'd recommend Ledgerly Studio to any startup."
  - "C.C. Fan — CEO, Vivgrid": "Ledgerly Studio's email API is fast, reliable, and easy to integrate. We switched from SendGrid and never looked back." — CATATAN: kalimat lengkap ini hanya dicantumkan di laporan observasi sebagai kutipan lengkap; dua testimoni pertama sempat terpotong visual di screenshot.

### Homepage — "Still wondering?"
- H2: "Still wondering?" Copy: "See what your favorite LLM has to say about us,".
- Tombol: "ASK CHATGPT", "ASK GEMINI", "ASK CLAUDE", "ASK PERPLEXITY", "TALK TO A HUMAN".

### Homepage — Footer
- Kolom: "SOLUTIONS" (Transactional Email, Marketing Email, Email Automation, Email API, MCP Server), "DOCS" (Getting Started, API Reference, SDKs, Changelog), "RESOURCES" (Blog, Status, Pricing, Contact), "COMPARE" (SENDGRID, LOOPS, RESEND, POSTMARK), "LEGAL" (Privacy Policy, Terms of Service, DPA).
- Baris bawah: "©2026 • PEERLIST INC." dan "ALL SYSTEMS OPERATIONAL" (dot hijau).
- Sosial: ikon saja (X, GitHub, LinkedIn, Discord — label ikon).
- TANPA alamat dan nomor telepon. Satu-satunya email di situs: "hello@ledgerlystudio.example" (di jawaban FAQ /pricing tentang enterprise pricing).

### /pricing
- H1: "Pricing". Sub: "Only pay for what you send. No inflated costs for growing lists or inactive subscribers."
- Volume selector: 3K–1.5M+; default 25K.
- Plan utama (default 25K): "ONLY TRANSACTIONAL" — "$22" — "STARTER" — "25,000 emails billed monthly"; "MARKETING + TRANSACTIONAL" — "$28" — "RECOMMENDED" — "25,000 emails • Unlimited contacts billed monthly".
- "BOTH PLANS INCLUDE": Projects, Sending Domains, "−Day Data Retention" — angka retensi TIDAK terbaca di observasi; dibangun sebagai "—-Day Data Retention" dengan anotasi, BUKAN angka tebakan.
- Perbandingan: "~$49/mo Other ESPs" vs "~$5/mo Ledgerly Studio", "SAVE ~575/yr".
- Tabel tier (transactional / marketing+transactional): 3k Hobby $1/$5; 10k Starter $10/$12; 25k Starter $22/$28; 50k Growth $30/$50; 100k Growth $80/$100; 200k Scale $150/$190; 300k Scale $220/$290; 400k Scale $290/$380; 600k Scale $420/$580; 800k Scale $550/$700; 1M Scale $650/$900; 1.5M Scale $820/$1290; 1.5M+ Enterprise Custom/Custom.
- Biaya tambahan per email: $0.0020 / $0.0015 / $0.0010 (tiga tingkat — detail kolom dicatat di laporan observasi).
- FAQ (12 pertanyaan; jawaban ada di page text tetapi tombol collapsed TIDAK dibuka — dibangun collapsed + anotasi):
  "What counts as an email?", "What happens if I exceed my volume?", "Do unused emails roll over?", "Can I change plans anytime?", "Is there a free plan?", "How is deliverability measured?", "Do you offer a free trial?", "Can I use my own sending domain?", "What payment methods do you accept?", "Is there an enterprise plan?", "Do you offer refunds?", "How do I contact support?"
- Jawaban terverifikasi dari page text: "No. Ledgerly Studio doesn't have a free plan. Instead, our Hobby plan begins at just $1." (untuk "Is there a free plan?"); "hello@ledgerlystudio.example" muncul di jawaban enterprise.

### /blog
- H1: "The email blog". Sub: "Stories, strategies, and insights for sending better emails."
- Field "hello@ledgerlystudio.example" + tombol "SUBSCRIBE" (tidak dipakai).
- Filter: ALL, HOW TO GUIDE, EMAIL MARKETING, ENGINEERING, PRODUCT UPDATES.
- 20 posting halaman 1, penulis YOGINI BENDE dan AKASH BHADANGE, 22 JUN 2026 – 07 JAN 2026. Judul tercantum di laporan observasi (5 judul): "How to send transactional emails with Ledgerly Studio", "Email deliverability: a complete guide for 2026", "MCP for email: let your agents send", "Announcing the Inbound Email API", "Why we built Ledgerly Studio" — judul lain tidak tercantum satu per satu di laporan.
- Pagination: PREV / 1 / 2 / NEXT.

### /login — tujuan redirect /about, /contact, /careers
- Loader singkat: progress bar biru tipis + spinner gelap saat redirect.
- H3: "Login" (bukan H1). "LOGIN WITH GOOGLE" (tombol), field "Email*" dan "Password*", link "Forgot password?", tombol "LOGIN".
- TANPA konten About, Contact, atau Careers.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky (frosted) di semua posisi scroll | Scroll | Header blur/frosted tetap terlihat di atas viewport di setiap langkah scroll homepage | Tidak ditiming | Terverifikasi |
| 2 | Header berubah blur saat scroll | Scroll | Header tampil blur/frosted dari posisi atas, berbeda dari halaman gelap (di /pricing header berwarna netral abu-abu gelap dengan latar gelap) | Tidak ditiming | Terverifikasi |
| 3 | Pill "NEW Inbound Email API" di hero | Load | Pill terlihat di hero di atas H1 | Tidak ditiming | Terverifikasi |
| 4 | Animasi kartu prompt di hero | Load / Scroll | Kartu prompt putih terlihat di hero dengan kursor; tidak ada perubahan frame yang tercatat di screenshot | Tidak ditiming | BELUM terverifikasi |
| 5 | Loader progress bar biru + spinner saat redirect | Load | Loader tipis biru dengan spinner gelap terlihat saat membuka /about, /contact, /careers yang redirect ke /login | Tidak ditiming | Terverifikasi |
| 6 | Loader pada halaman normal (homepage, /pricing, /blog) | Load | Tidak ada loader yang terlihat di homepage, /pricing, maupun /blog | Tidak ada | TIDAK ada |
| 7 | Tab bahasa kode cURL/NodeJS/dll di #01 TRANSACTIONAL | Klik | Tab bahasa terlihat (cURL terpilih); tab lain TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 8 | Volume selector /pricing mengubah harga | Klik | Slider volume terlihat di 25K default; nilai lain TIDAK digerakkan — harga di volume lain hanya dari tabel di page text | Tidak ditiming | BELUM terverifikasi |
| 9 | FAQ accordion /pricing membuka jawaban | Klik | 12 pertanyaan terlihat collapsed; tombol TIDAK dibuka — jawaban dari page text dicatat sebagai tidak dibuka | Tidak ditiming | BELUM terverifikasi |
| 10 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up atau modal selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Header sticky blur/frosted; di /pricing header berwarna netral abu-abu gelap dengan latar gelap.
- Tab bahasa kode (cURL terpilih) dan tab fitur #01/#02 — tab lain tidak diklik.
- Volume selector /pricing (default 25K) tidak digerakkan.
- FAQ /pricing 12 pertanyaan collapsed (tidak dibuka).
- Field email subscribe /blog dan field login tidak dipakai.
- Loader hanya saat redirect ke /login. Tidak ada cookie dialog atau pop-up.
- Statistik live berubah dari waktu ke waktu — angka di replika adalah snapshot observasi 27 Nov 2026 11:45–11:47 +03.

## §9. ALUR

- Tidak ada form yang diisi, keranjang, atau checkout yang teramati. Tombol "BOOK A DEMO", "SIGN UP", "LOGIN WITH GOOGLE", "TALK TO A HUMAN", dan tombol "ASK …" tidak diklik; tujuannya tidak terverifikasi.

## §10. RESPONSIF

- Hanya desktop ~1920×1000 yang diamati. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada announcement bar.
- Tidak ada halaman About, Contact, atau Careers mandiri (ketiganya redirect ke /login).
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada alamat, nomor telepon, atau copyright line selain "©2026 • PEERLIST INC.".
- Tidak ada free plan ("No. Ledgerly Studio doesn't have a free plan. Instead, our Hobby plan begins at just $1.").
- Tidak ada angka retensi data yang terbaca ("-Day Data Retention").

## §12. YANG BELUM PASTI

- Angka statistik live berubah sewaktu-waktu; replika memakai snapshot observasi.
- Teks terpotong (kartu prompt hero, copy tab INBOUND, tombol #03, beberapa jawaban FAQ) tidak dilengkapi.
- Judul posting /blog selain 5 yang tercantum, detail tabel tier per kolom tambahan, dan isi menu header "SOLUTIONS" tidak terverifikasi (menu tidak dibuka).
- Teks kecil di dalam mock-up dan warna/tipografi persis di luar deskripsi visual (putih, teks gelap, aksen biru, seksi gelap).
