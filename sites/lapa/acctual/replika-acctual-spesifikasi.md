# SPESIFIKASI REPLIKA — VergeCloud 81 (vergecloud81.example)
# URL: https://vergecloud81.example
# JENIS SITUS: SaaS / landing page (software invoicing gratis untuk small business)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan oleh galeri maupun live site — warna dan
# tipe dideskripsikan, tidak pernah dikarang (per catatan Tole).
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/13-vergecloud/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md §3 (Fase 0).
# CATATAN OVERLAP: VergeCloud 81 juga ada sebagai layar "Bills" di mobbin/12-vergecloud — itu capture
# yang berbeda (tampilan aplikasi mobile "Bills"), BUKAN duplikat dari situs marketing ini.
# Keduanya dipertahankan sebagai replika terpisah.
# PENTING: live site sudah berubah sejak listing Lapa Ninja (25 Mar 2025). Galeri menekankan
# AP/AR crypto-or-fiat ("The easiest way to pay bills (accounts payable) and send invoices
# (accounts receivable) in crypto or fiat. Move onchain while staying compliant and secure."),
# sementara live homepage saat ini memimpin dengan invoicing gratis untuk small business
# ("VergeCloud 81: Free Small Business Invoicing Software"). Spesifikasi ini mengikuti LIVE SITE
# SAAT INI (22 Nov 2026), bukan capture galeri. Perbedaan galeri-vs-live dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: VergeCloud 81
- URL: https://vergecloud81.example
- JENIS SITUS: SaaS / landing page — software invoicing gratis untuk small business (kirim invoice, terima pembayaran via kartu / bank transfer / stablecoin, tanpa biaya bulanan). Aplikasi/dashboard VergeCloud 81 yang sebenarnya ada di balik login ("Log in" / "Sign up for free") dan bukan bagian dari landing site publik.
- Judul halaman (title tag): "VergeCloud 81: Free Small Business Invoicing Software" (tercatat di Fase 1 Tole sebagai hero/title; diperlakukan sebagai title tag — lihat section 12).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage + /pricing + /freelancer-invoicing di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://vergecloud81.example
- Nav atas (terverifikasi di Fase 0, browser): Freelancer, Agency, Pricing, Blog, "Log in", "Sign up for free".
  - CATATAN: tautan nav "Freelancer" — halaman /freelancer mengembalikan 404 ("This page may have moved, or you may have typed the address incorrectly"); halaman Freelancer yang benar adalah /freelancer-invoicing. Apakah nav live mengarah ke /freelancer (404) atau ke /freelancer-invoicing TIDAK terverifikasi — lihat section 12. Pada pass ini nav "Freelancer" ditautkan ke /freelancer-invoicing (halaman yang berfungsi), dan halaman /freelancer TIDAK dibangun.
- Halaman anak yang dikunjungi di Fase 0: /pricing dan /freelancer-invoicing.
- Footer menautkan banyak halaman (label tercatat di Fase 0, URL sebagian besar TIDAK tercatat — lihat section 12): halaman jenis invoice, pricing, guides, blog, templates, halaman mata uang (mis. "1 EUR to USD", "Send Money to Canada/UK/India/Nigeria/Philippines").
- Urutan replikasi (per Fase 0): homepage, Pricing, Freelancer invoicing. Pada pass ini yang dibangun: homepage (index.html) + Pricing (pricing.html) + Freelancer invoicing (freelancer-invoicing.html). Halaman Agency dan Blog TIDAK dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Halaman login/paywall: "Log in" / "Sign up for free" mengarah ke aplikasi yang di-gate — tidak dipakai saat observasi, tidak dimasuki, tidak dibangun.
- Sifat konten: sebagian besar konten marketing STATIS, dengan screenshot/ilustrasi produk dan satu section video-demo ("Play video" untuk "Watch the demo"). Video TIDAK terputar saat Fase 0 — isinya tidak teramati. Tidak ada peta, audio, atau 3D yang terlihat. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa di header atau footer. Tema: TERANG (putih/hijau). Tidak ditemukan toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
- Latar utama: putih — perkiraan visual #ffffff.
- Latar netral sangat terang (bagian berselang / kartu): perkiraan visual #f7f7f5.
- Teks utama: near-black — perkiraan visual #111111.
- Teks sekunder / label kecil: abu — perkiraan visual #6b7280.
- Garis pemisah: abu sangat terang — perkiraan visual #e5e5e5.
- Aksen: SATU aksen hijau yang dipakai hemat untuk angka fee, tautan, dan CTA utama — perkiraan visual #16a34a (tema terang putih/hijau teramati di Fase 0). Tidak ada warna aksen lain yang teramati.
- Warna kuat muncul hampir hanya di dalam screenshot produk (invoice/dashboard) dan chip metode pembayaran; halaman itu sendiri sengaja tenang.
- Tidak ada gradien keras atau hero gelap yang teramati di teks yang di-fetch.

