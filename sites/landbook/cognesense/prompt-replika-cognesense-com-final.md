# PROMPT FINAL — REPLIKA 1:1 LatticeCore Craft (latticecorecraft.example)
# URL: https://latticecorecraft.example
# JENIS SITUS: Company profile / landing page (grup industrial measurement/monitoring/protection)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Palet disalin verbatim dari Land-book.
# Spesifikasi lengkap: replika-cognesense-com-spesifikasi.md. Laporan perbedaan:
# replika-cognesense-com-laporan-beda.md. Replika hasil build:
# cognesense-com/index.html (homepage saja; halaman sub belum dibangun — lihat §12).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
LatticeCore Craft (https://latticecorecraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah apa pun dari teks yang tercatat.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "20+" jangan jadi "20". "120K+" jangan jadi "120.000".
  "© 2025 LatticeCore Craft. All rights reserved." jangan diubah tahunnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. Jangan tambah HARGA — situs ini quote-only
  ("Get a quote" / "Let's talk").
- JANGAN UBAH MODEL INTERAKSI. Dropdown "+" aslinya dropdown — jangan dibuat tautan
  biasa atau accordion berisi karangan. Counter aslinya counter animasi dari 0 — jangan
  dibuat angka statis; tapi JANGAN menganimasikan counter ke nilai yang belum terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Situs aslinya multi-page (Home + Products + Software +
  Solutions + …); homepage tetap homepage — jangan jadikan satu halaman panjang yang
  menelan halaman sub, dan jangan mengarang halaman sub yang isinya belum terobservasi.
- JANGAN PINDAH ELEMEN. Teks yang aslinya di hero tetap di hero; copyright tetap di footer.
- JANGAN UBAH BERAT FONT. Hero headline serif elegan — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Section yang fade-in saat scroll harus tetap fade-in.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Grafis asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
LatticeCore Craft — https://latticecorecraft.example — Company profile / landing page (grup industrial
measurement/monitoring/protection). Land-book detail:
https://latticecorecraft.example — 12 saves,
Verified Nov 17; Category Landing; styles Big Footer, Background Image, Parallax;
industry Tech; typography Sans Serif; types Physical Product, Software; platform
WordPress; Sections 12, Headlines 5.

## 2. PETA SITUS
BANYAK HALAMAN. Tidak ada login/paywall/langganan; hanya form "Register your interest"
dan Get a Quote. Navigasi utama (Fase 0, semua dropdown "+"): Products, Software,
Solutions, Services, Industries, Resources. Top bar (Fase 0): Corporate, News,
White Papers, Case Studies, Careers, Contact; Get a Quote. Footer merinci: Products
(Measurement & Instrumentation; Vents, Valves & Safety; Data Transmitters/Displays/
Controls; Environmental & Emissions Sensors; Accessories/Spare Parts), Software
(Environmental Intelligence, Clairvoyance, Inventory Management), Solutions (Storage
Tank/Level Monitoring, Water Testing/Wastewater Gas, Environmental Monitoring, Tank
Safety), Services (Onsite/Field, Waste Water, Repair & Maintenance, Calibration,
Support, Rental, Configuration Management), Industries (9 sektor — namanya tidak
tercatat), Resources (Downloads & Datasheets, Events & Training, Certifications,
Configuration Tools, Part Cross-Reference, EZ-Flow). Replikasi dulu: Home + Products +
Software + Solutions. Konten STATIS dengan counter animasi; grafis peta dunia bertitik
(gambar, bukan Google Maps). Tanpa video/audio/3D. Inggris saja. Gelap (hitam) by
design; tanpa toggle.
PERBEDAAN CATATAN: observasi live mencatat dua nav bar yang isinya berbeda dari daftar
Fase 0 — bar atas (white pill): "CORPORATE +", "NEWS", "INSIGHTS", "CONTACT", tombol
"GET A QUOTE"; bar kedua: "PRODUCTS +", "MARKETS +", "SERVICES +", "ABOUT +",
"CASE STUDIES", "CONTACT", plus input "Search" di kanan. Kedua catatan disimpan apa
adanya; jangan digabung atau "dirapikan" menjadi satu.

