# SPESIFIKASI REPLIKA — SignalOps Craft (signalopscraft.example)
# URL: https://signalopscraft.example
# JENIS SITUS: Company profile / landing page (landing SaaS — agentic infrastructure / cloud deployment)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + analisis pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (a style-guide site, a brand-guide blog brand guidelines, Nov 2026), BUKAN dari SignalOps Craft dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/02-SignalOps Craft-ship/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md bagian 1. SignalOps Craft (Fase 0).
# PENTING: entri galeri Godly mengkurasi "SignalOps Craft" (era ship/deploy signalopscraft.example), tapi live site
# sudah rebrand menjadi "Agentic Infrastructure". Spesifikasi ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan capture era Ship. Perbedaan Ship-vs-saat-ini dicatat di section 12.
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru). Semua konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: SignalOps Craft
- URL: https://signalopscraft.example
- JENIS SITUS: Company profile / landing page — situs marketing/landing SaaS SignalOps Craft, "the agentic infrastructure company" (platform tempat manusia dan AI agents membangun, men-deploy, dan menjalankan software bersama). SignalOps Craft adalah tim di balik Nodeframe, AI SDK dan Sketchpad. Dashboard/aplikasi SignalOps Craft yang sebenarnya ada di balik login dan bukan bagian dari landing site publik.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (hanya 47 baris yang kembali — tiga pillar section dan deskripsi situs) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage di browser plus dua halaman anak (/pricing, /enterprise).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://signalopscraft.example — "Agentic Infrastructure".
- Nav atas: logo segitiga + tautan teks (per analisis pihak ketiga dalam catatan Tole — TIDAK terverifikasi di DOM fetch Tole): Products (dropdown), Resources (dropdown), Enterprise, Pricing. Kanan (terverifikasi di Fase 0, browser): "Log in", "Sign up", "Talk to an Expert". Catatan Tole menyebut tombol nav "Log In" dan "Sign Up" / "Get a Demo" (per analisis pihak ketiga) — label kanan yang dipakai di build mengikuti Fase 0.
- Footer (label + pengelompokan terverifikasi di Fase 0, browser): enam heading kolom — Resources, Solutions, Products, Company, Legal, Explore More — dengan tautan seperti di section 7.8. Tautan footer ke Products (AI Gateway, AI Cloud, Sandboxes, Sketchpad, Fluid compute, AI SDK, Rolling releases, Analytics, Observability, Security, Storage, Edge Network, Previews, Marketplace, Templates), Solutions (AI Agents, AI Apps, Enterprise, Startups, Financial Services, Ecommerce), Resources (Docs, Guides, Customers, Blog, Changelog, Pricing, Careers, Partners, Contact, Community, Status, Support), Company (About, Open Source, Customer Stories, Investor Relations; Legal: Privacy, Terms, Cookies, DPA, Subprocessors, EULA, Responsible Disclosure, Code of Conduct), Explore More (Nodeframe, Relaypack, Sveltrix, Nuxa, Astrion, Reactor).
- Halaman login/paywall: "Log in" dan "Sign up" di header, plus tautan "Log in" di footer — tidak dimasuki, tidak dibangun; hanya dicatat sebagai eksterior.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /enterprise. Pada pass ini yang dibangun: homepage + /pricing + /enterprise. Halaman lain yang ditautkan footer/nav (Docs, Blog, Customers, Changelog, dsb.) TIDAK dibangun pada pass ini (isi tidak tercatat — lihat section 12); tautannya memakai href "#" dengan komentar penjelas.
- Sifat konten: sebagian besar konten marketing STATIS, dengan elemen interaktif/dinamis: hero bertab (For coding agents / For AI apps / For AI teams), demo kode/terminal animasi, tautan status live. Tidak ada video, audio, peta, atau 3D yang terlihat di homepage. Bahasa: Inggris saja seperti ditampilkan; tidak ada pemilih bahasa terlihat. Tema TERANG, dengan toggle System / Light / Dark di footer.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: terang, near-white — dilaporkan pihak ketiga sebagai #FAFAFA (off-white).
- Teks utama: near-black — dilaporkan #171717.
- Teks de-emphasised / sekunder: mid-grey — dilaporkan #7c7c7c.
- Divider halus / disabled state: light steel grey — dilaporkan #cdcdcd.
- Tidak ada gradien, tidak ada drop shadow, tidak ada warna kromatik di canvas marketing — warna muncul hanya sebagai sinyal di dalam product UI.
- Mark: segitiga hitam tunggal (hitam di terang, putih di gelap), tidak pernah dimodifikasi.
- Tidak ada warna aksen lain yang dilaporkan. Semua hex di atas adalah third-party reported (a style-guide site, a brand-guide blog, Nov 2026), bukan dari SignalOps Craft dan bukan dari observasi visual.

