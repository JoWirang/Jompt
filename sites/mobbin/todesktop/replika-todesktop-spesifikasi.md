# SPESIFIKASI REPLIKA — SyncHarbor 35 (syncharbor35.example)
# URL situs asli: https://syncharbor35.example
# URL Mobbin (sumber capture): https://syncharbor35.example
# JENIS SITUS: Halaman section (Hero Section) dari situs marketing/landing dev-tool —
# BUKAN satu layar aplikasi penuh dan BUKAN homepage penuh. Target replika adalah
# HERO SECTION SyncHarbor 35 saja, seperti dikurasi Mobbin.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live homepage + halaman
# section Mobbin). Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan SyncHarbor 35 di situsnya
# (ditegaskan di catatan Tole) dan TIDAK ADA analisis pihak ketiga yang dikutip di kedua
# sumber. SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Mobbin,
# bukan nilai dari stylesheet. Tidak ada hex "third-party reported" di sini.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/20-syncharbor35/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch2-2026-11-22.md (Fase 0, layar no. 10).
# PENTING — RUANG LINGKUP: catatan Fase 1 Tole mengaudit SELURUH homepage live
# (wall of love, "The Voltframe ops stack", pricing Essential/Performance/Scale/Enterprise,
# FAQ, cross-sell "Want something simpler?"). Semua itu di LUAR target: Mobbin hanya
# mengkurasi Hero Section, dan Fase 0 menegaskan target replika adalah HERO SECTION saja.
# Section homepage di luar hero TIDAK dibangun pada pass ini dan TIDAK dicantumkan sebagai
# isi replika; ringkasannya hanya dicatat di section 12 sebagai konteks yang tidak dibangun.
# Chrome Mobbin (nav atas Mobbin, breadcrumb, judul halaman Mobbin, tombol Save/Copy,
# chip tag, pil mengambang "See similar", dan "Explore similar sections" di bawah hero)
# BUKAN bagian hero SyncHarbor 35 — tidak dibangun.

---

## 1. IDENTITAS
- Nama situs: SyncHarbor 35
- URL situs asli: https://syncharbor35.example
- URL Mobbin (capture yang diamati): https://syncharbor35.example
- JENIS SITUS: Halaman section — Hero Section dari situs marketing dev-tool (end-to-end Voltframe: build, sign, distribute, update). BUKAN satu layar aplikasi penuh; BUKAN homepage penuh.
- Judul halaman Mobbin (chrome Mobbin, BUKAN bagian hero): "SyncHarbor 35". Tag Mobbin: "Hero Section", "Technology", "Motion", "Glass".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (22 Nov 2026) plus halaman section Mobbin; Fase 0 dari capture video/section Mobbin di browser (frame diam setelah "Unable to play media.").

## 2. PETA SITUS
- Arsitektur: situs asli SyncHarbor 35 adalah situs marketing BANYAK HALAMAN (homepage + Docs, Changelog, Blog, dan halaman produk), tetapi YANG DITIRU pada pass ini HANYA SATU SECTION: Hero Section homepage, seperti dikurasi Mobbin. Replika ini SATU SECTION dalam satu file HTML — bukan homepage penuh, bukan multi-page.
- Halaman yang jadi target: Hero Section homepage SyncHarbor 35 (satu section).
- Navigasi di dalam hero (terverifikasi di Fase 0, capture Mobbin): logo SyncHarbor 35 + "for Voltframe", "Products" (dropdown), "Docs", "Changelog", "Blog", "Log in" (tombol pill, kanan atas). URL tiap item nav TIDAK tercatat di kedua sumber — lihat section 12.
- Halaman di balik login/paywall: "Log in" mengarah ke aplikasi/produk yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: hero STATIS (teks/tombol tetap) dengan elemen video/section di Mobbin — capture Mobbin adalah video looping yang mula-mula menampilkan "Unable to play media." lalu me-render satu frame diam; video tidak terputar di sesi Fase 0, jadi gerakan/animasi TIDAK bisa dideskripsikan (lihat section 12). Tag Mobbin "Motion" dan "Glass" adalah satu-satunya bukti adanya motion/glass treatment — perlakuannya tidak teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: DARK MODE (latar near-black, teks putih).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet)
- Canvas hero: near-black, bukan hitam murni — perkiraan visual #0a0a0f (gelap kebiruan).
- Glow di bawah hero: ungu/biru gelap yang lembut — perkiraan visual #2a1a5e (ungu) / #1e3a8a (biru), sebagai glow radial samar di bawah headline.
- Panel biru pucat di bawah jendela Terminal: perkiraan visual #c7d8f5 (biru sangat pucat).
- Teks headline: putih — perkiraan visual #ffffff.
- Teks sekunder (subheading, deskripsi fitur, nav): abu — perkiraan visual #9aa0b0.
- Tombol utama "Start free trial ›": biru — perkiraan visual #2563eb (biru terang).
- Tombol sekunder "Read docs": abu gelap — perkiraan visual #1f2937 (abu gelap) dengan teks putih/abu terang.
- Ikon Voltframe di headline: biru — perkiraan visual #47848f / #2f7fb8 (biru Voltframe).
- Jendela Terminal: panel gelap dengan title bar gelap — perkiraan visual #111827 (panel) / #1f2937 (title bar).
- Tidak ada warna lain yang terverifikasi. Dekorasi: garis diagonal samar di latar hero.
- Tidak ada hex atau nama font yang dipublikasikan SyncHarbor 35 — jangan klaim nilai di atas sebagai nilai stylesheet.

