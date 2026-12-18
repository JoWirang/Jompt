# SPESIFIKASI REPLIKA — Threadline Craft
# URL: https://threadlinecraft.example
# JENIS SITUS: Marketplace / direktori (marketplace data) dengan landing bergaya SaaS
# Tanggal observasi: 22 Nov 2026 (Gallery research batch 2, 16:27–16:35 WIB; Fase 0 19:06–19:08 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md (§4 Threadline Craft)
#         + ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md (§4 Threadline Craft)

---

## 1. IDENTITAS
- Nama situs: Threadline Craft
- URL: https://threadlinecraft.example
- JENIS SITUS: Marketplace / direktori — marketplace data/AI training supply dengan landing bergaya SaaS. Menjual codebases, tasksets beserta RL environment-nya, dan raw data kepada perusahaan AI yang membutuhkan high-quality training and evaluation supply. Bukan toko e-commerce biasa, bukan blog, bukan portofolio, bukan dashboard SaaS.
- the gallery: https://threadlinecraft.example — Categories: Artificial Intelligence, Software, Development Tools, Fintech, SaaS. Color: Black. Typeface listed: neutral grotesque sans. Collection: Sans-Serif. Published: 2026. Gallery tabs: Home, Blog, Estimator, Buy, OG Image.
- Deskripsi Gallery: "Threadline Craft matches valuable data, code, technical expertise with AI companies that need high-quality training and evaluation supply. Sell codebases, tasksets with their RL environments, and raw data — by Halden Labs."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage + halaman-halaman yang dicapai dari nav dan footer.
- Halaman utama (ditiru dulu): Homepage — https://threadlinecraft.example
- Halaman 2: Estimator tools — dicapai dari nav "Estimator" dan footer "Estimator". Halaman ini TIDAK DIBUKA saat observasi — isinya tidak tercatat (lihat §12).
- Halaman 3: For buyers — dicapai dari nav/footer "For buyers" (Fase 0). Halaman ini TIDAK DIBUKA saat observasi — isinya tidak tercatat (lihat §12).
- Halaman lain yang disebut di nav/footer (tidak dibuka, tidak ditiru isinya): Blog, Docs, Codebases, Company data, About, Contact, Careers, Privacy, Terms, Trust.
- Di balik login/paywall: Sign in / Sign up (akun marketplace) — isi akun marketplace tidak bisa ditiru; hanya tampilan luarnya.
- Hierarki: Home → For buyers / Estimator tools / Docs / Blog. Urutan replikasi: Homepage, lalu Estimator tools, lalu For buyers.
- Sifat konten: DINAMIS — listing marketplace dengan harga (snapshot saat observasi, lihat §7.4) dan alat estimator. Tanpa video, audio, peta, atau 3D. Bahasa Inggris saja; tanpa pengalih bahasa. Tanpa toggle gelap/terang. Gallery mengklasifikasikan warna situs sebagai Black (desain hitam yang dimaksud); lihat §12 soal CSS yang tidak ter-render saat observasi.

## 3. PALET WARNA (perkiraan visual)
- PERINGATAN: halaman live TIDAK me-render styling yang didesain saat observasi — tampil sebagai dokumen putih polos dengan teks serif-fallback hitam dan link biru (lihat §12). Palet di bawah ini adalah PERKIRAAN dari klasifikasi Gallery ("Black") dan sifat situs (landing SaaS gelap), BUKAN nilai terverifikasi live.
- Latar halaman: hitam ~#000000–#0A0A0A (perkiraan, sesuai klasifikasi Gallery "Black")
- Panel/kartu aset: abu sangat gelap ~#111111–#1A1A1A (perkiraan)
- Teks utama: putih ~#FFFFFF (perkiraan)
- Teks sekunder: abu sedang ~#8A8A8A (perkiraan)
- Garis/divider: abu gelap ~#262626 (perkiraan)
- Link (dalam tampilan tanpa CSS yang ter-capture): biru default browser — ini ARTEFAK render tanpa CSS, BUKAN warna desain yang dimaksud.
- Tidak ada warna aksen yang terverifikasi — jangan mengarang warna aksen.

