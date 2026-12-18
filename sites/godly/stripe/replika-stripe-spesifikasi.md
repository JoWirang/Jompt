# SPESIFIKASI REPLIKA — Stripe (harborvaultnine.example)
# URL: https://harborvaultnine.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — infrastruktur finansial / payment infrastructure)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (independent design-system analyses of harborvaultnine.example), BUKAN dari Stripe dan BUKAN dari observasi visual.
# Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/11-stripe/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md §10 (Fase 0).
# CATATAN OVERLAP: ini situs marketing harborvaultnine.example — BERBEDA dengan layar Dashboard Radar di
# mobbin/11-stripe. Bukan duplikat; konten dashboard TIDAK dicampur ke dalam replika ini.
# PENTING: entri galeri Godly mengkurasi Stripe dari feed Godly (filter font Soehne, crawl Jan 2026);
# detail page Godly tidak bisa dibuka 22 Nov 2026 (fetch timed out); Godly kini redirect ke Recent
# (recent.design). Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru). Semua konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Stripe
- URL: https://harborvaultnine.example
- JENIS SITUS: Company profile / landing page — situs marketing/landing SaaS Stripe, "infrastruktur finansial" (financial infrastructure): pembayaran, perbankan bisnis, dan model pendapatan kustom. Dashboard Stripe yang sebenarnya ada di balik login ("Sign in" / Dashboard) dan bukan bagian dari landing site publik.
- Pembuat: Stripe, Inc.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage + dua halaman anak (/pricing, /payments) di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://harborvaultnine.example
- Header (terverifikasi di Fase 0): Products, Solutions, Developers, Resources, Pricing; "Sign in" di header dan footer, plus sign-in Dashboard — tidak dimasuki.
  - Isi dropdown/mega-menu tiap item header TIDAK tercatat di kedua sumber — lihat section 12.
  - Label "Contact sales" / "Start now" disebut catatan Tole sebagai kemungkinan label nav, dengan catatan eksplisit "exact labels were not fully captured in the text fetch" — TIDAK terverifikasi, TIDAK dibangun — lihat section 12.
- Footer (7 kolom, heading + daftar tautan terverifikasi di Fase 0):
  - Products and pricing: Pricing, Atlas, Authorization Boost, Billing, Capital, Checkout, Climate, Connect, Crypto, Data Pipeline, Elements, Financial Connections, Global Payouts, Identity, Invoicing, Issuing, Link, Managed Payments, Payment links, Payment methods, Payments, Radar, Revenue Recognition, Stripe Sigma, Subscriptions, Tax, Terminal, Treasury, Usage-based billing.
  - Solutions: Enterprises, Startups, Agentic commerce, Crypto, Ecommerce, Embedded finance, Finance automation, Global businesses, In-app payments, Marketplaces, Money management, Platforms, SaaS, AI companies, Creator economy, Fintech, Gaming, Hospitality, travel, and leisure, Insurance, Media and entertainment, Nonprofits, Professional services, Public sector, Retail.
  - Developers: Documentation, API reference, API status, API changelog, Libraries and SDKs, Stripe Projects, Developer blog.
  - Integrations and custom solutions: Stripe App Marketplace, Stripe Partner ecosystem, Professional services.
  - Resources: Product roadmap, Guides, Customer stories, Blog, Community, Sessions annual conference, Privacy and terms, Prohibited and restricted businesses, Licenses, Sitemap, Cookie settings, Your privacy choices, More resources.
  - Company: About, Careers, Newsroom, Stripe Press, Contact sales.
  - Support: Get support, Managed support plans.
  - Pemilih negara/bahasa "United States (English)" di footer. "Sign in" di footer.
