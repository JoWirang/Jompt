# SPESIFIKASI REPLIKA — Ledgerly House
# URL: https://ledgerlyhouse.example
# JENIS SITUS: SaaS / dashboard landing page (AI voice: Text to Speech, Voice Agents, Dubbing, Music)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB, desktop)
# Catatan: semua hex KECUALI yang dipublikasikan Pagefolio adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Hex yang dipublikasikan Pagefolio dicantumkan verbatim dan ditandai "dipublikasikan Pagefolio".
# Sumber: pagefolio-research-2026-11-22.md (bagian "## 6. Ledgerly House" + AT-A-GLANCE baris 6)
#   dan pagefolio-fase-0-batch1-2026-11-22.md (bagian "## 06. Ledgerly House").
# SNAPSHOT: banner promo "Get your first month for only $1" dan harga Black Friday di halaman
#   Pricing adalah SNAPSHOT 22 Nov 2026, bukan harga live.

---

## 1. IDENTITAS
- Nama situs: Ledgerly House
- URL: https://ledgerlyhouse.example
- JENIS SITUS: SaaS / dashboard landing page — platform AI voice: Text to Speech, Voice Agents, Dubbing, Music. Bukan toko, bukan blog, bukan portofolio.
- Pagefolio: Landing, verified Nov 18, 12 sections, 5 pages, styles Black & White / Big Footer, industries AI & Tech, Sans Serif, SaaS/Software.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage + halaman-halaman produk/perusahaan.
- Halaman utama (ditiru dulu): Homepage — https://ledgerlyhouse.example
- Halaman 2: Pricing — https://ledgerlyhouse.example (terverifikasi) — "Black Friday Sale: Save up to 55%".
- Halaman 3: Customers — https://ledgerlyhouse.example (terverifikasi; nama di header: Customers).
- Halaman 4: Blog — https://ledgerlyhouse.example (terverifikasi).
- Header (Fase 0, dari DOM homepage): Products, Solutions, Resources (dropdown — isinya tidak terekspos di DOM homepage), Customers (terverifikasi /customer-stories), Enterprise, Pricing (terverifikasi /pricing); Log in, Sign up.
  - KONFLIK CATATAN: research live menyebut item header "Products / Solutions / Pricing / Why Ledgerly House". Fase 0 (DOM) menyebut "Products, Solutions, Resources, Customers, Enterprise, Pricing". Keduanya dicatat; spesifikasi ini mengikuti Fase 0 untuk build karena URL-nya terverifikasi, dan konflik dicatat di section 12.
- Tautan footer produk (Fase 0, nama tampil di homepage; path persis tidak dicek satu per satu): AI Voice Generator, Text to Speech, Speech to Text, Voice Cloning, Voice Library, Dubbing, Music, Conversational AI, Voice Agents, LedgerAPI, dst.
- Footer Resources: Blog (terverifikasi /blog), Docs (terverifikasi /docs/overview/intro), API Reference, Guides, Help Center, Status.
- Footer Company: About, Careers, Customers, Enterprise, Contact, Press.
- Hierarki: homepage halaman primer; Pricing, Customers, Blog halaman sekunder. Urutan replikasi: homepage, lalu Pricing, lalu Customers, lalu Blog.
- Di balik login/paywall: aplikasi itu sendiri — Log in / Sign up (dashboard produk). TIDAK dibangun — catat sebagai batasan.
- Sifat konten: marketing STATIS + audio interaktif: homepage punya carousel demo suara yang bisa diputar (tab LedgerCreative / LedgerAgents / LedgerAPI, voice orbs dengan tombol play — sampel audio, bukan video). Tanpa peta/3D. Inggris saja; tema terang, tanpa toggle gelap/terang. Banner promo: "first month for only $1".

