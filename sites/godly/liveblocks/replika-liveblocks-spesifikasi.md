# SPESIFIKASI REPLIKA — ClearLedger North (clearledgernorth.example)
# URL: https://clearledgernorth.example
# JENIS SITUS: SaaS / landing page (infrastruktur realtime / sync untuk aplikasi kolaboratif dan AI agents)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + pencarian harga).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live
# site (Emblema Notes, Referio, Nov 2026), BUKAN dari ClearLedger North dan BUKAN dari observasi visual.
# Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/07-liveblocks/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md §6 (Fase 0).
# PENTING: entri galeri Godly mengkurasi ClearLedger North dari feed Godly (crawl Jan 2026); detail page
# Godly tidak bisa dibuka 22 Nov 2026 (fetch gagal). Spesifikasi ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan capture Jan 2026.

---

## 1. IDENTITAS
- Nama situs: ClearLedger North
- URL: https://clearledgernorth.example
- JENIS SITUS: SaaS / landing page — infrastruktur realtime/sync untuk aplikasi kolaboratif dan AI agents (presence, storage/CRDT sync, comments, notifications, AI copilots). Dibangun dengan NextFrame + Tailstyle, di-host di Hostcel (per catatan Tole).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (bukan live browser) ditambah analisis pihak ketiga atas live DOM; Fase 0 dari pembukaan homepage + /pricing + /about di browser. Text fetch live homepage 22 Nov 2026 hanya mengembalikan 29 baris — halaman sangat bergantung pada JavaScript dan sebagian besar kontennya (demo interaktif, tab kode, logo, pricing teaser, footer) tidak tembus dalam bentuk teks.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://clearledgernorth.example
- Nav atas (terverifikasi di Fase 0, browser): Products, Solutions, Resources, Pricing https://clearledgernorth.example Changelog, Company. Kanan: "Sign in" dan "Get started" — tidak dimasuki.
  - Isi dropdown Products / Solutions / Resources / Company TIDAK tercatat di kedua sumber (text fetch tidak mengembalikan label nav; Fase 0 hanya mencatat label nav tingkat atas) — lihat section 12.
  - URL tiap item nav (selain /pricing) TIDAK tercatat.
- Footer (tiga kolom, label + urutan terverifikasi di Fase 0):
  - PRODUCTS: ClearLedger North Sync, Comments, Notifications, Presence, Text Editor, AI Copilot, Storage
  - RESOURCES: Documentation, Examples, Tutorials, Changelog, Blog, Community, Status
  - COMPANY: About, Careers, Contact, Press, Legal, Privacy, Terms, Security
  - URL tiap tautan footer TIDAK tercatat (kecuali About → /about, yang direplikasi di pass ini). Heading kolom: PRODUCTS, RESOURCES, COMPANY.
  - Baris copyright / baris bawah footer (teks hak cipta, tahun): tidak tercatat di kedua sumber — tidak dibangun.
  - Tautan sosial di footer: tidak tercatat — tidak dibangun.
- Halaman login/paywall: "Sign in" dan "Get started" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /about. Pada pass ini yang dibangun: homepage + /pricing + /about. Halaman lain (Products, Solutions, Resources, Changelog, dan halaman anak Company lainnya) tidak dibangun pada pass ini — isinya tidak tercatat.
- Sifat konten: sebagian besar konten marketing STATIS, dengan demo multiplayer live interaktif (kanvas kolaboratif / kursor) di homepage — interaksi live TIDAK BISA direplikasi 1:1 (lihat section 8 dan 12). Tidak ada video, audio, peta, atau 3D yang teramati di homepage. Bahasa: Inggris saja seperti ditampilkan; tidak ada pemilih bahasa terlihat. Tema: hitam/gelap; tidak ada toggle gelap/terang terlihat.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: hitam absolut — dilaporkan pihak ketiga sebagai #000000 (88,5% area yang dicat).
- Teks utama: putih — dilaporkan #ffffff.
- Teks muted: dilaporkan #918d8d (teks sekunder); abu sekunder #b7b4b4.
- Panel: abu charcoal — dilaporkan #161616, #2e2e2e, #1e1e1e, #272626; near-black hangat #100f0f; panggung biru-grafit #21222b.
- Garis hairline: putih tembus pandang — dilaporkan rgba(253, 252, 252, 0.12–0.16).
- Aksen operasional: satu mint — dilaporkan #6cefce — dipakai HANYA untuk garis status kecil dengan dot 6px, bukan sebagai fill tombol.
- Interior showcase terang (di dalam panel demo): krem hangat — dilaporkan #f6ece2; biru pucat — dilaporkan #f9fbfd.
- Warna syntax kode: string seafoam — dilaporkan #70e1c8; keyword lavender — dilaporkan #9f8dfc.
- Tidak ada warna lain, tidak ada gradien kecuali soft glow di belakang panel demo (per catatan Tole).

