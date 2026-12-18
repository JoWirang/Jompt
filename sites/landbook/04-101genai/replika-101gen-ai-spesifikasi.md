# SPESIFIKASI REPLIKA — Stackline Plus
# URL: https://stacklineplus.example
# JENIS SITUS: Company profile / landing page (satu halaman panjang + Privacy Policy)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Catatan: hex yang dipublikasikan Pagefolio adalah VERBATIM dari halaman detail
# Pagefolio; hex lain adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/pagefolio-research-2026-11-22.md (§4 dan AT-A-GLANCE baris 4)
# dan pagefolio-fase-0-batch1-2026-11-22.md (§04).

---

## 1. IDENTITAS
- Nama situs: Stackline Plus (Stackline Plus)
- URL: https://stacklineplus.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan produk AI kesehatan (audit chart, penutupan care-gap, klaim/denials) untuk satu perusahaan. Bukan toko, bukan blog, bukan portofolio, bukan SaaS/dashboard. Demo-led B2B.
- Pagefolio: Landing, verified Nov 19, author Clapworks, styles Big Type in Footer / Parallax / Pastel Colors, industries AI, Health & Fitness, Medical & Tech, Sans Serif, SaaS/Software, Siteflow.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: pada dasarnya SATU HALAMAN + Privacy Policy. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://stacklineplus.example — semua section dicapai lewat anchor in-page saja. Header: HOME (terverifikasi /), PLATFORM (terverifikasi /#platform — anchor dalam halaman), PRODUCTS (dropdown — tidak mau terbuka di sesi browser Fase 0, jadi sub-halamannya tidak bisa dicantumkan dari homepage), Schedule Demo (tombol).
- Section homepage (dari Fase 0): Problem, Solution, Use Cases, Customer Stories, About Us.
- Halaman 2: Privacy Policy — https://stacklineplus.example (terverifikasi dari footer homepage). ISI halaman ini TIDAK TERCATAT dalam observasi research maupun Fase 0 — halaman ini TIDAK DIBANGUN dalam pass ini; lihat section 12.
- Hierarki: homepage halaman primer; Privacy Policy halaman legal sekunder.
- Sifat konten: copy marketing STATIS. Satu-satunya elemen dinamis yang tercatat: animasi scroll-linked (hero colour reveal, kartu Problem yang slide/fade in saat scroll) dan marquee logo yang looping. Tidak ada harga live, stok, feed, atau data API. Ada video tersemat (iframe — "Stackline Plus, Improving Quality of care with AI"). Tanpa audio/peta/3D. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema cream terang, tanpa toggle gelap/terang.

