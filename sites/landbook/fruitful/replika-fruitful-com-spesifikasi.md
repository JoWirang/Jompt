# SPESIFIKASI REPLIKA — SyncHarbor House
# URL: https://syncharborhouse.example
# JENIS SITUS: Company profile / landing page (membership personal-finance berbayar; dashboard SaaS di balik login)
# Tanggal observasi: 22 Nov 2026 (Land-book detail Verified Nov 17, 2026; observasi live 22 Nov 2026)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: landbook-research-2-2026-11-22.md bagian "## 1. SyncHarbor House" (SATU-SATUNYA sumber fakta)
# dan landbook-fase-0-batch2-2026-11-22.md bagian "## 1. SyncHarbor House" (Fase 0).
# Land-book detail: https://syncharborhouse.example
# Land-book: 7 saves, Verified Nov 17; Category Landing; styles Pastel Colors, Animation,
# Big Footer; industries Finance, Tech; typography Sans Serif; types SaaS, Mobile App,
# Software; platform Webflow; Sections 11, Headlines 5.

---

## 1. IDENTITAS
- Nama situs: SyncHarbor House
- URL: https://syncharborhouse.example
- JENIS SITUS: Company profile / landing page — membership personal-finance berbayar
  (personal money system + real human guide). Bukan toko, bukan blog, bukan portofolio.
  Dashboard anggota (SaaS) berada di balik login di syncharborhouse.example dan TIDAK termasuk
  halaman yang ditiru isinya (lihat §2 dan §12).
- Judul halaman (Land-book): "SyncHarbor House — Your money, finally figured out"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage + halaman produk Membership + Guides + Pricing.
- Halaman utama (ditiru dulu): Homepage — https://syncharborhouse.example
- Halaman 2: Pricing — https://syncharborhouse.example — dua paket (Free dan Premium),
  dibuka dan dibaca isi teksnya pada observasi ini. Dicapai dari link footer homepage "Pricing".
- Halaman 3: Guidance — /guidance — dicapai dari dropdown Membership di header (versi Fase 0).
  ISI HALAMAN INI TIDAK TERCATAT dalam research file — tidak dibangun, lihat §12.
- Halaman 4: Save & Spend — /cash-and-card — dicapai dari dropdown Membership di header
  (versi Fase 0). ISI HALAMAN INI TIDAK TERCATAT dalam research file — tidak dibangun, lihat §12.
- Halaman 5: Invest — dicapai dari dropdown Membership di header (versi Fase 0).
  ISI HALAMAN INI TIDAK TERCATAT dalam research file — tidak dibangun, lihat §12.
- Halaman 6: Guides — /guides — dicapai dari header (versi Fase 0).
  ISI HALAMAN INI TIDAK TERCATAT dalam research file — tidak dibangun, lihat §12.
- Di balik login/paywall: dashboard anggota di https://syncharborhouse.example + membership
  berbayar. TIDAK DIBANGUN — hanya tampilannya dari luar yang dicatat (tombol "Log in" di header).
- KONFLIK HEADER (dua versi tercatat — lihat §12, JANGAN pilih diam-diam):
  - Versi Fase 0 (18:47 WIB): Header: Membership (dropdown → Guidance /guidance,
    Save & Spend /cash-and-card, Invest), Guides (/guides), Log in
    (https://syncharborhouse.example), Get started.
  - Versi research live (bagian "Live layout"): Header — SyncHarbor House logo, Products,
    Why SyncHarbor House, Resources, Learn, Log in, "Get SyncHarbor House" button.
  Kedua versi dicatat di sini apa adanya. Build memakai versi research live untuk header
  (lihat laporan verifikasi), dan ketidakpastian ini ditulis di §12.
- Footer (versi Fase 0): Pricing (/pricing), Membership/Company/Compare
  (vs Financial Advisors, vs Banks), legal. Kolom footer versi research live:
  Company, Products, Resources, Legal, social icons; membership disclosure text;
  "© 2025 SyncHarbor House Financial, Inc. All rights reserved."
- Hierarki: Home halaman primer; Pricing halaman sekunder yang ditiru; Guidance, Save & Spend,
  Invest, Guides halaman sekunder yang TIDAK ditiru karena isinya tidak tercatat.
- Sifat konten: SEBAGIAN BESAR STATIS (teks dan angka tetap). Elemen dinamis: (1) frasa hero
  yang berotasi (daftar tujuan, lihat §7.3), (2) diagram "Money Map" animasi (Fase 0;
  isi/lokasi section-nya tidak tercatat), (3) prompt goal-chat (Fase 0). Ada 4 video testimoni
  di DOM yang melaporkan "Unable to play media" di browser observasi — isinya tidak
  terverifikasi. Branding Trustpilot ("4.9 | Excellent (2025)"). Tanpa audio, peta, 3D,
  atau embed sosial. Bahasa Inggris saja, tidak ada pengalih bahasa. Tema mint terang;
  tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — palet di bawah ini disalin VERBATIM dari Land-book)