## 4. TIPOGRAFI
- Typeface yang dicantumkan Gallery: neutral grotesque sans. (Nama ini berasal dari panel Gallery, bukan dari stylesheet live yang terverifikasi.)
- Yang teramati live: serif fallback untuk heading dan body dalam tampilan tanpa CSS — ini ARTEFAK render tanpa CSS, BUKAN tipografi yang didesain. Label sans-serif kecil tidak bisa dibedakan dalam capture.
- Berat font: TIDAK TERVERIFIKASI — jangan menebak berat; replika memakai sans-serif sistem (pendekatan neutral grotesque sans) dengan berat regular untuk body dan semibold/bold sedang untuk headline, dan mencatatnya sebagai perkiraan (lihat §12).
- Radius sudut, bayangan, garis pemisah: TIDAK TERVERIFIKASI (CSS tidak ter-render). Replika memakai radius kecil dan garis hairline tipis sebagai pendekatan netral, dicatat di §12.

## 5. LAYOUT UMUM
- TIDAK TERVERIFIKASI secara visual — CSS/layout tidak ter-render saat observasi. Urutan konten di bawah ini mengikuti urutan page data (atas ke bawah) sebagaimana tercatat di research file.
- Replika dibangun dengan layout landing SaaS gelap yang umum (container tengah, grid kartu aset, section bertumpuk) sebagai pendekatan dari catatan tertulis, dan SELURUH ketidakpastian layout dicatat di §12 dan laporan verifikasi.
- Yang terverifikasi dari page data: nav di atas; hero; section "Buy"; grid/kartu listing aset; "How it works" 3 langkah; section "Sell"; section "The new gold rush"; testimoni; FAQ; footer multi-kolom.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai page data):
1. Nav
2. Hero — "Monetize your data supply" + subcopy + tombol "Start selling" dan "Buy data" (+ dua gambar hero yang gagal dimuat)
3. "Buy" — "Buy data and expertise directly from vendors, at transparent prices." + tombol "Buy data"
4. Daftar aset (10 kartu listing)
5. "How it works" — 3 langkah + tombol "Start selling" dan "Buy data"
6. "Sell" — "Sell codebases, tasksets with their RL environments, and raw data." + tombol "Start selling"
7. "The new gold rush" — teks + tombol "Start selling"
8. Testimoni — 3 kutipan
9. FAQ — 7 pertanyaan (collapsed)
10. Footer — Product / Company / Legal + socials + copyright
Halaman Estimator tools: TIDAK DIBUKA — urutan section tidak tercatat.
Halaman For buyers: TIDAK DIBUKA — urutan section tidak tercatat.

## 7. PER SECTION
### 7.1 Nav (sebagai bullet list dalam tampilan tanpa CSS)
- Tautan, berurutan: "Product", "Buy data", "Estimator", "Blog", "Sign in", "Start selling".
- "Start selling" adalah tombol/CTA; "Sign in" adalah tautan akun (di balik login).
- KONFLIK CATATAN (lihat §12): Fase 0 mencatat nav yang berbeda — "Resources (dropdown), Estimator tools (dropdown), For buyers, Docs, Sign in, Sign up". Spesifikasi ini mengikuti research file (Fase 1) sebagai sumber observasi utama; konflik dicatat untuk verifikasi ulang.

### 7.2 Hero
- Headline (TERDUPLIKASI di capture): "Monetize your data supply" (dua kali). Duplikasi ini adalah ARTEFAK render tanpa CSS — di replika headline ditulis SATU kali (lihat §12).
- Subcopy (verbatim): "Threadline Craft matches valuable data, code, technical expertise with AI companies that need high-quality training and evaluation supply."
- Tombol: "Start selling" dan "Buy data".
- Gambar: dua gambar hero — pertama tampil pending lalu gagal/tidak tersedia saat capture. Isi gambar TIDAK TERVERIFIKASI. Replika memakai panel pengganti gelap dan mencatatnya sebagai perbedaan.
- TIDAK ADA di hero: statistik/angka, form, atau elemen lain yang tercatat.

### 7.3 "Buy"
- Judul section: "Buy"
- Teks (verbatim): "Buy data and expertise directly from vendors, at transparent prices."
- Tombol: "Buy data".