## 3. PALET WARNA
Hex di bawah ini adalah yang DIPUBLIKASIKAN di halaman detail Pagefolio (verbatim, bukan perkiraan): #FAF7F6, #9D032F, #80022A, #CD8398, #A20227, #FC9F7D, #E46A5C, #B93ACF, #C26BEB, #AB1A94.
- Latar halaman: warm off-white #FAF7F6 (verbatim dari palet Pagefolio).
- Aksen crimson/burgundy: #9D032F, #A20227, #80022A (verbatim) — dipakai pada tombol "Schedule Demo" (crimson rounded pill) dan aksen situs.
- Gradien peach/coral pada latar section "The Problem": #FC9F7D, #E46A5C (verbatim).
- "HOME" sebagai item menu aktif berwarna orange-red (perkiraan visual: #E46A5C dari palet yang dipublikasikan; nilai persisnya tidak terverifikasi dari stylesheet).
- Warna lain dari palet yang dipublikasikan yang PEMAKAIANNYA TIDAK TERCATAT: #CD8398 (dusty pink), #B93ACF, #C26BEB, #AB1A94 (magenta/ungu) — ada di palet Pagefolio, tapi di mana dipakai di halaman TIDAK TERCATAT; jangan diasumsikan pemakaiannya (lihat section 12).
- Teks hero: mulai abu-abu pucat lalu menggelap saat scroll (scroll-linked colour reveal); nilai hex awal/akhir tidak tercatat.

## 4. TIPOGRAFI
- Sans Serif (klasifikasi Pagefolio). Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif sistem yang mirip.
- Berat font: TIDAK TERCATAT — jangan ditebak; pakai berat regular/medium yang netral, jangan extra-bold.
- Headline hero: besar, "Stackline Plus: Redefining Healthcare Quality with AI" — mulai abu-abu pucat, menggelap saat scroll.
- Kartu "The Problem": putih, sudut membulat BESAR (large radius).
- Tombol "Schedule Demo": pill membulat (rounded pill) dengan panah.

## 5. LAYOUT UMUM
- Satu halaman panjang, latar warm off-white.
- Header: sticky, putih, satu baris.
- Section "The Problem": latar gradien peach/coral; tiga kartu putih rounded besar yang staggered/overlapping diagonal (susunannya miring/diagonal, saling tumpang tindih sebagian).
- Jarak antar-section, lebar maksimum container, dan padding sisi TIDAK TERCATAT — pakai layout yang paling dekat dengan tampilan umum landing page Siteflow (container tengah, padding sisi sedang) dan catat sebagai belum pasti di section 12.
- Radius sudut: BESAR pada kartu Problem; pill pada tombol Schedule Demo. Radius elemen lain tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, mengikuti urutan yang tercatat di research):
1. Header (sticky, putih)
2. Hero — headline "Stackline Plus: Redefining Healthcare Quality with AI" (scroll-linked colour reveal)
3. "The Problem" — tiga pain point, latar gradien peach/coral, kartu putih staggered/overlapping diagonal
4. "The Solution" — 4 langkah Monitor / Measure / Analyze / Act
5. "Safety, Security, Integrations" (5 item)
6. Use Cases — bertab (Quality & Risk / Performance Improvement / Revenue Cycle)
7. Customer Stories — bertab (Telehealth / Billing & Claims / Prior Auth)
8. About Us dan Team — dengan logo "Experience from"
9. Strip logo "Backed by leaders from" (Vaultline, Bayridge Capital, Moraine, Tidewater Security, Asterion Hospitals — marquee looping)
10. Video tersemat "Message from our CEO"
11. CTA akhir "See your measures running on your data" dengan Schedule Demo
12. Newsletter subscribe
13. Footer — "© 2026 Stackline Plus Inc" (+ tautan Privacy policy)
- Catatan: urutan ini mengikuti urutan penyebutan di research file; urutan persis antar section 9–10 (strip logo vs video) dan posisi strip logo relatif terhadap About Us tidak diverifikasi satu per satu dari screenshot — lihat section 12.

## 7. PER SECTION
### 7.1 Header (sticky, putih, satu baris)
- Logo: "Stackline Plus" (nama situs; bentuk visual logo — teks saja atau ada mark — TIDAK TERCATAT).
- Menu, berurutan: "HOME" / "PLATFORM" / "PRODUCTS". "HOME" berwarna orange-red sebagai item aktif. "PLATFORM" → /#platform (anchor dalam halaman, terverifikasi). "PRODUCTS" adalah dropdown — TIDAK MAU TERBUKA saat Fase 0, jadi isi/sub-halamannya TIDAK BISA DICANTUMKAN.
- Kanan: tombol "Schedule Demo" — pill membulat crimson dengan panah.
- Header sticky (tetap di atas saat scroll). Perubahan lain saat scroll TIDAK TERCATAT.
- Tidak ada: jam live, kolom pencarian, ikon keranjang/akun, pengalih bahasa (yang tercatat).

### 7.2 Hero
- Headline, verbatim: "Stackline Plus: Redefining Healthcare Quality with AI"
- Headline mulai abu-abu pucat dan menggelap saat scroll (scroll-linked colour reveal — teknik yang sama seperti another fintech site).
- Sub-teks hero, tombol hero, dan gambar/visual hero TIDAK TERCATAT — jangan dikarang (lihat section 12). CTA "Schedule Demo" / "Try Stackline Plus" / "Contact Us" tercatat sebagai CTA situs secara umum (lihat §7.11), tapi penempatan persis tiap CTA di hero TIDAK TERCATAT.
- Tombol: tidak ada tombol yang tercatat secara spesifik di hero.

