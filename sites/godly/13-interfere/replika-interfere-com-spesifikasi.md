# SPESIFIKASI REPLIKA — VantageGrid Plus
# URL: https://vantagegridplus.example
# JENIS SITUS: SaaS / landing page (produk production-visibility: deteksi & triase isu aplikasi)
# Tanggal observasi: 22 Nov 2026 (the gallery batch 2, site 13)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# the gallery tidak mempublikasikan hex atau nama font — warna dan tipografi di bawah ini
# hanya dideskripsikan sebagaimana terlihat.
# Sumber: design-prompts/gallery-research-2-2026-11-22.md §2 "VantageGrid Plus" (observasi
# live Fase 1) + replika-website/gallery-fase-0-batch2-2026-11-22.md §13 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: VantageGrid Plus
- URL: https://vantagegridplus.example
- JENIS SITUS: SaaS / landing page — satu halaman utama panjang yang mempresentasikan produk deteksi dan triase isu aplikasi (production-visibility) untuk engineer, product manager, dan designer. Bukan toko, bukan blog, bukan portofolio, bukan company profile biasa.
- Tanggal observasi: 22 Nov 2026
- the gallery/Recent: https://vantagegridplus.example — deskripsi the gallery: "A polished SaaS landing page for app issue detection and triage with crisp typography, soft gradients, and product UI mockups." Kategori: SaaS. Style: Typographic, Minimal, Clean, Large Type. Colour: Pastel, Gradient. Framework: React. Hosting: a CDN. Styling: Tailwind CSS. Library: Motion. Component: Base UI, Radix UI. Technology: PWA, Recharts. Analytics: a tag manager. (Semua data teknis ini dikutip dari halaman detail the gallery/Recent, bukan dari observasi live.)

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage adalah halaman utama; halaman peran (Product), halaman Resources, halaman Company, dan halaman Legal dicapai lewat menu atas dan footer.
- Halaman utama (ditiru dulu): Homepage — https://vantagegridplus.example
- Menu atas: dropdown "Product" (isi terverifikasi Fase 0: For Engineers, For Designers, For Product Managers, For Customer Support), dropdown "Resources", dropdown "Company", tautan "Contact"; kanan-atas "Login" dan "Get started". (Path URL tiap item menu TIDAK tampil di tampilan homepage — tidak ditebak.)
- Halaman peran (dari dropdown Product): For Engineers, For Designers, For Product Managers, For Customer Support. Urutan replikasi: homepage + satu halaman peran (For Engineers) + Changelog.
- Halaman dari footer: Resources — Documentation (membuka tab baru, menurut Fase 0), Security, Changelog, Blog, Download, Guides; Company — Request a demo, About, Careers, Chirper, Linkline, Chatdeck; Legal — Compliance, Terms of Service, Support Policy, Privacy Policy, Cookie Policy, Service Level Agreement, Data Processing Agreement. (Path URL tiap item footer TIDAK tampil di tampilan homepage — tidak ditebak.)
- Halaman Changelog/Blog: Changelog berisi feed entri bertanggal (lihat §7.10).
- Login / Get started: mengarah ke aplikasi yang di-gate (gated app) — hanya tampilan luar yang bisa direplikasi; aplikasi di balik login TIDAK dibangun.
- Hierarki: Home → halaman peran (Product) dan halaman Resources/Company/Legal.
- Sifat konten: sebagian besar marketing STATIS dengan screenshot/mockup UI produk; satu-satunya konten yang tampak diperbarui berkala adalah feed Changelog (entri 12 Nov, 6 Nov, 26 Okt 2026 — snapshot saat observasi 22 Nov 2026, bukan live). Tidak ada video, audio, peta, 3D, atau embed yang teramati. Bahasa Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF
- Teks utama: hitam ~#111111 (perkiraan)
- Teks sekunder: abu sedang ~#6B7280 (perkiraan)
- Band gradien hero (pastel, di belakang hero): peach-pink ~#FBE3D8 (perkiraan) memudar ke lavender ~#E4D9F8 (perkiraan) lalu biru pucat ~#D8E9FA (perkiraan)
- Panel produk (gelap): navy gelap/hitam ~#0B1220–#111827 (perkiraan)
- Panel code-diff: hijau pucat ~#D9F2DF (perkiraan) dan merah pucat ~#FADCD9 (perkiraan)
- Titik-titik kecil di daftar isu: biru, hijau, oranye (warna per kartu tidak tercatat — lihat §12)
- Garis/divider: abu muda ~#E5E7EB (perkiraan)
- Aksen tombol "Get started": gelap (hitam/navy) dengan teks putih — warna persis tidak tercatat (lihat §12)

