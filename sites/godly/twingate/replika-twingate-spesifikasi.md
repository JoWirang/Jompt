# SPESIFIKASI REPLIKA — ClearLedger Craft (clearledgercraft.example)
# URL: https://clearledgercraft.example (live: https://clearledgercraft.example)
# JENIS SITUS: SaaS — Zero Trust Network Access (situs marketing SaaS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage + sumber pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, godly batch 2).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan ClearLedger Craft di situsnya, dan
# TIDAK ADA analisis pihak ketiga yang melaporkan hex/font untuk situs ini. Karena itu
# spesifikasi ini TIDAK memuat satu pun hex atau nama font sebagai fakta — warna dan tipe
# hanya dideskripsikan secara verbal. Nilai hex yang muncul di file build CSS semata-mata
# PERKIRAAN VISUAL (ditandai di tiap tempat muncul), bukan nilai dari stylesheet ClearLedger Craft.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/14-twingate/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, bagian 3).
# PENTING: instruksi di generation prompt Tole (format audit lama) yang menyuruh MENAMBAH
# elemen (CTA hero "Get started free", garis "Free for up to 5 users", strip 3 langkah
# deploy, diagram VPN-vs-ZTNA, pricing strip di homepage, nama logo customer, sumber
# rating) adalah rekomendasi audit, BUKAN situs asli. Aturan Moy melarang menambah/mengubah:
# replika TIDAK membangun satu pun tambahan itu. Penyimpangan sadar dari generation
# prompt Tole ini dicatat di section 11 dan 12.

---

## 1. IDENTITAS
- Nama situs: ClearLedger Craft
- URL: https://clearledgercraft.example (live: https://clearledgercraft.example)
- JENIS SITUS: SaaS — Zero Trust Network Access (ZTNA). Situs marketing SaaS yang menggantikan VPN legacy dengan Zero Trust Network Access. Produk/aplikasi ClearLedger Craft yang sebenarnya ada di balik login dan bukan bagian dari situs marketing publik.
- Pembuat: ClearLedger Craft, Inc. Live site dibangun di Framer (gambar disajikan dari framerusercontent.com).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12. Catatan Fase 1 Tole menulis hero sebagai "ClearLedger Craft: It's time to ditch your VPN" — kemungkinan awalan "ClearLedger Craft:" adalah judul halaman, bukan bagian headline (lihat konflik di section 12).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage (bukan screenshot visual) ditambah sumber harga pihak ketiga; Fase 0 dari pembukaan homepage dan halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://clearledgercraft.example (https://clearledgercraft.example).
- Nav atas (terverifikasi di Fase 0, browser): Products, Solutions, Resources, Pricing, Log in, Try for free, Contact Sales.
  - Isi dropdown Products / Solutions / Resources TIDAK tercatat di kedua sumber — lihat section 12. Catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0.
- Halaman utama (terverifikasi di Fase 0): / (home), /pricing, Zero Trust Access landing (/landing/best-zero-trust), Docs (clearledgercraft.example), Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy.
  - URL persis tiap halaman anak (kecuali /pricing dan /landing/best-zero-trust) TIDAK tercatat — lihat section 12.
- Footer (kolom + label terverifikasi di Fase 0):
  - Solutions: Zero Trust Access.
  - Documentation: Quick Start, Use Cases, Architecture, API, ClearLedger Craft Labs.
  - Resources: Blog, Customers, Whitepaper, Changelog, Events.
  - Company: About, Careers, Pricing, Partners, Terms, Privacy, Your Privacy Choices.
  - Support: Contact Sales, Get Help, FAQ, Try for Free, Request Demo, Download (macOS, Windows, Linux, iOS, Android).
  - URL tiap tautan footer TIDAK tercatat (kecuali Pricing dan Zero Trust Access yang juga ada di nav/peta situs). Baris copyright / baris bawah footer dan tautan sosial TIDAK tercatat — lihat section 12.
- Halaman login/paywall: "Log in" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), Pricing, Zero Trust Access, Docs. Pada pass ini yang dibangun: homepage + Pricing + Zero Trust Access + Docs (kerangka — isi Docs tidak tercatat, lihat section 12). Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy tidak dibangun pada pass ini.
- Catatan: tebakan URL /company/about mengembalikan 404 (Fase 0) — JANGAN dibangun sebagai halaman.
- Sifat konten: sebagian besar konten marketing STATIS. Tidak ada video, peta, atau 3D di homepage (Fase 0); ada screenshot/ilustrasi UI produk di homepage — isinya TIDAK tercatat (lihat section 12). Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: gelap, tidak ada toggle terang/gelap yang terlihat.