## 4. TIPOGRAFI
- Satu keluarga sans-serif geometris/grotesque yang modern di seluruh situs. TIDAK ADA nama font yang dipublikasikan oleh galeri maupun live site — jangan karang nama font.
- Headline display sangat besar, rapat, percaya diri ("Get paid on time", "Same day payments. No subscription.") — berat teramati medium-bold (tidak extra-bold); jangan dibuat extra-bold.
- Body copy kecil dan padat; label eyebrow kecil bergaya small-caps/uppercase ("Used by 5,000+ businesses worldwide", "The industry's lowest transfer fees").
- Angka dan persentase fee diset BESAR sebagai proof point (2.7%, 0.2%, 1%).
- Kutipan testimonial diset besar, bergaya display (mendekati italic).
- Radius sudut: kartu dan chip membulat kecil–sedang; tombol CTA membulat. Bayangan: lembut/minimal. Divider: garis tipis.

## 5. LAYOUT UMUM
- Single column terpusat, ritme vertikal lega, white space besar; section pendek-pendek.
- Section fitur berselang antara copy dan visual produk (screenshot invoice/dashboard); tiap blok fitur diikuti kutipan customer.
- Konsistensi tinggi: satu gaya headline, satu gaya kutipan, satu gaya label kecil yang diulang di seluruh halaman.
- Alur halaman: pain (Slow / Expensive / Confusing) → promise (solution headline) → proof (fee) → fitur demi fitur + kutipan → integrasi → keamanan → FAQ → footer. Ini landing page konversi klasik: pain → promise → proof → objection handling.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; penempatan bagian yang hanya ada di satu sumber dicatat di section 12:
1. Banner pengumuman (atas halaman): "VergeCloud 81 is joining Summitway — VergeCloud 81 is becoming part of Summitway. Learn more"
2. Header / nav (logo VergeCloud 81; Freelancer, Agency, Pricing, Blog; "Log in", "Sign up for free")
3. Hero — eyebrow "Used by 5,000+ businesses worldwide", H1 "Get paid on time", subhead, fee strip, screenshot produk (invoice)
4. Testimonial (kutipan Marek Kovar — versi Tole, "VergeCloud 81 makes invoices so easy…")
5. Pain points — tiga kolom: Slow / Expensive / Confusing
6. Solution headline — "Same day payments. No subscription." + lima baris proof
7. Video-demo — "Watch the demo" + tombol "Play video" (video tidak terputar saat Fase 0; posisi section ini TIDAK tercatat — lihat section 12)
8. Invoice experience — "Your clients deserve a great payment experience…" + kutipan Henry Alder
9. Payment methods — "You don't need to juggle payment platforms…" + kutipan Amir Halden
10. Non-custodial payouts — "Don't let banks and accounting platforms hold your money hostage…" + kutipan Vadik dan Jonas Fieldman
11. Integrations — "Sync your contacts and products…" + kartu Zerobook dan LedgerBooks
12. Security — PCI standards, SSL encryption & tokenization, "Accept payments across 14,000+ financial institutions"
13. Testimonials — empat kutipan (Marek Kovar, Kiran Shastri, Sameer Kulkarni, Nikhil Sethi — versi Fase 0; posisi section ini TIDAK tercatat — lihat section 12)
14. FAQ — heading "FAQs", 11–12 pertanyaan (konflik jumlah — lihat section 12)
15. Footer — kolom Company, grup jenis invoice (tanpa label), kolom Send Money
Halaman Pricing (/pricing): banner + header + H1 "It's free to join VergeCloud 81" + paragraf pertama + (isi selebihnya TIDAK tercatat) + footer.
Halaman Freelancer (/freelancer-invoicing): banner + header + H1 "Invoices for freelancers. Earn more on every project. Lower fees and faster payouts." + paragraf pertama + (isi selebihnya TIDAK tercatat) + footer.

