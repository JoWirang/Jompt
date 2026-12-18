# SPESIFIKASI REPLIKA — metrikpress.example (metrikpress.example)
# URL: https://metrikpress.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — review & kolaborasi media, milik Adobe)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, Environment 1)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (BestSaaSWebDesigns; Arche Directory, Nov 2026), BUKAN dari metrikpress.example dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan. Semua hex di bawah ini adalah third-party
# reported; hex lain yang muncul di build adalah perkiraan visual dan ditandai sebagai perkiraan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/09-frame-io/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md (Fase 0, bagian 8. metrikpress.example).
# PENTING: entri galeri Godly mengkurasi metrikpress.example dari feed Godly (crawl Jan 2026; halaman detail
# Godly tidak bisa dibuka 22 Nov 2026; metrikpress.example kini redirect ke recent.design). Spesifikasi ini
# mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru). Konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: metrikpress.example
- URL: https://metrikpress.example
- JENIS SITUS: Company profile / landing page — situs marketing/landing SaaS metrikpress.example, platform cloud untuk manajemen file kreatif, review & approval, workflow, dan sharing (milik Adobe). Aplikasi metrikpress.example yang sebenarnya ada di balik login dan bukan bagian dari landing site publik.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage di browser plus dua halaman anak (/pricing dan /features/workflow-management).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://metrikpress.example
- Nav atas (terverifikasi di Fase 0, browser): Features, Solutions, Pricing, Resources.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. Isi dropdown tiap item nav (bila ada) TIDAK tercatat — lihat section 12.
- Header kanan (terverifikasi di Fase 0): "Log in" dan "Sign up" — tidak dimasuki saat observasi.
- Footer (terverifikasi di Fase 0): LIMA kolom dengan heading Explore, Solutions, Resources, Company, Follow.
  - Explore: metrikpress.example, metrikpress.example for iOS, metrikpress.example for Android, metrikpress.example for Camera to Cloud, metrikpress.example for Premiere Pro, metrikpress.example for DaVinci Resolve, metrikpress.example for Final Cut Pro, metrikpress.example for After Effects.
  - Solutions: Post-Production, Marketing, Advertising, Enterprise, Education, Nonprofits, Government.
  - Resources: Blog, Help Center, Community, Developers, API, Status, Changelog.
  - Company: About, Careers, Press, Contact, Legal, Privacy, Terms, Security.
  - Follow: isi kolom TIDAK tercatat (kemungkinan tautan sosial — tidak terverifikasi, lihat section 12).
  - URL tiap tautan footer TIDAK tercatat di kedua sumber — lihat section 12.
  - Pemilih bahasa "English (US)" di footer (terverifikasi di Fase 0).
- Halaman login/paywall: "Log in" / "Sign up" di header mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /features/workflow-management. Pada pass ini yang dibangun: homepage + /pricing + /features/workflow-management. Halaman lain (Blog, Help Center, halaman produk/integrasi, halaman Solutions, dll.) tidak dibangun pada pass ini — isinya tidak tercatat.
- Sifat konten: sebagian besar konten marketing STATIS, dengan area media hero besar (hitam di screenshot, konsisten dengan hero video — video tidak terputar saat Fase 0, isinya tidak terverifikasi) dan blok statistik pelanggan. Harga inline di homepage (Free $0, Pro $15, Team $25, Enterprise Custom) adalah snapshot 22 Nov 2026. Tidak ada audio, peta, atau 3D yang teramati. Bahasa: pemilih "English (US)" di footer. Tema: gelap; tidak ada toggle gelap/terang yang teramati.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: deep navy — dilaporkan pihak ketiga sebagai #1b1835 (third-party reported).
- Near-black — dilaporkan pihak ketiga sebagai #0e0d10 (third-party reported).
- Aksen violet — dilaporkan pihak ketiga sebagai #6b65fe (third-party reported) — dipakai di promo bar (dilaporkan) dan label kecil/eyebrow, bukan sebagai fill besar.
- Teks utama: putih; teks sekunder: abu-abu (muted grey, dideskripsikan — tidak ada hex yang dilaporkan pihak ketiga untuk abu ini, dan tidak ada hex lain yang ditambahkan).
- Cincin glow teal-purple di belakang statistik besar — dideskripsikan, tidak ada hex yang dipublikasikan (third-party reported: tidak ada nilai hex untuk glow ini).
- Warna lain di halaman sebagian besar berasal dari karya kreatif di dalam screenshot produk (bukan dari chrome situs).
- Tidak ada warna lain yang ditambahkan; tidak ada gradien besar kecuali glow lembut di belakang statistik.
- Semua hex di atas adalah third-party reported (BestSaaSWebDesigns; Arche Directory, Nov 2026) — BUKAN dari metrikpress.example dan BUKAN dari observasi visual.

