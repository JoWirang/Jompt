# SPESIFIKASI REPLIKA — Clearway Lab
# URL: https://clearwaylab.example
# JENIS SITUS: Company profile / landing page (merek tape; BUKAN e-commerce — tanpa harga, cart, atau checkout)
# Tanggal observasi: 22 Nov 2026 (research file Fase 1 + Fase 0, 22 Nov 2026 19:31–19:48 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet — kecuali dua hex
# #B6FE00 dan #0D470C yang dipublikasikan Awwwards sebagai palet situs ini (lihat §3).
# Sumber: ~/workspace/design-prompts/awwwards-research-2026-11-22.md bagian "4. Clearway Lab"
# dan ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md bagian "04. Clearway Lab".
# BATASAN OBSERVASI (baca dulu): lapisan visual live TIDAK pernah terpaint di browser observasi —
# viewport tetap bidang acid-lime solid (#B6FE00, strip hijau gelap tipis di tepi kanan); nav/tombol
# ada di DOM tapi tidak bisa diklik/dilihat. Copy/struktur/urutan section berasal dari live DOM +
# halaman/thumbnail Awwwards. Semua yang tidak tercatat di kedua sumber itu ada di §12 — JANGAN dikarang.

---

## 1. IDENTITAS
- Nama situs: Clearway Lab
- URL: https://clearwaylab.example
- JENIS SITUS: Company profile / landing page (merek tape, Clearway Adhesives Sdn Bhd). BUKAN e-commerce — tanpa harga, cart, atau checkout. Bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat di sumber observasi — lihat §12.
- Tanggal observasi: 22 Nov 2026
- Penghargaan (dari halaman Awwwards, https://clearwaylab.example): Site of the Day, 17 Nov 2026 — 7.36/10; Developer Award 7.48/10. Oleh paperfox. Tech: WebGL, GSAP, Figma.
- Skor juri: Design 7.44, Usability 7.09, Creativity 7.72, Content 7.16. DEV: Semantics/SEO 7.40, Animations/Transitions 8.20, Accessibility 7.00, WPO 6.80, Responsive 8.00, Markup 7.40.
- Deskripsi (Awwwards): "Reimagine an everyday tape essential as something more thoughtful, expressive, and full of heart."

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), hierarki datar. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://clearwaylab.example
- Halaman 2: Products — https://clearwaylab.example — halaman induk produk, dengan tiga halaman anak yang tercatat:
  - Cloth Tape — https://clearwaylab.example
  - Masking Tape — https://clearwaylab.example
  - OPP Tape — https://clearwaylab.example
