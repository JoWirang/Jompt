# SPESIFIKASI REPLIKA — OrbitDesk (orbitdeskgroup.example)
# URL: https://orbitdeskgroup.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — issue tracking & product development)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:01–21:09 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (a design-teardown blog, Another Look, a token-extraction site, a design-token gallery, Nov 2026), BUKAN dari OrbitDesk dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/01-linear-2022-release/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/linear-fase-0-2026-11-22.md (Fase 0).
# PENTING: entri galeri Godly mengkurasi RILIS OrbitDesk Group OrbitDesk, tapi live site sudah berubah substansial sejak
# OrbitDesk Group. Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture OrbitDesk Group. Perbedaan
# 2022-vs-saat-ini dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: OrbitDesk
- URL: https://orbitdeskgroup.example
- JENIS SITUS: Company profile / landing page — situs marketing/landing SaaS OrbitDesk, "the system for product development" (issue tracking dan product development untuk tim dan AI agents). Aplikasi/dashboard OrbitDesk yang sebenarnya ada di balik login dan bukan bagian dari landing site publik.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:01–21:09 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://orbitdeskgroup.example — "The product development system for teams and agents."
- Nav atas (terverifikasi di Fase 0, browser): Product (dropdown), Resources (dropdown), Customers https://orbitdeskgroup.example Pricing https://orbitdeskgroup.example Now https://orbitdeskgroup.example Contact https://orbitdeskgroup.example Log in https://orbitdeskgroup.example Sign up https://orbitdeskgroup.example
  - Menu Product (terverifikasi): Intake https://orbitdeskgroup.example Plan https://orbitdeskgroup.example AI https://orbitdeskgroup.example Build https://orbitdeskgroup.example Integrations https://orbitdeskgroup.example Changelog https://orbitdeskgroup.example plus Security https://orbitdeskgroup.example dan Mobile https://orbitdeskgroup.example
  - Menu Resources (terverifikasi, nama saja — URL tiap item tidak tercatat kecuali yang juga muncul di footer): About, Careers, Docs, Developers, Switch, For enterprise, For startups, Download.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. Jumlahnya cocok dengan catatan Tole ("six text links").
- Footer (label terlihat di Fase 0; URL terpilih terverifikasi): Asks https://orbitdeskgroup.example Agents https://orbitdeskgroup.example Cloud Coding Agent https://orbitdeskgroup.example Customer Requests, Insights, Reviews, About https://orbitdeskgroup.example Careers https://orbitdeskgroup.example Method, Quality, Brand, Switch https://orbitdeskgroup.example Download https://orbitdeskgroup.example Documentation https://orbitdeskgroup.example Developers, Enterprise, Startups, Status https://orbitdeskgroup.example (eksternal), Legal, Community, Privacy, Terms, Other Policies, plus tautan sosial X / YouTube / CodeHub / LinkedIn. Footer terdiri dari LIMA kolom (per analisis pihak ketiga); isi/pengelompokan tiap kolom TIDAK terverifikasi — lihat section 12.
- Halaman login/paywall: Log in (/login) dan Sign up (/signup) mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), Pricing, Customers, empat halaman produk (Intake, Plan, AI, Build), Changelog, About, Now, dan Contact. Pada pass ini yang dibangun: homepage + Pricing, Customers, Changelog sebagai kerangka (isi tidak tercatat — lihat section 12); halaman produk, About, Now, Contact tidak dibangun pada pass ini.
- Sifat konten: sebagian besar konten marketing STATIS, dengan elemen interaktif (bukan live-data) di homepage: section fitur tabbed/expandable, mockup UI produk interaktif, dan demo code-diff yang bisa diedit di section Build. Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati. Tidak ada video, audio, peta, atau embed 3D yang teramati di homepage (tidak ada elemen video; "Record video clip / Record audio clip" adalah label di dalam UI mockup, bukan media sungguhan). Elemen pihak ketiga: badge download App Store / Google Play dan situs status eksternal (orbitdeskgroup.example) — lokasi penempatan badge tidak tercatat. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa di header atau footer. Tema: gelap default (latar hampir hitam, teks putih). Tidak ditemukan toggle terang/gelap se-situs di header atau footer; satu-satunya kontrol "Theme" yang teramati ada di dalam demo code-diff section Build (di-set ke "OrbitDesk") dan tampaknya mewarnai demo itu saja, bukan situsnya (klik padanya gagal dengan browser error saat Fase 0, jadi tidak terkonfirmasi).

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: near-black, bukan hitam murni — dilaporkan pihak ketiga sebagai #08090a (satu analisis mempublikasikan #010102 untuk marketing canvas).
- Panel: bertingkat lebih terang dalam charcoal — dilaporkan #0f1011, #141516, #18191a.
- Hairline borders: abu sangat gelap — dilaporkan #1c1d1e / #23252a.
- Teks headline: near-white — dilaporkan #f7f8f8.
- Teks sekunder: dilaporkan #d0d6e0; muted: #8a8f98; quiet: #62666d.
- Aksen: satu lavender-blue / indigo — dilaporkan #5e6ad2 — dipakai hemat pada brand mark, focus ring, dan highlight sesekali. CTA publik utama adalah pill terang (dilaporkan fill #e5e5e6 dengan teks #08090a), BUKAN indigo.
- Warna saturasi muncul hampir hanya di dalam product screenshot (status dots, label) dan di dua kartu kutipan terang (satu pale blue, satu acid yellow).
- Tidak ada warna lain, tidak ada gradien kecuali soft glow di belakang product frame (per catatan Tole).