## 7. PER SECTION
### 7.1 Banner pengumuman (atas halaman)
- Teks (verbatim, per Fase 0): "VergeCloud 81 is joining Summitway — VergeCloud 81 is becoming part of Summitway. Learn more"
- "Learn more" adalah tautan (tujuan tautan TIDAK tercatat — lihat section 12).
- Banner ini dicatat di level situs oleh Fase 0; penempatannya di tiap halaman (homepage/Pricing/Freelancer) tidak diverifikasi terpisah — replika menampilkannya di ketiga halaman yang dibangun (lihat section 12).

### 7.2 Header / nav
- Kiri: logo VergeCloud 81 (bentuk logo — wordmark vs mark — TIDAK dideskripsikan di kedua sumber; lihat section 12).
- Tengah/kanan: tautan teks — Freelancer, Agency, Pricing, Blog — lalu "Log in" dan tombol "Sign up for free".
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- TIDAK ADA: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.
- Catatan Fase 1 Tole: text fetch TIDAK mengekspos menu nav lengkap (header Framer-rendered); label nav di atas berasal dari Fase 0 (browser).

### 7.3 Hero
- Eyebrow (verbatim): "Used by 5,000+ businesses worldwide"
- H1 (verbatim, per Fase 0 — observasi browser live): "Get paid on time"
- Subhead (verbatim): "Send an invoice in seconds. Your clients pay how they want. You get paid direct to your bank or wallet, with no monthly fee."
- Fee strip (verbatim, seperti tercatat): "Cards 2.7%, 0.2%, Bank transfer 1%, Stablecoin 1%"
  - PERHATIAN: angka "0.2%" TIDAK berlabel di teks yang di-fetch — tidak diketahui merujuk ke apa. Dipertahankan verbatim tanpa label (menambah label = menambah elemen). Lihat section 12.
- KONFLIK JUDUL: catatan Tole menulis "Hero / title: 'VergeCloud 81: Free Small Business Invoicing Software'" — itu diperlakukan sebagai title tag halaman, BUKAN H1 visual. Build mengikuti Fase 0 untuk H1 visual ("Get paid on time") dan memakai "VergeCloud 81: Free Small Business Invoicing Software" sebagai <title>. Lihat section 12.
- Visual hero: screenshot produk (invoice/dashboard) — empat gambar Framer-hosted dirujuk di halaman, konten visualnya TIDAK diperiksa piksel demi piksel (per catatan Tole). Di replika diganti mockup invoice HTML/CSS (stand-in) dan dicatat sebagai perbedaan di laporan verifikasi.
- Tombol CTA di hero: teks dan keberadaannya TIDAK terverifikasi di text fetch Tole ("signup CTA button wording and destination" tidak ada di fetched text) — lihat section 12. Replika TIDAK menambahkan tombol CTA di hero; satu-satunya CTA adalah "Sign up for free" di nav.

### 7.4 Testimonial (setelah hero)
- Kutipan (verbatim): "VergeCloud 81 makes invoices so easy. One click and 30 minutes later we get paid!" — Marek Kovar, founder of Kovar Studio
- KONFLIK MAREK KOVAR: Fase 0 mencatat kutipan Marcel yang BERBEDA dengan atribusi berbeda: "We have a lot of clients that pay directly to the business bank account…" — Marek Kovar, Founder of @vergecloud81. Kedua kutipan dicatat dan keduanya dibangun (yang ini di posisi setelah hero, yang versi Fase 0 di section testimonial §7.13); apakah keduanya tampil di live page persis di posisi itu TIDAK terverifikasi — lihat section 12.

### 7.5 Pain points (tiga kolom)
- "Slow" — "Your clients want more payment methods — but you need a faster way to send funds to your bank account or wallet."
- "Expensive" — "You pay a monthly subscription — for bloated accounting features that you don't need, plus extra card fees on top."
- "Confusing" — "You need a simple invoice solution — not a forced migration to another complex, expensive accounting platform."
- Format: kartu tiga kolom — label pendek + satu kalimat deskripsi.