## 4. TIPOGRAFI
- Satu keluarga geometric sans yang bersih di seluruh hero (nama font TIDAK dipublikasikan SyncHarbor 35 dan TIDAK tercatat di kedua sumber — jangan karang nama font).
- Headline: besar, bold, sans-serif geometris, putih; satu h1.
- Badge pill: kecil, huruf kapital semua ("⚡ END-TO-END VOLTFRAME").
- Subheading: ukuran sedang, abu, satu baris.
- Tombol: teks sedang, "Start free trial ›" (dengan "›") dan "Read docs".
- Judul kolom fitur: sedang, putih, bold; deskripsi kolom: kecil, abu.
- Teks Terminal: mono kecil ("Terminal", "Thu 9 May 15:09", prompt "alex@syncharbor35…").
- Berat font: headline bold (teramati); jangan dibuat extra-bold/heavy.
- Radius sudut: tombol pill membulat (tombol "Log in" berbentuk pill; tombol hero membulat sedang); jendela Terminal bersudut membulat kecil. Bayangan: glow lembut ungu/biru di bawah hero. Divider: garis diagonal samar sebagai dekorasi latar.

## 5. LAYOUT UMUM
- Hero satu section, desktop landscape, dark mode; konten terpusat dalam satu kolom (headline, subheading, tombol di tengah — seperti teramati di capture; nilai padding/lebar maksimum persis TIDAK terukur — lihat section 12).
- Urutan vertikal di dalam hero: header/nav hero → badge pill → headline → subheading → dua tombol → tiga kolom fitur → jendela Terminal macOS di atas panel biru pucat.
- Latar near-black dengan glow ungu/biru gelap di bawah dan dekorasi garis diagonal samar.
- Tidak ada footer, tidak ada section lain — hero saja.

## 6. URUTAN SECTION PER HALAMAN
Satu-satunya yang dibangun (atas ke bawah):
1. Header / nav hero SyncHarbor 35 (logo + "for Voltframe", Products, Docs, Changelog, Blog, Log in)
2. Badge pill "⚡ END-TO-END VOLTFRAME"
3. Headline "Release, Secure and Scale your Voltframe [ikon Voltframe biru] App"
4. Subheading "Effortless deployment, robust security and seamless auto-updates."
5. Tombol "Start free trial ›" (biru) dan "Read docs" (abu gelap)
6. Tiga kolom fitur (Upload your app / Bulletproof your App / Ensure smooth distribution)
7. Jendela Terminal macOS ("Terminal", "Thu 9 May 15:09", prompt "alex@syncharbor35…") di atas panel biru pucat
- TIDAK DIBANGUN (chrome Mobbin, bukan hero): nav atas Mobbin ("MCP / Customers / Pricing / Log in / Join for free"), breadcrumb Mobbin "Explore › Sites › Sections", judul "SyncHarbor 35", tombol "Save" / "Copy", chip tag, pil mengambang "See similar", dan "Explore similar sections" di bawah hero (Slideway, Railyard, Nimbus, Panelkit, Orbital, Vaultkey).
- TIDAK DIBANGUN (homepage live di luar hero, tercatat di prompt Tole saja): "Wall of love", "The Voltframe ops stack", "Get started", pricing (Essential / Performance / Scale / Enterprise), FAQ, cross-sell "Want something simpler?" — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav hero
- Kiri: logo SyncHarbor 35 + teks "for Voltframe" di samping logo.
- Tengah/kanan: "Products" (dropdown), "Docs", "Changelog", "Blog".
- Kanan atas: tombol pill "Log in".
- URL tiap item nav TIDAK tercatat di kedua sumber — lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — hero ini satu section statis; tidak dibangun perilaku scroll.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.

