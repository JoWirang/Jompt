# PROMPT FINAL — REPLIKA 1:1 Type & Grid Digital (typegriddigital.example)
# URL: https://typegriddigital.example
# JENIS SITUS: Company profile / landing page (agensi digital creative & brand)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch + galeri Lapa Ninja) |
# Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL (Fase 0 hanya menyebut "krem terang + aksen
# lime"); tidak ada hex atau nama font yang dipublikasikan di sumber mana pun.
# Spesifikasi lengkap: replika-elegant-seagulls-spesifikasi.md. Laporan perbedaan:
# replika-elegant-seagulls-laporan-beda.md. Replika hasil build:
# elegant-seagulls/index.html (+ work.html, about.html, services.html, results.html,
# ai-strategy.html, reach-out.html, case-studies/birchwood.html,
# national-photographic.html, the-aa.html, virgin-money.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Type & Grid Digital (https://typegriddigital.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Creative that converts" tetap begitu. "Ugly birds, beautiful
  ideas" tetap begitu. "Quest Nutrition achieved a 99% increase in overall conversions."
  tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — jangan mengarang
  perbaikan apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "99%" jangan jadi "100%". Ketujuh set service tags
  jangan diubah isinya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di header
  ("Start a project"), JANGAN tambah strip logo klien (Audible, Red Bull, ESPN, Forbes),
  JANGAN tambah baris konteks di bawah statistik "99%", JANGAN tambah mark/logo burung
  camar sebagai pembatas section, JANGAN tambah tombol CTA di hero — situs asli TIDAK
  punya satu pun dari itu, meskipun audit format lama merekomendasikannya.
- JANGAN UBAH MODEL INTERAKSI. "99%" aslinya angka statis — jangan dibuat count-up
  0→99%. Kartu case-study aslinya statis — jangan dibuat hover lift/scale. Showreel
  aslinya tidak terputar saat observasi — jangan dibuat pemutar video yang berfungsi
  dengan video karangan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page (Home, Work, About,
  Services + kerangka Results/AI Strategy/Reach Out + kerangka 4 halaman case-study);
  jangan jadikan satu halaman panjang, jangan tambah halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Tagline "Ugly birds, beautiful ideas" tetap di footer, bukan
  di hero. Showreel tetap setelah hero (posisi pendekatan — lihat §12).
- JANGAN UBAH BERAT FONT. Headline aslinya bold — jangan dibuat extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati — jangan
  mengarang animasi apa pun (fade/rise on scroll, count-up, hover lift).
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Fotografi case-study berhak cipta — pakai
  stand-in gradien + nama proyek; catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Type & Grid Digital — https://typegriddigital.example — Company profile / landing page
