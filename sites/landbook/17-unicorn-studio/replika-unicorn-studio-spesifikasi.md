# SPESIFIKASI REPLIKA — Stackline Nine
# URL: https://stacklinenine.example
# JENIS SITUS: SaaS/dashboard (studio desain untuk grafis animasi/interaktif WebGL) — landing page
# Tanggal observasi: 22 Nov 2026 (the gallery batch 2, research 22 Nov 2026)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/landbook-research-2-2026-11-22.md (§7, observasi live)
# dan ~/workspace/replika-website/landbook-fase-0-batch2-2026-11-22.md (§7, Fase 0).
# Tidak ada nama font yang dipublikasikan — jangan karang nama font.

---

## 1. IDENTITAS
- Nama situs: Stackline Nine
- URL: https://stacklinenine.example
- JENIS SITUS: SaaS/dashboard — studio desain untuk grafis animasi/interaktif (WebGL) — landing page produk. Bukan toko, bukan blog, bukan portofolio, bukan company profile biasa.
- the gallery detail URL: https://stacklinenine.example
- the gallery: 10 saves, Verified Nov 13; Category Landing; styles Black & White, Animation, Cards; industries Design, Tech; typography Sans Serif; types SaaS, Software; Sections 11, Headlines 5, History 1.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage + halaman Pricing + halaman Templates + halaman Docs (dan halaman lain dari menu/footer — lihat di bawah).
- Halaman utama (ditiru dulu): Homepage — https://stacklinenine.example
- Halaman 2: Pricing — https://stacklinenine.example — dicapai dari tautan "Pricing" di header. Berisi toggle Monthly/Yearly, dua tier (Free dan Legend), tabel perbandingan, dan FAQ.
- Halaman 3: Templates — dicapai dari tautan "Templates" di header. Isi lengkap halaman Templates TIDAK tercatat dalam observasi ini (hanya grid Templates di homepage yang tercatat) — lihat section 12.
- Halaman 4: Docs — dicapai dari tautan "Docs" di header (menurut Fase 0). Isi lengkap halaman Docs TIDAK tercatat dalam observasi ini — lihat section 12.
- Menu header — DUA VERSI TERCATAT (konflik, lihat section 12):
  - Versi research (observasi live homepage): "Pricing", "Templates", "Community", "Help Center", "Log in", "Try for free" (tombol hitam).
  - Versi Fase 0: "Docs", "Templates", "MCP", "Pricing"; "Sign up"; "Log in".
- Footer (Fase 0): Resources (Getting Started, Changelog, Embed, Events, Performance, Templates), Company (About, CodeHub, X/Twitter, YouTube, Terms, Privacy), Support (Chatroom, Documentation, FAQs, Hire an expert).
- Footer (research): kolom Product, Resources, Company, Legal, social icons, "© 2025 Stackline Nine".
- Hierarki: homepage halaman primer; Pricing, Templates, Docs halaman sekunder. Urutan replikasi: Home + Templates + Pricing + Docs (menurut Fase 0).
- Di balik login/paywall: editor desain itu sendiri (Sign up / Log in) — hanya tampilannya dari luar yang bisa ditiru (screenshot editor di homepage), bukan isi di dalamnya.
- Sifat konten: STATIS yang dibangun di sekitar scene WebGL/3D interaktif yang bisa di-drag (Flowing ribbon, Persistent Glitch, Spa Glass, Grassy Sphere, Rocket Part, Tracing Paper) plus video launch film ("Play the launch film"). Tanpa audio/peta/embed sosial. Bahasa Inggris saja. Gelap by default DENGAN toggle "Switch to light" (ikon bulan di header).
- Perilaku loading teramati: halaman pertama tampil hitam kosong tanpa elemen dan baru muncul setelah ~10 detik — halaman WebGL berat. (Catatan kejujuran loading Fase 0: "Stackline Nine awalnya kosong dan butuh ~10 detik untuk muncul".)

