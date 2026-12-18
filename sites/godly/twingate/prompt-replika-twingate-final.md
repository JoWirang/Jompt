# PROMPT FINAL — REPLIKA 1:1 ClearLedger Craft (clearledgercraft.example)
# URL: https://clearledgercraft.example (live: https://clearledgercraft.example)
# JENIS SITUS: SaaS — Zero Trust Network Access (situs marketing SaaS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan ClearLedger Craft dan TIDAK ADA
# analisis pihak ketiga yang melaporkan hex/font untuk situs ini. Semua hex di build
# CSS adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet ClearLedger Craft.
# Spesifikasi lengkap: replika-twingate-spesifikasi.md. Laporan perbedaan:
# replika-twingate-laporan-beda.md. Replika hasil build:
# ClearLedger Craft/index.html (+ pricing.html, zero-trust-access.html, docs.html — kerangka).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
ClearLedger Craft (https://clearledgercraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "It's time to ditch your VPN" tetap begitu.
  "ClearLedger Craft is a powerful platform that allows us to programmatically deploy and maintain
  a zero trust…" tetap TERPOTONG seperti tercatat — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "Users and Agents access what they need, when they
  need it." tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Team "$6/user/mo" jangan jadi "$5/user/mo".
  "4.7/5 (77 reviews)" jangan jadi "4.8/5". "up to 5 users" jangan jadi "up to 10 users".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero
  ("Get started free"), garis "Free for up to 5 users", strip 3 langkah deploy, diagram
  VPN-vs-ZTNA, atau pricing strip di homepage — situs asli TIDAK punya elemen itu di
  tempat tersebut, meskipun audit format lama merekomendasikannya. Jangan "memperbaiki"
  testimonial yang terpotong atau memberi nama pada logo customer yang tidak bernama.
- JANGAN UBAH MODEL INTERAKSI. Platform aslinya tiga kartu dengan bullet yang tampil
  sekaligus — jangan dibuat accordion. Logo strip aslinya statis — jangan dibuat
  marquee yang bergerak. Satu-satunya interaksi yang terverifikasi berfungsi adalah tab snippet kode (Terraform / Pulumi / API, §8A baris 16) — jangan
  mengarang animasi scroll/hover/diagram di luar itu.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Pricing +
  Zero Trust Access + Docs (kerangka) tetap begitu; jangan jadikan satu halaman panjang,
  jangan tambah halaman Blog/Customers/Changelog/Events/About/Careers/Partners/Terms/
  Privacy yang isinya tidak tercatat. JANGAN bangun /company/about — URL itu 404.
- JANGAN PINDAH ELEMEN. Testimonial Paul Guthrie tetap di section customer proof;
  harga hanya di halaman Pricing, bukan di homepage.
- JANGAN UBAH BERAT FONT. Headline aslinya bold seperti teramati — jangan dibuat
  extra-bold. Body copy regular.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati — tampilkan
  semua konten sebagai teks keadaan akhir yang statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot produk dan logo customer berhak cipta
  — pakai penanda stand-in tanpa nama karangan; kalau harus memakai pengganti, catat itu
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
ClearLedger Craft — https://clearledgercraft.example — SaaS Zero Trust Network Access (ClearLedger Craft, Inc.;
live site dibangun di Framer). Aplikasi ClearLedger Craft ada di balik login, bukan bagian dari
situs marketing publik. Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch) + Fase 0
22 Nov 2026, 21:20–21:44 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://clearledgercraft.example Nav: Products, Solutions, Resources,
Pricing, Log in, Try for free, Contact Sales.
- Isi dropdown Products / Solutions / Resources TIDAK tercatat.
- Halaman utama: / (home), /pricing, Zero Trust Access /landing/best-zero-trust,
  Docs (clearledgercraft.example), Blog, Customers, Changelog, Events, About, Careers,
  Partners, Terms, Privacy. URL persis halaman anak (kecuali /pricing dan
  /landing/best-zero-trust) TIDAK tercatat.
