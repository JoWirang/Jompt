# PROMPT FINAL — REPLIKA 1:1 Rivulet Ceramics Digital (rivuletceramicsdigital.example)
# URL: https://rivuletceramicsdigital.example
# JENIS SITUS: Portfolio / landing page (desainer web & brand), multi-page
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — live site TIDAK TERVERIFIKASI (fetch
# kena rate-limit HTTP 429) | Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini. Semua hex di
# bawah adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# Spesifikasi lengkap: replika-daniel-sun-spesifikasi.md. Laporan perbedaan:
# replika-daniel-sun-laporan-beda.md. Replika hasil build:
# daniel-sun/index.html (+ about.html, clerk.html).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda soal hero dan arsitektur. Prompt ini
# mengikuti FASE 0 (observasi browser live, paling baru).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Rivulet Ceramics Digital (https://rivuletceramicsdigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Hey! I'm Rivulet Ceramics Digital, a designer who brings trusted clarity
  into your web and brand experiences" tetap begitu. "3.5k → 42k unique visitors a
  month" tetap begitu. Deskripsi layanan yang terpotong ("…then comes shape structure,
  nav…" dan "…that make a site feel…") tetap terpotong — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "drawing =)" tetap "drawing =)". "3.5k → 42k"
  tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "6+ years" jangan jadi "6 years". "Seed to
  Series C" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah trust line
  "Trusted by Y-Combinator founders…" di hero — hero live (Fase 0) TIDAK punya trust
  line itu, meskipun gallery page Lapa mengutipnya dan generation prompt format lama
  Tole menyuruh menampilkannya. JANGAN tambah theme toggle — pill nav membawa ikon
  matahari/bulan tapi TIDAK ADA theme toggle yang terkonfirmasi. JANGAN tambah
  judul/deskripsi proyek yang dikarang — hanya tujuh nama proyek yang tercatat.
  JANGAN tambah CTA "Start a project" di luar tombol hero "Start a project with me"
  yang memang ada.
- JANGAN UBAH MODEL INTERAKSI. Ikon matahari/bulan di pill nav fungsinya tidak
  terkonfirmasi — tampilkan statis, jangan dibuat toggle yang berfungsi. Jangan
  buat accordion/tab/carousel dari section yang aslinya tampil sekaligus.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home + Story (/about)
  + halaman proyek Clerk. JANGAN jadikan satu halaman panjang (seperti yang
  direkomendasikan generation prompt format lama Tole), dan jangan tambah halaman
  proyek Stimulate / Artem Astakhov / Reward Point / Dibsy / Caldera / Ruby yang
  isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Strip "Companies I helped:" tetap di homepage, bukan di
  footer. "Currently open to collaborations" tetap di footer.
- JANGAN UBAH BERAT FONT. Display headline aslinya heavy/bold (teramati) — jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Konten yang muncul setelah sesaat saat load
  adalah perilaku load, bukan teks animasi — tampilkan teks akhir yang bisa dibaca.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar portrait desainer, gambar proyek,
  dan gambar studi kasus Clerk berhak cipta — pakai stand-in gradien yang paling
  mirip, catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Rivulet Ceramics Digital — https://rivuletceramicsdigital.example — Portfolio / landing page (desainer web &
brand independen; brand dan product website untuk founders: fintech, dev tools,
Web3). Observasi: Fase 1 (Tole) 22 Nov 2026 (live fetch gagal, HTTP 429 — LIVE NOT
VERIFIED) + Fase 0 22 Nov 2026, 21:20–21:34 WIB (browser live).

