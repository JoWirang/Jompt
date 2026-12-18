# SPESIFIKASI REPLIKA — Strata Treasury
# URL: https://stratatreasury.example
# JENIS SITUS: Company profile / landing page (multi-page, fintech Pay by Bank B2B)
# Tanggal observasi: 22 Nov 2026 — research Pagefolio 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB (desktop)
# Catatan: hex yang dipublikasikan Pagefolio di bawah ini adalah VERBATIM dari halaman
# detail Pagefolio (bukan perkiraan). Hex lain yang tidak dipublikasikan Pagefolio
# adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/pagefolio-research-2026-11-22.md (bagian "## 1. Strata Treasury" +
# "AT-A-GLANCE" baris 1) dan pagefolio-fase-0-batch1-2026-11-22.md (bagian "## 01. Strata Treasury").
# HANYA dari kedua sumber itu — tidak ada fakta dari sumber lain.

---

## 1. IDENTITAS
- Nama situs: Strata Treasury
- URL: https://stratatreasury.example
- JENIS SITUS: Company profile / landing page (fintech Pay by Bank / Open Banking, B2B).
- Pagefolio: Landing, verified Nov 20, 14 sections, 9 headlines, styles Big Footer /
  Pastel Colors, industries Finance & Tech, Sans Serif, Siteflow.
- Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Nav atas (dropdown): Products, Industries, Company, Resources, Help; toggle
  Business/Personal; "Contact sales".
- Grup footer (nama grup + isi, sesuai yang tampil di homepage; path persis hanya
  yang ditandai "terverifikasi" yang dicek dari elemen tautan):
  - Products — Payment (terverifikasi /products/payment), Payout, Deposit,
    Data Services, Recurring Payments, Strata Treasury Azura
  - Industries — Travel (terverifikasi /verticals/travel), E-Commerce,
    Subscription Services, Public Sector, Utilities, Financial Services, Gaming
  - Company — About Strata Treasury (terverifikasi /what-is-strata), Careers, Partner Hub,
    Sustainability, Press, Security & Compliance, Investor Relations,
    Feedback and Complaints
  - Resources — Articles, News & More (terverifikasi /blog)
  - Help — Merchant Portal, Branding Guidelines, Dev Docs, Status,
    Checkout Guidelines
  - Legal — Legal Hub
  - Personal — Consumer Homepage, Help Center, Trace a Payment
- Halaman utama untuk ditiru dulu (Fase 0): homepage + Payment + Travel + Articles.
- Di balik login: Strata Treasury Merchant Portal (login-gated). Dev Docs dan Status adalah
  situs eksternal.
- Sifat konten: sebagian besar konten marketing STATIS; feed blog/berita dan counter
  animasi (93 $bn, 275m transactions) adalah bagian dinamisnya.
- Video hero "We are Strata Treasury" dengan play/pause/captions (pemutar video native,
  bukan Vidtube). Animasi vector-loop di kartu produk.
- Multi-bahasa via pemilih bendera UK di header. Tanpa toggle gelap/terang; tema terang.

## 3. PALET WARNA
- Palet yang DIPUBLIKASIKAN Pagefolio (verbatim dari halaman detail Pagefolio,
  BUKAN perkiraan): #18191A, #767677, #525252, #313134, #2A374B, #3A5269,
  #9CC0DA, #6AA2D3, #81A8C9, #0D1726.
- Tampilan live (deskripsi visual dari research; hex di bawah ini PERKIRAAN VISUAL):
  latar putih; headline hitam tebal; aksen mint pucat / hijau-abu pucat dan biru
  muda; kartu gelap (hitam/biru gelap pekat, perkiraan ~#0D1726 dari palet
  Pagefolio); tombol pill hitam; toggle Business/Personal berupa pill hijau pucat.
- Section stats: latar hitam dengan peta dunia bertitik (dotted world map).
- Section fitur: hijau pucat dengan kartu abu frosted di atas foto.
- CTA akhir: latar gelap.
- Footer: sangat besar (big footer).