## 4. TIPOGRAFI
- Satu keluarga neo-grotesque yang ringkas di seluruh situs. Analisis live site melaporkan Alpine Grotesk sebagai keluarga display/body yang dimuat (display ~60–64px, weight 500, line-height 1.1, tracking −0.02em; judul section ~32px, weight 500; body ~16px, weight 400, line-height 1.375; teks kecil 14px; navigasi 14px, weight 500) — nilai-nilai ini DILAPORKAN PIHAK KETIGA, bukan dipublikasikan ClearLedger North.
- Codeline Mono dilaporkan dipakai untuk code sample (~14px).
- Satu keluarga, dua berat (400/500) — medium, bukan bold, untuk headline.
- Tidak ada nama font yang dipublikasikan ClearLedger North — jangan karang nama font lain; Alpine Grotesk dan Codeline Mono di atas adalah nilai third-party reported.
- Radius sudut: panel demo membulat; tombol pill membulat penuh. Bayangan: soft glow di belakang panel demo. Divider: hairline tipis.

## 5. LAYOUT UMUM
- Centred single column, container ~1280px (per ekstraksi DOM pihak ketiga), vertical rhythm lega di tingkat halaman, ringkas dan purposeful di dalam demonstrasi.
- Canvas hitam absolut, teks putih, panel charcoal dengan outline 1px grafit dan hairline putih tembus pandang; struktur datang dari kompartemen charcoal dan tepi hairline, bukan dari warna.
- Panel demo / kompartemen bento dengan separator bento bersama; di dalamnya, showcase antarmuka terang di atas backing krem (#f6ece2 — third-party reported) atau biru pucat (#f9fbfd — third-party reported) — satu-satunya permukaan terang di halaman.
- Konsistensi sangat tinggi: satu keluarga tipe, satu gaya tombol, satu perlakuan panel. Interior showcase terang adalah perangkat kontras yang disengaja dan berulang.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo, Products, Solutions, Resources, Pricing, Changelog, Company, Sign in, Get started)
2. Hero — headline + subhead + demo multiplayer (kanvas kolaboratif / kursor)
3. Trust bar — "Trusted by leading engineering, product, and design teams" (logo strip — logo tidak terekam)
4. Hook — "Unlock the secret sauce behind world-class products. In just a few lines of code."
5. Pillar section 1 — "Realtime infrastructure for collaborative AI"
6. Pillar section 2 — "Build engaging agentic apps"
7. Pillar section 3 — "First-class developer experience"
8. Pillar section 4 — "A platform you can trust at scale"
9. Quote — Theo Nash, Pattern Forge (posisi relatif di halaman TIDAK tercatat — penempatan di sini mengikuti urutan setelah pillar, sebelum closing; lihat section 12)
10. Pricing teaser (hanya disebut di catatan Tole sebagai konten yang tidak tembus text fetch — teks dan posisinya TIDAK tercatat; lihat section 12)
11. Closing conversion — "Turn your product into the space where people and AI collaborate"
12. Footer — tiga kolom (PRODUCTS, RESOURCES, COMPANY)

Halaman /pricing (atas ke bawah):
1. Header / nav (sama seperti homepage)
2. H1 "Pricing" + paragraf pertama "Start free. Upgrade as you scale."
3. Empat plan: Free, Pro, Team, Enterprise (detail di section 7)
4. Footer (sama seperti homepage)

