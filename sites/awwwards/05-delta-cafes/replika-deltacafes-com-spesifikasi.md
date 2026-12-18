# SPESIFIKASI REPLIKA — Folio Essays
# URL: https://folioessays.example
# JENIS SITUS: Company profile / landing page (merek kopi — brand / storytelling site, multi-page besar)
# Tanggal observasi: 22 Nov 2026 (Fase 1: 22 Nov 2026, 14:35–14:46 WIB, dari Awwwards detail pages + live sites;
# Fase 0: 22 Nov 2026, 19:31–19:48 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-2026-11-22.md bagian "5. Folio Essays"
# (observasi live Fase 1) + ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md
# bagian "05. Folio Essays" (Fase 0). Spesifikasi ini didasarkan HANYA pada kedua sumber itu.

---

## 1. IDENTITAS
- Nama situs: Folio Essays
- URL: https://folioessays.example
- JENIS SITUS: Company profile / landing page — brand / storytelling site (warisan kopi Northmere). Bukan toko online (tidak ada harga, keranjang, atau checkout yang tercatat), bukan blog, bukan portofolio, bukan SaaS.
- Judul/deskripsi halaman (dari Awwwards): "Discover Folio Essays: six decades of Northmerian coffee heritage, culture, sustainability and experience…"
- Awwwards: Site of the Day, 13 Nov 2026 — 7.33/10; Developer Award 7.79/10. By Mosaicworks. Tech: Vue.js, Sanity, Blender. Jury: Design 7.4, Usability 7.11, Creativity 7.4, Content 7.53. DEV: Semantics/SEO 8.00, Animations/Transitions 8.20, Accessibility 7.60, WPO 7.40, Responsive 7.60, Markup 8.00.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, situs besar. Tidak ada login, paywall, atau langganan yang terlihat.
- Halaman utama (ditiru dulu): Homepage — https://folioessays.example
- Halaman penting lain (dari Fase 0): About, Products (https://folioessays.example — TERVERIFIKASI), Business, Sustainability, Journal, "F DE FOLIO", dan Quiz — URL mengikuti pola /en/<section>. Hanya URL Products yang terverifikasi satu per satu; URL halaman lain mengikuti pola dan TIDAK diverifikasi satu per satu (lihat §12).
- Footer menambah: Contacts, Whistleblowing Channel, Privacy Policy, Terms and Conditions, dan pengaturan cookie.
- Hierarki: Home halaman primer; About, Products, Business, Sustainability, Journal, F DE FOLIO, Quiz halaman utama; halaman legal/kontak sekunder.
- Urutan replikasi: Homepage, lalu Products, lalu About. Halaman lain (Business, Sustainability, Journal, F DE FOLIO, Quiz) hanya kerangka dengan penanda bila isinya tidak tercatat.
- Sifat konten: sebagian besar STATIS (gambar, section produk/merek) dengan kuis interaktif. Tanpa harga/stok live, video, audio, peta, atau 3D yang terkonfirmasi di homepage (Fase 0) — catatan: video hero ADA (carousel video fullscreen) tetapi tidak dapat diputar di browser observasi; lihat §7.2 dan §12.
- Multi-bahasa: EN/PT/ES/FR (kunjungan ini memakai /en). Bahasa PT/ES/FR tidak dibangun bila tidak tercatat.
- Tema terang; tanpa toggle gelap/terang (Fase 0). Tema visual: latar cokelat gelap dominan dengan tipe cream (lihat §3).

## 3. PALET WARNA (perkiraan visual)
- Latar dominan: cokelat gelap ~#35221A (Awwwards palette, dipublikasikan — nilai ini verbatim dari Awwwards, bukan perkiraan).
- Tipe display: cream/beige ~#F2E8D5 (perkiraan) di atas cokelat gelap.
- Logo segitiga Folio: merah merek terang (bright brand red) ~#E30613 (perkiraan visual — hex merah tidak dipublikasikan).
- Garis tipis (line art): sage-green ~#A9BC9B (perkiraan).
- Fotografi: full-colour — foto arsip sepia, lanskap hijau Azure Isles, merah/cokelat kopi.
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI
- Display: condensed bold sans, UPPERCASE, dengan skala campuran yang disengaja di dalam satu headline — contoh: "SINCE 1961," kecil, "COFFEE" huge, "THAT" kecil inline, "AWAKENS STORIES" huge; sama pada "THE JOURNEY OF COFFEE" ("THE"/"OF" kecil, "JOURNEY"/"COFFEE" huge). Berat: bold (teramati).
- Nav/label: small uppercase sans.
- "The house of coffee": serif/italic flavour (baris hero).
- Tidak ada nama font yang dipublikasikan — Awwwards "Font & Color" hanya mempublikasikan hex warna, bukan nama font. Jangan karang nama font; pakai condensed bold sans + serif italic yang mirip.
- Sudut: pill rounded-full pada nav bar dan CTA; sudut gambar soft rounded. Tidak ada bayangan keras — warm, editorial, flat-with-photography.

## 5. LAYOUT UMUM
- Satu halaman panjang (homepage) dengan section berurutan dari atas ke bawah; header sticky berbentuk pill bar rounded-full cokelat gelap.
- Marquee/scrolling strip berulang (origins, portraits, origin images, giant headings).
- Jarak antar-section dan lebar maksimum tidak tercatat angkanya — jangan dikarang (lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai research (a)–(n)):
1. Header (sticky pill bar)
2. Hero — video carousel fullscreen, 3 slide
3. Origins marquee — strip 10 origin
4. History — "SINCE 1961, COFFEE THAT AWAKENS STORIES" + timeline arsip
5. "THE JOURNEY OF COFFEE" — diagram perjalanan kopi (Origins / Roast / Blend / Tasting)
6. Portraits marquee — strip 12 foto portrait
7. "F DE FOLIO" — grid 12 gambar majalah digital
8. "The Culture of Coffee" — dua kartu besar (Coffee Science Centre, Barista Academy)
9. Origin image marquee — (Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia — diulang 6×)
10. Folio Quiz — "Folio Quiz — What is your coffee profile?" + "THE IMPOSSIBLE COFFEE"
11. "The Coffee Journal" — 3 kartu artikel
12. Sustainability — "SUSTAINABILITY / POSITIVE IMPACT FROM THE ORIGIN TO THE CUP"
13. Repeated giant headings — "THE AZURE ISLES COFFEE / THE FIRST NORTHMERIAN COFFEE" (marquee-style)
14. Footer (cokelat gelap)
Halaman Products (/en/products): isi TIDAK tercatat — hanya URL yang terverifikasi (lihat §12).
Halaman About (/en/about, pola): isi TIDAK tercatat (lihat §12).

## 7. PER SECTION
### 7.1 Header (sticky, semua halaman)
- Bentuk: dark-brown rounded-full pill bar (satu baris).
- Kiri: sound/music toggle pill ("≈") dan dropdowns "Folio Essays" / "COFFEE CULTURE", "PRODUCTS".
- Tengah: red triangle Folio Essays logo (logo segitiga merah Folio sebagai centrepiece nav).
- Kanan: "BUSINESS SOLUTIONS", "SUSTAINABILITY", "JOURNAL", EN language pill (PT/EN switcher).
- Isi dropdown tidak tercatat (lihat §12). Href tiap item nav tidak tercatat kecuali Products (/en/products).
- Tidak ada: ikon pencarian, keranjang, hamburger yang tercatat.

### 7.2 Hero — video carousel fullscreen, 3 slide
- Video: fullscreen video carousel. Saat observasi video menampilkan "Unable to play media" di browser; hero tampak cokelat gelap. Video diganti stand-in (lihat laporan verifikasi).
- Slide 01: "Folio, coffee with heart." — (robotic arm lifting burlap sacks in automated warehouse). H1: "Folio, coffee with heart."
- Slide 02: "The first Northmerian coffee." — (aerial Azure Isles coastal cliffs).
- Slide 03: "There is a lot of Northmere in Folio." — (older woman drinking coffee by the sea, fish drying racks).
- Baris hero (serif/italic flavour): "The house of coffee".
- Penomoran slide: 01 / 02 / 03 (teramati pada tiap slide).
- Tombol di hero: TIDAK ADA yang tercatat (tidak ada CTA di hero selain teks slide).

### 7.3 Origins marquee
- Scrolling strip berisi 10 coffee origins, masing-masing card/link dengan image + name, diduplikasi untuk seamless loop.
- Urutan persis: LOTE CHÁVENA, ROAST NORTHMERE, COLOMBIA, TIMOR, CUBA, VIETNAM, BRAZIL, ANGOLA, ETHIOPIA, BIO.
- Tidak ada teks lain yang tercatat di strip ini.

### 7.4 History
- Section cokelat gelap. Foto arsip sepia di tepi (edges).
- Headline raksasa cream, skala campuran: "SINCE 1961," (kecil) / "COFFEE" (huge) / "THAT" (kecil, inline) / "AWAKENS STORIES" (huge).
- Teks (tercatat terpotong, salin apa adanya): "Folio Essays was born in Vila Serena from a family's dream…"
- CTA pill cream: "History of Folio →"
- Timeline: clickable archive items (urutan persis seperti tercatat):
  1. "Folio cups: a porcelain heritage"
  2. "The calendar craze"
  3. "The creation of the Dromo brand"
  4. "The official coffee of Expo'Mar"
  5. "Wake up every day with Afonso Vale"
  6. "Folio Foundation"
  7. "A café for Timor Lorosae"
  8. "The sugar packets"
  9. "The birth of the children Rui and Clara"
  10. "Innovation through Folio Q Lift"
  11. "1986 — Start of activity in Spain"
- Isi/detail yang terbuka saat tiap item timeline diklik TIDAK tercatat (lihat §12).

### 7.5 "THE JOURNEY OF COFFEE"
- Heading skala campuran: "THE" (kecil) / "JOURNEY" (huge) / "OF" (kecil) / "COFFEE" (huge).
- Chapters: Origins / Roast / Blend / Tasting.
- Baris (verbatim; bagian akhir dalam kurung siku adalah rekonstruksi dari catatan observasi, bukan teks yang terfoto penuh — lihat §12): "Coffee begins at the origin, finds its soul in the roast, its balance in the blend, and its fullest [expression in tasting]"
- Link: "The Coffee Cycle"
- Diagram: wavy thin sage-green line path yang menghubungkan circular nodes dengan line icons (coffee-cherry branch, steaming bean = Roast, coffee beans, cup with triangle = Tasting) plus dashed arc — scroll-animated journey diagram.
- Pemetaan ikon ke chapter yang tercatat: steaming bean = Roast; cup with triangle = Tasting. Ikon untuk Origins (coffee-cherry branch) dan Blend (coffee beans) tercatat sebagai deskripsi gambar, bukan label teks.

### 7.6 Portraits marquee
- Duplicated scrolling strip berisi 12 portrait photos.
- Tidak ada teks/caption yang tercatat untuk strip ini.

### 7.7 "F DE FOLIO"
- Section digital-magazine. Judul: "F DE FOLIO".
- Grid 12 gambar (deskripsi isi gambar dari observasi — BUKAN caption teks di situs; lihat §12):
  1. vintage red coffee machine
  2. musicians in tropical shirts
  3. a star footballer signed CF Alvorada jersey
  4. woman balancing a basket
  5. stone arch bridge
  6. vineyard
  7. "SLOW COFFEE" French press
  8. farturas stall
  9. "Ganha Northmere" contest
  10. signed wine barrel
  11. framed portrait
  12. (item ke-12 tercatat sebagai bagian dari grid 12 gambar; deskripsinya tidak terpisah dalam catatan — lihat §12)
- Catatan: butir 7 ("SLOW COFFEE") dan butir 9 ("Ganha Northmere") adalah teks yang tampak DI DALAM gambar, bukan heading situs.

### 7.8 "The Culture of Coffee"
- Dua kartu besar, masing-masing dengan link "Explore":
  - "Coffee Science Centre" — "Explore"
  - "Barista Academy" — "Explore"
- Deskripsi isi kartu selain judul dan link TIDAK tercatat.

### 7.9 Origin image marquee
- Marquee gambar origin: Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia — diulang 6×.
- Perhatikan: urutan ini BERBEDA dari marquee origins §7.3 (tanpa LOTE CHÁVENA dan BIO; "Chávena" tanpa "LOTE"). Salin apa adanya; jangan disamakan.
- Tidak ada teks lain yang tercatat di strip ini.

### 7.10 Folio Quiz + "THE IMPOSSIBLE COFFEE"
- Judul: "Folio Quiz — What is your coffee profile?"
- Sub-teks: "From intensity to balance, find out what flavours best suit your taste."
- CTA: "Start Quiz"
- Gambar: burlap-sack/beans image.
- Gambar: "THE IMPOSSIBLE COFFEE" kraft-bag image (teks "THE IMPOSSIBLE COFFEE" tercatat sebagai bagian dari gambar/kartu ini).
- Pertanyaan kuis, pilihan jawaban, dan hasil kuis TIDAK tercatat (lihat §12).

### 7.11 "The Coffee Journal"
- Judul: "The Coffee Journal — Stories of people, culture, and places through the lens of coffee"
- Link: "Explore"
- 3 kartu artikel (judul + tanggal, verbatim):
  1. "Folio House on Tour from north to south" — 2026-01-13
  2. "Folio Essays launches a range with exclusive Greencanopy Alliance certification for the Horeca channel" — 2025-05-06
  3. "Gala Dinner Coffee of the Guia Estrela Northmere is Folio" — 2025-02-13
- Ringkasan isi artikel, author, dan gambar tiap kartu TIDAK tercatat (gambar kartu adalah foto — diganti stand-in).

### 7.12 Sustainability
- Gambar: monochrome portrait of three smiling women with farming tools.
- Heading: "SUSTAINABILITY" / "POSITIVE IMPACT FROM THE ORIGIN TO THE CUP"
- Link: "Sustainability"
- Teks isi lain TIDAK tercatat.

### 7.13 Repeated giant headings (marquee-style)
- Heading raksasa berulang: "THE AZURE ISLES COFFEE" / "THE FIRST NORTHMERIAN COFFEE"
- Teks lain TIDAK tercatat di section ini.

### 7.14 Footer (cokelat gelap)
- Kolom-kolom (urutan persis): Folio Essays, COFFEE CULTURE, PRODUCTS, BUSINESS SOLUTIONS, SUSTAINABILITY, JOURNAL, F DE FOLIO, QUIZ.
- Kontak (verbatim):
  - EMAIL hello@folioessays.example
  - CUSTOMER SUPPORT 000 20 06 44
  - TECHNICAL SUPPORT 000 20 41 10
- Socials: Facebook / Instagram / YouTube / LinkedIn (nama saja; href tidak tercatat).
- Link: Online Store Folio House, Recruitment, Press Centre.
- Baris bawah: "2026 © Folio Essays"
- Link legal: ELECTRONIC COMPLAINTS BOOK, ETHICS AND CONDUCT CHANNEL, PRIVACY POLICY, TERMS AND CONDITIONS, COOKIE POLICY.
- Kredit: "MADE BY ATELIÊ"
- Kontrol: tombol "Mute background music"; EN/PT switcher.
- Alamat fisik TIDAK tercatat di footer.

## 8. KOMPONEN & INTERAKSI
- Hero: video carousel 3 slide (01/02/03), fullscreen. Durasi per slide, kontrol prev/next, dan indikator dot TIDAK tercatat — jangan ditambah kontrol yang tidak tercatat.
- Marquee: origins (§7.3), portraits (§7.6), origin images (§7.9), giant headings (§7.13) — scrolling strip, diduplikasi/di ulang untuk loop mulus (origins dan portraits tercatat "duplicated"; origin images tercatat "repeated 6×").
- History timeline: clickable archive items (11 item, §7.4). Perilaku klik dan isi detail TIDAK tercatat.
- Journey diagram: scroll-animated (wavy sage-green line path + circular nodes + dashed arc).
- Quiz: interaktif ("Start Quiz"), tetapi alur/pertanyaan TIDAK tercatat.
- Background music: toggle sound/music ("≈" di header; tombol "Mute background music" di footer) — on/off. Apakah musik benar-benar berbunyi saat observasi TIDAK tercatat.
- Animasi: scroll-triggered reveals, zooming header video, letter-split headings (GSAP).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee origins (10 origin) | auto | Strip 10 origin (LOTE CHÁVENA, ROAST NORTHMERE, COLOMBIA, TIMOR, CUBA, VIETNAM, BRAZIL, ANGOLA, ETHIOPIA, BIO), diduplikasi di DOM untuk loop; gerakan marquee sendiri tidak terkonfirmasi di screenshot rest observasi 23 Nov 2026 (tidak ada perpindahan terukur) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur perpindahan strip saat diam untuk memastikan marquee benar-benar bergerak |
| 2 | Marquee portraits (12 foto) | auto | Strip 12 foto portrait, diduplikasi di DOM untuk loop; gerakan marquee sendiri tidak terkonfirmasi di screenshot rest observasi 23 Nov 2026 (tidak ada perpindahan terukur) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur perpindahan strip saat diam untuk memastikan marquee benar-benar bergerak |
| 3 | Marquee origin images | auto | Strip gambar origin (Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia), diulang 6× di DOM; gerakan marquee sendiri tidak terkonfirmasi di screenshot rest observasi 23 Nov 2026 (tidak ada perpindahan terukur) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur perpindahan strip saat diam untuk memastikan marquee benar-benar bergerak |
| 4 | Marquee giant headings ("THE AZURE ISLES COFFEE / THE FIRST NORTHMERIAN COFFEE") | auto | Heading raksasa berulang gaya marquee | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Diagram "The Journey of Coffee" scroll-animated | scroll | Jalur garis hijau sage bergelombang + node lingkaran + busur putus-putus teranimasikan mengikuti scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Scroll-triggered reveals | scroll | Section ter-reveal berurutan saat scroll (product origin tiles, timeline History, "THE JOURNEY OF COFFEE", "F DE FOLIO", Culture, Quiz, Journal, Sustainability, footer); perilaku reveal persis per section tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset; observasi live 23 Nov 2026) |
| 7 | Zoom video header | scroll | Video header membesar (zoom) mengikuti scroll; zoom tidak teramati di observasi 23 Nov 2026, dan video hero melaporkan "Unable to play media." [disabled] | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati zoom header saat scroll di browser yang bisa memutar video |
| 8 | Letter-split headings | scroll | Heading tampil huruf demi huruf saat scroll (GSAP) | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Hero carousel gambar diam (3 slide, auto-advance) | auto | Carousel 3 slide gambar diam: slide 01 (aerial pesisir Azure Isles) → slide 02 (tangan memegang ceri kopi merah) → slide 03 ("There is a lot of Northmere in Folio.", pria tua dengan cangkir); satu perubahan per interval observasi ~5 detik, dengan garis progres mengisi di bawah thumbnail aktif; interval slide persis tidak tercatat; tidak ada gerakan video yang terlihat kapan pun | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 10 | Loader/preloader (tidak ada) | load | Tidak ada preloader yang terlihat; gambar hero, nav, dan headline "The first Northmerian coffee." langsung terlihat saat load | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Video latar hero tidak memutar | auto | Halaman berisi 4 elemen video yang melaporkan "Unable to play media." [disabled]; hero tampil sebagai gambar diam dengan crossfade, bukan video yang memutar | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov 2026) |
| 12 | Sticky nav pill | scroll | Pill nav gelap sticky tetap di atas saat scroll normal | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 13 | Hover "PRODUCTS" | hover | Hover memberi latar pill gelap pada "PRODUCTS"; tidak ada dropdown yang terbuka saat hover | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 14 | Klik "PRODUCTS" → navigasi ke /en/products | klik | Klik bernavigasi seketika ke https://folioessays.example (tidak ada transisi yang tertangkap); halaman menampilkan "FOLIO AT HOME / PRODUCTS" dengan pill filter "GROUND 15 blends, PODS 2, BEANS 6, SOLUBLE 11, HOT CHOCOLATE 2" dan pack "SIGNATURE CREMA / INTENSE, COLOMBIA, TIMOR" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 15 | Marquee gambar "F DE FOLIO" | auto | Gambar majalah "F DE FOLIO" diduplikasi di DOM (menyarankan loop marquee), tetapi gerakan marquee sendiri tidak terkonfirmasi di screenshot rest observasi 23 Nov 2026 (tidak ada perpindahan terukur) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur perpindahan gambar saat diam untuk memastikan marquee benar-benar bergerak |
| 16 | Interaksi Folio Quiz | klik | Alur kuis ("Start Quiz" → pertanyaan, pilihan, hasil) tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Start Quiz" dan catat tiap pertanyaan, pilihan jawaban, dan tampilan hasil |
| 17 | Klik item timeline History | klik | Perilaku klik tiap item timeline (11 item) dan isi detail yang terbuka tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap item timeline dan catat isi detail yang terbuka |
| 18 | Tombol "Play background music" (footer) | klik | Tombol ada di footer; tidak ditekan sesuai aturan tanpa audio, jadi perilakunya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan tombol dan amati apakah musik berbunyi dan apa yang berubah |
- State: loading/empty/error state TIDAK tercatat. Hover state TIDAK diverifikasi sistematis. Filter/sort/search: TIDAK ADA yang tercatat. Pagination/load more/infinite scroll: TIDAK ADA yang tercatat.
## 9. ALUR (jika ada)
- Navigasi: menu/footer → halaman utama (Home, About, Products, Business, Sustainability, Journal, F DE FOLIO, Quiz) mengikuti pola /en/<section>.
- Quiz: "Start Quiz" → alur kuis (langkah-langkahnya TIDAK tercatat — lihat §12).
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Tidak ada transaksi yang bisa diselesaikan.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport tidak tercatat angkanya di research). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. (Awwwards DEV mencatat Responsive 7.60, tetapi itu skor, bukan observasi layout.)