## 4. TIPOGRAFI
- Sans Serif (klasifikasi Pagefolio: Sans Serif). Tidak ada nama font yang
  dipublikasikan — jangan karang nama font; pakai sans-serif tebal yang mirip.
- Headline: hitam, tebal (bold), tracking rapat (tight tracking).
- Hero dan heading section: animasi split huruf — heading terurai huruf demi huruf
  saat tampil (lihat §8).
- Radius sudut: membulat — hero memakai collage dengan sudut membulat (rounded-corner),
  tombol berbentuk pill, kartu membulat. Bukan sudut tajam 0.
- Bayangan: kartu frosted abu di section fitur (efek frosted/gelas).

## 5. LAYOUT UMUM
- Latar putih, container dengan margin sisi; hero berupa collage tile dengan
  sudut membulat.
- Header: sticky, putih, satu baris.
- Footer: sangat besar, banyak kolom.
- Jarak antar-section: section-section terpisah jelas (hero → statement → marquee
  logo → How it works → stats → fitur → carousel industri → carousel case study →
  accordion keamanan → artikel → CTA → footer).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (sticky) — logo, nav dropdown, toggle Business/Personal, "Contact sales",
   tombol "Get started", pemilih bahasa bendera UK
2. Hero — "Smarter Payments with Strata Treasury" + collage video/foto + kartu gelap +
   tombol play (video "We are Strata Treasury")
3. Statement besar — "We are the Pay by Bank leader…" (scroll-linked colour reveal)
4. Logo marquee merchant (30 item di halaman)
5. "How it works" — selector 4 langkah + mockup layar ponsel
6. Stats — horizontal-scroll, latar peta dunia bertitik hitam, angka count-up
7. Features — section hijau pucat, kartu abu frosted di atas foto
8. Carousel solusi industri — 7 slide, tombol Previous/Next, counter "1/7"
9. Carousel case study
10. Security accordion — Data protection expanded; Compliance, Incident management,
    Testing collapsed
11. Tiga kartu artikel terbaru
12. CTA gelap — "Raise conversion today…"
13. Footer besar — kolom Products, Industries, Company, Resources, Help, Legal,
    Personal; ikon sosial; "© 2026 Strata Treasury Group AB"
Halaman Payment (/products/payment): halaman produk — isi detailnya TIDAK terekam
verbatim dalam observasi ini (lihat §12).
Halaman Travel (/verticals/travel): halaman vertikal industri — isi detailnya TIDAK
terekam verbatim dalam observasi ini (lihat §12).
Halaman Articles (/blog): daftar artikel — isi detailnya TIDAK terekam verbatim
dalam observasi ini (lihat §12).
Halaman di balik login (TIDAK dibangun): Strata Treasury Merchant Portal.

## 7. PER SECTION
### 7.1 Header (sticky, putih, satu baris)
- Logo: "Strata Treasury" (teks/logo di kiri). Bentuk logo persisnya tidak dideskripsikan
  dalam catatan — lihat §12.
- Menu, berurutan: "Products" / "Industries" / "Company" / "Resources" / "Help".
  Masing-masing berupa dropdown (isi dropdown tidak terekam — lihat §12).
- Toggle tersegmentasi: "Business" / "Personal" — pill hijau pucat. State aktif
  (Business atau Personal) saat observasi tidak terekam — lihat §12.
- Tautan: "Contact sales".
- Tombol CTA: pill hitam "Get started".
- Pemilih bahasa: bendera UK di header.
- Tidak ada: kolom pencarian, ikon keranjang, ikon akun (tidak tercatat).

### 7.2 Hero
- Headline (verbatim): "Smarter Payments with Strata Treasury"
- Visual: collage sudut membulat (rounded-corner) dari tile video/foto — tangan
  memegang laptop, skyline kota — plus kartu gelap dan tombol play.
- Kartu gelap (teks verbatim):
  - "Across 33 markets"
  - "We serve over 9,000 merchants"
  - "Join leading companies…" — teks ini terpotong di catatan observasi (tanda "…"
    adalah pemotongan catatan, bukan kata di situs); kelanjutan kalimatnya tidak
    terekam — lihat §12.