## 4. TIPOGRAFI
- Satu keluarga geometric sans yang bersih di seluruh situs. Analisis live site melaporkan Neo Grotesk Variable sebagai keluarga display/body yang dimuat (headline 64px desktop, weight 510, line-height 64px, letter-spacing −0.022em; section headline 40px/44px; body 16px/24px; label 13px) — nilai-nilai ini DILAPORKAN PIHAK KETIGA, bukan dipublikasikan OrbitDesk.
- Harbor Mono dilaporkan dipakai untuk code snippet di dalam product screenshot.
- Label mono kecil (nomor FIG, tanggal) memberi nuansa engineering.
- Tidak ada nama font yang dipublikasikan OrbitDesk — jangan karang nama font lain; Neo Grotesk Variable dan Harbor Mono di atas adalah nilai third-party reported.
- Radius sudut: product-window frame membulat (rounded corners); pill CTA membulat penuh. Bayangan: soft gradient glow di belakang product frame. Divider: hairline tipis.

## 5. LAYOUT UMUM
- Centred single column, vertical rhythm yang lega, dengan feature chapter berformat judul pendek kiri + paragraf kanan di atas cropped UI screenshot yang memudar di tepinya.
- Dark canvas, hairline divider, product screenshot nyata yang padat dalam panel gelap berbingkai dengan soft gradient glow di belakangnya, hampir tanpa dekorasi. Product UI adalah visual hero.
- Konsistensi sangat tinggi: satu keluarga tipe, satu berat hairline, satu bahasa radius, satu aksen. Satu-satunya inkonsistensi bersifat sengaja — warna hidup di dalam product screenshot, bukan di chrome.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo, Product, Resources, Customers, Pricing, Now, Contact, Log in, Sign up)
2. Hero — headline "Plan and build products with precision" + tombol "Get started" / "Talk to sales" + mockup UI produk besar (terverifikasi live batch 9, 23 Nov 2026)
3. Logo strip — "Powering the companies building the future"
4. Statement — "A new species of product tool…"
5. Three principles — Fig 0.1–0.3
6. Feature chapters — intake, planning, AI and automations, build and review (Fase 0 menamai section di area ini: Features, Asks, Agents, Cloud coding agent, Intake, Plan, Build)
7. Changelog — heading "Changelog"
8. Two quote cards (pale blue + acid yellow)
9. "Made for modern product teams" (hanya Fase 0; isi tidak tercatat)
10. Startups (hanya Fase 0; isi tidak tercatat)
11. Enterprise (hanya Fase 0; isi tidak tercatat)
12. CTA free trial 14 hari (hanya Fase 0; copy persis tidak tercatat)
13. Closing — "Built for the future. Available today."
14. Footer — lima kolom
Halaman lain: Pricing, Customers, Changelog, Intake, Plan, AI, Build, About, Now, Contact — isi tidak tercatat di kedua sumber; Pricing, Customers, Changelog dibangun sebagai kerangka pada pass ini (lihat section 12).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo OrbitDesk. Tengah: enam tautan teks — Product (dropdown), Resources (dropdown), Customers, Pricing, Now, Contact. Kanan: tautan "Log in" dan tombol pill putih "Sign up".
- Dropdown Product: Intake, Plan, AI, Build, Integrations, Changelog, Security, Mobile.
- Dropdown Resources: About, Careers, Docs, Developers, Switch, For enterprise, For startups, Download.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Headline dua baris (verbatim): "The product development system for teams and agents"
- Subhead satu baris abu-abu — TEKSNYA TIDAK TERCATAT di kedua sumber. Jangan dikarang — lihat section 12.
- Tombol CTA di hero: "Get started" dan "Talk to sales" (terverifikasi live batch 9, 23 Nov 2026). Klaim lama 22 Nov ("TIDAK ADA tombol CTA di hero"; Another Look conversion gap) DIBANTAH — lihat §12.
- Mockup UI produk besar di bawah headline: bordered window menampilkan issue nyata:
  - Heading: "Faster app launch"
  - Copy: "Render UI before `vehicle_state` sync when minimum required state is present, instead of blocking on full refresh during iOS startup."
  - Activity feed di dalam mockup (verbatim):
    - "OrbitDesk created the issue via Huddle on behalf of Kai · 2min ago"
    - "Triage Intelligence added the labels Performance and iOS · 2min ago"
    - "OrbitDesk moved from Todo to In Progress · just now"
  - Status dan label: "Reviews, Revert, Properties, In Progress, Medium", "Cycle 144", "Labels", "Releases", "OrbitDesk App 1.6881... ⋅ Jun 25" (truncation "1.6881..." dan "⋅" seperti tercatat).

