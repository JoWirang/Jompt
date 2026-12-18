# PROMPT FINAL — REPLIKA 1:1 metrikpress.example (metrikpress.example)
# URL: https://metrikpress.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — review & kolaborasi media, milik Adobe)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (BestSaaSWebDesigns; Arche Directory,
# Nov 2026), BUKAN dari metrikpress.example dan BUKAN dari observasi visual.
# Spesifikasi lengkap: replika-frame-io-spesifikasi.md. Laporan perbedaan:
# replika-frame-io-laporan-beda.md. Replika hasil build:
# frame-io/index.html (+ pricing.html, workflow-management.html).
# Entri galeri Godly mengkurasi metrikpress.example dari feed Godly (crawl Jan 2026; halaman detail Godly tidak
# bisa dibuka 22 Nov 2026); replika ini mengikuti LIVE SITE SAAT INI (22 Nov 2026).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
metrikpress.example (https://metrikpress.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Make great work, together" tetap begitu.
  "Video, photo, and design files move faster from shoot to final cut when the whole team
  reviews in one place." tetap begitu. "metrikpress.example reduces churn in reviews by 31%." tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Ejaan "speaker-labelled" (dengan double-l) dipertahankan
  apa adanya; "on-the-fly" tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$15 per member per month + tax" jangan jadi "$15/bulan".
  "2 TB included + 2TB per additional member" jangan diubah. "31%" jangan jadi "30%".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero
  ("Start free" / "Talk to sales"), JANGAN tambah teks promo bar ("New — Camera to Cloud
  is now available on every plan"), JANGAN tambah closing CTA ("Start creating with
  metrikpress.example today."), JANGAN tambah kartu quote pelanggan generik, JANGAN tambah sticky
  "See plans" anchor — semua itu karangan dari generation prompt format lama Tole,
  BUKAN situs asli. Situs asli TIDAK punya quote pelanggan verbatim di homepage
  (terverifikasi Fase 0) dan TIDAK ADA tombol CTA hero yang terekam.
- JANGAN UBAH MODEL INTERAKSI. Chapter Review & Approval aslinya menampilkan kelima
  sub-fitur — jangan dibuat carousel/tab yang berfungsi bila perilakunya tidak terverifikasi.
  Duplikasi "Precise feedback"/"Enhanced reviews" di text fetch adalah artefak ekstraksi,
  bukan dua section — tampilkan masing-masing SATU kali.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + /pricing +
  /features/workflow-management tetap begitu; jangan jadikan satu halaman panjang,
  jangan tambah halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Statistik 2.7x (Pfeiffer Report) tetap di antara chapter File
  Management dan Review & Approval; statistik 31% (IDC) tetap di antara Review & Approval
  dan Sharing & Presenting.
- JANGAN UBAH BERAT FONT. Headline aslinya bold dengan kata aksen miring — jangan dibuat
  extra-bold dan jangan hilangkan italic pada kata aksen.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Video hero tidak terputar saat observasi — jangan karang
  isi videonya; tampilkan sebagai penanda media.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot produk berhak cipta — bangun ulang
  sebagai panel stand-in gelap; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
metrikpress.example — https://metrikpress.example — Company profile / landing page (SaaS marketing/landing —
review & kolaborasi media, milik Adobe). Aplikasi metrikpress.example ada di balik login, bukan bagian
dari landing publik.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://metrikpress.example Nav: Features, Solutions, Pricing, Resources;
kanan: "Log in", "Sign up" (tidak dimasuki). Footer lima kolom: Explore, Solutions,
Resources, Company, Follow + pemilih "English (US)".
- Explore: metrikpress.example, metrikpress.example for iOS, metrikpress.example for Android, metrikpress.example for Camera to Cloud,
  metrikpress.example for Premiere Pro, metrikpress.example for DaVinci Resolve, metrikpress.example for Final Cut Pro,
  metrikpress.example for After Effects.
- Solutions: Post-Production, Marketing, Advertising, Enterprise, Education, Nonprofits, Government.
- Resources: Blog, Help Center, Community, Developers, API, Status, Changelog.
- Company: About, Careers, Press, Contact, Legal, Privacy, Terms, Security.
- Follow: isi kolom TIDAK tercatat. URL tiap tautan footer TIDAK tercatat.
- Konten STATIS + area media hero besar (hitam, konsisten dengan hero video — video tidak
  terputar saat Fase 0) + blok statistik pelanggan. Harga snapshot 22 Nov 2026. Bahasa:
  pemilih "English (US)" di footer. Tema gelap; tanpa toggle gelap/terang.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Deep navy #1b1835 (third-party reported); near-black #0e0d10 (third-party reported);
violet #6b65fe (third-party reported) — hanya untuk promo bar (dilaporkan) dan label
kecil/eyebrow, bukan fill besar. Teks utama putih; teks sekunder abu-abu (dideskripsikan,
tanpa hex). Cincin glow teal-purple di belakang statistik (dideskripsikan, tanpa hex).
Warna lain berasal dari karya kreatif di dalam screenshot produk.

## 4. TIPOGRAFI
Custom sans untuk heading — dilaporkan pihak ketiga sebagai Frame Gothic (third-party
reported); besar, tight, sentence-case, dengan kata aksen miring di headline kunci.
Neue Machina Inktrap juga dilaporkan pihak ketiga (third-party reported) — pemakaian
pastinya tidak tercatat rinci. Body ~16–18px, line-height 1.5–1.6 (perkiraan dari catatan
Tole). Eyebrow small-caps uppercase letterspaced ~12–13px (perkiraan), violet
(third-party reported #6b65fe). Tidak ada nama font yang dipublikasikan metrikpress.example.

## 5. LAYOUT UMUM
Landing gelap, cinematic dan premium, image-led. Hero rata kiri di samping screenshot
interface yang bleed off tepi kanan; intro rata tengah; chapter fitur berulang dengan pola
sama; statistik besar sebagai pemisah bab; pricing empat kartu; footer gelap lima kolom.
Panjang halaman desktop dilaporkan pihak ketiga ~11.892px (third-party reported).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (headline + subhead + area media besar + screenshot asset-browser) →
Logo strip → Intro ("The metrikpress.example platform" + 4 capability) → Chapter WORKFLOW MANAGEMENT →
Chapter FILE MANAGEMENT → Stat break 2.7x (Pfeiffer Report) → Chapter REVIEW & APPROVAL →
Stat break 31% (IDC) → Chapter SHARING & PRESENTING → Customers → Plans & Pricing →
Footer (lima kolom + English (US)).
/pricing: H1 + paragraf pertama + empat kartu plan. /features/workflow-management: H1 +
paragraf pertama + tiga sub-fitur workflow.
(Tidak ada promo bar berteks, tidak ada closing CTA — copy tidak terekam; lihat §12.)

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark metrikpress.example. Tengah: Features, Solutions, Pricing, Resources. Kanan:
"Log in" + "Sign up". Dropdown dan perilaku scroll TIDAK tercatat.

### Hero
Headline: "Make great work, together"
Subhead (Fase 0): "Video, photo, and design files move faster from shoot to final cut when the whole team reviews in one place."
Area media besar hitam — penanda (video tidak terputar saat Fase 0; isi tidak terverifikasi).
Screenshot asset-browser gelap bleed off tepi kanan — stand-in.
TIDAK ADA tombol CTA di hero (tidak terekam di kedua sumber).

### Logo strip
Strip logo customer greyed di bawah hero. Daftar logo TIDAK terekam (penanda).

### Intro
Eyebrow: "The metrikpress.example platform"
Headline: "Whatever you create, *metrikpress.example helps you deliver it faster.*"
Subhead: "See why teams across video, design, and marketing choose metrikpress.example to accelerate their creative workflow."
Empat capability:
- "File Management for Creatives" — "Upload nearly any creative file lightning-fast to a cloud workspace purpose-built for visual assets."
- "Best-in-Class Review & Approval" — "Get actionable feedback on videos, images, and docs that's effortless for clients, creatives, and execs alike."
- "Customized Workflow Management" — "Assign creative tasks, track milestones, and build unique workflows powered by metadata."
- "Beautiful Sharing & Presentations" — "Showcase your work with custom-branded shares and presentations in crystal-clear high resolution."

### Chapter — WORKFLOW MANAGEMENT
Headline: "Remove blockers to *streamline your workflow.*"
- "Organize everything" — "Flexible metadata lets you tag, sort, group, and navigate assets by assignee, due date, status, and more to meet your team's needs."
- "Connect everyone" — "With secure, centralized communications that follow the work — eliminating silos by connecting assets to every role from planning to delivery."
- "Move faster" — "Share assets on-the-fly, find anything instantly across projects, and generate searchable speaker-labelled transcripts and captions."

### Chapter — FILE MANAGEMENT
Headline: "Upload, organize, and share *files and projects with ease.*"
- "Organize and prioritize" — "Tag, sort, and group assets into Collections your way, using out-of-the-box and custom metadata fields."
- "Work without the wait" — "Stream files directly into creative apps and work as if they are stored locally."
- "Navigate easily" — "Panel-based workspaces and nested folder trees make finding everything easier; no more screen hopping."

### Stat break — 2.7x
"Experience 2.7x faster review and approval across stakeholders." — *Pfeiffer Report*.
Angka oversized dengan cincin glow teal-purple di belakang, rata tengah.

### Chapter — REVIEW & APPROVAL
Headline: "Review with great accuracy and control."
LIMA sub-fitur, masing-masing SEKALI:
- "Precise feedback" — "Provide meaningful feedback with advanced commenting capabilities."
- "Enhanced reviews" — "Give everyone full-screen reviews, with super-accurate controls."
- "A central repository" — "Eliminate guessing with consolidated comments that follow the work."
- "Premiere integration" — "Give the editor frame-accurate notes right in their workspace."
- "Transcription and captions" — "Generate searchable transcripts, identify speakers automatically, and share videos with captions."

### Stat break — 31%
"metrikpress.example reduces churn in reviews by 31%." — *International Data Corporation*.
Angka oversized dengan cincin glow teal-purple di belakang, rata tengah.

### Chapter — SHARING & PRESENTING
Headline: "Share and present *securely, easily, and beautifully.*"
- "Curate effectively" — "Showcase your work with captivating, client-friendly presentations organized in a way that makes it easy for everyone to review."
- "Customize extensively" — "Elevate presentations with your background image, your colors, your logo, your header and descriptions — so everything is on-brand."
- "Control completely" — "You decide who can view, comment, or even quickly download assets if necessary. And you can easily toggle permissions as needed."
Tiga screenshot interface kecil — stand-in.

### Customers
"See how metrikpress.example is reinventing creative workflows." + screenshot mobile phone — stand-in.
Customer stories TIDAK terekam. TIDAK ADA quote pelanggan verbatim di homepage — JANGAN karang quote.

### Plans & Pricing — "Plans that fit how you work."
Eyebrow: "PLANS & PRICING". Harga snapshot 22 Nov 2026: Free $0, Pro $15, Team $25, Enterprise Custom.
- Free — "$0" — "Start experiencing metrikpress.example right now. No credit card required." — Up to 2 members; 2GB storage; 2GB Mounted Storage; Up to 2 projects; Camera to Cloud; Transcription and captions.
- Pro — "$15 per member per month + tax" — "Share and present securely, easily, and beautifully." — "Everything in Free, plus:" Up to 5 members; 2 TB included + 2TB per additional member; 250GB Mounted Storage; Unlimited projects; Custom-branded shares; Passphrase-protected shares; Share link expiration; Share permissions; Comment attachments; One static watermark template.
- Team — "$25 per member per month + tax" — badge "Most popular" — "Remove blockers to create and deliver high-quality content faster." — "Everything in Pro, plus:" Up to 15 members; 3TB included + 2TB per additional member; 500GB Mounted Storage; Restricted projects & folders; Internal comments.
- Enterprise — "Custom" — "Industry-leading security, scalability, and admin controls." — "Everything in Team, plus:" Custom members and storage; Single sign-on; Multiple team workspaces; 2TB Mounted Storage; Session-based watermarking; Unlimited watermarking templates; Asset Lifecycle Management; Secure Sharing; Priority in-app support; Storage Connect; Forensic Watermarking; Digital Rights Management.
Tombol CTA kartu dan sub-line penjelasan jargon TIDAK terekam — tidak dibangun.

### Footer
Lima kolom (Explore, Solutions, Resources, Company, Follow — isi Follow tidak tercatat) +
pemilih "English (US)". Baris copyright TIDAK tercatat (jangan dibuat). URL tautan TIDAK tercatat.

### /pricing
H1: "metrikpress.example pricing" — Paragraf pertama: "Simple plans for every production." — Empat kartu plan
(isi sama seperti section pricing homepage).

### /features/workflow-management
H1: "Workflow management" — Paragraf pertama: "Move faster with real-time review." — Tiga sub-fitur
workflow (isi sama seperti chapter Workflow Management homepage).

## 8. KOMPONEN & INTERAKSI
- Eyebrow small-caps violet (third-party reported #6b65fe), letterspaced ~12–13px.
- Headline dengan kata/frasa aksen miring. Chapter: pola berulang eyebrow + headline + sub-fitur
  bold lead-in + screenshot. Stat break: angka oversized + glow teal-purple (aria-hidden) + atribusi
  italic. Pricing: empat kartu, Team ber-badge "Most popular".

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 3 gerakan. Dibantah observasi live: 1 gerakan. Belum teramati: 13 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Count-up angka statistik (mis. "2.9x faster") | scroll | Angka statistik diklaim menghitung naik saat masuk viewport, dengan cincin teal-purple berdenyut halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Ken Burns drift screenshot hero | auto | Screenshot hero diklaim bergerak pelan (drift Ken Burns) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Chapter fade and rise saat scroll | scroll | Chapter memudar dan naik saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Screenshot scale-on-hover | hover | Screenshot membesar halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Kartu pricing "Most popular" lift saat hover | hover | Kartu pricing ber-badge "Most popular" terangkat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Cincin statistik teal-purple pulse lembut | auto | Cincin di sekitar angka statistik berdenyut halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Smooth anchor scroll | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Video hero terputar | auto | TIDAK ADA elemen video di halaman live; hero adalah gradient gelap statis + gambar product-UI statis, tidak berubah selama wait 5 detik | tidak tercatat | DIBANTAH observasi live (Fase 2 batch 1, 23 Nov 2026) — klaim hero video dari catatan Tole / Fase 0 (area media hitam "konsisten dengan hero video") tidak terbukti di halaman live; lihat §12 |
| 10 | Carousel/tab Review & Approval | klik | Duplikasi "Precise feedback"/"Enhanced reviews" di fetch mengisyaratkan kemungkinan carousel/tab; tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka chapter Review & Approval, cek apakah sub-fitur berpindah sebagai carousel/tab |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; isi dropdown nav juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header serta dropdown nav |
| 13 | Promo bar collapse | klik Close (X) pada promo bar pink "Introducing metrikpress.example V4 and Camera to Cloud" | Seluruh promo bar menghilang dan nav naik mengisi tingginya; selesai di screenshot sesaat setelah klik, tidak ada slide intermediate yang tertangkap | selesai <~1 detik (screenshot sesudah klik); durasi persis tidak tercatat | Terverifikasi (observasi live Fase 2 batch 1, 23 Nov 2026) |
| 14 | CTA hover "Start Free Trial" | hover | Tidak ada perubahan terlihat: tombol tetap putih dengan teks/posisi sama di screenshot sesudah hover | tidak tercatat | Terverifikasi — tidak ada efek hover teramati (observasi live Fase 2 batch 1, 23 Nov 2026) |
| 15 | Logo marquee | auto (load, diduga) | Markup: 8 logo (AWS, Avid, Disney, Adobe, Warner Bros, Netflix, Paramount, FOX) diulang 3× = 24 gambar, markup infinite-marquee klasik — tapi tidak ada baris logo yang terlihat dan tidak ada gerakan lateral yang teramati di screenshot pada posisi scroll hero | tidak tercatat | BELUM TERAMATI — belum terkonfirmasi, perlu Chrome Jo: amati baris logo di viewport normal, cek apakah bergerak |
| 16 | Pricing info tooltip | klik tombol info di samping "Save on annual plans" | Tidak ada tooltip/popover yang muncul di screenshot sesudah klik; cursor ada di ikon info dan tidak ada teks tambahan | tidak tercatat | BELUM TERAMATI — klik tidak memunculkan apa-apa; mungkin hover-only, perlu observasi ulang (coba hover) |
| 17 | Scroll reveal | scroll | Section ("Built for the teams who build the world's best content", Features, Plans, "Built to work with the tools you already love") render sudah utuh saat di-scroll ke tampilan; tidak ada fade/slide yang tertangkap | tidak tercatat | BELUM TERAMATI — tidak tertangkap di observasi live Fase 2 batch 1, 23 Nov 2026 |

- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search, pagination —
  tidak tercatat di landing publik.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu/footer → halaman
terkait; "Log in"/"Sign up" → aplikasi yang di-gate (tidak dimasuki).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
Laporan pihak ketiga (tidak terverifikasi): pada 390px halaman tumbuh menjadi ~15.500px.

## 11. YANG TIDAK ADA
Tidak ada quote pelanggan verbatim di homepage; tidak ada tombol CTA hero yang terverifikasi;
tidak ada promo bar dengan teks terverifikasi; tidak ada closing CTA dengan copy terverifikasi;
tidak ada tombol CTA kartu pricing yang terverifikasi; tidak ada form, kolom pencarian, keranjang,
checkout, popup, modal, banner cookie, newsletter, pemutar video/audio yang berfungsi, atau
toggle gelap/terang. Aplikasi di balik login tidak dibangun.
Penyimpangan sadar dari generation prompt format lama Tole (tambah hero CTA, teks promo bar,
headline closing, kartu quote generik, animasi, sticky "See plans") TIDAK diterapkan — aturan
Moy melarang menambah/mengarang.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Fase 0: "Video, photo, and design files move faster from shoot to final cut when the whole team reviews in one place." vs Tole: "Upload creative files, manage projects, assign tasks, get precise feedback, and share your work — all in one easy-to-use platform built for creatives." Build mengikuti Fase 0; perlu observasi ulang.
- STATISTIK "2.9x faster" (Pfeiffer Report): dicatat Fase 0; kalimat lengkap dan posisi TIDAK terekam — tidak dibangun; perlu observasi ulang.
- Promo bar: dilaporkan pihak ketiga; teks dan keberadaan TIDAK terverifikasi — tidak dibangun.
- Tombol CTA hero, logo strip, closing CTA, tombol kartu pricing, sub-line jargon pricing: tidak terekam — tidak dibangun; perlu observasi ulang.
- Isi /pricing dan /features/workflow-management selain H1 + paragraf pertama: tidak terekam terpisah — isi dipakai ulang dari homepage; perlu observasi ulang.
- Isi kolom Follow footer, baris copyright, URL tautan footer, isi dropdown nav, perilaku header saat scroll: tidak tercatat.
- Customer stories: tidak terekam; hanya heading + screenshot mobile phone yang terekam.
- KONFLIK HERO VIDEO (observasi live Fase 2 batch 1, 23 Nov 2026): klaim hero video DIBANTAH — tidak ada elemen video di halaman live; hero adalah gradient gelap statis + gambar product-UI statis, tidak berubah selama 5 detik. Penanda media hero di replika yang mengimplikasikan video perlu diperbaiki (lihat laporan beda).
- Video hero: tidak terputar saat Fase 0; isi tidak terverifikasi. Screenshot interface: isi persis tidak terekam — stand-in.
- Semua hex dan nama font — third-party reported, bukan dari metrikpress.example.
- Duplikasi "Precise feedback"/"Enhanced reviews" di fetch Tole: kemungkinan carousel/tab — tidak terverifikasi.
- Animasi/hover/scroll, loader/preloader, title tag: tidak tercatat/teramati.
- Layout tablet/mobile — belum terverifikasi. Aplikasi di balik login — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai panel stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (frame-io/index.html).
- Halaman /pricing: H1 + paragraf pertama + empat kartu plan (frame-io/pricing.html).
- Halaman /features/workflow-management: H1 + paragraf pertama + tiga sub-fitur workflow
  (frame-io/workflow-management.html).
- Halaman lain (Blog, Help Center, halaman produk/integrasi, halaman Solutions, dll.): TIDAK
  dibangun pada pass ini (isi tidak tercatat); tautan ke halaman tersebut memakai href "#"
  dengan komentar penjelas.
- Halaman login/signup: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai panel stand-in gelap, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-frame-io-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-frame-io-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-frame-io-final.md` — file ini.
4. Replika hasil build: `frame-io/index.html`, `frame-io/pricing.html`,
   `frame-io/workflow-management.html`.