- Video: "We are Strata Treasury" — pemutar video native (bukan Vidtube) dengan kontrol
  play/pause/captions.
- Tombol: tombol play video; tombol "Get started" ada di header (lihat §7.1).
- Animasi: hero dan heading section terurai huruf demi huruf (split-letter reveal).

### 7.3 Statement besar
- Teks (verbatim, terpotong di catatan — tanda "…" adalah pemotongan catatan):
  "We are the Pay by Bank leader…"
- Perilaku: statement berubah warna kata demi kata dari hitam ke abu saat scroll
  (scroll-linked text-colour reveal).
- Kelanjutan kalimat setelah "leader" tidak terekam — lihat §12.

### 7.4 Logo marquee merchant
- Marquee logo merchant: 30 item di halaman.
- Nama merchant tidak terekam satu pun; gambar logo masih loading (blank) di frame
  yang ditangkap saat observasi — lihat §12.

### 7.5 "How it works"
- Judul (verbatim): "How it works"
- Selector interaktif 4 langkah (verbatim, berurutan):
  1. "Select your bank"
  2. "Authorise"
  3. "Confirm"
  4. "Done"
- Cara kerja: selector menukar mockup layar ponsel (phone-screen mockups) per langkah.
- Isi teks/penjelasan tiap langkah dan isi mockup ponsel tidak terekam — lihat §12.

### 7.6 Stats (horizontal-scroll, latar hitam, peta dunia bertitik)
- Latar: hitam dengan peta dunia bertitik (dotted world map).
- Angka count-up (animasi menghitung naik saat tampil). Angka yang terekam:
  - "93 $bn" dan "275m transactions" — counter animasi; NILAI INI ADALAH SNAPSHOT
    22 Nov 2026, bukan live.
- Statistik yang tercantum (format persis seperti di catatan):
  - annual payments in $ billions
  - 1-in-4 online consumers in Europe
  - 90M consumers
  - +45% purchase frequency
  - 2× average order value
  - +14 pts conversion
- CATATAN: hubungan antara counter "93 $bn" dan statistik "annual payments in
  $ billions" tidak dijelaskan di catatan — kemungkinan keduanya merujuk angka
  yang sama, tapi itu TIDAK terverifikasi; jangan digabung atau disamakan — lihat §12.
- Label persis tiap angka di samping nilainya (mis. label untuk "90M consumers"
  selain angkanya) tidak terekam lengkap — lihat §12.

### 7.7 Features (section hijau pucat)
- Latar hijau pucat; kartu abu frosted di atas foto.
- Judul section, isi kartu, dan foto di bawah kartu tidak terekam — lihat §12.
- Animasi vector-loop ada di kartu produk (Fase 0) — detail tiap animasi tidak terekam.

### 7.8 Carousel solusi industri
- Carousel 7 slide, tombol Previous/Next, counter "1/7".
- Judul/isi tiap slide tidak terekam satu per satu — lihat §12.
- CATATAN: footer mencantumkan 7 nama industri (Travel, E-Commerce, Subscription
  Services, Public Sector, Utilities, Financial Services, Gaming) — jumlahnya sama
  dengan 7 slide, tetapi catatan TIDAK menyatakan bahwa slide carousel adalah
  ketujuh industri itu. Pemetaan ini BELUM TERVERIFIKASI; replika memakai ketujuh
  nama industri footer sebagai label slide sebagai pendekatan terdekat, dan
  mencatatnya sebagai perbedaan (lihat laporan verifikasi).

### 7.9 Carousel case study
- Ada carousel case study (disebut di research). Judul, isi, dan jumlah slide
  tidak terekam — lihat §12.

### 7.10 Security accordion
- Item accordion (verbatim, berurutan):
  - "Data protection" — EXPANDED (terbuka)
  - "Compliance" — collapsed (tertutup)
  - "Incident management" — collapsed (tertutup)
  - "Testing" — collapsed (tertutup)
