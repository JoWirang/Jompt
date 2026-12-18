# SPESIFIKASI REPLIKA — Northstack East (northstackeast.example)
# URL: https://northstackeast.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — payments infrastructure & data security / encryption)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, godly-fase-0-batch1-2026-11-22.md §7)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (pengukuran live-DOM ala Emblematic/getdesign.md; BestSaaSWebDesigns, Nov 2026), BUKAN dari Northstack East
# dan BUKAN dari observasi visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan
# ditandai di tiap tempat muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/08-evervault/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md §7 (Fase 0).
# PENTING: entri galeri Godly mengkurasi Northstack East dengan positioning lama ("Effortless Encryption
# for Developers"), tapi live site sudah berubah: homepage saat ini memimpin dengan payments
# ("Take control of your payments"). Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026),
# bukan positioning lama. Perbedaan ini dicatat di section 12.
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru). Semua konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Northstack East
- URL: https://northstackeast.example
- JENIS SITUS: Company profile / landing page — situs marketing/landing SaaS, infrastruktur pembayaran dan keamanan data (card collection, relays, network tokens, 3D Secure); dibangun dengan Framer (dilaporkan pihak ketiga).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (hanya 52 baris teks yang kembali; elemen interaktif — toggle produk, tabel, form, nav — tidak ter-render dan tidak terverifikasi di fetch itu) ditambah breakdown section-by-section pihak ketiga; Fase 0 dari pembukaan homepage + /pricing + /customers di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://northstackeast.example
- Nav atas (terverifikasi di Fase 0, browser): Products, Customers, Pricing, Docs, Company; kanan: "Log in" dan "Get Started".
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. Isi dropdown Products (bila ada) TIDAK tercatat — lihat section 12.
- Footer (terverifikasi di Fase 0; empat kolom dengan heading): PRODUCTS — Northstack East Payments, Network Tokens, Card Updater, 3D Secure, Fraud, Relay, Cages, Merchant of Record; COMPANY — About, Careers, Blog, Press, Contact, Legal, Privacy, Terms, Security, DPA; RESOURCES — Docs, API Reference, Guides, Changelog, Status, Support, Community; LEGAL — Privacy Policy, Terms of Service, DPA, Security, Cookies.
  - Catatan: catatan Tole menyebut kolom keempat "Legal & Compliance" — Fase 0 (browser live) mencatat heading "LEGAL". Build mengikuti Fase 0.
  - Tautan Status menampilkan "All systems normal" (Fase 0).
- Halaman login/paywall: "Log in" dan "Get Started" di header — tidak dimasuki, halaman di balik login tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /customers. Pada pass ini yang dibangun: homepage + /pricing + /customers. Halaman lain (Docs, Company, dan halaman produk) tidak dibangun pada pass ini — isi tidak tercatat, lihat section 12.
- Sifat konten: sebagian besar konten marketing STATIS, dengan demo pembayaran interaktif di homepage (fitur yang bisa di-toggle — lihat section 7.2) dan form signup newsletter di footer (tidak dikirim saat observasi). Tidak ada video, audio, peta, atau 3D yang teramati di homepage. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: ungu gelap/hitam; tidak ada toggle gelap/terang yang terlihat. Satu halaman terang (PCI compliance) dilaporkan pihak ketiga ada di tempat lain di situs, tapi homepage gelap seluruhnya.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: near-black navy — dilaporkan pihak ketiga sebagai #040318 (satu pengukuran lain melaporkan #010314). [third-party reported]
- Panel/kartu: violet gelap dan panel gelap dengan glow violet — warna violet primer dilaporkan pihak ketiga sebagai #6633ee. [third-party reported]
- Permukaan sekunder: dark teal-grey — dilaporkan pihak ketiga sebagai #17252a (palette anchor menurut BestSaaSWebDesigns). [third-party reported]
- Teks utama: putih; teks headline berupa gradien abu terang yang memudar ke putih (dideskripsikan, tanpa hex yang dipublikasikan).
- Badge persetujuan: hijau (dideskripsikan — "APPROVED" badges hijau dan acceptance rate hijau; tidak ada hex yang dipublikasikan). Di replika dipakai hijau sedang sebagai perkiraan visual, ditandai sebagai perkiraan.
- Tidak ada warna aksen lain: violet adalah satu-satunya warna brand; panel konsisten large-radius.
- Semua hex di atas adalah third-party reported — bukan nilai dari Northstack East dan bukan dari stylesheet.