## 2. PETA SITUS
Multi-page. Homepage https://rivuletceramicsdigital.example Nav: Works (home), Story /about,
"Let's chat" (kontak). Halaman proyek berupa slug dari root: /clerk, plus Stimulate,
Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby (slug persis selain /clerk tidak
tercatat). Tanpa login/paywall. Konten STATIS, dipimpin gambar; hero punya efek
light-beam/gradien kuning dan latar grid halus. Tidak ada video/audio/peta/3D.
Bahasa Inggris saja. Tema TERANG (putih/off-white, tipe hitam). Pill nav membawa
ikon matahari/bulan tapi TIDAK ADA theme toggle yang terkonfirmasi.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar utama putih/off-white hangat pucat #FBF9F3; gradien hero kuning vivid
#FFD400 memudar ke putih #FFFFFF; tipe utama near-black #111111; tipe sekunder
mid-grey #6B6B6B; grid halus #EDEAE2. Semua hex adalah PERKIRAAN VISUAL.

## 4. TIPOGRAFI
Display headline: sans-serif condensed, besar, heavy/bold. Body/navigasi/caption:
sans-serif netral yang bersih. Nama font TIDAK dipublikasikan situs — jangan klaim
nama font. Kontras ukuran adalah gerakan tipografi inti: display sangat besar vs
body kecil yang jelas.

## 5. LAYOUT UMUM
Centred single column dengan container; hero full-width dengan gradien kuning dan
latar grid halus; nav pill sticky/floating di atas; daftar work berupa kartu/area
gambar besar; services berupa daftar/baris layanan.

## 6. URUTAN SECTION
Homepage: Header/pill nav → Hero → Selected Work → Services → Strip klien →
Footer. (Urutan relatif Work vs Services TIDAK terverifikasi.)
Story /about: Header → Heading + paragraf pembuka → "My approach" → "What you get
working with me" → "What I believe" → "Life beyond design" → Footer.
Clerk /clerk: Header → Heading "Clerk" + subhead → "The problem" → "The approach"
→ "The result" → "The work" → "A website that had to sell trust" → "Design system"
→ "Pricing" → "Customers" → Footer.

## 7. PER SECTION (teks verbatim)
### Header / pill nav (semua halaman)
Kiri: wordmark "Rivulet Ceramics Digital" (dilaporkan galeri pihak ketiga; tidak diverifikasi
live). Tautan: "Works" (home), "Story" (/about), CTA "Let's chat". Ikon
matahari/bulan di dalam pill — fungsi TIDAK terkonfirmasi; tampilkan statis,
BUKAN toggle tema.

### Hero (homepage)
Latar: gradien kuning vivid memudar ke putih + latar grid halus.
Headline: "Hey! I'm Rivulet Ceramics Digital, a designer who brings trusted clarity into your web and brand experiences"
Tombol: "Start a project with me"
Subhead: "6+ years designing for tech founders. Seed to Series C, across fintech, dev tools, and Web3."
Gambar portrait/karakter desainer: dilaporkan galeri pihak ketiga; tidak disebutkan
di Fase 0 — stand-in di replika.
KONFLIK: catatan Tole mengutip hero BERBEDA dari gallery page ("Create a brand or
product website you'll be finally proud of." + "Trusted by Y-Combinator founders in
fintech, e-commerce, and Web3."). Build mengikuti Fase 0 (live).

### Selected Work (homepage)
Daftar proyek (urutan tercantum Fase 0): Clerk, Stimulate, Artem Astakhov,
Reward Point, Dibsy, Caldera, Ruby. Tiap proyek: area gambar besar + nama proyek.
Deskripsi/tag/tahun TIDAK tercatat (penanda). Hanya Clerk yang punya halaman yang
dibangun (clerk.html); tautan proyek lain memakai href "#" dengan komentar penjelas.

### Services (homepage)
Heading: "Everything your product needs to be taken seriously"
- "Web design" — "I start from scratch, define goals the site actually has to
  achieve, then comes shape structure, nav…" (TERPOTONG seperti tercatat — jangan
  dilengkapi).
- "Development" — "I build what I design in Framer or Webflow, down to the smallest
  interactions that make a site feel…" (TERPOTONG seperti tercatat — jangan dilengkapi).
