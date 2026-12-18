# SPESIFIKASI REPLIKA — Rivulet Ceramics Digital (rivuletceramicsdigital.example)
# URL: https://rivuletceramicsdigital.example
# JENIS SITUS: Portfolio / landing page (desainer web & brand — portfolio, multi-page)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — live site TIDAK TERVERIFIKASI (fetch kena
# rate-limit HTTP 429); Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini. Semua hex di bawah
# adalah PERKIRAAN VISUAL dari deskripsi warna, ditandai sebagai perkiraan. Tidak ada
# hex/nama font "third-party reported" yang dipakai — catatan Tole secara eksplisit
# menyatakan tidak ada hex/font yang dipublikasikan dan tidak memakai tebakan galeri.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/26-daniel-sun/prompt.md (catatan
# Fase 1 Tole, LIVE NOT VERIFIED) dan
# ~/workspace/replika-website-tole/lapa-fase-0-batch3-2026-11-22.md (Fase 0, live).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda soal hero dan arsitektur halaman.
# Spesifikasi dan build mengikuti FASE 0 (observasi browser live, paling baru).
# Perbedaan Tole-vs-Fase 0 dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Rivulet Ceramics Digital
- URL: https://rivuletceramicsdigital.example
- JENIS SITUS: Portfolio / landing page — desainer web & brand independen; brand dan
  product website untuk founders (fintech, dev tools, Web3); dipercaya founders
  Y-Combinator (klaim ini menurut catatan Tole dari gallery page; Fase 0 tidak
  mencatat kalimat trust-line itu di live site — lihat section 12).
- Judul halaman (title tag): homepage tidak tercatat. Halaman proyek Clerk:
  "Clerk - brand, web, and marketing design for a developer tools company".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live fetch gagal, HTTP 429);
  Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri Lapa Ninja,
  roundup Lapa Inspiration #11, dan deskripsi galeri pihak ketiga (Unmatched Style,
  Step1) — live site TIDAK pernah dimuat oleh Tole. Fase 0 membuka live site di
  browser dan mengamati homepage, Story (/about), dan halaman proyek Clerk.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman — menurut Fase 0 (live).
  Catatan Tole (format lama) merekomendasikan rebuild satu halaman; itu instruksi
  format audit lama, BUKAN situs asli, dan TIDAK diikuti.
- Nav atas (terverifikasi Fase 0): Works (home, https://rivuletceramicsdigital.example),
  Story (/about), dan CTA "Let's chat" (kontak; tujuan tautan tidak tercatat — lihat
  section 12). Nav berbentuk pill (sticky, floating, latar blur translucent — dilaporkan
  galeri pihak ketiga dalam catatan Tole; tidak diverifikasi live).
- Halaman proyek berupa slug dari root: /clerk, plus Stimulate, Artem Astakhov,
  Reward Point, Dibsy, Caldera, Ruby (nama-nama ini dari Fase 0; URL slug persis
  tiap proyek kecuali /clerk tidak tercatat — lihat section 12).
- Urutan replikasi (per Fase 0): Home, Story (/about), halaman proyek Clerk dulu.
  Pada pass ini yang dibangun: index.html (Home), about.html (Story), clerk.html (Clerk).
  Halaman proyek lain (Stimulate, Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby)
  tidak dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Halaman login/paywall: tidak ada. Tanpa login/paywall.
- Sifat konten: STATIS, dipimpin gambar. Hero punya efek light-beam/gradien kuning dan
  latar grid halus. Tidak ada video, audio, peta, atau 3D yang teramati. Tidak ada
  elemen live-data (harga, stok, feed) yang teramati. Bahasa: Inggris saja — tidak
  ditemukan pemilih bahasa. Tema: TERANG (putih/off-white, tipe hitam). Pill nav
  membawa ikon matahari/bulan, tapi TIDAK ADA theme toggle yang terkonfirmasi —
  jangan dibangun sebagai toggle (lihat section 8 dan 12).
- Catatan render (Fase 0): halaman ter-render putih kosong secara visual saat pertama
  load di browser ini; konten baru muncul di DOM/screenshot setelah sesaat. Ini
  dicatat sebagai penanda perilaku load, bukan sebagai loader yang didesain
  (lihat section 8 dan 12).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai dari stylesheet)