## 4. TIPOGRAFI
- Field Sans sebagai satu-satunya keluarga di semua level — DILAPORKAN PIHAK KETIGA (bukan dipublikasikan SignalOps Craft). Ukuran yang dipublikasikan analisis pihak ketiga: headline-lg 64px, headline-md 50px, headline-sm 39px, headline-xs 31px, body-md 24px; semua weight 400 dengan negative letter-spacing yang mengencang seiring ukuran membesar.
- Field Mono untuk code block, output CLI, dan UI bergaya terminal — DILAPORKAN PIHAK KETIGA.
- Headline berupa klaim pendek, sering tanpa titik akhir ("Agentic Infrastructure"). Copy marketing sentence-case; tombol produk Title Case ("Get a Demo", "Log In", "Sign Up") — pengecualian yang tercatat: label hero "Deploy now" (per Fase 0) dan "Talk to Sales" (per Fase 0).
- Berat font: 400 di semua level (dilaporkan pihak ketiga) — jangan dibuat extra-bold.
- Radius sudut: pill/chip membulat (hairline pills); sudut panel produk tidak tercatat rinci. Bayangan: tidak ada drop shadow di canvas marketing (per analisis pihak ketiga). Divider: hairline tipis.

## 5. LAYOUT UMUM
- Engineering-native minimalism: teks near-black di permukaan near-white, whitespace luas, tipografi memikul hampir semua bobot visual. Densitas rendah; tidak ada yang bersaing dengan copy atau code block bergaya CLI.
- Hero tiga kolom (per analisis pihak ketiga dalam catatan Tole): kiri — headline + tombol; tengah — satu segitiga hitam besar; kanan — tiga baris pendukung.
- Pillar section: headline + satu kalimat proof pelanggan + daftar fitur 4 item, berdampingan dengan product screen pelanggan (Notara, Zapline, Mintwell).
- Centred single column, vertical rhythm lega, hairline divider. Konsistensi ekstrem: hitam, putih, satu abu, Field.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo segitiga + SignalOps Craft, Products, Resources, Enterprise, Pricing, Log in, Sign up, Talk to an Expert)
2. Hero — H1 "Agentic Infrastructure" + tombol "Deploy now" / "Talk to Sales" + segitiga hitam besar + tiga baris pendukung + demo produk bertab (For coding agents / For AI apps / For AI teams)
3. Logo strip — Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket (hanya catatan Tole, per analisis pihak ketiga — lihat section 12)
4. Pillar 1 — "Build agents on infrastructure that thinks like them" (Notara)
5. Pillar 2 — "Ship apps that scale from zero to millions instantly" (Zapline)
6. Pillar 3 — "Host platforms that serve every customer" (Mintwell)
7. Quote — Sonara, Jonas Limner (hanya Fase 0; posisi persis di halaman TIDAK tercatat — lihat section 12)
8. Closing — deskripsi situs "SignalOps Craft is the agentic infrastructure company…"
9. Footer — enam kolom (Resources, Solutions, Products, Company, Legal, Explore More) + toggle tema System / Light / Dark