## 3. PALET WARNA (verbatim dari Land-book; perkiraan visual)
#FDFDFD, #181411, #403219, #97938E, #5C5653, #817973, #5C4D37, #89786A, #C3C4C4,
#9D8F81. Latar hero hitam (#181411, perkiraan); header atas putih (#FDFDFD,
perkiraan); teks isi warm taupe/brown di atas hitam dan off-white. Tidak ada warna
aksen terang yang tercatat.

## 4. TIPOGRAFI
Land-book: Sans Serif saja (tidak ada nama font-family yang dipublikasikan — jangan
karang nama font). Live: large elegant serif display untuk hero headline, small
uppercase sans labels dan menu items, warm taupe/brown body text di atas hitam dan
off-white. Header atas berbentuk pill (membulat).

## 5. LAYOUT UMUM
Homepage satu halaman panjang; DUA nav bar di atas (white pill header + second nav
bar). Tema gelap (hitam) by design untuk hero; ada section terang (off-white).
Land-book styles: Big Footer, Background Image, Parallax. Tanpa toggle gelap/terang.

## 6. URUTAN SECTION (homepage, atas ke bawah)
White pill header → Second nav bar → Hero ("Measure. Monitor. Protect.") →
"Our impact" (stats row) → "What we do" (3 kartu) → Markets (6 kartu) →
"Our Services" (4 kartu) → "Our Products" (4 kartu) → Case studies (3 tile) →
"News & Insights" (articles) → CTA ("Ready to protect your project?") → Footer (dark).
Land-book sections (12, label milik Land-book): Footer, Value proposition, Call to
action, Brands, About us, Features, Features, Features, Features, Features, Value
proposition, Hero. Land-book headlines (5, verbatim): "Measure. Monitor. Protect.";
"Register your interest" / "Send message"; "Our impact"; "Leading the Charge in
Measurement Monitoring & Protection for a Safer, Smarter Future — LatticeCore Craft delivers
innovative and trusted solutions that enable regulated industries to achieve the highest
standards in safety, environmental compliance, and operational excellence.";
"Measure. Monitor. Protect. Get a quote Let's talk".

## 7. PER SECTION (teks verbatim)
### White pill header
Latar putih, bentuk pill. Kiri: logo "LatticeCore Craft". Menu: "CORPORATE +", "NEWS",
"INSIGHTS", "CONTACT". Kanan: tombol "GET A QUOTE". Isi dropdown "CORPORATE +"
TIDAK tercatat.

### Second nav bar
Menu: "PRODUCTS +", "MARKETS +", "SERVICES +", "ABOUT +", "CASE STUDIES", "CONTACT".
Kanan: input "Search". Isi dropdown TIDAK tercatat.

### Hero (hitam, dengan abstract line-diagram)
Headline serif besar: "Measure. Monitor. Protect."
Sub-headline: "Leading the Charge in Measurement Monitoring & Protection for a Safer, Smarter Future."
Copy: "LatticeCore Craft delivers innovative and trusted solutions that enable regulated industries to achieve the highest standards in safety, environmental compliance, and operational excellence."
Label: "MEASURE" / "MONITOR" / "PROTECT". Tombol: "EXPLORE PRODUCTS".
Stats kecil: "0KM" dan "0M" — STATE AWAL TERAMATI dari counter animasi; nilai akhirnya
TIDAK terverifikasi visual. Jangan dikarang.
Kartu kanan bawah: "180K VIBRATION SENSOR READINGS / CREATED".
Tombol kanan bawah: "GET A QUOTE" dan "LET'S TALK".

### "Our impact" — stats row
- "20+ Years of Expertise"
- "0 Countries Operated In" — angka "0" adalah STATE AWAL TERAMATI; nilai akhirnya TIDAK terverifikasi. Jangan dikarang.
- "120K+ Sensor Readings Recorded"
- "100+ Patents and Innovations"
Catatan observasi: "these read as 0/20+ in the page text as captured; the '0' figures appear to be animated counters at their start state". Section menganimasikan masuk saat scroll (teramati blurred/fading in).