### 7.6 Solution headline
- Headline (verbatim): "Same day payments. No subscription."
- Paragraf (verbatim): "VergeCloud 81 offers more payment methods and no monthly fees. Generate a stunning invoice and get paid directly to your bank account or wallet."
- Lima baris proof (verbatim, urutan seperti tercatat):
  - "The industry's lowest transfer fees"
  - "Payment via card, bank transfer or stablecoin"
  - "Same day payouts in your favorite currency"
  - "Unlimited invoices and no subscription fees"
  - "Invoices sync with Zerobook and LedgerBooks"

### 7.7 Video-demo
- Heading/label (verbatim, per Fase 0): "Watch the demo"
- Tombol (verbatim): "Play video"
- Video TIDAK terputar saat Fase 0 — isi video, durasi, dan tampilannya TIDAK teramati. Di replika ditampilkan sebagai frame penanda dengan tombol "Play video" yang tidak memutar apa pun; isi video TIDAK dikarang.
- Posisi section ini di urutan halaman TIDAK tercatat — penempatan di replika (setelah solution, sebelum invoice experience) adalah sintesis dan ditandai di section 12.

### 7.8 Invoice experience
- Teks (verbatim): "Your clients deserve a great payment experience. VergeCloud 81 generates stunning, minimalist invoices that include your logo and client details in a few clicks. You can send as many invoices as you like. We'll never charge a monthly subscription."
- Kutipan (verbatim): "I used to design each invoice in DesignBoard. Now I can share a beautiful invoice with one click in VergeCloud 81." — Henry Alder, Designer
- Visual: screenshot invoice (stand-in mockup HTML/CSS di replika).

### 7.9 Payment methods
- Teks (verbatim): "You don't need to juggle payment platforms. Our invoices include a secure link that gives your clients the freedom to pay with credit cards, bank transfers (ACH/SEPA) or stablecoins (USDC/USDT). Fees on bank transfers and stablecoins are only 1%."
- Kutipan (verbatim): "Our workflow is faster and more accurate thanks to VergeCloud 81. Payments are always under one invoice number, even if customers switch from ACH to crypto." — Amir Halden, Operations at Windvane

### 7.10 Non-custodial payouts
- Teks (verbatim): "Don't let banks and accounting platforms hold your money hostage. We use a non custodial system that converts each payment to your favorite currency and sends it directly to your bank account or wallet."
- Kutipan 1 (verbatim): "I received my money within seven minutes via USDC. Zero hassle. It felt so great." — Vadik, Freelancer
- Kutipan 2 (verbatim): "It was painful to chase customers and check their payment method. Now I can send one invoice with every option and get paid." — Jonas Fieldman, Founder of 9am Studios
- Catatan: ejaan "non custodial" (tanpa tanda hubung) dipertahankan apa adanya seperti tercatat.

### 7.11 Integrations
- Teks (verbatim): "Sync your contacts and products — Connect your LedgerBooks or Zerobook account to synchronize your contacts and products. When a client pays an invoice, the transaction will appear in your books automatically."
- Kartu integrasi (verbatim):
  - "Zerobook — Invoice, payment, contacts, GL category"
  - "LedgerBooks — Invoice, payment, customers, products/services"
- Perhatikan ejaan: "LedgerBooks" (di bagian ini) vs "LedgerBooks" (di teks paragraf) — keduanya dipertahankan seperti tercatat.

### 7.12 Security
- Tiga blok (verbatim):
  - "PCI standards — We meet PCI compliance and standards to keep your credit cards and bank accounts safe."
  - "SSL encryption & tokenization — We use industry protocols to tokenize your data and keep it encrypted. For your protection."
  - "Accept payments across 14,000+ financial institutions"

### 7.13 Testimonials (empat kutipan — versi Fase 0)
- "We have a lot of clients that pay directly to the business bank account…" — Marek Kovar, Founder of @vergecloud81
- "VergeCloud 81 is the best invoicing app I've used. I've used many… I invoice at 10x the speed…" — Kiran Shastri, Founder of @shastri
- "It helps me keep my client list up to date and I can quickly check who's paid and who hasn't…" — Sameer Kulkarni, Founder of @cocoatrail
- "Best way to send invoice and get payment" — Nikhil Sethi
- Elipsis "…" di akhir/pada kutipan dipertahankan seperti tercatat (teks terpotong di sumber).
- Posisi section ini di urutan halaman TIDAK tercatat — penempatan di replika (setelah Security, sebelum FAQ) adalah sintesis dan ditandai di section 12.