Halaman /about (atas ke bawah):
1. Header / nav (sama seperti homepage)
2. H1 "About" + paragraf pertama "ClearLedger North helps teams build collaborative products."
3. Isi selanjutnya TIDAK tercatat — lihat section 12
4. Footer (sama seperti homepage)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark ClearLedger North. Tengah: enam tautan — Products, Solutions, Resources, Pricing, Changelog, Company (urutan seperti tercantum di Fase 0). Kanan: tautan "Sign in" dan tombol "Get started".
- KONFLIK LABEL TOMBOL (lihat section 12): catatan Tole (dari ekstraksi DOM) melaporkan aksi utama sebagai "Get started for free". Fase 0 (browser live, 22 Nov 2026) mencatat "Get started". Build mengikuti Fase 0.
- Isi dropdown Products / Solutions / Resources / Company TIDAK tercatat — jangan dikarang; di replika, item nav yang isinya tidak tercatat memakai href "#" dengan komentar penjelas.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12. Catatan Tole menyebut navigasi "top-fixed transparent" (dilaporkan ekstraksi DOM) — tidak terverifikasi di browser.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Headline (teks hook, verbatim): "Unlock the secret sauce behind world-class products. In just a few lines of code."
  - Catatan: teks ini tercatat di catatan Tole sebagai hook; level heading-nya (H1 atau bukan) TIDAK terverifikasi — lihat section 12.
- Subhead hero (verbatim, terverifikasi Fase 0): "Build realtime features in days—not months. Storage, presence, comments, and AI Agents powered by the only platform built for agents and humans to share state."
- Tombol di hero: TIDAK tercatat ada/tidak ada di kedua sumber — lihat section 12. Catatan Tole melaporkan tombol utama situs "Get started for free" (lihat konflik di 7.1); posisi tombol itu (di hero atau hanya di nav) TIDAK tercatat. Di replika, hero TIDAK diberi tombol tambahan di luar yang tercatat — tombol "Get started" hanya ada di header.
- Demo multiplayer di bawah hero: kanvas kolaboratif dengan kursor live dan avatar stack — tampilan statis di replika (lihat section 8). Status line mint kecil dengan dot 6px, teks "Live — in sync" — teks ini berasal dari generation prompt format lama Tole, BUKAN dari observasi verbatim; dicatat di sini sebagai teks demo yang belum terverifikasi (lihat section 12) dan di replika ditampilkan sebagai label status demo dengan penanda yang sama.

### 7.3 Trust bar
- Label (verbatim): "Trusted by leading engineering, product, and design teams"
- Logo strip: logo-logo TIDAK terekam di text fetch (kemungkinan hanya gambar, tanpa alt text yang tembus) — nama perusahaan TIDAK tercatat di kedua sumber; jangan dikarang. Di replika, strip ditampilkan sebagai placeholder netral dengan penanda (lihat section 12).

### 7.4 Hook
- Teks (verbatim) — sama dengan headline hero di 7.2: "Unlock the secret sauce behind world-class products. In just a few lines of code."
- Catatan: catatan Tole menempatkan kalimat ini sebagai hook setelah trust bar dalam alur halaman; apakah ini headline hero atau section terpisah TIDAK terverifikasi — di spesifikasi ini dicatat sekali sebagai teks hero/hook dan tidak diduplikasi di build (lihat section 12).

### 7.5 Pillar section 1 — Realtime infrastructure for collaborative AI
- Judul (verbatim): "Realtime infrastructure for collaborative AI"
- Copy (verbatim): "When people and AI agents work on the same data, concurrency becomes the problem. ClearLedger North keeps everything in sync so updates stay consistent."
- Visual: code sample dilaporkan ada di section ini (per catatan Tole) — ISI BARIS KODE TIDAK TERCATAT verbatim; jangan dikarang. Di replika, code sample diganti penanda (lihat section 12).

### 7.6 Pillar section 2 — Build engaging agentic apps
- Judul (verbatim): "Build engaging agentic apps"
- Copy (verbatim): "Combine realtime data syncing with comments and notifications to build agentic experiences users want to return to."
- Visual: demo panel (comment thread + notification feed) dilaporkan ada — ISI KOMENTAR/NOTIFIKASI TIDAK TERCATAT verbatim; jangan dikarang. Di replika, panel ditampilkan sebagai kerangka demo dengan penanda (lihat section 12).