### 7.2 Badge pill
- Teks (verbatim, huruf kapital semua): "⚡ END-TO-END VOLTFRAME"
- Bentuk: pill kecil di atas headline.

### 7.3 Headline
- Headline (verbatim, SATU h1): "Release, Secure and Scale your Voltframe [ikon Voltframe biru] App"
- Ikon Voltframe biru terselip di dalam headline, di antara kata "Voltframe" dan "App".
- KONFLIK SUMBER (lihat section 12): text fetch Tole juga mengembalikan varian tanpa spasi "Release, Secure and Scale your VoltframeApp" (kemungkinan animated text treatment). Build mengikuti Fase 0 (capture visual): varian ber-spasi dengan ikon Voltframe.

### 7.4 Subheading
- Teks (verbatim): "Effortless deployment, robust security and seamless auto-updates."

### 7.5 Tombol hero
- Tombol utama (biru): "Start free trial ›" — teks persis termasuk karakter "›".
- Tombol sekunder (abu gelap): "Read docs".
- KONFLIK SUMBER (lihat section 12): catatan Tole menyebut aksi hero "Upload your app". Build mengikuti Fase 0 (capture visual): dua tombol di atas. "Upload your app" TIDAK muncul sebagai tombol di hero yang di-capture; frasa itu muncul sebagai judul kolom fitur (lihat 7.6).

### 7.6 Tiga kolom fitur
Tiga kolom berdampingan di bawah tombol, masing-masing judul + deskripsi (verbatim):
1. "Upload your app" — "Prepare to supercharge your Voltframe app."
2. "Bulletproof your App" — "Vulnerabilities identified, best practices suggested."
3. "Ensure smooth distribution" — "Keep your customers current with reliable updates."
- KONFLIK PENEMPATAN (lihat section 12): catatan Tole menempatkan "Prepare to supercharge your Voltframe app." sebagai supporting line hero di bawah tombol "Upload your app". Fase 0 menempatkannya sebagai deskripsi kolom fitur pertama ("Upload your app"). Build mengikuti Fase 0.

### 7.7 Jendela Terminal macOS
- Jendela Terminal macOS di atas panel biru pucat, di bawah tiga kolom fitur.
- Title bar: "Terminal".
- Teks di dalam jendela (verbatim, sebagian saja yang terbaca): "Thu 9 May 15:09" dan prompt "alex@syncharbor35…" serta fragmen "…tframe-app".
- Bawah jendela Terminal dan sisa hero TERPOTONG oleh tepi capture dan pil "See similar" Mobbin — teks perintah terminal sebagian besar TIDAK TERBACA. Di replika, bagian yang terbaca ditampilkan apa adanya dan sisanya ditandai dengan penanda (lihat section 12) — jangan dikarang.
- Jendela Terminal adalah mockup UI (gambar/panel produk), bukan terminal yang berfungsi.

