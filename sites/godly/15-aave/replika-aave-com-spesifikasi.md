# SPESIFIKASI REPLIKA — Northstack Works
# URL: https://northstackworks.example
# JENIS SITUS: Company profile / landing page untuk produk DeFi (multi-page)
# Tanggal observasi: 22 Nov 2026 (desktop, live)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# the gallery tidak mempublikasikan hex atau nama font — warna dan tipografi di bawah
# hanya dideskripsikan seperti yang terlihat.
# Sumber: gallery-research-2-2026-11-22.md Section 4 "Northstack Works" (observasi live Fase 1)
# dan gallery-fase-0-batch2-2026-11-22.md Section 15 "Northstack Works" (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Northstack Works
- URL: https://northstackworks.example
- JENIS SITUS: Company profile / landing page untuk produk DeFi — satu halaman
  panjang yang mempresentasikan produk Northstack Works (aplikasi tabungan, Northstack Works Pro, pasar
  lending, Northstack Works Kit) untuk satu perusahaan/protokol. Bukan toko, bukan blog
  murni, bukan portofolio, bukan SaaS dashboard.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Menu atas (dropdown): Products, Solutions,
  Resources, About; tombol "Use Northstack Works" di kanan atas.
- Halaman utama (ditiru dulu): Homepage — https://northstackworks.example — semua section
  homepage dicapai dengan scroll satu halaman panjang.
- Halaman 2: Northstack Works Pro — halaman produk (northstackworks.example ditampilkan di mockup
  browser pada homepage; path halaman di situs northstackworks.example tidak tampil di
  tampilan homepage). Dicapai dari menu Products / footer "Northstack Works Pro".
  Isi halaman Pro yang teramati hanya sebatas section "Northstack Works Pro" di homepage
  (lihat §7.5) — isi halaman Pro mandiri TIDAK teramati.
- Halaman 3: Blog — halaman indeks Blog (path tidak tampil di tampilan
  homepage). Dicapai dari footer Resources "Blog". TIDAK ADA satu pun entri
  blog yang bernama/tercatat dalam observasi — jangan dikarang.
- Halaman-halaman lain yang HANYA bernama di footer (isi tidak teramati):
  Products — Northstack Works App, Northstack Works V3; Solutions — Northstack Works Kit, Stable Vaults, Push,
  NSD + sNSD, Northstack Works for Agents, Documentation, Partners; Resources — Brand,
  FAQs, Help & Support, Policy, Security, Insights, Governance, Bug Bounty;
  About — Northstack Works Labs, Careers, Contact, Press; Legal & Privacy — Legal Hub,
  Verify Contact, Manage Analytics. (Path tiap item tidak tampil di tampilan
  homepage.)
- "Use Northstack Works" mengarah ke aplikasi yang di-gate wallet — hanya tampilan luar
  yang bisa direplikasi; aplikasi itu sendiri TIDAK dibangun.
- Hierarki: homepage halaman primer; Northstack Works Pro dan Blog halaman sekunder yang
  ditiru. Urutan replikasi: homepage, lalu Northstack Works Pro, lalu Blog.
- Sifat konten: DINAMIS — angka on-chain live di homepage (net deposits,
  users, lifetime deposits, lifetime borrows, monthly volume, interest earned,
  Total Deposits / Total Loans di mockup Pro, dan chart pertumbuhan supply-APY
  DLRC dari data on-chain). Semua angka itu adalah SNAPSHOT 22 Nov 2026,
  bukan nilai live. Konten lainnya statis (teks marketing tetap).
- Tidak ada video, audio, peta, 3D, atau embed yang teramati. Multi-bahasa:
  pemilih bahasa di footer, sekitar 30 bahasa termasuk Bahasa Indonesia
  (lihat §7.12). Tidak ada toggle gelap/terang yang teramati.
- Tidak ada login/paywall selain wallet-gate pada aplikasi "Use Northstack Works".

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih dengan gradien lavender pucat ~#FFFFFF → ~#F3F0FB
  (perkiraan) — gradien putih ke lavender pucat.