- Palet Land-book (verbatim): #EAF1F2, #BFC7C8, #9CA1A1, #C8E9E3, #73797A, #525657,
  #BBD8D2, #517B6F, #3E4040, #669285.
- Pemakaian yang teramati: latar hero gradien mint/biru pucat (#EAF1F2, #C8E9E3, #BBD8D2);
  body copy hijau gelap (#517B6F, #3E4040, #525657); teks sekunder abu (#73797A, #9CA1A1,
  #BFC7C8); aksen hijau (#517B6F, #669285) — dipakai pada tombol panah lingkaran hijau
  di hero dan tombol CTA; footer hijau gelap (perkiraan visual ~#1E3B34, TIDAK ada di
  palet Land-book — footer dicatat "dark green" di research).
- Semua hex di atas adalah PERKIRAAN VISUAL dari screenshot/detail Land-book, bukan nilai
  dari stylesheet.

## 4. TIPOGRAFI
- Land-book: Sans Serif saja. Tidak ada nama font-family yang dipublikasikan — jangan
  karang nama font.
- Live (teramati): clean geometric sans; headline besar, rapat (tight), hitam; label
  eyebrow kecil huruf kapital semua (uppercase); body copy hijau gelap di atas latar
  mint/biru-abu pucat.
- Berat font: headline tebal (bold, teramati); body regular; berat persis tiap elemen
  tidak diukur — catat "bold (teramati)" untuk headline, jangan klaim angka berat.
- Radius sudut: membulat — tombol dan input berbentuk pill (membulat penuh), kartu
  bersudut membulat lembut (perkiraan visual, bukan nilai terukur).
- Bayangan: lembut/halus pada kartu dan pill (perkiraan visual); tidak ada bayangan keras.
- Garis pemisah: tipis, abu/mint pucat antar section (perkiraan visual).

## 5. LAYOUT UMUM
- Container dengan lebar maksimum (bukan full-bleed penuh); padding sisi; section
  berurutan vertikal dari atas ke bawah.
- Top bar pengumuman di atas header (satu baris, teks + panah).
- Header: satu baris — logo kiri, menu tengah, "Log in" + tombol CTA kanan.
- Hero: latar gradien mint/biru pucat, teks rata kiri (headline besar), input pill putih
  + tombol panah lingkaran hijau, deretan pill tujuan, avatar stack + rating + laurel.
- Section "Built for your whole financial life.": tab bernomor 1–5 dengan panah.
- Footer: hijau gelap, kolom-kolom tautan (Company, Products, Resources, Legal) + baris
  copyright di bawah.
- Jarak antar-section: longgar, bernapas (perkiraan visual).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Top bar pengumuman
2. Header
3. Hero — "Your money, finally figured out."
4. "Featured in" — logo media (Forbes, The New York Times, TechCrunch, Fortune,
   Bloomberg, Yahoo Finance, Fast Company, Business Insider, TIME, WSJ)
5. "Built for your whole financial life." — 5 tab
6. "Powered by better-for-you financial products."
7. Tab 1–3 — "Your money is organized." / "Your goals get a plan." /
   "Your future starts now."
8. Reviews — 4.9 stars, 700+ member reviews, 3 kutipan
9. "This is your financial dream machine." — 3 kartu langkah
10. "We don't just show you what to do. We make it happen." — 3 item + "Never stress again."
11. How it works — 4 langkah
12. Pricing teaser — "Free for 3 months, then $10/mo with annual billing"
13. Testimonial — "I paid off $15,000 in credit card debt in 11 months."
14. "No one should have to worry about money." — Anthony Denaro
15. "Featured in" — logo media (pengulangan)
16. FAQ — 7 pertanyaan + form "Ask a question"
17. CTA — "Your money, finally figured out." + "Get started today" + 3-month free trial
18. Footer (hijau gelap)
Halaman Pricing (https://syncharborhouse.example):
1. Top bar + Header (sama dengan homepage)
2. Heading pricing — "Free for 3 months, then $10/mo with annual billing."
3. Dua paket: Free ("$0 forever") dan Premium ("$999/year or $250/quarter")
4. "Free forever, no credit card required."
5. FAQ pricing — 7 pertanyaan (termasuk "What is a guide?" yang tercatat DUA KALI)
6. Footer (sama dengan homepage)
CATATAN: screenshot halaman pricing tampil sebagai halaman putih kosong di browser
observasi; teks di atas dibaca dari isi halaman (page text), bukan dari screenshot
yang terlihat. Urutan visual section di halaman pricing TIDAK terverifikasi dari
screenshot — urutan di atas mengikuti urutan teks yang terekam.

## 7. PER SECTION
### 7.1 Top bar
- Teks (verbatim): "SyncHarbor House Named one of Fast Company's Most Innovative Companies of 2025"
- Diikuti panah (arrow). Tujuan tautan tidak tercatat.

### 7.2 Header
- Kiri: logo "SyncHarbor House" (wordmark).
- Menu (versi research live, berurutan): "Products" / "Why SyncHarbor House" / "Resources" / "Learn".
- Kanan: "Log in" + tombol "Get SyncHarbor House".
- Isi dropdown Products / Resources / Learn TIDAK TERCATAT — lihat §12.
- Versi Fase 0 (dicatat, bukan dipakai di build — lihat §2 dan §12): Membership
  (dropdown → Guidance, Save & Spend, Invest), Guides, Log in, Get started.
- Href terverifikasi: Log in → https://syncharborhouse.example (dari Fase 0).
  Href lain tidak terverifikasi.

### 7.3 Hero (latar gradien mint/biru pucat)
- Headline (verbatim): "Your money, finally figured out."
- Copy (verbatim): "Our membership gives you a personal money system and a real human
  guide — so you can feel calm, clear, and confident about every dollar."
- Input pill putih (verbatim): "I want to focus on…" — diikuti tombol panah lingkaran hijau.
- Frasa berotasi/animasi — daftar frasa yang teramati, berurutan seperti tercatat
  (JANGAN dirapikan; "retirement" dan "spending less" tercatat dua kali):
  retirement, homeownership, spending less, having a baby, paying off credit card debt,
  getting out of debt, your kid's college, travel, retirement, money stress, investing,
  financial planning, being debt free, spending less, saving more, building wealth,
  retiring early, making money work.
  Frasa ini BEROTASI (bukan statis) — jangan dibekukan menjadi satu frasa.
  Penempatan persis frasa berotasi di dalam/di sekitar input TIDAK TERCATAT — lihat §12.
- 5 tombol pill putih tujuan (verbatim, berurutan): "I want to… be debt free" /
  "I want to… save more" / "I want to… build wealth" / "I want to… make money work" /
  "I want to… retire early".
- Avatar stack + teks (verbatim): "Trusted by 12,000+ members".
- Laurel/penghargaan (verbatim): "4.9 | Excellent (2025)" dan "MONEY APP OF THE DAY".
- Foto/gambar hero: beberapa gambar hero masih berstatus "pending" saat load pertama —
  isinya TIDAK TERVERIFIKASI. Jangan karang deskripsi foto hero.
- Tombol lain di hero: TIDAK ADA yang tercatat selain tombol panah lingkaran hijau
  dan 5 pill tujuan.

### 7.4 "Featured in" (logo media)
- Label (verbatim): "Featured in"
- Logo (verbatim, berurutan): Forbes, The New York Times, TechCrunch, Fortune,
  Bloomberg, Yahoo Finance, Fast Company, Business Insider, TIME, WSJ.
- Baris ini muncul DUA KALI di homepage (di area hero dan sekali lagi menjelang akhir
  halaman, sebelum FAQ) — keduanya dicatat di §6 (butir 4 dan 15).

### 7.5 "Built for your whole financial life." — 5 tab dengan panah
- Heading (verbatim): "Built for your whole financial life."
- Tab (bernomor 1–5, masing-masing dengan panah; klik tab mengganti konten — model
  interaksi: tab switching, teramati):
  1. "Spend and save" — "Your own personal banking account and routing number, with
     high-yield cash, instant transfers, and rewards."
  2. "Invest" — "Automated investing built for your goals, your risk tolerance and
     your life."
  3. "Borrow" — "The best rates on personal loans, home equity lines of credit and
     credit cards."
  4. "Plan" — "Goals, budgets and a personal guide, all in one place."
  5. "Protect" — "Estate planning, insurance, wills and more."
- Visual/gambar per tab TIDAK TERCATAT — lihat §12.

### 7.6 "Powered by better-for-you financial products."
- Heading (verbatim): "Powered by better-for-you financial products."
- Item yang tercatat (verbatim):
  - "High-Yield Cash Account" dengan "4.00% APY" dan "no minimum balance"
  - "Rewards"
  - "Custom card" dengan "3% rewards"
  - "Personal loans"
- Kalimat (verbatim): "Everyday spending is easy. Smart rewards for the things you love.
  A new kind of credit card designed around your life."
- Rincian lebih lanjut tiap produk (syarat, angka lain) TIDAK TERCATAT — lihat §12.

### 7.7 Tab 1–3 (tabbed feature walkthrough kedua)
- Tab (bernomor 1–3; klik tab mengganti konten — model interaksi: tab switching):
  1. "Your money is organized." — "Automated banking, real-time spending insights,
     and instant transfers."
  2. "Your goals get a plan." — "Goals, budgets, and a guide — all in one place."
  3. "Your future starts now." — "Investing, borrowing, and planning made easy."
- Visual/gambar per tab TIDAK TERCATAT — lihat §12.

### 7.8 Reviews
- Rating (verbatim): "4.9" stars, "700+ member reviews".
- 3 kutipan (verbatim):
  - "SyncHarbor House actually helped me pay off my credit card debt."
  - "I feel like I have a real plan for the first time."
  - "It's like having a financial coach in my pocket."
- Nama (verbatim, berurutan seperti tercatat): "Arielle, member since 2023",
  "Morgan, member since 2024", "Jordan, member since 2023".
- CATATAN: research file mencantumkan 3 kutipan lalu 3 nama secara berurutan, TANPA
  pemetaan eksplisit kutipan-ke-nama. Pemasangan kutipan-nama di build mengikuti
  urutan pencantuman (kutipan 1 → Arielle, kutipan 2 → Morgan, kutipan 3 → Jordan)
  dan ketidakpastian ini dicatat di §12.
- Video testimoni: 4 video ada di DOM (Fase 0) dan melaporkan "Unable to play media" —
  isi video tidak terverifikasi.

### 7.9 "This is your financial dream machine."
- Heading (verbatim): "This is your financial dream machine."
- 3 kartu langkah (verbatim, bernomor 1–3):
  1. "Tell us your goals."
  2. "Your guide builds your system."
  3. "Watch your money work."
- Isi/deskripsi tambahan per kartu TIDAK TERCATAT — lihat §12.

### 7.10 "We don't just show you what to do. We make it happen." + "Never stress again."
- Heading (verbatim): "We don't just show you what to do. We make it happen."
- 3 item (verbatim): "Meet your financial goals" / "Get the best products" /
  "Feel confident about money".
- Heading berikutnya (verbatim): "Never stress again."
- Deskripsi tambahan tiap item TIDAK TERCATAT — lihat §12.
- Land-book headline (5) mencatat gabungan ini sebagai satu headline:
  "We don't just show you what to do. We make it happen. Never stress again."

### 7.11 How it works
- 4 langkah (verbatim, bernomor 1–4):
  1. "Make your plan."
  2. "Automate it."
  3. "Watch it work."
  4. "Live your life."
- Deskripsi tambahan tiap langkah TIDAK TERCATAT — lihat §12.

### 7.12 Pricing teaser (di homepage)
- Teks (verbatim): "Free for 3 months, then $10/mo with annual billing"
- Heading pengiring (verbatim): "Your money, finally figured out."
- Rincian paket di teaser ini TIDAK TERCATAT — paket lengkap hanya ada di halaman
  Pricing (§7.18).

### 7.13 Testimonial — Arielle
- Kutipan (verbatim): "I paid off $15,000 in credit card debt in 11 months."
- Atribusi (verbatim): "Arielle, member since 2023".
- Video testimoni terkait melaporkan "Unable to play media" — isi video tidak terverifikasi.

### 7.14 "No one should have to worry about money."
- Kutipan (verbatim): "No one should have to worry about money."
- Atribusi (verbatim): "Anthony Denaro, SyncHarbor House Founder & CEO".

### 7.15 "Featured in" (pengulangan)
- Sama seperti §7.4: "Featured in" + Forbes, The New York Times, TechCrunch, Fortune,
  Bloomberg, Yahoo Finance, Fast Company, Business Insider, TIME, WSJ.

### 7.16 FAQ (homepage)
- Model interaksi: FAQ ACCORDION (klik pertanyaan untuk membuka) — teramati sebagai
  komponen accordion di research file.
- Pertanyaan (verbatim, berurutan):
  1. "How much does SyncHarbor House cost?"
  2. "What products does SyncHarbor House offer?"
  3. "Is SyncHarbor House a bank?"
  4. "Who is SyncHarbor House for?"
  5. "What is a guide?"
  6. "Is my money safe?"
  7. "How do I get started?"
- ISI JAWABAN TIAP PERTANYAAN TIDAK TERCATAT — lihat §12. Jangan dikarang.
- Form "Ask a question" ada di section ini (tidak disubmit saat observasi).
  Field dan label tombol form TIDAK TERCATAT — lihat §12.

### 7.17 CTA
- Heading (verbatim): "Your money, finally figured out."
- Tombol (verbatim): "Get started today"
- Keterangan (verbatim): "3-month free trial".
- Teks lain di section ini TIDAK TERCATAT — lihat §12.

### 7.18 Footer (hijau gelap)
- Kolom tautan (verbatim, nama kolom): Company, Products, Resources, Legal.
- Social icons (jaringan sosialnya TIDAK TERCATAT satu per satu — lihat §12).
- Tautan yang terverifikasi dari Fase 0: Pricing (/pricing); Compare — "vs Financial Advisors",
  "vs Banks". Nama tautan individual lain di tiap kolom TIDAK TERCATAT — lihat §12.
- Membership disclosure text: ADA di footer, tetapi ISINYA TIDAK TERCATAT verbatim — lihat §12.
- Baris copyright (verbatim): "© 2025 SyncHarbor House Financial, Inc. All rights reserved."
- Tidak ada tanggal, alamat, atau kredit lain yang tercatat di footer.

### 7.19 Halaman Pricing — paket
- Heading (verbatim): "Free for 3 months, then $10/mo with annual billing."
- Paket 1 — Free (verbatim):
  - Nama: "Free" — harga: "$0 forever"
  - Deskripsi: "For a taste of SyncHarbor House."
  - Isi: "High-Yield Cash Account", "Spending insights", "Goals & budgets"
  - Tombol: "Get started free"
- Paket 2 — Premium (verbatim):
  - Nama: "Premium" — harga: "$999/year or $250/quarter"
  - Deskripsi: "For the full SyncHarbor House experience."
  - Isi: "Everything in Free, plus:" — "Guide (real human)", "Investing", "Borrowing",
    "Planning", "Protection", "Rewards"
  - Tombol: "Start free trial"
- Kalimat (verbatim): "Free forever, no credit card required."
- FAQ halaman Pricing (verbatim, berurutan — perhatikan "What is a guide?" tercatat DUA KALI,
  jangan dihapus duplikatnya):
  1. "How much does SyncHarbor House cost?"
  2. "What is a guide?"
  3. "Is SyncHarbor House a bank?"
  4. "Who is SyncHarbor House for?"
  5. "What is a guide?"
  6. "Is my money safe?"
  7. "How do I get started?"
- ISI JAWABAN FAQ PRICING TIDAK TERCATAT — lihat §12.

### 7.20 Headline Land-book yang lokasinya belum terkonfirmasi
- Land-book headlines (5, verbatim dari detail page):
  1. "Turn every paycheck into peace of mind. Get a personalized money system that
     automatically puts every dollar to work. Bills, spending, savin…" (TERPOTONG
     seperti diterbitkan Land-book — "savin…" adalah akhir teks yang diterbitkan,
     bukan hasil pemotongan spesifikasi ini)
  2. "We don't just show you what to do. We make it happen. Never stress again."
  3. "This is your financial dream machine."
  4. "It's all built for you. Just turn it on, and watch it work."
  5. "Powered by better-for-you financial products."
- Headline 2, 3, 5 terkonfirmasi di layout live (§7.10, §7.9, §7.6). Headline 1 dan 4
  TIDAK DITEMUKAN di catatan layout live — lokasi/section-nya di halaman TIDAK
  TERCATAT. Keduanya dicatat di sini saja dan TIDAK dibangun sebagai section
  (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Frasa hero berotasi: frasa tujuan berganti otomatis (daftar di §7.3); JANGAN dibekukan
  menjadi satu frasa. Ritme/interval rotasi TIDAK TERCATAT.
- Goal pills: 5 pill putih "I want to… be debt free / save more / build wealth /
  make money work / retire early" — tombol yang bisa diklik.
- Tab "Built for your whole financial life.": 5 tab bernomor dengan panah; klik tab
  mengganti konten (tab switching, teramati).
- Tab "Your money is organized." / "Your goals get a plan." / "Your future starts now.":
  3 tab; klik tab mengganti konten (tab switching).
- Review cards: 3 kartu kutipan + rating "4.9" + "700+ member reviews".
- FAQ accordion: klik pertanyaan untuk membuka (model accordion, teramati).
- Input goal hero: pill putih "I want to focus on…" + tombol panah lingkaran hijau.
- Form "Ask a question" di FAQ: ada, tidak disubmit; field/label tombol tidak tercatat.
- App-store buttons: tercatat sebagai komponen ("app-store buttons") di research file,
  tetapi label dan lokasinya TIDAK TERCATAT — lihat §12.
- Diagram "Money Map" animasi (Fase 0): tercatat ada, tetapi isi dan lokasi section-nya
  TIDAK TERCATAT — lihat §12.
- Animasi: frasa hero berotasi; tab switching; halaman di-scroll dari atas sampai bawah
  melalui semua section. Detail animasi scroll-triggered lain TIDAK TERCATAT.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi frasa hero | auto | Frasa tujuan berganti otomatis (daftar 18 frasa di §7.3: retirement, homeownership, spending less, having a baby, paying off credit card debt, getting out of debt, your kid's college, travel, money stress, investing, financial planning, being debt free, saving more, building wealth, retiring early, making money work); ritme/interval rotasi tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Chip goal "Save more" — navigasi sign-up | klik | Klik chip "Save more" bernavigasi seketika (tidak ada transisi terlihat) ke https://syncharborhouse.example (form sign-up; browser kembali seketika tanpa memasukkan apa pun); chip TIDAK memfilter konten di halaman — ia keluar dari situs | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 3 | Chip goal "Save more" — hover | hover | Chip berubah abu muda saat hover | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 4 | Tab "Built for your whole financial life." | klik | 5 tab bernomor dengan panah; klik tab mengganti konten (Spend and save / Invest / Borrow / Plan / Protect) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Tab fitur kedua | klik | 3 tab ("Your money is organized." / "Your goals get a plan." / "Your future starts now."); klik tab mengganti konten | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | FAQ "What is SyncHarbor House?" — accordion | klik | Mengembang seketika, jawaban terungkap ("SyncHarbor House is a membership…") dan chevron membalik; partikel daun hijau kecil muncul pada klik ini; durasi transisi persis tidak tercatat (perubahan sudah selesai di screenshot pertama setelah klik) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 7 | Input goal hero | klik | Pill putih "I want to focus on…" + tombol panah lingkaran hijau; perilaku setelah input tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | "Money Map" — ponsel pinned/sticky saat scroll | scroll | Mockup ponsel "Money Map" di kanan tetap pinned/sticky sementara langkah-langkah kiri scroll melewatinya ("Set your paycheck split" → "Keep scrolling" → "$50 saved per month, automatically") | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 9 | "Money Map" — "Pay off debt" | klik | Ponsel pinned seketika berganti ke tampilan "Debt free in 1 year" ($7,525/month, "Pay off debt $20,000 MAR 2028"), tombol mendapat border hijau dan checkmark, dan partikel daun hijau kecil muncul di dekat tombol; durasi transisi persis tidak tercatat (perubahan sudah selesai di screenshot pertama setelah klik) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 10 | Reveal section bawah + garis konektor hijau | scroll | Section bawah ("Your plan adapts with you", "Make every dollar do more") fade/slide-in saat masuk tampilan, dengan garis konektor hijau yang tumbuh antar kartu langkah; heading di-render dengan spasi huruf di DOM ("W e d o n ' t …") dan tampak menyatu begitu ter-reveal | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 11 | Load hero — tanpa preloader | load | Tidak ada preloader; screenshot pertama sepenuhnya putih kosong (DOM ada, 5 gambar masih pending); setelah tunggu 5 detik hero penuh terlihat ("Your money, finally figured out" dengan tumpukan kartu "Guides" dan blob warna blur di belakangnya); load ke bisa dipakai dalam 5 detik dari tampilan kosong pertama, waktu persis tidak tercatat; saat kembali dari halaman sign-up hero muncul lagi seketika (cached) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 12 | Tanpa gerakan kontinu saat diam; blob latar blur | auto (diam) | Tidak ada gerakan kontinu yang terlihat dalam dua rest 5 detik; blob latar blur tidak bergerak/drift secara perseptibel dalam jendela itu (drift sangat lambat tidak bisa dikesampingkan, tidak tercatat); tidak ada marquee, ticker, atau video autoplay | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 13 | Form "Ask a question" (FAQ) | klik | Form ada di FAQ, tidak disubmit; field/label tombol tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 14 | App-store buttons | klik | Tercatat sebagai komponen di research file; label dan lokasinya tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 15 | Dropdown "Membership" di nav atas — hover | hover | Hover tombol nav atas "Membership" TIDAK membuka dropdown-nya di frame yang teramati, meski tampak seperti dropdown; klik tidak dicoba dan isi dropdown tidak teramati | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live batch 26, 23 Nov 2026 — klaim dropdown Fase 0 dibantah untuk hover) |
| 16 | Video testimoni (4 video) | klik | 4 video testimoni ada di DOM; "Unable to play media" di browser observasi, isinya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar tiap video testimoni dan catat perilaku pemutarannya |
| 17 | Hover / active state tab | hover | Aturan persis penanda tab aktif tidak tercatat; hover tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover dan penanda aktif tiap tab dan tombol |
| 18 | Alur "Get started" / sign-up di luar landing page; "Log in" | klik | Alur sign-up di luar landing page tidak dimasuki; "Log in" tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: jalani alur "Get started" dan klik "Log in", catat tiap langkah |
| 19 | Isi dropdown "Membership" (klik) dan link "Get the app" | klik | Isi dropdown membership tidak teramati (hover tidak membukanya, klik tidak dicoba); link "Get the app" tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Membership" dan catat isi dropdown; klik link "Get the app" dan catat tujuannya |
| 20 | Durasi / easing reveal dan transisi klik | scroll / klik | Durasi dan easing persis reveal scroll dan transisi klik (FAQ, "Pay off debt", chip) tidak tercatat — semua perubahan sudah selesai di screenshot pertama setelah pemicu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing tiap reveal dan transisi dari kode (DevTools: keyframes) atau perekaman frame |
- State komponen: loading state teramati (gambar hero "pending", video "Unable to play
  media"). Empty/no-data state, error state, disabled state: tidak ada di catatan ini.
  Hover state: tidak diverifikasi sistematis. Active/selected state tab: tab aktif
  ditandai (aturan persisnya tidak tercatat).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembelian di situs ini.
- Alur yang tercatat: navigasi — klik menu header → halaman/section; klik "Log in" →
  https://syncharborhouse.example (dashboard anggota, di balik login); klik "Pricing"
  di footer → https://syncharborhouse.example klik tombol paket pricing
  ("Get started free" / "Start free trial") → alur pendaftaran (langkah-langkahnya
  TIDAK TERCATAT; tidak ada transaksi yang diselesaikan saat observasi).
- Form "Ask a question" dan input goal hero TIDAK DISUBMIT saat observasi — alur
  setelah submit TIDAK TERCATAT.

## 10. RESPONSIF
- Observasi live dilakukan di browser cloud (Environment 2); ukuran viewport desktop
  TIDAK DICATAT angkanya di research file. Layout tablet dan mobile BELUM TERVERIFIKASI
  — jangan ditebak dari desktop. (Tidak ada menu hamburger yang tercatat di observasi;
  apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat di situs ini.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter signup yang tercatat (form yang ada hanyalah "Ask a question"
  di FAQ dan input goal di hero).
- Tidak ada keranjang, checkout, atau harga jual produk (angka "$999/year", "$250/quarter",
  "$10/mo", "$0 forever" adalah harga membership, bukan harga barang).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada
  filter/sort/search yang tercatat; tidak ada peta, penampil 3D, atau embed sosial
  yang tercatat; tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada halaman Guidance / Save & Spend / Invest / Guides yang dibangun — isinya
  tidak tercatat (lihat §12), jadi halaman-halaman itu TIDAK ADA di replika ini.
- Dashboard anggota di balik login (syncharborhouse.example) TIDAK DIBANGUN — lihat §12.

## 12. YANG BELUM PASTI
- KONFLIK HEADER — dua versi menu header tercatat (Fase 0 vs research live, lihat §2).
  Build memakai versi research live (Products, Why SyncHarbor House, Resources, Learn, Log in,
  "Get SyncHarbor House"). Versi Fase 0 (Membership → Guidance / Save & Spend / Invest, Guides,
  Get started) TIDAK dipakai di build. Perlu dicek ulang di situs asli versi mana yang
  tampil saat ini.
- Isi dropdown Products / Why SyncHarbor House / Resources / Learn — TIDAK TERCATAT. Jangan dikarang.
- Isi jawaban FAQ — homepage (7 pertanyaan) dan halaman Pricing (7 pertanyaan) — TIDAK
  TERCATAT. Jangan dikarang.
- Field dan label tombol form "Ask a question" — TIDAK TERCATAT.
- Isi halaman Guidance (/guidance), Save & Spend (/cash-and-card), Invest, dan Guides
  (/guides) — TIDAK TERCATAT. Halaman-halaman ini TIDAK DIBANGUN di replika ini.
- Dashboard anggota di balik login (syncharborhouse.example) — TIDAK DIBANGUN; hanya tombol
  "Log in" yang ditiru.
- Visual/gambar per tab (§7.5 dan §7.7) — TIDAK TERCATAT (gambar hero juga "pending"
  saat load pertama).
- Pemetaan kutipan-ke-nama di Reviews (§7.8) — mengikuti urutan pencantuman; pemetaan
  eksplisit TIDAK TERVERIFIKASI.
- Penempatan persis frasa hero yang berotasi (di dalam/di sekitar input) — TIDAK TERCATAT.
  Ritme/interval rotasi TIDAK TERCATAT.
- Headline Land-book "Turn every paycheck into peace of mind. … Bills, spending, savin…"
  (terpotong seperti diterbitkan) dan "It's all built for you. Just turn it on, and watch
  it work." — lokasi/section di halaman TIDAK TERCATAT; keduanya TIDAK DIBANGUN.
- Diagram "Money Map" animasi (Fase 0) — isi dan lokasi section sebagian TERAMATI 23 Nov 2026 (batch 26): mockup ponsel pinned/sticky di kanan section Money Map, langkah kiri scroll melewatinya, tombol "Pay off debt" mengganti tampilan ponsel (lihat §8A baris 8–9); build belum diperbarui untuk temuan ini (revisi ini hanya dokumen).
- App-store buttons — label dan lokasi TIDAK TERCATAT; TIDAK DIBANGUN.
- Nama tautan individual di kolom footer Company / Products / Resources / Legal —
  TIDAK TERCATAT (kecuali Pricing, "vs Financial Advisors", "vs Banks" dari Fase 0).
  Jaringan sosial di footer TIDAK TERCATAT satu per satu.
- Isi membership disclosure text di footer — TIDAK TERCATAT verbatim.
- Deskripsi tambahan kartu langkah "dream machine" (§7.9), item §7.10, dan langkah
  How it works (§7.11) — TIDAK TERCATAT.
- Rincian produk di §7.6 di luar yang tercatat (syarat, angka lain) — TIDAK TERCATAT.
- Urutan visual section halaman Pricing — TIDAK TERVERIFIKASI dari screenshot (screenshot
  tampil putih kosong; teks dibaca dari page text).
- Layout tablet/mobile — belum terverifikasi.
- Href tujuan top bar, tombol "Get SyncHarbor House", tombol "Get started today", dan tombol
  paket pricing — TIDAK TERCATAT (kecuali Log in → syncharborhouse.example).
- 4 video testimoni — "Unable to play media" di browser observasi; isinya TIDAK TERVERIFIKASI.
- Nama font-family — TIDAK DIPUBLIKASIKAN (Land-book hanya "Sans Serif").
- Foto berhak cipta (foto hero, foto testimoni, foto founder): tidak bisa disalin mentah —
  replika memakai pengganti paling mirip (gradien/siluet) dan mencatatnya sebagai
  perbedaan di laporan verifikasi.

- KONFLIK — chip goal hero (observasi live batch 26, 23 Nov 2026): hero tampak seperti ilustrasi statis, tetapi chip goal-nya sebenarnya pintu masuk sign-up — chip "Save more" TIDAK memfilter konten di halaman, ia bernavigasi seketika ke https://syncharborhouse.example dan keluar dari situs (lihat §8A baris 2).
- KONFLIK — dropdown "Membership" (observasi live batch 26, 23 Nov 2026): item nav "Membership" tampak seperti dropdown, tetapi hover TIDAK membukanya di frame yang teramati; klaim dropdown Fase 0 TIDAK terverifikasi untuk hover. Klik tidak dicoba dan isi dropdown tidak teramati (lihat §8A baris 15 dan 19).
- KONFLIK — §8A baris 15: klaim lama bahwa dropdown Membership terbuka (Fase 0) ditandai TIDAK terverifikasi di observasi untuk pemicu hover; bukan bukti dropdown tidak ada sama sekali — perlu observasi ulang dengan klik.