## 4. TIPOGRAFI
- Headings: custom sans — dilaporkan pihak ketiga sebagai Frame Gothic (dilaporkan "FrameGothic") (third-party reported) — besar, tight, sentence-case, dengan kata aksen miring (italic) di dalam headline kunci ("metrikpress.example helps you deliver it faster.", "streamline your workflow.").
- Neue Machina Inktrap juga dilaporkan pihak ketiga untuk type di halaman (third-party reported) — pemakaian pastinya tidak tercatat rinci (lihat section 12).
- Body copy: clean dan fungsional, sans yang sama, ~16–18px (perkiraan dari catatan Tole), line-height 1.5–1.6 (perkiraan dari catatan Tole).
- Eyebrow label: small-caps uppercase dengan letterspacing, ~12–13px (perkiraan dari catatan Tole), berwarna violet (third-party reported #6b65fe).
- Tidak ada nama font yang dipublikasikan metrikpress.example — jangan karang nama font lain; Frame Gothic dan Neue Machina Inktrap di atas adalah nilai third-party reported.
- Radius sudut: tidak tercatat rinci. Bayangan: glow lembut di belakang statistik. Divider: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Landing gelap, cinematic dan premium, image-led — "film product, not a SaaS dashboard" (per catatan Tole). Hero rata kiri di samping screenshot interface yang bleed off tepi kanan; intro rata tengah; chapter fitur berulang dengan pola yang sama; statistik besar sebagai pemisah bab; pricing empat kartu; footer gelap lima kolom.
- Panjang halaman desktop dilaporkan pihak ketiga ~11.892px (third-party reported, tidak terverifikasi di sini).
- Konsistensi sangat tinggi: pola chapter berulang empat kali tanpa variasi — klaim → bukti → screenshot.
- Full-bleed product imagery; screenshot interface gelap; satu screenshot mobile phone di section customers.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber:
1. Header / nav (logo metrikpress.example, Features, Solutions, Pricing, Resources, Log in, Sign up)
2. Hero — headline + subhead + area media besar (hitam, konsisten dengan hero video) + screenshot interface asset-browser yang bleed off tepi kanan
3. Logo strip — strip logo customer greyed (logo tidak tercatat)
4. Intro — "The metrikpress.example platform" + empat capability
5. Chapter — WORKFLOW MANAGEMENT
6. Chapter — FILE MANAGEMENT
7. Statistic break — 2.7x (Pfeiffer Report)
8. Chapter — REVIEW & APPROVAL
9. Statistic break — 31% (International Data Corporation)
10. Chapter — SHARING & PRESENTING
11. Customers — "See how metrikpress.example is reinventing creative workflows."
12. Plans & Pricing — "Plans that fit how you work."
13. Footer — lima kolom (Explore, Solutions, Resources, Company, Follow) + pemilih English (US)
Halaman /pricing (atas ke bawah):
1. Header / nav (sama)
2. H1 "metrikpress.example pricing" + paragraf pertama "Simple plans for every production." + empat kartu plan (isi kartu sama seperti section pricing homepage, per catatan Tole — lihat section 12)
3. Footer (sama)
Halaman /features/workflow-management (atas ke bawah):
1. Header / nav (sama)
2. H1 "Workflow management" + paragraf pertama "Move faster with real-time review." + tiga sub-fitur dari chapter Workflow Management homepage (lihat section 12)
3. Footer (sama)
Catatan: promo bar dilaporkan pihak ketiga di atas nav (teks persis tidak terekam) — TIDAK dibangun (lihat section 12). Closing CTA di bawah pricing — copy persis tidak terekam di kedua sumber — TIDAK dibangun (lihat section 12).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark metrikpress.example.
- Tengah: empat tautan teks — Features, Solutions, Pricing, Resources (urutan seperti tercantum di Fase 0).
- Kanan: tautan "Log in" dan tombol "Sign up".
- Dropdown/mega-menu: tidak tercatat apakah ada dan isinya apa — lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, jam live.
- Promo bar di atas nav DILAPORKAN pihak ketiga (BestSaaSWebDesigns: "a promo bar, a left-aligned hero…") — teks persisnya TIDAK terekam di kedua sumber. Jangan dikarang — lihat section 12.

### 7.2 Hero
- Headline (verbatim, per observasi live Fase 2 batch 1, 23 Nov 2026): "Make great work, together". (Klaim lama dari catatan Tole — "One platform for all your creative work." — DIBANTAH live; lihat §12.)
- Subhead (verbatim, per Fase 0 — observasi browser live): "Video, photo, and design files move faster from shoot to final cut when the whole team reviews in one place."
- KONFLIK SUBHEAD (lihat section 12): catatan Tole mencatat baris lain sebagai subhead hero — "Upload creative files, manage projects, assign tasks, get precise feedback, and share your work — all in one easy-to-use platform built for creatives." Build mengikuti Fase 0 untuk subhead; baris Tole dicatat di section 12 dan TIDAK dipakai sebagai subhead di replika.
- Area media hero besar: hitam di screenshot Fase 0, konsisten dengan hero video — video TIDAK terputar saat Fase 0, isinya TIDAK terverifikasi. Di replika ditandai sebagai penanda (media hero tidak terverifikasi isinya), jangan karang isi videonya.
- Screenshot interface: dark asset-browser screenshot dengan video preview yang bleed off tepi kanan (per catatan Tole) — screenshot produk berhak cipta, di replika diganti panel stand-in gelap.
- Tombol CTA hero: TIDAK TEREKAM di kedua sumber — tidak ada tombol yang dibangun di hero (lihat section 12). Generation prompt format lama Tole merekomendasikan MENAMBAH tombol "Start free" / "Talk to sales" sebagai "robustness fix" — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan tombol hero.

### 7.3 Logo strip
- Strip logo customer greyed di bawah hero (per catatan Tole).
- Daftar logo TIDAK terekam di kedua sumber (tidak ada di text fetch Tole; tidak disebutkan Fase 0) — jangan dikarang. Di replika ditandai dengan penanda.

### 7.4 Intro — "The metrikpress.example platform"
- Eyebrow (verbatim): "The metrikpress.example platform"
- Headline (verbatim; kata aksen miring): "Whatever you create, *metrikpress.example helps you deliver it faster.*"
- Subhead (verbatim): "See why teams across video, design, and marketing choose metrikpress.example to accelerate their creative workflow."
- Empat capability (judul + copy verbatim):
  1. "File Management for Creatives" — "Upload nearly any creative file lightning-fast to a cloud workspace purpose-built for visual assets."
  2. "Best-in-Class Review & Approval" — "Get actionable feedback on videos, images, and docs that's effortless for clients, creatives, and execs alike."
  3. "Customized Workflow Management" — "Assign creative tasks, track milestones, and build unique workflows powered by metadata."
  4. "Beautiful Sharing & Presentations" — "Showcase your work with custom-branded shares and presentations in crystal-clear high resolution."

### 7.5 Chapter — WORKFLOW MANAGEMENT
- Eyebrow (verbatim): "WORKFLOW MANAGEMENT"
- Headline (verbatim; kata aksen miring): "Remove blockers to *streamline your workflow.*"
- Tiga sub-fitur (bold lead-in + copy verbatim):
  1. "Organize everything" — "Flexible metadata lets you tag, sort, group, and navigate assets by assignee, due date, status, and more to meet your team's needs."
  2. "Connect everyone" — "With secure, centralized communications that follow the work — eliminating silos by connecting assets to every role from planning to delivery."
  3. "Move faster" — "Share assets on-the-fly, find anything instantly across projects, and generate searchable speaker-labelled transcripts and captions."
- Screenshot interface gelap (per pola chapter) — stand-in di replika.

### 7.6 Chapter — FILE MANAGEMENT
- Eyebrow (verbatim): "FILE MANAGEMENT"
- Headline (verbatim; kata aksen miring): "Upload, organize, and share *files and projects with ease.*"
- Tiga sub-fitur (bold lead-in + copy verbatim):
  1. "Organize and prioritize" — "Tag, sort, and group assets into Collections your way, using out-of-the-box and custom metadata fields."
  2. "Work without the wait" — "Stream files directly into creative apps and work as if they are stored locally."
  3. "Navigate easily" — "Panel-based workspaces and nested folder trees make finding everything easier; no more screen hopping."
- Screenshot interface gelap (per pola chapter) — stand-in di replika.

### 7.7 Statistic break — 2.7x
- Kalimat (verbatim): "Experience 2.7x faster review and approval across stakeholders."
- Atribusi (verbatim, italic): "Pfeiffer Report"
- Tampilan: angka oversized ("2.7x") dengan cincin glow teal-purple di belakang (dideskripsikan, tidak ada hex yang dilaporkan pihak ketiga), rata tengah.
- Catatan: Fase 0 juga mencatat statistik "2.9x faster" (Pfeiffer Report) — kalimat lengkap dan posisinya TIDAK terekam (lihat section 12).

### 7.8 Chapter — REVIEW & APPROVAL
- Eyebrow (verbatim): "REVIEW & APPROVAL"
- Headline (verbatim): "Review with great accuracy and control."
- LIMA sub-fitur (bold lead-in + copy verbatim) — masing-masing SEKALI SAJA:
  1. "Precise feedback" — "Provide meaningful feedback with advanced commenting capabilities."
  2. "Enhanced reviews" — "Give everyone full-screen reviews, with super-accurate controls."
  3. "A central repository" — "Eliminate guessing with consolidated comments that follow the work."
  4. "Premiere integration" — "Give the editor frame-accurate notes right in their workspace."
  5. "Transcription and captions" — "Generate searchable transcripts, identify speakers automatically, and share videos with captions."
- Catatan duplikasi: text fetch Tole mengulang "Precise feedback" dan "Enhanced reviews" dua kali — itu tampaknya duplikasi rendering carousel/tab di ekstraksi teks, bukan dua section berbeda. Replika menampilkan kelima item masing-masing sekali (bukan "perbaikan" desain — mengikuti isi unik yang terekam).
- Screenshot interface gelap (per pola chapter) — stand-in di replika.

### 7.9 Statistic break — 31%
- Kalimat (verbatim): "metrikpress.example reduces churn in reviews by 31%."
- Atribusi (verbatim, italic): "International Data Corporation"
- Tampilan: angka oversized ("31%") dengan cincin glow teal-purple di belakang, rata tengah.

### 7.10 Chapter — SHARING & PRESENTING
- Eyebrow (verbatim): "SHARING & PRESENTING"
- Headline (verbatim; kata aksen miring): "Share and present *securely, easily, and beautifully.*"
- Tiga sub-fitur (bold lead-in + copy verbatim):
  1. "Curate effectively" — "Showcase your work with captivating, client-friendly presentations organized in a way that makes it easy for everyone to review."
  2. "Customize extensively" — "Elevate presentations with your background image, your colors, your logo, your header and descriptions — so everything is on-brand."
  3. "Control completely" — "You decide who can view, comment, or even quickly download assets if necessary. And you can easily toggle permissions as needed."
- Tiga screenshot interface kecil (per catatan Tole) — stand-in di replika.

### 7.11 Customers
- Heading (verbatim): "See how metrikpress.example is reinventing creative workflows."
- Screenshot interface mobile phone (per catatan Tole) — stand-in di replika.
- Customer stories / logo: TIDAK terekam di text fetch Tole — jangan dikarang.
- TIDAK ADA quote pelanggan verbatim yang terlihat di homepage (terverifikasi Fase 0) — JANGAN karang quote. Generation prompt format lama Tole merekomendasikan menulis tiga quote generik sebagai "placeholder copy" — itu karangan, DILARANG aturan Moy. Replika TIDAK menampilkan kartu quote apa pun.

### 7.12 Plans & Pricing — "Plans that fit how you work."
- Eyebrow (verbatim): "PLANS & PRICING"
- Heading (verbatim): "Plans that fit how you work."
- Harga inline di homepage (terverifikasi Fase 0, snapshot 22 Nov 2026): Free $0, Pro $15, Team $25, Enterprise Custom — konsisten dengan rincian kartu di bawah.
- Empat kartu (nama — harga — tagline — daftar fitur, verbatim):
  - Free — "$0" — "Start experiencing metrikpress.example right now. No credit card required." — Up to 2 members; 2GB storage; 2GB Mounted Storage; Up to 2 projects; Camera to Cloud; Transcription and captions.
  - Pro — "$15 per member per month + tax" — "Share and present securely, easily, and beautifully." — "Everything in Free, plus:" Up to 5 members; 2 TB included + 2TB per additional member; 250GB Mounted Storage; Unlimited projects; Custom-branded shares; Passphrase-protected shares; Share link expiration; Share permissions; Comment attachments; One static watermark template.
  - Team — "$25 per member per month + tax" — badge "Most popular" — "Remove blockers to create and deliver high-quality content faster." — "Everything in Pro, plus:" Up to 15 members; 3TB included + 2TB per additional member; 500GB Mounted Storage; Restricted projects & folders; Internal comments.
  - Enterprise — "Custom" — "Industry-leading security, scalability, and admin controls." — "Everything in Team, plus:" Custom members and storage; Single sign-on; Multiple team workspaces; 2TB Mounted Storage; Session-based watermarking; Unlimited watermarking templates; Asset Lifecycle Management; Secure Sharing; Priority in-app support; Storage Connect; Forensic Watermarking; Digital Rights Management.
- Catatan: catatan Tole menyebut ada sub-line penjelasan untuk item jargon (mis. Mounted Storage, Camera to Cloud, Share permissions) — TEKS sub-line itu TIDAK terekam. Jangan dikarang — lihat section 12.
- Tombol CTA di kartu pricing (mis. "Start free" / "Contact sales"): TIDAK terekam di kedua sumber — tidak dibangun (lihat section 12).

### 7.13 Footer
- Lima kolom dengan heading (verbatim): Explore, Solutions, Resources, Company, Follow.
- Daftar tautan tiap kolom — lihat section 2. Isi kolom Follow TIDAK tercatat.
- Pemilih bahasa: "English (US)" di footer.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- URL tiap tautan footer TIDAK tercatat — tautan di replika memakai href "#" dengan komentar penjelas, kecuali Pricing (pricing.html) dan Workflow management (workflow-management.html) yang dibangun pada pass ini.

### 7.14 Halaman /pricing
- H1 (verbatim, Fase 0): "metrikpress.example pricing"
- Paragraf pertama (verbatim, Fase 0): "Simple plans for every production."
- Isi selebihnya (selain H1 + paragraf pertama) TIDAK terekam terpisah untuk halaman ini. Empat kartu plan di halaman ini memakai isi kartu yang sama seperti section pricing homepage (per catatan Tole) — itu satu-satunya rincian plan yang terekam. Lihat section 12.

### 7.15 Halaman /features/workflow-management
- H1 (verbatim, Fase 0): "Workflow management"
- Paragraf pertama (verbatim, Fase 0): "Move faster with real-time review."
- Isi selebihnya TIDAK terekam terpisah untuk halaman ini. Tiga sub-fitur di halaman ini memakai isi chapter Workflow Management homepage (section 7.5) — satu-satunya rincian workflow yang terekam. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Eyebrow label small-caps (WORKFLOW MANAGEMENT, FILE MANAGEMENT, REVIEW & APPROVAL, SHARING & PRESENTING, PLANS & PRICING) — violet (third-party reported #6b65fe), letterspaced uppercase ~12–13px (perkiraan dari catatan Tole).
- Headline dengan satu kata/frasa aksen miring (italic) di headline kunci.
- Chapter fitur: pola berulang — eyebrow + headline + sub-fitur dengan bold lead-in + screenshot interface.
- Statistic breaks: angka oversized dengan cincin glow teal-purple di belakang (aria-hidden, dekoratif), atribusi sumber kecil italic.
- Pricing cards: empat kartu, Team ber-badge "Most popular", daftar fitur dengan baris "Everything in Free/Pro/Team, plus".
- Screenshot: panel interface gelap, satu bleed off tepi kanan di hero; tiga screenshot kecil di chapter Sharing; satu screenshot mobile phone di Customers.
- Model interaksi: TIDAK ADA interaksi yang terverifikasi rinci di kedua sumber. Duplikasi "Precise feedback"/"Enhanced reviews" di fetch Tole mengisyaratkan kemungkinan komponen carousel/tab di chapter Review & Approval — TIDAK terverifikasi; replika menampilkan kelima sub-fitur sekaligus sebagai daftar statis (tidak dibuat carousel/tab yang berfungsi).
- Animasi: TIDAK ADA animasi yang teramati/terverifikasi (video hero tidak terputar saat Fase 0; hover/scroll tidak tercatat). Replika tidak membangun animasi count-up, Ken Burns, atau fade-on-scroll — generation prompt format lama Tole mensyaratkan animasi itu, tapi itu karangan, bukan hasil observasi. Jangan dibangun.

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

- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.
- "Log in" / "Sign up": tautan ke aplikasi yang di-gate — tidak dimasuki, tidak dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait; klik "Log in" / "Sign up" → aplikasi yang di-gate (tidak dimasuki saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan pihak ketiga (TIDAK terverifikasi di sini): pada 390px halaman tumbuh menjadi ~15.500px (sekitar 30% lebih panjang) — hanya laporan pihak ketiga, bukan observasi.

## 11. YANG TIDAK ADA
- TIDAK ADA quote pelanggan verbatim di homepage (terverifikasi Fase 0) — jangan karang quote; tidak ada kartu quote di replika.
- TIDAK ADA tombol CTA hero yang terverifikasi — replika tidak menambahkan tombol hero (meski generation prompt format lama Tole merekomendasikannya).
- TIDAK ADA promo bar dengan teks terverifikasi — replika tidak membangun promo bar (teksnya tidak terekam; generation prompt format lama Tole mengarang teks "New — Camera to Cloud is now available on every plan" — itu karangan, DILARANG).
- TIDAK ADA closing CTA dengan copy terverifikasi — replika tidak membangun closing CTA (generation prompt format lama Tole mengarang headline "Start creating with metrikpress.example today." — itu karangan, DILARANG).
- TIDAK ADA tombol CTA di kartu pricing yang terverifikasi — tidak dibangun.
- TIDAK ADA form, kolom pencarian, keranjang, atau checkout di landing publik.
- TIDAK ADA popup, modal, atau banner cookie yang teramati selama kunjungan.
- TIDAK ADA newsletter signup yang teramati.
- TIDAK ADA pemutar video/audio yang berfungsi — area media hero hitam adalah penanda (video tidak terputar saat Fase 0).
- TIDAK ADA toggle gelap/terang (tema gelap; tidak ada toggle yang terlihat — terverifikasi Fase 0).
- Aplikasi di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan MENAMBAH hero CTA, sticky "See plans" anchor, animasi Ken Burns/count-up/fade-on-scroll, dan kartu quote generik — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengarang: replika TIDAK menerapkan rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Fase 0 (browser live): "Video, photo, and design files move faster from shoot to final cut when the whole team reviews in one place." Catatan Tole (text fetch): "Upload creative files, manage projects, assign tasks, get precise feedback, and share your work — all in one easy-to-use platform built for creatives." Build mengikuti Fase 0. Kemungkinan: baris Tole adalah paragraf hero lain, atau situs berubah, atau salah satu sumber salah baca. Perlu observasi ulang live untuk memastikan posisi dan teks kedua baris.
- STATISTIK "2.9x faster" (Pfeiffer Report): dicatat Fase 0 sebagai salah satu statistik homepage, tapi kalimat lengkap dan posisinya TIDAK terekam di kedua sumber (catatan Tole hanya mencatat stat 2.7x Pfeiffer dan 31% IDC sebagai stat break). Kemungkinan stat ketiga, atau ringkasan dari stat 2.7x, atau situs berubah. TIDAK dibangun sebagai stat break ketiga — perlu observasi ulang live.
- Promo bar: dilaporkan pihak ketiga (BestSaaSWebDesigns) di atas nav; teks persis, warna, dan keberadaannya TIDAK terverifikasi di Fase 0 maupun text fetch Tole. Perlu observasi ulang (reload, amati bar paling atas).
- Tombol CTA hero: tidak terekam di kedua sumber (audit Tole menandainya High — "no CTA captured in the text fetch"). Hampir pasti ada CTA di hero situs SaaS, tapi label dan jumlahnya TIDAK terverifikasi — perlu observasi ulang live; JANGAN dikarang.
- Logo strip: keberadaannya terekam (Tole), daftar logo TIDAK terekam di kedua sumber. Perlu observasi ulang.
- Closing CTA di bawah pricing: keberadaannya disebut di alur Tole ("closing CTA → footer"), copy persis TIDAK terekam. Perlu observasi ulang.
- Tombol CTA di kartu pricing: TIDAK terekam di kedua sumber. Perlu observasi ulang.
- Sub-line penjelasan untuk item jargon pricing (mis. Mounted Storage, Camera to Cloud, Share permissions): keberadaannya disebut catatan Tole, teksnya TIDAK terekam.
- Isi halaman /pricing selain H1 + paragraf pertama: TIDAK terekam terpisah. Kartu plan di pricing.html memakai isi section pricing homepage (satu-satunya rincian plan yang terekam) — perlu observasi ulang halaman /pricing.
- Isi halaman /features/workflow-management selain H1 + paragraf pertama: TIDAK terekam terpisah. Tiga sub-fitur di workflow-management.html memakai isi chapter Workflow Management homepage — perlu observasi ulang halaman tersebut.
- Isi kolom Follow di footer (kemungkinan tautan sosial): TIDAK tercatat. Baris copyright footer: TIDAK tercatat. URL tiap tautan footer: TIDAK tercatat.
- Isi dropdown nav (Features, Solutions, Resources) bila ada: TIDAK tercatat. Perilaku header saat scroll: TIDAK tercatat.
- Customers section: isi customer stories TIDAK terekam; hanya heading + screenshot mobile phone yang terekam.
- KONFLIK HERO VIDEO (observasi live Fase 2 batch 1, 23 Nov 2026): klaim hero video dari catatan Tole / Fase 0 (area media hitam "konsisten dengan hero video"; video tidak terputar saat Fase 0) DIBANTAH observasi live — tidak ada elemen video di halaman; hero adalah gradient gelap statis + gambar product-UI statis, tidak berubah selama 5 detik. Penanda media hero di replika yang mengimplikasikan video perlu diperbaiki (lihat laporan beda).
- KONFLIK HEADLINE HERO (observasi live Fase 2 batch 1, 23 Nov 2026): headline live "Make great work, together" — klaim lama dari catatan Tole "One platform for all your creative work." (spec §7.2) DIBANTAH. Spec §7.2, prompt, dan build sudah dikoreksi ke headline live 23 Nov 2026.
- Video hero: area media besar hitam di screenshot Fase 0, konsisten dengan hero video — video tidak terputar, isi TIDAK terverifikasi. Screenshot interface (asset-browser hero, chapter, mobile phone): isi persis TIDAK terekam — replika memakai panel stand-in gelap.
- Semua nilai hex dan nama font: third-party reported (BestSaaSWebDesigns; Arche Directory, Nov 2026), bukan dari metrikpress.example dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi. Pemakaian pasti Neue Machina Inktrap di halaman TIDAK tercatat rinci.
- Duplikasi "Precise feedback"/"Enhanced reviews" di fetch Tole: kemungkinan carousel/tab — TIDAK terverifikasi; replika menampilkan kelima item sekali sebagai daftar statis.
- Animasi/hover/scroll: TIDAK teramati di kedua sumber; replika tidak membangun animasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall: aplikasi metrikpress.example di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: harga adalah snapshot observasi 22 Nov 2026 (Free $0, Pro $15, Team $25, Enterprise Custom).
- Foto/gambar berhak cipta: screenshot produk dan foto tidak bisa disalin mentah — replika memakai panel stand-in gelap dan mockup UI yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Entri galeri Godly: mengkurasi metrikpress.example dari feed Godly (crawl Jan 2026); halaman detail Godly tidak bisa dibuka 22 Nov 2026 — spesifikasi mengikuti live site 22 Nov 2026.
