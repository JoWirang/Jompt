# Spesifikasi Replika — PulseGrid East (#90)

- **URL:** https://pulsegrideast.example
- **JENIS SITUS:** Company profile / landing page + multi-halaman (fintech / API-first bank)
- **Tanggal observasi:** 26 Nov 2026 (observasi live Agot; desktop, viewport 1919×998)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 18 (`inspeksi-visual-batch18-2026-11-26.md`), bagian PulseGrid East. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** PulseGrid East
- **URL:** https://pulsegrideast.example
- **Judul homepage:** "Banking for ambitious technology companies — PulseGrid East"
- **JENIS SITUS:** Company profile / landing page + multi-halaman — API-first bank untuk perusahaan teknologi
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; tidak ada harga live, stok, atau feed dinamis yang teramati. Bahasa: Inggris. Mode gelap/terang: tidak tercatat.
- **Harga langganan:** TIDAK ADA harga langganan bulanan/tahunan di halaman mana pun yang teramati. Halaman Fees hanya berisi fee per transaksi/cek/kartu (lihat §7, halaman Fees). Jangan karang harga langganan.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://pulsegrideast.example | logo / home |
| Fees (tujuan link "Pricing") | https://pulsegrideast.example (redirect dari /pricing) | header "Pricing", footer "Pricing" |
| Contact us | https://pulsegrideast.example | footer "Contact us"; tombol "Contact us" / "Contact sales" di berbagai halaman |
| Updates (indeks blog) | https://pulsegrideast.example (redirect dari /blog) | header "Updates", footer "Updates" |
| Customers | https://pulsegrideast.example | header "Customers" |
| Products — ACH | https://pulsegrideast.example | menu Products "ACH" |
| Solutions — Bill pay | https://pulsegrideast.example | menu Solutions "Bill pay" |
| 404 (Page not found) | dipakai untuk /about dan /careers | URL langsung (tidak ada tautan About/Careers di header/footer) |

- **TIDAK ADA halaman pricing terpisah:** link "Pricing" menuju /fees. JANGAN buat pricing.html.
- **TIDAK ADA halaman About/Careers:** /about dan /careers = 404. JANGAN buat about.html / careers.html — link About menuju not-found.html; tidak ada link Careers di header/footer.
- **TIDAK ADA blog mandiri:** /blog redirect ke /updates. JANGAN buat blog.html.
- **Halaman produk lain (tidak dibuka):** Bank accounts, Cards, Checks, FedNow, Real-Time Payments, Wires, Push-to-Card — tautan menuju products-placeholder.html (satu halaman placeholder jujur, konsisten di semua tautan).
- **Halaman solusi lain (tidak dibuka):** Payroll, Wallets, Embedded lending, Fund administration, Sponsor banking / Vertical SaaS — tautan menuju products-placeholder.html.
- **Halaman yang tidak dibuka / tidak terverifikasi:** Documentation (/documentation — link terverifikasi di menu, isinya tidak dibuka), API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn, cerita Updates/Customer individual, link fee/interest partner di halaman Fees. Halaman-halaman itu hanya dicatat namanya/URL-nya dari menu/footer; isinya tidak tercatat. Documentation, API reference, Changelog, Status direplika sebagai link berlabel "#" dengan catatan di spesifikasi ini (jangan buat halaman dokumentasi karangan).
- **Halaman utama yang direplika:** index (homepage), fees, contact, updates, customers, products-ach, solutions-bill-pay, not-found, products-placeholder.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama semua halaman |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu gelap (tombol gelap) | #1A1A1A | tombol "Sign up" header, tombol gelap |
| Abu-abu muda (panel) | #F5F5F7 | panel diagram/kode, kartu |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Biru gelap / navy (footer gelap) | #0A1622 | latar footer gelap |
| Hijau (status) | #16A34A | titik hijau "Status" di menu Developers |
| Biru tautan | #2563EB | tautan (perkiraan visual, tidak tercatat persis) |