(agensi digital creative & brand). Entri galeri Lapa Ninja 2025-03-25.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch + galeri) + Fase 0 22 Nov 2026,
21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page (BUKAN satu halaman — generation prompt Tole yang menyebut single-page
adalah format lama yang salah). Nav: Work /case-studies, About /about, Services,
Results, AI Strategy, Reach Out (urutan Fase 0; URL Services/Results/AI Strategy/
Reach Out tidak tercatat). Case-study: /case-studies/birchwood,
/case-studies/national-photographic, /case-studies/the-aa, /case-studies/virgin-money.
Tidak ada login/paywall. Konten STATIS + showreel ("Play Video", video tidak terputar
saat Fase 0). Tema krem terang + aksen lime; Inggris saja; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar krem terang (perkiraan visual, mis. #F5F0E6); teks near-black (perkiraan visual,
mis. #1A1A18); teks sekunder abu gelap (perkiraan visual, mis. #55534E); aksen lime
(perkiraan visual, mis. #C6E86B) dipakai hemat hanya pada dua tombol yang teramati
("Play Video", "See the results") — penempatan persis aksen tidak tercatat.
Warna halaman datang dari fotografi case-study, bukan panel berwarna. Tidak ada
hex/nama font yang dipublikasikan di sumber mana pun.

## 4. TIPOGRAFI
Sans-serif di seluruh situs; TIDAK ADA nama font yang dipublikasikan — pakai tumpukan
sans sistem. Headline besar BOLD ("Creative that converts"); body regular; service tags
kecil di bawah tiap kartu. Tanpa serif, tanpa decorative display face.

## 5. LAYOUT UMUM
Single column terpusat, whitespace lega; hero hampir kosong; grid kartu case-study
image-led (gambar besar + nama + 2–3 tags, satu pola dipakai tujuh kali); band
statistik; blok CTA penutup; footer sederhana. Lebar container dan jumlah kolom grid
tidak tercatat (pendekatan: container 1200px, grid 2 kolom desktop).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (tanpa CTA) → Showreel ("Play Video"; posisi setelah hero adalah
pendekatan — lihat §12) → Featured case studies (7 kartu + "View all projects") →
Proof band ("99%") → Closing CTA → Footer (tanpa heading kolom).
Work: Header → H1 "Work" + intro → daftar case-study → Footer.
About: Header → H1 "About us" + intro → Footer (isi lanjut tidak tercatat).
Services: Header → daftar 7 layanan → Footer (H1/intro tidak tercatat).

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark teks "Type & Grid Digital" (bentuk logo/mark tidak tercatat — jangan tambah
mark camar). Tautan: Work, About, Services, Results, AI Strategy, Reach Out. TIDAK ADA
tombol CTA di header. Tanpa pencarian/keranjang/bahasa/toggle.

### Hero
H1: "Creative that converts". Subhead: "A digital creative and brand agency where
creative meets conversions." TIDAK ADA tombol di hero.

### Showreel
Panel video + tombol "Play Video". Video TIDAK TERPUTAR saat Fase 0 — tampilkan sebagai
panel penanda; tombol tidak memutar apa pun; jangan tambah URL video.

### Featured case studies
Heading: "Featured case studies". Tujuh kartu (nama + tags verbatim):
- "Verint" — Branding, Logo Design, UX Design
- "Clearco" — Brand Evolution, UX Design, UI Design
- "Lyric" — UI/UX Strategy, Web Design, Webflow Development
- "Dig Insights" — Creative Direction, Branding, Presentation Decks
- "Booksy" — Web Design, Webflow Development, UI/UX
- "Audible Gifting Quiz" — Web Development, 3D Motion, Creative
- "Lionsgate" — UI/UX Strategy, Design System, Web Design
Foto tiap kartu: stand-in gradien + nama proyek (gunakan mockup atau gambar generated sebagai pengganti foto
dideskripsikan di sumber). URL tiap kartu TIDAK tercatat — pakai "#" dengan komentar.
Tautan di bawah grid: "View all projects" → halaman Work.

### Proof band
Angka besar statis: "99%". Kalimat: "Quest Nutrition achieved a 99% increase in overall
conversions." TANPA baris konteks tambahan; TANPA animasi count-up.

### Closing CTA
Kalimat: "Plant your flag. Work with Type & Grid Digital for beautiful work that delivers
results." Satu tombol: "See the results" (tujuan tidak tercatat — href="#" dengan
komentar).

### Footer
Tanpa heading kolom. "Type & Grid Digital" + "Ugly birds, beautiful ideas" + sosial:
LinkedIn, X, Instagram, Dribbble (URL tidak tercatat — "#"). Tanpa baris copyright
(tidak tercatat).

### Work (/case-studies)
H1: "Work". Intro: "We don't just create campaigns, we create movement. Explore our
work and see how we've helped brands get seen, heard and remembered." Daftar: ketujuh
kartu di atas + empat case-study Fase 0 (nama diturunkan dari slug, DITANDAI sebagai
turunan slug, bukan teks terverifikasi): Birchwood, National Photographic, The AA,
Virgin Money (tags tidak tercatat).

### About (/about)
H1: "About us". Intro: "We're Type & Grid Digital — a digital creative and brand agency
turning brands into movements. We believe great creative shouldn't just look good, it
should work hard." Isi lanjut tidak tercatat (penanda).

### Services
Daftar (verbatim, urutan Fase 0): Branding & Creative, Creative Advertising,
AI Strategy & Marketing, Websites & Digital, Media Buying, Animation & Motion,
Social Media. H1/intro tidak tercatat (heading "Services" dari label nav + penanda).

### Results / AI Strategy / Reach Out / 4 halaman case-study (kerangka)
Hanya nama/URL yang terverifikasi. Bangun sebagai kerangka: header/nav + penanda
"[Content … not recorded…]" + footer. Jangan karang isinya.

## 8. KOMPONEN & INTERAKSI
- Kartu case-study: gambar + nama + tags; statis (tanpa hover lift/scale).
- Tautan "View all projects": satu-satunya navigasi sekunder di homepage.
- Band statistik: "99%" statis (bukan odometer/count-up).
- Tombol: "Play Video" (tidak memutar apa pun — video tidak terputar saat Fase 0),
  "See the results" (tujuan tidak tercatat — "#").
- Dropdown, filter/sort/pencarian, pagination, accordion, tab, carousel: tidak ada
  yang tercatat.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Reveal section saat scroll | scroll | Section ("Featured case studies", band "99%", "Services", footer) muncul saat masuk tampilan; tidak ada scroll-jacking atau parallax yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 2 | Header tidak pinned saat scroll | scroll | Nav (WORK / ABOUT / SERVICES / RESULTS / AI STRATEGY) tersembunyi saat scroll ke bawah; hanya pill "REACH OUT" yang tersisa | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 3 | Hero termuat tanpa preloader | load | Tidak ada teks/logo/counter preloader; hero awal putih kosong (satu gambar besar pending, 1804 × 361 px), setelah ~5 detik termuat: huruf raksasa "Creative" berisi kolase foto + disc/eyeball pink dengan tombol play hitam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 4 | Tidak ada gerakan kontinu | rest | Dua screenshot berjarak 5 detik setelah load identik; huruf kolase dan disc pink tidak bergerak; tidak ada marquee, counter, atau rotasi | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 5 | Navigasi "View all projects" ke /case-studies | klik | Halaman berpindah ke /case-studies ("Work — Our work seamlessly blends creativity with conversions…"); nav WORK di-highlight pill kuning | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 6 | Hover nav "WORK" | hover | Tidak ada perubahan terlihat di screenshot saat hover tautan nav "WORK" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 7 | Hover lift + scale gambar kartu case-study | hover | Klaim: kartu terangkat sedikit, gambar membesar halus, panah muncul — tidak terjadi saat hover kartu Verint (tidak ada perubahan terlihat) | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov 2026; klaim dari catatan Tole / generation prompt lama) |