### 7.3 Logo strip
- Label (verbatim): "Powering the companies building the future"
- Daftar customer — KONFLIK ANTAR SUMBER (lihat section 12). Build mengikuti Fase 0 (observasi browser live, paling baru): Open Lattice, Coin Pouch, Rampart, Rekit, Vertex Cloud, Scalar, Boomline, n9x.
- Daftar menurut analisis pihak ketiga dalam catatan Tole: Open Lattice, Vertex Cloud, Sales Harbor, Figlet, Caret, Coinyard, Rampart.

### 7.4 Statement
- Paragraf (verbatim): "A new species of product tool. Purpose-built for modern teams with AI workflows at its core, OrbitDesk sets a new standard for planning and building products."

### 7.5 Three principles (Fig 0.1–0.3)
- Label mono: "Fig 0.1", "Fig 0.2", "Fig 0.3".
- "Purpose-built" — "OrbitDesk is shaped by the practices and principles of world-class product teams."
- "Powered by agents" — "Designed for workflows shared by humans and agents. From drafting PRDs to pushing PRs."
- "Designed for speed" — "Reduces noise and restores momentum to help teams ship with high velocity and focus."

### 7.6 Feature chapters (intake, planning, AI and automations, build and review)
- Format tiap chapter: judul pendek kiri, paragraf kanan, di atas cropped UI screenshot yang memudar di tepinya.
- Konten yang terekam di dalam chapter (verbatim) — pemetaan konten ini ke masing-masing chapter/section bernama TIDAK tercatat (lihat section 12):
  - Huddle thread:
    - "Anyone else noticing the iOS app feels slow to open if you haven't used it in a bit?"
    - "Yea, we're still blocking initial render on a full vehicle_state sync every time…"
    - "@orbitdeskgroup create issues and assign to me"
  - Issue list (verbatim, 8 item):
    - "ENG-2076 Reduce ETA jitter"
    - "ENG-2108 Handle GPS dropouts gracefully"
    - "ENG-2143 Optimize map tile loading on initial app open"
    - "ENG-2187 Prevent duplicate ride requests on poor networks"
    - "ENG-2254 Reduce unnecessary map re-rendering on home screen"
    - "ENG-2291 Clean up deprecated APIs used by the rider app"
    - "ENG-2327 Speed up CI pipelines for mobile builds"
    - "ENG-2358 Reduce flakiness in mobile UI tests"
  - Code diffs (verbatim, satu terpotong seperti tercatat):
    - "Upgrade to Atlas Model 5.5"
    - "Optimize load times"
    - "Reduce latency in autonomy st…"
  - Agent panel: panel yang mengetik tugas dan melaporkan progres, mis. "Worked for 10 sec" — dideskripsikan oleh review pihak ketiga, TIDAK teramati di text fetch. Di replika ditampilkan sebagai teks keadaan akhir saja, tanpa animasi mengetik (lihat section 8 dan 12).
  - Demo code-diff di section Build: bisa diedit (per Fase 0) dengan kontrol "Theme" di-set ke "OrbitDesk" — perilaku kontrol TIDAK terkonfirmasi (klik gagal saat Fase 0). Kontrol ini BUKAN toggle tema situs — jangan dibangun sebagai toggle situs.
  - "Record video clip" dan "Record audio clip" adalah LABEL di dalam UI mockup, bukan media sungguhan — jangan dibangun sebagai pemutar video/audio.