- Tema keseluruhan: putih/terang, teks hitam, tombol gelap, footer gelap.
- Warna aksen persis tidak tercatat — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage:** "Banking for ambitious technology companies. Build great financial products with an API-first bank." — besar, rata kiri (teramati).
- **H1 Fees:** "PulseGrid East Technology Fees". **H1 Contact:** "Contact us". **H1 Customers:** "Built on PulseGrid East". **H1 ACH:** "Full control over FedACH". **H1 Bill pay:** "Scalable bill pay infrastructure". **H1 404:** "Page not found".
- **Alignment:** umumnya rata kiri.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (nilai persis tidak tercatat — tidak tercatat), padding sisi, jarak antar-section.
- Garis pemisah tipis antar-section; radius sudut kecil pada kartu/panel (nilai persis tidak tercatat).
- Header satu baris: logo kiri, menu tengah, tombol Sign in / Sign up kanan.
- Footer gelap, multi-kolom.
- Layout mobile/tablet tidak terverifikasi (hanya desktop 1919×998).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Banner atas (link "Introducing PulseGrid East Bank, Member FDIC")
2. Header/nav
3. Hero — heading + tombol "Contact sales" / "Sign up" (tidak ada paragraf subtext terpisah)
4. "Companies building on PulseGrid East" — logo perusahaan + link cerita + statistik
5. "Comprehensive infrastructure to move, store, and lend money." — sub-heading payment rails + tombol rail + contoh kode
6. Testimoni Ramp
7. "Our team comes from Stripe, Visa, and US government agencies…"
8. "Everything we learned running payments at scale drives PulseGrid East's architecture…"
9. "Trusted by companies of all shapes…"
10. "Announcing PulseGrid East Bank, Member FDIC" — teks + gambar ber-caption
11. "Latest updates" — 4 entri terbaru + link "Read more"
12. Footer (gelap)

### Fees (fees.html)
1. Banner atas + header/nav (sama seperti homepage)
2. H1 "PulseGrid East Technology Fees" + intro (terpotong) + "Contact us for details."
3. "Monthly fees" — teks bahwa fee bulanan bervariasi per use case; tidak ada jumlah
4. Daftar fee lengkap per kategori (lihat §7)
5. Footnote ¹
6. Link: "View First Internet Bank partner fees and interest", "View PulseGrid East Bank interest", "Save a copy of this page"
7. Footer (gelap)

### Contact (contact.html)
1. Banner atas + header/nav
2. H1 "Contact us" + teks intro + email hello@pulsegrideast.example + link Documentation, API Reference, "Looking for information on a transfer you received?"
3. Form (lihat §7) + "This site is protected by reCAPTCHA."
4. Footer (gelap)

### Updates (updates.html)
1. Banner atas + header/nav
2. Unggulan: "Announcing PulseGrid East Bank" dan "No Abstractions: an PulseGrid East API design principle"
3. Heading "All updates" + filter All / Product updates / Customer stories / Articles + link RSS feed
4. Daftar entri bertanggal (lihat §7)
5. Footer (gelap)

### Customers (customers.html)
1. Banner atas + header/nav
2. H1 "Built on PulseGrid East"
3. 8 kartu cerita: Ramp, Coast, Tekion, Vantaca, Check, Ascend, CapitalOS, "Read more from PulseGrid East"
4. Footer (gelap)

### Products — ACH (products-ach.html)
1. Banner atas + header/nav
2. H1 "Full control over FedACH" + subtext + tombol "Contact us" / "Read the docs"
3. Daftar fitur (8 item)
4. Section "Stable and reliable", "Complete control", "Bare metal APIs", "Operator workflows", "FedACH for developers"
5. Contoh kode (lihat §7)
6. Footer (gelap)

### Solutions — Bill pay (solutions-bill-pay.html)
1. Banner atas + header/nav
2. H1 "Scalable bill pay infrastructure" + subtext + tombol "Contact us"
3. Section "Granular network details", "Fast by default, instant when you need it", "Built-in reconciliation", "Easy exception handling"
4. Kutipan Ramp
5. "Banking for builders / Everything you need and nothing you don't" + Sign up / Contact Sales
6. Grid produk (8 item)
7. Footer (gelap)

### 404 (not-found.html)
1. Banner atas + header/nav
2. H1 "Page not found" + teks + link kembali ke homepage + hello@pulsegrideast.example
3. Footer (gelap)