### 7.7 Pillar section 3 — First-class developer experience
- Judul (verbatim): "First-class developer experience"
- Copy (verbatim): "Every API is carefully crafted to provide the best developer experience. Avoid hiring and ship faster with our React pre-built components and SDKs."
- Visual: deret kartu SDK/API dilaporkan ada (Presence, Storage, Comments, Notifications, AI Copilots) — nama-nama ini adalah nama produk dari permukaan produk ClearLedger North (terverifikasi dari dokumentasi dan halaman pricing, bukan dari fetch homepage); isi/deskripsi tiap kartu TIDAK tercatat — di replika ditampilkan sebagai daftar nama produk saja, tanpa deskripsi karangan.

### 7.8 Pillar section 4 — A platform you can trust at scale
- Judul (verbatim): "A platform you can trust at scale"
- Copy (verbatim): "Behind every ClearLedger North feature is a battle-tested platform built for scale, reliability, and security—trusted by teams shipping to millions of users."
- Visual: angka reliabilitas besar dan baris trust (SOC 2, HIPAA — sebagai badge teks) dilaporkan di generation prompt format lama Tole — TIDAK terverifikasi di text fetch maupun Fase 0; jangan dibangun sebagai fakta terverifikasi. Di replika, bagian ini hanya judul + copy; badge/angka TIDAK dibangun (lihat section 12).

### 7.9 Quote
- Quote (verbatim, terverifikasi Fase 0): "ClearLedger North is a game-changing developer tool. It abstracts away realtime infrastructure we never want to think about." — Theo Nash, Co-founder & CTO at Pattern Forge.
- Posisi quote di halaman TIDAK tercatat — lihat section 12.

### 7.10 Pricing teaser (homepage)
- Catatan Tole menyebut "pricing teaser" sebagai salah satu konten homepage yang tidak tembus text fetch. Teks, harga, dan posisi TIDAK tercatat — lihat section 12. Di replika, section ini hanya penanda; harga lengkap hanya dibangun di halaman /pricing (section 7.12).

### 7.11 Closing conversion
- Kalimat penutup (verbatim): "Turn your product into the space where people and AI collaborate"
- Tombol di closing: TIDAK tercatat di kedua sumber — di replika tidak ditambahkan tombol di luar header (lihat section 12).
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "IMPROVEMENT RECOMMENDATIONS" di generation prompt-nya) merekomendasikan MENAMBAH footnote watermark free-plan dan satu baris framing harga di bawah CTA closing — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan footnote watermark maupun baris framing harga. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

### 7.12 Halaman /pricing
- H1 (verbatim): "Pricing"
- Paragraf pertama (verbatim): "Start free. Upgrade as you scale."
- Empat plan (terverifikasi via pencarian halaman pricing live, 22 Nov 2026):
  - Free — $0/mo — permanently free, watermark visible.
  - Pro — $30/mo ($25/mo billed yearly) — with $30 of credits, watermark removed.
  - Team — $600/mo ($500/mo billed yearly) — with up to $5,000 of credits, SSO, extended version history.
  - Enterprise — custom — volume discounts, multi-region hosting, custom terms.
- Setiap plan mencakup platform penuh: Sync, Comments, Notifications, dashboard, SDKs and APIs.
- Tarif metered: Sync $0.002 per minute; storage $1 per 1M updates; $0.15 per GB.
- Urutan plan, label tombol tiap plan, dan teks penjelas lain di halaman pricing TIDAK tercatat — lihat section 12. Di replika, plan ditampilkan sebagai empat kartu dengan detail yang tercatat di atas saja, tanpa tombol/karangan.

### 7.13 Halaman /about
- H1 (verbatim): "About"
- Paragraf pertama (verbatim): "ClearLedger North helps teams build collaborative products."
- Isi selanjutnya TIDAK tercatat di kedua sumber — di replika hanya H1 + paragraf pertama + penanda (lihat section 12).

### 7.14 Footer
- Tiga kolom dengan heading (verbatim): PRODUCTS, RESOURCES, COMPANY.
- PRODUCTS: ClearLedger North Sync, Comments, Notifications, Presence, Text Editor, AI Copilot, Storage.
- RESOURCES: Documentation, Examples, Tutorials, Changelog, Blog, Community, Status.
- COMPANY: About, Careers, Contact, Press, Legal, Privacy, Terms, Security.
- URL tiap tautan TIDAK tercatat (kecuali About → /about dan Pricing → /pricing yang dibangun di pass ini).
- Baris copyright, tautan sosial, dan alamat TIDAK tercatat — tidak dibangun.