- Teks utama: hitam ~#000000–#111111 (perkiraan).
- Teks sekunder: abu gelap/sedang ~#555555–#6B6B6B (perkiraan).
- Tombol utama: pill hitam ~#000000 dengan teks putih ("Use Northstack Works",
  "Download Now").
- Section Northstack Works Pro: latar hitam penuh ~#000000–#0A0A0A (perkiraan), teks putih.
- Mockup telepon: putih dan hitam, dengan bar chart violet/ungu
  ~#7C5CFF–#8B7CFF (perkiraan) dan aksen hijau/merah kecil.
- Aksen: violet/ungu pada chart dan ikon; hijau dan merah pada aksen kecil
  di mockup telepon.
- Garis/divider: abu muda ~#E5E5E5 (perkiraan).
- Kartu pasar: latar putih dengan border abu muda tipis.

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif geometris yang bersih dan polos di seluruh
  situs (tidak ada nama font yang dipublikasikan — jangan karang nama font;
  pakai sans-serif geometris sistem yang mirip).
- Headline hero: SANGAT BESAR, rapat (tight), hitam, berat tebal teramati
  ("The World's Savings App") — berat persis tidak dinamai di observasi;
  tulis "bold (teramati)".
- Angka besar: besar, tabular (mis. "$29.2B", "6.50%").
- Teks isi: sans-serif polos ukuran sedang, berat regular (teramati).
- Label kecil/section: sans-serif polos, ukuran kecil.
- Radius sudut: pill membulat penuh pada tombol ("Use Northstack Works", "Download Now");
  kartu dan mockup bersudut membulat sedang; mockup telepon bersudut membulat
  besar (bentuk ponsel).
- Bayangan: lembut/halus pada mockup telepon dan kartu (teramati sebagai
  bayangan ringan, bukan datar penuh).
- Divider: garis hairline tipis antar section.

## 5. LAYOUT UMUM
- Container tengah dengan padding sisi; halaman panjang satu kolom, section
  demi section dari atas ke bawah.
- Header: satu baris di atas (logo kiri, menu tengah, tombol "Use Northstack Works"
  kanan). Perilaku header saat scroll tidak terverifikasi.
- Section Northstack Works Pro: full-bleed hitam, memutus latar putih/lavender.
- Jarak antar-section: longgar, dengan ruang putih besar di sekitar headline
  dan kartu.
- Kartu pasar: tiga kartu berdampingan (grid 3 kolom di desktop).
- Angka "Trusted by Default": grid angka-angka.
- Footer: lima kolom tautan + baris sosial + pemilih bahasa + disclaimer
  legal panjang.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Cookie banner (di bawah, muncul saat load)
2. Header (logo + menu + "Use Northstack Works")
3. Hero — "The World's Savings App" + mockup telepon
4. "Northstack Works in numbers" — "The world's largest onchain lending network"
5. "Stay Updated" — blok email pertama
6. Northstack Works Pro (section hitam) — "The Full Power of DeFi" + mockup browser
7. "Markets for every strategy." — tiga kartu pasar
8. Northstack Works Kit — "Build with Northstack Works"
9. "The best build with Northstack Works." — carousel partner
10. "Trusted by Default" — angka-angka
11. "The home of stablecoins." — chart pertumbuhan
12. "FAQs" — accordion (collapsed) + "Learn More About Northstack Works"
13. "Stay Updated" — blok email kedua
14. Footer — lima kolom + sosial + bahasa + disclaimer legal
Halaman Northstack Works Pro: header + hero Pro + mockup browser northstackworks.example +
footer (isi halaman Pro mandiri tidak teramati — lihat §12).
Halaman Blog: header + heading "Blog" + footer (tidak ada entri blog yang
tercatat dalam observasi — lihat §12).

## 7. PER SECTION
### 7.1 Cookie banner (bawah halaman, muncul saat load)
- Teks (terpotong di catatan observasi — pertahankan terpotong):
  "We value your privacy…"