- Footer (lima kolom): Solutions: Zero Trust Access. Documentation: Quick Start,
  Use Cases, Architecture, API, ClearLedger Craft Labs. Resources: Blog, Customers, Whitepaper,
  Changelog, Events. Company: About, Careers, Pricing, Partners, Terms, Privacy,
  Your Privacy Choices. Support: Contact Sales, Get Help, FAQ, Try for Free,
  Request Demo, Download (macOS, Windows, Linux, iOS, Android).
- Login: "Log in" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dibangun.
- /company/about mengembalikan 404 — JANGAN dibangun.
- Konten STATIS. Tidak ada video/peta/3D di homepage; ada screenshot/ilustrasi UI
  produk — isinya TIDAK tercatat. Bahasa Inggris saja. Gelap, tanpa toggle tema.

## 3. PALET WARNA (deskripsi verbal — TIDAK ADA hex yang dipublikasikan atau dilaporkan pihak ketiga)
Canvas near-black; headline putih; body abu-abu muted; satu warna aksen dipakai hemat
untuk highlight dan CTA; logo customer terang-di-atas-gelap. TIDAK ADA hex yang boleh
diklaim sebagai nilai situs. Hex di build CSS adalah PERKIRAAN VISUAL: canvas #0b0b0d,
panel #141518, border #232529, teks #f5f6f7, muted #9aa0a8, aksen #6b7cff.

## 4. TIPOGRAFI
Sans-serif bersih di seluruh situs; nama font TIDAK dinyatakan dan TIDAK terverifikasi —
jangan karang nama font. Headline besar, bold, tight, sentence case. Label section pendek
dan deklaratif. Body copy regular weight. Berat font persis (angka) TIDAK tercatat.