- Latar utama: putih / off-white hangat pucat — perkiraan visual #FBF9F3.
- Latar hero: gradien kuning hangat vivid yang memudar ke putih (light-beam/gradien
  kuning) — kuning merek perkiraan visual #FFD400; ujung gradien memudar ke putih
  #FFFFFF. Kuning dipakai sebagai aksen merek dan di hero; bukan warna latar
  seluruh halaman.
- Tipe utama: near-black — perkiraan visual #111111.
- Tipe sekunder / detail: mid-grey — perkiraan visual #6B6B6B.
- Garis/grid halus di latar hero: abu sangat muda — perkiraan visual #EDEAE2.
- Tidak ada warna lain yang tercatat. Semua hex di atas adalah PERKIRAAN VISUAL,
  bukan nilai dari stylesheet situs dan bukan nilai yang dipublikasikan situs.

## 4. TIPOGRAFI
- Display headline: sans-serif condensed, besar, berat (heavy/bold) — "huge, heavy,
  condensed sans-serif display headlines" (deskripsi dari catatan Tole; nama font
  TIDAK dipublikasikan situs, jadi tidak ada nama font yang diklaim).
- Body copy, navigasi, caption: sans-serif netral yang bersih.
- Kontras ukuran adalah gerakan tipografi inti: display sangat besar vs body kecil
  yang jelas.
- Berat font: display heavy/bold (teramati sebagai "bold, high-impact"); jangan
  dibuat extra-bold di luar itu.
- Radius sudut: pill nav membulat penuh; kartu/area gambar membulat (tidak tercatat
  rinci — lihat section 12). Bayangan: tidak tercatat. Divider: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Centred single column dengan container; hero full-width dengan gradien kuning
  dan latar grid halus.
- Nav pill sticky/floating di atas, melayang di atas hero kuning.
- Section berurutan vertikal dengan jarak lega; daftar work berupa kartu/area
  gambar besar; services berupa daftar/baris layanan.
- Detail lebar maksimum container, padding sisi, dan jarak antar-section TIDAK
  tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
### Homepage (atas ke bawah) — urutan mengikuti Fase 0; urutan relatif Work vs Services
### TIDAK terverifikasi (lihat section 12):
1. Header / pill nav (Works, Story, "Let's chat"; ikon matahari/bulan)
2. Hero — headline + tombol "Start a project with me" + subhead
3. Selected Work — daftar proyek (Clerk, Stimulate, Artem Astakhov, Reward Point,
   Dibsy, Caldera, Ruby)
4. Services — heading "Everything your product needs to be taken seriously"
5. Strip klien — "Companies I helped:" (Clerk, Moss, Caldera, Dibsy)
6. Footer — "Currently open to collaborations", email, "Connect on socials"

### Story /about (atas ke bawah):
1. Header / pill nav (sama)
2. Heading Story + paragraf pembuka
3. "My approach"
4. "What you get working with me"
5. "What I believe"
6. "Life beyond design" (Gaming, Movies, Cooking, Plants, Music)
7. Footer (sama)

### Clerk /clerk (atas ke bawah):
1. Header / pill nav (sama)
2. Heading "Clerk" + subhead
3. "The problem"
4. "The approach"
5. "The result" ("3.5k → 42k unique visitors a month")
6. "The work" (Brand & visual identity, Website, Marketing design)
7. "A website that had to sell trust"
8. "Design system"
9. "Pricing"
10. "Customers"
11. Footer (sama)

## 7. PER SECTION
### 7.1 Header / pill nav (semua halaman)
- Kiri: wordmark "Rivulet Ceramics Digital" (menurut deskripsi galeri pihak ketiga dalam catatan
  Tole; tidak diverifikasi live — lihat section 12).
- Tengah/kanan: tautan "Works" (home), "Story" (/about), dan CTA "Let's chat".
- Pill nav membawa ikon matahari/bulan — fungsi ikon TIDAK terkonfirmasi; BUKAN
  theme toggle yang terverifikasi. Jangan dibangun sebagai toggle.
- Perilaku header saat scroll (fixed? menyusut? hilang?) — pill nav dilaporkan
  sticky/floating oleh galeri pihak ketiga; tidak diverifikasi live.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa.