- Tiga tombol: "Accept All" / "Reject All" / "Manage Preferences".
- Perilaku teramati: "Reject All" diklik dan banner menutup.
- Perilaku "Accept All" dan "Manage Preferences" TIDAK terverifikasi.

### 7.2 Header
- Kiri: logo Northstack Works — tiga titik kecil dalam busur di atas kata lowercase
  "Northstack Works".
- Tengah: tombol menu "Products", "Solutions", "Resources", "About"
  (dropdown — isi Products terverifikasi Fase 2 batch 10: tiga kartu Northstack Works
  App, Northstack Works Pro V4, Northstack Works V3; isi Solutions/Resources/About TIDAK tercatat
  dalam observasi).
- Kanan: pill hitam "Use Northstack Works".
- Tidak ada: kolom pencarian, ikon keranjang/akun, jam live.

### 7.3 Hero
- Ikon: Northstack Works App icon (di atas headline).
- Headline (sangat besar, tengah): "The World's Savings App"
- Sub-teks: "Get paid every second with global rates and Balance Protection."
- Tombol: pill hitam "Download Now"; tautan/teks "Learn More".
- Teks: "Available on PhoneOS and DroidOS."
- Mockup telepon (dua mockup telepon putih dan hitam, dengan bar chart):
  teks yang teramati di mockup — "Earning 6.50%", "6.50% Annual Percentage
  Yield", "$9,326.45", "$92,603", "Boost your rate by 0.50%".
- TIDAK ADA tombol lain di hero.

### 7.4 "Northstack Works in numbers"
- Judul section: "Northstack Works in numbers"
- Sub-teks: "The world's largest onchain lending network"
- Tiga statistik (SNAPSHOT 22 Nov 2026 — data on-chain live):
  - "Net deposits $29.2B"
  - "Users 2.5M+"
  - "Founded 2017"

### 7.5 "Stay Updated" (blok email — muncul DUA kali: setelah "Northstack Works in
### numbers" dan sebelum footer)
- Judul: "Stay Updated"
- Teks: "Be the first to hear about news from Northstack Works Labs."
- Form: textbox "Email" + tombol "Notify Me" (disabled saat kosong).
- Perilaku teramati: tombol disabled saat textbox kosong; TIDAK ADA email
  yang dimasukkan atau disubmit saat observasi.

### 7.6 Northstack Works Pro (section hitam penuh)
- Ikon: Northstack Works Pro icon.
- Judul: "The Full Power of DeFi"
- Sub-teks: "Earn, borrow and swap. Built on Northstack Works v4."
- Tombol: "Get Started" dan "Learn More".
- Mockup browser northstackworks.example — teks yang teramati:
  - "Borrow"
  - "Total Deposits $29.51B"
  - "Total Loans $11.91B"
  - Tabel "Main Market" dengan aset: Tetra USD, Dollar Coin, NSD, Ether,
    Baseline WBTC, dengan borrow APY termasuk Tetra 3.98% dan Dollar Coin
    3.32%. Borrow APY untuk NSD, Ether, dan Baseline WBTC TIDAK tercatat
    dalam observasi — jangan dikarang.
- Angka "$29.51B" dan "$11.91B" adalah SNAPSHOT 22 Nov 2026.

### 7.7 "Markets for every strategy."
- Judul: "Markets for every strategy."
- Sub-teks: "From conservative stablecoin configurations to higher-yield
  arrangements, choose the market that matches how you earn and borrow."
- Tiga kartu pasar:
  1. "Main" — label "General Purpose" — "The broadest market on Northstack Works with
     competitive rates across a wide range of collateral." — ikon: Northstack Works,
     DLRC, wETH, wBTC, LYNK, "+4 More".
  2. "Bluechip" — label "Collateral-Isolated" — "Deposit assets and borrow
     stablecoins against them, with the assurance that your collateral
     isn't le…" — TEKS TERPOTONG di catatan observasi, pertahankan terpotong
     dengan "…" — ikon: wETH, wsETH, wBTC, bsBTC.
  3. "Ethera Correlated" — label "Strategy-Isolated" — "Borrow USDr
     against Ethera assets like USDr, sUSDr, and sUSDr Pendulum tokens for
     looping." — ikon: PT-sUSDr, PT-USDr, sUSDr, USDr.