- Isi teks di dalam tiap item accordion tidak terekam — lihat §12.
- Judul section di atas accordion tidak terekam — lihat §12.

### 7.11 Tiga kartu artikel terbaru
- Tiga kartu artikel terbaru. Judul, tanggal, gambar, dan ringkasan tiap artikel
  tidak terekam — lihat §12.

### 7.12 CTA gelap
- Latar gelap. Teks (verbatim, terpotong di catatan — tanda "…" adalah pemotongan
  catatan): "Raise conversion today…"
- Tombol di CTA ini tidak terekam — lihat §12.

### 7.13 Footer (sangat besar)
- Kolom (verbatim, sesuai §2): Products, Industries, Company, Resources, Help,
  Legal, Personal — dengan isi tautan seperti tercantum di §2.
- Ikon sosial: ada (platform dan tautannya tidak terekam — lihat §12).
- Baris copyright (verbatim): "© 2026 Strata Treasury Group AB"
- Teks lain di footer (tagline, alamat, dsb.) tidak terekam — lihat §12.

### 7.14 Halaman Payment (/products/payment)
- Halaman produk Payment. Isi detail (judul, teks, section) TIDAK terekam verbatim
  dalam observasi ini — lihat §12. Replika membangun halaman ini hanya dengan
  header/footer yang sama + judul halaman "Payment" + penanda bahwa isinya belum
  terekam.

### 7.15 Halaman Travel (/verticals/travel)
- Halaman vertikal Travel. Isi detail TIDAK terekam verbatim — lihat §12. Replika
  membangun halaman ini hanya dengan header/footer yang sama + judul "Travel" +
  penanda bahwa isinya belum terekam.

### 7.16 Halaman Articles (/blog)
- Halaman daftar artikel (Articles, News & More). Isi detail TIDAK terekam verbatim
  — lihat §12. Replika membangun halaman ini hanya dengan header/footer yang sama +
  judul "Articles" + penanda bahwa isinya belum terekam.

## 8. KOMPONEN & INTERAKSI
- Hero + heading section: split-letter reveal — heading terurai huruf demi huruf
  saat tampil.
- Statement "We are the Pay by Bank leader…": scroll-linked text-colour reveal —
  warna berubah kata demi kata dari hitam ke abu saat scroll.
- "How it works": selector interaktif — klik langkah menukar mockup layar ponsel.
- Stats: count-up — angka menghitung naik saat tampil (93 $bn, 275m transactions;
  snapshot 22 Nov 2026).
- Carousel industri: Previous/Next + counter "1/7" (7 slide).
- Carousel case study: carousel (detail kontrol tidak terekam).
- Security accordion: klik membuka/menutup item; "Data protection" terbuka saat
  halaman dimuat, tiga lainnya tertutup.
