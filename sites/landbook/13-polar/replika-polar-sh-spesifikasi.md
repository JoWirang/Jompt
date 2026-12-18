# SPESIFIKASI REPLIKA — RelayFlow Systems
# URL: https://relayflowsystems.example
# JENIS SITUS: SaaS / web app / dashboard — billing platform untuk perusahaan AI (landing page produk)
# Tanggal observasi: 22 Nov 2026 (live, the gallery batch 2)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/landbook-research-2-2026-11-22.md bagian "## 3. RelayFlow Systems"
# (observasi live 22 Nov 2026 — SATU-SATUNYA sumber fakta tentang situs ini) dan
# ~/workspace/replika-website/landbook-fase-0-batch2-2026-11-22.md bagian "## 3. RelayFlow Systems"
# (Fase 0: jenis situs, peta situs, sifat konten).
# the gallery detail URL: https://relayflowsystems.example
# the gallery: 5 saves, Verified Nov 16; Category Landing; styles Big Footer, Black & White;
# industries Finance, Tech; typography Sans Serif; types SaaS, Software;
# platform a CMS (as shown on the detail page); Sections 13, Headlines 10, History 1.

---

## 1. IDENTITAS
- Nama situs: RelayFlow Systems
- URL: https://relayflowsystems.example
- JENIS SITUS: SaaS / web app / dashboard — billing platform untuk perusahaan AI (landing page produk). Bukan toko online, bukan blog, bukan portofolio, bukan company profile biasa.
- Judul / deskripsi the gallery: "RelayFlow Systems — a billing platform for the intelligence era"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage adalah landing page produk; halaman fitur, field guide, Pricing, dan Docs ada sebagai halaman terpisah / bagian yang dicapai dari menu dan footer (lihat di bawah).
- Halaman utama (ditiru dulu): Homepage — https://relayflowsystems.example
- Halaman fitur (nama-nama dari Fase 0; isi tiap halaman TIDAK tercatat dalam observasi — lihat section 12): Usage Billing, Subscriptions, Merchant of Record, Seats, Credits, Benefits, Trials, Discounts, Cost Insights, Finance. Dicapai dari menu header (menurut Fase 0: "Features (dropdown)") dan/atau footer.
- Field guide 10 bab (nama bab dari Fase 0; isi tiap bab TIDAK tercatat — lihat section 12): Billing as code, Events, Meters, Local-first, Identities, Guardrails, Simulations, Credits, Entitlements, Bring your own PSP.
- Pricing: ada di homepage itu sendiri (tabel 4 tier, lihat §7.9) dan ada tautan Pricing terpisah di header/footer.
- Docs: tautan Docs ada di header (menurut research) dan di footer Support (menurut Fase 0).
- Juga: https://relayflowsystems.example (instruksi sign-up untuk AI agent) — dicatat di Fase 0; isinya TIDAK tercatat.
- Hierarki: Home → halaman fitur (10 halaman) + field guide (10 bab) + Pricing + Docs. Urutan replikasi menurut Fase 0: Home + Usage Billing + Pricing + Docs.
- Di balik login: dashboard billing (Sign in / Get Started) — TIDAK dibangun; hanya tampilan luarnya yang teramati lewat kartu preview dashboard di homepage (lihat §7.3). Catat sebagai batasan.
- Sifat konten: STATIS dengan animasi dashboard/metering simulasi (token counter, invoice, margin charts — ilustrasi, bukan data live) menurut Fase 0. Tidak ada harga live, stok, atau feed. Tidak ada video, audio, peta, 3D, atau embed. Bahasa Inggris saja, tidak ada pengalih bahasa. Mode gelap/terang: Fase 0 mencatat "Gelap by design; tanpa toggle" — CATATAN: ini bertentangan dengan observasi live di research file (hero putih, blok hitam-putih bergantian, lihat §7.3); konflik dicatat di section 12 dan spesifikasi ini mengikuti research file untuk tampilan homepage.
- KONFLIK PETA SITUS — header: research file mencatat header "RelayFlow Systems" wordmark, Products, Customers, Pricing, Docs, Company, Log in, "Create account" (black button); Fase 0 mencatat header "Features (dropdown), Docs, Blog, Company; Sign in; Get Started". Kedua catatan dipertahankan apa adanya; mana yang benar di situs live TIDAK bisa diputuskan dari catatan ini — lihat section 12. Replika homepage memakai header menurut research file (sumber fakta utama), dan konflik dicatat di laporan verifikasi.
- KONFLIK PETA SITUS — footer: research file mencatat kolom footer "Products, Company, Resources, Legal, social icons"; Fase 0 mencatat kolom "Features, Resources (Integrate, Why RelayFlow Systems, Merchant of Record, Pricing, Downloads), Company (About, CodeHub, X, Brand Assets, Legal), Support (Docs, Contact, Service Status)". Kedua catatan dipertahankan apa adanya; isi tautan per kolom TIDAK tercatat verbatim di research file — lihat section 12.