### 7.8 Northstack Works Kit
- Judul: "Build with Northstack Works"
- Sub-teks: "Launch lending, yield, and onchain financial experiences with
  Northstack Works's integration stack."
- Tombol: "Start Building" dan "Talk to Sales".

### 7.9 "The best build with Northstack Works." (carousel partner)
- Judul: "The best build with Northstack Works."
- Sub-teks: "Reach millions of users and access billions in capital with a
  few lines of code."
- Carousel dengan tombol "Previous" / "Next" — enam item (verbatim):
  - "Shopdrop — 21M+ users with yield powered by Northstack Works."
  - "Krakenly — ~60% lending market share."
  - "MaskWallet — 100M+ users with access to Northstack Works-powered yield."
  - "Capstone — $360M+ supplied, 90% of stcUSD yield from Northstack Works."
  - "Ethera — $10B reached in 500 days."
  - "Kinetrix by Harbor Bank — Harbor Bank validated institutional DeFi
    on Northstack Works."
- Perilaku carousel (klik Previous/Next): klik "Next" di Fase 2 batch 10
  (23 Nov 2026) tidak menghasilkan pergeseran terlihat (partner pertama
  tetap Shopdrop) — perilaku slide tetap TIDAK terverifikasi. Jangan tambahkan
  auto-play (tidak teramati).

### 7.10 "Trusted by Default"
- Judul: "Trusted by Default"
- Sub-teks (terpotong di catatan observasi — pertahankan terpotong): "Six
  years of uninterrupted operation. Trillions deposited. Independently
  audited, onchain, and open…"
- Enam angka (SNAPSHOT 22 Nov 2026):
  - "6+ Years — Of uninterrupted operation."
  - "$3.46T — Lifetime deposits."
  - "$1T — Lifetime borrows."
  - "$88.44B — Monthly volume across markets."
  - "$1.92B — Interest earned by lenders."
  - "SOC 2 Type 2 — Annual security audit."

### 7.11 "The home of stablecoins."
- Judul: "The home of stablecoins."
- Sub-teks: "Northstack Works is the most used protocol for stablecoin lending and
  borrowing across DeFi."
- Sub-judul: "Earn more with stablecoins on Northstack Works."
- Chart: "Growth of $10,000 DLRC based on historical rates." — tiga nilai
  (SNAPSHOT 22 Nov 2026):
  - "Northstack Works (DLRC) $12,321"
  - "T-Bills $11,851"
  - "Savings Account $10,152"
- Footnotes (verbatim):
  - "DLRC supply APY from on-chain data (Northstack Works V2+V3 Etherium Chain)"
  - "T-Bill: 3-month secondary market rate"
  - "Savings: FDIA national avg"

### 7.12 "FAQs"
- Judul: "FAQs"
- Empat pertanyaan COLLAPSED (tidak diklik saat observasi 22 Nov; klik
  "What is Northstack Works?" di Fase 2 batch 10 membuka jawaban dan section
  mengembang — isi jawaban TIDAK tercatat dalam observasi, jangan dikarang):
  - "What is Northstack Works?"
  - "Where are supplied tokens stored?"
  - "Does Northstack Works have risks?"
  - "What is the Northstack Works token?"
- Isi jawaban TIDAK tercatat dalam observasi — jangan dikarang.
- Tautan: "Learn More About Northstack Works".

### 7.13 Footer
- Lima kolom (verbatim, urutan seperti di catatan):
  - "Products" — Northstack Works App, Northstack Works Pro, Northstack Works V3
  - "Solutions" — Northstack Works Kit, Stable Vaults, Push, NSD + sNSD, Northstack Works for
    Agents, Documentation, Partners
  - "Resources" — Blog, Brand, FAQs, Help & Support, Policy, Security,
    Insights, Governance, Bug Bounty
  - "About" — Northstack Works Labs, Careers, Contact, Press
  - "Legal & Privacy" — Legal Hub, Verify Contact, Manage Analytics