### 7.3 "The Problem"
- Judul section, verbatim: "The Problem"
- Latar: gradien peach/coral.
- Tiga pain point, masing-masing dalam kartu putih rounded besar (large radius), tersusun staggered/overlapping diagonal — kartu bergeser dan fade in saat scroll (animasi masuk saat scroll).
- Masing-masing kartu berisi mockup UI produk: (1) call lists, (2) waveform, (3) diagnosis PDF.
- TEKS ISI ketiga pain point TIDAK TERCATAT (judul maupun isi tiap kartu) — jangan dikarang; lihat section 12.

### 7.4 "The Solution"
- Judul section, verbatim: "The Solution"
- 4 langkah, berurutan, verbatim: "Monitor" / "Measure" / "Analyze" / "Act"
- Deskripsi tiap langkah TIDAK TERCATAT — jangan dikarang; lihat section 12.

### 7.5 "Safety, Security, Integrations"
- Judul section, verbatim: "Safety, Security, Integrations"
- Berisi 5 item.
- Nama maupun isi kelima item TIDAK TERCATAT — jangan dikarang; lihat section 12.

### 7.6 Use Cases (bertab)
- Judul section, verbatim: "Use Cases" (nama section tercatat dari Fase 0).
- Tab, verbatim, berurutan: "Quality & Risk" / "Performance Improvement" / "Revenue Cycle".
- Tab berganti konten di antara: "Call Audit", "Pharmacy Audit", "Clinical Guidelines".
- Pemetaan tab → konten (tab mana menampilkan audit mana) TIDAK TERCATAT — lihat section 12.
- Isi/body tiap konten tab TIDAK TERCATAT — jangan dikarang.

### 7.7 Customer Stories (bertab)
- Judul section, verbatim: "Customer Stories" (nama section tercatat dari Fase 0).
- Tab, verbatim, berurutan: "Telehealth" / "Billing & Claims" / "Prior Auth".
- Masing-masing tab berisi tiga bagian, verbatim: "Challenge" / "Solution" / "Results".
- Isi/body Challenge/Solution/Results tiap tab TIDAK TERCATAT — jangan dikarang.

### 7.8 About Us dan Team
- Judul section, verbatim: "About Us" dan "Team" (nama section tercatat dari Fase 0).
- Team disertai logo "Experience from" — nama perusahaan pada logo-logo itu TIDAK TERCATAT.
- Teks About Us dan nama/jabatan anggota tim TIDAK TERCATAT — jangan dikarang.

### 7.9 Strip logo "Backed by leaders from"
- Label, verbatim: "Backed by leaders from"
- Logo, berurutan (verbatim): "Vaultline", "Bayridge Capital", "Moraine", "Tidewater Security", "Asterion Hospitals".
- Tiap logo DIDUPLIKASI di halaman, yaitu marquee looping (logo berjalan berulang).

### 7.10 Video tersemat — "Message from our CEO"
- Judul/label, verbatim: "Message from our CEO"
- Video tersemat (iframe). Judul iframe tercatat di Fase 0, verbatim: "Stackline Plus, Improving Quality of care with AI".
- Durasi, thumbnail, dan isi video TIDAK TERCATAT. Video diganti stand-in di replika dan dicatat sebagai perbedaan.

### 7.11 CTA akhir
- Teks CTA, verbatim: "See your measures running on your data"
- Disertai tombol "Schedule Demo".
- CTA situs secara umum (tercatat di research, penempatan persis tiap CTA tidak tercatat): "Schedule Demo" / "Try Stackline Plus" / "Contact Us".

### 7.12 Newsletter subscribe
- Ada newsletter subscribe di dekat akhir halaman (sebelum/sesudah CTA akhir — posisi persis tidak tercatat).
- Label, placeholder field, dan teks tombol TIDAK TERCATAT — jangan dikarang.

