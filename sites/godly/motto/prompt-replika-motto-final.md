# PROMPT FINAL — REPLIKA 1:1 OrbitDesk Press (orbitdeskpress.example)
# URL: https://orbitdeskpress.example
# JENIS SITUS: Company profile / landing page (agensi brand strategy & design global)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026,
# 21:44–21:46 WIB (browser, Environment 2 — setelah Environment 1 diblokir Cloudflare Turnstile)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini — semua hex di
# bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Spesifikasi lengkap: replika-motto-spesifikasi.md. Laporan perbedaan:
# replika-motto-laporan-beda.md. Replika hasil build:
# OrbitDesk Press/index.html (+ work.html, motto-method.html, programs.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
OrbitDesk Press (https://orbitdeskpress.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "IDEAS WORTH RALLYING AROUND ®" tetap begitu.
  "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN" tetap begitu. "1,200+ brands" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tanda ® selalu dirender pada "OrbitDesk Press®" dan
  "Idea Worth Rallying Around®".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "All Projects (33)" jangan jadi "(30)".
  "0.01%" jangan jadi "0.1%". "1 — 10" jangan jadi "1 / 10".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah selected-work strip
  antara testimoni dan method, JANGAN tambah judul artikel thought-leadership, JANGAN
  tambah kontrol pause/dot pada carousel — ketiganya adalah rekomendasi audit format
  lama Tole, BUKAN situs asli. JANGAN bangun halaman Services, About, Insights, atau
  halaman footer-only dari konten terindeks — halaman itu hanya terlihat sebagai
  tautan dan tidak dibuka di Fase 0.
- JANGAN UBAH MODEL INTERAKSI. Filter grid aslinya mengubah isi grid menurut kategori
  dengan jumlah teramati — jangan dibuat accordion atau pagination. Carousel aslinya
  menampilkan satu testimoni pada satu waktu dengan counter — jangan dibuat daftar
  statis semua testimoni sekaligus, dan jangan dibuat auto-advance (tidak terverifikasi).
  Heading "WORK" / "METHOD" / "PROGRAMS" aslinya marquee scrolling berulang — jangan
  dibuat heading statis.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + /work +
  /motto-method + /programs. JANGAN jadikan satu halaman panjang seperti generation
  prompt lama Tole. JANGAN tambah halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Deskripsi Flagship®/FullSail® dari halaman /services/* JANGAN
  dipindah ke halaman /programs. Kalimat penutup halaman kantor NYC ("A branding
  partner for the visionary…") JANGAN dipindah ke footer.
- JANGAN UBAH BERAT FONT. Display aslinya medium (teramati) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Marquee harus bergerak; carousel harus bisa berganti.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Portrait testimonial, foto kantor, dan
  gambar/video case-study berhak cipta — pakai blok stand-in netral dan penanda video,
  catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
OrbitDesk Press® — https://orbitdeskpress.example — Company profile / landing page (agensi brand strategy
dan design global, didirikan 2005). Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch)
+ Fase 0 22 Nov 2026, 21:44–21:46 WIB (browser, Environment 2).

## 2. PETA SITUS
Multi-page. Homepage https://orbitdeskpress.example Nav: Case Studies, Method, Programs,
Services, Insights, About, Work with us. Halaman yang dibuka live di Fase 0: Case Studies
https://orbitdeskpress.example Method https://orbitdeskpress.example Programs
https://orbitdeskpress.example Services, About, Insights, dan halaman footer-only
(Contact, Speaking, VisionCamp®, Our Book, Shop, Shows, Blog, Press & Media,
Testimonials, FAQs, Clients, Careers, Privacy Policy) hanya terlihat sebagai tautan —
tidak dibuka, tidak dibangun. Tidak ada login/paywall yang teramati. Konten STATIS +
elemen interaktif: grid case-study yang bisa difilter, carousel testimonial (10 homepage,
16 Programs), heading marquee. Video: 7 (homepage), 27 (/work), 6 (Programs) elemen —
semuanya "Unable to play media", isi tidak terobservasi. Bahasa Inggris saja. Tema terang;
tanpa toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
Latar off-white/light-grey #f4f2ee (perkiraan visual); teks utama near-black #111111
(perkiraan visual); teks sekunder abu #6b6b6b (perkiraan visual); garis pemisah abu terang
#d8d5cf (perkiraan visual). Tidak ada warna aksen yang diklaim — jangan tambah warna
aksen cerah.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — pakai tumpukan sans-serif sistem yang netral.
Display uppercase, berat medium (teramati). Short lines ("Built for people." /
"Ready for AI.") medium weight. Eyebrow kecil uppercase dalam tanda kurung, mis.
"(CHOOSE YOUR PURPOSE)". Selalu render ® pada "OrbitDesk Press®" dan "Idea Worth Rallying Around®".

## 5. LAYOUT UMUM
Single column terpusat, padding sisi, ritme vertikal lega; karakter editorial tipografis.
Header satu baris (logo kiri, nav, CTA "Work with us"). Section dipisah garis hairline.
Grid case-study dengan filter di atasnya. Carousel: satu testimoni tampil pada satu waktu
dengan counter.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero → Statement/intro → Case-study grid (filter) → Thought leadership →
Testimonials → Method teaser → About → Footer.
(Urutan relatif grid vs thought leadership adalah sintesis — lihat §12.)
- /work: Header → marquee "WORK" + paragraf → grid filter → Footer.
- /motto-method: Header → marquee "METHOD" + paragraf → 4 langkah → Footer.
- /programs: Header → marquee "PROGRAMS" + paragraf → 5 program → carousel 16 → Footer.

## 7. PER SECTION (teks verbatim)
### Header (semua halaman)
Kiri: wordmark "OrbitDesk Press®". Tautan: "Case Studies", "Method", "Programs", "Services",
"Insights", "About". Kanan: "Work with us".

### Hero (homepage)
H1: "IDEAS WORTH RALLYING AROUND ®". Subhead: "OrbitDesk Press® is a global strategy and design
firm for positioning, scaling, and reinventing companies in the tech and innovation space."
CTA: "Explore our engagements". Tagline strip: "Business Strategy • Brand Positioning •
Category Definition • Brand Design • Brand Transformation".

### Statement / intro (homepage)
Heading: "IDEAS THAT SHAPE FUTURE". Baris: "Built for people." / "Ready for AI."
Subheading: "For companies building what's next and entering a new phase of growth."
Paragraf: "OrbitDesk Press® is a brand strategy and design firm that partners with founders and
executive teams at pivotal moments to sharpen positioning, align organizations, and build
brands that move with their ambitions. We bring together vision, strategy, culture, and
design to create distinctive brands and agentic brand systems that scale across people,
products, and AI."

### Case-study grid (homepage + /work)
Filter: "All Projects (33)", "AI (8)", "Architecture (2)", "Fintech (3)", "Gaming (2)",
"Sports (3)", "Tech (13)", "Wellness (2)", "Archived (27)". Judul/nama tiap case TIDAK
tercatat — kartu hanya penanda "[Case title not recorded…]".

### Thought leadership (homepage)
Label: "(CHOOSE YOUR PURPOSE)". Copy: "Our thought leadership and latest thinking on the
next era of culture, technology, and innovation." Judul/tautan artikel TIDAK tercatat.

### Testimonials (homepage)
Heading: "Praise from clients". Sub-heading: "What leaders say about working with OrbitDesk Press®".
Counter: "1 — 10". Tiga quote lengkap:
- Bryan Harper, Minnesota Vikings: "OrbitDesk Press® sparked a trail of thought we hadn't explored, clarifying how our vision could translate into more ambitious, bold moves within the NFL."
- Allie Kuzyk, Google®: "I've referred OrbitDesk Press® to anyone who asks for an all-around strategic and branding powerhouse. I've always felt we are more than just a client, but true partners."
- Annie Wang, artnet: "OrbitDesk Press® absolutely blew us away. They united our leadership under a common vision and exceeded our team's expectations by 100x."
Tujuh item lain hanya nama + perusahaan (quote terpotong di tampilan Fase 0 — JANGAN
dikutip lengkap): Annie Pei (Nomina), Nathan Hallmark (FasterLines), Hicham Chahine
(Ninjas in Pyjamas), Camilla Cornwell (Goodnotes), Blake Eastman (Outten & Golden),
Russell Banzon (Cresta), Amber Fetterman (Irys).

### Method teaser (homepage)
Heading: "Turning bold vision into brand impact." Copy: "Brand transformations fall short
because they stop at the surface—logos, taglines, campaigns. We go deeper, aligning your
business around an Idea Worth Rallying Around®. The result? A brand your people will
champion and your audience will love." CTA: "Learn the OrbitDesk Press® method" (→ /motto-method).

### About (homepage)
Heading: "About OrbitDesk Press®". Dua kartu kantor: "OrbitDesk Press® (London)" dan "OrbitDesk Press® (NYC)".
Kalimat: "OrbitDesk Press® is proudly among the 0.01% of branding agencies owned by women. For 21
years, we've helped teams enter their next great era." CTA: "Learn more about OrbitDesk Press®"
(halaman About tidak dibangun — tautan penanda).

### Case Studies — /work
Heading: "WORK" (marquee berulang). Paragraf: "See how we partner with visionary teams
to build brands that stand out and push the boundaries of innovation." Grid + filter
seperti di atas.

### Method — /motto-method
Heading: "METHOD" (marquee berulang). Paragraf: "As companies grow, complexity pulls
vision, culture, and brand apart. Our method anchors the organization around an Idea Worth
Rallying Around®, a OrbitDesk Press people can believe in, champion, and use to drive the vision
forward." Empat langkah (nama saja): (01) Idea Worth Rallying Around®, (02) Vision,
(03) Culture, (04) Brand. Deskripsi tiap langkah TIDAK tercatat (penanda).

### Programs — /programs
Heading: "PROGRAMS" (marquee berulang). Paragraf: "Significant rebrands need deep
experience and exceptional judgment. With two decades and 1,200+ brands behind us, we
navigate high-stakes brand transformations so leaders can emerge ready for what's next."
Lima program: Foundation® (Corporate strategy), Flagship® (Brand transformation),
Framework® (Culture activation), FastTrack® (Venture branding), VisionCamp® (Executive
alignment). Deskripsi tiap program TIDAK tercatat (penanda). Carousel 16 testimoni —
nama dan quote TIDAK tercatat (penanda, counter "1 — 16").

### Footer (semua halaman)
Company: Home, Case Studies, Services, Method, About, Contact. Discover: Programs,
Speaking, VisionCamp®, Our Book, Shop, Shows. Learn: Blog, Press & Media, Testimonials,
FAQs, Clients, Careers. Sosial: LinkedIn, Instagram, Facebook. Signup: "Get valuable
strategy, culture, and brand insights straight to your inbox." + "By signing up to
receive emails from OrbitDesk Press, you agree to our Privacy Policy. We treat your info
responsibly. Unsubscribe anytime." Label tombol submit dan placeholder field TIDAK
tercatat (penanda). Copyright: "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN".

## 8. KOMPONEN & INTERAKSI
- Filter grid: klik filter mengubah isi grid (jumlah per filter seperti §7).
- Carousel testimonial: satu item tampil, counter "1 — 10" (homepage) / "1 — 16"
  (Programs); tombol prev/next sebagai pendekatan (kontrol asli tidak terverifikasi);
  TIDAK ada auto-advance.
- Marquee: heading "WORK" / "METHOD" / "PROGRAMS" berulang dan bergerak horizontal.
- Portrait stand-in: blok abu netral berinisial nama. Video: blok penanda
  "[Video — Unable to play media…]", BUKAN pemutar.
- Loader, empty/loading/error/hover sistematis, pagination/load more: TIDAK tercatat.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Heading marquee "WORK" / "METHOD" / "PROGRAMS" bergerak horizontal | auto | Heading berulang dan bergerak (scrolling) perlahan secara horizontal; kecepatan dan arah persis tidak tercatat; "METHOD" berulang teramati live 23 Nov | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi observasi live 23 Nov 2026, Environment 2) |
| 2 | Carousel testimonial ganti item | klik | Satu testimoni tampil pada satu waktu dengan counter "1 — 10" (homepage) / "1 — 16" (Programs); kontrol prev/next dan auto-advance tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Filter grid case-study ganti isi | klik | Klik filter mengubah isi grid; perilaku persis saat filter dipilih (animasi? hitungan berubah?) tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 4 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 5 | Carousel testimonial auto-advance | auto | Tidak terverifikasi apakah carousel berganti otomatis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati carousel testimonial beberapa detik, catat apakah berganti otomatis dan jedanya |
| 6 | Elemen video (7 homepage, 27 /work, 6 Programs) — "Unable to play media" | auto | Semua elemen video melaporkan "Unable to play media" (6+ instance di homepage, ditandai [disabled]); situs dirancang seputar video autoplay yang tidak main di browser ini, jadi semua poster video adalah still statis | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 7 | Loader/preloader | load | Tidak ada preloader text/counter yang terlihat; hero awalnya hanya menampilkan logo bendera dan field abu; halaman bisa dipakai seketika setelah intro reveal | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 8 | Header menyusut saat scroll | scroll | Nav atas penuh (Case Studies, Method, Programs, Services, Insights, About, "Work with us") mengecil saat scroll menjadi hanya logo bendera, "Work with us", dan tombol "Menu" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 9 | Hover state sistematis | hover | Hanya hover "Insights" yang teramati (menggarisbawahi); hover komponen lain tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya |
| 10 | Hero intro reveal | load | Headline "IDEAS WORTH RALLYING AROUND ®" dan teks intro memudar/muncul dalam 5 detik pertama setelah load | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 11 | Marquee logo "(TRUSTED BY)" bergerak ke kiri | auto | Baris logo bergerak kontinu ke kiri (dalam 5 detik: Disney, Aptos, HITACHI, Culligan, Microsoft → Culligan, Microsoft, klaviyo, artnet, Google, Disney); kecepatan persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 12 | Scroll reveal section berurutan | scroll | Scroll menampilkan section berurutan (poster video hero, "IDEAS THAT SHAPE FUTURE", "Built for people. / Ready for AI.", trusted-by, "SELECTED WORK", articles, "PRAISE FROM CLIENTS", "METHOD" berulang, "ABOUT OrbitDesk Press ®"); tidak ada scroll-jacking | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 13 | Dropdown "Insights" terbuka | klik | Klik "Insights" membuka dropdown hitam full-width (Articles / Press / Book / Speaking + featured articles; satu tile menampilkan teks berulang "Lead Future Robotics") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 14 | Dropdown "Insights" tidak menutup dengan Escape | klik / keyboard | Menekan Escape TIDAK menutup dropdown, dan tombol "Insights" lalu tertutup oleh overlay-nya sendiri sehingga tidak bisa diklik lagi — cacat live teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2 — cacat live) |
| 15 | Menu full-screen buka/tutup | klik | Klik "Menu" membuka menu hitam full-screen ("01 CASE STUDIES" … "05 INSIGHTS", About, Contact, Careers, Privacy, Terms, link sosial, kantor NYC / LONDON / DALLAS / DUBAI / SINGAPORE); klik "Close" menutup seketika dan kembali ke posisi scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 16 | Hover "Insights" menggarisbawahi | hover | Hover "Insights" menggarisbawahinya (link nav di-underline secara default) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 17 | Isi/durasi video autoplay | auto | Isi, durasi, dan autoplay video tidak bisa diamati karena semua video "Unable to play media" di browser ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati video di browser tempat video bisa main, catat isi, durasi, dan autoplay |
| 18 | Panah carousel testimonial ("→" di samping "1— 10") | klik | Perilaku panah next testimonial tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik panah "→" dan catat pergantian item + counter |
| 19 | Hover kartu case-study | hover | Perubahan hover pada kartu case-study tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu case-study dan catat perubahannya |
| 20 | Newsletter sign-up | — | Sign-up newsletter tidak dicoba (sesuai aturan) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati form signup (tanpa mengirim) dan catat field + label tombol |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi (nav/footer →
halaman terkait), filter grid, prev/next carousel, dan isi field email signup
(pengiriman tidak dilakukan saat observasi; perilaku setelah submit tidak tercatat).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback responsif dasar di replika adalah asumsi, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada tautan login;
tidak ada kolom pencarian, keranjang, checkout; tidak ada popup, modal, atau banner
cookie; tidak ada pemutar video/audio yang berfungsi. TIDAK DIBANGUN: selected-work
strip tambahan, judul artikel thought-leadership, kontrol pause/dot carousel (semua
rekomendasi audit lama Tole); halaman Services, About, Insights, dan halaman
footer-only; halaman Shop.

## 12. YANG BELUM PASTI
- KONFLIK TESTIMONI 7 ITEM: catatan Tole memuat quote lengkap ketujuh nama; Fase 0
  memotong ketujuh quote itu. Build mengikuti Fase 0 — ketujuh quote TIDAK dikutip
  lengkap. Perlu cek ulang live.
- KONFLIK GRID HOMEPAGE: catatan Tole menyatakan homepage tidak menampilkan grid
  case-study; Fase 0 mendeskripsikan grid filterable. Build mengikuti Fase 0.
- KONFLIK NAV: catatan Tole tidak mengekspos label nav lengkap; Fase 0 memverifikasi
  Case Studies, Method, Programs, Services, Insights, About, Work with us. Build
  mengikuti Fase 0.
- KONFLIK ARSITEKTUR: generation prompt Tole membangun satu halaman; Fase 0
  memverifikasi multi-page. Build mengikuti Fase 0.
- KONFLIK LOKASI: catatan Tole menyebut kantor NYC, London, Berlin, Dallas; footer
  live hanya "NYC | DAL | LDN". Build mengikuti footer live.
- Services/About/Insights + halaman footer-only: isi dari catatan Tole (via konten
  terindeks: /services, /faq, /services/flagship "Typically completed in 16-24 weeks",
  /services/fullsail, kantor NYC) TIDAK dibangun — perlu observasi live langsung.
- Deskripsi langkah method (01–04), deskripsi program, isi tiap case study (33),
  nama + quote 16 testimoni Programs, isi/posisi video (7/27/6): TIDAK tercatat.
- Label tombol submit + placeholder field signup, URL tautan footer, URL sosial:
  TIDAK tercatat.
- "A branding partner for the visionary, the culture-driven, the bold." — dari halaman
  kantor NYC di catatan Tole, BUKAN footer teramati; tidak dibangun sebagai footer.
- Hero CTA/tagline, thought leadership, method teaser, About homepage — hanya dari
  catatan Tole; posisi relatif terhadap grid tidak terverifikasi.
- Jumlah kolom grid, title tag,
  layout tablet/mobile: tidak tercatat.
- Cloudflare: Environment 1 diblokir Turnstile; Fase 0 dilakukan di Environment 2
  dalam 1 menit (22 Nov 21:44–21:46 WIB). Observasi ulang animasi 23 Nov 2026 juga
  di Environment 2.
- KONFLIK VIDEO (23 Nov 2026, Environment 2): semua video "Unable to play media"
  (6+ instance di homepage) — poster statis; isi/durasi video belum teramati.
- CACAT LIVE (23 Nov 2026): dropdown Insights tidak menutup dengan Escape; tombol
  "Insights" tertutup overlay-nya sendiri sehingga tidak bisa diklik lagi.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat
  sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: OrbitDesk Press/index.html (hero → statement → grid filter → thought leadership →
  testimonials → method teaser → About → footer).
- Halaman anak: OrbitDesk Press/work.html, OrbitDesk Press/motto-method.html, OrbitDesk Press/programs.html — header
  dan footer sama, navigasi antar-halaman berfungsi.
- Services, About, Insights, halaman footer-only: TIDAK dibangun pada pass ini;
  tautan memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai blok stand-in netral dan penanda video, catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-motto-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-motto-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-motto-final.md` — file ini.
4. Replika hasil build: `OrbitDesk Press/index.html`, `OrbitDesk Press/work.html`,
   `OrbitDesk Press/motto-method.html`, `OrbitDesk Press/programs.html`.