- Social links (nama saja yang tercatat): X, Lensfeed, Cliptok Social, Linkline,
  Chatdeck, Codehub, Dunefield, TokenLogix, DefiAlpaca, Token Console.
- Pemilih bahasa: English plus sekitar 30 bahasa, termasuk Bahasa
  Indonesia. Bahasa yang bernama di Fase 0: English, 中文, العربية,
  Español, Deutsch, Português, हिन्दी, 日本語, Français, Русский,
  Tiếng Việt, 한국어, Bahasa Indonesia, Italiano, ไทย, dan lainnya.
  Jumlah persis bahasa TIDAK terverifikasi (catatan menyebut "about 30"
  dan Fase 0 menyebut "~28").
- Disclaimer legal panjang — awal teks (terpotong di catatan observasi,
  pertahankan terpotong): "northstackworks.example provides information and resources
  about the fundamentals of the decentralised non-custodia…"
- Baris copyright persis TIDAK tercatat dalam observasi.

## 8. KOMPONEN & INTERAKSI
- Cookie banner: muncul di bawah saat load; "Reject All" menutupnya
  (terverifikasi). "Accept All" / "Manage Preferences" tidak terverifikasi.
- Nav dropdown: tombol "Products", "Solutions", "Resources", "About"
  adalah dropdown; Products terverifikasi — panel tiga kartu (Northstack Works App,
  Northstack Works Pro V4, Northstack Works V3) muncul saat hover/klik dan hilang setelah scroll
  (Fase 2 batch 10). Isi Solutions/Resources/About TIDAK tercatat.
- "Use Northstack Works": tombol pill hitam — mengarah ke aplikasi wallet-gated
  (tidak dibangun).
- Form email "Stay Updated": textbox "Email" + "Notify Me" disabled saat
  kosong; perilaku saat terisi dan perilaku submit TIDAK terverifikasi
  (tidak ada yang disubmit).
- Carousel partner: tombol "Previous" / "Next"; klik "Next" di Fase 2
  batch 10 tidak menghasilkan pergeseran terlihat (partner pertama tetap
  Shopdrop) — perilaku slide tetap TIDAK terverifikasi; TIDAK ADA auto-play
  yang teramati — jangan tambahkan.
- FAQ: accordion, keempat pertanyaan collapsed secara default; klik
  "What is Northstack Works?" membuka jawaban dan section mengembang (terverifikasi
  Fase 2 batch 10); isi jawaban TIDAK tercatat verbatim.
- Angka: semua angka on-chain adalah nilai statis hasil snapshot observasi
  di tampilan akhir; tidak ada animasi count-up yang teramati.