### 7.13 Footer
- Baris copyright, verbatim: "© 2026 Stackline Plus Inc"
- Tautan: "Privacy policy" → /privacy-policy (terverifikasi).
- Isi footer lain (kolom tautan, sosial media, kontak) TIDAK TERCATAT — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Hero headline: SCROLL-LINKED COLOUR REVEAL — teks mulai abu-abu pucat dan menggelap saat scroll. Bukan animasi berbasis waktu; terikat posisi scroll.
- Kartu "The Problem": slide dan fade in saat scroll (masuk viewport), tersusun staggered/overlapping diagonal. Bukan carousel; bukan accordion.
- Use Cases: TAB — klik tab mengganti konten (Call Audit / Pharmacy Audit / Clinical Guidelines). Tab tetap tab; jangan dibuat accordion atau halaman terpisah.
- Customer Stories: TAB — klik tab mengganti konten (Telehealth / Billing & Claims / Prior Auth), tiap konten berisi Challenge/Solution/Results.
- Strip logo "Backed by leaders from": MARQUEE LOOPING — tiap logo diduplikasi, berjalan berulang.
- Header: sticky, putih; "HOME" orange-red sebagai item aktif. Dropdown PRODUCTS tidak mau terbuka saat Fase 0 — model interaksi dropdown TIDAK TERCATAT (isi dan perilaku buka/tutupnya tidak teramati).
- Video tersemat: iframe ("Stackline Plus, Improving Quality of care with AI").
- State komponen: loading state TIDAK TERCATAT (tidak ada loader yang tercatat di observasi); empty/no-data state, error state, disabled state, hover state TIDAK TERCATAT. Filter/sort/search, pagination, load more, infinite scroll: TIDAK ADA yang tercatat.
- Animasi lain (parallax — gaya Pagefolio "Parallax"): detail perilaku parallax di luar hero reveal dan kartu Problem TIDAK TERCATAT.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in headline saat load ("Protect your quality scores. Recover what you're owed.") | load | Headline abu dan opacity rendah di capture pertama, hitam penuh pada 5 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Scroll-linked colour reveal headline hero | scroll | Teks headline mulai abu-abu pucat dan menggelap saat scroll; terikat posisi scroll, bukan waktu | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Tanpa preloader | load | Tidak ada preloader yang terlihat saat load | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Orb glossy hero (panel gradien merah) | auto | Orb di tengah panel gradien merah; posisi tampak tidak berubah antara screenshot pertama dan 5 detik; tidak ada gerakan kontinu yang teramati saat diam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah orb melayang/drift perlahan |
| 5 | Pinned/horizontal-scroll section masalah + slide kartu "The Problem" | scroll | Section masalah pinned; kartu bergeser horizontal, kartu yang keluar blur dan kartu yang masuk tajam dengan bar chart; kartu tersusun staggered/overlapping diagonal, tiap kartu berisi mockup UI produk (call lists, waveform, diagnosis PDF) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Fade-in section saat scroll | scroll | Section memudar masuk saat masuk viewport | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Marquee looping logo "Backed by leaders from" | auto | Tiap logo diduplikasi, mengisyaratkan marquee (Vaultline, Bayridge Capital, Moraine, Tidewater Security, Asterion Hospitals); gerakan marquee tidak tertangkap di observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: timing dan gerakan marquee logo |
| 8 | Tab Use Cases | klik | Klik tab "Performance Improvement" mengganti panel seketika ke "Star Ratings and Performance Improvement" dengan stepper Monitor / Measure / Analyze / Improve | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 9 | Tab Customer Stories | klik | Klik kartu cerita "Telehealth Communication" menampilkan panel detail di bawahnya ("Telehealth Communication Quality Improvement", Challenge / Solution / Results) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 10 | Video tersemat "Message from our CEO" (Vidtube) | klik | Iframe video "Stackline Plus, Improving Quality of care with AI" menampilkan tombol Play dan tidak autoplay; pemutaran tidak dimulai (aturan tanpa-audio) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Header sticky | scroll | Header putih sticky; "HOME" orange-red sebagai item aktif | tidak tercatat | Terverifikasi (sumber: riset) |
| 12 | Dropdown PRODUCTS | klik | Tombol nav "PRODUCTS" tidak membuka dropdown — tetap collapsed dalam struktur halaman tanpa panel yang terlihat (Fase 0 dan observasi live 23 Nov) | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026: klik PRODUCTS tidak membuka dropdown/panel) |
| 13 | Parallax (gaya Pagefolio "Parallax") | scroll | Detail perilaku parallax di luar hero reveal dan kartu Problem tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku parallax per section |
| 14 | Scramble/glitch teks | load | Tidak ada teks scramble/glitch yang tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada scramble/glitch saat load |
| 15 | Hover "Schedule Demo" | hover | Hover "Schedule Demo" tidak tertangkap terpisah (scroll langsung mengikuti) — tidak ada perubahan hover yang tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perubahan hover tombol "Schedule Demo" |
| 16 | Klik "Schedule Demo", "Subscribe" newsletter, tautan footer, pemutaran Vidtube | klik | Tujuan "Schedule Demo", pemutaran Vidtube, "Subscribe" newsletter, dan tautan footer tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tujuan/destinasi tiap klik dan pemutaran video |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi anchor (HOME → /, PLATFORM → /#platform, footer Privacy policy → /privacy-policy) dan CTA demo-led ("Schedule Demo" / "Try Stackline Plus" / "Contact Us" — tujuan/tautan persis tiap CTA TIDAK TERCATAT; tidak ada yang diklik sampai selesai saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK TERCATAT di research maupun Fase 0 (tidak disebutkan desktop/tablet/mobile). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (satu kolom di layar sempit) dan menandainya sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada halaman pricing — demo-led B2B; tidak ada harga apa pun yang tercatat.
- Tidak ada form kontak yang tercatat; tidak ada keranjang/checkout; tidak ada akun/login.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada jam live; tidak ada kolom pencarian; tidak ada ikon keranjang/akun.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search.
- Tidak ada audio, peta, atau 3D yang tercatat.
- Sub-halaman PRODUCTS tidak ada dalam replika karena dropdown tidak mau terbuka saat Fase 0 — jangan dikarang.

## 12. YANG BELUM PASTI
- Isi Privacy Policy (/privacy-policy): TIDAK TERCATAT sama sekali — halaman tidak dibangun dalam pass ini; tautan footer mengarah ke /privacy-policy sesuai aslinya. Perlu observasi ulang halaman tersebut dan salin isinya verbatim sebelum dibangun.
- Isi dropdown PRODUCTS: tidak mau terbuka saat Fase 0 (22 Nov 19:31–19:34 WIB) — sub-halaman dan perilaku dropdown tidak bisa dicantumkan; perlu dicek ulang di situs asli.
- KONFLIK (observasi live 23 Nov 2026, batch 25): klik nav "PRODUCTS" TIDAK membuka dropdown — tombol tetap collapsed dalam struktur halaman tanpa panel yang terlihat. Ini mengonfirmasi temuan Fase 0; jangan bangun submenu PRODUCTS sampai ada observasi yang menunjukkan dropdown benar-benar terbuka.
- KONFLIK (observasi live 23 Nov 2026): video Vidtube tersemat "Stackline Plus, Improving Quality of care with AI" menampilkan tombol Play dan TIDAK autoplay; pemutaran tidak dimulai (aturan tanpa-audio), jadi perilaku pemutaran tetap belum teramati.
- KONFLIK (observasi live 23 Nov 2026): headline yang fade-in saat load berbunyi "Protect your quality scores. Recover what you're owed." — berbeda dari headline spesifikasi "Stackline Plus: Redefining Healthcare Quality with AI". Perlu verifikasi ulang apakah itu elemen headline kedua/berbeda atau situs berubah; jangan ubah headline spesifikasi sampai terverifikasi.
- KONFLIK (observasi live 23 Nov 2026): stepper Use Cases yang tampil adalah "Monitor / Measure / Analyze / Improve", sedangkan langkah "The Solution" di spesifikasi adalah "Monitor / Measure / Analyze / Act" ("Improve" vs "Act") — perlu verifikasi ulang.
- Banner cookie ("Reject all") teramati live 23 Nov 2026 di tengah bawah halaman — bertentangan dengan §11 ("tidak ada banner cookie yang tercatat"); banner ini belum dibangun di replika.
- Gerakan marquee logo "Backed by leaders from" TIDAK tertangkap di observasi 23 Nov (hanya duplikasi logo yang mengisyaratkan marquee) — timing/gerakannya belum terverifikasi, bukan terbantah.
- Drift orb hero (apakah melayang perlahan), hover "Schedule Demo", tujuan "Schedule Demo", pemutaran Vidtube, "Subscribe" newsletter, dan tautan footer TIDAK teramati di observasi 23 Nov — perlu observasi ulang.
- Teks isi ketiga pain point di "The Problem" (judul + isi tiap kartu) — tidak tercatat; hanya mockup-nya yang tercatat (call lists, waveform, diagnosis PDF).
- Deskripsi keempat langkah "The Solution" (Monitor / Measure / Analyze / Act) — tidak tercatat.
- Nama dan isi kelima item "Safety, Security, Integrations" — hanya jumlahnya (5) yang tercatat.
- Pemetaan tab Use Cases → konten (tab mana menampilkan Call Audit / Pharmacy Audit / Clinical Guidelines) — tidak tercatat; urutan penyebutan dipakai sebagai pemetaan kerja dan harus diverifikasi.
- Isi/body tiap konten Use Cases dan tiap Challenge/Solution/Results Customer Stories — tidak tercatat.
- Teks About Us, nama/jabatan anggota Team, dan nama perusahaan pada logo "Experience from" — tidak tercatat.
- Label, placeholder, dan teks tombol newsletter subscribe — tidak tercatat.
- Isi footer selain "© 2026 Stackline Plus Inc" dan tautan "Privacy policy" — tidak tercatat.
- Sub-teks hero, tombol hero, dan visual hero — tidak tercatat.
- Penempatan persis CTA "Try Stackline Plus" dan "Contact Us" — tercatat sebagai CTA situs, posisinya tidak tercatat.
- Urutan persis antar section (terutama strip logo "Backed by leaders from" vs video "Message from our CEO" vs About Us/Team) — mengikuti urutan penyebutan di research; belum diverifikasi satu per satu dari screenshot.
- Pemakaian warna magenta/ungu palet (#B93ACF, #C26BEB, #AB1A94) dan dusty pink (#CD8398) di halaman — ada di palet Pagefolio, tapi di mana dipakai tidak tercatat.
- Nilai hex orange-red item aktif "HOME" — perkiraan visual dari palet (#E46A5C); nilai persis dari stylesheet tidak terverifikasi.
- Nilai hex awal/akhir warna teks hero saat scroll-linked reveal — tidak tercatat.
- Nama font — tidak dipublikasikan; hanya klasifikasi "Sans Serif" dari Pagefolio. Berat font tidak tercatat.
- Loader/preloader — tidak ada yang tercatat di observasi; tidak dibangun. (Bukan konfirmasi "tidak ada loader" — hanya tidak teramati.)
- Layout tablet/mobile — belum terverifikasi.
- Anchor /#platform menargetkan section mana — tidak tercatat; di replika dipasang pada section "The Solution" sebagai pemetaan kerja (harus diverifikasi).
- Foto/mockup/logo berhak cipta: mockup UI produk, logo perusahaan, dan thumbnail video tidak bisa disalin mentah — replika memakai pengganti paling mirip (teks wordmark untuk logo, panel/CSS stand-in untuk mockup dan video) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan live (replika vs situs asli) TIDAK dilakukan pada pass ini — lihat laporan verifikasi.