### 7.4 Daftar aset (10 kartu listing)
- Pola kartu: nama aset + DUA angka harga + tag "In demand" + tag "In stock". Setiap aset bertag "In demand" dan "In stock".
- PENTING: mana dari dua angka itu harga list vs harga sale TIDAK BERLABEL di capture — tulis kedua angka apa adanya TANPA memberi label list/sale. Jangan menebak.
- Daftar lengkap (nama — angka 1 — angka 2), berurutan seperti di page data:
  1. "Agentic coding & SWE RL taskset" — "$220,000" — "$110,000"
  2. "The CodeBench Verified dataset" — "$110,000" — "$55,000"
  3. "Private high-value coding datasets" — "$2,000,000" — "$1,000,000"
  4. "Agentic software engineering RL taskset" — "$400,000" — "$200,000"
  5. "The CodeGym RL Taskset" — "$240,000" — "$120,000"
  6. "Agentic Desk-world software RL taskset" — "$240,000" — "$120,000"
  7. "Private expert-coded datasets" — "$400,000" — "$200,000"
  8. "Agentic shell-bench RL taskset" — "$240,000" — "$120,000"
  9. "Private CodeBench taskset" — "$5,000,000" — "$2,500,000"
  10. "RL taskset for SWE agent trajectories" — "$3,000,000" — "$1,500,000"
- Harga-harga ini adalah snapshot saat observasi (22 Nov 2026), bukan harga live.
- Fase 0 mencatat kisaran "$68,000–$220,000 tampil" — angka $68,000 tidak muncul di daftar aset Fase 1 di atas; konflik dicatat di §12.

### 7.5 "How it works"
- Judul section: "How it works"
- Tiga langkah (verbatim):
  1. "Apply and list — Apply to become a seller, or share your data with us."
  2. "Get paid — Threadline Craft matches your assets with the right AI labs. Payments go out through our secure system."
  3. "Track your earnings — Track your listing, matches, and payouts in real time."
- Tombol: "Start selling" dan "Buy data".

### 7.6 "Sell"
- Judul section: "Sell"
- Teks (verbatim): "Sell codebases, tasksets with their RL environments, and raw data."
- Tombol: "Start selling".

### 7.7 "The new gold rush"
- Judul section: "The new gold rush"
- Teks (verbatim): "The world's leading AI labs are hungry for data — and they're paying top dollar. Threadline Craft connects you directly to them."
- Tombol: "Start selling".

### 7.8 Testimoni (3 kutipan, verbatim)
1. "Threadline Craft helped me sell my coding datasets for $2M. The process was smooth and the payouts were fast." — Arlo, Data Scientist
2. "I sold my RL taskset for $500K. Threadline Craft's team was incredibly helpful throughout the process." — Sena, ML Engineer
3. "Threadline Craft is the best platform for selling AI training data. I've made over $1M in sales." — Jonah, AI Researcher

### 7.9 FAQ (7 pertanyaan, collapsed)
- Model: accordion — pertanyaan tampil, jawaban tersembunyi sampai diklik. Jawaban TIDAK DIBUKA saat observasi — tulis pertanyaan saja, jangan karang jawaban.
- Daftar pertanyaan (verbatim):
  1. "How do I sell my data?"
  2. "What types of data can I sell?"
  3. "How much can I earn?"
  4. "How do I get paid?"
  5. "Is my data secure?"
  6. "What are the fees?"
  7. "How do I buy data?"

### 7.10 Footer
- Kolom "Product": "Buy data", "Estimator", "Blog"
- Kolom "Company": "About", "Contact", "Careers"
- Kolom "Legal": "Privacy Policy", "Terms of Service"
- Socials: X, LinkedIn, GitHub
- Baris copyright (verbatim): "© 2026 Threadline Craft. All rights reserved."
- KONFLIK CATATAN (lihat §12): Fase 0 mencatat footer yang berbeda — "Estimator tools — Codebases, Company data; Resources — For buyers, Docs, Blog, Contact, Careers; Legal — Privacy, Terms, Trust". Spesifikasi ini mengikuti research file (Fase 1); konflik dicatat untuk verifikasi ulang.