## 7. PER SECTION

### 7.1 Banner atas (semua halaman)
- Link: "Introducing PulseGrid East Bank, Member FDIC".

### 7.2 Header / navigasi (semua halaman)
- Logo PulseGrid East (home).
- Menu: Products (tombol/menu), Solutions (tombol/menu), Developers (tombol/menu), Pricing, Customers, Updates, Sign in, Sign up (tombol gelap).
- Menu Products (dibuka dengan klik tombol): ACH "Full control over FedACH", Checks, FedNow, Real-Time Payments, Push-to-Card "Instant payments to billions of cards", Wires "Plug directly into Fedwire", Bank Accounts, Cards.
- Menu Solutions: Bill pay, Payroll, Wallets, Embedded lending, Fund administration, Vertical SaaS.
- Menu Developers: Documentation "Learn about PulseGrid East and the underlying financial networks" (dengan ACH, Wires, Checks, Real-Time Payments, FedNow, Cards, Accounts), API Reference, Changelog, Status (titik hijau).
- Link "Pricing" menuju fees.html. "Sign in" / "Sign up" — apa pun di baliknya tidak tercatat; replika sebagai tautan "#" berlabel.

### 7.3 Homepage — Hero
- Heading: "Banking for ambitious technology companies. Build great financial products with an API-first bank."
- Tombol: "Contact sales" dan "Sign up".
- Tidak ada paragraf subtext terpisah di bawah heading hero.

### 7.4 Homepage — "Companies building on PulseGrid East"
- Logo: Gusto, Check, AtoB, Ramp, Coast, Vantaca, Tekion, AngelList, EliseAI (baris logo statis; logo direplika sebagai teks berlabel, bukan gambar asli).
- Link: "Read Check's story", "Read Ramp's story", "Read Coast's story", "Read Vantaca's story".
- Statistik: "$500B+ annualized transaction volume", "99.9999% historical uptime", "9M+ API calls per day" (teks statis, bukan counter animasi).

### 7.5 Homepage — "Comprehensive infrastructure to move, store, and lend money."
- Sub-teks: "PulseGrid East supports industry-leading companies processing billions of dollars a day."
- Sub-heading: "Bare metal payments on every US rail" — tombol rail: Show the ACH / Wires / FedNow / Real-Time Payments / Checks / Push-to-card / Swift / Blockchain example. Klik tombol mengganti contoh kode yang ditampilkan (switch interaktif; contoh kode untuk rail selain ACH boleh placeholder berlabel "tidak tercatat").
- Sub-heading lain: "Full stack card issuing", "Flexibly-titled bank accounts", "Modular compliance", "Tailored loan programs".
- Contoh/diagram transaksi kartu (contoh ilustratif, bukan harga — beri label contoh): "$25,000.00" dan "$412.86 · GEARHEAD PARTS SUPPLY".
- Seri chart (contoh/ilustrasi, bukan harga — beri label contoh): $48,000 / $61K, $85,000 / $112K, $62,000 / $88K, $35,000 / $47K, $54,000 / $71K, $29,000 / $39K, $71,000 / $95K, $43,000 / $58K.

### 7.6 Homepage — Testimoni Ramp
- Kutipan: "PulseGrid East has been a critical partner in helping us launch a product that feels as modern and intuitive…" — Nik Koblov, Head of Engineering.
- Teks: "Ramp processes millions of bill payments with PulseGrid East".

### 7.7 Homepage — Tim
- Teks: "Our team comes from Stripe, Visa, and US government agencies. The people in your Slack channel are the engineers who built the system."
- Kutipan Tekion oleh Jamie Fox, Fintech GM di Tekion.
- Link: "Read about our approach to support".