## 3. PALET WARNA (perkiraan visual)
- Latar halaman (gelap, default): hitam ~#000000 (perkiraan) — hero hitam, footer hitam.
- Header: pill putih ~#FFFFFF (perkiraan) — header berupa pill putih di tengah halaman, dengan teks/logo gelap di atasnya.
- Tombol "Try for free" di header: hitam ~#000000 (perkiraan) dengan teks putih.
- Tombol "Export" di panel editor: ungu ~#756CA6 (perkiraan, dari palet the gallery).
- Palet yang dipublikasikan the gallery (verbatim, disalin persis dari halaman detail the gallery — warna-warna ini berasal dari scene/template WebGL di situs, BUKAN nilai dari stylesheet): #C94B5A, #8B3736, #B8543A, #97402B, #CF5243, #A73347, #94274E, #F2757A, #D43E72, #756CA6.
- Teks utama di area gelap: putih ~#FFFFFF (perkiraan).
- Teks sekunder: abu ~#8A8A8A (perkiraan).
- Tidak ada warna aksen tunggal yang dominan di luar palet scene di atas; tombol "Export" ungu adalah satu-satunya aksen warna yang tercatat secara eksplisit di UI editor.

## 4. TIPOGRAFI
- the gallery: Sans Serif saja. Tidak ada nama font-family yang dipublikasikan — jangan karang nama font.
- Live: plain sans untuk nav/body, headline sans besar; editor UI memakai label sans kecil dan label teknis mono-ish (mis. "W1440 H900").
- Berat font: tidak terverifikasi secara spesifik — catat yang teramati saja (headline besar sans, body sans biasa). Jangan menebak berat font; jangan membuat headline extra-bold.
- Radius sudut: header berbentuk pill (membulat penuh); tombol membulat; kartu template membulat (gaya Cards menurut the gallery). Nilai radius persis tidak tercatat.
- Bayangan: tidak tercatat secara eksplisit.
- Garis pemisah: tidak tercatat secara eksplisit.

## 5. LAYOUT UMUM
- Homepage: satu halaman panjang dengan header pill putih yang diposisikan di tengah (centred) di atas hero hitam.
- Hero: latar hitam, teks rata tengah (headline besar di tengah).
- Editor preview: screenshot/UI editor lebar penuh di bawah hero — panel kiri (Layers), kanvas tengah, panel kanan (Artboard/Breakpoints/Export).
- Section Templates: grid kartu scene.
- Section Features: kartu-kartu fitur.
- Section How it works: 3 langkah bernomor.
- Case studies: kartu-kartu studi kasus.
- Testimoni: kartu-kartu kutipan.
- CTA: teks besar + tombol "Try for free".
- Footer: hitam, kolom-kolom tautan + social icons + baris copyright.
- Lebar maksimum, padding sisi, dan jarak antar-section persis TIDAK tercatat dalam observasi — jangan dikarang; pakai nilai yang wajar dan konsisten dengan tampilan yang teramati, dan catat sebagai perkiraan di laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai observasi live):
1. Header (white pill, centred)
2. Hero (hitam) — "Design something attention-worthy." / "Craft interactive graphics that ship."
3. Editor preview — screenshot/UI editor Stackline Nine (panel Layers, kanvas tengah, panel kanan Artboard/Breakpoints)
4. Templates — grid kartu scene
5. Features — "No code. No plugins. Just drag, drop, and ship."
6. How it works — 3 langkah
7. Case studies
8. Testimoni — "Loved by designers."
9. CTA — "Design something attention-worthy." + "Try for free"
10. Footer (hitam)