## 5. LAYOUT UMUM
Dark canvas, homepage satu halaman panjang dengan pola tiga item berulang: tiga benefit
pillar, tiga produk platform, masing-masing produk tiga bullet. Headline provokatif dulu,
lalu pillar, platform, deployment, customer proof, automation, integrations, blog, footer.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (tanpa CTA) → Benefit pillars → Platform ("The ClearLedger Craft Zero Trust
Platform") → Deployment → Customer proof → Automation → Integrations → Blog → Footer
(lima kolom).
Pricing: Header/nav → "Supercharge your security. Start free." + kalimat pengantar →
empat kartu paket → Footer.
Zero Trust Access: Header/nav → heading + paragraf pengantar → [penanda] → Footer.
Docs: Header/nav → [kerangka + penanda] → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo ClearLedger Craft (bentuk persis TIDAK tercatat — mark "T" generik adalah stand-in).
Tengah/kanan: Products, Solutions, Resources, Pricing, Log in, Try for free,
Contact Sales. Isi dropdown Products/Solutions/Resources TIDAK tercatat — tampilkan
sebagai tautan tanpa menu dropdown.

### Hero
Headline: "It's time to ditch your VPN". Subhead (mengikuti Fase 0 — observasi browser
live): "Replace legacy VPNs with modern Zero Trust Network Access. Fast, simple, and
secure access to private resources — for distributed teams and hybrid work."
TIDAK ADA tombol CTA di hero. Visual produk: penanda stand-in (isi screenshot/ilustrasi
UI produk TIDAK tercatat).
KONFLIK: catatan Tole menulis subhead berbeda ("Identity-based access for users,
services, and AI agents that deploys in minutes, scales to every resource, and finally
lets you retire your VPN.") dan headline "ClearLedger Craft: It's time to ditch your VPN" —
build mengikuti Fase 0; lihat §12.

### Benefit pillars
"Powerful Control" — "Robust device security, dynamic policy administration, flexible least privilege access with full and granular auditability."
"High Performance" — "No tunnels or bottlenecks, direct-to-resource connectivity, fully cloud-agnostic, and virtually invisible to your distributed development groups."
"Simple to Manage" — "Intuitive admin console, single customizable policy engine, seamless integration with leading security and identity suites."

### Platform — "The ClearLedger Craft Zero Trust Platform"
"Zero Trust Network Access" — "Remotely access the office network, cloud VPCs, and other private resources." / "Powerful, automated access controls at the network layer." / "Precisely control access based on specific device requirements."
"Internet Security" — "Automatically flag, detect, and block malicious web threats." / "Proactively block access to inappropriate or unwanted web-based content." / "Leverage rich DNS log data to identify trends, reduce risk, and protect your end users."
"Identity Firewall" — "Users and Agents access what they need, when they need it." / "Least Privileged Access enforced at every resource, database, and application." / "Auditable user-specific activity with forensic detail and granularity."

### Deployment
Heading: "Powerful security deployed in minutes". Isi pendukung TIDAK tercatat (penanda).
JANGAN tambah strip 3 langkah atau garis "Deploys in 15 minutes".

### Customer proof
Heading: "We've helped thousands of companies stay secure and innovate faster".
Logo strip: nama perusahaan TIDAK tercatat — mark stand-in tanpa nama.
Testimonial (TERPOTONG, jangan dilengkapi): "ClearLedger Craft is a powerful platform that allows us to programmatically deploy and maintain a zero trust…" — Paul Guthrie, Information Security Officer, Blend.
Rating: "4.7/5 (77 reviews)" — sumber TIDAK dinyatakan; jangan karang sumber/tautan.

### Automation
"Automate your journey to Zero Trust — ClearLedger Craft's API-first design easily integrates with your stack, no changes to infrastructure needed. Just choose your IaC, choose your VPC, and deploy."

### Integrations
"Build a best-in-class security stack — ClearLedger Craft is a central Zero Trust orchestration layer, so you can create a best-in-class security stack without having to recut your network. Leverage out-of-the-box integrations with major IdPs, MDM/EDRs, SIEMs, DOH providers, and more."

### Blog
Heading: "News and insights from our blog". Kartu artikel TIDAK tercatat (penanda).

### Pricing (/pricing)
Heading: "Supercharge your security. Start free."
Pengantar: "The free plan includes up to 5 users. For more users, add another workspace, or choose the Team plan."
Paket: Starter — Free; Team — $6/user/mo; Business — $12/user/mo; Enterprise — Custom.
Detail tiap paket TIDAK terverifikasi live (penanda).

### Zero Trust Access (/landing/best-zero-trust)
Heading: "Modern zero trust access for modern work"
Pengantar: "ClearLedger Craft is a zero trust network access solution that replaces legacy VPNs with a more secure and productive alternative. Give users fast and reliable access to private apps, no matter where they work."
Isi lanjutan TIDAK tercatat (penanda).

### Docs (clearledgercraft.example)
Isi TIDAK tercatat — kerangka + penanda.

### Footer
Lima kolom (label + urutan mengikuti Fase 0): Solutions: Zero Trust Access.
Documentation: Quick Start, Use Cases, Architecture, API, ClearLedger Craft Labs.
Resources: Blog, Customers, Whitepaper, Changelog, Events.
Company: About, Careers, Pricing, Partners, Terms, Privacy, Your Privacy Choices.
Support: Contact Sales, Get Help, FAQ, Try for Free, Request Demo, Download (macOS,
Windows, Linux, iOS, Android).
URL tiap tautan TIDAK tercatat (kecuali Pricing → /pricing dan Zero Trust Access →
/landing/best-zero-trust). Baris copyright dan tautan sosial TIDAK tercatat (jangan dibuat).

## 8. KOMPONEN & INTERAKSI
- Hero: headline + subhead statis; TIDAK ADA tombol CTA di hero.
- Benefit pillars: tiga kolom teks statis. Platform: tiga kartu, bullet tampil sekaligus,
  BUKAN accordion. Logo strip: statis, nama tidak tercatat. Rating badge: teks
  "4.7/5 (77 reviews)" tanpa sumber.
- Pricing: empat kartu paket statis. TIDAK ADA toggle bulanan/tahunan yang tercatat.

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

- State: empty/loading/error/hover/active TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu/footer →
halaman terkait; "Log in" → aplikasi yang di-gate (tidak dimasuki).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar di build adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada pricing di homepage; tidak ada video, audio,
peta, penampil 3D, atau embed di homepage; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang se-situs; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal,
banner cookie, newsletter; tidak ada diagram VPN-vs-ZTNA, strip 3 langkah deploy, atau
pricing strip di homepage. Nama perusahaan di logo strip tidak ada sebagai teks; sumber
rating tidak dinyatakan. Aplikasi di balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Tole vs Fase 0 — build mengikuti Fase 0 (observasi browser live,
  paling baru); kemungkinan hero berotasi; perlu cek ulang live.
- KONFLIK JUDUL HERO: Tole menulis "ClearLedger Craft: It's time to ditch your VPN" — awalan
  "ClearLedger Craft:" kemungkinan title tag, bukan headline. Title tag tidak tercatat.
- HARGA PIHAK KETIGA (Tole, Okt–Nov 2026, TIDAK terverifikasi live): Starter Free hingga
  5 user; Home $15/month flat hingga 7 user, non-komersial; Teams $5/user/month ditagih
  tahunan ($6 bulanan) hingga 100 user; Business $10/user/month ditagih tahunan ($12
  bulanan) hingga 500 user; Enterprise custom quote; tagihan tahunan hemat ~15%; setup
  15 menit atau kurang; trial gratis 14 hari di paket berbayar. Paket "Home" TIDAK muncul
  di Fase 0 — jangan bangun sebagai fakta.
- Deskripsi produk dari metadata fetch Tole ("…deploys in 15 minutes. Free tier for up to
  5 users.") — klaim "deploys in 15 minutes" / "no firewall changes required" TIDAK tampil
  sebagai teks halaman yang teramati; jangan tempelkan ke section Deployment.
- Testimonial Paul Guthrie TERPOTONG — jangan dilengkapi; penempatan persisnya di section
  customer proof tidak terverifikasi.
- Rating "4.7/5 (77 reviews)" — sumber tidak dinyatakan.
- Logo strip — nama perusahaan tidak tercatat; isi visual produk homepage tidak tercatat.
- Isi dropdown nav Products / Solutions / Resources TIDAK tercatat.
- URL persis Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy
  TIDAK tercatat; halaman-halaman itu tidak dibangun pada pass ini.
- Isi lanjutan Zero Trust Access dan seluruh isi Docs TIDAK tercatat.
- Detail tiap paket pricing, judul kartu blog, bentuk persis logo, baris copyright/bawah
  footer, tautan sosial, alamat/email/telepon TIDAK tercatat.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Perilaku header saat scroll, radius sudut, bayangan, garis pemisah, lebar container,
  jarak antar-section — tidak tercatat rinci; nilai di build adalah pendekatan layout.
- Semua hex dan nama font — TIDAK ADA yang dipublikasikan ClearLedger Craft dan TIDAK ADA laporan
  pihak ketiga untuk situs ini; hex di build CSS adalah perkiraan visual semata.
- Layout tablet/mobile — belum terverifikasi. Aplikasi di balik login — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai penanda stand-in, catat
  sebagai perbedaan.
- /company/about mengembalikan 404 — bukan halaman yang dibangun.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (ClearLedger Craft/index.html).
- Pricing: heading + pengantar + empat kartu paket (nama + harga headline + penanda detail)
  (ClearLedger Craft/pricing.html).
- Zero Trust Access: heading + paragraf pengantar + penanda (ClearLedger Craft/zero-trust-access.html).
- Docs: kerangka dengan header/footer yang sama dan penanda (ClearLedger Craft/docs.html).
- Halaman Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy:
  TIDAK dibangun pada pass ini (isi tidak tercatat); tautan ke halaman tersebut memakai
  href "#" dengan komentar penjelas.
- Halaman login: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai penanda stand-in tanpa nama karangan, catat sebagai perbedaan
  di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-twingate-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-twingate-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-twingate-final.md` — file ini.
4. Replika hasil build: `ClearLedger Craft/index.html`, `ClearLedger Craft/pricing.html`,
   `ClearLedger Craft/zero-trust-access.html`, `ClearLedger Craft/docs.html`.