## 4. TIPOGRAFI
- Tiga keluarga font (tidak ada nama font yang dipublikasikan — jangan karang nama font):
  1. Serif display: dipakai untuk headline hero ("Ship software that never breaks") dan kata "VantageGrid Plus" pada logo. Headline BESAR dan BOLD (teramati); kata "that" di headline tampil dalam serif ITALIC. Dipakai juga untuk headline closing CTA ("Ship software that never breaks").
  2. Sans-serif bersih (plain): dipakai untuk body copy, label section, menu, dan daftar tautan. Label section tampil small-caps (teramati).
  3. Monospace: dipakai untuk kode di panel code-diff ("buildResetLink", URL VantageGrid Plus vs VantageGrid Plus).
- Berat font: headline bold (teramati); body regular (teramati). Jangan menebak berat lain — catat yang teramati.
- Radius sudut: tombol "Get started" berbentuk pill (membulat). Radius elemen lain tidak tercatat.
- Bayangan: panel produk gelap tampil sebagai kartu/panel; ada-tidaknya bayangan lembut tidak tercatat secara eksplisit.

## 5. LAYOUT UMUM
- Halaman putih dengan container konten di tengah; lebar maksimum container TIDAK tercatat (replika memakai ~1200 px — lihat §12).
- Hero berada di atas band gradien pastel (peach-pink → lavender → biru pucat) yang membentang di belakang hero.
- Header: satu baris — logo kiri, menu tengah, "Contact" + "Login" + "Get started" kanan. Apakah header fixed saat scroll TIDAK tercatat (lihat §12).
- Section disusun vertikal dari atas ke bawah sesuai §6; tiap feature block terdiri dari heading + teks + mockup UI + daftar tautan.
- Garis pemisah tipis antar area tidak tercatat secara eksplisit.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Skip link "Skip to content"
2. Header
3. Hero — headline + subhead + tab Detect/Triage/Resolve + panel produk (code diff)
4. "Trusted and funded by" — deret logo/wordmark
5. Statement — "VantageGrid Plus finds issues in your app…"
6. Feature block (a) — "Learn about issues before your customers do" + Inbox kanban + daftar tautan
7. Feature block (b) — "Understand what's going wrong" + kode reset-link + daftar tautan
8. Feature block (c) — "Fix problems with confidence" + kutipan Corin Haldane + daftar tautan
9. Security — "Secure by design. Safe by default." + SOC 2 Type II + GDPR
10. "The Latest" / Changelog — tiga entri bertanggal + "See all releases"
11. Closing CTA — "Ship software that never breaks" + "Get started"
12. "Ask about VantageGrid Plus on" — AskBot, Assistant B, Querybot, Twinbot, Graspbot
13. Footer — empat kolom + baris copyright + catatan trademark + region "Notifications alt+T"

Halaman For Engineers (peran): header + footer sama dengan homepage; isi body halaman TIDAK terekam dalam observasi (lihat §12) — replika membangun halaman ini hanya dengan header/footer dan judul halaman sesuai label menu, tanpa mengarang isi body.
Halaman Changelog: header + footer sama dengan homepage; heading "The Latest" + tiga entri bertanggal yang sama seperti di homepage + tautan "See all releases".