### 7.2 Hero (homepage)
- Latar: gradien kuning vivid memudar ke putih (light-beam) + latar grid halus.
- Headline (verbatim, mengikuti Fase 0 — observasi live): "Hey! I'm Rivulet Ceramics Digital, a
  designer who brings trusted clarity into your web and brand experiences"
- Tombol (verbatim): "Start a project with me"
- Subhead (verbatim): "6+ years designing for tech founders. Seed to Series C,
  across fintech, dev tools, and Web3."
- Gambar portrait/karakter desainer di hero: dilaporkan galeri pihak ketiga dalam
  catatan Tole ("designer's portrait/character imagery"); TIDAK disebutkan di
  Fase 0 — lihat section 12. Di replika dipakai stand-in dan dicatat sebagai
  perbedaan di laporan verifikasi.
- KONFLIK HERO (lihat section 12): catatan Tole (dari gallery page Lapa) mengutip
  hero yang BERBEDA: headline "Create a brand or product website you'll be
  finally proud of." + trust line "Trusted by Y-Combinator founders in fintech,
  e-commerce, and Web3." Build mengikuti Fase 0 (live, paling baru). Trust line
  Y-Combinator TIDAK dibangun di hero replika.

### 7.3 Selected Work (homepage)
- Daftar proyek (urutan seperti tercantum di Fase 0): Clerk, Stimulate,
  Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby.
- Tiap proyek: area gambar besar + nama proyek. Deskripsi satu baris, tag, dan
  tahun tiap proyek TIDAK tercatat — lihat section 12.
- Gambar proyek berhak cipta: tidak disalin mentah — replika memakai stand-in
  gradien dan dicatat sebagai perbedaan di laporan verifikasi.
- Hanya Clerk yang punya halaman proyek yang dibangun pada pass ini
  (clerk.html); tautan proyek lain memakai href "#" dengan komentar penjelas.

### 7.4 Services (homepage)
- Heading (verbatim): "Everything your product needs to be taken seriously"
- Empat layanan:
  - "Web design" — "I start from scratch, define goals the site actually has to
    achieve, then comes shape structure, nav…" (TERPOTONG di ekstraksi Fase 0
    seperti tercatat — jangan dilengkapi).
  - "Development" — "I build what I design in Framer or Webflow, down to the
    smallest interactions that make a site feel…" (TERPOTONG di ekstraksi Fase 0
    seperti tercatat — jangan dilengkapi).
  - "Brand identity" — deskripsi TIDAK tercatat.
  - "Illustration" — deskripsi TIDAK tercatat.
- Urutan layanan seperti di atas (Web design, Development, Brand identity,
  Illustration).

### 7.5 Strip klien (homepage)
- Label (verbatim): "Companies I helped:"
- Daftar (urutan tercantum Fase 0): Clerk, Moss, Caldera, Dibsy.
- Bentuk tampilan strip (logo vs teks) TIDAK tercatat — lihat section 12.

### 7.6 Footer (semua halaman)
- Tanpa heading kolom.
- Teks (verbatim): "Currently open to collaborations"
- Email (verbatim): "hello@rivuletceramicsdigital.example"
- Label sosial (verbatim): "Connect on socials" — X, Instagram, LinkedIn,
  Threads, Pinterest, Dribbble.
- Baris copyright / tahun / kredit: TIDAK tercatat — jangan dibuat.
- URL tiap tautan sosial TIDAK tercatat — lihat section 12.

### 7.7 Story /about
- Heading (verbatim): "I create identities and websites giving your product its
  own voice, the one your audience remembers"
- Paragraf pertama (verbatim, mengikuti Fase 0; TERPOTONG seperti tercatat):
  "Growing up in Ukraine, my design journey started with drawing =) As a teen,
  art and graffiti sparked…" — jangan dilengkapi.
- KONFLIK PARAGRAF (lihat section 12): catatan Tole mengutip versi lebih panjang
  dari galeri pihak ketiga (Unmatched Style): "Growing up in Ukraine, my journey
  into design started… on the streets =) As a teen, art and graffiti sparked my
  visual storytelling passion, architecture degree gave me foundation, and digital
  design showed new creative depths." Versi itu TIDAK terverifikasi live; build
  mengikuti Fase 0.