## 4. TIPOGRAFI
- Headline: Roobert — dilaporkan pihak ketiga sebagai "Roobert Medium" (weight 500). [third-party reported]
- Body: Inter — dilaporkan pihak ketiga. [third-party reported]
- Code / encrypted-payload string: monospace (nama font mono tidak dilaporkan pihak ketiga — jangan karang; di replika dipakai tumpukan monospace sistem).
- Headline dilaporkan sebagai gradien abu terang yang besar, rata tengah di hero, dengan tracking rapat. Body kecil, matter-of-fact, dan padat di product grid.
- Berat font: headline medium (dilaporkan pihak ketiga) — jangan dibuat extra-bold.
- Radius sudut: panel besar membulat (large-radius), nav berbentuk pill. Bayangan: glow violet lembut di belakang panel hero. Divider: hairline tipis.
- Tidak ada nama font yang dipublikasikan Northstack East — jangan karang nama font lain; Roobert dan Inter di atas adalah nilai third-party reported.

## 5. LAYOUT UMUM
- Centred single column, vertical rhythm lega; section bergantian antara teks rata tengah dan panel demo full-width.
- Hero rata tengah dengan panel gradien besar membulat yang naik dari bawah hero, glowing violet dengan latar gelap.
- Artefak produk nyata (tabel transaksi, string payload terenkripsi, form kartu, code snippet) dipakai sebagai pengganti gambar marketing.
- Konsistensi sangat tinggi: satu warna aksen (violet), satu bahasa radius (besar/pill), satu keluarga tipe per peran. Satu-satunya pengecualian yang disengaja: halaman PCI compliance dilaporkan memakai tema terang.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — urutan mengikuti catatan Tole (flow observasi) karena Fase 0 tidak mencatat urutan section:
1. Announcement bar (dilaporkan pihak ketiga; teks persis tidak tercatat)
2. Header / nav pill (logo, Products, Customers, Pricing, Docs, Company, Log in, Get Started)
3. Hero — headline + subhead + demo pembayaran (toggle + tabel transaksi)
4. Product line — dua blok pendek: "payments" dan "Compliance"
5. "Modular components for modern payments" — grid tiga kolom
6. "A better model for securing card data" — visual encrypted payload + code snippet + badge sertifikasi
7. "Built for developers"
8. Testimonial (dua quote Ramp — lihat 7.8)
9. "See how teams use Northstack East" — tiga kartu case-study
10. "Explore more ways to use Northstack East" — tiga tile tinggi
11. Closing CTA — "Build your optimal payment setup"
12. Footer — newsletter + empat kolom tautan + copyright
Halaman /pricing: Header/nav → H1 "Pricing" → paragraf pertama "Usage-based pricing." → isi selebihnya TIDAK tercatat (lihat section 12).
Halaman /customers: Header/nav → H1 "Customers" → paragraf pertama "Companies using Northstack East to take control of their payments stack." → isi selebihnya TIDAK tercatat (lihat section 12).

## 7. PER SECTION
### 7.1 Announcement bar
- Thin top bar dengan pill violet kecil "New" (dilaporkan pihak ketiga).
- TEKS PENGUMUMAN PERSIS TIDAK TERCATAT di kedua sumber — jangan dikarang; di replika ditandai dengan penanda. Lihat section 12.
- Generation prompt format lama Tole menulis teks pengumuman karangan ("New — Card encryption now covers every stage of the payment lifecycle") — itu KARANGAN, bukan observasi, dan TIDAK dipakai di replika ini.