### "What we do"
Copy (verbatim — kalimat yang sama dengan copy hero): "LatticeCore Craft delivers innovative and trusted solutions that enable regulated industries to achieve the highest standards in safety, environmental compliance, and operational excellence."
Tiga kartu: "Precision Measurement", "Smart Monitoring", "Protective Solutions".
Deskripsi isi tiap kartu TIDAK tercatat — jangan dikarang.

### Markets
Judul: "Leading the Charge in Measurement Monitoring & Protection for a Safer, Smarter Future."
Enam kartu: "Construction", "Mining", "Infrastructure", "Energy", "Transport", "Environment".
Deskripsi isi tiap kartu TIDAK tercatat — jangan dikarang.

### "Our Services"
Empat kartu: "Consulting", "Installation", "Support", "Training".
Deskripsi isi tiap kartu TIDAK tercatat — jangan dikarang.

### "Our Products"
Empat kartu: "Vibration Monitoring", "Noise Monitoring", "Dust Monitoring", "Environmental Monitoring".
Deskripsi isi tiap kartu TIDAK tercatat — jangan dikarang.

### Case studies
Tiga tile: "Construction", "Mining", "Infrastructure".
Isi/judul tiap case study TIDAK tercatat — jangan dikarang.

### "News & Insights"
Articles — judul, tanggal, dan isi TIDAK tercatat — jangan dikarang.

### CTA
Judul: "Ready to protect your project?" Tombol: "Get a quote" / "Let's talk".

