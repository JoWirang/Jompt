# SPESIFIKASI REPLIKA — RelayFlow Prime
# URL: https://relayflowprime.example
# JENIS SITUS: SaaS / landing page (pemeliharaan dokumentasi AI)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Catatan: semua hex — KECUALI 10 hex yang dipublikasikan Pagefolio di bawah —
# adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/pagefolio-research-2026-11-22.md (§8 RelayFlow Prime +
# AT-A-GLANCE baris 8) dan ~/workspace/replika-website/pagefolio-fase-0-batch1-2026-11-22.md
# (§08 RelayFlow Prime). TIDAK ADA sumber lain. Semua yang tidak ada di kedua catatan itu
# dicatat di section 12 (YANG BELUM PASTI) — tidak dikarang.

---

## 1. IDENTITAS
- Nama situs: RelayFlow Prime
- URL: https://relayflowprime.example
- JENIS SITUS: SaaS / landing page — AI yang menjaga dokumentasi produk tetap up to date. Bukan toko, bukan blog, bukan portofolio.
- Pagefolio: Landing, verified Nov 19, 15 sections, 11 headlines, author Fen, styles Animation / 3D / Big Footer / Big Type in Footer, industries AI & Tech, Sans Serif, SaaS/Software.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE, kecil.
- Halaman utama (ditiru dulu): Homepage — https://relayflowprime.example
- Halaman 2: Pricing — https://relayflowprime.example (terverifikasi)
- Halaman 3: Blog — https://relayflowprime.example (terverifikasi /blog, dari footer)
- Halaman Docs: https://relayflowprime.example — subdomain terpisah (terverifikasi dari header)
- Header (terverifikasi): Product (/#product — anchor dalam halaman), Customers, Pricing (/pricing), Docs (https://relayflowprime.example); Log In, Book a Demo.
- Footer: Home, Pricing, Integrations, Customer stories, Blog (terverifikasi /blog), Changelog, Book a demo; Security, FAQs; Legal — Privacy, Terms, Cookie, Trust Center.
- Hierarki: homepage halaman primer; Pricing dan Blog halaman sekunder; Docs di subdomain terpisah. Urutan replikasi: homepage, lalu Pricing, lalu Blog.
- Di balik login: aplikasi (Log In) — TIDAK dibangun; catat sebagai batasan (lihat §12).
- Sifat konten: marketing STATIS; homepage menampilkan screenshot/mockup UI produk dan strip logo pelanggan. Tanpa video/audio/peta/3D. Inggris saja; tema biru gelap (tanpa mode terang atau toggle).

## 3. PALET WARNA
Hex yang dipublikasikan Pagefolio (VERBATIM, bukan perkiraan): #2E58B3, #436ECB, #76A2DE, #678DE5, #8CC1F8, #4E7BB9, #A0C3E6, #89A6C6, #3455C3, #001157 — semuanya biru (royal blue sampai deep navy).
- Latar hero: gradien vertikal biru gelap-ke-terang (gelap di atas, terang di bawah) — memakai ujung-ujung palet di atas (deep navy ~#001157 di atas, biru terang ~#8CC1F8 / #76A2DE di bawah).
- Latar halaman (di bawah hero): tidak tercatat persis di catatan — lihat §12. Di replika dipakai putih/terang untuk section isi, mengikuti kesan terang dari palet biru muda yang dipublikasikan.
- Aksen kuning: pill "NEW", chip panah pada tombol "Book a Demo", blok 3D kecil di atas tiap kartu pricing — warna kuning persisnya TIDAK dipublikasikan Pagefolio; hex kuning di replika adalah PERKIRAAN VISUAL.
- Teks utama: gelap di atas terang / putih di atas gradien biru (perkiraan visual).
- Teks sekunder: biru-abu dari palet yang dipublikasikan (mis. #89A6C6, #4E7BB9 — perkiraan pemakaian).
- Garis hairline vertikal di hero: garis tipis terang di atas gradien biru (perkiraan visual).

## 4. TIPOGRAFI
- Sans Serif (klasifikasi Pagefolio: Sans Serif). Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque/sans sistem yang mirip.
- Headline hero: besar, berat medium-tebal (teramati); tampil dengan spasi kata lebar di capture — itu keadaan TENGAH ANIMASI reveal (lihat §8), BUKAN spasi final. Berat font persis tidak tercatat — lihat §12.
- Tombol berbentuk PILL (membulat penuh): "Book a Demo" putih, "Log In" biru.
- Radius sudut: pill penuh pada tombol; radius kartu tidak tercatat persis — lihat §12.
- Bayangan: tidak tercatat — lihat §12.
- Divider: garis hairline vertikal di hero; garis pemisah antar-section tidak tercatat persis — lihat §12.

## 5. LAYOUT UMUM
- Satu halaman panjang per halaman (homepage, Pricing, Blog), header di atas.
- Hero: gradien vertikal biru penuh lebar (full-bleed) dengan pola grid "+" samar dan garis hairline vertikal.
- Header: satu baris — logo kiri, menu tengah, tombol "Log In" dan "Book a Demo" kanan. Perilaku saat scroll (fixed/menyusut/hilang) TIDAK tercatat — lihat §12.
- Lebar maksimum container, padding sisi, jarak antar-section: TIDAK tercatat — lihat §12.
- Tumpukan isometrik 3D blok biru di bawah hero, dengan label mengambang.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header
2. Hero — pill "NEW", headline, tombol "Book a Demo" + "Log In", tumpukan isometrik 3D blok biru + label mengambang
3. Trusted-by — logo (Atomly, OpsHarbor, Planloft, Changewell)
4. "Your product ships 4x faster / But your docs don't keep up" — empat kartu fitur
5. Case study Aerolane (+900% KB updates, ~70% AI support resolution)
6. Publish dari editor WYSIWYG, MCP, atau Git
7. Integrasi (Chatwave, Tickra, Lineal, Codehub, Helpdeskr, Salesloom, help center)
8. Carousel testimoni — 6 cerita (Previous/Next + arrow keys)
9. "Built around how your team works" — mockup UI produk lengkap (Inbox + tabel tiket)
10. Fitur Git-native, Customize-the-agent, dan MCP
11. Langkah onboarding 01 Migrate / 02 Connect
12. Keamanan (badge SOC 2, GDPR)
13. FAQ accordion (item pertama expanded)
14. CTA
15. Footer — big type + blok "Ask AI about RelayFlow Prime"

Halaman Pricing (atas ke bawah):
1. Header (sama)
2. Hero gradien biru yang sama — "Build docs that everyone trusts"
3. Toggle Monthly/Yearly (Yearly = 2 months free, terpilih)
4. Catatan: "Unlimited team members on every plan. No per-seat pricing." dan "Free for 30 days with every integration. No card to start."
5. Tiga kartu harga: Starter / Pro / Enterprise (tiap kartu diatapi blok 3D kuning kecil; tombol "Book a Demo" kartu Pro di-highlight biru)
6. Tabel Compare lengkap
7. Testimoni (sama seperti homepage)
8. Keamanan (sama seperti homepage)
9. FAQ (sama seperti homepage)
10. Footer (sama)

Halaman Blog: isi TIDAK tercatat — lihat §12. Hanya diketahui URL-nya (/blog) dan tautannya dari footer.

## 7. PER SECTION
### 7.1 Header (semua halaman)
- Kiri: logo RelayFlow Prime. Bentuk logo persis (ikon/gambar) TIDAK tercatat — lihat §12.
- Menu, berurutan: Product (/#product — anchor dalam halaman), Customers, Pricing (/pricing), Docs (https://relayflowprime.example — subdomain terpisah).
- Kanan: tombol "Log In" (biru) dan "Book a Demo".
- Href menu Customers TIDAK terverifikasi satu per satu di Fase 0 — lihat §12.
- Tidak tercatat: dropdown/mega-menu, pencarian, pengalih bahasa, hamburger. Jangan ditambah.

### 7.2 Hero (homepage)
- Latar: gradien vertikal biru gelap-ke-terang dengan pola grid "+" samar dan garis hairline vertikal.
- Pill kuning "NEW" — teks: "RelayFlow Prime wrote its own docs. Read them"
- Headline, verbatim: "Finally, documentation your users can trust."
- Tombol: "Book a Demo" — pill putih dengan chip panah kuning; "Log In" — tombol biru.
- Sub-teks hero TIDAK tercatat — lihat §12.
- Bawah hero: tumpukan isometrik 3D blok biru dengan label mengambang:
  - "Support ticket: Exports over 10k rows fail"
  - "Missing article: Export limits"
  - (Label mengambang lain, bila ada, TIDAK tercatat — lihat §12.)
- TIDAK ADA di hero (menurut catatan): tidak ada form, tidak ada video.

### 7.3 Trusted-by
- Logo pelanggan: Atomly, OpsHarbor, Planloft, Changewell.
- Label/heading section ini TIDAK tercatat — lihat §12. Urutan logo TIDAK tercatat — lihat §12.

### 7.4 "Your product ships 4x faster / But your docs don't keep up"
- Judul, verbatim: "Your product ships 4x faster" / "But your docs don't keep up"
- Empat kartu fitur. Judul dan isi tiap kartu TIDAK tercatat — lihat §12.
- Teks isi lain di section ini TIDAK tercatat — lihat §12.

### 7.5 Case study Aerolane
- Studi kasus pelanggan "Aerolane".
- Angka, verbatim: "+900% KB updates" dan "~70% AI support resolution".
- Judul, teks isi, dan kutipan studi kasus TIDAK tercatat — lihat §12.

### 7.6 Publish dari editor WYSIWYG, MCP, atau Git
- Section tentang cara mempublikasikan: dari editor WYSIWYG, MCP, atau Git.
- Judul section, teks isi, dan urutan/pola tampilannya TIDAK tercatat — lihat §12.

### 7.7 Integrasi
- Integrasi yang tercantum: Chatwave, Tickra, Lineal, Codehub, Helpdeskr, Salesloom, help center.
- Judul section dan teks isi TIDAK tercatat — lihat §12.

### 7.8 Carousel testimoni
- Carousel 6 cerita (testimoni).
- Navigasi: arrow keys (keyboard) dan tombol Previous/Next.
- Isi tiap testimoni (nama, perusahaan, kutipan) TIDAK tercatat — lihat §12.
- Judul section TIDAK tercatat — lihat §12.

### 7.9 "Built around how your team works"
- Judul, verbatim: "Built around how your team works"
- Menampilkan mockup UI produk lengkap:
  - Tab Inbox: Open 12 / Assigned 3 / Resolved 1 / Archived 1
  - Tabel tiket dengan ID PL-963, PL-002, PL-1020 dan prioritas (nilai prioritas tiap tiket TIDAK tercatat — lihat §12).
- Teks isi lain di section ini TIDAK tercatat — lihat §12.

### 7.10 Fitur Git-native, Customize-the-agent, dan MCP
- Tiga fitur: Git-native, Customize-the-agent, MCP.
- Judul section, deskripsi tiap fitur, dan urutan tampilannya TIDAK tercatat — lihat §12.

### 7.11 Langkah onboarding 01 Migrate / 02 Connect
- Langkah bernomor: 01 Migrate / 02 Connect.
- Deskripsi tiap langkah dan apakah ada langkah 03+ TIDAK tercatat — lihat §12.

### 7.12 Keamanan
- Badge keamanan: SOC 2, GDPR.
- Judul section dan teks isi TIDAK tercatat — lihat §12.

### 7.13 FAQ accordion
- Accordion FAQ; item pertama EXPANDED (terbuka), sisanya tertutup.
- Pertanyaan dan jawaban TIDAK tercatat — lihat §12.
- Judul section TIDAK tercatat — lihat §12.

### 7.14 CTA
- Section CTA di atas footer. Teks CTA TIDAK tercatat — lihat §12.

### 7.15 Footer
- Big type, verbatim: "Every release leaves a gap in your docs. RelayFlow Prime fills it."
- Blok tidak biasa: "Ask AI about RelayFlow Prime" — menaut ke Assistant A, Assistant B, Assistant C, Assistant D, dan Assistant E. Href tiap tautan TIDAK terverifikasi — lihat §12.
- Tautan footer: Home, Pricing, Integrations, Customer stories, Blog (/blog), Changelog, Book a demo; Security, FAQs; Legal — Privacy, Terms, Cookie, Trust Center.
- Baris copyright, alamat, email, telepon, dan ikon sosial TIDAK tercatat — lihat §12.

### 7.16 Halaman Pricing — hero
- Hero gradien biru yang sama seperti homepage.
- Headline, verbatim: "Build docs that everyone trusts"
- Sub-teks hero pricing TIDAK tercatat — lihat §12.

### 7.17 Halaman Pricing — toggle + catatan
- Toggle Monthly/Yearly. Yearly = 2 months free, dan Yearly TERPILIH (selected) saat observasi.
- Catatan, verbatim: "Unlimited team members on every plan. No per-seat pricing."
- Catatan, verbatim: "Free for 30 days with every integration. No card to start."
- Harga Monthly saat toggle Monthly dipilih TIDAK tercatat terpisah — lihat §12.

### 7.18 Halaman Pricing — tiga kartu harga
- Starter: $150/mo, ditagih $1,800 yearly. Hingga 100 artikel, 2 sumber.
- Pro: $500/mo, ditagih $6,000 yearly. Artikel dan sumber unlimited, refresh screenshot otomatis dengan anotasi, scheduled publishing, analytics coming soon.
- Enterprise: Custom. SAML SSO dan SCIM, audit log, SLA.
- Tiap kartu diatapi blok 3D kuning kecil.
- Tombol "Book a Demo" kartu Pro di-highlight biru.
- Label tombol kartu Starter dan Enterprise, dan daftar fitur lengkap tiap kartu, TIDAK tercatat — lihat §12.
- HARGA-HARGA INI ADALAH SNAPSHOT 22 NOV 2026 — catat tanggal snapshot.

### 7.19 Halaman Pricing — tabel Compare, testimoni, keamanan, FAQ
- Tabel Compare lengkap ada di halaman. Baris-baris tabel TIDAK tercatat — lihat §12.
- Lalu testimoni, keamanan, dan FAQ yang sama seperti homepage (isi sama-sama tidak tercatat — lihat §7.8, §7.12, §7.13).

### 7.20 Halaman Blog
- URL: https://relayflowprime.example (terverifikasi /blog dari footer).
- Isi halaman TIDAK tercatat sama sekali — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Carousel testimoni: 6 cerita; navigasi dengan arrow keys DAN tombol Previous/Next. BUKAN scroll-pinned, BUKAN auto-play (auto-play tidak tercatat — jangan ditambah).
- FAQ accordion: klik untuk buka/tutup; item pertama EXPANDED saat halaman dimuat.
- Toggle Monthly/Yearly di Pricing: Yearly terpilih saat observasi; Yearly = 2 months free.
- Animasi reveal teks: headline hero tampil dengan spasi kata lebar di capture — itu keadaan TENGAH ANIMASI reveal, BUKAN keadaan akhir. Keadaan akhir teks adalah "Finally, documentation your users can trust." dengan spasi normal. JANGAN membekukan spasi lebar hasil capture tengah animasi sebagai teks final.
- Tumpukan isometrik 3D blok biru di bawah hero (visual 3D, bukan video).
- Mockup UI produk di section "Built around how your team works" — tab Inbox BISA diklik dan memfilter tabel (terverifikasi live batch 14, 23 Nov 2026: klik "Assigned 3" memfilter ke 3 baris PL-921, PL-1020, PL-951); perilaku tab lain (Open 12, Resolved 1, Archived 1) belum dites — lihat §12.
- Animasi scroll-linked lain TIDAK tercatat — lihat §12.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kata berputar di headline hero | kontinu (otomatis) | Kata tengah headline berputar: "your users can trust" berubah menjadi "your users, agents, teams can trust" antar tampilan selisih sekitar satu menit; interval rotasi tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 2 | Hero tampil langsung saat load (tanpa preloader) | load | Tidak ada preloader atau blank state; hero sudah ada di tampilan pertama (gradien biru, pola grid "+" samar, headline, tombol "Book a Demo" dan "Log In") | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 3 | Reveal teks headline hero (spasi kata lebar) | load | Headline tampil dengan spasi kata lebar di capture lama — keadaan TENGAH ANIMASI reveal, bukan keadaan akhir; reveal ini tidak teramati di observasi live batch 14 (hero sudah tampil langsung) | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Fade/slide-in section saat scroll | scroll | Section fade/slide masuk saat memasuki viewport; demo produk "Inbox" dan section fitur ("Git-native, team-friendly", "Customize the agent", "MCP") muncul saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 5 | Timeline rilis scroll-linked ("Your product ships 4x faster than your docs") | scroll | Visual timeline rilis scroll-linked: garis vertikal dengan pill melayang di ketinggian bertahap ("v4.18 Shipped Dark mode", "v4.17 Shipped SSO", "v4.16 Shipped AI Agents", "v4.15 Shipped Workflows"); keterkaitan scroll persisnya tidak diukur | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 6 | Tumpukan isometrik 3D blok biru hero | load | Tumpukan blok 3D di bawah hero dengan label mengambang; gerakan pada tumpukan ini tidak tercatat/diamati di observasi live batch 14 | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Carousel testimoni (6 cerita) | klik | Klik "Next story" menggeser carousel horizontal — kartu pertama (Advaith R, Rocketlane) bergerak ke kiri, kartu kedua (Lauren Ford, "Read Case Study") masuk dari kanan; arrow keys berpindah antar 6 cerita; auto-play tidak teramati di sesi ini | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 8 | Panah "Next story" terisi biru setelah klik | klik | Panah "Next story" tampak terisi biru setelah diklik | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 9 | Tab Inbox "Assigned 3" memfilter tabel | klik | Klik tab "Assigned 3" memilihnya (garis bawah) dan tabel terfilter ke 3 barisnya (PL-921 "Scheduled publishing shipped", PL-1020 "SCIM provisioning shipped", PL-951 "Publishing rules changed in v3.1") | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 10 | FAQ pertama expanded saat load | load | FAQ pertama ("How long does setup take?") sudah terbuka saat halaman dimuat | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 11 | FAQ accordion klik buka/tutup | klik | Klik membuka/menutup tiap item FAQ tidak dites di observasi live batch 14 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap item FAQ dan catat buka/tutup |
| 12 | Toggle Monthly/Yearly (Pricing) | klik | Klik mengganti harga yang ditampilkan; Yearly terpilih saat observasi lama (Yearly = 2 months free); halaman Pricing tidak diobservasi di batch 14 | tidak tercatat | TIDAK terverifikasi di observasi |
| 13 | Gerakan strip logo "Trusted by" | kontinu | Strip logo (Atomly, OpsHarbor, Planloft, Changewell) tidak teramati bergerak di sesi ini — bukan berarti statis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah strip logo bergerak/marquee atau statis |
| 14 | Video / counter di homepage | kontinu | Tidak ada video atau counter yang teramati di homepage di sesi ini — bukan berarti tidak ada | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: video/counter di homepage |
| 15 | Hover state komponen (umum) | hover | Hover tidak teramati di sesi ini, kecuali panah "Next story" (lihat #8); state loading/empty/error/active lain tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen |
| 16 | Perilaku header saat scroll | scroll | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku header saat scroll |

- State komponen: loading/empty/error/hover/active TIDAK tercatat — lihat §12.
- Filter/sort/search/pagination/load more: TIDAK tercatat ada di situs ini — jangan ditambah.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang tercatat: navigasi — klik menu header (Product → anchor /#product dalam halaman; Pricing → /pricing; Docs → https://relayflowprime.example); klik "Book a Demo" (tujuan/halaman demo TIDAK tercatat — lihat §12); klik "Log In" → aplikasi di balik login (TIDAK dibangun).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat (desktop diasumsikan dari research; viewport persis tidak dicatat). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada video, audio, peta, atau embed yang tercatat di situs ini.
- Tidak ada mode gelap/terang atau toggle tema yang tercatat.
- Tidak ada pengalih bahasa yang tercatat.
- Tidak ada form, popup, modal, banner cookie, atau newsletter signup yang tercatat di situs ini.
- Tidak ada harga di homepage (harga hanya di halaman Pricing).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada filter/sort/search yang tercatat.
- Halaman di balik login (aplikasi) TIDAK dibangun — hanya dicatat sebagai batasan.

## 12. YANG BELUM PASTI
- Semua teks yang TIDAK tercatat di section 7 di atas: sub-teks hero (homepage + Pricing), label/heading trusted-by dan urutan logonya, judul+isi keempat kartu fitur (§7.4), judul+isi+ kutipan case study Aerolane (§7.5), judul+isi section publish WYSIWYG/MCP/Git (§7.6), judul+isi section integrasi (§7.7), isi keenam testimoni + judul section (§7.8), teks isi lain §7.9, deskripsi fitur Git-native / Customize-the-agent / MCP (§7.10), deskripsi langkah onboarding dan ada/tidaknya langkah 03+ (§7.11), judul+isi section keamanan (§7.12), pertanyaan+jawaban FAQ + judul section (§7.13), teks CTA (§7.14), baris copyright/alamat/email/telepon/ikon sosial footer (§7.15), label tombol kartu Starter dan Enterprise + daftar fitur lengkap tiap kartu (§7.18), baris-baris tabel Compare (§7.19), SELURUH isi halaman Blog (§7.20).
- Bentuk logo RelayFlow Prime persis (ikon/gambar) — tidak tercatat.
- Href menu Customers — tidak terverifikasi satu per satu di Fase 0.
- Href tautan "Ask AI about RelayFlow Prime" (Assistant A, Assistant B, Assistant C, Assistant D, Assistant E) — tidak terverifikasi.
- Href tautan footer (Home, Pricing, Integrations, Customer stories, Changelog, Book a demo, Security, FAQs, Privacy, Terms, Cookie, Trust Center) — tidak terverifikasi satu per satu di Fase 0, kecuali Blog (/blog).
- Tujuan/halaman "Book a Demo" — tidak tercatat.
- Nilai prioritas tiap tiket (PL-963, PL-002, PL-1020) di mockup Inbox — tidak tercatat.
- Label mengambang lain pada tumpukan 3D hero selain dua yang tercatat — tidak tercatat.
- Harga Monthly saat toggle Monthly dipilih — tidak tercatat terpisah dari harga $150/mo dan $500/mo.
- Berat font headline dan nama font — tidak tercatat; tidak ada nama font yang dipublikasikan.
- Hex kuning aksen — tidak dipublikasikan Pagefolio; perkiraan visual.
- Warna latar section isi, radius kartu, bayangan, garis pemisah antar-section — tidak tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak tercatat.
- Lebar maksimum container, padding sisi, jarak antar-section — tidak tercatat.
- Interaksi tab Inbox — TERKONFIRMASI sebagian di observasi live batch 14 (23 Nov 2026): klik "Assigned 3" memfilter tabel ke 3 baris (PL-921, PL-1020, PL-951); perilaku tab Open 12, Resolved 1, Archived 1 belum dites.
- KONFLIK observasi live batch 14 (23 Nov 2026) vs dokumen lama: (a) §11 lama mencatat "tidak ada banner cookie" — live justru ada kontrol cookie ("Reject All" diklik), jadi banner cookie ADA; (b) reveal headline dengan spasi kata lebar (capture lama) tidak teramati live — gerakan headline yang teramati adalah kata berputar ("users / agents / teams"); (c) interval rotasi kata headline dan keterkaitan scroll persis timeline rilis tidak diukur.
- Animasi scroll-linked lain, state loading/empty/error/hover/active — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Isi di balik login (aplikasi RelayFlow Prime) — tidak bisa direplikasi; hanya tampilan luarnya yang dicatat.
- Harga Pricing adalah snapshot 22 Nov 2026 — bukan harga live.
- Mockup UI produk dan screenshot di homepage adalah gambar produk berhak cipta — replika memakai pengganti (rekonstruksi CSS dari data yang tercatat) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Foto/gambar berhak cipta lain (bila ada) tidak bisa disalin mentah — replika ini untuk belajar.