- Section bernama di area fitur menurut Fase 0: Features, Asks, Agents, Cloud coding agent, Intake, Plan, Build. Isi tiap section bernama TIDAK tercatat terpisah — lihat section 12.

### 7.7 Changelog
- Heading (verbatim): "Changelog"
- Isi/entri changelog TIDAK tercatat di kedua sumber — lihat section 12.

### 7.8 Two quote cards
- Dua kartu kutipan terang — satu pale blue, satu acid yellow — satu-satunya blok terang di halaman. Keduanya konsisten sebagai pasangan.
- TEKS KUTIPAN TIDAK TERCATAT di kedua sumber — lihat section 12.

### 7.9 "Made for modern product teams"
- Heading seperti teramati di Fase 0. Isi TIDAK tercatat — lihat section 12.

### 7.10 Startups
- Section bernama seperti teramati di Fase 0. Isi TIDAK tercatat — lihat section 12.

### 7.11 Enterprise
- Section bernama seperti teramati di Fase 0. Isi TIDAK tercatat — lihat section 12.

### 7.12 CTA free trial 14 hari
- Section CTA seperti teramati di Fase 0 ("CTA free trial 14 hari"). Copy persis tombol/teks TIDAK tercatat — lihat section 12.

### 7.13 Closing
- Kalimat penutup (per analisis pihak ketiga; tidak terverifikasi di text fetch): "Built for the future. Available today."

### 7.14 Footer
- Lima kolom. Label tautan (dalam urutan seperti tercantum di Fase 0): Asks, Agents, Cloud Coding Agent, Customer Requests, Insights, Reviews, About, Careers, Method, Quality, Brand, Switch, Download, Documentation, Developers, Enterprise, Startups, Status, Legal, Community, Privacy, Terms, Other Policies, plus sosial X / YouTube / CodeHub / LinkedIn.
- URL terverifikasi untuk sebagian label — lihat section 2. Pengelompokan label ke dalam lima kolom TIDAK tercatat — distribusi di replika mengikuti urutan tercantum dan ditandai sebagai pendekatan (lihat section 12).
- Status adalah tautan eksternal: https://orbitdeskgroup.example