## 8. KOMPONEN & INTERAKSI
- Tombol: tombol utama putih terisi dengan teks hitam ("Get started" — per Fase 0; "Get started for free" per catatan Tole, lihat konflik 7.1); tombol ghost/outline sekunder dengan border putih tembus pandang (dilaporkan).
- Panel demo / kompartemen bento: panel charcoal dengan outline grafit 1px dan separator bento bersama; di dalamnya showcase antarmuka terang di atas backing krem (#f6ece2 — third-party reported) atau biru pucat (#f9fbfd — third-party reported).
- Status line: garis mint kecil (#6cefce — third-party reported) dengan dot 6px — hanya untuk indikasi live/status, tidak pernah sebagai fill aksi utama.
- Code sample: blok kode gelap, Codeline Mono (third-party reported), string seafoam (#70e1c8 — third-party reported) dan keyword lavender (#9f8dfc — third-party reported).
- Presence avatar / live cursor: avatar stack dan kursor berwarna dengan name tag di dalam demo (dilaporkan; tidak terekam di text fetch). NAMA DAN WARNA KURSOR TIDAK TERCATAT — di replika, kursor contoh memakai nama placeholder generik yang ditandai sebagai placeholder, bukan hasil observasi (lihat section 12).
- Badge / pill: badge kecil ringkas dengan teks muted dan border hairline.
- Demo multiplayer live interaktif (kanvas kolaboratif / kursor) di homepage: interaksi live TIDAK BISA direplikasi 1:1 — tidak ada sesi multiplayer, sinkronisasi realtime, atau kursor pengguna lain yang nyata di replika. Di replika, demo dibangun sebagai TAMPILAN STATIS: kanvas dengan bentuk contoh, kursor contoh dengan name tag placeholder, dan avatar stack statis. Animasi drift kursor / pulse avatar yang dideskripsikan generation prompt format lama Tole TIDAK dibangun (tidak teramati sebagai perilaku terverifikasi; animasi drift akan membekukan/mengarang perilaku live). Satu-satunya gerak: dot status mint berdenyut halus (perilaku status yang dilaporkan) — bila ini dianggap karangan, hapus dan catat di laporan.
- Konsistensi: sangat tinggi — satu keluarga tipe, satu gaya tombol, satu perlakuan panel.
- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kursor live drift di panel demo | mouse | Kursor berwarna dengan name tag bergerak pelan di dalam panel demo (klaim generik Tole; perilaku persis yang teramati adalah simulasi skrip di baris 12 dan 17, bukan drift bebas) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Avatar stack pulse saat "user joins" | auto | Avatar stack berdenyut halus saat seorang pengguna bergabung | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Dot status mint berdenyut halus | auto | Dot mint 6px pada status line berdenyut halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Code sample reveal baris demi baris saat scroll | scroll | Contoh kode muncul baris demi baris saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Section fade and rise saat scroll | scroll | Section memudar dan naik saat scroll (yang teramati adalah reveal kata demi kata abu→putih di baris 15, bukan fade-and-rise generik) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Glow lembut di belakang panel demo | load | Glow lembut statis di belakang panel demo; bukan gerak | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Tombol hover halus | hover | Tombol berubah halus saat hover; detail perubahan tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Demo multiplayer live interaktif | mouse | Kanvas kolaboratif dengan kursor dan avatar contoh; yang teramati di pilot BUKAN pengguna nyata melainkan simulasi skrip (baris 12): kursor "Chris" (ungu) / "Steven" (hijau) mengetik di headline, kursor "AI agent" mengklik tombol "Install with AI"; sinkronisasi realtime dan kursor pengguna lain yang nyata tidak dapat direplikasi 1:1 | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; diperjelas pilot 22 Nov 2026 — demo adalah simulasi, bukan live nyata) |
| 9 | Header top-fixed transparan | scroll | Header diklaim fixed transparan di atas (dilaporkan ekstraksi DOM) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Elemen video/audio/peta/3D | auto | Klaim lama: tidak ada video, audio, peta, atau 3D di homepage — DIBANTAH untuk 3D: scene 3D abu (dua bentuk panah metalik dengan glow hijau, cincin beriak) teramati di belakang demo hero (baris 12–13); video/audio/peta tetap tidak teramati | tidak tercatat | TIDAK terverifikasi di observasi — klaim 3D dibantah pilot 22 Nov 2026 (lihat §12) |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat; pilot tidak mencatat loader — yang teramati hanya blur hero yang menajam (baris 13) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Simulasi multiplayer hero (signature) | load, loop otomatis | Kursor simulasi "Chris" (ungu) dan "Steven" (hijau) mengetik di headline ("mul|apps", lalu "ag|apps" — kursor di tengah kata, teks diketik/dihapus), kursor "AI agent" (ungu) bergerak ke tombol "Install with AI" dan mengkliknya; jumlah pengguna berkedip 2–4 ("2 users connected" → "4 users connected", "● 4" di tengah bawah); scene 3D abu di belakang berubah perlahan | tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.1) |
| 13 | Hero demo focus/blur (menajam saat load) | load | Area demo 3D abu sangat blur pada first paint, lalu menajam saat kursor simulasi muncul | ~5 detik / tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.2 — ~5 detik teramati dari stills) |
| 14 | Carousel tile horizontal scroll-linked | scroll | Region "Unlock the secret sauce…" (10 tile: Annotations, Inbox, AI agents, Co-editing, Multiplayer, Comments, 3D tools, Whiteboard, Spreadsheets, Creative tools, AI companion) bergeser horizontal ~400 px ke kiri per 0,7 halaman scroll vertikal; TIDAK auto-scroll saat diam 5 detik | tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.3) |
| 15 | Reveal heading kata demi kata saat scroll | scroll | Heading besar menyala kata demi kata dari abu ke putih saat masuk viewport ("concurrency becomes the problem", "updates stay consistent"; "Magic happens when humans and AI collaborate"; "the best developer experience") | tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.4) |
| 16 | Kursor "Human"/"AI" di atas heading | scroll ke section "Magic happens…" | Kursor abu "Human" dan kursor putih "AI" duduk di atas heading itu; posisinya berubah antar posisi scroll | tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.5) |
| 17 | Demo Live cursors (presence simulasi) | mouse di atas panel demo | Kursor simulasi berkeliaran antar dua panel ("Pierre" kuning di panel kiri, "Stacy" biru di panel kanan, berpindah antar panel); pointer pengamat sendiri TIDAK muncul sebagai presence cursor berwarna dengan name tag di stills setelah hover di tengah panel | tidak tercatat | Terverifikasi (sumber: pilot inspeksi animasi 22 Nov 2026, §3.6 — simulasi terverifikasi; presence pengamat sendiri tidak teramati di sini) |
| 18 | Carousel testimonial | klik Previous / Next | Tombol "Previous"/"Next" ada (quote Theo Nash, Pattern Forge); transisi tidak diuji di pilot ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik Previous/Next dan amati transisi quote |