- Section (hanya nama yang tercatat; isi TIDAK tercatat):
  - "My approach"
  - "What you get working with me"
  - "What I believe"
  - "Life beyond design" — item: Gaming, Movies, Cooking, Plants, Music.

### 7.8 Clerk /clerk
- Judul halaman (verbatim): "Clerk - brand, web, and marketing design for a
  developer tools company"
- Heading (verbatim): "Clerk"
- Subhead (verbatim): "Helping developers turn everyday auth into a product that
  earns enterprise trust"
- Section (hanya nama yang tercatat; isi TIDAK tercatat kecuali yang disebut):
  - "The problem"
  - "The approach"
  - "The result" — angka (verbatim): "3.5k → 42k unique visitors a month"
  - "The work" — item: Brand & visual identity, Website, Marketing design
  - "A website that had to sell trust"
  - "Design system"
  - "Pricing"
  - "Customers"
- Gambar studi kasus berhak cipta: tidak disalin mentah — replika memakai
  stand-in dan dicatat sebagai perbedaan di laporan verifikasi.

## 8. KOMPONEN & INTERAKSI
- Pill nav: floating, rounded penuh, latar blur translucent (dilaporkan galeri
  pihak ketiga; tidak diverifikasi live). Ikon matahari/bulan di dalam pill —
  fungsi TIDAK terkonfirmasi; di replika ditampilkan sebagai ikon statis tanpa
  perilaku klik, BUKAN toggle tema.
- Tombol hero "Start a project with me": tombol CTA; tujuan tautan TIDAK
  tercatat — lihat section 12.
- Hero light-beam/gradien kuning + latar grid halus: efek visual statis di replika;
  animasi gerak beam TIDAK terverifikasi — observasi live 23 Nov 2026 (batch 35)
  mengonfirmasi hero statis dalam dua screenshot 5 detik; jangan dibuat animasi
  yang tidak teramati.
- Kartu/area gambar proyek: gambar besar + nama proyek; perilaku hover TIDAK
  tercatat.
- Perilaku load: halaman ter-render putih kosong saat pertama load, konten muncul
  setelah sesaat (Fase 0). Ini kemungkinan artefak hydrasi/loading framework,
  BUKAN loader yang didesain — replika TIDAK membangun layar loader; perbedaan
  dicatat di laporan verifikasi.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Render awal putih kosong, lalu hero fade-in | load | Halaman putih kosong sepenuhnya di first paint; setelah tunggu 5 detik hero sudah fade-in (gradien kuning di atas, heading, tombol "Works" / "Story", "Rivulet Ceramics Digital", "Let's chat", "Available for work" / "Updated Nov 2025" / "Based in Valencia, ES"); bukan loader yang didesain, kemungkinan artefak hydrasi/loading framework | tidak tercatat | Terverifikasi (sumber: Fase 0 + observasi live 23 Nov 2026, batch 35) |