### 7.8 Homepage — Arsitektur
- Teks: "Everything we learned running payments at scale drives PulseGrid East's architecture. We built a modern bank, from scratch, on top of the Federal Reserve."
- Link: "Read the docs", "Read about our core technology", "Read about our approach to reliability", "Read about our design philosophy".
- Sub-heading: "Composable primitives let you build exactly what your customers need." (kutipan Karat, Will Kim, CEO di Karat), "Hardened infrastructure so you can ship your integration and stop thinking about it." (kutipan Ascend, Praveen Chekuri, Co-Founder & Co-CEO di Ascend), "Transparent APIs let you access all the network data behind every transaction." (kutipan Vantaca, John Moore, Vice President di Vantaca).
- Diagram ditampilkan untuk aliran dana, leased lines redundan, dan siklus hidup transfer — replika sebagai panel diagram berlabel.

### 7.9 Homepage — "Trusted by companies of all shapes."
- Teks: "Trusted by companies of all shapes. Sophisticated platforms rely on PulseGrid East for bare-metal banking."
- "Transparency and control for horizontal platforms." (studi kasus Check; Andrew Brown, CEO; "Check processes billions in payroll with PulseGrid East") dan "The banking backbone for vertical fintechs."

### 7.10 Homepage — "Announcing PulseGrid East Bank, Member FDIC"
- Teks: "An API-first bank built for flexibility, reliability, and transparency. Move fast and scale financial products with a true banking partner."
- Link: "Read the announcement".
- Gambar ber-caption: "Watercolor painting of Mount Rainier at sunrise" — replika sebagai panel placeholder berlabel dengan caption verbatim.

### 7.11 Homepage — "Latest updates"
- Entri: 15 Nov 2026 "Welcoming Martin del Rosario to PulseGrid East", 15 Nov 2026 "Coast Bill Pay runs on PulseGrid East", 7 Okt 2026 "PulseGrid East adds real-time merchant data from Spade to card transactions", 5 Okt 2026 "Code as schema: how we generate the PulseGrid East API".
- Link: "Read more".

### 7.12 Footer (gelap, semua halaman)
- Logo PulseGrid East.
- Products — ACH, Bank accounts, Cards, Checks, FedNow, Real-Time Payments, Wires.
- Developers — Documentation, API reference, Changelog, Status.
- Solutions — Bill pay, Payroll, Wallets, Embedded lending, Fund administration, Sponsor banking.
- Company — Pricing, Updates, Contact us, LinkedIn, Privacy, Security, Terms.
- Teks legal: "Banking products and services are offered by PulseGrid East Bank, Grasshopper Bank, N.A., First Internet Bank of Indiana, or Core Bank (each, a Member FDIC bank and a 'Partner Bank'). Technology services are provided by PulseGrid East Technologies, Inc., a non-bank. Where applicable, Visa® cards are issued by the applicable Partner Bank pursuant to a license from Visa U.S.A. Inc. Eligible deposits held at a Partner Bank are insured by the FDIC up to the standard maximum deposit insurance amount. FDIC insurance protects against the failure of an insured bank only."
- Baris copyright: TIDAK TERCATAT — tidak ada baris © / tahun yang terlihat di footer saat dirender; JANGAN tambahkan baris copyright.
- Detail kontak di footer: tidak tercatat — tidak ada alamat pos, telepon, atau email yang ditampilkan di footer; hello@pulsegrideast.example hanya muncul di halaman 404.
- Tautan footer yang halamannya tidak dibuka (Documentation, API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn): replika sebagai link berlabel "#" dengan catatan di spesifikasi ini. Link "Pricing" menuju fees.html. Link "Updates" menuju updates.html. Link "Contact us" menuju contact.html.