## 8. KOMPONEN & INTERAKSI
- Nav: tautan teks + CTA "Start selling". Dropdown TIDAK TERVERIFIKASI di Fase 1 (Fase 0 menyebut dropdown "Resources" dan "Estimator tools" — konflik, lihat §12).
- Hero: dua tombol ("Start selling", "Buy data"). Tidak ada form, tidak ada statistik.
- Kartu aset: kartu listing dengan dua angka harga + dua tag ("In demand", "In stock"). Filter/sort/pencarian: TIDAK TERCATAT — jangan ditambahkan.
- FAQ: accordion (collapsed). Satu jawaban terverifikasi 23 Nov 2026 — "Is Threadline Craft part of Halden Labs?" → "Yes. Threadline Craft is Halden Labs' marketplace…"; 6 jawaban lain tidak terverifikasi — replika menampilkan penanda jujur "[Answer not captured…]" saat dibuka, bukan jawaban karangan.
- Tombol "Buy data" / "Start selling" muncul berulang di beberapa section (hero, "Buy", "How it works", "Sell", "The new gold rush") — pertahankan di tiap section sebagaimana tercatat, jangan digabung atau dihilangkan.
- Animasi: terverifikasi di observasi live Chrome 23 Nov 2026 — render instan tanpa preloader, tidak ada gerakan kontinu saat diam, headline reveal abu ke putih saat scroll, tab supply berganti otomatis dengan scroll, distorsi lensa dot-grid mengikuti kursor. Detail per gerakan di §8A. Klaim autoplay/marquee pada baris kartu TIDAK terverifikasi (lihat §12).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load halaman — render instan, tanpa preloader | load | Halaman ter-render seketika dan lengkap saat tiba (headline "Monetize your data supply", tombol "Access marketplace" / "Estimate your assets", hero kubus/awan halftone); tidak ada preloader; load-to-usable kurang dari ~1 detik | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 2 | Tidak ada gerakan kontinu saat diam | auto | Hero pixel-identik setelah rest 5 detik; baris kartu supply di posisi identik setelah rest 5 detik lagi; satu-satunya gerakan adalah yang digerakkan pointer | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 3 | Headline reveal kata-per-kata abu ke putih saat scroll | scroll | Kata-kata headline berubah dari abu ke putih saat scroll ("Less than 0.01% of the world's data is public… couldn't reach." dengan "couldn't" bergaris bawah oranye bergelombang) | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 4 | Tab tipe supply berganti otomatis mengikuti posisi scroll | scroll | Tab berpindah dari "Codebases" ke "Corpora data" ke "Raw data" saat scroll | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 5 | Distorsi lensa/kaca pembesar di dot-grid mengikuti kursor + tooltip tipe data | hover (pointer) | Section dot-grid menampilkan distorsi lensa yang mengikuti kursor, dengan tooltip yang menyebut tipe data di bawahnya ("finance reasoning sets") | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 6 | Numeral besar 1 dan 2 dari dot-art di "How it works" | scroll | "How it works" menampilkan angka besar 1 dan 2 yang terbentuk dari dot-art | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 7 | Tab "Tasks" mengganti panel kartu | klik | Panel kartu berganti seketika ke kartu tugas (Legal $42k, Code review $65k, Medical $55k…) | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 8 | FAQ "Is Threadline Craft part of Halden Labs?" mengembang | klik | Mengembang seketika di screenshot berikutnya, menampilkan "Yes. Threadline Craft is Halden Labs' marketplace…" dengan chevron membalik ke atas | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 9 | Hover tombol "Access marketplace" | hover | Tidak menunjukkan perubahan terlihat saat hover di screenshot | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 10 | Klik tab "Codebases" | klik | Tab sudah terpilih — tidak ada perubahan | tidak tercatat | Terverifikasi (observasi live Chrome 23 Nov 2026) |
| 11 | Autoplay/marquee pada baris kartu supply | auto | Baris kartu yang berulang tampak seperti marquee auto-scroll, tetapi TIDAK bergerak selama 5 detik saat diam; tampaknya digerakkan scroll | tidak tercatat | TIDAK terverifikasi di observasi (observasi live Chrome 23 Nov 2026) |
| 12 | Hover pada kartu supply individual | hover | Tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu supply individual, catat efeknya |
| 13 | Menu "Resources" / "Estimator tools" | hover/klik | Tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka menu Resources dan Estimator tools, catat perilaku dropdown-nya |
| 14 | "Sign up" / "Sign in" | klik | Tidak teramati (tidak diklik — tidak ada sign-up yang diizinkan) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat perilaku klik Sign up / Sign in tanpa menyelesaikan sign-up |
| 15 | Tab tema System/Light/Dark di footer | klik | Tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab tema di footer, catat perubahan tema dan transisinya |
| 16 | Video yang terputar; count-up, scramble, odometer | auto/load | Tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat apakah ada video, angka yang menghitung, atau teks scramble di halaman |
- State komponen: loading/pending state teramati hanya sebagai gambar hero yang pending lalu gagal dimuat. Empty/no-data, error, hover, aktif/nonaktif: tidak terverifikasi.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout yang teramati. Alur yang tercatat hanya navigasi: klik "Buy data" / "Estimator" / "Blog" / "Start selling" / "Sign in" di nav; klik tautan footer ke halaman-halaman terkait.
- Tidak ada transaksi yang dilakukan saat observasi; tidak ada form yang dikirim.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Environment 2). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak, jangan diisi asumsi. Replika memakai fallback responsif dasar (kartu menumpuk di layar sempit) dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada subscription pricing — "pricing" di situs ini adalah harga per-aset di §7.4. Jangan membuat tabel paket langganan.
- Tidak ada form apa pun yang teramati di homepage (tidak ada form kontak, pencarian, newsletter, login di halaman).
- Tidak ada popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup.
- Tidak ada video, audio, peta, 3D, atau embed.
- Tidak ada pagination, "load more", infinite scroll, filter/sort yang terverifikasi.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada harga yang berlabel list/sale — jangan memberi label pada dua angka per aset.