| 8 | Count-up angka "99%" 0→99% | scroll | Klaim: angka menghitung naik dari 0 ke 99% saat masuk viewport — angka "99%" adalah teks statis, tidak ada animasi counting yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi (live 23 Nov 2026; klaim dari catatan Tole / generation prompt lama) |
| 9 | Fade-in headline hero saat load | load | Klaim: headline hero memudar masuk saat halaman dimuat — tidak ada fade yang tercatat saat observasi (hero awal putih kosong lalu termuat) | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari catatan Tole / generation prompt lama) |
| 10 | Video showreel terputar | klik | Tombol "Play Video" memutar showreel | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Play Video" dan amati apakah video terputar, isi dan durasinya (tidak diklik saat observasi 23 Nov 2026 — aturan tanpa audio; Fase 0: video tidak terputar) |
| 11 | Hover tautan nav selain WORK | hover | Perubahan visual saat hover ABOUT / SERVICES / RESULTS / AI STRATEGY / REACH OUT | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan nav dan amati perubahan visual |
| 12 | Alur REACH OUT / kontak | klik | Klik pill "REACH OUT" dan alur halaman/form kontak | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "REACH OUT" dan amati halaman/form kontak |
- State: empty/loading/error/hover sistematis TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav → halaman
terkait; "View all projects" → /case-studies; kartu case-study → halaman detail
(URL hanya terverifikasi untuk 4 slug Fase 0).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback dasar (grid menumpuk 1 kolom di bawah 720px) adalah asumsi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada tombol CTA di header; tidak ada
testimonial/quote di homepage; tidak ada strip logo klien; tidak ada form, kolom
pencarian, keranjang, checkout, pricing; tidak ada popup, modal, banner cookie,
newsletter; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada
mark camar sebagai pembatas section; tidak ada baris konteks di bawah "99%"; tidak
ada filter kategori pada grid; tidak ada animasi count-up/fade/hover-lift; tidak ada
halaman di balik login.