| 2 | Hero statis saat rest | auto | Gradien kuning, heading dan tombol statis dalam dua screenshot 5 detik; tidak ada gerakan kontinu, video, counter, atau rotasi yang terlihat di hero | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 3 | Nav atas tetap pinned saat scroll | scroll | Nav atas (pill Works / Story, "Rivulet Ceramics Digital", "Let's chat") tetap pinned saat scroll; scroll normal, tanpa parallax atau scroll-jacking | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 4 | Grid works masonry tampil saat scroll | scroll | Satu langkah scroll menampilkan grid works masonry (Clerk — Branding / Web Design, Miden — Branding / Web Design, Uniblox — Branding / Web Design, Alhena AI, L3mbda, Drip, Moss, Caldera, Dibsy); tanpa parallax atau scroll-jacking | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 5 | Klik "Story" navigasi ke /about | klik | Klik "Story" menavigasi ke https://rivuletceramicsdigital.example (halaman hitam, heading "I create identities and websites giving your product its own voice, the one your audience remembers", "Start a project with me", "How I got here", "Growing up in Ukraine, my design journey started with drawing =)") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 6 | Pill "Story" state aktif putih setelah navigasi | klik | Setelah navigasi ke /about, pill "Story" menunjukkan state aktif putih | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 7 | Gradien/light-beam hero bergerak | auto | Efek light-beam/gradien kuning di hero bergerak | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026, batch 35 — hero statis dalam dua screenshot 5 detik) |
| 8 | Gradien hero bergeser halus | auto | Gradien kuning hero bergeser lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; dibantah observasi live 23 Nov 2026, batch 35 — hero statis) |
| 9 | Fade/slide-in saat scroll | scroll | Konten memudar/masuk halus saat scroll (dilaporkan ulasan Lapa: "Subtle animations and smooth transitions") | tidak tercatat | TIDAK terverifikasi di observasi (sumber: ulasan Lapa via catatan Tole — klaim, bukan fakta; scroll live 23 Nov 2026, batch 35 normal tanpa fade/slide yang teramati) |
| 10 | Pill nav mendapat blur saat scroll | scroll | Pill nav yang melayang mendapat latar blur saat pengguna scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover kartu proyek ("Clerk") | hover | Kartu proyek berubah/terangkat saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover dicoba saat kartu off-screen, jadi hasil tidak meyakinkan; efek hover kartu belum terekam |
| 12 | Marquee strip logo bergerak | auto | Strip logo ("Clerk, Moss, Caldera, Dibsy, Openfort, Alhena AI, Drip, L3mbda", masing-masing diduplikasi) bergerak sebagai marquee | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: strip ada di DOM di bawah fold, gerakannya tidak terverifikasi screenshot |
| 13 | Video / counter / carousel / accordion / modal | — | Video, counter, carousel, accordion, atau modal | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada yang dites di observasi 23 Nov 2026, batch 35 |
- Tidak ada: accordion, carousel, tab, filter/sort, pagination, "load more",
  form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie,
  newsletter.
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi —
  klik tautan nav → halaman terkait; klik proyek di daftar Work → halaman proyek;
  klik "Let's chat" / email → kontak (tujuan persis tidak tercatat — lihat
  section 12).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat
  observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0). Layout tablet dan mobile BELUM
  TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole: situs dilaporkan dibangun dengan Framer (galeri pihak ketiga),
  yang biasanya responsif — itu BUKAN verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA theme toggle yang terkonfirmasi — pill nav membawa ikon matahari/bulan
  tapi fungsinya tidak terkonfirmasi; replika TIDAK membangun toggle.
- TIDAK ADA trust line "Trusted by Y-Combinator founders…" di hero live
  (menurut Fase 0) — replika TIDAK menambahkannya di hero, meskipun catatan
  Tole mengutipnya dari gallery page. Penyimpangan sadar dari generation prompt
  Tole ini dicatat di laporan verifikasi.
- TIDAK ADA form, kolom pencarian, keranjang, checkout, popup, modal, banner
  cookie, newsletter, atau pemutar video/audio yang teramati.
- TIDAK ADA pengalih bahasa; TIDAK ADA halaman login/paywall.
- TIDAK ADA testimonial/quote yang terlihat (Fase 0).
- TIDAK ADA tombol CTA tambahan di luar "Start a project with me" (hero) dan
  "Let's chat" (nav).
- Generation prompt format lama Tole merekomendasikan: rebuild SATU halaman,
  tambah CTA "Start a project", pakai judul proyek placeholder yang dikarang,
  dan "memperbaiki" risiko kontras kuning — itu instruksi format audit lama,
  BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK
  mengikuti rekomendasi itu. Penyimpangan dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO (Tole vs Fase 0): Tole (gallery page Lapa, dibaca 22 Nov 2026)
  mengutip hero "Create a brand or product website you'll be finally proud of."
  + "Trusted by Y-Combinator founders in fintech, e-commerce, and Web3."
  Fase 0 (browser live, 22 Nov 2026, 21:20–21:34 WIB) mengamati hero "Hey! I'm
  Rivulet Ceramics Digital, a designer who brings trusted clarity into your web and brand
  experiences" + tombol "Start a project with me" + subhead "6+ years designing
  for tech founders. Seed to Series C, across fintech, dev tools, and Web3."
  Build mengikuti Fase 0. Kemungkinan gallery page mengutip versi lama situs,
  atau hero berubah; perlu cek ulang live.