- Animasi: animasi di dalam mockup telepon atau chart TIDAK teramati.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Cookie banner menutup (Reject All) | klik | Banner bawah "We value your privacy…"; klik "Reject All" menutupnya; "Accept All"/"Manage Preferences" tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Mega-menu Products | hover / klik "Products" di nav atas | Panel dropdown muncul di bawah nav dengan tiga kartu (Northstack Works App — Savings for everyone; Northstack Works Pro V4 — The full power of DeFi; Northstack Works V3 — The original DeFi protocol); panel hadir saat hover di atas page dan hilang setelah scroll | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10, 23 Nov 2026; end state saja — fase drop/fade tidak tertangkap) |
| 3 | FAQ accordion | klik "What is Northstack Works?" | Teks jawaban muncul di bawah heading dan section mengembang; FAQ lain tetap collapsed | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10, 23 Nov 2026; end state saja — isi jawaban tidak tercatat verbatim) |
| 4 | Carousel partner (Previous/Next) | klik "Next" | Klik "Next" di batch 10 tidak menghasilkan pergeseran terlihat: partner pertama tetap "Shopdrop — 21M+ users with yield powered by Northstack Works", diikuti Krakenly, MaskWallet, Capstone, Ethera, Kinetrix; tidak ada auto-play yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku klik Previous/Next dan apakah ada auto-play (klik Next di sesi ini tidak menghasilkan perubahan terlihat; jangan simpulkan carousel tidak punya animasi) |
| 5 | Form email "Stay Updated" (Notify Me) | klik | Textbox "Email" + tombol "Notify Me" disabled saat kosong; perilaku saat email terisi dan setelah submit tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: state tombol setelah email diisi dan perilaku submit |
| 6 | Hero — mockup telepon / saldo tidak berdetak | load | Tiga mockup HP, saldo "$9,128.74", APY "6.25%", dan latar gradien ungu berada di posisi identik di screenshot selisih menit; saldo tidak berdetak meski copy berbunyi "Get paid every second"; upaya pengukuran pixel diblokir browser (target_blocked) dan tidak di-retry | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: float halus gradien/mockup HP, tick saldo, dan durasi/easing (tidak ada gerakan terdeteksi di stills sesi ini; bukan bukti tidak ada animasi) |
| 7 | Chart pertumbuhan stablecoin / interface borrow Northstack Works Pro | scroll / load | Chart DLRC-vs-T-Bills dan interface borrow Northstack Works Pro sudah terlihat utuh saat di-scroll ke view; interface borrow terekspos sebagai PluginObject dan tampil sebagai gambar interface borrow yang tampak statis di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: animasi chart, dan apakah interface borrow PluginObject interaktif atau video (tidak bisa dipastikan di sesi ini) |
| 8 | Angka on-chain (count-up?) | load | Angka $29.2B net deposits, 2.5M+ users, $3.46T lifetime deposits tampil sebagai nilai statis snapshot observasi; tidak ada animasi count-up yang teramati | tidak tercatat | BELUM TERAMATI — tidak ada count-up yang teramati (perlu observasi ulang untuk memastikan) |
| 9 | Scroll reveal | scroll | TIDAK ada scroll reveal terdeteksi di batch 10: interface Northstack Works Pro, kartu market, angka "$3.46T lifetime deposits", dan chart sudah terlihat utuh saat di-scroll ke view | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll reveal apa pun (scroll browser melompat di sesi ini, durasi tidak bisa diukur persis) |
| 10 | Nav dropdown Solutions / Resources / About | hover / klik | Hanya dropdown Products yang terverifikasi (baris 2); isi dan perilaku buka/tutup Solutions, Resources, About belum teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan perilaku buka/tutup ketiga dropdown ini |
- State komponen: disabled state teramati (tombol "Notify Me" disabled saat
  email kosong). Empty/no-data, loading, dan error state tidak teramati.
  Hover state tidak diverifikasi sistematis.
- Filter/sort/search, pagination, "load more", infinite scroll: TIDAK ADA
  yang teramati di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Alur yang teramati:
  1. Cookie banner → klik "Reject All" → banner menutup.
  2. Email "Stay Updated" → ketik email → tombol "Notify Me" aktif
     (perilaku saat terisi TIDAK terverifikasi; tidak ada submit yang
     dilakukan).
  3. "Use Northstack Works" → aplikasi wallet-gated (di luar jangkauan replika).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat
  observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop). Layout tablet dan mobile
  BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di
  sesi observasi, dan tidak dilakukan pergantian ukuran perangkat. Jangan
  asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger
  yang teramati di ukuran desktop; apakah muncul di mobile BELUM
  TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form kontak, kotak pencarian, form login, keranjang, checkout,
  atau harga jual di homepage (angka "$29.2B", "$3.46T", dsb. adalah data
  on-chain, bukan harga beli).
- Tidak ada popup atau modal selain cookie banner; tidak ada newsletter
  selain blok "Stay Updated".
- Tidak ada tombol CTA di section "Trusted by Default", "The home of
  stablecoins.", atau "FAQs" selain tautan "Learn More About Northstack Works".
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada
  filter/sort/search; tidak ada video player, audio, peta, penampil 3D,
  atau embed sosial; tidak ada toggle gelap/terang; tidak ada komentar;
  tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada halaman aplikasi Northstack Works (wallet-gated) yang bisa ditiru isinya.