### 7.2 Header / nav
- Kiri: wordmark Northstack East. Tengah: Products, Customers, Pricing, Docs, Company. Kanan: tautan "Log in" dan tombol "Get Started".
- Bentuk nav: pill-shaped, floating, gelap dengan hairline border (dilaporkan pihak ketiga).
- Isi dropdown (Products dan lainnya, bila ada) TIDAK tercatat — jangan dikarang. Di replika, item nav adalah tautan biasa; Products/Customers/Pricing menaut ke halaman yang dibangun, Docs/Company/Log in/Get Started menaut ke "#" dengan komentar penjelas.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.3 Hero
- Headline (verbatim, catatan Tole): "Take control of your payments"
  - Catatan: fetch Tole juga menunjukkan kata "encryption" sebagai state headline kedua yang berotasi/bergantian ("Take control of your payments" / "encryption" sebagai dua state headline). Apakah rotasi itu animasi transien atau dua headline statis TIDAK terverifikasi — lihat section 12. Di replika, "encryption" ditampilkan sebagai kata kedua yang bisa berganti dengan headline (rotasi lambat antara kedua state yang tercatat), dan keadaan akhirnya selalu teks yang bisa dibaca.
- Subhead (verbatim, Fase 0 — observasi browser live, paling baru): "The payments infrastructure that puts you back in control. Process payments, cut costs, and reduce risk by routing smarter and keeping your customers' data secure."
  - KONFLIK: catatan Tole mencatat subhead lain: "Collect, store, and forward card data without exposing raw data to your infrastructure, cutting PCI requirements by up to 95%." Build mengikuti FASE 0. Kemungkinan subhead berubah antara fetch Tole dan Fase 0, atau keduanya tampil di posisi berbeda — perlu cek ulang live. Subhead versi Tole dicatat di sini sebagai konflik, bukan dibangun.
- Demo pembayaran interaktif (signature component): panel toggle di samping tabel transaksi.
  - Toggle (verbatim, Fase 0 — build mengikuti ini): "Fraud & risk", "Network tokens", "Smart routing", "3D Secure".
  - KONFLIK: catatan Tole mencatat toggle panel ("Encryption", "Relay", "BIN Lookup", "3D Secure"). Build mengikuti FASE 0 (observasi browser live).
  - Tabel transaksi: baris-baris berisi card ID, processor tag, dan badge hijau "APPROVED"; diakhiri total volume dan acceptance rate hijau. NILAI BARIS, TOTAL VOLUME, DAN ANGKA ACCEPTANCE RATE TIDAK TERCATAT di kedua sumber — jangan dikarang; di replika tabel menampilkan pola yang terekam (card ID, processor tag, badge "APPROVED") dengan penanda bahwa nilai persisnya tidak tercatat.
  - Perilaku toggle persis (apakah isi tabel berubah per toggle, dan menjadi apa) TIDAK tercatat — di replika toggle mengubah state aktif saja; isi tabel tidak dikarang per toggle. Lihat section 8 dan 12.
- Tombol di hero: TIDAK ADA tombol hero yang tercatat di kedua sumber — jangan ditambah. Generation prompt format lama Tole tidak menyebut tombol hero; jangan mengarang tombol "Get started" di hero.
- Visual hero: panel gradien besar membulat naik dari bawah hero, glowing violet dengan latar gelap; tabel transaksi adalah "hero image".

### 7.4 Product line (dua blok pendek)
- Blok 1 — label (verbatim): "payments"
  - Teks (verbatim): "Products to increase acceptance rates and reduce chargebacks across every stage of the card payment lifecycle."
- Blok 2 — label (verbatim): "Compliance"
  - Teks (verbatim): "Card encryption shrinks your PCI scope. These tools cover your remaining PCI requirements."

### 7.5 "Modular components for modern payments"
- Heading (verbatim): "Modular components for modern payments"
- Paragraf (verbatim): "Start with a single capability or combine multiple. Each product is PSP-agnostic, so your logic works consistently across providers without being tied to any single one."
- Grid tiga kolom berisi baris ikon dengan judul pendek + deskripsi satu baris. Item yang NAMANYA tercatat (catatan Tole): "Card Collection", "Functions", "ASV Scans". Generation prompt format lama Tole juga menyebut "Relays", "Network Tokens", "3D Secure" sebagai item grid — nama-nama itu juga muncul di footer Fase 0 sebagai produk, jadi ketiganya dicantumkan sebagai nama item saja.
- DESKRIPSI tiap item grid TIDAK TERCATAT di fetch Tole ("full grid items not captured in the fetch") — jangan dikarang. Generation prompt format lama Tole menulis deskripsi karangan per produk (mis. "Card Collection — collect card data without it touching your servers.") — itu KARANGAN dan TIDAK dipakai. Di replika tiap item hanya menampilkan namanya + penanda deskripsi tidak tercatat.
- Jumlah total item grid TIDAK tercatat — jangan dikarang; hanya enam nama di atas yang ditampilkan.