### 7.13 Halaman Fees (fees.html)
- Judul: "Fees — PulseGrid East". H1: "PulseGrid East Technology Fees".
- Intro (terpotong di tampilan): "If you're a financial technology platform moving funds for your customers, or you have large corpora…" + "Contact us for details."
- "Monthly fees — Monthly fees for users building on PulseGrid East vary by use case" — tidak ada jumlah langganan bulanan yang diberikan; jangan dikarang.
- TIDAK ada matriks plan tahunan/bulanan, tidak ada tier, tidak ada mata uang selain $ (simbol mata uang lain tidak disebut di halaman).
- Daftar fee lengkap, persis seperti ditampilkan:
  - **ACH processing** — Same-day ACH origination $2.00 / transaction; Next-day ACH origination $0.50 / transaction; ACH returns $5.00 / transaction; Unauthorized returns¹ $15.00 / transaction; Late return request processing $25.00 / transaction.
  - **Wire processing** — Wire origination $15.00 / transaction; Wire drawdown origination $15.00 / transaction.
  - **Check issuing** — Printing and mailing fulfilled by PulseGrid East $3.00 / check; Additional pages $1.00 / page; Printing and mailing fulfilled by a third party — Contact Sales; Overnight shipping — Contact Sales; Checkbooks (Three-ring binder checkbook) — Contact Sales.
  - **Check deposit** — Remote deposit capture — Contact Sales; Lockbox addresses $20.00 / address / month; Lockbox check deposits $5.00 / check; Check returns $10.00 / check.
  - **Card processing** — Virtual card creation $0.25 / card; Card disputes $15.00 / dispute; Card enrichment $0.02 / authorization; Physical card creation — First 5 free, then Contact Sales; Additional card services — Contact Sales.
  - **Real-Time Payments processing** — RTP origination $2.50 / transaction; Request for payments origination — Contact Sales.
  - **FedNow processing** — FedNow origination $2.50 / transaction.
  - **Extended deposit insurance through IntraFi** — Contact Sales.
  - **Account Numbers** — Account number creation — First 10 free, then Contact Sales.
  - **Hold harmless letters** — Hold harmless letter submissions $40.00 / letter.
- Footnote: "¹ Unauthorized ACH returns include Return Reason Codes R05, R07, R10, R11, R29, and R51."
- Link di bawah: "View First Internet Bank partner fees and interest", "View PulseGrid East Bank interest", "Save a copy of this page" (replika sebagai link berlabel; "Save a copy" tidak perlu berfungsi).

### 7.14 Halaman Contact (contact.html)
- Judul: "Contact us — PulseGrid East". H1: "Contact us".
- Teks: "Sign up with PulseGrid East and start moving funds today. For questions about building an integration, please provide details about your business and we'll get back to you shortly. You can also email us directly at hello@pulsegrideast.example" plus link Documentation, API Reference, "Looking for information on a transfer you received?"
- Field form (hanya diamati, tidak diisi): First Name, Last Name, Work email (name@example.com), Company website (example.com), "Tell us what you'd like to build" (textarea, 0/2,000), "Are you moving your own money or your customers' money?" (My own money / My customers' money), "Who are your customers?" (checkbox Businesses, Consumers), "Are your customers based in the United States?" (Yes / No / A mix), "Where are you in your company lifecycle?" (Pre-funding / bootstrapped, Under $10M raised, Over $10M raised, Public), "Do you plan to run your own compliance program?" (Yes / No / Not sure / I don't want to but would consider it), "How did you hear about us?", tombol Submit, dan "This site is protected by reCAPTCHA."
- Form non-fungsional di replika (tidak dikirim).

### 7.15 Halaman Updates (updates.html)
- Judul: "Updates — PulseGrid East" (redirect dari /blog).
- Unggulan: "Announcing PulseGrid East Bank" dan "No Abstractions: an PulseGrid East API design principle".
- Heading: "All updates". Filter: All / Product updates / Customer stories / Articles. Link RSS feed.
- Entri terverifikasi (judul yang tidak tercatat diberi label jujur):
  - 15 Nov 2026 — "Welcoming Martin del Rosario to PulseGrid East"
  - 15 Nov 2026 — "Coast Bill Pay runs on PulseGrid East"
  - 7 Okt 2026 — "PulseGrid East adds real-time merchant data from Spade to card transactions"
  - 5 Okt 2026 — "Code as schema: how we generate the PulseGrid East API"
  - 1 Okt 2026 — Tekion (judul tidak tercatat)
  - 12 Sep 2026 — judul tidak tercatat
  - 2 Sep 2026 — judul tidak tercatat
  - 29 Jul 2026 — judul tidak tercatat
  - Entri lain (sampai Newsletter Q2 2022) tidak tercatat.
- Filter tidak diklik saat observasi; di replika filter hanya mengganti status aktif visual (lihat §8A baris 3).

