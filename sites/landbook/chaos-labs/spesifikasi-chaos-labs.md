# SPESIFIKASI REPLIKA — Ledgerly Plus

- URL: https://ledgerlyplus.example
- JENIS SITUS: Situs perusahaan — infrastruktur enterprise AI & riset keuangan (AI intelligence)
- Tanggal observasi: 27 Nov 2026 (11:45–11:46 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Ledgerly Plus
- URL: https://ledgerlyplus.example (tanpa redirect)
- Judul tab homepage: "Ledgerly Plus"
- Bahasa: Inggris.
- Jenis: situs perusahaan B2B — infrastruktur untuk organisasi yang mengadopsi AI skala enterprise, plus riset keuangan/AI.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 (H2 "404: Page Not Found", TANPA H1; tidak ada harga di situs ini).
- /about — LOADS, TANPA H1 (heading atas level 2: "Build Enterprise Intelligence at Scale.").
- /blog — redirect ke /research (H2 "Research", TANPA H1; bukan halaman blog).
- /contact — redirect ke homepage (TIDAK ADA halaman contact).
- /careers — LOADS, TANPA H1 (heading atas level 2: "Join Ledgerly Plus").

## §3. PALET WARNA

- Latar hero gelap: navy sangat gelap (perkiraan #0A1428).
- Aksen biru: biru solid tombol "CONTACT US" / "GET STARTED" (perkiraan #2563EB).
- Partikel hero: biru/cyan (perkiraan #38BDF8).
- Latar terang: putih dan pucat (perkiraan #F5F7FA) untuk band statistik dan section terang.
- Teks: hitam/abu gelap (perkiraan #111827) di latar terang; putih di latar gelap.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 besar putih, dua baris ("Clarity / Through Ledgerly Plus"), rata kiri bawah hero.
- Judul section besar, rata kiri.
- Teks isi regular, ukuran sedang.
- Label kecil kapital untuk kategori statistik ("VOLUME", "TRANSACTIONS PROCESSED", "TOTAL VALUE SECURED").
- Font: grotesque/sans-serif modern (perkiraan visual).

## §5. LAYOUT UMUM

- Full-width dengan container konten; hero gelap full-bleed.
- Header sticky satu baris; berubah navy gelap ke putih saat scroll.
- Section terang dan gelap bergantian; band CTA gelap sebelum footer.
- Footer gelap dengan kolom tautan + wordmark besar "Ledgerly Plus".

## §6. URUTAN SECTION PER HALAMAN

Homepage:
1. Hero (H1 + sub + tombol GET STARTED, latar partikel).
2. Band statistik (counter "5,000,000,000,000" + "in transactions processed").
3. "Build Enterprise Intelligence" (5 kartu).
4. "Our Customers" (15 logo wordmark).
5. "AI & Financial Research" (3 artikel + "All articles").
6. FAQ (3 pertanyaan).
7. Band CTA "Risk Less. Know More.".
8. Footer.

/about: heading H2 + 3 statistik + "About Us" + "Experienced, Specialized Team" + "Our Investors" + "Our Mission" + 4 core beliefs + "SEE OPEN POSITIONS" + band CTA + footer.
/research (dari /blog): H2 "Research" + SEARCH + CATEGORY + 12 artikel + band CTA + footer.
/careers: H2 "Join Ledgerly Plus" + "Our Work" + "Our Values" (3) + "Our Benefits" (4) + "Hiring Process" (4 langkah) + "Current Openings" (6) + band CTA + footer.
/pricing (404): H2 "404: Page Not Found" + copy + tombol CONTACT US + band CTA + footer.

## §7. PER SECTION

### Homepage — Hero
- H1: "Clarity Through Ledgerly Plus" (di screenshot tampil dua baris: "Clarity / Through Ledgerly Plus").
- Sub-copy (kanan H1): "Ledgerly Plus turns complex, fragmented data into decision-ready, institutional-grade intelligence."
- Tombol: "GET STARTED" (biru).
- Latar: medan partikel gelap membentuk bentuk atom longgar biru/cyan, bergerak antar screenshot.
- CATATAN: H1 TIDAK terbaca di screenshot pertama setelah load maupun reload; baru terlihat di pengamatan ulang setelah jeda (reveal effect, timing tidak terukur). Replika membangun H1 + anotasi ini.

### Homepage — Band statistik
- Angka counter: "5,000,000,000,000" (terlihat mid-roll, sebagian digit terpotong/bertumpuk di screenshot pertama).
- Caption: "in transactions processed".
- CATATAN: huruf "TRILLION" ada di page text setelah digit, tapi TIDAK terlihat jelas sebagai label di screenshot — label itu TIDAK diklaim; replika membangun angka + caption + anotasi.

### Homepage — "Build Enterprise Intelligence"
- 5 kartu:
  - "Understand AI Work" — "Connect AI activity to projects and business outcomes across your organization."
  - "Capture Organizational Knowledge" — "Turn AI-generated expertise into organizational knowledge."
  - "Improve AI Performance" — "Improve your AI execution through context refining and model routing."
  - "Manage AI at Scale" — "Catch AI waste and risk before it hits your invoice."
  - "Build Proprietary AI" — "Turn everyday work into an AI model you own."
- Tiap kartu berikon garis kecil. Tanpa harga.

### Homepage — "Our Customers"
- Sub: "Trusted by the world's leading financial institutions and platforms."
- 15 logo wordmark (urutan page): "Circle", "Paypal", "Kalshi", "Paradigm", "Kraken", "Aave", "Ethena", "USDT0", "Layer Zero", "Galaxy", "Light Speed", "Jupiter", "Agora", "Uniswap", "Coinbase Ventures".
- Tanpa quote pelanggan dan tanpa copy studi kasus.

### Homepage — "AI & Financial Research"
- Judul tampil sebagai "AI&FinancialResearch" di page text.
- 3 artikel, masing-masing bertag "AI":
  - "We Backdoored an Open Model in One Day" — "AUG 10, 2026"
  - "When Cyber Agents Go Off-Script" — "AUG 7, 2026"
  - "Capture the Flag: Misconfigured Evals, Real Targets" — "AUG 5, 2026"
- Tautan: "All articles". Tiap artikel bergambar cover lingkaran biru (panel berlabel di replika).

### Homepage — FAQ
- 3 pertanyaan:
  - "What is Ledgerly Plus?" — ditampilkan TERBUKA. Jawaban penuh (terbaca di screenshot): "Ledgerly Plus builds infrastructure for organizations that need visibility into and ownership of their AI workflows. Years of operating AI-powered financial risk models at scale taught us that mission-critical technology creates lasting value only when it becomes part of the institution. We build for that reality by enabling enterprises to turn everyday AI interactions into organizational knowledge that compounds over time."
  - "What companies does Ledgerly Plus work with?" — collapsed, tombol "Expand answer"; jawaban TIDAK terverifikasi.
  - "What does owning your AI intelligence mean?" — collapsed, tombol "Expand answer"; jawaban TIDAK terverifikasi.

### Homepage — Band CTA
- "Risk Less. Know More." — "Get updates on our research, product, and launch." — tombol biru "CONTACT US".

### Homepage — Footer
- Kolom "RESOURCES": "RESEARCH", "NEWS", "BRAND KIT".
- Kolom "COMPANY": "ABOUT US", "CAREERS", "TERMS OF USE", "PRIVACY POLICY", "CONTACT US".
- Wordmark besar "Ledgerly Plus" di bawah.
- Sosial (ikon saja): "x", "linkedin", "youtube".
- Copyright: "© Copyright 2026. All Rights Reserved".
- Tautan: "Site monitored by Product Registry".
- TANPA alamat jalan, email, atau nomor telepon di footer maupun di halaman lain yang diamati.

### /about (TANPA H1)
- Heading atas (level 2): "Build Enterprise Intelligence at Scale."
- Statistik 3 kolom: "VOLUME" — "+$300B"; "TRANSACTIONS PROCESSED" — "$5T" + "in onchain settlements"; "TOTAL VALUE SECURED" — "$10B".
- "About Us" — "Ledgerly Plus builds infrastructure for organizations adopting AI at scale. Our products help enterprises understand AI work, capture organizational knowledge, and improve how intelligence is created across their organization."
- "Experienced, Specialized Team" — "Our team includes engineers from Amazon, Apple, Google, Meta, and Microsoft who have built products used by millions of people. We're applying that experience to the next generation of enterprise AI infrastructure." (Foto tim di bawahnya; tidak ada individu yang disebutkan namanya.)
- "Our Investors" — "Balaji Srinivasan", "ANGEL INVESTOR"; "Naval Ravikant", "ANGEL INVESTOR".
- "Our Mission" — "Ledgerly Plus is building infrastructure that helps organizations understand AI work, capture organizational knowledge, and build enterprise intelligence that improves over time." + "Our core beliefs are:" + 4 baris: "AI work should create lasting enterprise value." / "Organizations should own the intelligence they generate." / "Enterprise knowledge should compound over time." / "AI adoption requires visibility, governance, and trust." + "Join us as we build the foundation for the next generation of enterprise AI." + tautan/tombol "SEE OPEN POSITIONS".
- Band CTA + footer sama seperti homepage.

### /research (dari /blog, TANPA H1)
- Heading atas (level 2): "Research".
- Kontrol: field "SEARCH" dan dropdown "CATEGORY" (tidak dipakai saat observasi).
- 12 artikel (urutan): "The Misplaced Anchor: Interest Rate Components in Perpetual Futures Funding Mechanisms" — "RISK", "DOWNLOAD .PDF", "MAY 12, 2026"; "WLFI: Collateral Loop Breakdown" — "RISK", "APR 12, 2026"; "The Market Crypto Never Built" — "RISK", "APR 3, 2026"; "Drift's Contagion Loop: From Operational Breach to Market Drain" — "RISK", "APR 2, 2026"; "When Pricing Becomes Execution: Ledgerly Plus Oracles are live on Tempo" — "TEMPO", "ORACLES", "MAR 18, 2026"; "mF-ONE: Private Credit, Public Liquidity" — "RISK", "FEB 23, 2026"; "Yield as a Risk Signal: Part III" — "RISK", "FEB 18, 2026"; "Yield as a Risk Signal: Part II" — "RISK", "FEB 5, 2026"; "Aave Emerges Net Positive After Market Stress" — "AAVE", "RISK", "FEB 2, 2026"; "Yield as a Risk Signal" — "RISK", "JAN 30, 2026"; "BGT/BERA: When the Basis Breaks" — "RISK", "JAN 21, 2026"; "US Crypto Market Structure: A Quiet Bill With Loud Consequences" — "RECOMMENDATIONS", "JAN 19, 2026".
- Band CTA + footer.

### /careers (TANPA H1)
- Heading atas (level 2): "Join Ledgerly Plus".
- "Our Work" — "Ledgerly Plus builds technology for organizations adopting AI at scale. Our products connect AI work to business outcomes while turning organizational knowledge into a lasting competitive advantage."
- "Our Values": "Ownership and Impact" ("We empower every team member to fully own their work and drive measurable impact, transforming challenges into opportunities for success."), "Execute with Excellence" ("We hold ourselves to the highest standards, meticulously refining every detail to deliver outstanding outcomes."), "Collaborative Spirit" ("We value teamwork and diverse perspectives, knowing that together we achieve more.").
- "Our Benefits": "Attractive Compensation" ("We benchmark globally to ensure pay is top-tier in the industry. Full-time contributors also receive shares, aligning rewards with our long-term success."), "Designed Around Your Lifestyle" ("Choose how you work best—remote, hybrid, or office. Our flexible setup is designed to support productivity and balance."), "Global Office Spaces" ("Our main offices are in New York and Tel Aviv, with additional hubs worldwide. Work locally with your team or connect globally across time zones."), "Other Perks" ("We know a fulfilling career goes beyond salary and flexibility. That's why we offer a range of additional perks—from learning opportunities and wellness programs to team events and community initiatives—that make work more rewarding every day.").
- "Hiring Process" — "The process typically takes between two and four weeks, depending on the role." Langkah: "01/ INTERVIEW WITH TALENT LEAD", "02/ TECHNICAL ASSIGNMENT", "03/ INTERVIEW WITH HIRING MANAGER", "04/ INTERVIEW WITH CEO". Label kategori di area ini: "AI / INFRA", "RESEARCH", "DATA SCIENCE", "BD & GTM".
- "Current Openings" — 6 lowongan, masing-masing dengan kontrol "APPLY" (tidak diklik): "Senior AI Data Scientist" — "DATA SCIENCE" — "UNITED STATES"; "Senior AI Data Scientist" — "DATA SCIENCE" — "REMOTE"; "Senior Full Stack AI Engineer" — "ENGINEERING" — "UNITED STATES"; "Senior Full Stack AI Engineer" — "ENGINEERING" — "REMOTE"; "Solutions Architect - AI" — "BUSINESS" — "UNITED STATES"; "Solutions Architect - AI" — "BUSINESS" — "REMOTE". Filter di atas daftar: "DATA SCIENCE", "ENGINEERING", "BUSINESS". Tanpa gaji.
- Band CTA + footer.

### /pricing — 404 (TANPA H1)
- Heading terlihat (level 2): "404: Page Not Found".
- Copy: "The page you're seeking seems to have been misplaced." dan "At Ledgerly Plus, we strive to bring structure and clarity, even when things appear chaotic." + tombol "CONTACT US".
- Diikuti band CTA + footer. Tidak ada harga, plan, atau paket di URL ini.

### /contact — redirect ke homepage
- https://ledgerlyplus.example mengarah ke https://ledgerlyplus.example (homepage, H1 "Clarity Through Ledgerly Plus"). Tidak ada halaman contact, form, email, atau telepon di URL ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky + berubah navy gelap ke putih | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll; latar berubah dari navy gelap (di atas hero) menjadi putih/terang (di atas section terang) | 500ms (transition-colors, class inline header) | Terverifikasi |
| 2 | Hero particle field bergerak | Load / waktu | Latar hero berupa medan partikel gelap berbentuk atom biru/cyan yang visibel bergeser antar screenshot | Tidak ditiming | Terverifikasi |
| 3 | H1 "Clarity Through Ledgerly Plus" muncul setelah delay (reveal) | Load | H1 TIDAK terbaca di screenshot pertama setelah load maupun reload; baru terlihat di pengamatan ulang setelah jeda (reveal effect, timing tidak terukur) | Tidak ditiming | Terverifikasi |
| 4 | Statistik counter rolling-digit | Scroll | Angka "5,000,000,000,000" terlihat sebagai counter digit berputar (mid-roll, sebagian digit terpotong/bertumpuk di screenshot pertama) | 5 detik, ease-out / cubic-bezier(.45,1.45,.8,1), infinite (animation-numbers; digit sederhana 0,5 detik) | Terverifikasi |
| 5 | Heading atas /about dan /careers muncul setelah delay | Load | Heading atas di /about dan /careers juga tidak langsung terlihat di screenshot pertama, baru muncul di pengamatan ulang | Tidak ditiming | Terverifikasi |
| 6 | FAQ kedua dan ketiga terbuka saat diklik | Klik | Dua pertanyaan FAQ collapsed TIDAK diklik — jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Menu RESOURCES dan COMPANY terbuka | Klik | Menu header TIDAK dibuka — isinya tidak terverifikasi | 0,15 detik ease-out (popoverIn/dialogIn), tutup 0,1 detik ease-in (popoverOut/dialogOut) | BELUM terverifikasi |
| 8 | SEARCH dan CATEGORY di /research memfilter artikel | Klik / ketik | Kontrol TIDAK dipakai — hasil filternya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol APPLY di lowongan /careers | Klik | Tombol APPLY TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat di load pertama, reload, maupun kelima tab sub-path | Tidak ada | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent yang muncul di halaman mana pun | Tidak ada | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Header sticky; latar berubah navy gelap → putih/terang saat scroll (terverifikasi).
- Hero particle field bergerak terus-menerus (terverifikasi; durasi tidak diukur).
- Heading atas (homepage, /about, /careers) muncul setelah delay — reveal effect (terverifikasi; timing tidak terukur).
- Statistik homepage berupa rolling-digit counter (terverifikasi mid-roll).
- FAQ: pertanyaan pertama tampil terbuka; dua lainnya collapsed dengan tombol "Expand answer" (tidak diklik).
- Menu header "RESOURCES" dan "COMPANY" tampil sebagai tombol collapsed (isi tidak terverifikasi).
- Kontrol "SEARCH" dan dropdown "CATEGORY" di /research tidak dipakai.
- Kontrol "APPLY" di tiap lowongan tidak diklik.
- Tidak ada loader, cookie dialog, atau pop-up.

## §9. ALUR

- Tidak ada form, keranjang, checkout, atau alur multi-langkah yang teramati. Tombol "GET STARTED" dan "CONTACT US" tidak diklik; tujuannya tidak terverifikasi.

## §10. RESPONSIF

- Hanya desktop ~1920×1000 yang diamati. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada announcement bar.
- Tidak ada harga/plan di situs ini (/pricing adalah 404).
- Tidak ada halaman contact mandiri (/contact redirect ke homepage).
- Tidak ada halaman blog mandiri (/blog redirect ke /research).
- Tidak ada loader, cookie dialog, pop-up, atau modal.
- Tidak ada alamat, email, atau nomor telepon di halaman mana pun yang diamati.
- Tidak ada quote pelanggan di section "Our Customers" (hanya logo wordmark).
- Tidak ada gaji di lowongan /careers.

## §12. YANG BELUM PASTI

- Bentuk akhir (settled) statistik homepage: counter terlihat mid-roll; label "TRILLION" ada di page text tapi tidak terlihat jelas sebagai label di screenshot — replika memakai angka + caption "in transactions processed" + anotasi.
- Timing reveal H1 dan heading atas /about dan /careers tidak terukur.
- Jawaban 2 FAQ collapsed, isi menu header, hasil filter SEARCH/CATEGORY, dan tujuan tombol APPLY/GET STARTED/CONTACT US tidak terverifikasi (kontrol tidak diklik).
- Copy di bawah fold /about, /research, dan /careers selain yang tercantum di §7 hanya tercakup dari page text, bukan scroll visual langkah demi langkah.
- Isi gambar (logo pelanggan, cover artikel, foto tim, ikon kartu) hanya terlihat sebagai wordmark/gambar render; tidak dibuka atau diperbesar.