Halaman Pricing (https://stacklinenine.example atas ke bawah):
1. Header (sama dengan homepage)
2. Toggle Monthly / Yearly SAVE 30%
3. Dua tier: Free dan Legend
4. Tabel perbandingan (isi TIDAK tercatat — lihat section 12)
5. FAQ — 4 pertanyaan (jawaban TIDAK tercatat — lihat section 12)
6. Footer (sama dengan homepage)

the gallery sections (11, label milik the gallery sendiri, BUKAN urutan halaman): Features, Features, Features, Features, Features, Footer, CTA, Case study, Case study, Brands, Hero. the gallery mencatat satu section "Brands" (logo) — nama brand/logo TIDAK tercatat dalam observasi live, jadi tidak ada baris logo yang dibangun; lihat section 12.

## 7. PER SECTION
### 7.1 Header (white pill, centred)
- Bentuk: pill putih, diposisikan di tengah halaman (centred), di atas hero hitam.
- Kiri: logo "Stackline Nine".
- Menu (versi research, observasi live homepage), berurutan: "Pricing", "Templates", "Community", "Help Center", "Log in", "Try for free" (tombol hitam).
- Toggle tema: "Switch to light" dengan ikon bulan di header (Fase 0). Situs gelap by default; toggle ini mengganti ke tema terang.
- TIDAK ADA: ikon pencarian, keranjang, pengalih bahasa.
- Catatan konflik: Fase 0 mencatat menu header "Docs", "Templates", "MCP", "Pricing"; "Sign up"; "Log in" — berbeda dengan versi research. Spesifikasi ini memakai versi research untuk build homepage (sumber observasi live), dan mencatat konflik di section 12.

### 7.2 Hero (hitam)
- Latar: hitam.
- Headline (verbatim, berurutan):
  - "Design something attention-worthy."
  - "Craft interactive graphics that ship."
- Copy (verbatim): "Stackline Nine is the fastest way to design and ship interactive WebGL scenes — no code, no plugins, no headaches."
- Tombol: "Try for free" dan "Browse templates".
- Di bawah tombol: "No credit card required".
- TIDAK ADA: teks lain di hero yang tercatat. Kanvas WebGL interaktif hero TIDAK ter-render di observasi (lihat section 12) — hero tampil sebagai teks di atas latar hitam.

### 7.3 Editor preview
- Bentuk: screenshot/UI editor Stackline Nine lengkap, lebar penuh, di bawah hero.
- Panel kiri "Layers" — daftar layer, berurutan (verbatim): "Ribbon", "Film Grain", "3D Colonnade Corridor", "Image", "Background", "Persistent Glitch", "Spa Glass", "Grassy Sphere", "Rocket Part".
- Kanvas tengah: area scene dengan panel "Stackline Nine Agent" — prompt, berurutan (verbatim): "Make it pop", "Add a 3D element", "Change the background".
- Panel kanan — berurutan (verbatim): "Artboard W1440 H900", "Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px", "Export" (tombol ungu), "Share", "HD", "66%" (zoom).
- Sifat: di situs asli ini adalah screenshot editor (statis di capture); editor interaktif yang sebenarnya ada di balik login. Di replika, bangun sebagai UI statis sesuai deskripsi di atas; scene WebGL di kanvas dibangun sebagai canvas/placeholder visual sesuai deskripsi dan dicatat sebagai perbedaan di laporan verifikasi.

### 7.4 Templates
- Judul section: "Templates".
- Grid kartu scene — nama scene, berurutan (verbatim): "Ribbon", "Film Grain", "3D Colonnade Corridor", "Spa Glass", "Grassy Sphere", "Rocket Part", "Persistent Glitch".
- Setiap kartu adalah kartu scene (gambar/thumbnail scene + nama). Deskripsi tambahan per kartu, harga, atau tombol per kartu TIDAK tercatat — jangan dikarang.
- Scene lain yang disebut Fase 0 (tidak di grid homepage): "Flowing ribbon", "Tracing Paper" — dicatat di sini, bukan di grid.

### 7.5 Features
- Judul section: "Features".
- Headline (verbatim): "No code. No plugins. Just drag, drop, and ship."
- Kartu fitur — nama kartu, berurutan (verbatim): "Drag & drop", "Real-time preview", "Export anywhere", "3D scenes", "Animations", "Templates".
- Teks isi per kartu TIDAK tercatat dalam observasi — jangan dikarang; kartu dibangun dengan nama saja (lihat laporan verifikasi).

### 7.6 How it works
- Judul section: "How it works".
- 3 langkah bernomor (verbatim):
  1. "Pick a template."
  2. "Make it yours."
  3. "Ship it."
- Teks isi per langkah TIDAK tercatat — jangan dikarang.

### 7.7 Case studies
- Judul section: tidak tercatat secara eksplisit (the gallery mencatat dua section "Case study").
- Kartu studi kasus — satu judul tercatat (verbatim): "How we built the Stackline Nine homepage" — diikuti "etc." dalam catatan observasi, artinya ada kartu lain yang judulnya TIDAK tercatat.
- Isi lengkap case studies TIDAK tercatat — jangan dikarang; lihat section 12.

### 7.8 Testimoni
- Judul section (verbatim): "Loved by designers."
- Kartu testimoni: kutipan-kutipan (testimonial quotes) — isi kutipan, nama, dan peran TIDAK tercatat dalam observasi — jangan dikarang; lihat section 12.

### 7.9 CTA
- Headline (verbatim): "Design something attention-worthy."
- Tombol: "Try for free".
- Teks lain di CTA TIDAK tercatat — jangan dikarang.

### 7.10 Footer (hitam)
- Latar: hitam.
- Kolom (versi research): Product, Resources, Company, Legal.
- Kolom + tautan (versi Fase 0): Resources — "Getting Started", "Changelog", "Embed", "Events", "Performance", "Templates"; Company — "About", "CodeHub", "X/Twitter", "YouTube", "Terms", "Privacy"; Support — "Chatroom", "Documentation", "FAQs", "Hire an expert".
- Social icons: ada (platform persis TIDAK tercatat secara eksplisit di research; Fase 0 menyebut CodeHub, X/Twitter, YouTube di kolom Company dan Chatroom di Support).
- Baris copyright (verbatim): "© 2025 Stackline Nine".
- Isi kolom Product dan Legal (tautan per tautan) TIDAK tercatat — jangan dikarang; lihat section 12.

### 7.11 Halaman Pricing (https://stacklinenine.example)
- Toggle (verbatim): "Monthly" / "Yearly SAVE 30%".
- Tier 1 — "Free" — "$0/mo" — deskripsi (verbatim): "For trying out Stackline Nine." — fitur (verbatim, berurutan): "8 publishes with Stackline Nine logo", "250 MCP changes/mo", "50 Agent credits trial", "720p", "30fps", "No commercial license".
- Tier 2 — "Legend" — "$14/mo billed yearly $168" — deskripsi (verbatim): "For professionals shipping real work." — fitur (verbatim, berurutan): "Unlimited publishes without logo", "Unlimited MCP changes", "200 Agent credits/mo", "1080p+", "60fps+", "Commercial license", "JSON export", "30MB 3D model upload", "Video scenes up to 15MB", "Production mode CDN", "Folders, versioning & backups" — tombol (verbatim): "Start free trial".
- Harga bulanan tier Legend saat toggle Monthly (bukan Yearly) TIDAK tercatat — jangan dikarang; toggle di replika menampilkan harga yang tercatat untuk Yearly dan menandai harga Monthly sebagai tidak tercatat (lihat laporan verifikasi).
- Di bawah tier: tabel perbandingan (comparison table) — ISI TABEL TIDAK TERCATAT (baris/kolom/nilai tidak ada di catatan) — jangan dikarang; tabel dibangun dengan penanda bahwa isinya tidak tercatat.
- FAQ — pertanyaan (verbatim, berurutan): "What is Stackline Nine?" / "Can I use it for commercial projects?" / "What is MCP?" / "Can I cancel anytime?" — JAWABAN TIDAK TERCATAT — jangan dikarang; FAQ dibangun dengan pertanyaan saja dan penanda bahwa jawabannya tidak tercatat.
- Tombol CTA tier Free TIDAK tercatat secara eksplisit (hanya "Start free trial" untuk Legend yang tercatat) — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Toggle tema "Switch to light" (ikon bulan di header): mengganti tema gelap default ke tema terang. Perilaku persis di tema terang (label tombol, ikon) TIDAK tercatat — label balik diasumsikan "Switch to dark" dan dicatat sebagai asumsi di laporan verifikasi.
- Toggle Monthly/Yearly di halaman Pricing ("Monthly" / "Yearly SAVE 30%"): mengganti harga yang ditampilkan; harga Monthly Legend tidak tercatat (lihat §7.11).
- Header pill putih: posisi centred; perilaku saat scroll (fixed/menyusut/hilang) TIDAK tercatat — jangan dikarang.
- Editor preview: di situs asli berupa screenshot editor (statis di capture); panel Layers/artboard/breakpoints adalah UI statis, bukan komponen interaktif yang teramati. Di replika dibangun sebagai UI statis.
- "Stackline Nine Agent" prompts ("Make it pop", "Add a 3D element", "Change the background"): tampil sebagai prompt di panel kanvas; perilaku klik TIDAK teramati — jangan dibuat interaktif di luar tampilan.
- Grid Templates: kartu scene; perilaku klik/hover TIDAK teramati secara spesifik.
- Scene WebGL: interaktif dan bisa di-drag di situs asli (Flowing ribbon, Persistent Glitch, Spa Glass, Grassy Sphere, Rocket Part, Tracing Paper); observasi live Chrome Jo 23 Nov 2026: hero ter-render dan bentuk iridescent-nya bermorfosis terus saat diam; drag scene template belum teramati. Di replika, scene dibangun sebagai canvas/placeholder visual sesuai deskripsi dan dicatat sebagai perbedaan.
- Video launch film ("Play the launch film" — Fase 0): keberadaan tombol/link ini tercatat di Fase 0, tetapi posisi dan perilakunya TIDAK tercatat dalam observasi live homepage — jangan dibangun sebagai elemen yang posisinya dikarang; dicatat di section 12.
- Loading: halaman pertama tampil hitam kosong sebelum konten muncul (halaman WebGL berat) — ~10 detik di riset + Fase 0, ~5 detik di observasi live Chrome Jo 23 Nov 2026. Di replika, perilaku ini dibangun sebagai layar hitam sesaat sebelum konten tampil; durasi persis replika dicatat di laporan verifikasi (bukan klaim 10 detik yang sama persis).
- Animasi: situs ini bergaya Animation (the gallery); animasi spesifik per section TIDAK tercatat secara detail — jangan mengarang animasi baru.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Morph bentuk iridescent hero | kontinu (saat diam) | Bentuk iridescent hero bermorfosis terus: blob bulat dengan rim pink menjadi kubah lebih besar yang naik dari bawah, warna bergeser; jelas berbeda antar dua screenshot berjarak 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 2 | Scene hero pinned/mengembang saat scroll, mockup editor terungkap | scroll | Scene hero pinned dan mengembang saat scroll, menampilkan mockup editor dengan lapisan "Ribbon", "Film Grain", "3D Colonnade Corridor", "Image", "Background", "Stackline Nine Agent" | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 3 | Heading glitch/scramble | scroll | Heading "When creating gets easier, standing out gets harder." ter-render dengan huruf yang visibly glitch/scramble di tengah animasi | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 4 | Toggle tema "Switch to light" | klik | Klik mengganti seluruh halaman seketika ke tema terang (latar off-white, teks hitam; tombol menjadi "Switch to dark"); selesai di screenshot berikutnya | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 5 | Hover CTA "Start creating for free" | hover | Saat hover tombol menampilkan isian gradien biru/pink iridescent (sebelumnya putih polos); apakah gradien dipicu hover atau menganimasi sendiri tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026) |
| 6 | Loading halaman hitam kosong | load | Header, bar promo ("Get One Year 30% off with promocode BLACKFRIDAY30. Ends Nov. 30th.") dan nav termuat sekaligus, tetapi badan halaman hitam kosong saat tiba; hero ter-render selama rest 5 detik; teks preloader tidak ada yang terlihat | ~5 detik (observasi live Chrome Jo 23 Nov 2026; ~10 detik di riset + Fase 0) | Terverifikasi (sumber: observasi live Chrome Jo 23 Nov 2026 + riset + Fase 0) |
| 7 | Toggle Monthly/Yearly (Pricing) | klik | Mengganti harga yang ditampilkan; harga Monthly tier Legend tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Video launch film ("Play the launch film") | klik | Keberadaan tombol/link tercatat di Fase 0; posisi dan perilakunya tidak tercatat dalam observasi live homepage; sengaja tidak diklik di observasi 23 Nov 2026 (video/audio) | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 9 | Drag scene template | drag | Grid template bisa di-drag ("Ribbon", "Persistent Glitch", "Spa Glass", "Grassy Sphere", "Rocket Part", "Tracing Paper") dengan instruksi "Drag the scenes around"; drag tidak dilakukan saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag tiap scene template dan catat respons scene |
| 10 | "Stackline Nine Agent" prompts | klik | Prompt tampil di panel kanvas ("Make it pop", "Add a 3D element", "Change the background"); perilaku klik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap prompt Stackline Nine Agent dan catat apa yang berubah di kanvas |
| 11 | Grid Templates (klik/hover kartu scene) | klik/hover | Kartu scene; perilaku klik/hover tidak teramati secara spesifik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik/hover tiap kartu template dan catat tujuannya |
| 12 | Animasi section lain saat scroll | scroll | Logo klien (Paystream, a commerce platform, Intercom, Supabase, xAI, Mistral AI…) dan section launch-film terlihat saat scroll; animasi reveal masing-masing tidak tercatat detail | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: animasi reveal tiap section di bawah heading glitch |
| 13 | Header pill putih | scroll | Header pill putih posisi centred; perilaku saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku header saat scroll |
| 14 | Hover state komponen lain | hover | Hover state elemen/kartu lain tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap elemen dan kartu template |
| 15 | "Start creating for free" (tujuan klik) | klik | Tombol tidak diklik saat observasi (akan mengarah ke sign-up); tujuan dan perilaku klik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan catat tujuannya (tanpa menyelesaikan sign-up) |
| 16 | Halaman Templates/Pricing | navigasi | Halaman Templates dan Pricing tidak dibuka di observasi 23 Nov 2026; animasi/interaksi di kedua halaman tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman Templates dan Pricing dan catat animasinya |