## 12. YANG BELUM PASTI
- Isi dropdown menu header — Products TERVERIFIKASI live Fase 2 batch 10
  (23 Nov 2026): tiga kartu Northstack Works App / Northstack Works Pro V4 / Northstack Works V3 (lihat §8A
  baris 2). Isi dropdown Solutions, Resources, About masih tidak tercatat;
  JANGAN dikarang dari isi footer.
- FAQ accordion TERVERIFIKASI live Fase 2 batch 10: klik "What is Northstack Works?"
  membuka jawaban dan section mengembang (lihat §8A baris 3); isi jawaban
  TIDAK tercatat verbatim — jangan dikarang.
- Carousel partner: klik "Next" di Fase 2 batch 10 tidak menghasilkan
  pergeseran terlihat (partner pertama tetap Shopdrop) — perilaku slide belum
  terkonfirmasi; jangan simpulkan carousel tidak punya animasi.
- Nilai hero mockup BERBEDA antar observasi: 22 Nov 2026 mencatat saldo
  "$9,326.45" dan "Earning 6.50%", sedangkan live 23 Nov 2026 (batch 10)
  menampilkan "$9,128.74" dan APY "6.25%" — angka dinamis live, bukan
  kesalahan catat; replika memakai snapshot 22 Nov 2026.
- Isi halaman Northstack Works Pro mandiri — hanya section Pro di homepage yang
  teramati; halaman Pro sendiri tidak dibuka.
- Entri Blog — TIDAK ADA satu pun entri blog yang bernama dalam observasi;
  halaman Blog replika tidak berisi entri apa pun.
- Jawaban FAQ — tidak tercatat; accordion replika tetap collapsed dan
  jawaban ditandai belum terekam, bukan dikarang.
- Borrow APY NSD, Ether, dan Baseline WBTC di tabel Main Market — tidak
  tercatat; hanya Tetra 3.98% dan Dollar Coin 3.32% yang teramati.
- Perilaku klik carousel Previous/Next dan perilaku "Accept All" /
  "Manage Preferences" pada cookie banner — tidak terverifikasi.
- Perilaku tombol "Notify Me" saat email terisi dan setelah submit — tidak
  terverifikasi (tidak ada submit yang dilakukan).
- Animasi di dalam mockup telepon dan chart pertumbuhan — tidak teramati.
- Perilaku header saat scroll — tidak terverifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Teks lengkap disclaimer legal footer — terpotong di catatan observasi
  ("…non-custodia…"); teks lengkapnya tidak tercatat.
- Teks lengkap sub-teks "Trusted by Default" — terpotong ("…and open…");
  teks lengkapnya tidak tercatat.
- Teks lengkap deskripsi kartu "Bluechip" — terpotong ("…isn't le…");
  teks lengkapnya tidak tercatat.
- Teks lengkap cookie banner — terpotong ("We value your privacy…");
  teks lengkapnya tidak tercatat.
- Baris copyright footer — tidak tercatat dalam observasi.
- Href tiap tautan footer dan menu — path tidak tampil di tampilan
  homepage; tautan di replika mengarah ke halaman replika yang ada
  (homepage / Northstack Works Pro / Blog) atau "#" bila halamannya tidak dibangun.
- Jumlah persis bahasa di pemilih bahasa — catatan menyebut "about 30"
  (research) dan "~28" (Fase 0); angka persis tidak terverifikasi.
- Konten dinamis: semua angka on-chain adalah SNAPSHOT 22 Nov 2026 —
  di replika dibangun sebagai teks statis snapshot dan dicatat di laporan
  verifikasi bahwa nilainya bukan live.
- Foto/gambar berhak cipta: mockup telepon, mockup browser, ikon Northstack Works App /
  Northstack Works Pro, dan gambar/chart asli tidak bisa disalin mentah — replika
  memakai pengganti yang paling mirip (bentuk/gaya yang dideskripsikan)
  dan mencatatnya sebagai perbedaan di laporan verifikasi.