## 8. KOMPONEN & INTERAKSI
- Pill buttons: pill terang "Sign up" di nav; pill gelap/abu untuk status dan label di dalam product mockup ("In Progress", "Medium", "Bug", "Design", "AI", "Performance", "API", "UI").
- Product-window frames: panel gelap berbingkai dengan rounded corners yang memuat screenshot app; soft gradient glow di belakangnya; framing konsisten di seluruh halaman.
- Issue rows: ID monospace + judul + label + status + tanggal (mis. "ENG-2076 Reduce ETA jitter", "#55423 Performance Working… Oct 6").
- Activity feed rows dengan avatar kecil dan timestamp ("2min ago", "just now").
- Code blocks dengan syntax-coloured diff di dalam feature section.
- Figure labels "Fig 0.1 / 0.2 / 0.3" dalam mono.
- Quote cards: satu-satunya permukaan terang di halaman, konsisten sebagai pasangan.
- Section fitur: tabbed/expandable (per Fase 0) — perilaku tab/panel persisnya TIDAK tercatat rinci; mockup UI produk interaktif; demo code-diff bisa diedit (per Fase 0) — detail perilaku edit TIDAK tercatat. Di replika, chapter ditampilkan sebagai section statis dengan konten terekam; perilaku tab/edit tidak direplikasi sebagai interaksi yang berfungsi (lihat laporan verifikasi).
- Agent panel: mengetik tugas dan melaporkan progres (mis. "Worked for 10 sec") — dideskripsikan review pihak ketiga, TIDAK teramati di text fetch. Di replika hanya teks keadaan akhir yang ditampilkan; animasi mengetik TIDAK dibangun (tidak teramati).
- "Record video clip / Record audio clip": label di dalam mockup, bukan pemutar media.
- Cacat aksesibilitas yang DILAPORKAN Another Look (tidak diverifikasi ulang di sini): screen reader mendengar headline dua kali — teks aksesibel h1 adalah "The product development system for teams and agents The product development system for teams and agents" (duplikat visual untuk animasi teks yang tidak disembunyikan); urutan heading rusak — "Faster app launch" (h3) dan "Activity" (h4) di mockup muncul sebelum h2 pertama; teks abu kontras rendah (#8a8f98 / #62666d di near-black) berisiko kontras untuk teks kecil. Ini adalah cacat SITUS ASLI — replika meniru hasil visualnya apa adanya (satu headline terlihat) dan TIDAK "memperbaiki" cacat tersebut (lihat laporan verifikasi).
- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Active/selected state — tidak tercatat. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Agent panel mengetik tugas dan melapor progres ("Worked for 10 sec") | auto | Panel mengetik teks tugas lalu menampilkan laporan progres, berakhir sebagai teks keadaan akhir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live batch 9, 23 Nov 2026: screenshot hero statis 5 detik, tidak ada pengetikan yang teramati) |
| 2 | Code-diff reveal/motion di section Build | scroll | Demo code-diff menampilkan perubahan kode secara bergerak saat section terlihat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Duplikat visual headline h1 untuk animasi teks | load | Headline diduplikasi secara visual untuk animasi teks; screen reader mendengar headline dua kali | tidak tercatat | TIDAK terverifikasi di observasi (sumber: laporan pihak ketiga Another Look — klaim, bukan fakta) |
| 4 | Section fitur tabbed/expandable | klik | Klik tab/panel mengganti konten section fitur; perilaku tab/panel persisnya tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 5 | Demo code-diff bisa diedit | klik | Pengguna dapat mengedit contoh code-diff di section Build; detail perilaku edit tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 6 | Toggle gelap/terang se-situs | klik | Tidak ada toggle tema se-situs di header/footer; hanya kontrol "Theme" di dalam demo code-diff | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Elemen video di homepage | auto | Tidak ada elemen video; "Record video clip / Record audio clip" hanya label di dalam mockup | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi observasi live batch 9, 23 Nov 2026 — tidak ada elemen video/canvas di page text) |
| 8 | Kontrol "Theme" di demo code-diff | klik | Kontrol "Theme" (di-set "OrbitDesk") diduga hanya mewarnai demo itu saja; klik padanya gagal saat Fase 0 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kontrol Theme dan amati apakah tema demo berubah |
| 9 | Render hero tertunda / fade-in | load | Saat pertama load, viewport di bawah nav sepenuhnya hitam (DOM sudah termuat); setelah ~6 detik hero ter-render: heading "Plan and build products with precision", tombol "Get started" / "Talk to sales", dan screenshot besar aplikasi OrbitDesk (issue ENG-426 "Upgrade to Atlas Model 5.5", komentar "anders 6:26 AM", composer "@orbitdeskgroup create issues and assign to me", kartu mengambang "OrbitDesk Atlas 5.5" di kanan bawah) | Hitam ~6 detik, lalu ter-render penuh di capture berikutnya; durasi fade tidak terukur | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) — masih belum diketahui apakah layar hitam ~6 detik itu fade-in yang disengaja atau render lambat di browser ini |
| 10 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 11 | Hover state sistematis | hover | Efek hover pada nav, tombol, dan kartu tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya |
| 12 | Screenshot hero aplikasi (statis setelah load) | auto setelah load | Screenshot aplikasi, kartu agent mengambang, dan overlay "OrbitDesk Atlas 5.5" identik piksel di screenshot selisih 5 detik; tidak ada pengetikan, kursor, atau gerakan panel yang teramati | Tidak ada gerakan dalam 5 detik | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 13 | Dropdown menu Product | klik "Product" di nav atas | Panel gelap lebar meluncur/membuka di bawah nav, daftar Agent, Plan, Build, Customer Requests, Insights, Integrations, Mobile apps, OrbitDesk for Startups, OrbitDesk for Security, Enterprise, Changelog, Roadmap, Pricing, dengan strip "Bring your own key" di bawahnya; klik "Product" lagi menutupnya | Muncul utuh antara klik dan capture; tidak terukur | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 14 | Parallax hero saat scroll | scroll 1 halaman | Tepi bawah panel hero aplikasi tetap terlihat saat page di-scroll — screenshot aplikasi bergerak lebih lambat dari page (parallax), dengan latar gradien abu-abu muncul antara hero dan baris logo "Powering the world's best product teams" | Kontinu mengikuti scroll; tidak terukur | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 15 | Baris logo pelanggan (statis) | load/scroll | Rampart, Open Lattice, Rekit, Caret, Vertex Cloud, Scalar, Coinyard, Coin Pouch, Quicksilver, Substrate sebaris; posisi tidak berubah di semua observasi | Tidak ada gerakan | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 16 | Side-drawer fitur "TECH SPECS" | klik "OrbitDesk Agent +" (section Intake) | Drawer "TECH SPECS" meluncur masuk dari kanan menutupi ~35% viewport (heading "OrbitDesk Agent", deskripsi mengubah percakapan Huddle/Meetly/Interchat/Deskline/Gongo jadi issue, gambar blueprint Huddle, dan tabel Integrations), halaman di belakang meredup | Muncul utuh antara klik dan capture; tidak terukur | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Log in" / "Sign up" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait / situs eksternal (Status).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan review pihak ketiga (TIDAK terverifikasi di sini): layout phone merapatkan nav menjadi Log in / Sign up / menu, mockup menembus tepi kanan dengan sengaja, tidak ada horizontal scroll, tapi tiga kartu principle, logo row, dan testimonial terpotong di tepi kanan tanpa dot, panah, atau hitungan.