### Footer (dark)
Kolom: Products, Markets, Services, Company, Contact. Social links (nama platform
TIDAK tercatat). Baris copyright: "© 2025 LatticeCore Craft. All rights reserved."
Email, telepon, alamat TIDAK tercatat — jangan dikarang.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Stat counters (hero + "Our impact") | scroll | Angka menghitung naik dari 0 saat masuk viewport; teramati di state awal 0 ("0KM" / "0M" di hero, "0 Countries Operated In"); nilai akhir terverifikasi "20+", "120K+", "100+", "180K" | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Counter animasi lain (Fase 0) | scroll | Counter "200K air-quality readings" dan "250,000L water cleared" tercatat di Fase 0; penempatan halaman tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 3 | Hero line-diagram (klaim lama) | load | Klaim lama: diagram garis abstrak di latar hero hitam (grafis statis), tidak ada gerakan pada diagram ini | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov batch 26, Environment 2: hero live adalah slideshow/video full-screen yang crossfade terus dengan adegan berubah total — hutan gelap, orang di batu berlatar skyline kota, lanskap gunung berawan, padang rumput berjalanan — bukan hero hitam statis berdiagram garis) |
| 4 | Scroll-triggered fade/blur-in section | scroll | Hero scroll pergi (tidak pinned); section bawah fade/blur-in saat scroll — di halaman Products, item list tampak blur di tengah reveal dan menajam saat masuk tampilan; teramati juga "Our impact" blurred/fading in di bagian bawah | tidak tercatat | Terverifikasi (sumber: riset + observasi live 23 Nov batch 26, Environment 2) |
| 5 | Dropdown nav ("+") — pemicu klik (klaim lama) | klik | Klaim lama: menu dropdown ditandai "+" (CORPORATE +, PRODUCTS +, MARKETS +, SERVICES +, ABOUT +), dibuka dengan klik; isi tiap dropdown tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov batch 26, Environment 2: "PRODUCTS +" terbuka saat hover, bukan klik; klik "PRODUCTS" justru bernavigasi ke https://latticecorecraft.example alih-alih menutup menu — lihat baris 12–13) |
| 6 | Peta dunia bertitik | load | Grafis peta dunia bertitik (gambar, bukan Google Maps); penempatan halamannya tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 7 | Parallax / background-image (gaya Land-book) | scroll | Tercatat sebagai style di Land-book; perilaku parallax persisnya tidak terverifikasi terpisah; observasi live 23 Nov: tidak ada parallax yang jelas terlihat (tidak tercatat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku parallax per section |
| 8 | Search input | klik | Input "Search" di second nav bar; perilaku pencarian (hasil, halaman hasil) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lakukan pencarian dan catat hasil/perilakunya |
| 9 | Nilai akhir counter "0 Countries" / "0KM" / "0M" | scroll | Nilai akhir counter ini tidak terverifikasi secara visual (teramati hanya di state awal 0) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll hingga counter selesai dan catat nilai akhirnya |
| 10 | Hover state komponen (sistematis) | hover | Hover state tidak diverifikasi sistematis (satu hover terverifikasi terpisah di baris 17) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap kartu dan tautan |
| 11 | Hero slideshow/video crossfade terus-menerus | kontinu (otomatis) | Hero full-screen crossfade terus: dalam rest 5 detik berturut-turut adegan berubah total (hutan gelap/frame hitam → orang di batu berlatar skyline kota → lanskap gunung dengan awan melayang → padang rumput dengan jalan berliku); adegan baru muncul dalam tiap rest 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 12 | Mega-menu "PRODUCTS +" (hover) | hover | Hover "PRODUCTS +" seketika membuka mega-menu putih full-width (kolom Products / Industries / Services, contoh "RADAR LEVEL GAUGES", "SOFTWARE", "INDUSTRIAL IOT"); tidak ada fade yang tertangkap | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 13 | Mega-menu: klik navigasi, Escape, dan scroll | klik / Escape / scroll | Klik "PRODUCTS" di mega-menu bernavigasi ke https://latticecorecraft.example menekan Escape TIDAK menutup mega-menu, dan menu tetap terbuka saat scroll, menutupi halaman di bawahnya | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 14 | Halaman Products: first paint putih kosong | load / navigasi | Setelah navigasi ke https://latticecorecraft.example halaman baru awalnya menampilkan viewport putih kosong di screenshot pertama, lalu kontennya ("PRODUCTS / Our portfolio at a glance", "SOFTWARE / RADAR LEVEL GAUGES / SENSORS") ada setelah scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 15 | Load homepage: tanpa preloader, render seketika | load | Tidak ada teks preloader atau counter yang terlihat; homepage render seketika dengan headline "Measure. Monitor. Protect." dan kotak berbingkai "25 KM² OF NATURE / PRESERVED" plus angka grafik "2754M / 8754M" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 16 | Banner cookie tertunda | load (tertunda) | Banner cookie ("We value your privacy") baru muncul setelah ~10 detik di halaman; browser mengklik "Reject All" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 17 | Hover "RADAR LEVEL GAUGES" (halaman Products) | hover | Hover mengubah teksnya abu/pudar, tanpa underline terlihat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov batch 26, Environment 2) |
| 18 | Tombol tab "Software" di homepage | klik | Tombol tab "Software" di homepage (di bawah fold) tidak teramati — mega-menu menutupi halaman dan halaman Products tercapai sebagai gantinya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage hingga tab "Software" terlihat dan klik, catat perilaku tabnya |
| 19 | Alur "REQUEST A DEMO" | klik | Alur "REQUEST A DEMO" tidak diklik saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "REQUEST A DEMO" dan catat alur/formnya |
| 20 | Durasi/easing dan panjang siklus slideshow hero | kontinu (otomatis) | Durasi crossfade dan panjang siklus slideshow hero tidak tercatat (hanya teramati adegan baru muncul dalam tiap rest 5 detik) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi crossfade dan panjang siklus slideshow |
## 9. ALUR
Tidak ada alur keranjang/checkout — situs ini quote-only. Alur komersial: "Get a quote" / "Let's talk" (header, hero, CTA). Detail form "Get a Quote" TIDAK tercatat. Form "Register your interest" ada di situs (Land-book headline: "Register your interest" / "Send message") — field, urutan, dan placeholder TIDAK tercatat; form ini TIDAK dibangun di replika homepage karena isinya tidak terobservasi. Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
Ukuran viewport desktop persis TIDAK tercatat. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada harga di situs ini — TIDAK ADA halaman pricing dan TIDAK ADA harga di mana pun di nav atau footer; rute komersialnya "Get a quote" / "Let's talk". Jangan tambah harga. Tidak ada login/paywall/langganan. Tidak ada popup, modal, atau banner cookie yang tercatat. Tidak ada newsletter signup yang tercatat. Tidak ada keranjang, checkout, atau harga jual. Tidak ada video player, audio, peta (Google Maps), penampil 3D, atau embed sosial yang tercatat. Tidak ada pengalih bahasa; tidak ada toggle gelap/terang. Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort yang tercatat.

## 12. YANG BELUM PASTI
- Nilai akhir counter yang teramati di state awal 0: "0 Countries Operated In", hero "0KM" dan "0M". JANGAN dikarang.
- Isi dropdown: "CORPORATE +", "PRODUCTS +", "MARKETS +", "SERVICES +", "ABOUT +" — TIDAK tercatat.
- Isi artikel "News & Insights", isi case studies, detail form "Register your interest" dan "Get a Quote" — TIDAK tercatat.
- Deskripsi isi kartu What we do / Markets / Services / Products — hanya nama kartu yang tercatat.
- Nama kesembilan sektor Industries, nama platform social links, email/telepon/alamat — TIDAK tercatat.
- Halaman Products / Software / Solutions: TIDAK DIBANGUN di pass ini — konten yang tercatat hanya daftar kategori dari Fase 0 (nama kategori saja, tanpa deskripsi isi), sehingga tidak cukup untuk membangun halaman 1:1 tanpa mengarang deskripsi.
- Penempatan grafis peta dunia bertitik dan counter "200K air-quality readings" / "250,000L water cleared" (Fase 0) — halaman/section penempatannya TIDAK tercatat.
- Beberapa section mid-page tidak ter-paint di screenshot selama scrolling — urutan dan isi section mengikuti teks halaman yang tercapture, bukan verifikasi visual penuh tiap section.
- Layout tablet/mobile — belum terverifikasi.
- Foto/grafis berhak cipta: hero line-diagram dan peta dunia bertitik tidak bisa disalin mentah — pakai pengganti paling mirip (diagram garis abstrak SVG, peta dunia bertitik SVG) dan catat sebagai perbedaan.
- Perbandingan berdampingan LIVE belum dilakukan pada pass ini.

- Revisi 23 Nov 2026 (observasi live batch 26, Environment 2) — KONFLIK: (a) hero line-diagram statis di latar hitam (baris §8A 3) TIDAK terverifikasi — hero live adalah slideshow/video full-screen yang crossfade terus; klaim §11 "tidak ada video player" juga dibantah oleh slideshow/video ini. (b) Dropdown nav pemicu klik (baris §8A 5) TIDAK terverifikasi — "PRODUCTS +" terbuka saat hover, dan klik justru bernavigasi ke https://latticecorecraft.example alih-alih menutup menu; Escape tidak menutup mega-menu dan menu tetap terbuka saat scroll. (c) Klaim §11 "tidak ada banner persetujuan cookie yang tercatat" dibantah — banner "We value your privacy" muncul setelah ~10 detik (baris §8A 16). (d) Halaman Products first paint putih kosong meski navigasi sudah selesai (baris §8A 14). Tombol tab "Software" homepage dan alur "REQUEST A DEMO" BELUM TERAMATI; durasi/easing crossfade slideshow dan parallax BELUM TERAMATI.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (cognesense-com/index.html, self-contained, inline CSS+JS).
- Halaman Products / Software / Solutions: JANGAN dibangun dulu — konten yang tercatat tidak cukup (hanya nama kategori); catat sebagai batasan di laporan verifikasi.
- Counter: animasikan dari 0 HANYA ke nilai yang terverifikasi ("20+", "120K+", "100+", "180K"); nilai yang belum terverifikasi tampilkan apa adanya (state awal 0).
- Dropdown "+": tetap dropdown; isinya jangan dikarang.
- Grafis berhak cipta: pakai pengganti paling mirip (diagram garis abstrak, peta dunia bertitik sebagai gambar SVG), catat sebagai perbedaan di laporan verifikasi.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka yang berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-cognesense-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-cognesense-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-cognesense-com-final.md` — file ini.
4. Replika hasil build: `cognesense-com/index.html` (homepage saja; halaman sub Products / Software / Solutions belum dibangun — lihat §12).