- "Brand identity" — deskripsi TIDAK tercatat (penanda).
- "Illustration" — deskripsi TIDAK tercatat (penanda).

### Strip klien (homepage)
Label: "Companies I helped:" — Clerk, Moss, Caldera, Dibsy. Bentuk strip (logo vs
teks) TIDAK tercatat.

### Footer (semua halaman)
Tanpa heading kolom. "Currently open to collaborations" + "hello@rivuletceramicsdigital.example" +
"Connect on socials" — X, Instagram, LinkedIn, Threads, Pinterest, Dribbble.
Baris copyright TIDAK tercatat (jangan dibuat). URL tiap tautan sosial TIDAK
tercatat (href "#" dengan komentar penjelas).

### Story /about
Heading: "I create identities and websites giving your product its own voice, the one your audience remembers"
Paragraf pertama (TERPOTONG seperti tercatat — jangan dilengkapi): "Growing up in
Ukraine, my design journey started with drawing =) As a teen, art and graffiti
sparked…"
Section (hanya nama yang tercatat; isi TIDAK tercatat): "My approach", "What you
get working with me", "What I believe", "Life beyond design" — item: Gaming,
Movies, Cooking, Plants, Music.
KONFLIK: catatan Tole mengutip versi paragraf lebih panjang dari galeri pihak
ketiga (Unmatched Style), tidak terverifikasi live — build mengikuti Fase 0.

### Clerk /clerk
Judul halaman: "Clerk - brand, web, and marketing design for a developer tools company"
Heading: "Clerk"
Subhead: "Helping developers turn everyday auth into a product that earns enterprise trust"
Section (hanya nama yang tercatat; isi TIDAK tercatat kecuali yang disebut):
"The problem", "The approach", "The result" ("3.5k → 42k unique visitors a
month"), "The work" (Brand & visual identity, Website, Marketing design),
"A website that had to sell trust", "Design system", "Pricing", "Customers".
Gambar studi kasus: stand-in (berhak cipta).

## 8. KOMPONEN & INTERAKSI
- Pill nav: floating, rounded penuh, latar blur translucent (dilaporkan galeri pihak
  ketiga). Ikon matahari/bulan statis — BUKAN toggle tema.
- Tombol hero "Start a project with me" dan CTA nav "Let's chat": tujuan tautan
  TIDAK tercatat — di replika memakai mailto:hello@rivuletceramicsdigital.example sebagai pendekatan.
- Hero light-beam/gradien kuning + grid halus: efek visual statis; animasi gerak
  beam TIDAK terverifikasi — observasi live 23 Nov 2026 (batch 35) mengonfirmasi
  hero statis dalam dua screenshot 5 detik.
- Perilaku load: halaman ter-render putih kosong saat pertama load, konten muncul
  setelah sesaat (Fase 0) — kemungkinan artefak framework, BUKAN loader yang
  didesain; replika TIDAK membangun layar loader.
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
- Tidak ada: accordion, carousel, tab, filter/sort, pagination, "load more", form,
  kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter.
- State: empty/loading/error/hover sistematis TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu →
halaman terkait; klik proyek di daftar Work → halaman proyek; klik "Let's chat" /
email → kontak (tujuan persis tidak tercatat).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Situs dilaporkan dibangun dengan Framer (galeri pihak ketiga) — itu
BUKAN verifikasi.

## 11. YANG TIDAK ADA
Tidak ada theme toggle yang terkonfirmasi; tidak ada trust line Y-Combinator di hero
live; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner
cookie, newsletter, atau pemutar video/audio; tidak ada pengalih bahasa; tidak ada
halaman login/paywall; tidak ada testimonial/quote yang terlihat; tidak ada tombol
CTA tambahan di luar "Start a project with me" (hero) dan "Let's chat" (nav).
Rekomendasi generation prompt format lama Tole (rebuild satu halaman, tambah CTA,
judul proyek placeholder yang dikarang, "perbaiki" kontras kuning) SENGAJA tidak
diikuti — aturan Moy melarang menambah/mengubah.

## 12. YANG BELUM PASTI
- KONFLIK HERO (Tole vs Fase 0): gallery page vs browser live — build mengikuti
  Fase 0; perlu cek ulang live.
- KONFLIK HERO BARU (observasi live 23 Nov 2026, batch 35): hero yang teramati
  berbunyi "Web & brand designer for SaaS and Web3 founders" dengan tombol
  "Works" / "Story" dan "Available for work" / "Updated Nov 2025" / "Based in
  Valencia, ES" — BERBEDA dari hero Fase 0 ("Hey! I'm Rivulet Ceramics Digital…" +
  "Start a project with me"). Hero kemungkinan berubah sejak Fase 0; build
  (mengikuti Fase 0) belum diperbarui — perlu observasi ulang dan keputusan
  build. Di halaman About observasi 23 Nov, beberapa gambar "Card image" masih
  pending/kosong saat capture.