## 11. YANG TIDAK ADA
- Tombol CTA di hero: "Get started" / "Talk to sales" (terverifikasi live batch 9, 23 Nov 2026).
- Tidak ada sinyal harga (pricing) di atas fold atau di konten yang ter-fetch.
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pemutar video/audio — "Record video clip / Record audio clip" hanya label di dalam mockup.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH hero CTA dan "memperbaiki" cacat aksesibilitas — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan hero CTA dan TIDAK memperbaiki cacat tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Teks subhead hero (satu baris abu-abu) — tidak tercatat di kedua sumber; JANGAN dikarang. Di replika ditandai dengan penanda.
- KONFLIK LOGO STRIP: catatan Tole (dari analisis pihak ketiga) menyebut Open Lattice, Vertex Cloud, Sales Harbor, Figlet, Caret, Coinyard, Rampart. Fase 0 (browser live, 22 Nov 21:01–21:09 WIB) mengamati Open Lattice, Coin Pouch, Rampart, Rekit, Vertex Cloud, Scalar, Boomline, n9x. Build mengikuti Fase 0 (observasi live langsung, paling baru). Kemungkinan logo strip berotasi; perlu cek ulang live.
- SINTESIS URUTAN SECTION: urutan di section 6 menggabungkan urutan Tole (hero → logo → statement → principles → 4 chapter → changelog → quotes → closing → footer) dengan daftar section Fase 0 (hero, logo strip, Features, Asks, Agents, Cloud coding agent, Intake, Plan, Build, "Made for modern product teams", Startups, Enterprise, CTA free trial 14 hari). Urutan relatif Changelog/kutipan vs "Made for modern product teams"/Startups/Enterprise/CTA TIDAK terverifikasi — penempatan di spesifikasi ini mengikuti urutan tercantum Fase 0 (bagian Fase 0-only setelah area Build) dan urutan Tole (Changelog/kutipan sebelum closing).
- Pemetaan konten chapter Tole (Huddle thread, issue list, code diffs, agent panel) ke section bernama Fase 0 (Asks, Agents, Cloud coding agent, Intake, Plan, Build) TIDAK tercatat.
- Isi section "Made for modern product teams", Startups, Enterprise, dan copy persis CTA free trial 14 hari TIDAK tercatat.
- Isi/entri Changelog TIDAK tercatat (hanya heading "Changelog").
- Teks kedua kartu kutipan TIDAK tercatat.
- Kalimat penutup "Built for the future. Available today." — per analisis pihak ketiga, tidak terverifikasi di text fetch.
- Pengelompokan label footer ke dalam lima kolom TIDAK tercatat; distribusi di replika mengikuti urutan tercantum Fase 0 dan merupakan pendekatan, bukan hasil observasi.
- Label nav: tidak terverifikasi di DOM fetch Tole; diverifikasi di browser Fase 0. URL item menu Resources (kecuali yang juga muncul di footer) TIDAK tercatat.
- Isi halaman Pricing, Customers, empat halaman produk (Intake, Plan, AI, Build), About, Now, Contact TIDAK tercatat. Pada pass ini Pricing, Customers, Changelog dibangun sebagai kerangka dengan penanda; halaman produk, About, Now, Contact tidak dibangun.
- Animasi agent panel ("Worked for 10 sec") dan motion code-diff: dideskripsikan review pihak ketiga, TIDAK teramati di text fetch — replika menampilkan teks keadaan akhir saja.
- Perilaku tabbed/expandable section fitur dan edit demo code-diff: tidak tercatat rinci.
- Kontrol "Theme" di demo code-diff section Build: ada, di-set ke "OrbitDesk"; klik gagal saat Fase 0 — perilaku TIDAK terkonfirmasi. BUKAN toggle tema situs.
- Semua nilai hex dan nama font: third-party reported (a design-teardown blog, Another Look, a token-extraction site, a design-token gallery, Nov 2026), bukan dari OrbitDesk dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- OrbitDesk Group vs SAAT INI: entri Godly mengkurasi rilis OrbitDesk Group OrbitDesk; live site sudah berubah substansial (headline, positioning AI-agent, feature section). Spesifikasi dan build mengikuti live site saat ini (22 Nov 2026); detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch gagal, tidak ada konten yang bisa diekstrak).
- Baris copyright / baris bawah footer (teks hak cipta, tahun): tidak tercatat di kedua sumber — tidak dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Duplicated h1, urutan heading, dan kontras rendah: dilaporkan Another Look, tidak diverifikasi ulang di sini.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat di kedua sumber.
- Lokasi penempatan badge App Store / Google Play: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi OrbitDesk di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: product screenshot dan foto tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK HERO (observasi live batch 9, 23 Nov 2026 vs observasi 22 Nov 2026): hero live sekarang menampilkan headline "Plan and build products with precision" (bukan "The product development system for teams and agents") DAN tombol "Get started" / "Talk to sales" — bertentangan dengan §7.2/§11 "TIDAK ADA tombol CTA di hero". Aturan prompt "JANGAN tambah tombol CTA di hero" didasarkan pada observasi 22 Nov dan kini bertentangan dengan live site. Keputusan 23 Nov 2026: live terbaru menang — §7.2/§11 + prompt dikoreksi ke headline + CTA live; klaim 22 Nov tinggal sebagai catatan sejarah di sini.
- KONFLIK LOGO STRIP (batch 9, 23 Nov 2026): daftar live — Rampart, Open Lattice, Rekit, Caret, Vertex Cloud, Scalar, Coinyard, Coin Pouch, Quicksilver, Substrate — berbeda dari KEDUA daftar lama (Fase 0: Open Lattice, Coin Pouch, Rampart, Rekit, Vertex Cloud, Scalar, Boomline, n9x; Tole: Open Lattice, Vertex Cloud, Sales Harbor, Figlet, Caret, Coinyard, Rampart). Label strip live "Powering the world's best product teams" (bukan "Powering the companies building the future"). Kemungkinan strip berotasi atau berubah; perlu cek ulang live.
- KONFLIK DROPDOWN PRODUCT (batch 9, 23 Nov 2026): isi live — Agent, Plan, Build, Customer Requests, Insights, Integrations, Mobile apps, OrbitDesk for Startups, OrbitDesk for Security, Enterprise, Changelog, Roadmap, Pricing, plus strip "Bring your own key" — berbeda dari daftar §7.1 (Intake, Plan, AI, Build, Integrations, Changelog, Security, Mobile).
- KONFLIK AGENT PANEL (batch 9, 23 Nov 2026): screenshot hero live statis 5 detik — tidak ada pengetikan, kursor, atau gerakan panel yang teramati — bertentangan dengan klaim panel mengetik tugas ("Worked for 10 sec").
- KONFLIK MOCKUP HERO (batch 9, 23 Nov 2026): screenshot live menampilkan issue ENG-426 "Upgrade to Atlas Model 5.5", komentar "anders 6:26 AM", composer "@orbitdeskgroup create issues and assign to me", dan kartu mengambang "OrbitDesk Atlas 5.5" — konten mockup berbeda dari §7.2 ("Faster app launch", ENG-2076 dst.).
- Layar hitam ~6 detik saat load (batch 9, 23 Nov 2026): belum diketahui apakah fade-in yang disengaja atau render lambat di browser ini; durasi fade dan durasi/easing drawer/menu belum terukur (DevTools tidak bisa dibuka di cloud browser).