## 8. KOMPONEN & INTERAKSI
- Badge pill kecil "⚡ END-TO-END VOLTFRAME" di atas headline.
- Dua tombol hero: "Start free trial ›" (biru) dan "Read docs" (abu gelap). Tujuan/URL tautan TIDAK tercatat — tombol dibangun sebagai tautan dengan href "#" dan komentar penjelas; jangan karang URL tujuan.
- Tombol pill "Log in" di nav hero.
- Menu "Products" bertanda dropdown — isi dropdown TIDAK tercatat; dibangun sebagai label dengan indikator dropdown saja, tanpa isi menu yang dikarang.
- Tiga kolom fitur: teks statis, bukan kartu yang bisa diklik (tidak ada perilaku klik yang teramati).
- Jendela Terminal: mockup statis; bukan terminal interaktif.
- Ikon Voltframe biru di dalam headline: elemen visual statis (stand-in SVG — lihat laporan verifikasi).
- Animasi/gerakan: TIDAK BISA dideskripsikan — video Mobbin mula-mula menampilkan "Unable to play media." / 0:00 lalu me-render satu frame diam dan tidak terputar di sesi Fase 0. Tag Mobbin "Motion" dan "Glass" adalah satu-satunya bukti adanya motion/glass treatment; replika menampilkan frame diam (keadaan akhir yang teramati) tanpa animasi yang dikarang.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Glass hero glow bergerak pelan + parallax mockup | auto | Hero kaca dengan cahaya bergerak pelan dan parallax pada mockup produk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Checklist smoke-test + code-analysis menganimasi per langkah | scroll | Checklist menganimasi langkah demi langkah (checking ke passed) saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Feature blocks reveal saat scroll | scroll | Blok fitur muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pricing cards lift + stacking highlight | hover | Kartu pricing terangkat dengan highlight susunan "Everything in X, plus:" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion + aria-expanded | klik | Accordion FAQ dengan animasi tinggi halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Customer wall fade-in + "Click to see" | klik | Dinding pelanggan muncul dengan fade dan interaksi "Click to see" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Video hero looping terputar | auto | Video Mobbin menampilkan "Unable to play media." / 0:00 lalu satu frame diam; video tidak terputar di sesi Fase 0 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video hero di live site dan amati gerakannya |
- Hover state, active/selected state, empty/loading/error state komponen hero: TIDAK tercatat di kedua sumber.
- Filter/sort/search, pagination, accordion, carousel: tidak ada di hero ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di hero ini. Satu-satunya alur: klik tombol hero ("Start free trial ›", "Read docs") atau tautan nav ("Products", "Docs", "Changelog", "Blog", "Log in") → halaman terkait di situs asli (URL tujuan TIDAK tercatat; tidak diikuti saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, web section desktop). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun untuk desktop landscape; fallback responsif dasar (kolom fitur menumpuk di layar sempit) adalah ASUMSI, bukan hasil observasi — dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada section homepage lain di replika ini (wall of love, fitur "The Voltframe ops stack", pricing, FAQ, cross-sell) — bukan karena tidak ada di situs asli, melainkan karena di luar target Hero Section Mobbin.
- Tidak ada chrome Mobbin di replika (nav Mobbin, breadcrumb, judul halaman Mobbin, tombol Save/Copy, chip tag, pil "See similar", "Explore similar sections").
- Tidak ada tombol "Upload your app" sebagai aksi hero di capture Fase 0 (frasa itu adalah judul kolom fitur).
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter di hero ini.
- Tidak ada pemutar video/audio yang berfungsi — video Mobbin tidak terputar ("Unable to play media.").
- Tidak ada footer di hero ini (hero saja, bukan homepage penuh).
- Tidak ada pengalih bahasa atau toggle gelap/terang (hero sudah dark mode).
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan: deduplikasi h1, server-render nav/footer/FAQ, rebuild checklist sebagai HTML, animasi checklist step-by-step, FAQ accordion, dan menamai/menautkan produk low/no-code di cross-sell — itu instruksi format audit lama, BUKAN situs asli, dan sebagian besar di luar cakupan hero ini. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun FAQ, TIDAK membangun cross-sell, TIDAK menganimasikan checklist (tidak ada checklist di hero), dan TIDAK menambahkan elemen apa pun. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Generation prompt Tole juga memerintahkan membangun SELURUH homepage (7 section). Perintah itu SENGAJA tidak diikuti: tugas dan Fase 0 menetapkan target HANYA Hero Section.