## 3. PALET WARNA (deskripsi verbal — TIDAK ADA hex yang dipublikasikan atau dilaporkan pihak ketiga)
- Canvas: gelap sepanjang situs — near-black (hitam nyaris murni), konsisten dengan filter gaya "dark" di galeri Godly.
- Teks headline: putih.
- Teks isi: abu-abu muted (grey) — kontrasnya terhadap near-black TIDAK terverifikasi (lihat section 12).
- Aksen: satu warna aksen yang dipakai HEMAT, hanya untuk highlight sesekali dan CTA — warna pastinya tidak tercatat (tidak ada hex yang dipublikasikan).
- Gambar customer/logo: mark SVG/PNG terang-di-atas-gelap (light-on-dark).
- TIDAK ADA hex yang boleh diklaim sebagai nilai situs. Nilai hex di file build CSS adalah PERKIRAAN VISUAL semata dan ditandai sebagai perkiraan di tiap tempat muncul.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh situs. Nama font TIDAK dinyatakan di halaman dan TIDAK terverifikasi — jangan karang nama font.
- Headline: besar, bold, tight, sans-serif, sentence case (mis. "It's time to ditch your VPN").
- Label section: pendek dan deklaratif ("Powerful Control", "High Performance", "Simple to Manage").
- Body copy: regular weight.
- Berat font persis (angka weight) TIDAK tercatat — jangan ditebak; headline ditulis bold seperti teramati, body regular.
- Radius sudut, bayangan, dan garis pemisah: TIDAK tercatat rinci di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Dark canvas satu halaman panjang untuk homepage, dengan pola berulang tiga item: tiga benefit pillar, tiga produk platform, masing-masing produk tiga bullet.
- Headline provokatif dulu ("It's time to ditch your VPN"), lalu tiga benefit pillar, lalu platform (tiga produk bernama), lalu deployment speed, lalu customer proof (logo), lalu automation/API, lalu integrations, lalu blog, lalu footer.
- Konsistensi tinggi: satu canvas gelap, satu suara headline, pola tiga item yang berulang. Hampir tanpa dekorasi demi dekorasi.
- Lebar maksimum container, padding sisi, jarak antar-section, dan detail grid kolom TIDAK tercatat rinci — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — mengikuti urutan catatan Fase 1 Tole, dikonfirmasi strukturnya oleh Fase 0:
1. Header / nav (logo, Products, Solutions, Resources, Pricing, Log in, Try for free, Contact Sales)
2. Hero — headline + subhead (TANPA tombol CTA yang tercatat)
3. Benefit pillars — tiga kolom (Powerful Control / High Performance / Simple to Manage)
4. Platform — "The ClearLedger Craft Zero Trust Platform" (tiga produk × tiga bullet)
5. Deployment — "Powerful security deployed in minutes"
6. Customer proof — "We've helped thousands of companies stay secure and innovate faster" (logo strip + testimonial Paul Guthrie + rating 4.7/5)
7. Automation — "Automate your journey to Zero Trust"
8. Integrations — "Build a best-in-class security stack"
9. Blog — "News and insights from our blog"
10. Footer — lima kolom (Solutions, Documentation, Resources, Company, Support)
Pricing (https://clearledgercraft.example):
1. Header / nav (sama)
2. Heading pricing + kalimat pengantar
3. Empat kartu paket (Starter, Team, Business, Enterprise)
4. Footer (sama)
Zero Trust Access (https://clearledgercraft.example):
1. Header / nav (sama)
2. Heading + paragraf pengantar
3. [Isi lanjutan TIDAK tercatat — penanda]
4. Footer (sama)
Docs (https://clearledgercraft.example):
1. Header / nav (sama)
2. [Isi TIDAK tercatat — kerangka + penanda]
3. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo ClearLedger Craft (bentuk persis logo TIDAK tercatat — lihat section 12).
- Tengah/kanan: Products, Solutions, Resources, Pricing, Log in, Try for free, Contact Sales — urutan seperti tercantum di Fase 0.
- Isi dropdown Products / Solutions / Resources TIDAK tercatat — jangan dikarang; di replika item nav tersebut ditampilkan tanpa menu dropdown.
- Pricing mengarah ke /pricing. "Log in" mengarah ke aplikasi yang di-gate (tidak dibangun). "Try for free" dan "Contact Sales" — halaman tujuannya TIDAK tercatat (tidak dibangun; tautan memakai href "#" dengan komentar penjelas).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Headline (verbatim, mengikuti Fase 0 — observasi browser live): "It's time to ditch your VPN"
- Subhead (verbatim, mengikuti Fase 0): "Replace legacy VPNs with modern Zero Trust Network Access. Fast, simple, and secure access to private resources — for distributed teams and hybrid work."
- KONFLIK SUBHEAD: catatan Fase 1 Tole menulis subhead yang berbeda: "Identity-based access for users, services, and AI agents that deploys in minutes, scales to every resource, and finally lets you retire your VPN." Build mengikuti Fase 0 (observasi browser live, paling baru). Lihat section 12.
- TIDAK ADA tombol CTA di hero yang tercatat di kedua sumber. Satu-satunya aksi di atas fold adalah "Try for free" di nav. JANGAN tambah tombol "Get started free" atau garis "Free for up to 5 users" — itu tambahan dari generation prompt Tole, bukan situs asli (lihat section 11).
- Visual produk: Fase 0 mencatat ada screenshot/ilustrasi UI produk di homepage, tetapi ISI visualnya TIDAK tercatat di kedua sumber. Di replika ditampilkan sebagai penanda stand-in (bukan gambar karangan) — lihat section 12.

### 7.3 Benefit pillars (tiga kolom)
- "Powerful Control" — "Robust device security, dynamic policy administration, flexible least privilege access with full and granular auditability."
- "High Performance" — "No tunnels or bottlenecks, direct-to-resource connectivity, fully cloud-agnostic, and virtually invisible to your distributed development groups."
- "Simple to Manage" — "Intuitive admin console, single customizable policy engine, seamless integration with leading security and identity suites."

### 7.4 Platform — "The ClearLedger Craft Zero Trust Platform"
- Judul section (verbatim): "The ClearLedger Craft Zero Trust Platform"
- Produk 1 — "Zero Trust Network Access":
  - "Remotely access the office network, cloud VPCs, and other private resources."
  - "Powerful, automated access controls at the network layer."
  - "Precisely control access based on specific device requirements."
- Produk 2 — "Internet Security":
  - "Automatically flag, detect, and block malicious web threats."
  - "Proactively block access to inappropriate or unwanted web-based content."
  - "Leverage rich DNS log data to identify trends, reduce risk, and protect your end users."
- Produk 3 — "Identity Firewall":
  - "Users and Agents access what they need, when they need it."
  - "Least Privileged Access enforced at every resource, database, and application."
  - "Auditable user-specific activity with forensic detail and granularity."
- Teks pengantar/penutup section platform selain judul di atas TIDAK tercatat.

### 7.5 Deployment
- Heading (verbatim): "Powerful security deployed in minutes"
- Isi pendukung di bawah heading ini TIDAK tercatat dalam fetch Tole. JANGAN tambah strip 3 langkah ("choose your identity provider → deploy a connector → define a policy") atau garis "Deploys in 15 minutes. No firewall changes required." — itu rekomendasi audit Tole, bukan teks yang teramati (klaim "deploys in 15 minutes" hanya ada di deskripsi produk metadata, lihat section 12).

### 7.6 Customer proof
- Heading (verbatim): "We've helped thousands of companies stay secure and innovate faster"
- Logo strip: strip logo customer — NAMA perusahaan TIDAK tercatat dalam text fetch (logo tidak bernama). JANGAN tulis nama perusahaan karangan sebagai teks; di replika strip ditampilkan sebagai mark stand-in tanpa nama.
- Testimonial (TERPOTONG seperti ditampilkan di halaman — JANGAN dilengkapi):
  - "ClearLedger Craft is a powerful platform that allows us to programmatically deploy and maintain a zero trust…" — Paul Guthrie, Information Security Officer, Blend.
  - Penempatan persis testimonial ini di dalam section customer proof TIDAK terverifikasi (Fase 0 mencatatnya sebagai testimonial di halaman, tanpa posisi section yang pasti) — lihat section 12.
- Rating (dari fetch Tole, sumber rating TIDAK dinyatakan di fetch): "Rating: 4.7/5 (77 reviews)" — di replika ditampilkan sebagai "4.7/5 (77 reviews)" tanpa sumber yang dikarang dan tanpa tautan yang dikarang.

### 7.7 Automation
- Heading + isi (verbatim): "Automate your journey to Zero Trust — ClearLedger Craft's API-first design easily integrates with your stack, no changes to infrastructure needed. Just choose your IaC, choose your VPC, and deploy."
- Apakah judul dan paragraf ini satu blok atau judul + subhead terpisah TIDAK tercatat — di replika ditampilkan sebagai satu blok teks.

### 7.8 Integrations
- Heading + isi (verbatim): "Build a best-in-class security stack — ClearLedger Craft is a central Zero Trust orchestration layer, so you can create a best-in-class security stack without having to recut your network. Leverage out-of-the-box integrations with major IdPs, MDM/EDRs, SIEMs, DOH providers, and more."
- Daftar integrasi bernama (logo/nama vendor) TIDAK tercatat — jangan dikarang.

### 7.9 Blog
- Heading (verbatim): "News and insights from our blog"
- Kartu artikel teaser: judul, tanggal, dan isi kartu TIDAK tercatat — di replika section hanya menampilkan heading + penanda. JANGAN buat tiga kartu artikel karangan.

### 7.10 Pricing (halaman /pricing)
- Heading (verbatim, Fase 0): "Supercharge your security. Start free."
- Kalimat pengantar (verbatim, Fase 0): "The free plan includes up to 5 users. For more users, add another workspace, or choose the Team plan."
- Empat paket (nama + harga headline, Fase 0):
  - Starter — Free
  - Team — $6/user/mo
  - Business — $12/user/mo
  - Enterprise — Custom
- Detail tiap paket (batas user, fitur, harga tahunan) TIDAK terverifikasi di live site — yang tercatat hanya dari sumber pihak ketiga (lihat section 12) dan TIDAK dibangun sebagai fakta di halaman pricing. Di replika tiap kartu hanya menampilkan nama + harga headline + penanda bahwa detail paket tidak tercatat.

### 7.11 Zero Trust Access (halaman /landing/best-zero-trust)
- Heading (verbatim, Fase 0): "Modern zero trust access for modern work"
- Paragraf pengantar (verbatim, Fase 0): "ClearLedger Craft is a zero trust network access solution that replaces legacy VPNs with a more secure and productive alternative. Give users fast and reliable access to private apps, no matter where they work."
- Isi lanjutan halaman ini TIDAK tercatat — di replika ditampilkan penanda.

### 7.12 Docs (clearledgercraft.example)
- Isi halaman Docs TIDAK tercatat di kedua sumber — di replika dibangun sebagai kerangka (header/footer + penanda). Struktur sidebar/bab dokumen, pencarian, dan breadcrumbs TIDAK tercatat.

### 7.13 Footer
- Lima kolom dengan label (urutan tercantum Fase 0):
  - Solutions: Zero Trust Access.
  - Documentation: Quick Start, Use Cases, Architecture, API, ClearLedger Craft Labs.
  - Resources: Blog, Customers, Whitepaper, Changelog, Events.
  - Company: About, Careers, Pricing, Partners, Terms, Privacy, Your Privacy Choices.
  - Support: Contact Sales, Get Help, FAQ, Try for Free, Request Demo, Download (macOS, Windows, Linux, iOS, Android).
- Heading tiap kolom: label kolom di atas adalah nama kolom seperti tercantum di Fase 0.
- Pengelompokan label ke kolom mengikuti daftar Fase 0 apa adanya. URL tiap tautan TIDAK tercatat (kecuali Pricing → /pricing dan Zero Trust Access → /landing/best-zero-trust); tautan lain memakai href "#" dengan komentar penjelas.
- Baris copyright, alamat/email/telepon, dan tautan sosial TIDAK tercatat — jangan dibuat.

## 8. KOMPONEN & INTERAKSI
- Hero: headline + subhead statis; TIDAK ADA tombol CTA di hero yang tercatat.
- Benefit pillars: tiga kolom teks statis (judul pendek + satu kalimat).
- Platform: tiga kartu produk, masing-masing tiga bullet — tampil sekaligus, BUKAN accordion (tidak ada perilaku buka-tutup yang tercatat).
- Logo strip: strip logo statis; nama perusahaan tidak tercatat.
- Rating badge: teks "4.7/5 (77 reviews)" — sumber tidak dinyatakan.
- Section automation/integrations/blog: blok teks statis.
- Pricing: empat kartu paket statis (nama + harga headline). TIDAK ADA toggle bulanan/tahunan yang tercatat di halaman pricing.
- Interaksi yang terverifikasi berfungsi: tab snippet kode (Terraform / Pulumi / API) — terverifikasi live 23 Nov 2026 (lihat §8A baris 16); item platform adalah link, bukan tab (§8A baris 18). Tidak ada accordion, carousel, filter/sort/pencarian, pagination, "load more", atau infinite scroll yang tercatat. Animasi scroll/hover TIDAK tercatat — replika menampilkan semua konten statis; animasi fade-in, kartu yang terangkat saat hover, diagram yang menggambar sendiri, dan logo strip yang bergerak (yang diminta generation prompt Tole) TIDAK dibangun karena tidak teramati.
- State komponen: empty/no-data state, loading state, error state, hover state, active/selected state — TIDAK tercatat di kedua sumber.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 12 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in halus saat scroll | scroll | Elemen memudar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak mengamati fade-in umum) |
| 2 | Kartu pilar terangkat saat hover | hover | Tiga kartu benefit terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; kartu tidak pernah ter-reveal di observasi live 23 Nov 2026, jadi hover tidak bisa dites) |
| 3 | Diagram VPN-vs-ZTNA menggambar jalur akses sendiri | scroll | Diagram menganimasikan jalur akses yang tergambar sendiri | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Kartu platform reveal bullets saat scroll | scroll | Kartu platform menampilkan bullet-nya saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: item platform adalah link navigasi, bukan kartu reveal) |
| 5 | Logo strip bergulir pelan | auto | Logo strip bergulir pelan; nama perusahaan tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; marquee yang teramati live 23 Nov 2026 adalah marquee testimonial, bukan logo strip) |
| 6 | Smooth anchor scrolling | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Elemen video/peta/3D | auto | Tidak ada video/peta/3D di homepage; ada screenshot/ilustrasi UI produk | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (dikonfirmasi ulang; sumber awal: Fase 0 / riset) |
| 8 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Accordion/carousel/tab/filter | klik | Tidak ada accordion, carousel, tab, filter/sort/pencarian, pagination, "load more", atau infinite scroll yang tercatat | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026 membantah: tab snippet kode (Terraform / Pulumi / API) ADA dan berfungsi (lihat baris 16) |
| 10 | Logo strip berotasi | auto | Kemungkinan logo berotasi; nama perusahaan tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati logo strip beberapa detik, catat nama logo dan apakah berotasi |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Rotasi frasa hero ("Zero Trust with No Boundaries" / "Protect Every Click" / "Democratize Privileged Access") | load / auto | Tiga frasa ada di DOM; tidak ada perubahan yang teramati selama ~2 menit termasuk wait diam 8 detik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati hero lebih lama / saat scroll, catat apakah frasa berotasi dan intervalnya |
| 14 | Scroll-reveal tiga kartu fitur hero ("Powerful Control", "High Performance", "Simple to Manage") | scroll | Tiga kartu ada di DOM tapi tetap tidak terlihat — band di bawah hero hanya ruang hitam kosong dengan tiga garis pemisah setelah scroll dan menunggu | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: reveal tidak pernah terpicu di sesi ini (jangan dibaca sebagai "tidak ada animasi") |
| 15 | Stats display (90% faster access deployment / 99.99% uptime SLA / 86% faster migration) | scroll into view | Angka sudah pada nilai akhir saat di-scroll ke tampilan; tidak ada count-up yang terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Tab snippet kode (Terraform / Pulumi / API) | klik | Blok kode menukar bahasa (Pulumi TypeScript ditampilkan); pill aktif gelap berpindah ke tab yang diklik; tidak ada fade yang tertangkap | ~1 detik sampai swap selesai; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 17 | Marquee testimonial / social-post | auto, kontinu | Kolom kartu quote (tiap quote diduplikasi 3× di DOM) bergerak ke kiri; quote yang terlihat di tiap kolom sudah berubah setelah observasi diam 6 detik | ~1 kartu per ~6 detik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 18 | Item platform ("VPN Replacement" / "ZTNA" / "Least Privilege Access", dll.) | klik | Ini link, bukan tab: klik menavigasi ke halaman produk (mis. /product/least-privilege-automation) — tidak ada panel swap di tempat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs marketing publik. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait; klik "Log in" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik "Try for free" / "Contact Sales" → halaman tujuan tidak tercatat.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (nav menyempit, kolom ditumpuk di layar kecil) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (hanya "Try for free" di nav).
- Tidak ada pricing di homepage (pricing hanya ada di halaman /pricing).
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di situs marketing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada diagram VPN-vs-ZTNA, tidak ada strip 3 langkah deploy, tidak ada pricing strip di homepage — semua itu tambahan dari generation prompt Tole, bukan dari situs asli.
- Nama perusahaan di logo strip tidak ada sebagai teks; sumber rating tidak dinyatakan.
- Aplikasi di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan MENAMBAH screenshot admin console, diagram VPN-vs-ZTNA, garis free-tier, pricing strip, nama logo, dan sumber rating, plus animasi scroll/hover/diagram — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun satu pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- REVISI 23 Nov 2026 (observasi live batch 3) — KONFLIK §8A TAB: klaim lama "tidak ada tab yang tercatat" (baris 9 §8A, sumber Fase 0/riset) DIBANTAH observasi live: tab snippet kode Terraform/Pulumi/API ADA dan berfungsi (klik menukar blok kode, pill aktif gelap berpindah; swap ~1 detik, tanpa fade tertangkap). Baris 9 §8A diubah menjadi TIDAK terverifikasi di observasi; perilaku tab didokumentasikan di baris 16 §8A. CATATAN: prosa §8 spesifikasi ini masih menulis "tidak ada tab yang tercatat" — bertentangan dengan baris 16 §8A dan perlu diselaraskan pada revisi berikutnya (bukan build).
- REVISI 23 Nov 2026 — KONFLIK §8A ITEM PLATFORM: klaim lama "kartu platform reveal bullets saat scroll" (baris 4 §8A, catatan Tole) TIDAK terverifikasi; observasi live: item platform (VPN Replacement / ZTNA / Least Privilege Access, dll.) adalah LINK navigasi ke halaman produk, bukan tab dan bukan kartu reveal (baris 18 §8A).
- REVISI 23 Nov 2026 — KONFLIK §8A MARQUEE: klaim lama "logo strip bergulir pelan" (baris 5 §8A, catatan Tole) TIDAK terverifikasi; marquee yang teramati live adalah marquee TESTIMONIAL/social-post (kolom kartu quote bergerak ke kiri, ~1 kartu per ~6 detik, tiap quote diduplikasi 3× di DOM), bukan logo strip (baris 17 §8A). Logo strip sendiri tetap BELUM TERAMATI (baris 10 §8A).
- REVISI 23 Nov 2026 — KONFLIK §8A SCROLL-REVEAL KARTU FITUR HERO (FAILURE): observasi live: tiga kartu "Powerful Control", "High Performance", "Simple to Manage" ada di DOM tapi tidak pernah ter-reveal — band di bawah hero hanya ruang hitam kosong dengan tiga garis pemisah setelah scroll dan menunggu. Penyebab belum diketahui (reveal tidak terpicu di sesi ini, atau animasi memang tidak ada); perlu observasi ulang dengan scroll lebih lambat / reload. Baris 14 §8A.
- REVISI 23 Nov 2026 — KONFLIK §8A ROTASI FRASA HERO: tiga frasa hero ada di DOM ("Zero Trust with No Boundaries", "Protect Every Click", "Democratize Privileged Access") tapi tidak ada perubahan selama ~2 menit observasi live. Apakah frasa berotasi (sangat lambat / dipicu scroll / tidak ada) BELUM TERAMATI (baris 13 §8A). Terkait konflik subhead hero yang sudah tercatat di §12 ini.
- REVISI 23 Nov 2026 — STATS HOMEPAGE TIDAK COUNT-UP: angka 90% / 99.99% / 86% sudah pada nilai akhir saat scroll-in, tidak ada count-up yang terlihat (baris 15 §8A, terverifikasi live).
- KONFLIK SUBHEAD HERO: Tole — "Identity-based access for users, services, and AI agents that deploys in minutes, scales to every resource, and finally lets you retire your VPN." Fase 0 — "Replace legacy VPNs with modern Zero Trust Network Access. Fast, simple, and secure access to private resources — for distributed teams and hybrid work." Build mengikuti Fase 0 (observasi browser live, paling baru). Kemungkinan hero berotasi atau salah satu sumber menangkap varian lama; perlu cek ulang live.
- KONFLIK JUDUL HERO: Tole menulis "ClearLedger Craft: It's time to ditch your VPN" — awalan "ClearLedger Craft:" kemungkinan judul halaman (title tag), bukan bagian headline. Fase 0 menulis headline "It's time to ditch your VPN". Build mengikuti Fase 0; title tag tidak tercatat.
- HARGA PIHAK KETIGA (Tole, sumber harga Okt–Nov 2026, TIDAK terverifikasi di live homepage): Starter Free hingga 5 user; Home $15/month flat hingga 7 user, non-komersial; Teams $5/user/month ditagih tahunan ($6 bulanan) hingga 100 user; Business $10/user/month ditagih tahunan ($12 bulanan) hingga 500 user; Enterprise custom quote; tagihan tahunan hemat ~15%; setup pertama dilaporkan 15 menit atau kurang; trial gratis 14 hari di paket berbayar. Fase 0 (live, halaman /pricing) hanya memverifikasi headline: Starter Free, Team $6/user/mo, Business $12/user/mo, Enterprise Custom. Angka tahunan $5/$10 konsisten dengan angka bulanan $6/$12 dari Fase 0, tetapi paket "Home" ($15/month) TIDAK muncul di Fase 0 — jangan bangun paket Home sebagai fakta. Detail batas user dan trial TIDAK dibangun di halaman pricing.
- Deskripsi produk dari metadata fetch Tole ("ClearLedger Craft replaces legacy VPNs with Zero Trust Network Access. Resource-level access controls, no firewall changes required, deploys in 15 minutes. Free tier for up to 5 users.") — klaim "deploys in 15 minutes" dan "no firewall changes required" TIDAK tampil sebagai teks halaman yang teramati; jangan tempelkan ke section Deployment.
- Testimonial Paul Guthrie TERPOTONG seperti ditampilkan ("…maintain a zero trust…") — jangan dilengkapi; penempatan persisnya di section customer proof tidak terverifikasi.
- Rating "4.7/5 (77 reviews)" — sumber rating tidak dinyatakan di fetch; jangan karang sumber/tautan.
- Logo strip customer — nama perusahaan tidak tercatat; kemungkinan logo berotasi; perlu cek ulang live.
- Screenshot/ilustrasi UI produk di homepage (Fase 0) — isi visualnya tidak tercatat; Tole mencatat "no product visual on the homepage in the fetched content" (fetch teks tidak mengembalikan deskripsi visual). Di replika hanya penanda stand-in.
- Isi dropdown nav Products / Solutions / Resources TIDAK tercatat.
- URL persis halaman Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy TIDAK tercatat; halaman-halaman itu tidak dibangun pada pass ini.
- Isi lanjutan halaman Zero Trust Access dan seluruh isi Docs TIDAK tercatat.
- Detail tiap paket pricing (fitur, batas user) TIDAK tercatat di live site.
- Judul kartu blog, tanggal, dan isi teaser TIDAK tercatat.
- Bentuk persis logo ClearLedger Craft, baris copyright/bawah footer, tautan sosial, alamat/email/telepon TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat di kedua sumber.
- Radius sudut, bayangan, garis pemisah, lebar container, dan jarak antar-section: tidak tercatat rinci — nilai di build adalah pendekatan layout, bukan observasi.
- Semua nilai hex dan nama font: TIDAK ADA yang dipublikasikan ClearLedger Craft dan TIDAK ADA laporan pihak ketiga untuk situs ini — hex di build CSS adalah perkiraan visual semata.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login: aplikasi ClearLedger Craft di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: product screenshot, logo customer, dan foto tidak bisa disalin mentah — replika memakai penanda stand-in dan mockup teks, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- /company/about mengembalikan 404 (Fase 0) — bukan halaman yang dibangun.