### 7.6 "A better model for securing card data"
- Heading (verbatim): "A better model for securing card data"
- Visual encrypted payload: string token panjang yang tidak bisa dibaca (render di fetch sebagai string kontinu yang diawali "oe44kqinic85uzpg00sbcd7vmzyy3tvpbgrr4lvyijndc9c38rfnoi4r169b5yy0cyhxqysg076aqqbjlm5ttmd2k5b9nufvhn2qrpz93d4yv2tjbaepa6visu1uanuxzfq4bw9dp07si4fybq9xzkb0izxpm90t2te3ro2oaogmu1vfkgu6z14kw3tz4egcnckd9s…" — terpotong seperti tercatat, jangan dilengkapi).
  - Di samping visual payload: server dan function code snippet, dan sebuah payments logo (isi code snippet dan logo TIDAK tercatat verbatim — jangan dikarang; di replika ditampilkan sebagai panel code generik dengan penanda).
  - Label "Encrypted card payload — this is what your servers see" yang muncul di generation prompt format lama Tole adalah REKOMENDASI AUDIT, bukan teks situs asli — TIDAK dipakai sebagai teks di replika. String payload ditandai aria-hidden dengan padanan teks yang tercatat ("Your card data, encrypted" adalah padanan yang disarankan audit — di replika padanan itu ditandai sebagai padanan audit, bukan teks situs).
- Baris badge sertifikasi: empat badge (dilaporkan pihak ketiga; set persisnya TIDAK terverifikasi di homepage). Nama-nama yang dilaporkan pihak ketiga: PCI DSS 4.0.1 Level One, SOC 2 Type II, CSA STAR, EMVCo 3D Secure, GDPR, HIPAA. Di replika badge ditampilkan sebagai badge teks dengan catatan bahwa set persisnya third-party reported dan belum terverifikasi.

### 7.7 "Built for developers"
- Heading (verbatim): "Built for developers"
- Sub-teks (verbatim): "Easy to integrate and operate at scale"
- Code sample: dilaporkan ada code sample yang menunjukkan encrypt call — ISI CODE TIDAK TERCATAT verbatim. Jangan dikarang; di replika ditampilkan panel code dengan penanda.

### 7.8 Testimonial
- Dua quote Ramp tercatat dari dua sumber berbeda — keduanya dicantumkan, keduanya dari Ramp:
  - Quote 1 (verbatim, Fase 0): "What once took us over three months can now be launched in days. Northstack East has been a tremendous enabler of our ability to ship and iterate quickly." — Kevin McHale, VP of Infrastructure, Ramp.
  - Quote 2 (verbatim, catatan Tole): "At Ramp we hire strong, self-sufficient engineers. Northstack East gives them the developer experience to ship and debug independently, without wasting time on support calls." — Eli Block, Principal Engineer at Ramp.
  - Apakah kedua quote tampil di homepage yang sama, di posisi yang sama, atau satu di antaranya dari halaman lain TIDAK terverifikasi — lihat section 12. Di replika keduanya ditampilkan di section testimonial dengan atribusi masing-masing.

### 7.9 "See how teams use Northstack East"
- Heading (verbatim): "See how teams use Northstack East"
- Tiga kartu case-study. JUDUL dan ISI kartu TIDAK TERCATAT di fetch Tole ("titles not captured in the fetch") — jangan dikarang. Generation prompt format lama Tole memakai judul tile explore ("Embedded finance", "Wallet recovery", "Sensitive data") sebagai judul kartu case-study — itu KARANGAN (judul kartu tidak tercatat) dan TIDAK dipakai. Di replika ketiga kartu ditampilkan dengan penanda judul tidak tercatat.

### 7.10 "Explore more ways to use Northstack East"
- Heading (verbatim): "Explore more ways to use Northstack East"
- Tiga tile tinggi (verbatim): "Embedded finance", "Wallet recovery", "Sensitive data" — masing-masing dengan mockup phone / wallet / code dan tombol panah lingkaran violet (dilaporkan pihak ketiga).
- Deskripsi tiap tile TIDAK tercatat — jangan dikarang; di replika tiap tile hanya menampilkan judul + mockup stand-in + tombol panah.