- KONFLIK HERO BARU (observasi live 23 Nov 2026, batch 35): hero yang teramati
  berbunyi "Web & brand designer for SaaS and Web3 founders" dengan tombol
  "Works" / "Story" dan "Available for work" / "Updated Nov 2025" / "Based in
  Valencia, ES" — BERBEDA dari hero Fase 0 ("Hey! I'm Rivulet Ceramics Digital…" +
  "Start a project with me"). Hero kemungkinan berubah sejak Fase 0; build
  (mengikuti Fase 0) belum diperbarui — perlu observasi ulang dan keputusan
  build. Di halaman About observasi 23 Nov, beberapa gambar "Card image" masih
  pending/kosong saat capture.
- KONFLIK ARSITEKTUR: Tole merekomendasikan satu halaman; Fase 0 mengamati
  multi-page (Works, Story /about, slug proyek). Build mengikuti Fase 0.
- KONFLIK PARAGRAF STORY: versi panjang Tole (dari Unmatched Style, galeri
  pihak ketiga, tidak terverifikasi live) vs awal paragraf Fase 0 yang terpotong
  di ekstraksi. Build mengikuti Fase 0 (apa adanya + penanda terpotong).
- Deskripsi layanan Web design dan Development TERPOTONG di ekstraksi Fase 0
  ("…then comes shape structure, nav…" dan "…that make a site feel…") — jangan
  dilengkapi; perlu observasi ulang.
- Deskripsi Brand identity dan Illustration TIDAK tercatat.
- Isi section Story ("My approach", "What you get working with me",
  "What I believe", "Life beyond design") TIDAK tercatat — hanya nama section
  dan 5 item "Life beyond design" (Gaming, Movies, Cooking, Plants, Music).
- Isi section Clerk ("The problem", "The approach", "The result" kecuali angka
  3.5k → 42k, "The work" kecuali 3 item, "A website that had to sell trust",
  "Design system", "Pricing", "Customers") TIDAK tercatat.
- Deskripsi satu baris / tag / tahun tiap proyek di daftar Work TIDAK tercatat.
- URL slug persis proyek selain /clerk (Stimulate, Artem Astakhov, Reward Point,
  Dibsy, Caldera, Ruby) TIDAK tercatat; halaman proyek itu tidak dibangun.
- Urutan relatif section Work vs Services di homepage TIDAK terverifikasi
  (penempatan di spesifikasi ini mengikuti urutan tercantum gabungan kedua sumber).
- Bentuk strip klien ("Companies I helped:") — logo vs teks — TIDAK tercatat.
- Tujuan tautan "Let's chat" (nav) dan tombol "Start a project with me" (hero)
  TIDAK tercatat. Di replika keduanya memakai mailto:hello@rivuletceramicsdigital.example
  (email yang terverifikasi di footer) sebagai pendekatan — BUKAN hasil observasi.
- URL tiap tautan sosial footer (X, Instagram, LinkedIn, Threads, Pinterest,
  Dribbble) TIDAK tercatat; di replika memakai href "#" dengan komentar penjelas.
- Wordmark "Rivulet Ceramics Digital" di nav kiri — menurut deskripsi galeri pihak ketiga
  dalam catatan Tole; tidak diverifikasi live.
- Gambar portrait/karakter desainer di hero — dilaporkan galeri pihak ketiga;
  TIDAK disebutkan di Fase 0. Di replika dipakai stand-in.
- Perilaku load putih-kosong-sesaat: kemungkinan artefak framework; bukan loader
  yang didesain — replika tidak membangun loader.
- Ikon matahari/bulan di pill nav: ada (Fase 0) tapi fungsi tidak terkonfirmasi;
  BUKAN toggle yang terverifikasi — replika menampilkannya statis.
- Lebar maksimum container, padding sisi, jarak antar-section, radius kartu,
  bayangan, perilaku header saat scroll, perilaku hover kartu proyek — TIDAK
  tercatat.
- Semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada nama
  font yang dipublikasikan situs.
- Layout tablet/mobile: belum terverifikasi.
- Judul halaman (title tag) homepage: tidak tercatat.
- Foto/gambar berhak cipta (portrait desainer, gambar proyek, gambar studi
  kasus Clerk): tidak bisa disalin mentah — replika memakai stand-in gradien
  dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan
  adalah snapshot observasi 22 Nov 2026.