- Halaman login/paywall: "Sign in" di header dan footer, plus sign-in Dashboard — tidak dimasuki, halaman di balik login tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /payments. Pada pass ini yang dibangun: homepage + /pricing + /payments (halaman anak hanya H1 + paragraf pertama yang tercatat — lihat section 6/7).
- Sifat konten: sebagian besar konten marketing STATIS, dengan data live/dinamis: counter live "Global GDP running on Stripe: 1.75393241%" di hero dan statistik "135+ currencies", "$1.9T in payments volume processed in 2025", "99.999% historical uptime", "200M+ active subscriptions" — SEMUA nilai itu adalah SNAPSHOT 22 Nov 2026, bukan nilai live. Tidak ada video, audio, peta, atau 3D di homepage (video customer-story ditautkan dari halaman anak). Bahasa: Inggris seperti ditampilkan, dengan pemilih "United States (English)" di footer (bahasa lain tidak dibuka). Tema TERANG; tidak ada toggle gelap/terang terlihat. Banner cookie (Accept all / Reject all) dan banner pengumuman hadir — lihat section 7.1 dan 7.2.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: putih bersih — tidak ada hex yang dilaporkan; putih halaman (#ffffff) adalah perkiraan visual.
- Teks heading dan body ink: deep navy (hampir hitam-biru) — dilaporkan pihak ketiga sebagai #061b31 / #0a2540 (third-party reported).
- Aksen: satu violet-purple jenuh — dilaporkan pihak ketiga sebagai #635bff / #533afd (third-party reported) — dipakai untuk CTA, tautan, dan highlight interaktif.
- Aksen lain dalam gradient mesh hero dan imagery dekoratif: violet, biru, pink, ruby/magenta, dan oranye — ruby dilaporkan pihak ketiga sebagai #ea2261, magenta sebagai #f96bee (third-party reported). Hex biru/pink/oranye mesh TIDAK dilaporkan — perkiraan visual saja, jangan diklaim.
- Permukaan kartu/panel: pale blue-grey (abu-biru pucat) — tidak ada hex yang dilaporkan; perkiraan visual.
- Footer / momen immersive: dark indigo section — tidak ada hex yang dilaporkan; perkiraan visual (pendekatan: navy gelap yang sama dengan ink heading, lebih gelap).
- Tidak ada warna lain yang dilaporkan. Gradien mesh hanya untuk hero dan momen dekoratif.

## 4. TIPOGRAFI
- Satu keluarga custom variable font di seluruh situs, dilaporkan analisis pihak ketiga sebagai "Söhne" (sohne-var), dengan OpenType stylistic set ("ss01") dan tabular numerals untuk angka finansial — nama font ini TIDAK dinyatakan di mana pun di halaman live itu sendiri, jadi dilaporkan di sini sebagai third-party reported, bukan fakta terverifikasi di halaman.
- Display headline: weight sangat ringan (dilaporkan weight 300 — third-party reported), ukuran besar, tracking negatif ketat.
- Body copy 15–16px dengan line-height lega (per catatan Tole).
- Monospace face untuk kode dan label teknis — nama font mono TIDAK tercatat.
- Heading dalam sentence case; micro-label uppercase TIDAK dipakai.
- Jangan karang nama font lain; pengganti terdekat bila Söhne tidak tersedia: Inter (per generation prompt Tole — itu rekomendasi format lama, bukan observasi; dipakai di replika hanya sebagai fallback sistem, dicatat di laporan verifikasi).
- Radius sudut: kartu/panel membulat sedang; bayangan: soft blue-tinted multi-layer shadows yang membuat kartu terasa melayang. Divider: garis tipis.

## 5. LAYOUT UMUM
- Single column terpusat, vertical rhythm lega, narasi atas-ke-bawah: pengumuman → janji nilai → bukti (statistik) → pelanggan → layanan → platform → developer → thought leadership → footer.
- Hero dengan gradient mesh diagonal + kartu dashboard/payment UI mengambang (mockup UI produk) di atas canvas putih.
- Kartu pelanggan image-led dengan pola "Products used" yang berulang.
- Konsistensi sangat tinggi: satu keluarga tipe, satu warna aksen, satu resep bayangan, satu bahasa radius, pola tag "Products used" yang diulang di semua kartu pelanggan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — mengikuti urutan catatan Tole §3, dengan banner pengumuman mengikuti Fase 0 (lihat konflik di section 12):
1. Announcement banner (Fase 0: "OpenRouter is now part of Stripe…")
2. Header / nav (Products, Solutions, Developers, Resources, Pricing, Sign in)
3. Hero — H1 + subhead + counter live "Global GDP running on Stripe: 1.75393241%" + gradient mesh + kartu dashboard
4. Solutions intro — "Flexible solutions for every business model."
5. Stats band — "The backbone of global commerce"
6. Customer stories — "Powering businesses of all sizes."
7. Services — "Realize value faster with dedicated experts"
8. Platform benefits — "Get to market faster." / "Grow new lines of revenue." / "Manage platform risk."
9. Testimonials (Mindbody + Jobber + Substack + Lightspeed)
10. Developer infrastructure — "Reliable, extensible infrastructure for every stack."
11. Annual letter — "Businesses on Stripe generated $1.9T in 2025."
12. Publications — "Book of the week"
13. Footer — 7 kolom + pemilih "United States (English)" + footnote legal
14. Cookie banner — "Accept all" / "Reject all" (posisi di halaman tidak tercatat rinci — lihat section 12; dibangun sebagai banner bawah)
/pricing (hanya H1 + paragraf pertama tercatat):
1. Header / nav (sama)
2. H1 "Pricing built for businesses of all sizes" + paragraf pertama (paket Standard)
3. [Sisa isi halaman TIDAK tercatat — penanda]
4. Footer (sama)
/payments (hanya H1 + paragraf pertama tercatat):
1. Header / nav (sama)
2. H1 "Unified, global payments to grow your revenue" + paragraf pertama
3. [Sisa isi halaman TIDAK tercatat — penanda]
4. Footer (sama)

## 7. PER SECTION
### 7.1 Announcement banner
- Teks (verbatim, Fase 0): "OpenRouter is now part of Stripe…" — teks lengkap banner TIDAK tercatat (terpotong di ekstraksi Fase 0); JANGAN dilengkapi — lihat section 12.
- KONFLIK: catatan Tole mencatat banner "See what's next for global commerce at Sessions 2027." dengan tautan "Register now" (harborvaultnine.example). Build mengikuti Fase 0 (observasi browser live, paling baru); banner Sessions 2027 dicatat di section 12.
- Banner ini hadir di homepage; keberadaannya di /pricing dan /payments TIDAK tercatat — lihat section 12.

### 7.2 Header / nav
- Kiri: logo Stripe. Tengah: Products, Solutions, Developers, Resources, Pricing (urutan seperti tercatat di Fase 0). Kanan: "Sign in".
- Mega-menu: catatan Tole menyebut nav adalah "standard Stripe mega-menu in the rendered page" tetapi "exact labels were not fully captured" dan perilaku interaktifnya (mega-menu, hover) TIDAK teramati di browser yang dirender — isi dropdown TIDAK tercatat; di replika nav ditampilkan sebagai tautan tanpa isi dropdown (lihat laporan verifikasi).
- Perilaku header saat scroll (sticky? fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12. Catatan Tole menyebut "sticky nav with mega-menu (not fully verified in text fetch)".
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa di header.
- Label "Contact sales" / "Start now" TIDAK terverifikasi sebagai label nav — TIDAK dibangun.

### 7.3 Hero
- H1 (verbatim): "Financial infrastructure to grow your revenue."
- Subhead (verbatim — sisa pernyataan hero, berfungsi sebagai subhead): "Accept payments, handle business banking, and implement custom revenue models—from your first transaction to your billionth."
- Counter live (verbatim, SNAPSHOT 22 Nov 2026 — bukan nilai live): "Global GDP running on Stripe: 1.75393241%"
- Visual: gradient mesh (violet, biru, pink, ruby/magenta, oranye) + floating layered cards (mockup dashboard/payment UI) dengan soft blue-tinted multi-layer shadows.
- Tombol CTA di hero: TIDAK ADA yang terverifikasi di kedua sumber — tidak ada tombol yang dibangun di hero. Catatan Tole menyebut funnel menuju "Start now" / "Contact sales" tetapi label persisnya tidak tertangkap di text fetch — lihat section 12.
- Foto/gambar: photographic "parallelogram" imagery — bentuk logo Stripe yang ditemukan di adegan dunia nyata (crosswalk, etalase toko, tas pengiriman, kios koran). Satu alt text yang tercatat dari DOM fetch: "Aerial view of a street intersection where the crosswalks form a slanted parallelogram, imitating the Stripe logo."

### 7.4 Solutions intro
- Judul (verbatim): "Flexible solutions for every business model."
- Paragraf (verbatim): "Grow your business with a comprehensive set of payments and financial tools—designed to work individually or together."
- Isi kartu/solusi di bawah intro ini TIDAK tercatat rinci di kedua sumber — lihat section 12.

### 7.5 Stats band — "The backbone of global commerce"
- Judul (verbatim): "The backbone of global commerce"
- Empat statistik (verbatim; SEMUA nilai adalah SNAPSHOT 22 Nov 2026):
  - "135+ currencies and payment methods supported"
  - "$1.9T in payments volume processed in 2025"
  - "99.999% historical uptime for Stripe services"
  - "200M+ active subscriptions managed on Stripe Billing"
- Model angka: statis di teks yang ter-fetch; apakah menghitung naik saat scroll (count-up) atau odometer TIDAK terverifikasi — lihat section 12. Di replika angka ditampilkan statis (nilai snapshot).

### 7.6 Customer stories — "Powering businesses of all sizes."
- Judul (verbatim): "Powering businesses of all sizes."
- Subhead (verbatim): "Run your business on a reliable platform that adapts to your needs."
- Empat kartu image-led; tiap kartu: foto (parallelogram dunia nyata), statistik besar, daftar tag "Products used". Isi tiap kartu (verbatim):
  - Hertz: "160, countries, 11K+, locations globally" — Products used: "Payments, Terminal, Connect, Radar, and Stripe Sigma"
  - URBN: "5+ consumer brands in retailer portfolio", "700+ store locations" — Products used: "Payments, Terminal, Connect, Stripe Sigma, Radar, and Link"
  - Instacart: "600K+ shoppers", "1.8K retail partners across nearly 100K stores" — Products used: "Payments, Connect, Data Pipeline, and Issuing"
  - Le Monde: "100% of digital and print payments powered by Stripe", "Less than 3 months to implement and go live" — Products used: "Payments, Stripe Sigma, and Radar"
- Teks statistik Hertz "160, countries, 11K+, locations globally" disalin apa adanya seperti tercatat di catatan Tole (termasuk koma setelah "160,") — JANGAN "diperbaiki".
- Perilaku kartu: catatan Tole menyebut "customer accordion/cards" — apakah accordion (klik untuk buka) atau kartu statis TIDAK terverifikasi; di replika kartu ditampilkan statis (semua isi tampil sekaligus) — lihat laporan verifikasi.
- Foto pelanggan berhak cipta (dari harborvaultnine.example) TIDAK disalin mentah — replika memakai stand-in gradien dengan motif parallelogram, dicatat sebagai perbedaan.

### 7.7 Services — "Realize value faster with dedicated experts"
- Judul (verbatim): "Realize value faster with dedicated experts"
- Tiga kartu (verbatim):
  - "Professional services. Get tailored guidance from Stripe on implementation, complex integrations, or major migrations."
  - "Stripe-certified experts. Work with a Stripe consulting partner that can integrate and deploy Stripe solutions on your behalf."
  - "Support plans. Receive ongoing assistance and day-to-day support for technical questions with tiered plans based on your needs."

### 7.8 Platform benefits
- Tiga blok (verbatim):
  - "Get to market faster. Launch and scale payments products with lower operational overhead using embedded components and no-code tools."
  - "Grow new lines of revenue. Monetize platform transactions—including payments, card interchange, and financing fees."
  - "Manage platform risk. Stay ahead of global regulations with tools for compliance, credit risk, fraud prevention, and account security."
- Judul section untuk ketiga blok ini (bila ada) TIDAK tercatat — lihat section 12.

### 7.9 Testimonials
- Empat testimoni dengan headshot bulat 48px (per catatan Tole). Teks yang dibangun mengikuti FASE 0 (lihat konflik di section 12):
  - Mindbody — quote TERPOTONG seperti tercatat di Fase 0 (verbatim, JANGAN dilengkapi): "With Stripe, we have a global technology partner to help our customers—from Canadian yoga studios to…" — Kurtis Moyer, Lead Product Manager of Payments, Mindbody. Tautan "Read the story" tercatat di catatan Tole.
  - Jobber — hanya atribusi yang tercatat di Fase 0: Laura Collinson, Director of Fintech, Jobber. Teks quote TIDAK dibangun (lihat section 12 — versi lengkap ada di catatan Tole, tidak dipakai di build karena konflik sumber).
  - Substack — hanya atribusi yang tercatat di Fase 0: Seth McMillan, Engineering Manager, Substack. Teks quote TIDAK dibangun.
  - Lightspeed — hanya atribusi yang tercatat di Fase 0: Dax Dasilva, Founder and CEO, Lightspeed. Teks quote TIDAK dibangun.
- Judul section testimoni (bila ada) TIDAK tercatat — lihat section 12.

### 7.10 Developer infrastructure — "Reliable, extensible infrastructure for every stack."
- Judul (verbatim): "Reliable, extensible infrastructure for every stack."
- Subhead (verbatim): "Adapt Stripe to your business needs with flexible integration options."
- Tiga blok (verbatim):
  - "Connect to existing systems. Orchestrate payments across multiple processors, build custom workflows, and connect to third parties using APIs, partner apps, or prebuilt integrations."
  - "Scale with confidence. Handle thousands of transactions per second with consistent speed and reliability, even during peak traffic periods." — Statistik: "500M+ API requests per day", "10K+ API requests per second", "150K+ transactions per minute".
  - "Choose an integration path. With AI-powered support, rich documentation, and built-in debugging tools, you can quickly get started with the best option for your business."
- Tiga kartu jalur integrasi (verbatim):
  - "Don't code? Set up billing, take in-person payments, or share a payment link—right from the Stripe Dashboard, no code required."
  - "Use a pre-integrated platform. Browse our directory of platforms that integrate Stripe with website-building tools."
  - "Build your own integration. Use our SDKs, APIs, MCP server, and AI developer tools to build and maintain your own integration with Stripe."

### 7.11 Annual letter
- Teks (verbatim): "Businesses on Stripe generated $1.9T in 2025. Our annual letter explores the trends defining the internet economy—including steeper growth for newer businesses, faster international expansion, stablecoin progress, agentic commerce, and more."
- Tautan (verbatim): "Read the letter".
- Judul section (bila ada) TIDAK tercatat — lihat section 12.

### 7.12 Publications
- Teks (verbatim): "Book of the week — Entrepreneurship starts with ideas. For more ideas on economic progress and technological advancement, see our in-house publications"
- Judul section / tautan (bila ada) TIDAK tercatat — lihat section 12.

### 7.13 Footer
- 7 kolom dengan heading: Products and pricing, Solutions, Developers, Integrations and custom solutions, Resources, Company, Support — daftar tautan tiap kolom seperti di section 2 (verbatim, urutan seperti tercatat di Fase 0).
- Pemilih negara/bahasa (verbatim): "United States (English)".
- "Sign in" di footer.
- Footnote legal (verbatim): "Stripe Treasury includes various distinct Stripe products. See applicable product terms. Stripe is not a bank. Checking accounts are provided exclusively by Fifth Third Bank, National Association, Member FDIC. Deposits are insured through Fifth Third Bank."
- Baris copyright / tahun hak cipta TIDAK tercatat di kedua sumber — TIDAK dibangun — lihat section 12.
- Pengelompokan tautan ke 7 kolom mengikuti Fase 0; posisi logo Stripe di footer TIDAK tercatat — lihat section 12.

### 7.14 Cookie banner
- Banner cookie hadir (Fase 0). Tombol (verbatim): "Accept all" / "Reject all".
- Teks isi banner TIDAK tercatat — TIDAK dibangun (hanya kedua tombol + penanda). Perilaku banner (dismiss, dsb.) TIDAK terverifikasi — tombol di replika hanya tampilan, tanpa perilaku tambahan.
- Posisi persis banner (atas/bawah) TIDAK tercatat rinci — dibangun sebagai banner bawah; lihat section 12.

### 7.15 Halaman /pricing
- H1 (verbatim): "Pricing built for businesses of all sizes"
- Paragraf pertama (paket Standard) (verbatim): "Access a complete payments platform with simple, pay-as-you-go pricing. No setup fees, monthly fees, or hidden fees."
- Sisa isi halaman (paket lain, tabel harga, angka harga) TIDAK tercatat di kedua sumber — penanda, JANGAN dikarang.

### 7.16 Halaman /payments
- H1 (verbatim): "Unified, global payments to grow your revenue"
- Paragraf pertama (verbatim): "Accept payments online, in person, and around the world with a payments solution built for any business—from scaling startups to global enterprises."
- Sisa isi halaman TIDAK tercatat di kedua sumber — penanda, JANGAN dikarang.

## 8. KOMPONEN & INTERAKSI
- Announcement banner (atas halaman; isi lengkap tidak tercatat — lihat §12).
- Header/nav: lima tautan teks + "Sign in"; mega-menu disebut catatan Tole tetapi isi dan perilakunya TIDAK terverifikasi — di replika nav tampil tanpa dropdown berfungsi.
- Hero: gradient mesh (diamati sebagai visual statis di text fetch; apakah mesh beranimasi/drift TIDAK terverifikasi — di replika mesh statis dengan drift sangat pelan HANYA bila itu tidak mengubah teks/layout; lihat laporan verifikasi), floating dashboard cards dengan soft blue-tinted shadows, counter live "Global GDP running on Stripe: 1.75393241%" (SNAPSHOT 22 Nov 2026 — di replika ditampilkan sebagai angka statis persis itu; nilai live TIDAK direplikasi).
- Stat band: empat statistik; model count-up/odometer TIDAK terverifikasi — ditampilkan statis.
- Customer cards: pola berulang (foto + stat + tag "Products used"); perilaku accordion vs statis TIDAK terverifikasi — ditampilkan statis, semua isi tampil sekaligus.
- Services cards: tiga kartu teks.
- Benefit rows: tiga blok dengan grafik kecil (per catatan Tole — isi grafik TIDAK tercatat).
- Testimonial cards: headshot bulat 48px + quote + atribusi.
- Integration-path cards: tiga kartu ("Don't code?" / "Use a pre-integrated platform." / "Build your own integration.").
- Editorial cards: annual letter + publications.
- Footer: 7 kolom tautan + pemilih negara/bahasa + footnote legal.
- Cookie banner: dua tombol ("Accept all" / "Reject all"), tampilan saja.
- Perilaku hover/scroll, animasi masuk viewport, state kosong/loading/error: TIDAK tercatat di kedua sumber — lihat section 12.
- Efek teks scramble/glitch: tidak ada yang tercatat di situs ini.
- Filter/sort/pencarian, pagination, "load more", infinite scroll: tidak ada yang tercatat di homepage.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ribbon gradien hero mengalir | auto | Ribbon multi-warna (oranye/pink/ungu/biru) menyapu diagonal di kanan hero, terus mengalir dan berubah bentuk; batas band warna berbeda di setiap observasi yang berselang beberapa detik | Kontinu, lambat; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Floating dashboard cards parallax lembut saat scroll | scroll | Kartu dashboard melayang dengan parallax lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Stat band count-up saat scroll | scroll | Angka statistik diklaim menghitung naik saat masuk viewport; observasi live: angka sudah pada nilai akhir saat scroll-in, tidak ada count-up yang terlihat; ditampilkan statis di replika | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Counter hero "Global GDP running on Stripe" live | waktu | Counter naik terus secara live: 1.75412611% → 1.75412615% → 1.75412622% selama ~10–15 detik; nilai snapshot 22 Nov 2026 (1.75393241%) sudah kedaluwarsa | Kontinu; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Customer-story accordion (Hertz / URBN / BMW) | klik | Klik kartu cerita: gambar swap (mobil Hertz kuning → etalase butik URBN) dan panel yang diperluas menampilkan statistik ("5+ consumer brands / 700+ store locations"); panel sebelumnya collapse | Selesai dalam ~1 detik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Testimonial cards fade-in halus | scroll | Kartu testimonial memudar masuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Section reveal saat scroll | scroll | Section muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Mega-menu nav | klik | Nav sticky dengan mega-menu; perilaku tidak terverifikasi penuh di text fetch | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Efek teks scramble/glitch | auto | Tidak ada efek scramble/glitch yang tercatat di situs ini | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Elemen video/audio/peta/3D | auto | Tidak ada video/audio/peta/3D di homepage; video customer-story hanya ditautkan | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 12 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 13 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header sticky/fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 14 | Customer logo marquee | auto | Baris logo (OpenAI, amazon, NVIDIA, Ford, coinbase, Google, shopify, MetLife, dll., masing-masing diduplikasi di DOM) bergerak ke kiri; logo keluar kiri dan masuk dari kanan; kira-kira satu slot logo per ~6 detik | Kontinu; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Solutions dialog (modal) | klik | Klik "Enable any billing model" (dan sejenisnya): modal putih besar muncul di atas halaman yang dimmed/blurred, berisi panel produk (Invoice, Pay as you go) dan bar chart | Sepenuhnya terbentuk dalam ~1 detik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Carousel "What's happening" (8 item) | klik | Carousel 8 item dengan tombol Next/Previous; perilaku transisi belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik Next/Previous dan amati transisi antar item |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Sign in" → halaman login yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait; klik "Read the letter" / "Read the story" → halaman terkait (isi halaman tujuan TIDAK tercatat — tautan memakai href "#" dengan komentar).
- Banner cookie: tombol "Accept all" / "Reject all" — alur setelah klik TIDAK terverifikasi.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan dari text fetch (TIDAK terverifikasi render-nya): ada aset hero khusus mobile, "sessions-2027-homepage-bg-mobile.png", yang mengisyaratkan aset hero berbeda di mobile — render-nya tidak terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA hero yang terverifikasi (tidak ada tombol "Start now" / "Contact sales" yang terverifikasi di hero — labelnya tidak tertangkap di text fetch; JANGAN ditambahkan).
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0; video customer-story hanya ditautkan dari halaman anak).
- Tidak ada kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup atau modal yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada toggle gelap/terang (tema terang; terkonfirmasi Fase 0).
- Tidak ada form di homepage yang teramati.
- Dashboard / halaman di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan: menaikkan display weight 300 → 400 di bawah 32px, menambah "persistent, always-visible primary CTA ('Start now')" di sticky nav, menambah "working payment-link demo" di hero, menambah "pricing at a glance strip" di homepage, dan animasi count-up / hover-expand / fade-in. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menaikkan berat font, TIDAK menambah CTA nav/hero, TIDAK menambah demo pembayaran, TIDAK menambah pricing strip, dan TIDAK membangun animasi yang tidak terverifikasi. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK BANNER PENGUMUMAN: Tole mencatat "See what's next for global commerce at Sessions 2027." + tautan "Register now" (harborvaultnine.example); Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) mencatat banner "OpenRouter is now part of Stripe…". Build mengikuti Fase 0. Kemungkinan banner berganti/berotasi atau salah satu sudah kedaluwarsa; perlu cek ulang live. Teks lengkap banner OpenRouter juga TIDAK tercatat (terpotong di ekstraksi Fase 0).
- KONFLIK QUOTE MINDBODY: Tole (text fetch) mencatat quote lengkap: "With Stripe, we have a global technology partner to help our customers—from Canadian yoga studios to British boxing classes—keep growing and evolving in a new wellness world." Fase 0 (browser) mencatat quote TERPOTONG: "With Stripe, we have a global technology partner to help our customers—from Canadian yoga studios to…" Build mengikuti Fase 0 (terpotong, JANGAN dilengkapi). Atribusi sama di kedua sumber: Kurtis Moyer, Lead Product Manager of Payments, Mindbody.
- KONFLIK QUOTE JOBBER / SUBSTACK / LIGHTSPEED: Tole (text fetch) mencatat teks lengkap ketiga quote (Collinson, McMillan, Dasilva). Fase 0 (browser) mencatat "teks lengkapnya terpotong di tampilan halaman" sehingga hanya atribusinya yang tercatat. Build mengikuti Fase 0: hanya atribusi yang dibangun, teks quote TIDAK dibangun. Teks lengkap versi Tole: Collinson — "Without Stripe, it would have taken significant time and engineering effort to offer these resources to our customers. The financial infrastructure Stripe offers is incredibly valuable to Jobber, and we look forward to seeing what comes next."; McMillan — "Stripe makes the subscriptions and payment piece really easy for everyone involved. And that helps us make it easy for writers and other creators to do the work they want to do on Substack and get paid for it."; Dasilva — "Stripe offers an enterprise-grade infrastructure that puts our customers on the cutting edge of modern payments technology. The combination of Terminal and Connect is a powerful integrated solution." Perlu observasi ulang live untuk menentukan versi mana yang tampil penuh.
- Isi dropdown/mega-menu header (Products, Solutions, Developers, Resources) TIDAK tercatat di kedua sumber.
- Label nav "Contact sales" / "Start now": disebut Tole dengan catatan label persis tidak tertangkap — TIDAK terverifikasi; tidak dibangun.
- Tombol CTA di hero: tidak ada yang terverifikasi di kedua sumber.
- Perilaku header saat scroll (sticky/fixed/menyusut/hilang) TIDAK tercatat.
- Judul section untuk: platform benefits (§7.8), testimonials (§7.9), annual letter (§7.11), publications (§7.12) — TIDAK tercatat (bila ada).
- Isi kartu/solusi di bawah intro "Flexible solutions for every business model." (§7.4) TIDAK tercatat rinci.
- Isi grafik kecil di benefit rows (§7.8) TIDAK tercatat.
- Model angka stat band (statis / count-up / odometer) dan counter hero (apakah beranimasi live) TIDAK terverifikasi dari sisi perilaku — nilai yang dibangun adalah snapshot 22 Nov 2026.
- Perilaku customer cards (accordion vs statis) TIDAK terverifikasi.
- Animasi gradient mesh hero (drift/animasi atau statis) TIDAK terverifikasi.
- Perilaku hover/scroll, animasi masuk viewport, state kosong/loading/error TIDAK tercatat.
- Teks isi cookie banner TIDAK tercatat (hanya tombol "Accept all" / "Reject all"); posisi persis banner TIDAK tercatat rinci.
- Keberadaan banner pengumuman dan cookie banner di /pricing dan /payments TIDAK tercatat.
- Sisa isi /pricing (paket selain Standard, tabel harga, angka harga) dan /payments TIDAK tercatat.
- Baris copyright / tahun hak cipta di footer TIDAK tercatat.
- Posisi logo Stripe di footer TIDAK tercatat.
- Judul halaman (title tag) TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi. Aset hero mobile "sessions-2027-homepage-bg-mobile.png" disebut di text fetch tetapi render-nya tidak terverifikasi.
- Halaman di balik login/paywall: Dashboard Stripe di balik "Sign in" — isi tidak teramati, tidak dibangun.
- Konten dinamis: counter "Global GDP running on Stripe: 1.75393241%" dan statistik adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Semua nilai hex dan nama font: third-party reported (independent design-system analyses of harborvaultnine.example), bukan dari Stripe dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Foto/gambar berhak cipta: product screenshot, foto pelanggan, dan imagery parallelogram tidak bisa disalin mentah — replika memakai stand-in gradien dan mockup UI yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- OVERLAP: mobbin/11-stripe adalah layar Dashboard Radar (aplikasi di balik login), bukan situs marketing ini — jangan campur kontennya ke build ini.