## 12. YANG BELUM PASTI
- KONFLIK MARQUEE (observasi live Chrome 23 Nov 2026): baris kartu supply yang berulang tampak seperti marquee auto-scroll tetapi TIDAK bergerak selama 5 detik saat diam — tampaknya digerakkan scroll. Klaim autoplay/marquee dicatat TIDAK terverifikasi di §8A; jangan membangun marquee autoplay.
- BATASAN KRITIS — CSS TIDAK TER-RENDER: halaman live dimuat TANPA CSS saat observasi — tampil sebagai dokumen putih polos, teks serif-fallback, link biru, headline hero terduplikasi ("Monetize your data supply" dua kali), dua gambar hero gagal dimuat. Desain hitam yang dimaksud TIDAK BISA DIVERIFIKASI live. Replika dibuat dari catatan tertulis (page data) dengan desain hitam sesuai klasifikasi Gallery ("Black"). Seluruh warna, tipografi, spacing, radius, dan layout replika adalah PERKIRAAN/pendekatan, bukan hasil verifikasi visual live.
- Duplikasi headline hero ("Monetize your data supply" dua kali) adalah artefak render tanpa CSS — di replika ditulis SATU kali.
- Warna link biru dan latar putih di capture adalah artefak tanpa CSS, BUKAN desain asli — jangan ditiru sebagai palet.
- Isi dua gambar hero TIDAK TERVERIFIKASI (gagal dimuat) — replika memakai panel pengganti gelap.
- Berat font, ukuran relatif, line-height, radius sudut, bayangan, dan jarak antar-section TIDAK TERVERIFIKASI (CSS tidak ter-render).
- KONFLIK NAV: Fase 0 mencatat nav "Resources (dropdown), Estimator tools (dropdown), For buyers, Docs, Sign in, Sign up"; Fase 1 (research file) mencatat nav "Product, Buy data, Estimator, Blog, Sign in, Start selling". Spesifikasi ini mengikuti Fase 1; perlu dicek ulang di situs asli.
- KONFLIK FOOTER: Fase 0 mencatat kolom "Estimator tools — Codebases, Company data; Resources — For buyers, Docs, Blog, Contact, Careers; Legal — Privacy, Terms, Trust"; Fase 1 mencatat kolom "Product (Buy data, Estimator, Blog), Company (About, Contact, Careers), Legal (Privacy Policy, Terms of Service)". Spesifikasi ini mengikuti Fase 1; perlu dicek ulang di situs asli.
- KONFLIK HARGA: Fase 0 mencatat kisaran "$68,000–$220,000 tampil"; daftar aset Fase 1 tidak memuat angka $68,000. Perlu dicek ulang di situs asli.
- Halaman Estimator tools TIDAK DIBUKA saat observasi — isi estimator.html hanya kerangka (header + footer + penanda jujur bahwa isi tidak teramati). Jangan karang isi estimator.
- Halaman For buyers TIDAK DIBUKA saat observasi — isi for-buyers.html hanya kerangka (header + footer + penanda jujur bahwa isi tidak teramati). Jangan karang isi halaman ini.
- Halaman Blog, Docs, Codebases, Company data, About, Contact, Careers, Privacy, Terms, Trust TIDAK DIBUKA — tidak dibangun isinya.
- Halaman di balik login/paywall (Sign in / Sign up, akun marketplace) TIDAK DIBANGUN isinya — hanya dicatat sebagai batasan.
- Jawaban FAQ (7 jawaban) TIDAK DIBUKA — tidak ada jawaban yang ditulis; jangan dikarang.
- Label list vs sale untuk dua angka per aset TIDAK ADA di capture — jangan diberi label.
- Layout tablet/mobile belum terverifikasi.
- Foto/gambar berhak cipta: gambar hero asli tidak bisa disalin — replika memakai pengganti dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Harga aset adalah snapshot observasi 22 Nov 2026, bukan harga live.