### 7.11 Closing CTA
- Heading (verbatim): "Build your optimal payment setup"
- Sub-teks (verbatim): "You define the strategy. We provide the infrastructure to power it."
- Tombol CTA di section ini TIDAK TERCATAT di kedua sumber — jangan ditambah. Generation prompt format lama Tole menulis tombol "Get started" + "Talk to sales" dan baris "Start free in the sandbox — no credit card required." — itu KARANGAN (tidak ada di catatan observasi) dan TIDAK dipakai di replika ini.

### 7.12 Footer
- Newsletter: heading (verbatim) "Subscribe to our newsletter" — sub-teks (verbatim) "Sign up to get access to the latest product insights." — dengan input email + tombol subscribe. Form HANYA direplikasi tampilannya; TIDAK dikirim/difungsikan.
- Empat kolom tautan dengan heading (verbatim, Fase 0): PRODUCTS, COMPANY, RESOURCES, LEGAL.
  - PRODUCTS: Northstack East Payments, Network Tokens, Card Updater, 3D Secure, Fraud, Relay, Cages, Merchant of Record.
  - COMPANY: About, Careers, Blog, Press, Contact, Legal, Privacy, Terms, Security, DPA.
  - RESOURCES: Docs, API Reference, Guides, Changelog, Status, Support, Community.
  - LEGAL: Privacy Policy, Terms of Service, DPA, Security, Cookies.
  - URL tiap tautan footer TIDAK tercatat — di replika tautan memakai href "#" kecuali tautan halaman yang dibangun (Pricing, Customers) dan tautan Status (href "#", teks "All systems normal" ditampilkan di sampingnya sesuai Fase 0).
- Baris copyright (verbatim, catatan Tole): "© 2026 Northstack East Inc. All rights reserved."

### 7.13 Halaman /pricing
- H1 (verbatim, Fase 0): "Pricing"
- Paragraf pertama (verbatim, Fase 0): "Usage-based pricing."
- ISI SELEBIHNYA TIDAK TERCATAT. Harga TIDAK TERCATAT di live pricing page pada observasi ini. Harga-harga yang dilaporkan sumber pihak ketiga saling bertentangan dan TIDAK TERVERIFIKASI — Enigma Vault (8 Okt 2026) melaporkan Sandbox free, Platform $995/month plus usage (network tokens $0.03, 3D Secure $0.03 per successful authentication, card account updater $0.25, Apple Pay/Google Pay $0.01, decrypt/fingerprint $0.005); G2 melaporkan edisi lama: Hobby $0, Pro $395/month, Scale contact sales, Payments add-on $600/month, Enclaves add-on $295/instance/month, Page Protection $795/month. JANGAN tampilkan satu pun angka itu sebagai harga saat ini — di replika halaman pricing hanya berisi H1 + paragraf pertama + penanda isi tidak tercatat. Lihat section 12.