## 3. PALET WARNA
- Palet yang dipublikasikan Pagefolio (verbatim, dari halaman detail Pagefolio — BUKAN perkiraan visual): #413734, #D9B8E3, #7A4A3F, #FCB971, #E4865D, #D04825, #F7B57E, #F57142, #989ADF, #FFD89A (warm browns, lilac, orange/red, peach, periwinkle, pale yellow).
- Latar halaman: putih (teramati).
- Aksen: oranye/merah (sesuai palet yang dipublikasikan: #D04825, #F57142, #E4865D) — dipakai pada orb gradien iridescent hero dan aksen promo.
- Teks utama: hitam/near-black (perkiraan visual).
- Teks sekunder: abu (perkiraan visual).
- Header: pill putih dengan border (teramati).
- Tombol "Sign up": pill hitam (teramati).
- Semua hex di luar daftar yang dipublikasikan Pagefolio adalah PERKIRAAN VISUAL.

## 4. TIPOGRAFI
- Display: serif — headline "Bringing technology to life" bergaya serif (satu-satunya headline serif di antara situs SaaS di set ini, menurut research). Berat tidak terverifikasi secara pasti — jangan dikarang; pakai serif display dengan berat sedang seperti teramati.
- Isi/nav: sans-serif — body dan navigasi sans-serif (klasifikasi Pagefolio: Sans Serif).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif display + sans-serif sistem yang mirip.
- Radius sudut: besar pada header pill mengambang dan tombol pill ("Sign up" pill hitam); tab tersegmentasi berbentuk pill.
- Bayangan: tidak terverifikasi secara pasti — jangan dikarang.
- Divider/garis: border tipis pada header pill mengambang.

## 5. LAYOUT UMUM
- Latar putih, layout container dengan lebar maksimum tidak terverifikasi secara pasti — jangan dikarang.
- Header: pill mengambang sticky dengan border (floating pill-shaped header), satu baris.
- Bar promo di ATAS header (top promo bar).
- Jarak antar-section dan padding sisi: tidak tercatat angka pastinya — jangan dikarang; pakai jarak yang wajar mengikuti tampilan yang teramati.
- Footer: besar (big footer) dengan kolom tautan besar.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Bar promo atas
2. Header pill mengambang (sticky)
3. Hero — headline serif + carousel suara lima orb + kategori suara + tab tersegmentasi + sub-tab
4. "Trusted by" — logo
5. Section platform LedgerCreative (dengan screenshot antarmuka aplikasi)
6. Section platform LedgerAgents (dengan screenshot antarmuka aplikasi)
7. Demo text-to-speech interaktif dalam halaman
8. Banner Black Friday
9. Section LedgerAPI (snippet kode + kartu model)
10. Case study bertab
11. Timeline Research (strip tab riwayat horizontal)
12. "Safety is built in"
13. Artikel update terbaru
14. Footer besar

Halaman Pricing (atas ke bawah):
1. Bar promo atas + header (sama dengan homepage)
2. Heading "Black Friday Sale: Save up to 55%"
3. Toggle tersegmentasi LedgerCreative / LedgerAgents / LedgerAPI + dropdown Monthly billing
4. Kartu paket harga (Free, Starter, Creator, Pro, Scale, Business, Enterprise)
5. Tabel Compare plans (dengan tab per produk)
6. Kalkulator biaya
7. Startup Grants
8. FAQ accordion
9. Footer besar

Halaman Customers (https://ledgerlyhouse.example):
- Isi section demi section TIDAK tercatat dalam observasi ini — JANGAN dikarang. Lihat section 12.

Halaman Blog (https://ledgerlyhouse.example):
- Isi section demi section TIDAK tercatat dalam observasi ini — JANGAN dikarang. Lihat section 12.

## 7. PER SECTION
### 7.1 Bar promo atas (homepage dan Pricing)
- Teks verbatim: "Get your first month for only $1" + tombol/tautan "Subscribe".
- SNAPSHOT 22 Nov 2026 — catat tanggal snapshot.

### 7.2 Header (pill mengambang sticky, semua halaman)
- Bentuk: pill mengambang (floating pill-shaped) dengan border, sticky.
- Kiri: logo Ledgerly House.
- Tengah (menurut Fase 0): "Products" / "Solutions" / "Resources" (dropdown — isinya tidak terekspos di DOM homepage) / "Customers" (→ /customer-stories) / "Enterprise" / "Pricing" (→ /pricing).
  - Menurut research live: "Products / Solutions / Pricing / Why Ledgerly House" — konflik dicatat di section 12.
- Kanan: "Log in", pill hitam "Sign up".
- Tombol "Contact sales" — ada di halaman (posisi persisnya tidak tercatat — jangan dikarang).
- Tidak ada: ikon pencarian, keranjang, pengalih bahasa, hamburger (tidak tercatat).

### 7.3 Hero (homepage)
- Headline display serif, verbatim: "Bringing technology to life" — satu-satunya headline serif di antara situs SaaS di set ini.
- Body/nav sans-serif melawan headline serif tersebut.
- Carousel suara: LIMA orb gradien iridescent sebaris — orb tengah TERBESAR dengan tombol play, orb samping memudar — dengan kontrol "Previous" / "Next".
- Kategori suara (verbatim): "Characters" / "Narration" / "Conversational" / "Social Media" / "Advertisement".
- Tab pill tersegmentasi (verbatim): "LedgerCreative" / "LedgerAgents" / "LedgerAPI".
- Sub-tab (verbatim): "AI Voice Generator" / "Text to Speech" / "Music" / "Speech to Text" / "Voice Cloning" / "Dubbing".
- Tombol lain di hero: TIDAK tercatat — jangan ditambah.

### 7.4 "Trusted by" (homepage)
- Label: "Trusted by" (verbatim, seperti tercatat).
- Logo, berurutan (verbatim): Northwire, Castlewood, Kepler Net, Stripeline, Telvo, Ciscorp, Epicforge, Voltaic, Revo, Metaline, Zoomly, Rampart, Ibex Systems, Telekon, Klarvo, Harbor Legal, Salesloft One, Adelio.
- Bentuk tampilan logo (marquee vs grid statis) tidak tercatat — jangan dikarang.

### 7.5 Section platform LedgerCreative (homepage)
- Section platform dengan screenshot antarmuka aplikasi.
- Judul section, teks isi, dan isi screenshot TIDAK tercatat verbatim — JANGAN dikarang. Lihat section 12.

### 7.6 Section platform LedgerAgents (homepage)
- Section platform dengan screenshot antarmuka aplikasi.
- Judul section, teks isi, dan isi screenshot TIDAK tercatat verbatim — JANGAN dikarang. Lihat section 12.

### 7.7 Demo text-to-speech interaktif (homepage)
- Demo text-to-speech interaktif dalam halaman.
- Textbox yang bisa diedit, prefilled dengan cerita Eldoria (isi cerita TIDAK tercatat verbatim — JANGAN dikarang; lihat section 12).
- Pemilih bahasa dan pemilih suara.
- Tombol "Play".
- Sampel audio TIDAK bisa direplikasi — pakai penanda dan catat sebagai perbedaan di laporan verifikasi.

### 7.8 Banner Black Friday (homepage)
- Teks verbatim: "Up to 55% off annual plans" + tombol/tautan "Claim now" dengan tile cover produk.
- SNAPSHOT 22 Nov 2026 — catat tanggal snapshot.

### 7.9 Section LedgerAPI (homepage)
- Section dengan snippet kode dan tombol "Copy".
- Kartu model (verbatim): "Ledger Flash 75ms", "Multilingual", "v4".
- Isi snippet kode TIDAK tercatat verbatim — JANGAN dikarang. Lihat section 12.

### 7.10 Case study bertab (homepage)
- Case study bertab (tabbed case studies).
- Judul, isi, dan nama case study TIDAK tercatat — JANGAN dikarang. Lihat section 12.

### 7.11 Timeline Research (homepage)
- Timeline Research sebagai strip tab riwayat horizontal.
- Rentang (verbatim): "Aug 2023"–"Sep 2026".
- Item terpilih: "Ledger v4" (selected).
- Item-item lain di strip TIDAK tercatat satu per satu — JANGAN dikarang. Lihat section 12.

### 7.12 "Safety is built in" (homepage)
- Judul verbatim: "Safety is built in".
- Tiga item (verbatim): "Moderation" / "Accountability" / "Provenance".
- Teks isi tiap item TIDAK tercatat — JANGAN dikarang. Lihat section 12.

### 7.13 Artikel update terbaru (homepage)
- Artikel update terbaru, bertanggal Nov 2026.
- Judul dan isi artikel TIDAK tercatat — JANGAN dikarang. Lihat section 12.

### 7.14 Footer besar (semua halaman)
- Judul/footer besar, verbatim: "AI Communication Platform".
- Tautan/CTA (verbatim): "Talk to sales" / "Create an AI agent".
- Kolom tautan besar (nama-nama tercatat di section 2: produk, Resources, Company).
- "Cookie Settings" (verbatim).
- Baris copyright, alamat, dan tautan sosial TIDAK tercatat — JANGAN dikarang. Lihat section 12.

### 7.15 Halaman Pricing — kartu paket (https://ledgerlyhouse.example)
- Heading verbatim: "Black Friday Sale: Save up to 55%".
- Toggle tersegmentasi (verbatim): "LedgerCreative" / "LedgerAgents" / "LedgerAPI".
- Dropdown (verbatim): "Monthly billing".
- Kartu paket (verbatim, semua harga adalah SNAPSHOT 22 Nov 2026):
  - "Free" — "$0/mo" — "10k credits"
  - "Starter" — "$1 first month" lalu "$6/mo" — "30k"
  - "Creator" — ditandai "Popular" — "$11 first month" lalu "$22/mo" — "121k"
  - "Pro" — "$99/mo" — "600k"
  - "Scale" — "$299/mo" — "1.8M" — "3 seats"
  - "Business" — "$990/mo" — "6M" — "10 seats"
  - "Enterprise" — "custom"
- CATATAN RENDER: di frame capture, kartu Creator tampil pucat/low-contrast.
- Fitur tiap paket (daftar fitur per kartu) TIDAK tercatat — JANGAN dikarang. Lihat section 12.

### 7.16 Halaman Pricing — Compare plans, kalkulator, Startup Grants, FAQ
- Tabel "Compare plans" dengan tab per produk (isi baris tabel TIDAK tercatat — JANGAN dikarang).
- Kalkulator biaya (detail TIDAK tercatat — JANGAN dikarang).
- "Startup Grants" — "12 months free" — "33M characters" (verbatim, yang tercatat).
- FAQ accordion (pertanyaan dan jawaban TIDAK tercatat — JANGAN dikarang).

## 8. KOMPONEN & INTERAKSI
- Carousel suara hero: carousel yang diklik — lima orb sebaris, orb tengah terbesar dengan tombol play, orb samping memudar, kontrol "Previous" / "Next". Kategori suara dan tab tersegmentasi (LedgerCreative / LedgerAgents / LedgerAPI) + sub-tab (AI Voice Generator / Text to Speech / Music / Speech to Text / Voice Cloning / Dubbing) — model interaksi antar tab dan sub-tab yang persis (apakah sub-tab berubah per tab utama) TIDAK tercatat — jangan dikarang.
- Demo text-to-speech: textbox yang bisa diedit + pemilih bahasa + pemilih suara + tombol "Play" — sampel audio tidak bisa direplikasi.
- LedgerAPI: snippet kode dengan tombol "Copy".
- Case study: bertab (tabbed).
- Timeline Research: strip tab riwayat horizontal — tab yang diklik (bukan scroll-pinned; tidak ada indikasi scroll-pinned), item "Ledger v4" terpilih.
- FAQ Pricing: accordion.
- Toggle Pricing: tersegmentasi (LedgerCreative / LedgerAgents / LedgerAPI) + dropdown "Monthly billing".
- Header: pill mengambang sticky dengan border.
- Promo bar: statis di atas header (perilaku saat scroll tidak tercatat).
- State komponen: empty/no-data, loading, error, hover — TIDAK tercatat; jangan dikarang. Active/selected state: tab "Ledger v4" terpilih di timeline; paket "Creator" ditandai "Popular"; kartu Creator tampil pucat/low-contrast di frame capture.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 4 gerakan. Belum teramati: 16 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tanpa preloader; hero termuat sekaligus | load | Tidak ada preloader yang teramati; hero (headline serif "Bringing technology to life", bar tab LedgerCreative / LedgerAgents / LedgerAPI, carousel orb gradien) termuat sekaligus; 7 gambar masih pending di capture pertama dan semuanya ter-decode ~8 detik kemudian | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 17, 23 Nov 2026) |
| 2 | Carousel suara — "Next voice" | klik | Klik "Next voice" memutar carousel satu langkah — Conversational pindah ke tengah, Narration ke kiri | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 17, 23 Nov 2026) |
| 3 | Carousel suara — auto-advance | auto | Carousel TIDAK auto-advance di sesi ini — Narration tetap di tengah selama ~8 detik; sampling piksel 0,18% / 0,00% / 0,00% per interval 2,5 detik (0,18% pertama cocok dengan gambar selesai dimuat) | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Orb gradien — denyut / rotasi | auto | Orb TIDAK terlihat berdenyut atau berputar di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Fade-in / parallax saat scroll | scroll | Section tiba sudah terbentuk penuh ("Trusted by leading developers and enterprises", "Two platforms built on the same research foundation", "Create, edit, and localize in one AI platform", case-study, Black Friday, timeline Ledger v4 Event 12 terpilih); tidak ada fade-in atau parallax yang teramati | tidak tercatat | TIDAK terverifikasi di observasi |
| 6 | Sub-tab "Music" | klik | Klik sub-tab "Music" memilihnya; panelnya menampilkan textbox prompt ("A rich orchestral track, deeply cinematic...") dan track "Epic Symphony 0:50" dengan tombol Play (tidak diklik, tidak ada audio yang dimulai); panel besar di atas tab tampak kosong di capture tepat setelah klik itu | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 17, 23 Nov 2026) |
| 7 | Tombol mengambang "Voice chat" | scroll | Tombol "Voice chat" muncul di kanan bawah setelah scroll; tidak diklik, perilakunya saat diklik tidak teramati | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 17, 23 Nov 2026) |
| 8 | Hover tab case-study "Clay" | hover | Hover tab "Clay" TIDAK menghasilkan perubahan terlihat di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi |
| 9 | Scramble / glitch teks saat load | load | Tidak ada animasi scramble/glitch yang teramati saat load di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi |
| 10 | Play sampel suara (orb / carousel) | klik | Tombol Play tidak diklik di sesi ini (tidak ada audio yang dimulai); beberapa tombol Play carousel (Nassim, Christopher, Hope) ditampilkan disabled | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah tombol Play memutar sampel audio, dan mengapa tombol Play Nassim/Christopher/Hope disabled |
| 11 | Tab tersegmentasi hero (LedgerCreative / LedgerAgents / LedgerAPI) | klik | Klik tab utama tidak dites di sesi ini; model interaksi persis antar tab utama dan sub-tab tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah klik tab utama mengganti konten hero dan sub-tab |
| 12 | Demo text-to-speech interaktif | klik | Demo tidak dites di sesi ini (textbox prefilled cerita Eldoria, pemilih bahasa/suara, tombol Play) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku textbox, pemilih, dan tombol Play demo TTS |
| 13 | Tab case study (klik ganti konten) | klik | Klik tab case study (Voltaic / Clay / Duolingo) tidak dites di sesi ini; hanya hover "Clay" yang dites (lihat #8) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah klik tab mengganti konten case study |
| 14 | Timeline Research | klik | Klik tab riwayat tidak dites di sesi ini; hanya state teramati — "Ledger v4" / Event 12 terpilih | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah klik tab timeline mengganti tampilan |
| 15 | Toggle Pricing tersegmentasi + dropdown Monthly billing | klik | Tidak dites di sesi ini (observasi hanya homepage) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku toggle dan dropdown di halaman Pricing |
| 16 | FAQ accordion (Pricing) | klik | Tidak dites di sesi ini (observasi hanya homepage) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku buka/tutup FAQ |
| 17 | Tombol Copy snippet kode LedgerAPI | klik | Tidak dites di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah tombol Copy menyalin snippet kode |
| 18 | Logo "Trusted by" | auto | Grid logo "Trusted by leading developers and enterprises" tiba sudah terbentuk penuh; bentuk tampilan (marquee vs grid statis) tidak terisolasi di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah baris logo bergerak (marquee) atau statis |
| 19 | Perilaku bar promo saat scroll | scroll | Perilaku bar promo ("Get your first month for only $1") saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah bar promo tetap terlihat atau hilang saat scroll |
| 20 | Header pill mengambang sticky | scroll | Header pill mengambang dengan border; perilaku saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku header saat scroll |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang tercatat: navigasi antar-halaman (header → Pricing / Customers / Blog; footer → produk / Resources / Company); Log in / Sign up → aplikasi di balik login (TIDAK dibangun).
- Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (research + Fase 0, Environment 2). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat di situs ini.
- Tidak ada form kontak/newsletter yang tercatat di homepage.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat sebagai elemen tampil (footer hanya menyebut "Cookie Settings" sebagai tautan).
- Tidak ada keranjang, checkout, atau harga beli satuan (harga adalah paket langganan).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada peta, 3D, atau video hero yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Aplikasi di balik Log in / Sign up TIDAK dibangun — bukan bagian replika ini.

## 12. YANG BELUM PASTI
- KONFLIK MENU HEADER: research live menyebut "Products / Solutions / Pricing / Why Ledgerly House"; Fase 0 (DOM) menyebut "Products, Solutions, Resources, Customers, Enterprise, Pricing". Build mengikuti Fase 0 (URL terverifikasi); konflik dicatat di laporan verifikasi.
- Isi cerita Eldoria di textbox demo text-to-speech — TIDAK tercatat verbatim; replika memakai penanda, bukan teks karangan.
- Judul dan teks isi section LedgerCreative dan LedgerAgents — TIDAK tercatat verbatim; replika hanya memakai nama section + pengganti screenshot antarmuka aplikasi.
- Isi snippet kode LedgerAPI — TIDAK tercatat verbatim; replika memakai snippet penanda generik yang ditandai sebagai pengganti.
- Judul/isi case study bertab — TIDAK tercatat.
- Item-item strip timeline Research selain rentang "Aug 2023"–"Sep 2026" dan "Ledger v4" terpilih — TIDAK tercatat satu per satu.
- Teks isi "Safety is built in" (Moderation / Accountability / Provenance) — TIDAK tercatat.
- Judul/isi artikel update terbaru (Nov 2026) — TIDAK tercatat.
- Isi halaman Customers (/customer-stories) dan Blog (/blog) section demi section — TIDAK tercatat; replika membangun kedua halaman itu hanya dengan header + footer + penanda bahwa isinya tidak tercatat, bukan dengan isi karangan.
- Daftar fitur tiap paket harga, isi baris tabel Compare plans, detail kalkulator biaya, dan isi FAQ accordion — TIDAK tercatat.
- Bentuk tampilan logo "Trusted by" (marquee vs grid statis) — TIDAK tercatat.
- Posisi persis tombol "Contact sales" — TIDAK tercatat.
- Baris copyright, alamat, tautan sosial footer — TIDAK tercatat.
- Perilaku bar promo saat scroll; model interaksi persis antara tab utama dan sub-tab hero — TIDAK tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Foto/screenshot berhak cipta (screenshot antarmuka aplikasi LedgerCreative/LedgerAgents, tile cover produk Black Friday, gambar artikel): tidak bisa disalin mentah — replika memakai pengganti paling mirip (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Sampel audio (carousel suara, demo text-to-speech): tidak bisa direplikasi — replika memakai tombol play sebagai penanda tanpa audio, dicatat sebagai perbedaan.
- Harga dan promo adalah SNAPSHOT 22 Nov 2026 ("Get your first month for only $1", "Black Friday Sale: Save up to 55%", harga paket) — bukan harga live.
- OBSERVASI 23 Nov (inspeksi animasi Fase 2 batch 17): carousel suara TIDAK auto-advance dan orb TIDAK berdenyut/berputar di sesi ini; tidak ada fade-in/parallax saat scroll; hover tab case-study "Clay" tanpa perubahan terlihat; panel besar di atas tab tampak kosong tepat setelah klik sub-tab "Music"; beberapa tombol Play carousel (Nassim, Christopher, Hope) ditampilkan disabled. Semua ini hanya yang teramati di sesi itu, bukan klaim ketiadaan — perlu observasi ulang.