## 7. PER SECTION
### 7.1 Skip link
- Teks: "Skip to content". Elemen pertama di halaman. Tampilan visual saat tidak fokus tidak tercatat.

### 7.2 Header
- Kiri: logo — grid berlian (diamond-grid) + "VantageGrid Plus" dalam serif.
- Tengah: tombol dropdown "Product", "Resources", "Company"; tautan "Contact".
- Kanan: "Login" dengan petunjuk tombol kecil "L"; tombol pill "Get started" dengan petunjuk tombol kecil "G".
- Isi dropdown "Product" (terverifikasi Fase 0): "For Engineers", "For Designers", "For Product Managers", "For Customer Support".
- Isi dropdown "Resources" dan "Company" TIDAK tercatat (lihat §12).
- Tidak ada: kolom pencarian, ikon keranjang, pengalih bahasa.

### 7.3 Hero
- Latar: band gradien pastel (peach-pink → lavender → biru pucat) di belakang hero.
- Headline (besar, bold, serif): "Ship software that never breaks" — kata "that" dalam serif italic.
- Subhead (verbatim): "VantageGrid Plus empowers engineers, product managers and designers with real-time understanding of previous user behaviour and code context."
- Tab: "Detect", "Triage", "Resolve" — tab TIDAK diklik saat observasi, jadi pergantian tab TIDAK terverifikasi (lihat §8 dan §12). Panel yang tampak adalah panel produk di bawah tab.
- Panel produk (gelap, navy/hitam) menampilkan code diff:
  - Kode: "buildResetLink"
  - URL VantageGrid Plus: "https://vantagegridplus.example" vs URL produksi: "https://vantagegridplus.example"
  - Status: "Investigating..."
  - Judul isu: "Fixing the reset link issue"
  - Label: "Suggested fix"
  - Tautan: "View all code changes"
  - Baris status: "The issue appears resolved"
  - Susunan persis elemen-elemen di dalam panel TIDAK tercatat selengkapnya (lihat §12); urutan di atas mengikuti urutan penyebutan dalam catatan observasi.
- Tombol lain di hero: TIDAK ADA yang tercatat selain tab dan panel produk.

### 7.4 "Trusted and funded by"
- Label: "Trusted and funded by"
- Logo/wordmark, berurutan: Earthforge Ventures, Z Accelerator, a host, Bay Compute, Deepwell, Folders, Oracleo, DF, HB.
- Bentuk tiap logo (gambar vs teks) tidak tercatat satu per satu; replika memakai wordmark teks sebagai pengganti (lihat laporan beda).

### 7.5 Statement
- Kalimat (verbatim, satu kalimat penuh): "VantageGrid Plus finds issues in your app, understands what's happening, and owns resolution from first signal to fix."

### 7.6 Feature block (a) — "Learn about issues before your customers do"
- Heading (verbatim): "Learn about issues before your customers do"
- Teks isi (verbatim): "VantageGrid Plus continuously monitors your app and notices when behavior or outcomes change, before errors escalate or users report issues."
- Mockup Inbox kanban — dua kolom dengan hitungan:
  - Kolom 1: "UNDER INVESTIGATION 2"
  - Kolom 2: "ACTIVE 3"
  - Kartu isu (berurutan sebagaimana tercatat; pembagian kartu per kolom TIDAK tercatat per kartu — lihat §12; replika menempatkan dua kartu pertama di kolom UNDER INVESTIGATION dan tiga kartu berikutnya di kolom ACTIVE, sesuai hitungan 2 dan 3):
    1. "#87 Users unable to export billing invoices — High, 1,521, Reasoning"
    2. "#120 Broken password reset link — High, 2,122"
    3. "#65 Payments falling for users in Brazil — Low, 340, Reasoning"
    4. "#108 Onboarding emails not being delivered — Medium, 870"
    5. "#95 Search results showing wrong products — Low, 109"
  - Titik-titik kecil berwarna (biru, hijau, oranye) ada di daftar isu; warna per kartu tidak tercatat.
  - Kanban adalah MOCKUP STATIS sebagaimana teramati — bukan board interaktif (lihat §8).