### 7.14 Halaman /customers
- H1 (verbatim, Fase 0): "Customers"
- Paragraf pertama (verbatim, Fase 0): "Companies using Northstack East to take control of their payments stack."
- ISI SELEBIHNYA TIDAK TERCATAT — di replika halaman customers hanya berisi H1 + paragraf pertama + penanda isi tidak tercatat. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Pill navigation: nav pill floating, gelap, hairline border (dilaporkan pihak ketiga).
- Toggle panel + tabel transaksi (hero): empat opsi toggle (Fase 0): "Fraud & risk", "Network tokens", "Smart routing", "3D Secure". Model interaksi ASLI: toggle yang bisa diklik untuk mengganti fitur yang ditampilkan — ISI PER TOGGLE TIDAK TERCATAT, jadi di replika toggle mengubah state aktif (aria-selected + styling aktif) dan tabel menampilkan pola yang terekam (badge "APPROVED"); isi tabel per toggle tidak dikarang. Toggle diimplementasikan sebagai tab asli (role="tablist"/role="tab", dukungan keyboard arrow-key, focus terlihat) — ini mengikuti rekomendasi aksesibilitas audit, bukan perilaku yang teramati; perilaku mouse/klik toggle-nya sendiri teramati di Fase 0.
- Product grid cards: baris ikon tiga kolom dengan judul pendek; deskripsi tidak tercatat.
- Certification badge row: badge teks kecil.
- Code snippets: server dan function code dalam dua bahasa (dilaporkan); isi tidak tercatat.
- Explore tiles: tiga tile tinggi dengan mockup dan tombol panah lingkaran violet; tombol panah dilaporkan, target tautannya tidak tercatat.
- Newsletter form: input email + subscribe di footer; tampilan saja, tidak berfungsi (tidak dikirim).
- Animasi: panel gradien hero dilaporkan "glows and drifts very slowly" oleh generation prompt format lama (tidak terverifikasi di observasi) — di replika glow dibuat statis dengan drift yang sangat lambat dan halus; section fade/rise on scroll TIDAK terverifikasi — tidak dibangun sebagai animasi yang mengubah konten; hanya transisi fade pendek pada pergantian state toggle.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 4 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Live transaction feed di dashboard hero | auto, kontinu | Baris transaksi baru masuk dari atas (mis. EV:5DQ6:RCWRX95L $1,408.26, lalu EV:52QH $1,806.56), mendorong semua baris lama turun satu tempat; "TOTAL VOLUME" naik ($52,915.77 → $57,197.66 dalam ~6 detik → $60,960.51 → $70,287.60 → $73,055.10) dan "ACCEPTANCE RATE" berdetak 94.2% → 94.3%; baris menunjukkan token EV:, tag 3DS, processor (Stripe/Braintree), APPROVED, dan jumlah; baris baru kira-kira tiap beberapa detik | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 2 | Tooltip toggle "Toggle BIN Lookup" | klik | Klik "Toggle BIN Lookup" → tooltip muncul di samping toggle: "Retrieve card metadata and verify the card before processing."; perubahan state toggle sendiri tidak jelas terlihat di screenshot | tidak tercatat | Terverifikasi — tooltip saja (sumber: observasi live batch 9, 23 Nov 2026) |
| 3 | Mega-menu Products | hover/klik | Hover/klik "Products" di nav atas → panel gelap besar tiga kolom terbuka di bawah nav (CORE: Browser Tokens, Functions, Relay; COMPLIANCE: ASV Scans, PCI DSS compliance; CARDS: 3D Secure, Apple and Google Pay, Card Account Updater, Card Collection and Display, Card Insights and Verification, Retry Signals, Pre-Chargeback Alerts, Network Tokens), halaman di belakang meredup | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 4 | Toggle demo ganti isi tabel transaksi | klik | Klik opsi "Fraud & risk" / "Network tokens" / "Smart routing" / "3D Secure" mengganti fitur yang ditampilkan; isi tabel per toggle tidak tercatat — live batch 9 hanya menguji toggle "Toggle BIN Lookup" (tooltip muncul) dan tidak mengonfirmasi apakah isi tabel berubah per toggle | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap toggle dan amati apakah isi tabel berubah per toggle, dan catat isi per toggle |
| 5 | Fade pendek saat ganti isi tabel | klik | Isi tabel bertransisi fade pendek saat toggle diganti | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Encrypted-payload string mengetik sendiri saat scroll | scroll | String payload terenkripsi mengetik sendiri saat scroll ke viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Panel gradien violet glow + drift sangat pelan | auto | Panel gradien hero berpendar dan bergerak sangat pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Section fade/rise saat scroll | scroll | Section memudar dan naik saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Elemen video/audio/peta/3D | auto | Tidak ada video, audio, peta, atau 3D di homepage | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; didukung batch 9 — tidak ada elemen video/canvas di page text) |
| 10 | Rotasi headline "payments" / "encryption" | auto | Dua state headline tercatat ("Take control of your payments" / "encryption"); apakah kata berganti otomatis (rotasi) atau dua headline statis tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati headline hero beberapa detik, catat apakah kata berganti dan jedanya |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Baris logo pelanggan ("Trusted by") | load | Logo "Trusted by" (Trawler, EMVCo, Aicpa Soc 2, dsb.) sebaris; "Trawler" terpotong di tepi kiri, mengisyaratkan marquee, tapi posisi logo identik di screenshot selisih 5 detik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati posisi logo lebih dari 5 detik dan catat apakah baris bergeser (marquee) |
| 14 | String karakter terenkripsi bergerak | scroll | String acak panjang membentang di page di belakang kartu ungu terenkripsi (EV:QKTC:XX3AMU87FW, JOHN SMITH, 11/28, VISA); gerakan string tidak bisa dikonfirmasi dari screenshot diam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati string saat scroll dan saat diam, catat apakah string bergeser atau mengetik |
| 15 | Scroll reveal section | scroll | Section "Modular components for modern payments" dan "A better model for securing card data" muncul utuh; tidak ada fade/slide yang tertangkap di tengah jalan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll pelan dan amati apakah section fade/slide masuk viewport |

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber.
- Rotasi headline "encryption": dua state tercatat ("Take control of your payments" / "encryption"); apakah rotasi itu animasi transien atau dua headline statis TIDAK terverifikasi. Di replika kedua state berganti perlahan dan keadaan akhirnya selalu teks yang bisa dibaca — JANGAN bekukan teks acak tengah animasi sebagai teks final (tidak ada teks acak di sini; kedua state adalah teks normal).
- String payload terenkripsi: aria-hidden dengan padanan teks (lihat 7.6) — padanan itu rekomendasi audit, ditandai sebagai padanan, bukan teks situs.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Log in" / "Get Started" → halaman login/signup (tidak dimasuki saat observasi); klik tautan footer → halaman terkait.
- Form newsletter di footer: tampilan saja; TIDAK dikirim saat observasi dan TIDAK berfungsi di replika (submit dicegah).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Catatan pihak ketiga (TIDAK terverifikasi di sini): pada 390px halaman tumbuh menjadi 10,704px (dari 7,151px di desktop — keduanya third-party reported), panel toggle dan tabel menumpuk full-width, tiga kolom produk menjadi satu list, tautan footer menumpuk satu kolom. Itu laporan pihak ketiga, bukan observasi — di replika hanya ada fallback responsif dasar (kolom ditumpuk di bawah 820px) yang ditandai sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero yang tercatat; tidak ada tombol di closing CTA yang tercatat.
- Tidak ada harga di homepage dan tidak ada harga terverifikasi di halaman /pricing (lihat 7.13).
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada kolom pencarian, keranjang, atau checkout di situs publik.
- Tidak ada pemutar video/audio.
- Halaman di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan/menulis MENAMBAH: teks announcement karangan, tombol hero/CTA ("Get started", "Talk to sales"), baris sandbox ("Start free in the sandbox — no credit card required."), label payload ("Encrypted card payload — this is what your servers see"), deskripsi grid karangan, judul case-study karangan, dan "memperbaiki" kontras headline — itu instruksi/rekomendasi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan satu pun dari itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Fase 0 (browser live): "The payments infrastructure that puts you back in control. Process payments, cut costs, and reduce risk by routing smarter and keeping your customers' data secure." Tole (fetch): "Collect, store, and forward card data without exposing raw data to your infrastructure, cutting PCI requirements by up to 95%." Build mengikuti Fase 0. Perlu cek ulang live.
- KONFLIK TOGGLE DEMO: Fase 0: "Fraud & risk", "Network tokens", "Smart routing", "3D Secure". Tole: "Encryption", "Relay", "BIN Lookup", "3D Secure". Build mengikuti Fase 0. Perlu cek ulang live.
- KONFLIK HEADING FOOTER kolom keempat: Fase 0 "LEGAL" vs Tole "Legal & Compliance". Build mengikuti Fase 0.
- Teks announcement bar persis — tidak tercatat (hanya pill "New" yang dilaporkan pihak ketiga).
- Isi dropdown nav (Products dll.) — tidak tercatat.
- Perilaku header saat scroll — tidak tercatat.
- Nilai baris tabel transaksi (card ID, processor tag, total volume, angka acceptance rate) — tidak tercatat.
- Isi tabel per toggle demo — tidak tercatat; apakah isi berubah per toggle tidak terverifikasi.
- Deskripsi tiap item product grid + jumlah total item grid — tidak tercatat.
- Isi code snippet (server/function, dua bahasa) dan payments logo di section 7.6 — tidak tercatat verbatim.
- Set persis badge sertifikasi di homepage — third-party reported (PCI DSS 4.0.1 Level One, SOC 2 Type II, CSA STAR, EMVCo 3D Secure, GDPR, HIPAA), tidak terverifikasi di homepage.
- Isi code sample section "Built for developers" — tidak tercatat verbatim.
- Apakah kedua quote Ramp tampil di homepage yang sama / posisi yang sama — tidak terverifikasi.
- Judul dan isi tiga kartu case-study "See how teams use Northstack East" — tidak tercatat.
- Deskripsi tiga tile explore — tidak tercatat; target tautan tombol panah tidak tercatat.
- Tombol di closing CTA — tidak tercatat.
- Isi halaman /pricing selain H1 + paragraf pertama — tidak tercatat; semua harga pihak ketiga bertentangan dan tidak terverifikasi ($995/mo vs $395/mo dkk. — lihat 7.13).
- Isi halaman /customers selain H1 + paragraf pertama — tidak tercatat.
- Isi halaman Docs, Company, dan halaman produk (Northstack East Payments, Network Tokens, Card Updater, 3D Secure, Fraud, Relay, Cages, Merchant of Record) — tidak tercatat; tidak dibangun pada pass ini.
- Rotasi headline "encryption": animasi transien vs dua headline statis — tidak terverifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Tinggi halaman 7,151px desktop / 10,704px mobile — third-party reported, tidak terverifikasi di sini.
- Semua nilai hex dan nama font: third-party reported (pengukuran live-DOM ala Emblematic/getdesign.md; BestSaaSWebDesigns, Nov 2026), bukan dari Northstack East dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- 2022-vs-SAAT-INI / Godly-vs-live: entri Godly mengkurasi positioning lama "Effortless Encryption for Developers"; live site 22 Nov 2026 memimpin dengan payments. Spesifikasi dan build mengikuti live site saat ini.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: product screenshot, mockup phone/wallet/code, dan logo tidak bisa disalin mentah — replika memakai mockup yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK TOGGLE DEMO (batch 9, 23 Nov 2026): observasi live mengklik toggle berlabel "Toggle BIN Lookup" — label itu cocok dengan set Tole ("Encryption", "Relay", "BIN Lookup", "3D Secure"), BUKAN set Fase 0 ("Fraud & risk", "Network tokens", "Smart routing", "3D Secure") yang dipakai build. Mungkin kedua set tampil di state demo yang berbeda, atau set toggle live sudah berubah sejak Fase 0. Perlu observasi ulang: catat semua label toggle yang tampil di hero dan isi tabel per toggle.
- KONFLIK NILAI TABEL TRANSAKSI (batch 9, 23 Nov 2026): §7.3 lama mencatat nilai baris/total volume/acceptance rate "TIDAK TERCATAT", tapi live batch 9 merekam contoh nyata — baris EV:5DQ6:RCWRX95L $1,408.26 dan EV:52QH $1,806.56, TOTAL VOLUME $52,915.77 → $73,055.10, ACCEPTANCE RATE 94.2% → 94.3% — dan feed berubah terus-menerus, jadi nilai-nilai itu snapshot sesaat, bukan nilai statis; baris stand-in statis di build sudah tidak sesuai live.
- KONFLIK ISI DROPDOWN PRODUCTS (batch 9, 23 Nov 2026): §7.2 lama mencatat isi dropdown Products "TIDAK tercatat", tapi live batch 9 merekam isi lengkap panel tiga kolom (CORE: Browser Tokens, Functions, Relay; COMPLIANCE: ASV Scans, PCI DSS compliance; CARDS: 3D Secure, Apple and Google Pay, Card Account Updater, Card Collection and Display, Card Insights and Verification, Retry Signals, Pre-Chargeback Alerts, Network Tokens). Build yang menjadikan Products tautan biasa kini bertentangan dengan live.
- KONFLIK STRING TERENKRIPSI (batch 9, 23 Nov 2026): klaim lama Tole "string mengetik sendiri saat scroll" TIDAK terkonfirmasi — live string panjang teramati membentang di belakang kartu ungu, tapi gerakannya tidak bisa dikonfirmasi dari screenshot diam; klaim mengetik tetap TIDAK terverifikasi.
- KONFLIK SCROLL REVEAL (batch 9, 23 Nov 2026): klaim lama "section fade/rise saat scroll" TIDAK terkonfirmasi — live section "Modular components for modern payments" dan "A better model for securing card data" muncul utuh tanpa fade/slide yang tertangkap; bukan bukti tidak ada reveal, hanya belum teramati.