- Video hero "We are Strata Treasury": pemutar native dengan play/pause/captions.
- Animasi vector-loop di kartu produk.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 15 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Split-letter reveal hero dan heading section | load | Heading terurai huruf demi huruf saat tampil, berakhir pada teks yang bisa dibaca; live 23 Nov teks hero statis saat rest 5 detik (reveal sudah selesai sebelum rest, tidak tertangkap) | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Scroll-linked text-colour reveal statement | scroll | Warna teks "We are the Pay by Bank leader…" berubah kata demi kata dari hitam ke abu saat scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Count-up stats | scroll | Angka menghitung naik saat masuk tampilan; live 23 Nov panel "$39b" / "13k+" muncul dengan count-up (nilai live berbeda dari snapshot 22 Nov "93 $bn" / "275m transactions") | tidak tercatat | Terverifikasi (sumber: riset + Fase 0 + live 23 Nov) |
| 4 | Logo marquee merchant | auto | Logo merchant berjalan berulang (marquee); live 23 Nov di bawah "Trusted by the world's most ambitious companies": Farewise, ZARVO, Wisp, Stayhub, Coinlane | tidak tercatat | Terverifikasi (sumber: riset + live 23 Nov) |
| 5 | Selector "How it works" | klik | Klik langkah menukar mockup layar ponsel (Select your bank / Authorise / Confirm / Done); live 23 Nov langkah "2. A custom-made checkout flow" mengganti panel detail seketika | tidak tercatat | Terverifikasi (sumber: riset + live 23 Nov) |
| 6 | Carousel solusi industri | klik | Tombol Previous/Next mengganti slide, counter "1/7" (7 slide); judul/isi tiap slide tidak terekam | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Carousel case study | klik | Carousel bergeser horizontal antar case study ("Travel", "E-Commerce", "Financial services"); live 23 Nov "Next slide" menggeser satu kartu (Travel geser kiri, E-Commerce masuk) | tidak tercatat | Terverifikasi (sumber: riset + live 23 Nov) |
| 8 | Security accordion | klik | Klik membuka/menutup item; "Data protection" terbuka saat halaman dimuat, tiga lainnya tertutup; live 23 Nov "Compliance" mengembang seketika menampilkan paragrafnya | tidak tercatat | Terverifikasi (sumber: riset + live 23 Nov) |
| 9 | Video hero "We are Strata Treasury" | auto/klik | Pemutar video native dengan play/pause/captions; live 23 Nov timecode maju (0:03, seek 2.87 → 0:08, seek 7.85) tetapi frame hitam di setiap screenshot — video efektif hitam di browser ini | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov) |
| 10 | Animasi vector-loop kartu produk | load | Animasi vector-loop di kartu produk; detail tiap animasi tidak terekam | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 11 | Toggle Business/Personal | klik | Pill tersegmentasi berpindah Business ↔ Personal; state aktif saat observasi tidak terekam | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 12 | Pemilih bahasa bendera UK | klik | Mengganti bahasa situs (multi-bahasa); tidak teramati ulang live 23 Nov | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 13 | Hover tombol "Get started" | hover | Tidak ada perubahan terlihat saat hover (live 23 Nov) | tidak tercatat | Terverifikasi (sumber: live 23 Nov) |
| 14 | Hover kartu produk "Payment" | hover | Tidak ada perubahan terlihat saat hover (live 23 Nov) | tidak tercatat | Terverifikasi (sumber: live 23 Nov) |
| 15 | Mega-menu "Products" | klik | Klik "Products" membuat latar halaman blur (overlay mega-menu) tetapi tidak ada konten panel menu yang terlihat di tampilan | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov) |
| 16 | Fade/slide-in section saat scroll | scroll | Section fade/slide-in saat masuk tampilan (live 23 Nov) | tidak tercatat | Terverifikasi (sumber: live 23 Nov) |
| 17 | Load tanpa preloader | load | Tidak ada preloader terlihat; hero "Smarter Payments." / "Every payment, smarter." langsung bisa dipakai, dengan banner cookie ("Reject all") kiri bawah (live 23 Nov) | tidak tercatat | Terverifikasi (sumber: live 23 Nov) |
| 18 | Footer / newsletter | scroll/klik | Footer dan newsletter tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: footer dan newsletter |
| 19 | Alur "Book a demo" | klik | Alur "Book a demo" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: alur "Book a demo" |
| 20 | Menu mobile | klik | Menu mobile tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: menu mobile |
| 21 | State loading/empty/error dan hover komponen lain | load/hover | State kosong, loading, dan error serta hover tombol/kartu/tautan lain tidak terekam sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: state loading, kosong, dan error tiap komponen serta hover komponen lain |
| 22 | Timing count-up stats | scroll | Durasi count-up stats tidak tercatat (live 23 Nov: durasi tidak tercatat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi count-up stats "$39b" / "13k+" |

- Logo marquee: marquee (30 item).
- Toggle Business/Personal: tersegmentasi (pill hijau pucat).
- Pemilih bahasa bendera UK: multi-bahasa.
- State komponen: state kosong/loading/error/hover/aktif/nonaktif tidak terekam
  sistematis — lihat §12. Filter/sort/search: tidak tercatat ada. Pagination /
  "load more" / infinite scroll: tidak tercatat ada.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang tercatat: navigasi — klik menu/footer → halaman produk/vertikal/artikel;
  "Get started" / "Contact sales" adalah CTA (tujuan tautannya tidak terekam);
  toggle Business/Personal mengganti tampilan Business vs Personal (detailnya
  tidak terekam).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport tidak dicatat angkanya di sumber). Layout
  tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