- Daftar tautan (berurutan): "Full-stack understanding", "User Tracking", "Logging & Alerting", "Session Replays", "Predictive Analysis", "Release Tracking".

### 7.7 Feature block (b) — "Understand what's going wrong"
- Heading (verbatim): "Understand what's going wrong"
- Teks isi (verbatim, termasuk koma di akhir sebagaimana tercatat): "VantageGrid Plus goes beyond logs, metrics, and traces. It finds the root cause and explains what's broken,"
- Mockup: kode reset-link (panel code-diff seperti di hero — "buildResetLink", "https://vantagegridplus.example" vs "https://vantagegridplus.example").
- Daftar tautan (berurutan): "Zero-touch triage", "Prioritization", "User Impact", "Team Routing", "Root Cause Analysis".

### 7.8 Feature block (c) — "Fix problems with confidence"
- Heading (verbatim): "Fix problems with confidence"
- Teks isi (verbatim, TERPOTONG sebagaimana tercatat — jangan dilengkapi): "VantageGrid Plus turns insight into action by suggesting fixes, linking them to your codebase, and tracking" [text cut off in page view]
- Kutipan testimoni — dari Corin Haldane, CTO, Deepwell (verbatim, TERPOTONG sebagaimana tercatat — jangan dilengkapi): "Every hour spent chasing bugs is time away from building features that users actually want. VantageGrid Plus gives your team" [quote cut off in page view]
- Daftar tautan (berurutan): "Built for speed & teams of any size", "Multiplayer Collaboration", "SAML/OIDC SSO", "Offline-first Architecture", "SCIM Provisioning", "Custom Roles & Permissions", "Domain Whitelisting".

### 7.9 Security
- Heading (verbatim): "Secure by design. Safe by default."
- Tautan: "Learn more"
- Baris badge (verbatim):
  - "SOC 2 Type II — Completed — View SOC 2 Type II details"
  - "GDPR — Completed — View GDPR details"

### 7.10 "The Latest" / Changelog
- Heading section: "The Latest" (section ini adalah Changelog).
- Tiga entri, masing-masing tanggal + judul + kutipan (verbatim, TERPOTONG sebagaimana tercatat — jangan dilengkapi):
  - "NOV 12, 2026 Make VantageGrid Plus your own — Every agent on the platform is continuously optimized to get faster, more accurate and cheaper with…"
  - "NOV 6, 2026 Desktop App — VantageGrid Plus is now available as a desktop app for DeskOS and PaneOS, with native notifications for new…"
  - "OCT 26, 2026 Command Menu — Press Cmd+K anywhere in VantageGrid Plus to find problems, jump to any page and run actions for the page yo…"
- Tautan: "See all releases"
- Entri-entri ini adalah snapshot saat observasi 22 Nov 2026; feed aslinya dapat bertambah.

### 7.11 Closing CTA
- Headline (verbatim, sama dengan headline hero): "Ship software that never breaks"
- Tombol: "Get started"
- Tidak ada teks lain yang tercatat di section ini.

### 7.12 "Ask about VantageGrid Plus on"
- Label (verbatim): "Ask about VantageGrid Plus on"
- Tautan/layanan, berurutan: AskBot, Assistant B, Querybot, Twinbot, Graspbot.
- URL tujuan tiap tautan TIDAK tercatat (lihat §12).

### 7.13 Footer
- Empat kolom, berurutan:
  - "Product": Engineers, Designers, Product Managers, Customer Support
  - "Resources": Documentation, Security, Changelog, Blog, Download, Guides
  - "Company": Request a demo, About, Careers, Chirper, Linkline, Chatdeck
  - "Legal": Compliance, Terms of Service, Support Policy, Privacy Policy, Cookie Policy, Service Level Agreement, Data Processing Agreement