### 7.16 Halaman Customers (customers.html)
- Judul: "Customers — PulseGrid East". H1: "Built on PulseGrid East".
- 8 kartu cerita: Ramp, Coast, Tekion, Vantaca, Check, Ascend, CapitalOS, plus "Read more from PulseGrid East".
- Isi cerita individual tidak dibuka — replika kartu nama + placeholder jujur untuk isi cerita.
- Jumlah hanya terlihat di dalam gambar kartu cerita — mis. kartu Ramp, Vantaca "$350.00", Ascend "$85.50/mo" dan "$102,029" (contoh ilustratif, bukan harga — beri label contoh).

### 7.17 Halaman Products — ACH (products-ach.html)
- Judul: "ACH Payments — PulseGrid East". H1: "Full control over FedACH".
- Subtext: "Originate ACH credits and debits, track and initiate returns, and store frequently accessed details."
- Tombol: "Contact us", "Read the docs".
- Fitur: Same-day by default, Flexible account numbers, Faster access to funds, Transparent funds availability, Passthrough codes, Correlated returns, Stable company identifiers, Saved counterparties.
- Section: "Stable and reliable", "Complete control", "Bare metal APIs", "Operator workflows", "FedACH for developers" (Create a transfer / Initiate a return / Reject an inbound transfer / Save a frequently accessed account).
- Contoh kode: `await PulseGrid East.achTransfers.create({account_id:'account_in71c4amph0vgo2qllky', amount:1000, currency:'U…` (jumlah contoh, bukan harga — tulis contoh kode dengan amount:1000 dan catatan contoh).

### 7.18 Halaman Solutions — Bill pay (solutions-bill-pay.html)
- Judul: "Bill pay — PulseGrid East". H1: "Scalable bill pay infrastructure".
- Subtext: "Manage payments with unmatched flexibility and control. Programmatically fund, disburse, and reconcile your payment flows effortlessly."
- Tombol: "Contact us".
- Section: "Granular network details", "Fast by default, instant when you need it", "Built-in reconciliation", "Easy exception handling".
- Kutipan Ramp (teks lengkap tidak tercatat — replika dengan label jujur).
- "Banking for builders / Everything you need and nothing you don't" dengan Sign up / Contact Sales.
- Grid produk: ACH Payments, Bank Accounts, Cards, Checks, Wires, Real-Time Payments, FedNow, Push-to-Card.

### 7.19 Halaman 404 (not-found.html)
- Judul: "Page Not Found — PulseGrid East". H1: "Page not found".
- Teks: "Sorry, the page you were looking for is not here. Return to the home page or let us know if we can help at hello@pulsegrideast.example."

## 8. KOMPONEN & INTERAKSI