- Tidak ada halaman pricing — CTA adalah "Get started" / "Contact sales".
- Tidak ada toggle gelap/terang; tema terang saja.
- Tidak ada form/keranjang/checkout yang tercatat di homepage.
- Tidak ada popup, modal, atau banner cookie yang tercatat selama observasi.
- Tidak ada newsletter signup yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada peta interaktif, audio, atau 3D yang tercatat (video ada: "We are Strata Treasury").

## 12. YANG BELUM PASTI
- Isi dropdown nav (Products, Industries, Company, Resources, Help) — tidak terekam;
  jangan dikarang.
- Bentuk persis logo Strata Treasury; state aktif toggle Business/Personal saat observasi.
- Kelanjutan kalimat kartu gelap hero "Join leading companies…" — terpotong di catatan.
- Kalimat lengkap statement "We are the Pay by Bank leader…" — terpotong di catatan.
- Nama 30 merchant di logo marquee — tidak terekam; gambarnya masih loading (blank)
  di frame observasi.
- Isi penjelasan tiap langkah "How it works" dan isi mockup layar ponsel — tidak terekam.
- Label persis tiap angka stats; hubungan "93 $bn" dengan "annual payments in
  $ billions" — tidak terverifikasi (kemungkinan sama, jangan disamakan).
- Judul dan isi kartu section fitur hijau pucat; foto di bawah kartu frosted.
- Judul/isi tiap slide carousel industri (7 slide) dan carousel case study (jumlah
  slide tidak terekam); pemetaan 7 slide ke 7 nama industri footer BELUM TERVERIFIKASI.
- Isi teks dalam item accordion keamanan; judul section accordion.
- Judul/tanggal/gambar/ringkasan ketiga kartu artikel terbaru.
- Tombol di CTA gelap "Raise conversion today…"; kelanjutan kalimat CTA.
- Platform dan tautan ikon sosial footer; teks footer lain selain kolom dan copyright.
- Isi detail halaman Payment, Travel, dan Articles — tidak terekam verbatim.
- Path persis tautan footer selain yang ditandai "terverifikasi" di §2 — tidak dicek
  satu per satu di Fase 0.
- Layout tablet/mobile — belum terverifikasi.
- State hover/aktif/kosong/loading/error komponen — tidak terekam sistematis.
- Halaman di balik login: Strata Treasury Merchant Portal — isi di dalamnya tidak bisa
  direplikasi; hanya dicatat keberadaannya.
- Konten dinamis: feed blog/berita dan counter animasi (93 $bn, 275m transactions)
  adalah snapshot 22 Nov 2026, bukan live.
- Foto/video berhak cipta (foto hero, skyline, foto section fitur, video
  "We are Strata Treasury", logo merchant): tidak bisa disalin mentah — replika memakai
  pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di
  laporan verifikasi.
- KONFLIK live 23 Nov (batch 25): video hero timecode-nya maju (0:03 → 0:08) tetapi frame-nya hitam di setiap screenshot — video efektif hitam di browser ini; jangan klaim video tidak ada.
- KONFLIK live 23 Nov (batch 25): klik "Products" membuat latar halaman blur (overlay mega-menu) tetapi tidak ada konten panel menu yang terlihat di tampilan.
- Live 23 Nov stats menampilkan "$39b" / "13k+" (count-up saat masuk tampilan), berbeda dari snapshot 22 Nov "93 $bn" / "275m transactions" — nilai stats berubah / berbeda tampilan, jangan disamakan.
- Live 23 Nov langkah yang diklik berlabel "2. A custom-made checkout flow", berbeda dari daftar 4 langkah Fase 0 ("Select your bank" / "Authorise" / "Confirm" / "Done") — perlu verifikasi apakah ini section/langkah yang berbeda atau konten berubah.