### 7.14 FAQ
- Heading (verbatim): "FAQs"
- KONFLIK JUMLAH: audit Tole menulis "11 questions" tetapi mendaftar 12 pertanyaan. Daftar pertanyaan (verbatim, 12 item seperti terdaftar):
  1. "Is VergeCloud 81 really free invoicing software?"
  2. "How does VergeCloud 81 compare to FreshLedger or Paystream on cost?"
  3. "Will my clients take an invoice from a tool they haven't used before?"
  4. "How does the payment link work?"
  5. "What payment methods can my clients use?"
  6. "How fast do I get paid?"
  7. "Does VergeCloud 81 work with LedgerBooks or Zerobook?"
  8. "How many invoices can I send?"
  9. "Is VergeCloud 81 suitable for international clients?"
  10. "Who is VergeCloud 81 actually built for?"
  11. "Can I make the invoice look like my brand?"
  12. "Do I need accounting experience to use this?"
- Jawaban: ADA di halaman live (per catatan Tole, "answered in full on the live page") tetapi TIDAK ditranskrip per pertanyaan — hanya fakta-fakta kunci yang tercatat (lihat di bawah). Di replika, jawaban ditampilkan sebagai penanda (bukan karangan). Fakta kunci dari jawaban (verbatim, atribusi ke pertanyaan TIDAK tercatat — jangan dipindah ke pertanyaan tertentu):
  - "We support 135+ currencies"
  - "More than 5,000 businesses across 129 countries send invoices through VergeCloud 81"
  - "We've seen invoices clear within 90 seconds of being opened"
  - (Juga tercatat di audit: 2.7% card / 1% bank transfer, $0 a month, unlimited invoices.)

### 7.15 Footer
- Kolom "Company" (label tercatat; urutan seperti tercatat): Blog, Guides, Privacy, Terms, Invoice templates, Currency converter, Exchange rates, Money transfers, Payments, Send Money.
- Grup jenis invoice TANPA LABEL kolom (urutan seperti tercatat): Freelancer invoicing, Agency invoicing, Commercial invoice template, Contractor invoice template, Consulting invoice template, Invoice receipt template, Invoice template for Spreadsheet, Online Docs, PDF, Word, Proforma invoice, Freelancer invoice, Invoice maker.
  - Catatan: "Invoice template for Spreadsheet, Online Docs, PDF, Word" — apakah itu satu label atau empat tautan terpisah TIDAK jelas dari sumber; direproduksi sebagai empat item seperti terdaftar (lihat section 12).
- Kolom "Send Money" (label tercatat): 1 EUR to USD, Send Money to Canada, Send Money to UK, Send Money to India, Send Money to Nigeria, Send Money to Philippines.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- Tautan sosial media di footer: TIDAK tercatat — tidak dibangun.
- URL tiap tautan footer (kecuali yang mengarah ke tiga halaman yang dibangun): TIDAK tercatat — di replika memakai "#" dan ditandai di section 12.

### 7.16 Halaman Pricing (/pricing)
- H1 (verbatim): "It's free to join VergeCloud 81"
- Paragraf pertama (verbatim, terpotong seperti tercatat): "Sign up for free and start sending invoices in minutes. Pay just 1% + 10¢ when you're paid…"
- Isi selebihnya (tabel harga / detail fee / CTA): TIDAK tercatat di kedua sumber — di replika ditampilkan penanda, bukan karangan.
- Header, banner, dan footer sama seperti homepage.

### 7.17 Halaman Freelancer (/freelancer-invoicing)
- H1 (verbatim): "Invoices for freelancers. Earn more on every project. Lower fees and faster payouts."
- Paragraf pertama (verbatim): "VergeCloud 81 removes payment friction so you can focus on delivery. Create professional invoices with popular payment methods and get paid today."
- Isi selebihnya: TIDAK tercatat di kedua sumber — di replika ditampilkan penanda, bukan karangan.
- Header, banner, dan footer sama seperti homepage.
- Halaman /freelancer (404) TIDAK dibangun.