- Menu dropdown header (Products/Solutions/Developers): terbuka saat diklik, bukan modal.
- Tombol payment-rail (8 tombol): klik mengganti contoh kode yang ditampilkan (switch interaktif; contoh kode rail selain ACH placeholder berlabel "tidak tercatat").
- Filter Updates (All / Product updates / Customer stories / Articles): tidak diklik saat observasi; di replika hanya status aktif visual.
- Form Contact: field lengkap (lihat §7.14); tidak diisi/dikirim saat observasi; di replika tidak dikirim.
- Link "Save a copy of this page" (Fees): tidak diklik; replika sebagai link berlabel, tidak perlu berfungsi.
- Link Documentation / API Reference / Changelog / Status / Privacy / Security / Terms / LinkedIn: tidak dibuka; replika sebagai link berlabel "#".
- Sign in / Sign up: apa pun di baliknya tidak tercatat; replika sebagai tautan "#".
- Harga: tulis "$" saja. TIDAK ADA harga langganan bulanan/tahunan di halaman mana pun.
- Loader: TIDAK terlihat — jangan buat preloader.
- Cookie banner: TIDAK ada — jangan buat.
- Video: TIDAK ada elemen `<video>` yang teramati — jangan buat tag video.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi yang teramati. Baris logo perusahaan statis; angka $500B+ / 99.9999% / 9M+ adalah teks statis.
- Efek hover, efek scroll, dan gerakan apa pun pada kontrol yang tidak diklik tidak tercatat — tidak diuji.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tombol payment-rail mengganti contoh kode yang ditampilkan | Klik tombol rail (Show the ACH / Wires / FedNow / Real-Time Payments / Checks / Push-to-card / Swift / Blockchain example) | Contoh kode yang ditampilkan berganti sesuai rail yang dipilih | tidak tercatat | V |
| 2 | Menu dropdown header Products / Solutions / Developers terbuka | Klik tombol menu | Menu dropdown terbuka menampilkan isi menu | tidak tercatat | V |
| 3 | Filter Updates (All / Product updates / Customer stories / Articles) | Klik filter | Mengubah daftar entri yang ditampilkan | tidak tercatat | B |
| 4 | Tombol payment-rail selain tampilan default — contoh kode rail lain | Klik tombol rail selain ACH | Menampilkan contoh kode rail tersebut | tidak tercatat | B |
| 5 | Link "Save a copy of this page" (Fees) | Klik link | Menyimpan salinan halaman | tidak tercatat | B |
| 6 | Sign in / Sign up — alur di balik tombol | Klik "Sign in" / "Sign up" | Membuka alur sign in / sign up | tidak tercatat | B |
| 7 | Efek hover / efek scroll pada kontrol yang tidak diklik | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 9 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang teramati; angka $500B+ / 99.9999% / 9M+ adalah teks statis | 54.04 detik, linear, infinite (hero logo marquee — lihat section) | X |
| 10 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi yang teramati | tidak tercatat | X |
| 11 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang teramati | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Fees (via "Pricing") / Contact / Updates / Customers / Products ACH / Solutions Bill pay / 404 untuk /about dan /careers.
- **Payment rails (homepage):** klik tombol rail → contoh kode yang ditampilkan berganti.
- **Menu header:** klik Products / Solutions / Developers → dropdown terbuka → klik item menu → halaman tujuan (atau placeholder untuk halaman yang tidak dibuka).
- **Form Contact:** isi field → klik Submit — tidak diisi/dikirim saat observasi; di replika tidak dikirim.
- **Filter Updates:** klik filter → daftar berubah (tidak diklik saat observasi).
- Tidak ada alur keranjang/checkout/pembelian.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing terpisah (Pricing redirect ke /fees); tidak ada matriks plan tahunan/bulanan, tidak ada tier, tidak ada harga langganan.
- Tidak ada halaman About, Careers, atau blog mandiri (About/Careers = 404; blog redirect ke Updates).
- Tidak ada paragraf subtext terpisah di bawah heading hero homepage.
- Tidak ada baris copyright di footer (tidak tercatat; jangan tambahkan).
- Tidak ada alamat pos, telepon, atau email di footer.
- Tidak ada loader/preloader.
- Tidak ada banner cookie/consent, pop-up, atau modal.
- Tidak ada elemen `<video>`, autoplay, atau tombol play.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi.
- Tidak ada harga langganan bulanan/tahunan di halaman mana pun.

## 12. YANG BELUM PASTI

- Teks terpotong: kalimat intro Fees ("…large corpora…"), beberapa paragraf homepage/ACH/Bill-pay yang ditampilkan terpotong di tampilan browser dan diringkas di laporan, bukan dikutip penuh.
- Kutipan lengkap Ramp (Bill pay), Tekion, Karat, Ascend, Vantaca — hanya sebagian yang tercatat verbatim di laporan.
- Layout mobile/tablet.
- Apa pun di balik Sign in / Sign up.
- Halaman/link yang tidak dibuka: semua halaman produk kecuali ACH, semua halaman solusi kecuali Bill pay, Documentation, API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn, cerita Updates/Customer individual, link fee/interest partner di halaman Fees.
- Kontrol yang tidak diklik: "Save a copy of this page", tombol contoh payment-rail selain tampilan default, filter Updates.
- Durasi persis untuk animasi/loading apa pun.
- Apakah cookie banner muncul pada kunjungan berikutnya atau di region/browser lain.
- Nama font persis; hex persis; lebar container persis; ukuran font/line-height persis.
- Isi di balik gambar/diagram (aliran dana, leased lines redundan, siklus hidup transfer, gambar kartu cerita Customers) — hanya deskripsi singkat yang tercatat.