- KONFLIK ARSITEKTUR: Tole satu halaman vs Fase 0 multi-page — build mengikuti Fase 0.
- KONFLIK PARAGRAF STORY: versi panjang Tole (Unmatched Style, tidak terverifikasi
  live) vs awal paragraf Fase 0 yang terpotong — build mengikuti Fase 0.
- Deskripsi layanan Web design dan Development TERPOTONG di ekstraksi Fase 0;
  deskripsi Brand identity dan Illustration TIDAK tercatat.
- Isi section Story dan isi section Clerk TIDAK tercatat (kecuali angka 3.5k → 42k
  dan 3 item "The work").
- Deskripsi/tag/tahun tiap proyek di daftar Work TIDAK tercatat.
- URL slug persis proyek selain /clerk TIDAK tercatat; halaman proyek itu tidak dibangun.
- Urutan relatif Work vs Services di homepage TIDAK terverifikasi.
- Bentuk strip klien (logo vs teks) TIDAK tercatat.
- Tujuan tautan "Let's chat" dan "Start a project with me" TIDAK tercatat
  (replika memakai mailto:hello@rivuletceramicsdigital.example sebagai pendekatan).
- URL tiap tautan sosial footer TIDAK tercatat (href "#" dengan komentar penjelas).
- Wordmark "Rivulet Ceramics Digital" dan gambar portrait/karakter di hero — dilaporkan galeri
  pihak ketiga; tidak diverifikasi live.
- Perilaku load putih-kosong-sesaat: kemungkinan artefak framework; bukan loader
  yang didesain.
- Ikon matahari/bulan: ada tapi fungsi tidak terkonfirmasi; BUKAN toggle yang
  terverifikasi.
- Lebar maksimum container, padding sisi, jarak antar-section, radius kartu,
  bayangan, perilaku header saat scroll, perilaku hover kartu proyek — TIDAK tercatat.
- Semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada nama font
  yang dipublikasikan situs.
- Layout tablet/mobile belum terverifikasi. Judul halaman (title tag) homepage
  tidak tercatat.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in gradien,
  catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: daniel-sun/index.html — urutan section sesuai §6 di atas.
- Story: daniel-sun/about.html — heading + paragraf pembuka (terpotong apa adanya) +
  empat section dengan penanda isi yang tidak tercatat.
- Clerk: daniel-sun/clerk.html — heading + subhead + sembilan section dengan penanda
  isi yang tidak tercatat; angka "3.5k → 42k unique visitors a month" dan tiga item
  "The work" verbatim.
- Halaman proyek lain (Stimulate, Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby):
  TIDAK dibangun pada pass ini; tautan memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-daniel-sun-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-daniel-sun-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-daniel-sun-final.md` — file ini.
4. Replika hasil build: `daniel-sun/index.html`, `daniel-sun/about.html`,
   `daniel-sun/clerk.html`.