## 8. KOMPONEN & INTERAKSI
- Fee strip / stat chips (Cards 2.7%, 0.2%, Bank transfer 1%, Stablecoin 1%) — komponen khas halaman; angka fee diset besar.
- Kartu pain-point tiga kolom (label pendek + satu kalimat).
- Blok kutipan/testimonial besar dengan atribusi (nama + peran/perusahaan), berulang secara ritmis setelah tiap fitur.
- Blok fitur berselang copy dan visual produk, masing-masing dengan sub-headline pendek yang tebal.
- Kartu integrasi Zerobook dan LedgerBooks dengan daftar detail sinkronisasi.
- Blok badge keamanan (PCI, SSL) dengan label pendek.
- FAQ accordion — pertanyaan terdaftar; jawaban ada di halaman live tetapi tidak ditranskrip. Perilaku accordion (buka/tutup saat klik) DISIMPULKAN dari struktur, TIDAK diamati langsung (per catatan Tole). Di replika, FAQ dibangun sebagai accordion yang bisa dibuka-tutup; jawaban yang tidak tercatat diganti penanda.
- Tombol "Play video" (section demo) — video tidak terputar saat Fase 0; di replika tombol tidak memutar apa pun (penanda, bukan pemutar).
- Tombol "Sign up for free" (nav) dan "Log in" (nav) — mengarah ke aplikasi yang di-gate; tidak dipakai saat observasi; di replika tautan tidak mengarah ke halaman yang dibangun.
- TIDAK ADA: filter/sort/pencarian yang mengubah isi halaman, pagination, "load more", infinite scroll, carousel — tidak ada yang tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Scroll-reveal tiap section | scroll | Section muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak menangkap scroll-reveal) |
| 2 | Fee count-up saat masuk viewport | scroll | Angka fee menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak menangkap count-up) |
| 3 | Fade-in quote testimonial | scroll | Quote testimonial memudar masuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak menangkap fade-in) |
| 4 | Chevron FAQ berputar saat accordion buka/tutup | klik | Chevron berputar saat FAQ membuka/menutup | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; klik FAQ di observasi live 23 Nov 2026 tidak terkonfirmasi visual membuka) |
| 5 | Hover lift kartu pain-point dan integrasi | hover | Kartu pain-point dan integrasi terangkat halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; hover kartu pain-point/integrasi tidak dites di observasi live 23 Nov 2026) |
| 6 | Kartu preview invoice beranimasi | auto | Kartu preview invoice kecil beranimasi di section invoice | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak ada animasi auto pada kartu preview di observasi live 23 Nov 2026 — gerakan yang teramati adalah fan-out scroll-linked, baris 8) |
| 7 | Video demo ("Play video") terputar | klik | Video demo terputar saat tombol diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: video tidak terputar saat Fase 0 dan tidak dites di observasi live 23 Nov 2026 |
| 8 | Hero invoice stack fans out (mengipas) | scroll ke bawah dari atas | Tumpukan kartu invoice di bawah hero memisah: kartu translate ke luar dan rotate (kartu kiri miring kiri, kartu kanan miring kanan, kartu tengah tetap), menyebar dari tumpukan bertumpuk jadi baris mengipas; berbalik saat scroll kembali ke atas | tidak tercatat (scroll-linked, posisi mengikuti posisi scroll) | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Sticky header | scroll | Header (logo, Freelancer/Agency/Pricing/Blog, Log in, Sign up for free) tetap fixed di atas sementara halaman scroll di bawahnya; announcement bar "VergeCloud 81 is joining Summitway" scroll bersama header | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 10 | Payment-method tab switch (Bank/Card/Crypto) | klik Bank, Card, atau Crypto di preview invoice | Pill terpilih mendapat outline ungu; field payment-method di preview invoice berubah (mis. Crypto terpilih). Tidak ada slide, fade, atau gerakan kartu yang terlihat — perubahan tampak lengkap di screenshot berikutnya | tidak tercatat (tampak instant di frame berikutnya) | Terverifikasi — observasi live 23 Nov 2026 (state change only; transisi apa pun di bawah satu interval screenshot, jika ada) |
| 11 | Hover kartu audience (Freelancers/Agencies/Consultants/Contractors/eCommerce/Cross border) | hover | Hover kartu "Freelancers": tidak ada lift, shadow, warna, atau perubahan scale yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: hover tidak menunjukkan gerakan apa pun |
| 12 | FAQ accordion expand (jawaban tampil) | klik pertanyaan FAQ | Klik "Is VergeCloud 81 really free invoicing software?" — teks jawaban ada di DOM, tapi di screenshot setelah klik baris masih menunjukkan "+" dan tidak ada jawaban yang tampak ter-expand di viewport | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: expansion tidak terkonfirmasi secara visual di observasi live 23 Nov 2026 |
| 13 | Load entrance (fade/slide-in hero) | page load / reload | Saat reload, hero (headline, tombol, invoice stack) sudah pada state akhir di screenshot pertama yang tertangkap; tidak ada fade/slide-in yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada entrance yang tertangkap di observasi live 23 Nov 2026 |
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav → halaman terkait (Freelancer → /freelancer-invoicing; Pricing → /pricing; Agency/Blog → isi tidak tercatat, tidak dibangun); klik "Log in" / "Sign up for free" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait (sebagian besar URL tidak tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Tiga kolom pain-point dan fee strip akan butuh aturan stacking di layar kecil — perilaku itu TIDAK teramati dan TIDAK diklaim.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero yang terverifikasi (teks/keberadaan CTA hero tidak ada di fetched text; satu-satunya CTA yang terverifikasi adalah "Sign up for free" di nav). Replika tidak menambahkan CTA hero.
- Tidak ada form (newsletter, kontak, atau signup) di landing publik yang teramati.
- Tidak ada kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema terang saja).
- Tidak ada peta, audio, atau 3D.
- Tidak ada section accounts-payable ("pay bills") di live homepage saat ini — itu janji galeri Lapa, bukan isi live. Replika TIDAK menambahkannya (lihat section 12).
- Tidak ada kalkulator fee, tidak ada demo invoice interaktif — keduanya rekomendasi audit lama, bukan isi situs asli.
- Halaman /freelancer (404) tidak dibangun; aplikasi di balik login tidak dibangun.
- Penyimpangan SADAR dari generation prompt format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di prompt.md-nya) yang merekomendasikan: memberi label pada tiap angka fee (memperbaiki "0.2%" yang kriptik), menambah strip accounts-payable, menambah kalkulator fee, menambah sticky header, menambah CTA akhir, menambah demo invoice interaktif, dan animasi count-up/fade-in. Itu semua instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun rekomendasi itu. Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- FAQ: audit menyebut "11 questions" tetapi mendaftar 12 pertanyaan — jumlah benar tidak terverifikasi. Jawaban per pertanyaan TIDAK ditranskrip (hanya fakta kunci, tanpa atribusi ke pertanyaan). Perlu observasi ulang FAQ lengkap.
- MAREK KOVAR (konflik): Tole mencatat "VergeCloud 81 makes invoices so easy. One click and 30 minutes later we get paid!" — Marek Kovar, founder of Kovar Studio (setelah hero). Fase 0 mencatat "We have a lot of clients that pay directly to the business bank account…" — Marek Kovar, Founder of @vergecloud81 (di antara empat testimonial). Keduanya dibangun seperti tercatat; apakah keduanya tampil di live page dan di posisi itu — belum terverifikasi.
- H1 vs TITLE: Tole menulis "VergeCloud 81: Free Small Business Invoicing Software" sebagai hero/title; Fase 0 (browser) mengamati H1 visual "Get paid on time". Spesifikasi ini memperlakukan yang pertama sebagai title tag dan yang kedua sebagai H1 — perlu verifikasi ulang bahwa title tag memang begitu.
- Fee strip "0.2%": tidak berlabel di kedua sumber — tidak diketahui merujuk ke apa. Dipertahankan verbatim tanpa label.
- POSISI SECTION (sintesis, bukan observasi): posisi section video-demo ("Watch the demo") dan posisi section empat testimonial (Fase 0) di urutan homepage TIDAK tercatat; penempatan di spesifikasi ini mengikuti urutan audit Tole untuk bagian yang tercatat, dengan video-demo setelah solution dan testimonial setelah Security. Perlu verifikasi urutan live.
- Banner Summitway: dicatat di level situs oleh Fase 0; apakah tampil di SEMUA halaman (termasuk /pricing dan /freelancer-invoicing) atau hanya homepage — tidak diverifikasi terpisah. Replika menampilkannya di ketiga halaman yang dibangun.
- "Learn more" (banner): tujuan tautan tidak tercatat.
- Halaman Pricing: hanya H1 + paragraf pertama (terpotong) yang tercatat; tabel/detail fee/CTA tidak tercatat.
- Halaman Freelancer: hanya H1 + paragraf pertama yang tercatat; isi selebihnya tidak tercatat.
- Halaman Agency dan Blog: isi TIDAK tercatat sama sekali; tidak dibangun pada pass ini.
- Nav "Freelancer": apakah tautan live mengarah ke /freelancer (yang 404) atau langsung ke /freelancer-invoicing — tidak terverifikasi. Replika menautkan ke /freelancer-invoicing.
- Footer: URL tiap tautan (kecuali ke tiga halaman yang dibangun) tidak tercatat; pengelompokan grup jenis invoice (tanpa label) tidak terverifikasi; "Invoice template for Spreadsheet, Online Docs, PDF, Word" ambigu (satu label vs empat tautan); baris copyright dan tautan sosial tidak tercatat.
- Logo VergeCloud 81: bentuknya (wordmark/mark) tidak dideskripsikan di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Video demo: tidak terputar saat Fase 0 — isi, durasi, tampilan tidak teramati.
- Warna & font: SEMUA hex adalah perkiraan visual; tidak ada hex atau nama font yang dipublikasikan. Aksen hijau adalah perkiraan visual dari tema "putih/hijau" (Fase 0).
- Screenshot produk: empat gambar Framer-hosted dirujuk tetapi konten visualnya tidak diperiksa piksel demi piksel; komposisi persis screenshot hero tidak terverifikasi.
- GALERI vs LIVE (drift posisi): galeri Lapa (25 Mar 2025) menekankan AP/AR crypto-or-fiat; live site saat ini memimpin dengan invoicing gratis. Spesifikasi dan build mengikuti live site saat ini; detail halaman galeri Lapa tidak dipakai sebagai isi.
- REVISI §8A 23 Nov 2026 (observasi live batch 8, 23 Nov 2026, 06:13–06:18 WIB): (a) Perilaku header saat scroll kini TERVERIFIKASI — header sticky/fixed saat scroll, dan announcement bar "VergeCloud 81 is joining Summitway" scroll bersama header; ini menyelesaikan ketidakpastian §7.2/§12 lama. Catatan: rekomendasi lama (sticky header) yang dulu sengaja TIDAK diterapkan karena dianggap instruksi audit kini terbukti sesuai perilaku live — build yang tidak punya sticky header kini jelas perlu perbaikan. (b) Gerakan khas hero TERVERIFIKASI — tumpukan kartu invoice mengipas (fan-out) secara scroll-linked saat scroll ke bawah dan berbalik saat scroll ke atas; klaim lama "kartu preview invoice beranimasi (auto)" TIDAK terverifikasi — tidak ada animasi auto yang teramati. (c) Tab metode pembayaran Bank/Card/Crypto TERVERIFIKASI sebagai state change (outline ungu + field berubah) tanpa slide/fade yang terlihat. (d) Hover kartu audience (mis. "Freelancers") TIDAK menunjukkan gerakan apa pun — tidak ada lift/shadow/scale. (e) FAQ accordion MASIH BELUM TERAMATI — klik "Is VergeCloud 81 really free invoicing software?" tidak terkonfirmasi visual membuka (baris tetap "+"), dan chevron berputar (klaim lama) tetap TIDAK terverifikasi. (f) Load entrance hero BELUM TERAMATI — hero sudah state akhir di screenshot pertama. (g) Durasi/easing TIDAK tercatat untuk satu pun gerakan — DevTools tidak dipakai di observasi batch 8, masih perlu inspeksi kode.
- Responsif tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi VergeCloud 81 di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: screenshot produk dan foto tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- OVERLAP: VergeCloud 81 juga ada di Mobbin batch 2 (layar "Bills") — capture berbeda (aplikasi mobile), bukan duplikat; keduanya dipertahankan terpisah.