## 3. PALET WARNA (perkiraan visual)
- Palet yang dipublikasikan the gallery (verbatim, grayscale only): #131313, #767676, #343434, #525252, #9A9A9A, #BBBBBB, #D7D7D7.
- Latar: putih (hero dan sebagian besar section) dan hitam (footer dan blok gelap) — black-on-white dan white-on-black blocks.
- Teks utama: hitam (#131313, perkiraan) di atas putih; putih di atas hitam.
- Teks sekunder / label: abu-abu (#767676, #9A9A9A, #BBBBBB, perkiraan) — dipakai untuk label kecil uppercase dan teks sekunder.
- Garis / divider: abu-abu (#D7D7D7, #BBBBBB, perkiraan).
- Warna aksen: TIDAK ADA — desain ini sengaja flat hitam-putih tanpa aksen warna apa pun (teramati: "no colour beyond black/white/grey was observed"; "The design is deliberately flat black-and-white with no colour accents observed").
- Semua hex di atas adalah PERKIRAAN VISUAL dari the gallery / screenshot, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- the gallery: Sans Serif only. Tidak ada nama font-family yang dipublikasikan — jangan karang nama font.
- Live: tight, plain grotesque sans throughout; small grey uppercase labels; black-on-white dan white-on-black blocks; no decorative serif.
- Berat font: tidak tercatat secara spesifik per elemen dalam observasi — jangan menebak berat; pakai grotesque sans dengan berat yang teramati secara umum (regular untuk isi, medium/bold secukupnya untuk headline sesuai tampilan — berat persis per elemen TIDAK terverifikasi, lihat section 12).
- Radius sudut: tidak tercatat dalam observasi — JANGAN mengarang nilai spesifik; kartu/tombol digambarkan apa adanya dari tampilan yang tercatat (dashboard card, pricing tiers, tombol "Create account" hitam).
- Bayangan: tidak tercatat dalam observasi — tidak ada klaim bayangan di spesifikasi ini.
- Garis pemisah: ada (pemisah antar section / kartu) — ketebalan persis tidak tercatat.

## 5. LAYOUT UMUM
- Satu halaman panjang (homepage) dengan container di tengah; section demi section dari atas ke bawah sesuai §6.
- Header: satu baris (menurut research file) — logo kiri, menu tengah, Log in + tombol "Create account" kanan.
- Hero putih di atas; kartu preview dashboard di bawah teks hero; logo row; features grid; stats band; pricing 4 tier; CTA; footer hitam di bawah.
- Jarak antar-section dan lebar maksimum container: tidak tercatat angkanya dalam observasi — jangan dikarang; pakai proporsi yang wajar mengikuti tampilan yang tercatat.
- Tidak ada loader/preloader yang tercatat dalam observasi RelayFlow Systems (tidak ada catatan loader di research file maupun Fase 0) — jangan ditambahkan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai observasi live):
1. Header (fixed — perilaku saat scroll TIDAK tercatat; lihat section 12)
2. Hero (putih) — headline + sub-teks + tombol + "No credit card required" + kartu preview dashboard
3. Logo row — "Opalis", "Corebrane", "Vertexa", "Basewell", "Prismic Labs", "LinkChain", "Emberscan", "Lineward", "Raymark", "Drawboard", "Notewell", "Zipline Apps"
4. "Sell anything. Price it however you want." — daftar "Subscriptions, Meters, One-time payments, Usage-based billing" + "Pricing that scales with you."
5. Features grid — "Checkout", "Subscriptions", "Meters", "Taxes", "Global payments", "Analytics"
6. "Built for scale." — stats band "99.99% uptime", "150+ countries", "135+ currencies", "40+ payment methods"
7. "Get paid anywhere." — "Accept payments from anywhere in the world."
8. Testimonials
9. Pricing (di homepage) — "Pricing" / "Start free. Pay as you grow." — 4 tier + Startup
10. CTA — "The easiest path to revenue." — "Start building" / "Talk to sales"
11. Footer (hitam) — "© 2025 RelayFlow Systems Software Inc."
- Urutan the gallery sections (13, label milik the gallery, urutan seperti ditampilkan di detail page): Footer, CTA, CTA, Pricing, Testimonial, Testimonial, Features, Features, Features, Features, Features, Features, Hero.
- the gallery headlines (10, verbatim): "Billing platform for the intelligence era."; "RelayFlow Systems's global scale, reliability, and security — now available for everyone."; "Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software."; "Sell anything. Price it however you want."; "Built for scale."; "Get paid anywhere."; "Built on top of RelayFlow Systems. Loved by developers."; "Trusted by thousands of teams."; "The easiest path to revenue."; "Ship the product, skip the billing."
- CATATAN: tiga headline the gallery — "Built on top of RelayFlow Systems. Loved by developers.", "Trusted by thousands of teams.", "Ship the product, skip the billing." — tidak muncul dalam uraian layout live di research file; penempatannya di halaman TIDAK terverifikasi — lihat section 12. Jangan menempatkannya sembarangan di replika.

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "RelayFlow Systems".
- Menu (menurut research file, berurutan): Products, Customers, Pricing, Docs, Company.
- Kanan: "Log in", tombol hitam "Create account".
- (Versi Fase 0 — dicatat sebagai konflik di §2: Features (dropdown), Docs, Blog, Company; Sign in; Get Started.)
- Dropdown: research file tidak mencatat adanya dropdown di header homepage; Fase 0 mencatat "Features (dropdown)". Apakah ada dropdown dan isinya apa — TIDAK terverifikasi dari research file; lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang, pengalih bahasa (tidak tercatat).

### 7.2 Hero (putih)
- Judul besar (verbatim): "Billing platform for the intelligence era."
- Sub-teks (verbatim): "Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software."
- Tombol (verbatim): "Start building" dan "Read the docs".
- Teks di bawah tombol (verbatim): "No credit card required".
- TIDAK ADA tombol lain di hero yang tercatat.

### 7.3 Kartu preview dashboard (di bawah teks hero)
- Kartu berlabel "Dashboard" dengan angka (verbatim): "$1,000,000 / $1,000,000 / $1,000,000".
- Tabel "Subscriptions" dengan baris (verbatim): "Max, Pro, Team".
- Detail lain isi dashboard (kolom tabel, angka lain, grafik) TIDAK tercatat dalam observasi — jangan dikarang; lihat section 12.
- Sebuah gambar chart/grafik lebar masih loading ("pending") dalam satu tampilan saat scroll — lihat §8 dan section 12.

### 7.4 Logo row
- Logo (teks wordmark, berurutan seperti tercatat): "Opalis", "Corebrane", "Vertexa", "Basewell", "Prismic Labs", "LinkChain", "Emberscan", "Lineward", "Raymark", "Drawboard", "Notewell", "Zipline Apps".
- Label pengantar logo row (mis. "Trusted by…") TIDAK tercatat dalam uraian live research file — headline the gallery "Trusted by thousands of teams." mungkin terkait, tapi penempatannya tidak terverifikasi; lihat section 12. Jangan menambahkan label pengantar yang tidak tercatat.

### 7.5 "Sell anything. Price it however you want."
- Judul (verbatim): "Sell anything. Price it however you want."
- Daftar (verbatim): "Subscriptions, Meters, One-time payments, Usage-based billing".
- Teks tambahan (verbatim): "Pricing that scales with you."
- Deskripsi per item daftar TIDAK tercatat — jangan dikarang.

### 7.6 Features carousel
- Enam kartu fitur dalam carousel horizontal, judul (verbatim): "Checkout", "Subscriptions", "Meters", "Taxes", "Global payments", "Analytics". Carousel dengan tombol "Next features" / "Previous features", geser ~1 kartu per klik (terverifikasi live 23 Nov 2026, batch 7 — lihat §8A baris 3).
- Deskripsi per kartu TIDAK tercatat dalam observasi — jangan dikarang; lihat section 12.
- Urutan kartu seperti tercatat di atas; apakah ada ikon/gambar per kartu TIDAK tercatat.

### 7.7 "Built for scale."
- Judul (verbatim): "Built for scale."
- Teks (verbatim, menurut research file): "Global scale, reliability, and security — now available for everyone."
- CATATAN: headline the gallery yang terkait berbunyi "RelayFlow Systems's global scale, reliability, and security — now available for everyone." (dengan "RelayFlow Systems's" di depan). Kedua bentuk dicatat apa adanya; replika memakai bentuk research file di section ini.
- Stats band (verbatim): "99.99% uptime", "150+ countries", "135+ currencies", "40+ payment methods".
- Apakah angka stats berupa counter animasi atau statis — TIDAK tercatat; jangan mengarang animasi count-up.

### 7.8 "Get paid anywhere."
- Judul (verbatim): "Get paid anywhere."
- Teks (verbatim): "Accept payments from anywhere in the world."
- Detail lain section ini TIDAK tercatat — jangan dikarang.

### 7.9 Testimonials
- Teks yang tercatat (verbatim, sebagian — "as captured"): "RelayFlow Systems is the easiest way to monetize AI agents." dst. — research file mencatat "Testimonials: "RelayFlow Systems is the easiest way to monetize AI agents." etc. (as captured)".
- Nama pemberi testimoni, jabatan/perusahaan, dan isi testimoni lengkap TIDAK tercatat — jangan dikarang; lihat section 12.
- Jumlah kartu testimoni TIDAK tercatat (the gallery mencatat 2 section Testimonial).

### 7.10 Pricing (di homepage)
- Judul section (verbatim): "Pricing".
- Sub-teks (verbatim): "Start free. Pay as you grow."
- Empat tier (verbatim):
  - "Starter" — "Free" — "5% + 50¢ per transaction"
  - "Pro" — "$20 /mo" — "3.8% + 40¢ per transaction"
  - "Growth" — "$100 /mo" — "3.6% + 35¢ per transaction"
  - "Scale" — "$400 /mo" — "3.4% + 30¢ per transaction"
- Tier tambahan (verbatim): "Startup" — "Free for 12 months" — "For early-stage startups."
- Fitur per tier, tombol per tier, dan catatan kaki pricing TIDAK tercatat dalam observasi — jangan dikarang; lihat section 12.
- Pricing ini adalah snapshot saat observasi (22 Nov 2026), bukan harga live.

### 7.11 CTA
- Judul (verbatim): "The easiest path to revenue."
- Tombol (verbatim): "Start building" / "Talk to sales".
- Teks lain di CTA TIDAK tercatat — jangan dikarang.

### 7.12 Footer (hitam)
- Kolom (menurut research file): Products, Company, Resources, Legal, social icons.
- Kolom dan tautan (menurut Fase 0): Features; Resources (Integrate, Why RelayFlow Systems, Merchant of Record, Pricing, Downloads); Company (About, CodeHub, X, Brand Assets, Legal); Support (Docs, Contact, Service Status).
- Baris copyright (verbatim): "© 2025 RelayFlow Systems Software Inc."
- Tautan individual per kolom dan isi social icons TIDAK tercatat verbatim di research file — jangan dikarang; lihat section 12.
- Tidak ada newsletter signup di footer yang tercatat.

## 8. KOMPONEN & INTERAKSI
- Header nav: tautan teks + tombol "Create account" (hitam). Dropdown: tidak terverifikasi (lihat §7.1).
- Dashboard preview: kartu statis berisi angka "$1,000,000 / $1,000,000 / $1,000,000" dan tabel "Subscriptions" (baris "Max, Pro, Team"). Apakah angka/kartu ini interaktif atau animasi simulasi (token counter, invoice, margin charts menurut Fase 0) — TIDAK terverifikasi dari research file; di replika dibangun sebagai tampilan statis, dan dicatat sebagai perbedaan di laporan verifikasi.
- Logo marquee: research file menyebut komponen "logo marquee" — apakah logo bergerak (marquee) atau statis TIDAK terverifikasi dari catatan; di replika dibangun sebagai baris statis, dan dicatat sebagai perbedaan di laporan verifikasi.
- Feature grid: enam kartu judul saja (deskripsi tidak tercatat).
- Stats band: empat statistik, tampil sebagai teks (animasi tidak tercatat).
- Pricing table: 4 tier + Startup, tampil sekaligus (bukan accordion, bukan tab) — tidak ada toggle bulanan/tahunan yang tercatat.
- CTA band: dua tombol.
- Gambar chart/grafik lebar: masih loading ("pending") dalam satu tampilan saat scroll di observasi — isinya TIDAK terverifikasi; di replika dipakai pengganti sederhana (panel grafik garis/batang abu-abu) dan dicatat sebagai perbedaan di laporan verifikasi.
- Animasi/interaksi yang teramati: "page scrolled through hero, logos, features, pricing and footer" — tidak ada animasi spesifik lain yang tercatat. Efek hover, animasi scroll-triggered, dan perilaku header saat scroll TIDAK tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Angka dashboard berdetak (live ticking, random walk) | auto, kontinu | "Next charge" $20,931.17 → $20,941.05 (+$9,88 selama ~1 menit observasi); section 03 "Inference cost" $7,109.98 → $7,104.62 (TURUN — simulated random walk, BUKAN count-up monotonik); angka lain (9.22B tokens, $18,442.05 revenue, 61% gross margin) tidak berubah antar view; di replika dibangun sebagai tampilan statis | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Code typewriter, section 01 "Every token becomes revenue" | auto, loop, saat section terlihat | Kode di kartu "Lumenta in production" mengetik karakter demi karakter dengan block cursor ▍ ("events.i▍", "events.ingest({ na▍" → lengkap "events.ingest({ name: 'ai.tokens', value: 1204 })", cursor hilang); teks parsial di view sebelumnya menunjukkan ia menghapus dan mengetik ulang | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Features carousel | klik "Next features" / "Previous features" | Baris kartu slide horizontal ke kiri sekitar satu kartu per klik ("Usage Billing" pindah sebagian keluar tepi kiri, "Credits" masuk ke view); isi kartu selebihnya tidak berubah; tidak ada frame mid-slide yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Header nav + tombol "Create account" | klik | Tautan teks + tombol hitam "Create account"; dropdown tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 5 | Token counter / invoice / margin charts (sub-elemen Fase 0) | auto | Fase 0 mencatat ketiganya sebagai bagian animasi dashboard/metering simulasi; di observasi live 23 Nov 2026 ketiganya tidak terkonfirmasi satu per satu — yang teramati hanya angka "Next charge" dan "Inference cost" yang berdetak (lihat baris 1) | tidak tercatat | TIDAK terverifikasi di observasi |
| 6 | Logo row (marquee vs statis) | auto | Research file menyebut komponen "logo marquee"; apakah logo bergerak atau statis tidak terverifikasi dari catatan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati baris logo dan catat apakah bergerak (marquee) atau statis |
| 7 | Stats band | scroll | Empat statistik tampil sebagai teks (99.99% uptime, 150+ countries, 135+ currencies, 40+ payment methods); animasi (counter vs statis) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats menghitung naik saat tampil |
| 8 | Chart/grafik lebar loading | load | Gambar chart/grafik lebar masih loading ("pending") dalam satu tampilan saat scroll; isinya tidak terverifikasi; observasi 23 Nov 2026 melaporkan semua section ter-render, tapi isi chart tidak dicatat secara spesifik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat penuh chart dan catat isinya |
| 9 | Hover state komponen | hover | Efek hover tidak tercatat; di observasi 23 Nov 2026 tidak ada hover state yang tertangkap ("Get Started" / link nav tanpa perubahan terlihat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tombol, tautan, dan kartu fitur |
| 10 | Perilaku header saat scroll | scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: header fixed/menyusut/hilang saat scroll |
| 11 | Animasi scroll-triggered (reveal) | scroll | Section 01–05, pricing, testimonial, dan footer muncul sudah terbentuk penuh di tiap screenshot; tidak ada fade/slide yang tertangkap (reveal cepat di bawah cadence screenshot tidak bisa dikesampingkan) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (tidak ada reveal yang tertangkap) |
| 12 | Scramble/glitch teks | load | Tidak ada scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada teks scramble/glitch saat load |

- State komponen: loading state teramati hanya pada gambar chart yang masih "pending". Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK tercatat / tidak ada yang tercatat di situs ini — jangan ditambahkan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di homepage. Satu-satunya alur yang tercatat: navigasi (klik menu header → halaman terkait; "Create account" / "Start building" → alur sign-up — alur sign-up itu sendiri TIDAK tercatat dan berada di balik halaman akun, jangan dibangun).
- Tidak ada transaksi yang diselesaikan saat observasi; tidak ada form yang dikirim.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat dalam research file (tidak ada catatan desktop/tablet/mobile) — perilaku per ukuran layar BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (menu menyusut, grid melipat) — fallback ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.
- Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat.
- Tidak ada form apa pun di homepage yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login di homepage).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada warna aksen apa pun — desain flat hitam-putih (lihat §3).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat; tidak ada pengalih bahasa yang tercatat; tidak ada toggle gelap/terang yang tercatat; tidak ada komentar atau widget chat yang tercatat; tidak ada tombol "back to top" yang tercatat.
- Tidak ada nama font-family yang dipublikasikan.

## 12. YANG BELUM PASTI
- Isi tiap halaman fitur — Usage Billing, Subscriptions, Merchant of Record, Seats, Credits, Benefits, Trials, Discounts, Cost Insights, Finance — TIDAK tercatat dalam observasi; hanya namanya yang tercatat di Fase 0. Halaman-halaman ini TIDAK dibangun di pass ini; jangan dikarang.
- Isi 10 bab field guide — Billing as code, Events, Meters, Local-first, Identities, Guardrails, Simulations, Credits, Entitlements, Bring your own PSP — hanya namanya yang tercatat; isinya TIDAK tercatat. TIDAK dibangun; jangan dikarang.
- Isi halaman Docs — TIDAK tercatat. TIDAK dibangun; jangan dikarang.
- Isi halaman Pricing terpisah (di luar tabel homepage) — TIDAK tercatat; tabel homepage sudah memuat harga lengkap yang dipublikasikan.
- Isi https://relayflowsystems.example — TIDAK tercatat.
- Isi testimoni lengkap: hanya "RelayFlow Systems is the easiest way to monetize AI agents." dst. yang tercatat ("as captured"); nama, jabatan, dan kutipan lengkap TIDAK tercatat. Di replika, section testimoni hanya menampilkan kutipan yang tercatat itu dengan penanda bahwa sisanya tidak tercatat — jangan dikarang.
- Deskripsi tiap kartu fitur (Checkout, Subscriptions, Meters, Taxes, Global payments, Analytics) — TIDAK tercatat.
- Fitur per tier pricing, tombol per tier, catatan kaki pricing — TIDAK tercatat.
- Tautan individual di kolom footer dan isi social icons — TIDAK tercatat verbatim.
- Detail isi kartu dashboard selain "$1,000,000 / $1,000,000 / $1,000,000" dan tabel "Subscriptions" (baris "Max, Pro, Team") — TIDAK tercatat.
- Isi gambar chart/grafik lebar yang masih loading ("pending") — TIDAK terverifikasi; di replika dipakai pengganti sederhana.
- Penempatan headline the gallery "Built on top of RelayFlow Systems. Loved by developers.", "Trusted by thousands of teams.", "Ship the product, skip the billing." — tidak muncul dalam uraian live; penempatannya BELUM TERVERIFIKASI. Ketiganya dicatat di §6 sebagai headline, bukan dibangun sebagai section.
- KONFLIK HEADER (research vs Fase 0): research — Products, Customers, Pricing, Docs, Company, Log in, "Create account"; Fase 0 — Features (dropdown), Docs, Blog, Company, Sign in, Get Started. Perlu dicek ulang di situs asli.
- KONFLIK FOOTER (research vs Fase 0): research — Products, Company, Resources, Legal; Fase 0 — Features, Resources (Integrate, Why RelayFlow Systems, Merchant of Record, Pricing, Downloads), Company (About, CodeHub, X, Brand Assets, Legal), Support (Docs, Contact, Service Status). Perlu dicek ulang di situs asli.
- KONFLIK TEMA: Fase 0 mencatat "Gelap by design" sementara research file mencatat hero putih dan blok hitam-putih bergantian. Perlu dicek ulang; replika mengikuti research file.
- KONFLIK TEKS "Built for scale": research file — "Global scale, reliability, and security — now available for everyone."; headline the gallery — "RelayFlow Systems's global scale, reliability, and security — now available for everyone." (dengan "RelayFlow Systems's"). Perlu dicek ulang; replika memakai bentuk research file.
- KONFLIK §8A (observasi live 23 Nov 2026, batch 7): angka dashboard BUKAN count-up monotonik — "Inference cost" TURUN $7,109.98 → $7,104.62 (simulated random walk); sub-elemen Fase 0 "token counter, invoice, margin charts" tidak terkonfirmasi satu per satu di observasi itu (lihat §8A baris 5). Gerakan baru yang teramati live 23 Nov 2026 dan belum ada di §8A lama: code typewriter looping di section 01 ("Lumenta in production") dan Features carousel (klik Next/Previous, slide ~satu kartu). Scroll reveal: tidak ada fade/slide yang tertangkap di observasi 23 Nov 2026 (reveal cepat di bawah cadence screenshot tidak bisa dikesampingkan).
- KONFLIK §7.6 (observasi live 23 Nov 2026, batch 7): enam kartu fitur BUKAN grid statis — disajikan sebagai carousel horizontal dengan tombol "Next features" / "Previous features", geser ~1 kartu per klik (§8A baris 3). §7.6 + prompt dikoreksi 23 Nov 2026.
- Berat font persis per elemen, radius sudut, bayangan, lebar container, jarak antar-section, perilaku header saat scroll, efek hover, animasi scroll-triggered, perilaku logo row (marquee vs statis), animasi stats (counter vs statis), dan layout tablet/mobile — SEMUANYA BELUM TERVERIFIKASI.
- Halaman di balik login: dashboard billing (Sign in / Get Started) — TIDAK dibangun; hanya tampilan luarnya (kartu preview di homepage) yang direplikasi.
- Konten dinamis: harga pricing adalah snapshot saat observasi 22 Nov 2026, bukan live.
- Gambar berhak cipta: logo dan grafik asli tidak disalin mentah — replika memakai teks wordmark dan pengganti sederhana, dan mencatatnya sebagai perbedaan di laporan verifikasi.