## 11. YANG TIDAK ADA
- Tidak ada harga, keranjang, checkout, atau harga jual yang tercatat di situs ini.
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan (Fase 0 menyebut "pengaturan cookie" di footer — itu tautan/pengaturan, bukan banner yang muncul; jangan tambah banner cookie).
- Tidak ada newsletter, langganan, akun/login yang tercatat.
- Tidak ada pagination, "load more", atau filter/sort/search yang tercatat.
- Tidak ada peta, penampil 3D, atau embed sosial yang terkonfirmasi di homepage (Fase 0); teknologi situs tercatat memakai Blender (Awwwards) tetapi pemakaian 3D di homepage TIDAK terkonfirmasi.
- Tidak ada toggle gelap/terang (Fase 0).

## 12. YANG BELUM PASTI
- Loader/preloader: observasi live 23 Nov 2026 tidak melihat preloader — hero, nav, dan headline langsung terlihat saat load; jangan dibuat di replika.
- Isi dropdown header (Folio Essays, COFFEE CULTURE) — tidak tercatat; jangan dikarang isinya.
- Href tiap item nav dan footer (kecuali Products /en/products) — tidak diverifikasi satu per satu; URL halaman lain mengikuti pola /en/<section> menurut Fase 0.
- Isi halaman Products (/en/products) — hanya URL yang terverifikasi; daftar produk, harga, dan gambarnya TIDAK tercatat.
- Isi halaman About — TIDAK tercatat; URL-nya mengikuti pola /en/about (tidak diverifikasi).
- Isi halaman Business, Sustainability, Journal, F DE FOLIO, Quiz — TIDAK tercatat (hanya nama section dari Fase 0).
- Detail tiap item timeline History saat diklik — tidak tercatat.
- Teks History "Folio Essays was born in Vila Serena from a family's dream…" tercatat terpotong (diakhiri "…" dalam catatan observasi) — kelanjutan kalimatnya tidak diketahui.
- Baris Journey "…and its fullest [expression in tasting]" — bagian dalam kurung siku adalah rekonstruksi dari catatan observasi, bukan teks yang terfoto penuh.
- Pertanyaan, pilihan, dan hasil Folio Quiz — tidak tercatat.
- Grid "F DE FOLIO": deskripsi 12 gambar tercatat sebagai deskripsi isi gambar, bukan caption teks situs; item ke-12 tidak terpisah deskripsinya dalam catatan (hanya "12-image grid" yang tercatat).
- Apakah musik latar benar-benar berbunyi / apa yang terjadi saat toggle "≈" diklik — tidak tercatat.
- Durasi slide hero, kontrol carousel (prev/next/dot), dan perilaku autoplay — tidak tercatat.
- Warna merah logo dan sage-green: hex adalah perkiraan visual; hanya #35221A yang dipublikasikan Awwwards.
- Lebar maksimum, padding sisi, dan jarak antar-section (angka) — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Nama font — tidak dipublikasikan; jangan dikarang.
- Href sosial media footer (Facebook/Instagram/YouTube/LinkedIn) — tidak tercatat.
- Foto berhak cipta: semua foto (arsip sepia, lanskap Azure Isles, potret, dll.) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Video hero carousel ("Unable to play media" saat observasi) — video asli tidak dapat dipakai; diganti stand-in dan dicatat sebagai perbedaan.
- KONFLIK (observasi live 23 Nov 2026): hero ternyata carousel gambar diam auto-advance, bukan video yang memutar — 4 elemen video melaporkan "Unable to play media." [disabled]; gerakan marquee origins/portraits/origin-images dan gambar F DE FOLIO tidak terkonfirmasi (hanya duplikasi DOM 2–6×, tanpa perpindahan terukur); urutan/nomor slide hero di observasi 23 Nov (01 Azure Isles, 02 ceri kopi merah, 03 pria tua) berbeda dari pemetaan Fase 1 (01 robotic arm, 02 Azure Isles, 03 wanita di tepi laut) — kemungkinan carousel dimulai di tengah siklus; perlu observasi ulang.