- Halaman 3: News — https://clearwaylab.example
- Halaman 4: About — https://clearwaylab.example
- Halaman 5: Contact — https://clearwaylab.example
- Dicapai lewat menu atas dan tautan di dalam halaman. Urutan replikasi: Homepage, lalu Products, lalu Contact (sesuai Fase 0); About dan News hanya kerangka karena isinya tidak tercatat (lihat §12).
- Tautan eksternal yang tercatat: halaman Awwwards situs ini (https://clearwaylab.example) lewat badge SOTD di header; sosial media TikTok, Facebook, Instagram di footer (URL akun tidak tercatat — lihat §12).
- Sifat konten: STATIS (teks dan gambar tetap). Tidak ada harga live, stok, feed, atau data API. Ada kontrol sound on/off; tanpa video, peta, atau 3D yang teramati di Fase 0 (model 3D tape tercatat di research Fase 1 sebagai WebGL — lihat §7.3 dan §12). Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang/cream; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Hanya DUA warna (dipublikasikan Awwwards sebagai palet situs ini):
  - #B6FE00 — acid lime, DOMINAN (latar halaman, bidang besar)
  - #0D470C — hijau gelap (teks, aksen, strip tipis)
- Tidak ada warna ketiga yang tercatat. Foto produk (tape pack, enam roll) membawa warna foto itu sendiri; warna pastinya tidak tercatat.
- Catatan: kedua hex di atas dipublikasikan Awwwards, bukan ditebak dari screenshot; semua warna lain di replika (mis. warna foto stand-in) adalah pendekatan dan dicatat di laporan verifikasi.

## 4. TIPOGRAFI
- Display: grotesque condensed SANGAT BERAT (very heavy condensed grotesque), huruf kapital semua, untuk headline raksasa ("STICK BY YOU", "WE'RE HERE FOR THE EVERYDAY MOMENTS.", "TO CREATE / TO FIX / TO PROTECT", "LET'S MAKE IT STICK!"). Heading tampil dengan letter-split — tiap huruf elemen terpisah, reveal berstagger saat scroll.
- Anotasi: handwritten/marker script (tulisan tangan) untuk catatan, mis. "we built for everyday moment not industrial—just real life."
- Label/nav: sans kecil huruf kapital semua untuk nav dan label ("THE CREATIVE", "MEET THE ONE WHO STICKS", "LABELING / PAINT WORK / BUNDLING").
- Hierarki: giant display headline → medium sub-headline ("DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU.") → small body/labels.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed berat + script tulisan tangan + sans kecil yang mirip.
- Radius sudut: tombol berbentuk PILL (membulat penuh). Tidak ada drop shadow yang terlihat — datar (flat), kontras tinggi, playful.
- Bayangan: tidak ada yang terlihat. Garis pemisah: tidak tercatat secara spesifik — lihat §12.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman panjang untuk homepage; halaman lain multi-page terpisah.
- Latar dominan acid lime #B6FE00; teks hijau gelap #0D470C. Kontras tinggi, flat, playful.
- Header: satu baris (detail di §7.2). Perilaku header saat scroll tidak tercatat — lihat §12.
- Elemen tetap yang tercatat: strip hijau gelap tipis di tepi kanan viewport (teramati saat visual tidak terpaint).
- Jarak antar-section, lebar maksimum, padding sisi: tidak tercatat — lihat §12. Jangan mengarang angka layout yang presisi; pakai pendekatan yang masuk akal dan catat di laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (nav) — ABOUT, OUR FAMILY, NEWS, CONTACT, tombol "PULL ME", toggle Sound, badge Awwwards SOTD
2. Hero — eyebrow "STICK WITH YOU THROUGH THREE GENERATIONS", H1 "STICK BY YOU" (letter-split), sub-headline, catatan tulisan tangan
3. Product family — "THE CREATIVE / MEET THE ONE WHO STICKS": enam tombol pill selector, label use-case, deskripsi, link EXPLORE, model 3D tape di tengah
4. "WHY WE EXIST / WE'RE HERE FOR THE EVERYDAY MOMENTS." — tiga baris besar TO CREATE / TO FIX / TO PROTECT, foto enam roll dipegang di lengan
5. CTA — "LET'S MAKE IT STICK! / For everything that matters."
6. Footer — nav OUR FAMILY, ABOUT, NEWS, CONTACT; wordmark raksasa "STICK BY YOU"; TikTok, Facebook, Instagram; "Copyright © 2026. Clearway Adhesives Sdn Bhd"
Halaman Products: isi detail TIDAK tercatat di sumber observasi (hanya nama produk dan URL sub-halaman) — dibangun sebagai daftar produk dari nama yang tercatat, dengan penanda di §12.
Halaman Contact: isi TIDAK tercatat — dibangun sebagai kerangka dengan penanda (lihat §12).
Halaman About dan News: isi TIDAK tercatat — hanya kerangka dengan penanda.

## 7. PER SECTION
### 7.1 Loader
- TIDAK TERCATAT. Tidak ada informasi loader/preloader di research file maupun file Fase 0 — apakah ada, seperti apa, teksnya apa, semuanya tidak terobservasi. Jangan mengarang loader. Lihat §12.

### 7.2 Header / navigasi (semua halaman)
- Menu, berurutan, kapital semua, sans kecil: "ABOUT" / "OUR FAMILY" / "NEWS" / "CONTACT".
- Tombol "PULL ME" — tombol pull-down menu, dalam keadaan collapsed (tertutup) saat observasi. Isi menu saat terbuka kini tercatat (observasi batch 22, 23 Nov 2026): ABOUT / OUR FAMILY / NEWS / CONTACT; panel tape putih mengupas ke bawah dari atas saat diklik, klik kedua menutupnya.
- Toggle Sound (sound on/off) — ada kontrol sound; apakah ada audio yang diputar, file apa, dan label persis tombolnya tidak tercatat — lihat §12.
- Badge Awwwards SOTD — tautan badge ke halaman Awwwards situs ini.
- Logo: bentuk/teks/posisi logo TIDAK tercatat secara spesifik di sumber observasi — lihat §12. (Wordmark "STICK BY YOU" tercatat di footer, bukan sebagai logo header.)
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live.

### 7.3 Hero
- Latar: bidang acid lime #B6FE00 (satu-satunya yang terpaint di browser observasi; strip hijau gelap tipis di tepi kanan).
- Teks, verbatim, berurutan:
  - Eyebrow: "STICK WITH YOU THROUGH THREE GENERATIONS"
  - H1 (letter-split, tiap huruf elemen terpisah): "STICK BY YOU"
  - Sub-headline (dari thumbnail Awwwards): "WE'RE Clearway Lab HERE TO STICK BY YOU"
  - Sub-headline medium (hierarki situs): "DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU."
  - Catatan tulisan tangan (lime di atas hijau gelap, dari thumbnail): "we built for everyday moment not industrial—just real life."
- Visual hero: tape-pack lime, strip masking-tape di sudut-sudut, badge bundar "OPP" (dari thumbnail Awwwards). Model 3D tape (WebGL) tercatat sebagai centrepiece situs — di hero atau di section produk, penempatan pastinya tidak tercatat (lihat §12).
- Tombol: TIDAK ADA tombol CTA yang tercatat di hero.
- Perhatian ejaan: "LAST-MINUTES FIXES" tertulis demikian di sumber (bentuk jamak "MINUTES", bukan "MINUTE") — salin apa adanya, jangan diperbaiki.

### 7.4 Product family — "THE CREATIVE / MEET THE ONE WHO STICKS"
- Label: "THE CREATIVE"
- Heading: "MEET THE ONE WHO STICKS"
- Enam tombol pill selector (model interaksi: selector menukar model 3D tape + deskripsi yang tampil), berurutan:
  1. "Masking tape"
  2. "Double-sided tissue tape"
  3. "Stationery tape"
  4. "Cloth tape"
  5. "OPP tape"
  6. "OPP tape low noise"
- Label use-case: "LABELING" / "PAINT WORK" / "BUNDLING"
- Deskripsi (satu-satunya deskripsi produk yang tercatat — produk mana yang memilikinya TIDAK tercatat, lihat §12): "Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama."
- Tautan: "EXPLORE"
- Visual: model 3D tape (WebGL) sebagai centrepiece; deskripsi dan model berganti saat selector dipilih. Deskripsi untuk lima produk lainnya TIDAK tercatat — jangan dikarang.
- Perhatian: penulisan nama produk di selector memakai huruf kecil di awal kata kedua ("Masking tape", "Double-sided tissue tape", dst.) — salin apa adanya.

### 7.5 WHY WE EXIST — "WE'RE HERE FOR THE EVERYDAY MOMENTS."
- Label: "WHY WE EXIST"
- Heading: "WE'RE HERE FOR THE EVERYDAY MOMENTS."
- Tiga baris besar, berurutan: "TO CREATE" / "TO FIX" / "TO PROTECT"
- Foto: enam roll tape dipegang di lengan (photo of six rolls held in arms). gunakan mockup atau gambar generated sebagai pengganti foto.
- Teks isi lain di section ini TIDAK tercatat — lihat §12.

### 7.6 CTA — "LET'S MAKE IT STICK!"
- Heading: "LET'S MAKE IT STICK!"
- Sub-teks: "For everything that matters."
- Tombol/tautan di section ini TIDAK tercatat — lihat §12.

### 7.7 Footer (bawah semua halaman)
- Nav, berurutan: "OUR FAMILY" / "ABOUT" / "NEWS" / "CONTACT" (urutan ini BERBEDA dari header: OUR FAMILY di depan, ABOUT kedua).
- Wordmark raksasa: "STICK BY YOU"
- Sosial media: "TikTok", "Facebook", "Instagram" (URL akun tidak tercatat).
- Baris copyright: "Copyright © 2026. Clearway Adhesives Sdn Bhd"
- Tidak ada: alamat email/telepon/alamat fisik, tautan legal (privacy/terms), newsletter, kredit pembuat — tidak ada yang tercatat; jangan ditambah.

## 8. KOMPONEN & INTERAKSI
- Pull Down Menu ("PULL ME"): menu pull-down; keadaan awal collapsed. Observasi batch 22 (23 Nov 2026): klik mengupas panel tape putih ke bawah dari atas berisi tautan nav yang sama (ABOUT, OUR FAMILY, NEWS, CONTACT); klik kedua menutupnya; hover "PULL ME" sendiri tidak mengubah apa pun yang terlihat; hover link di menu yang terbuka menampilkan gambar preview per-link dan panah hijau berubah ↗ → → (lihat §8A baris 6, 8, 9).
- Sound toggle: kontrol sound on/off di header. Audio yang dikontrol tidak tercatat; replika membangunnya sebagai toggle state saja (tanpa file audio), dicatat di laporan verifikasi.
- Product selector: enam tombol pill; memilih satu menukar model 3D tape + deskripsi yang tampil. Di replika, model 3D diganti stand-in (ilustrasi roll tape) dan deskripsi yang tampil adalah satu-satunya deskripsi yang tercatat; untuk produk lain deskripsi ditandai belum tercatat (bukan dikarang).
- Letter-split headings: heading display tampil huruf demi huruf (tiap huruf elemen terpisah, reveal berstagger saat scroll). Di replika dibangun dengan JS split + reveal saat masuk viewport; teks akhirnya tetap teks normal yang bisa dibaca.
- Interaksi lain yang tercatat di Awwwards (nama fitur, tanpa detail perilaku): Interactive Footer, Text Hovered Interaction, Interactive Slider, 3D Tape, Horizontal Scroll, Pop Up Content, Page Transition, Directional Scroll. Perilaku persis masing-masing TIDAK tercatat di sumber observasi — jangan ditebak; yang bisa dibangun dari catatan hanya yang di atas. Lihat §12.
- Animasi: GSAP scroll-triggered reveals; colour-flood transitions (lime). Detail durasi/easing tidak tercatat.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 10 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Letter-split headings | scroll | Heading display tampil huruf demi huruf (tiap huruf elemen terpisah, reveal berstagger saat scroll); headline "DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY..." ter-reveal huruf per huruf, huruf naik dari offset bertahap dan settle setelah scroll lebih lanjut; teks akhir tetap teks normal yang bisa dibaca | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 2 | Strip tape translusen mengurai ke bawah | scroll | Strip tape translusen mengurai ke bawah di tengah halaman saat scroll | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 3 | Pita marquee lime melengkung + lembar ilustrasi lemon | scroll | Pita marquee lime melengkung ("…LIFE GETS MESSY, … SOM…", dengan lingkaran "OPP TAPE" tertanam) melengkung melintasi layar; lembar ilustrasi lemon meluncur masuk dari kiri | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 4 | Load: layar lime solid lalu hero | load | Screenshot pertama layar lime-green solid; hero penuh ("STICK BY YOU", gulungan tape di tengah bawah, tab "PULL ME" kanan atas, sound toggle off) sudah ada dalam 5 detik; tidak ada teks/persentase preloader yang terlihat | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 5 | Hero statis saat diam | diam | Hero, gulungan tape, dan logo stiker "Clearway Lab" yang mengelupas sepenuhnya statis dalam observasi rest 5 detik — tidak ada gerakan kontinu | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 6 | Menu "PULL ME" mengupas ke bawah | klik | "PULL ME" mengupas panel menu tape putih ke bawah dari atas (sudah terbuka penuh di frame pertama setelah klik); berisi "ABOUT / OUR FAMILY / NEWS / CONTACT"; klik kedua menutupnya | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 7 | Ganti section produk lewat tumpukan roll tape | klik | Klik gulungan biru "DOUBLE-SIDED TISSUE TAPE" di tumpukan vertikal kanan mengganti seluruh section produk seketika di frame yang tertangkap (oranye → biru langit, headline "THE TRUSTY", copy "The kind of tape that commits. Strong hold on both sides, easy to use, hard to let go.", pill "INVISIBLE HOLDING / SMOOTH MOUNTING / QUICK PATCHING") | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 8 | Hover link menu: preview + panah berubah | hover | Di menu yang terbuka, hover link menampilkan gambar preview per-link dan panah hijaunya berubah dari ↗ menjadi → (ABOUT: gambar palet cat oranye; "OUR FAMILY": orang memegang gulungan tape dengan latar garis oranye/kuning) | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 9 | Hover "PULL ME": tanpa perubahan terlihat | hover | "PULL ME" tidak menunjukkan perubahan terlihat hanya dengan hover | tidak tercatat | Terverifikasi (observasi live batch 22, 23 Nov 2026) |
| 10 | Product selector ganti model 3D + deskripsi | klik | Memilih satu dari enam pill menukar model 3D tape + deskripsi yang tampil (perilaku selector dari riset; ganti konten produk lewat tumpukan roll terverifikasi di baris 7) | tidak tercatat | Terverifikasi (sumber: riset) |
| 11 | Model 3D tape (WebGL) | auto | Gerakan model 3D tidak teramati dalam observasi batch 22; lapisan visual live tidak pernah terpaint di browser observasi sebelumnya (viewport tetap bidang acid-lime solid) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka situs di browser yang merender WebGL dan amati apakah model 3D bergerak |
| 12 | Transisi colour-flood (lime) | load | Transisi banjir warna lime (GSAP) saat load/scroll; detail perilaku tidak tercatat dan tidak teramati dalam observasi batch 22 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati transisi antar-halaman dan saat load di browser yang merender |
| 13 | Fitur Awwwards lain (Interactive Footer, Interactive Slider, Horizontal Scroll, Pop Up Content, Page Transition, Directional Scroll) | klik | Hanya nama fitur yang tercatat di Awwwards; perilaku persis masing-masing tidak tercatat di sumber observasi dan tidak teramati dalam observasi batch 22 (Text Hovered Interaction sebagian terverifikasi lewat baris 8) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati satu per satu di browser yang merender |
| 14 | Animasi section footer "TO CREATE / TO FIX / TO PROTECT" dan "LET'S MAKE IT STICK!" | scroll | Section tercapai hanya di DOM, tanpa screenshot yang bisa dipakai — reveal/animasi saat scroll ke footer tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke footer dan amati reveal tiap baris |
| 15 | Tombol "EXPLORE" dan sound toggle | klik | Tombol "EXPLORE" tidak teramati; sound toggle tidak dimulai (sesuai aturan tanpa audio) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "EXPLORE" dan amati perilaku sound toggle (tanpa memulai audio) |
- State komponen: loading state, empty state, error state, hover state — tidak ada yang terverifikasi sistematis. Hover pada teks tercatat sebagai "Text Hovered Interaction" (tanpa detail).
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang tercatat di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini (BUKAN toko: tanpa harga, cart, checkout).
- Satu-satunya "alur" adalah navigasi: klik menu → pindah halaman (ABOUT / OUR FAMILY→Products / NEWS / CONTACT); klik selector produk → ganti model 3D + deskripsi; klik "EXPLORE" → halaman produk (tujuan persisnya tidak tercatat — lihat §12); klik "PULL ME" → buka pull-down menu.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di sumber (visual tidak pernah terpaint; Fase 0 tidak mencatat ukuran layar). Layout desktop, tablet, dan mobile semuanya BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (media query) dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada harga, keranjang, checkout, atau halaman detail pembelian di mana pun (bukan e-commerce).
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat di hero dan tidak ada tombol yang tercatat di section CTA.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada newsletter, langganan, akun/login, video player, peta, pengalih bahasa, toggle gelap/terang, komentar, widget chat, atau tombol "back to top" yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat.

## 12. YANG BELUM PASTI
- BATASAN OBSERVASI UTAMA: lapisan visual live TIDAK pernah terpaint di browser observasi — viewport tetap bidang acid-lime solid (#B6FE00, strip hijau gelap tipis di tepi kanan); nav/tombol ada di DOM tapi tidak bisa diklik/dilihat. Semua copy/struktur/urutan section berasal dari live DOM + halaman/thumbnail Awwwards. Posisi persis elemen, ukuran font, jarak, dan perilaku visual lainnya TIDAK terverifikasi — replika memakai pendekatan yang masuk akal dan mencatatnya di laporan verifikasi.
- Loader: tidak ada informasi sama sekali — apakah ada, bentuknya, teksnya. Jangan mengarang.
- Logo header: bentuk/teks/posisi tidak tercatat. (Wordmark "STICK BY YOU" tercatat di footer.)
- Isi menu "PULL ME" saat terbuka: tidak tercatat.
- Toggle Sound: label persis, apakah ada audio, dan file audionya tidak tercatat.
- Sub-headline hero "WE'RE Clearway Lab HERE TO STICK BY YOU" berasal dari thumbnail Awwwards, bukan dari DOM live yang terpaint — penempatan persisnya di hero (sub-headline vs bagian lain) tidak terverifikasi penuh.
- Penempatan persis sub-headline medium "DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU." di dalam halaman tidak tercatat — sumber hanya mencatatnya sebagai medium sub-headline dalam hierarki situs. Replika menaruhnya di hero; ini pendekatan.
- Penempatan persis model 3D tape (hero vs section produk) tidak tercatat; research menyebutnya centrepiece section produk dan juga sebagai teknologi situs (WebGL).
- Deskripsi produk: hanya SATU deskripsi yang tercatat ("Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama.") dan produk pemiliknya tidak tercatat. Deskripsi lima produk lainnya tidak tercatat.
- Label use-case "LABELING / PAINT WORK / BUNDLING": pemetaan label ke produk tertentu tidak tercatat.
- Tujuan tautan "EXPLORE": tidak tercatat (diduga ke halaman Products, tapi tidak terverifikasi).
- Foto enam roll dipegang di lengan: hanya deskripsi singkatnya yang tercatat; komposisi detail tidak tercatat.
- Isi halaman Products (selain nama dan URL produk), Contact, About, dan News: TIDAK tercatat sama sekali. Replika membangun Products sebagai daftar dari nama yang tercatat, dan Contact/About/News sebagai kerangka dengan penanda.
- URL akun TikTok/Facebook/Instagram: tidak tercatat.
- Judul halaman (title tag) tiap halaman: tidak tercatat.
- Teks isi tambahan di section WHY WE EXIST dan CTA (selain yang dikutip di §7.5–7.6): tidak tercatat.
- Fitur Awwwards "Interactive Footer, Text Hovered Interaction, Interactive Slider, Horizontal Scroll, Pop Up Content, Page Transition, Directional Scroll": hanya namanya yang tercatat; perilaku persisnya tidak terobservasi.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang tercatat (konten statis).
- Foto/gambar berhak cipta: semua foto (tape pack, enam roll, foto produk) tidak bisa disalin mentah — replika memakai stand-in (ilustrasi/SVG/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK HERO STATIS — DIPERBARUI OBSERVASI BATCH 22 (23 Nov 2026): hero tampak seperti seharusnya beranimasi (tape raksasa, "PULL ME"), tetapi saat diam sepenuhnya statis — hero, gulungan tape, dan logo stiker "Clearway Lab" tidak bergerak dalam observasi rest 5 detik; semua gerakan digerakkan scroll atau klik. Replika perlu memastikan tidak ada animasi kontinu di hero saat diam.
- MENU "PULL ME" — DIPERBARUI OBSERVASI BATCH 22 (23 Nov 2026): isi menu saat terbuka kini tercatat (ABOUT / OUR FAMILY / NEWS / CONTACT) dan perilaku buka/tutupnya terverifikasi (panel tape putih mengupas ke bawah dari atas; klik kedua menutup). Perlu perbaikan build: animasi peel-down panel dan preview per-link + panah ↗ → → saat hover link menu, bila belum ada di replika.
- PRODUK "THE TRUSTY" — DIPERBARUI OBSERVASI BATCH 22 (23 Nov 2026): klik roll biru "DOUBLE-SIDED TISSUE TAPE" di tumpukan kanan mengganti seluruh section produk (oranye → biru langit, headline "THE TRUSTY", copy "The kind of tape that commits. Strong hold on both sides, easy to use, hard to let go.", pill "INVISIBLE HOLDING / SMOOTH MOUNTING / QUICK PATCHING"). Deskripsi produk kedua ini kini tercatat — sebelumnya hanya satu deskripsi tercatat tanpa pemilik. Perlu perbaikan build: konten "THE TRUSTY" + transisi ganti section.
- ARTEFAK CAPTURE (batch 22, 23 Nov 2026): satu screenshot melaporkan banyak gambar sebagai "loading or decoding failed" sementara gambar yang sama tampak ter-render di capture berikutnya — ini glitch capture, BUKAN kegagalan situs; jangan dicatat sebagai perbedaan.
- Footer "TO CREATE / TO FIX / TO PROTECT" dan "LET'S MAKE IT STICK!", tombol "EXPLORE", dan sound toggle: belum teramati (footer hanya tercapai di DOM; sound toggle tidak dimulai sesuai aturan tanpa audio) — perlu observasi ulang.