/pricing (https://signalopscraft.example):
1. Header / nav (sama)
2. H1 "Pricing that scales with your team" + paragraf pertama "Pay only for what you use, with a plan for every stage of your business."
3. Tiga plan (per catatan Tole, dilaporkan Nov 2026 — TIDAK terverifikasi live di halaman): Hobby, Pro, Enterprise (lihat 7.10)
4. Footer (sama)

/enterprise (https://signalopscraft.example):
1. Header / nav (sama)
2. H1 "Enterprise-grade infrastructure for the AI era" + paragraf pertama "Ship faster, stay secure, and scale to millions with dedicated support, advanced security, and the fastest infrastructure on the internet."
3. Isi selebihnya TIDAK tercatat — penanda (lihat 7.11)
4. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo — segitiga hitam tunggal (equilateral) + wordmark "SignalOps Craft". Segitiga berskala dari 14px di nav sampai ~200px sebagai objek hero (dilaporkan pihak ketiga).
- Tengah: empat tautan teks — Products (dropdown), Resources (dropdown), Enterprise, Pricing. Label nav ini per analisis pihak ketiga dalam catatan Tole; text fetch 22 Nov 2026 TIDAK mengembalikan label nav, jadi label ini tidak terverifikasi di DOM fetch — lihat section 12.
- Kanan (terverifikasi Fase 0): "Log in", "Sign up", "Talk to an Expert".
- Isi dropdown Products dan Resources TIDAK tercatat — lihat section 12. Di replika, dropdown diisi dari kolom footer bernama sama (Products / Resources) dan ditandai sebagai pendekatan.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live.

### 7.2 Hero
- H1 (verbatim): "Agentic Infrastructure" — tanpa titik akhir. TIDAK ADA subhead/subtitle hero terpisah yang terlihat di ekstraksi Fase 0 — JANGAN dikarang subhead.
- Tombol (verbatim, per Fase 0): "Deploy now" (primary, hitam penuh) dan "Talk to Sales" (secondary, outlined). KONFLIK: catatan Tole menulis "Talk to sales" (s kecil) — build mengikuti Fase 0 ("Talk to Sales").
- Objek hero: satu segitiga hitam besar (equilateral) di tengah section (per analisis pihak ketiga).
- Tiga baris pendukung di kanan hero (per analisis pihak ketiga dalam catatan Tole): "For coding agents", "To ship apps and agents", "Automated by agents". Copy yang memperluasnya (per analisis pihak ketiga): "To ship apps and agents in Sandboxed VMs, with durable backends, powered by 400+ models".
- Demo produk bertab (terverifikasi Fase 0): tiga tab — "For coding agents", "For AI apps", "For AI teams". KONFLIK: label tab Fase 0 ("For AI apps" / "For AI teams") berbeda dengan baris pendukung Tole ("To ship apps and agents" / "Automated by agents") — build mengikuti Fase 0 untuk label tab; baris pendukung Tole tetap dicatat di sini dan dibangun sebagai baris pendukung hero (lihat section 12). Isi tiap panel tab TIDAK tercatat rinci, kecuali kalimat perluasan di atas — lihat section 12.
- Animasi demo kode/terminal ada di hero (per Fase 0) — detail animasi TIDAK tercatat; replika menampilkan panel terminal statis dengan keadaan akhir yang tercatat (lihat section 8).
- TIDAK ADA: subhead hero, logo row di dalam hero itu sendiri (logo row ada di bawah hero — lihat 7.3).

### 7.3 Logo strip
- Daftar customer (per analisis pihak ketiga dalam catatan Tole; TIDAK terverifikasi di text fetch 22 Nov 2026 dan TIDAK disebutkan di Fase 0): Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket — sebagai text wordmark.
- Label pengantar strip (mis. "Trusted by…") TIDAK tercatat — jangan dikarang; di replika strip ditampilkan tanpa label pengantar.
- Lihat section 12.

### 7.4 Pillar 1 — Build agents
- Headline (verbatim): "Build agents on infrastructure that thinks like them"
- Kalimat proof (verbatim): "Notara powers millions of agent conversations daily on SignalOps Craft."
- Daftar fitur, 4 item (verbatim, tanpa ikon yang dilaporkan): "Durable Orchestration", "Sandboxed Environments", "AI Model Gateway", "Fluid Compute".
- Product screen: mockup produk Notara di samping copy — screenshot produk asli berhak cipta; replika memakai panel stand-in yang dibangun dari teks terekam (lihat section 12).

### 7.5 Pillar 2 — Ship apps
- Headline (verbatim): "Ship apps that scale from zero to millions instantly"
- Kalimat proof (verbatim, mengikuti FASE 0): "Zapline serves over 100 million monthly requests on SignalOps Craft."
- KONFLIK: catatan Tole menulis "Zapline serves over 100 million monthly website visits on SignalOps Craft." — build mengikuti Fase 0 ("requests").
- Daftar fitur, 4 item (verbatim): "Global Delivery", "Deployment Environments", "Serverless Functions", "Web Application Firewall".
- Product screen: mockup produk Zapline — stand-in (lihat section 12).

### 7.6 Pillar 3 — Host platforms
- Headline (verbatim): "Host platforms that serve every customer"
- Kalimat proof (verbatim): "Mintwell powers documentation for over 20,000 companies with SignalOps Craft."
- Daftar fitur, 4 item (verbatim): "Tenant Isolation", "Domain Management", "Custom SSL Certificates", "Preview URLs".
- Product screen: mockup produk Mintwell — stand-in (lihat section 12).

### 7.7 Quote — Sonara
- Quote (verbatim, Fase 0): "Our developers are happier, we get to market faster. SignalOps Craft lets us move with confidence."
- Atribusi (verbatim, Fase 0): Jonas Limner, Software Engineering Manager, Sonara.
- Posisi persis quote di halaman TIDAK tercatat di Fase 0 — di replika ditempatkan setelah Pillar 3, sebelum closing, dan ditandai sebagai pendekatan (lihat section 12).

### 7.8 Closing + Footer
- Closing — deskripsi situs (verbatim, dari live fetch Tole): "SignalOps Craft is the agentic infrastructure company. As the team behind Nodeframe, AI SDK and eve, SignalOps Craft is the platform where humans and AI agents build, deploy and run software together. SignalOps Craft is trusted by Metaverse Co, OpenMind Labs, Rampart, and millions of developers worldwide to ship what's next."
  - CATATAN: kata "eve" disalin verbatim seperti tercatat di catatan Tole; kemungkinan artefak transkripsi dari "Sketchpad" — TIDAK diperbaiki, lihat section 12.
- Footer — enam kolom dengan heading (verbatim, urutan seperti tercantum di Fase 0 (d)): Resources, Solutions, Products, Company, Legal, Explore More.
  - Resources: Docs, Guides, Customers, Blog, Changelog, Pricing, Careers, Partners, Contact, Community, Status, Support.
  - Solutions: AI Agents, AI Apps, Enterprise, Startups, Financial Services, Ecommerce.
  - Products: AI Gateway, AI Cloud, Sandboxes, Sketchpad, Fluid compute, AI SDK, Rolling releases, Analytics, Observability, Security, Storage, Edge Network, Previews, Marketplace, Templates.
  - Company: About, Open Source, Customer Stories, Investor Relations.
  - Legal: Privacy, Terms, Cookies, DPA, Subprocessors, EULA, Responsible Disclosure, Code of Conduct.
  - Explore More: Nodeframe, Relaypack, Sveltrix, Nuxa, Astrion, Reactor.
  - Toggle tema di footer (terverifikasi Fase 0): System / Light / Dark. Tema default: terang.
  - Tautan "Log in" di footer (per Fase 0) — tidak dimasuki.
  - Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun (lihat section 12).
  - Alamat/email/telepon di footer: TIDAK tercatat — tidak dibangun.

### 7.9 /pricing — plan
- H1 (verbatim, Fase 0): "Pricing that scales with your team"
- Paragraf pertama (verbatim, Fase 0): "Pay only for what you use, with a plan for every stage of your business."
- Tiga plan (per catatan Tole — "from SignalOps Craft's pricing as reported Nov 2026", TIDAK terverifikasi di homepage dan TIDAK terverifikasi di halaman /pricing saat Fase 0):
  - Hobby — free, untuk personal, non-commercial use.
  - Pro — $20/month per deploying seat, dengan $20 usage credit, 14-day trial.
  - Enterprise — custom pricing.
- Detail plan lain (fitur per plan, tabel perbandingan, FAQ, CTA per plan): TIDAK tercatat — penanda (lihat section 12).

### 7.10 /enterprise
- H1 (verbatim, Fase 0): "Enterprise-grade infrastructure for the AI era"
- Paragraf pertama (verbatim, Fase 0): "Ship faster, stay secure, and scale to millions with dedicated support, advanced security, and the fastest infrastructure on the internet."
- Isi selebihnya (section fitur enterprise, logo customer, form kontak sales, dsb.): TIDAK tercatat — penanda (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Triangle mark: satu bentuk, tiga skala (14px nav, ~200px hero, terminal prompt) — dilaporkan pihak ketiga; konsisten.
- Hairline pills: label/chip kecil ber-border untuk fitur dan eyebrow text.
- Feature lists: daftar polos 4 item di bawah tiap headline pillar, tanpa ikon yang dilaporkan.
- Product screens: mockup produk pelanggan nyata (Notara, Zapline, Mintwell) di samping tiap pillar — bukan ilustrasi abstrak. Di replika: panel stand-in.
- Buttons: primary hitam penuh ("Deploy now"), secondary outlined ("Talk to Sales"); tombol nav Title Case.
- Code/CLI blocks: Field Mono (third-party reported), gaya terminal, mis. snippet `SignalOps Craft deploy`.
- Hero bertab: tiga tab — "For coding agents", "For AI apps", "For AI teams" (Fase 0). Perilaku tab (klik mengganti panel demo) adalah model interaksi yang teramati di Fase 0 ("hero bertab"); isi tiap panel TIDAK tercatat rinci. Di replika, tab berfungsi mengganti panel; panel "For AI apps" memuat kalimat perluasan yang tercatat ("To ship apps and agents in Sandboxed VMs, with durable backends, powered by 400+ models"); panel lain memuat panel terminal stand-in + penanda isi tidak tercatat. Animasi demo terminal: TIDAK tercatat rinci — replika menampilkan keadaan akhir statis, tanpa animasi mengetik (lihat section 12).
- Dropdown nav: Products dan Resources punya dropdown (per analisis pihak ketiga). Isi dropdown TIDAK tercatat — diisi dari kolom footer bernama sama (pendekatan, lihat section 12).
- Toggle tema footer: System / Light / Dark. Perilaku toggle (mengubah tema situs) teramati sebagai kontrol yang ada; palet tema gelap TIDAK tercatat — di replika, mode gelap membalik palet terang yang tercatat (latar #171717, teks #FAFAFA) dan ditandai sebagai pendekatan (lihat section 12). Mode default: terang; "System" mengikuti preferensi sistem.
- Hover: underline atau sedikit penggelapan saja — tanpa warna, tanpa lift, tanpa shadow (per analisis pihak ketiga).
- Animasi: segitiga hero sebagai objek halus (gentle scale/fade saat load — per analisis pihak ketiga, "never spinning or bouncing"); pillar section reveal saat scroll; product screen fade in. Detail durasi/easing TIDAK tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Segitiga hero statis saat load / hover | load / hover | Segitiga hitam besar di tengah hero posisi dan ukuran identik di screenshot selisih 5 detik; hover tidak menghasilkan gerakan, miring, atau perubahan skala yang terlihat; klaim lama scale/fade halus saat load tidak terkonfirmasi | tidak tercatat | Terverifikasi (batch 9 live 23 Nov 2026 — statis di browser ini) |
| 2 | Menu Products mengembang + hero meredup | klik "Products" | Menu mengembang sebagai panel full-width di bawah nav (Platform Capabilities: "For coding agents / To ship apps and agents / Automated by agents", daftar produk SignalOps Craft AI SDK, Agent Skills, Sandbox, Workflows, Fluid Compute, dsb.), mendorong konten hero ke bawah; hero (headline dan segitiga) berubah hitam → abu-abu selama menu terbuka; klik "Products" lagi menutupnya | tidak tercatat | Terverifikasi (batch 9 live 23 Nov 2026) |
| 3 | Baris logo pelanggan statis | load | Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket sebaris; posisi identik di screenshot selisih 5 detik | tidak tercatat | Terverifikasi (batch 9 live 23 Nov 2026 — statis) |
| 4 | Fade-in section fitur saat scroll | scroll | Section fitur ("Build agents on infrastructure that thinks like them" — Notara; "Ship apps that scale from zero to millions instantly" — Zapline; "Host platforms that serve every customer" — Mintwell) tiba dengan gambar fade-in dari transparan di tepi bawah saat masuk viewport; heading dan kartu "Recently shipped" muncul dengan cara yang sama | tidak tercatat | Terverifikasi (batch 9 live 23 Nov 2026 — fade-in di tepi viewport; durasi tidak terukur karena scroll melompat) |
| 5 | Gambar fitur statis | load / scroll | Ketiga gambar fitur adalah screenshot produk statis (UI Notara, Zapline, Mintwell); tidak ada gerakan di dalamnya | tidak tercatat | Terverifikasi (batch 9 live 23 Nov 2026 — statis) |
| 6 | Demo kode/terminal animasi | auto | Demo kode/terminal di hero bertab beranimasi; detail gerak tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Hero bertab ganti panel demo | klik | Klik tab "For coding agents" / "For AI apps" / "For AI teams" mengganti panel demo | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Toggle tema footer System / Light / Dark | klik | Klik toggle mengganti tema situs; palet tema gelap tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Dropdown nav Resources | klik | Menu dropdown Resources terbuka dari nav; isi dan perilaku belum teramati (batch 9 hanya mengklik "Products") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Resources" dan amati panel + isinya |
| 10 | Hover nav dan tombol | hover | Hover hanya underline atau sedikit penggelapan; tanpa warna, tanpa lift, tanpa shadow | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Elemen video/audio/peta/3D | auto | Tidak ada video, audio, peta, atau 3D terlihat di homepage | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; batch 9: tidak ada elemen video/canvas di page text) |
| 12 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 13 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 14 | Efek mouse-parallax/3D segitiga hero | gerak mouse | Tidak diketahui apakah segitiga punya efek mouse-parallax/3D yang tidak terpicu oleh hover di browser ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan mouse di atas hero di browser lain dan amati segitiga |
| 15 | Durasi/easing fade-in dan menu Products | scroll / klik | Durasi dan easing fade-in section fitur dan pembukaan menu Products tidak terukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: inspeksi DevTools (keyframes, durasi, easing) di Chrome Jo |

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination/load more/infinite scroll — tidak ada yang tercatat di landing publik.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Log in" / "Sign up" → halaman login yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait.
- "Deploy now" → alur deploy (di balik login/signup) — tidak dimasuki, tidak dibangun.
- "Talk to Sales" / "Talk to an Expert" → halaman/kontak sales — isi alur TIDAK tercatat; di replika "Talk to an Expert" menaut ke /enterprise, "Talk to Sales" menaut ke /enterprise (pendekatan — lihat section 12).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan analisis pihak ketiga (TIDAK terverifikasi di sini): phone H2 di 32px/40px dengan −1.6px tracking.

## 11. YANG TIDAK ADA
- TIDAK ADA subhead/subtitle hero terpisah (terkonfirmasi Fase 0) — jangan dikarang subhead.
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada sinyal harga di homepage (pricing hanya di /pricing; harga di homepage TIDAK tercatat).
- Tidak ada "how it works" strip di situs asli. Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH strip "how it works" tiga langkah ("Import a repo", "Push to deploy", "Every branch gets a preview URL") sebagai "fix" audit — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan strip itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole juga merekomendasikan server-render hero CTA sebagai "fix" — replika memang me-render kedua tombol hero di HTML awal (sesuai situs: tombol memang ada di HTML), bukan sebagai tambahan.

## 12. YANG BELUM PASTI
- KONFLIK Zapline: Tole — "Zapline serves over 100 million monthly website visits on SignalOps Craft." Fase 0 (browser live) — "Zapline serves over 100 million monthly requests on SignalOps Craft." Build mengikuti Fase 0 ("requests"). Perlu cek ulang live.
- KONFLIK TOMBOL HERO: Tole — "Talk to sales". Fase 0 — "Talk to Sales". Build mengikuti Fase 0.
- KONFLIK TAB HERO vs BARIS PENDUKUNG: Fase 0 (tab demo) — "For coding agents" / "For AI apps" / "For AI teams". Tole (baris pendukung kanan hero, per analisis pihak ketiga) — "For coding agents" / "To ship apps and agents" / "Automated by agents". Build mengikuti Fase 0 untuk label tab; ketiga baris Tole tetap dibangun sebagai baris pendukung hero. Kemungkinan keduanya merujuk ke elemen yang sama yang dibaca berbeda oleh dua sumber; perlu cek ulang live.
- KONFLIK NAV KANAN: Tole (analisis pihak ketiga) — "Log In" / "Sign Up" / "Get a Demo". Fase 0 (browser live) — "Log in", "Sign up", "Talk to an Expert". Build mengikuti Fase 0.
- Label nav Products / Resources / Enterprise / Pricing: per analisis pihak ketiga dalam catatan Tole; TIDAK terverifikasi di DOM fetch Tole (fetch hanya mengembalikan 47 baris isi utama) dan TIDAK dienumerasi di Fase 0. Perlu verifikasi live.
- Logo strip (Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket): per analisis pihak ketiga dalam catatan Tole; TIDAK terverifikasi di text fetch 22 Nov 2026 dan TIDAK disebutkan di Fase 0. Label pengantar strip tidak tercatat. Perlu verifikasi live.
- Kata "eve" dalam deskripsi situs ("As the team behind Nodeframe, AI SDK and eve") — disalin verbatim dari catatan Tole; kemungkinan artefak transkripsi dari "Sketchpad" (produk SignalOps Craft), TIDAK diperbaiki sesuai aturan verbatim. Perlu verifikasi live.
- Isi panel tab hero (selain kalimat perluasan "To ship apps and agents in Sandboxed VMs, with durable backends, powered by 400+ models") TIDAK tercatat; pemetaan kalimat itu ke panel "For AI apps" adalah pendekatan, bukan hasil observasi. Animasi demo terminal tidak tercatat rinci.
- Posisi persis quote Sonara di homepage TIDAK tercatat (hanya teks + atribusi dari Fase 0); penempatan setelah Pillar 3 adalah pendekatan.
- Isi dropdown Products dan Resources TIDAK tercatat; pengisian dari kolom footer bernama sama adalah pendekatan.
- Palet tema gelap TIDAK tercatat; mode gelap di replika membalik palet terang yang tercatat dan merupakan pendekatan, bukan observasi.
- Detail plan /pricing (fitur per plan, tabel perbandingan, FAQ, CTA per plan) TIDAK tercatat; angka plan (Hobby free; Pro $20/month per deploying seat, $20 usage credit, 14-day trial; Enterprise custom) adalah laporan pihak ketiga Nov 2026 (catatan Tole), TIDAK terverifikasi live di halaman /pricing saat Fase 0.
- Isi /enterprise selain H1 + paragraf pertama TIDAK tercatat.
- Isi halaman lain yang ditautkan footer/nav (Docs, Guides, Customers, Blog, Changelog, Careers, Partners, Contact, Community, Status, Support, About, Open Source, Customer Stories, Investor Relations, dan halaman produk seperti AI Gateway, AI Cloud, Sandboxes, Sketchpad, dsb.) TIDAK tercatat — tidak dibangun pada pass ini.
- Semua nilai hex (#FAFAFA, #171717, #7c7c7c, #cdcdcd) dan nama font (Field Sans, Field Mono) beserta ukuran font (headline-lg 64px, dst.): third-party reported (a style-guide site, a brand-guide blog brand guidelines, Nov 2026), bukan dari SignalOps Craft dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Ship vs SAAT INI: entri Godly mengkurasi "SignalOps Craft"; live site sudah rebrand ke "Agentic Infrastructure" (headline, positioning, dan section mengikuti live site 22 Nov 2026); detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch gagal, tidak ada konten yang bisa diekstrak).
- Baris copyright / baris bawah footer: tidak tercatat di kedua sumber — tidak dibangun.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi SignalOps Craft di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: statistik pelanggan ("millions of agent conversations daily", "over 100 million monthly requests", "over 20,000 companies") adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: product screenshot (Notara, Zapline, Mintwell) dan logo customer tidak bisa disalin mentah — replika memakai panel stand-in yang dibangun dari teks terekam dan wordmark teks, dan mencatatnya sebagai perbedaan di laporan verifikasi.

- KONFLIK ANIMASI SEGITIGA HERO (batch 9, 23 Nov 2026): klaim Tole / generation prompt lama — segitiga hero masuk dengan scale/fade halus saat load ("never spinning or bouncing"). Observasi live batch 9: segitiga posisi dan ukuran identik di screenshot selisih 5 detik dan hover tidak menghasilkan gerakan, miring, atau perubahan skala — terverifikasi STATIS di browser ini. Klaim scale/fade TIDAK terverifikasi; §8A baris 1 diperbaiki mengikuti live. Masih belum diketahui apakah ada efek mouse-parallax/3D yang tidak terpicu oleh hover browser ini.
- KONFLIK LOGO STRIP (batch 9, 23 Nov 2026): daftar logo kini TERVERIFIKASI live (Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket, posisi statis) — menutup ketidakpastian §12 lama soal logo strip. Perbedaan ejaan: batch 9 menulis "OrbitX" (satu kata), sementara catatan Tole menulis "OrbitX"; perlu cek ulang live ejaan persisnya.
- KONFLIK ISI DROPDOWN PRODUCTS (batch 9, 23 Nov 2026): isi dropdown Products yang dulu TIDAK tercatat kini sebagian terverifikasi live — panel full-width di bawah nav berisi Platform Capabilities ("For coding agents / To ship apps and agents / Automated by agents") dan daftar produk (SignalOps Craft AI SDK, Agent Skills, Sandbox, Workflows, Fluid Compute, dsb.), dan membuka menu meredupkan hero hitam → abu-abu. Ini sekaligus menjelaskan asal tiga baris pendukung Tole: ketiganya muncul sebagai isi panel menu Products, bukan (hanya) baris pendukung hero — konflik tab-vs-baris pendukung di atas perlu dibaca ulang dengan temuan ini. Isi dropdown Resources MASIH belum teramati.
- KONFLIK REVEAL PILLAR / PRODUCT SCREEN (batch 9, 23 Nov 2026): klaim lama "pillar section reveal" dan "product screen fade in" yang dulu hanya klaim Tole kini TERVERIFIKASI live sebagai fade-in dari transparan di tepi bawah viewport saat scroll (termasuk heading/kartu "Recently shipped" — elemen yang tidak tercatat di spesifikasi lama). Durasi/easing fade-in TIDAK terukur (scroll melompat) dan masih BELUM TERAMATI.