- State komponen: loading state teramati (halaman hitam kosong ~10 detik). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK tercatat ada di situs ini — jangan dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang tercatat: navigasi — klik "Pricing" di header → halaman Pricing; klik "Templates" → halaman Templates; klik "Try for free" → (tujuan tidak tercatat; kemungkinan sign-up — jangan dikarang); klik "Log in" → login (editor di balik login).
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Breakpoints TERCATAT di panel editor (bukan hasil pengamatan layout responsif): "Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px".
- Perilaku layout tablet/mobile situs asli BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi, dan tidak dilakukan pergantian ukuran perangkat. Jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login di halaman publik).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada harga di homepage (harga hanya di halaman Pricing).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat; tidak ada peta, embed sosial, atau pengalih bahasa yang tercatat.
- Tidak ada tombol "back to top" yang tercatat.
- Editor desain di balik login TIDAK dibangun — dicatat sebagai batasan.
- Halaman Templates dan Docs TIDAK dibangun sebagai halaman terpisah (konten tidak cukup tercatat) — dicatat sebagai batasan; tautan Templates di header mengarah ke section Templates di homepage.

## 12. YANG BELUM PASTI
- Isi lengkap case studies: hanya satu judul tercatat ("How we built the Stackline Nine homepage"); judul dan isi kartu lain TIDAK tercatat — JANGAN dikarang.
- Isi testimoni "Loved by designers.": kutipan, nama, dan peran TIDAK tercatat — JANGAN dikarang.
- Isi tabel perbandingan pricing: baris, kolom, dan nilai TIDAK tercatat — JANGAN dikarang.
- Jawaban FAQ pricing ("What is Stackline Nine?" / "Can I use it for commercial projects?" / "What is MCP?" / "Can I cancel anytime?") TIDAK tercatat — JANGAN dikarang.
- Isi lengkap halaman Templates dan halaman Docs: TIDAK tercatat — halaman ini tidak dibangun; lihat section 11.
- Isi kolom footer Product dan Legal (tautan per tautan): TIDAK tercatat — JANGAN dikarang.
- Teks isi per kartu Features (Drag & drop, Real-time preview, Export anywhere, 3D scenes, Animations, Templates) TIDAK tercatat — JANGAN dikarang.
- Teks isi per langkah How it works TIDAK tercatat — JANGAN dikarang.
- KONFLIK MENU HEADER: research mencatat "Pricing", "Templates", "Community", "Help Center", "Log in", "Try for free"; Fase 0 mencatat "Docs", "Templates", "MCP", "Pricing"; "Sign up"; "Log in". Keduanya dicatat di sini; build memakai versi research. Perlu dicek ulang di situs asli.
- KONFLIK KOLOM FOOTER: research mencatat kolom Product, Resources, Company, Legal; Fase 0 mencatat Resources, Company, Support (dengan daftar tautan). Perlu dicek ulang di situs asli.
- Section "Brands" (the gallery): ada menurut the gallery, tetapi nama brand/logo TIDAK tercatat dalam observasi live — perlu dicek ulang.
- Video launch film ("Play the launch film", Fase 0): posisi dan perilaku TIDAK tercatat dalam observasi live — perlu dicek ulang.
- Label/ikon toggle tema di mode terang: TIDAK tercatat (hanya "Switch to light" dengan ikon bulan di mode gelap yang tercatat).
- Harga Monthly tier Legend (saat toggle Monthly): TIDAK tercatat — hanya "$14/mo billed yearly $168" yang tercatat.
- Tombol CTA tier Free di halaman Pricing: TIDAK tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang): TIDAK tercatat.
- Layout tablet/mobile: BELUM TERVERIFIKASI.
- Kanvas WebGL hero: TIDAK ter-render di observasi — tampilan visual persis scene hero tidak terverifikasi; replika memakai placeholder visual sesuai deskripsi.
- Halaman pertama tampil hitam kosong ~10 detik: durasi persis (apakah selalu ~10 detik atau tergantung perangkat) TIDAK terverifikasi lebih lanjut.
- Halaman di balik login/paywall: editor desain (Sign up / Log in) — isi di dalamnya tidak bisa direplikasi penuh, hanya tampilan luarnya (screenshot editor di homepage).
- Konten dinamis: tidak ada harga live/stok/feed yang tercatat; harga pricing adalah snapshot saat observasi (22 Nov 2026).
- Foto/gambar berhak cipta: thumbnail scene/template dan screenshot editor tidak bisa disalin mentah — replika memakai pengganti visual (canvas/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Palet the gallery (#C94B5A, #8B3736, #B8543A, #97402B, #CF5243, #A73347, #94274E, #F2757A, #D43E72, #756CA6) adalah warna-warna scene/template yang dipublikasikan the gallery, BUKAN nilai dari stylesheet situs — hex di sini adalah perkiraan visual/publikasi the gallery.