- Baris bawah: "Copyright © 2026 VantageGrid Plus, Inc. All rights reserved."
- Ada juga catatan trademark — isi teksnya TIDAK tercatat (lihat §12).
- Ada region "Notifications alt+T" — posisi dan isi lengkapnya TIDAK tercatat (lihat §12).
- Perbedaan label yang tercatat: dropdown Product memakai "For Engineers" / "For Designers" / "For Product Managers" / "For Customer Support", sedangkan kolom footer Product memakai "Engineers" / "Designers" / "Product Managers" / "Customer Support" (tanpa "For"). Keduanya dicatat apa adanya.

## 8. KOMPONEN & INTERAKSI
- Dropdown nav: "Product", "Resources", "Company" adalah tombol dropdown. Isi dropdown Product terverifikasi (empat halaman peran); isi dropdown Resources dan Company tidak tercatat. Perilaku buka/tutup dropdown tidak diuji saat observasi.
- Tombol header: "Login" (petunjuk tombol "L") dan "Get started" (petunjuk tombol "G") — petunjuk tombol kecil tampil di samping label. Apakah tombol keyboard L/G benar-benar berfungsi TIDAK terverifikasi.
- Tab hero: "Detect", "Triage", "Resolve" — TIDAK diklik saat observasi; pergantian tab TIDAK terverifikasi. Di replika, tab tampil sebagai tab statis dengan "Detect" sebagai tab pertama yang tampak aktif (sesuai panel yang terlihat), dan klik tab TIDAK mengubah panel — jangan mengarang perilaku pergantian tab yang tidak terverifikasi. (Lihat laporan beda.)
- Panel code-diff: mockup statis — kode "buildResetLink" dengan URL VantageGrid Plus vs produksi, status "Investigating...", "Suggested fix", "View all code changes", "The issue appears resolved". Bukan editor kode interaktif.
- Kanban Inbox: MOCKUP STATIS sebagaimana teramati — kolom "UNDER INVESTIGATION 2" dan "ACTIVE 3" dengan lima kartu isu. Bukan board drag-and-drop; tidak ada interaksi yang terverifikasi.
- Daftar tautan fitur: tiga daftar tautan (6 + 5 + 7 item) di bawah tiap feature block. Tujuan tautan TIDAK tercatat.
- Testimoni: kartu kutipan Corin Haldane (terpotong — lihat §7.8).
- Security badges: dua baris status "Completed" dengan tautan "View … details".
- Daftar Changelog: tiga entri bertanggal + tautan "See all releases".
- Tautan AI-assistant: AskBot, Assistant B, Querybot, Twinbot, Graspbot di bawah label "Ask about VantageGrid Plus on".
- Animasi: lihat §8A — marquee logo klien bergerak kiri terverifikasi 23 Nov 2026; glow gradien hero dan panel UI produk statis di capture; tidak ada video atau counter berdetak yang teramati di sesi itu.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo klien "Trusted by teams at" | auto (kontinu) | Strip logo bergerak kiri terus; dalam ~5 detik maju sekitar tiga logo (Maker Fund / Sunbird / Earthforge / Z Accelerator / a host / Bay Compute berganti menjadi a host / Bay Compute / Deepwell / folders / Oracleo / Maker Fund) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 20) |
| 2 | Dropdown "Product" di nav atas | hover | Hover membuka kartu dropdown putih (For Product Teams / For Engineering Teams / For Design Teams / For Customer Support) berisi "Live product issues", "Session replays", "User feedback", "Live issue alerts" | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 20) |
| 3 | Load / preloader | auto (saat load) | Tidak ada preloader atau blank state yang tertangkap; screenshot pertama sudah menampilkan hero lengkap ("Production visibility for teams that ship fast", "Start free", "Book a demo") di atas glow gradien pink/ungu lembut | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 20) |
| 4 | Blur reveal kutipan testimonial | scroll | Di satu pemberhentian scroll, baris terakhir "actually matters." ter-render blur sementara sisanya tajam — konsisten dengan blur-to-sharp reveal terikat scroll yang sedang berjalan; apakah ia menajam saat scroll lanjut tidak terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah baris "actually matters." menajam saat scroll lanjut dan bagaimana reveal-nya berjalan |
| 5 | Reveal section saat scroll | scroll | Section ("The fastest path from broken to fixed", "Ship with confidence" dengan "2.5× faster release", "Fix what actually matters" kartu kutipan) muncul saat scroll; timing fade/slide tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: durasi/easing dan jenis reveal (fade/slide) tiap section |
| 6 | Tab Detect / Triage / Resolve | klik | Tiga tab di hero; tidak ada tes klik di luar hover menu, jadi pergantian tab dan panel yang tampil tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: panel apa yang tampil saat tiap tab diklik |
| 7 | Carousel / accordion / modal | klik | Tidak ada carousel, accordion, modal, atau tab yang diklik/dites di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap carousel, accordion, dan modal bila ada |
| 8 | Petunjuk keyboard L (Login) / G (Get started) | klik | Petunjuk tombol kecil "L"/"G" tampil di samping label Login/Get started; apakah tombol keyboard benar-benar berfungsi tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah tombol keyboard L/G berfungsi |
| 9 | Klaim lama "tidak ada animasi bergerak" / video & counter di hero | auto | Klaim lama (22 Nov) bahwa tidak ada video atau animasi bergerak yang teramati; di observasi 23 Nov glow gradien hero dan panel UI produk besar ("Activity / Sessions / Findings", "IMPACTED USERS 12,881") statis di capture dan tidak ada video atau counter berdetak yang teramati | tidak tercatat | TIDAK terverifikasi di observasi 23 Nov 2026 — marquee logo (baris 1) membantah klaim "tidak ada animasi bergerak"; tidak adanya video/counter di sesi ini bukan bukti tidak ada |
- State komponen: loading state, empty state, error state, hover state — TIDAK ada yang terverifikasi/dicatat dalam observasi ini. Filter/sort/search, pagination, "load more", infinite scroll — TIDAK ADA yang tercatat di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik menu → halaman peran/Resources/Company; klik footer → halaman terkait; klik "Login"/"Get started" → aplikasi yang di-gate (tidak dibangun); klik "See all releases" → halaman Changelog.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat dalam berkas observasi. Layout desktop diasumsikan dari tampilan yang dicatat; layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (tumpuk kolom di layar sempit) dan mencatatnya sebagai asumsi di laporan beda.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login di halaman publik).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada section pricing/harga yang tercatat.
- Tidak ada video player, audio, peta, penampil 3D, atau embed yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada tombol "back to top" yang tercatat.
- Tidak ada kolom pencarian di header.