## 12. YANG BELUM PASTI
- Gerakan/animasi hero: video Mobbin tidak terputar ("Unable to play media." / 0:00, lalu frame diam) — gerakan, timing, dan glass/motion treatment TIDAK bisa dideskripsikan. Replika menampilkan frame diam. Perlu observasi ulang live site / video yang terputar untuk mendeskripsikan animasi.
- Teks perintah terminal: sebagian besar tidak terbaca ("alex@syncharbor35…", "…tframe-app" saja); bawah jendela Terminal dan sisa hero terpotong oleh tepi capture dan pil "See similar" Mobbin. Perlu observasi ulang dengan capture yang tidak terpotong.
- KONFLIK 1 — Eyebrow/badge: Tole menulis eyebrow "End-to-end Voltframe" (sentence case, tanpa ikon petir); Fase 0 mengamati badge pill "⚡ END-TO-END VOLTFRAME" (kapital semua, dengan "⚡"). Build mengikuti Fase 0 (capture visual).
- KONFLIK 2 — Tombol hero: Tole menulis aksi "Upload your app" (satu tombol); Fase 0 mengamati dua tombol "Start free trial ›" (biru) dan "Read docs" (abu gelap). Build mengikuti Fase 0. Kemungkinan hero live berubah antara fetch Tole dan capture Fase 0, atau fetch Tole menangkap varian lain; perlu cek ulang live.
- KONFLIK 3 — Headline: fetch Tole mengembalikan dua varian ("…Voltframe App" ber-spasi dan "…VoltframeApp" tanpa spasi, kemungkinan animated text treatment); Fase 0 menampilkan varian ber-spasi dengan ikon Voltframe biru. Build mengikuti Fase 0, satu h1.
- KONFLIK 4 — Penempatan "Prepare to supercharge your Voltframe app.": Tole menempatkannya sebagai supporting line hero; Fase 0 sebagai deskripsi kolom fitur "Upload your app". Build mengikuti Fase 0.
- KONFLIK 5 — Nav: Tole menyatakan text fetch tidak mengembalikan label nav ("exact nav items were not verified"); Fase 0 mengamati Products (dropdown), Docs, Changelog, Blog, Log in + logo "for Voltframe". Build mengikuti Fase 0.
- URL tujuan tiap item nav dan kedua tombol hero TIDAK tercatat di kedua sumber.
- Isi dropdown "Products" TIDAK tercatat.
- Teks yang tertutup pil mengambang "See similar" Mobbin di tengah-bawah capture ditandai tidak terlihat — jangan dikarang.
- Nilai padding, lebar maksimum konten, ukuran font persis, dan alignment persis TIDAK terukur dari capture — nilai di replika adalah pendekatan visual dari capture, bukan ukuran terverifikasi.
- Semua nilai hex di section 3 adalah PERKIRAAN VISUAL dari capture Mobbin; tidak ada hex yang dipublikasikan SyncHarbor 35 dan tidak ada analisis pihak ketiga yang dikutip.
- Nama font TIDAK tercatat (tidak dipublikasikan SyncHarbor 35) — replika memakai geometric sans sistem sebagai pendekatan.
- Layout tablet/mobile: belum terverifikasi.
- Konten homepage live di luar hero (hanya dari catatan Tole, text fetch 22 Nov 2026 — TIDAK dibangun pada pass ini): "Wall of love" ("Powering the world's most popular Voltframe apps"); "The Voltframe ops stack" (8 fitur + checklist); "Get started" ("Streamline your VoltframeApp Infrastructure"); pricing Essential $100/Month, Performance $300/Month, Scale $1,200/Month, Enterprise (customised); FAQ ("F.A.Q" / "Questions & answers", pertanyaan tidak terekam); cross-sell "Want something simpler?" — semua itu konteks, bukan target; bila suatu saat homepage penuh ditiru, observasi ulang live diperlukan karena fetch Tole tidak memverifikasi nav, FAQ, dan perilaku interaktif.
- Halaman di balik login ("Log in"): isi tidak teramati, tidak dibangun.
- Judul halaman (title tag) situs asli: tidak tercatat di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan. (Yang teramati "Unable to play media." adalah state video Mobbin, bukan loader situs SyncHarbor 35.)
- Foto/gambar berhak cipta: ikon/logo Voltframe dan logo SyncHarbor 35 tidak bisa disalin mentah — replika memakai stand-in SVG yang dibangun ulang dan mencatatnya sebagai perbedaan di laporan verifikasi.