Catatan §8A: DevTools tidak bisa dibuka di browser cloud pada pilot 22 Nov 2026, jadi semua keyframes/durasi/easing dari kode "tidak tercatat" kecuali ~5 detik menajam di baris 13 yang teramati dari stills. Nama kursor yang teramati live adalah Chris, Steven, Pierre, Stacy — bukan placeholder Alex/Maya/Sam di replika.

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Sign in" / "Get started" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan pihak ketiga (TIDAK terverifikasi di sini): halaman reflow di 390px — tidak diverifikasi dalam audit ini.

## 11. YANG TIDAK ADA
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pemutar video/audio di homepage.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Tidak ada footnote watermark free-plan di dekat tombol "Get started" dan tidak ada baris framing harga di bawah CTA closing — keduanya hanya rekomendasi audit format lama Tole, bukan elemen situs asli (lihat 7.11).
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH hero CTA, memutihkan teks muted demi WCAG, menambah alt text logo, dan menampilkan footnote watermark — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan hero CTA, TIDAK mengubah warna teks demi kontras, dan TIDAK menambahkan footnote watermark. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Headline hero: teks hook "Unlock the secret sauce behind world-class products. In just a few lines of code." tercatat; level heading-nya (H1 atau bukan) dan apakah kalimat ini headline hero atau section hook terpisah TIDAK terverifikasi. Di build, teks ini dipakai sekali sebagai headline hero; tidak diduplikasi.
- Subhead hero terverifikasi verbatim oleh Fase 0 (lihat 7.2) — bukan bagian yang belum pasti.
- KONFLIK LABEL TOMBOL UTAMA: catatan Tole (ekstraksi DOM) melaporkan "Get started for free"; Fase 0 (browser live, 22 Nov 2026, 21:20–21:26 WIB) mencatat "Sign in" / "Get started" di header. Build mengikuti Fase 0 (observasi live langsung, paling baru). Perlu cek ulang live.
- Tombol di hero dan di closing: ada/tidak ada dan teksnya TIDAK tercatat di kedua sumber.
- Isi dropdown Products / Solutions / Resources / Company TIDAK tercatat; URL tiap item nav (selain /pricing) TIDAK tercatat.
- Nama perusahaan di logo strip TIDAK tercatat di kedua sumber (logo tidak terekam di text fetch).
- Isi baris kode di pillar 1, isi comment thread / notification feed di pillar 2, dan deskripsi kartu SDK/API di pillar 3 TIDAK tercatat verbatim.
- Badge/angka reliabilitas (SOC 2, HIPAA) di pillar 4 — hanya dari generation prompt format lama Tole, tidak terverifikasi di text fetch maupun Fase 0.
- Posisi quote Theo Nash di halaman TIDAK tercatat; penempatan di spesifikasi ini (setelah pillar, sebelum closing) adalah sintesis, bukan observasi.
- Pricing teaser di homepage: teks, harga, dan posisi TIDAK tercatat (hanya disebut sebagai konten yang tidak tembus text fetch).
- Teks label status demo "Live — in sync" — berasal dari generation prompt format lama Tole, BUKAN observasi verbatim; di replika ditampilkan dengan penanda yang sama.
- Nama dan warna kursor contoh di demo multiplayer TIDAK tercatat; nama placeholder di replika adalah placeholder, bukan hasil observasi.
- Urutan plan, label tombol tiap plan, dan teks penjelas lain di halaman /pricing TIDAK tercatat (hanya H1, paragraf pertama, dan detail plan dari pencarian).
- Isi halaman /about setelah paragraf pertama TIDAK tercatat.
- Halaman lain (Products, Solutions, Resources, Changelog, dan halaman anak Company selain About) TIDAK tercatat isinya dan tidak dibangun pada pass ini.
- Pengelompokan label footer ke tiga kolom SUDAH terverifikasi (Fase 0); URL tiap tautan footer TIDAK tercatat; baris copyright dan tautan sosial TIDAK tercatat.
- Perilaku header saat scroll (fixed? menyusut?) TIDAK tercatat rinci; catatan Tole menyebut "top-fixed transparent" (dilaporkan ekstraksi DOM).
- Semua nilai hex dan nama font: third-party reported (Emblema Notes, Referio, Nov 2026), bukan dari ClearLedger North dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi ClearLedger North di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: demo multiplayer live tidak bisa direplikasi; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: product screenshot dan logo tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Godly: entri mengkurasi ClearLedger North dari feed Godly (crawl Jan 2026); detail page Godly tidak bisa dibuka 22 Nov 2026 — tidak ada konten yang bisa diekstrak dari sana.
- KONFLIK §8A / §2 / §11 — 3D DI HERO: spesifikasi lama menyatakan tidak ada 3D di homepage, tetapi pilot inspeksi animasi 22 Nov 2026 mengamati scene 3D abu di belakang demo hero (dua bentuk panah metalik dengan glow hijau, cincin beriak), blur saat first paint lalu menajam ~5 detik. Klaim "tidak ada 3D" dibantah untuk hero; video/audio/peta tetap tidak teramati.
- KONFLIK §8A — DEMO BUKAN LIVE NYATA: demo hero bukan pengguna nyata — pilot 22 Nov 2026 mengamati simulasi skrip berulang: kursor "Chris" (ungu) / "Steven" (hijau) mengetik di headline, kursor "AI agent" mengklik tombol "Install with AI", jumlah pengguna berkedip 2–4. Nama kursor live yang teramati adalah Chris, Steven, Pierre, Stacy — bukan placeholder Alex/Maya/Sam di replika (lihat laporan beda item 1–2).
- KONFLIK — TOMBOL "Install with AI" DI HERO: pilot 22 Nov 2026 mengamati tombol "Install with AI" di demo hero (dikklik kursor simulasi "AI agent"); spesifikasi lama menyatakan tombol di hero TIDAK tercatat ada/tidak ada. Perlu observasi ulang untuk teks/posisi persis tombol ini sebelum dibangun.