## 12. YANG BELUM PASTI
- Teks feature block (c) TERPOTONG di tengah kalimat ("…and tracking" [text cut off in page view]) — akhir kalimat tidak terekam; JANGAN dilengkapi.
- Kutipan Corin Haldane TERPOTONG ("…VantageGrid Plus gives your team" [quote cut off in page view]) — akhir kutipan tidak terekam; JANGAN dilengkapi.
- Ketiga kutipan Changelog TERPOTONG dengan "…" di akhir — teks lengkap tiap entri tidak terekam; JANGAN dilengkapi.
- Pergantian tab Detect/Triage/Resolve TIDAK terverifikasi (tab tidak diklik); konten tab Triage dan Resolve tidak terekam sama sekali. Tab mana yang aktif secara default tidak tercatat eksplisit — replika menampilkan "Detect" sebagai tab pertama yang tampak aktif karena panel yang terlihat adalah panel code-diff.
- Pembagian kartu isu per kolom kanban TIDAK tercatat per kartu — hanya hitungan kolom ("UNDER INVESTIGATION 2", "ACTIVE 3") dan urutan lima kartu yang tercatat. Penempatan dua kartu pertama di kolom pertama dan tiga kartu berikutnya di kolom kedua di replika adalah pembacaan urutan catatan, bukan fakta terverifikasi per kartu.
- Warna titik kecil per kartu isu TIDAK tercatat (hanya bahwa ada titik biru, hijau, dan oranye di daftar isu).
- Isi dropdown "Resources" dan "Company" TIDAK tercatat; perilaku buka/tutup dropdown tidak diuji.
- Path URL tiap item menu dan footer TIDAK tampil di tampilan homepage — tidak ditebak; di replika, tautan ke halaman yang tidak dibangun memakai href "#" dan dicatat di laporan beda.
- Isi body halaman peran (For Engineers, For Designers, For Product Managers, For Customer Support) TIDAK terekam — halaman For Engineers di replika hanya memakai header/footer dan judul sesuai label menu.
- Isi halaman lain (Documentation, Security, Blog, Download, Guides, Request a demo, About, Careers, dan semua halaman Legal) TIDAK terekam dan TIDAK dibangun.
- Isi teks catatan trademark di footer TIDAK tercatat.
- Region "Notifications alt+T" — posisi persis dan isi lengkapnya TIDAK tercatat.
- URL tujuan tautan "Ask about VantageGrid Plus on" (AskBot, Assistant B, Querybot, Twinbot, Graspbot) TIDAK tercatat.
- Susunan persis elemen di dalam panel produk hero (urutan status/judul/diff/tautan) TIDAK tercatat selengkapnya; replika mengikuti urutan penyebutan dalam catatan observasi.
- Apakah header fixed saat scroll TIDAK tercatat.
- Lebar maksimum container, radius sudut (selain pill "Get started"), dan ada-tidaknya bayangan TIDAK tercatat — nilai di replika adalah pendekatan.
- Layout tablet/mobile BELUM terverifikasi.
- Warna aksen tombol "Get started" dan warna persis tiap logo "Trusted and funded by" TIDAK tercatat — hex di §3 adalah perkiraan visual.
- Halaman di balik login/paywall: Login/Get started mengarah ke aplikasi yang di-gate — isinya tidak bisa direplikasi; hanya tampilan luar yang dicatat.
- Konten dinamis: feed Changelog adalah snapshot saat observasi 22 Nov 2026; entri baru setelah tanggal itu tidak tercakup.
- Logo/wordmark "Trusted and funded by" dan logo berlian VantageGrid Plus adalah grafik — replika memakai pengganti teks/SVG dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Tidak ada video atau animasi bergerak yang teramati — tetapi karena tab tidak diklik dan halaman hanya di-scroll, animasi hover atau transisi halus mungkin ada tanpa tercatat.
- Konflik 23 Nov 2026 (observasi live batch 20 vs catatan 22 Nov): hero live menampilkan headline "Production visibility for teams that ship fast" dengan tombol "Start free" / "Book a demo", bukan "Ship software that never breaks"; strip logo berlabel "Trusted by teams at" (Maker Fund / Sunbird / Earthforge / Z Accelerator / a host / Bay Compute / Deepwell / folders / Oracleo), bukan "Trusted and funded by"; section live "The fastest path from broken to fixed", "Ship with confidence" ("2.5× faster release"), "Fix what actually matters"; dropdown Product live berisi "For Product Teams / For Engineering Teams / For Design Teams / For Customer Support", bukan "For Engineers / For Designers / For Product Managers / For Customer Support". Apakah situs berubah atau observasi menangkap varian/tampilan berbeda BELUM dipastikan — jangan timpa teks verbatim §7 sebelum observasi ulang.
- Klaim lama §8 "tidak ada video atau animasi bergerak" TIDAK terverifikasi di observasi 23 Nov 2026 — marquee logo bergerak kiri terverifikasi (lihat §8A baris 1 dan 9).