- KONFLIK §8A — STAT BAND COUNT-UP DIBANTAH (observasi live 23 Nov 2026): klaim lama "angka statistik menghitung naik saat masuk viewport" TIDAK terverifikasi — angka sudah pada nilai akhir saat scroll-in, tidak ada count-up yang terlihat. Build tetap menampilkan statis.
- KONFLIK §8A — MODAL/POPUP ADA (observasi live 23 Nov 2026): §11 lama "Tidak ada popup atau modal yang teramati" DIBANTAH — klik "Enable any billing model" membuka modal putih besar (solutions dialog) di atas halaman yang dimmed/blurred. §11 perlu diperbarui saat build diperbaiki; modal belum dibangun di replika.
- KONFLIK §8A — COUNTER GDP LIVE TERVERIFIKASI (observasi live 23 Nov 2026): klaim lama "apakah angkanya beranimasi live tidak terverifikasi" TERJAWAB — counter naik live 1.75412611% → 1.75412622% selama ~10–15 detik. Nilai snapshot 22 Nov 2026 (1.75393241%) sudah kedaluwarsa karena data live.
- KONFLIK §8A — GRADIENT HERO BERGERAK (observasi live 23 Nov 2026): klaim lama "mesh tampak sebagai visual statis" DIPERBARUI — ribbon gradien multi-warna mengalir kontinu di kanan hero. Implementasi ribbon (canvas/WebGL) belum terverifikasi; semua easing belum tercatat.
- KONFLIK §8A — CUSTOMER CARDS (observasi live 23 Nov 2026): klaim lama "mengembang saat hover atau tap" DIGANTI perilaku terobservasi — accordion klik (Hertz / URBN / BMW): gambar swap + panel expand dengan statistik, panel sebelumnya collapse.
- BARU §8A (observasi live 23 Nov 2026): customer logo marquee bergerak ke kiri (~1 slot per ~6 detik) dan solutions dialog (modal) — keduanya belum ada di replika.
- BELUM TERAMATI §8A: carousel "What's happening" (8 item, Next/Previous) tidak dites saat observasi batch 3; loader/preloader dan perilaku header saat scroll masih belum teramati.