## 12. YANG BELUM PASTI
- KONFLIK NAV: Tole merekonstruksi nav (Work, Services, About, Contact + contact CTA)
  dari fetch tanpa nav; Fase 0 mengamati Work, About, Services, Results, AI Strategy,
  Reach Out. Build mengikuti Fase 0. URL Services/Results/AI Strategy/Reach Out tidak
  tercatat.
- KONFLIK SHOWREEL: daftar section Tole tidak memuat showreel; Fase 0 mengamatinya
  ("Play Video"). Build mengikuti Fase 0. Posisi relatif terhadap hero tidak
  terverifikasi (ditempatkan setelah hero sebagai pendekatan); isi/durasi/sumber video
  tidak terverifikasi (tidak terputar saat Fase 0).
- KONFLIK ARSITEKTUR: generation prompt Tole menyebut single-page; Fase 0 memastikan
  multi-page. Build multi-page.
- KONFLIK SET CASE-STUDY: 7 kartu Tole vs 4 URL Fase 0 (tidak ada yang cocok) — perlu
  cek ulang live. Nama tampilan keempat slug diturunkan dari slug, bukan teks terverifikasi.
- KONFLIK LAYANAN: Tole (via pencarian) menyebut "Strategy, Branding, Creative, plus
  AI strategy"; Fase 0 mencatat 7 layanan. Build mengikuti Fase 0.
- "Trusted by Audible, Redbull, & other enterprise scale organizations…" — deskripsi
  GALERI Lapa Ninja, bukan teks live homepage; tidak dibangun. "Based in Marquette,
  Michigan, USA" dan "Built on Next.js with Contentful CMS" — dari daftar publik, bukan
  teks live teramati; tidak dibangun.
- Semua hex: PERKIRAAN VISUAL; penempatan persis aksen lime tidak tercatat.
- Isi About selain H1 + intro; H1/intro Services, Results, AI Strategy, Reach Out;
  isi 4 halaman case-study; tujuan tombol "See the results"; URL sosial footer;
  title tag; perilaku header saat scroll; lebar container; kolom grid; radius;
  bayangan; garis pemisah — TIDAK tercatat.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in gradien,
  catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: elegant-seagulls/index.html (hero → showreel → featured 7 kartu →
  proof "99%" → closing CTA → footer).
- Halaman Work, About, Services: bangun penuh dari teks terekam (work.html, about.html,
  services.html); bagian yang tidak tercatat memakai penanda "[…not recorded…]".
- Halaman Results, AI Strategy, Reach Out, dan 4 halaman case-study: bangun sebagai
  kerangka dengan header/footer yang sama dan penanda — jangan dikarang isinya.
- Kartu featured: tautan "#" dengan komentar penjelas (URL tidak tercatat).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien + nama proyek, catat sebagai perbedaan
  di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-elegant-seagulls-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-elegant-seagulls-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-elegant-seagulls-final.md` — file ini.
4. Replika hasil build: `elegant-seagulls/index.html`, `elegant-seagulls/work.html`,
   `elegant-seagulls/about.html`, `elegant-seagulls/services.html`,
   `elegant-seagulls/results.html`, `elegant-seagulls/ai-strategy.html`,
   `elegant-seagulls/reach-out.html`, `elegant-seagulls/case-studies/birchwood.html`,
   `elegant-seagulls/case-studies/national-photographic.html`,
   `elegant-seagulls/case-studies/the-aa.html`,
   `elegant-seagulls/case-studies/virgin-money.html`.
