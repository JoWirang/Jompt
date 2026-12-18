# PROMPT FINAL — REPLIKA 1:1 Axis Collective House (axiscollectivehouse.example)
# URL: https://axiscollectivehouse.example
# JENIS SITUS: Portfolio / company profile (studio desain digital global, Roermond, Belanda)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + konten terindeks pencarian)
# | Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, live)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly — semua hex
# di bawah ini adalah PERKIRAAN VISUAL, dan ukuran headline hero (144–250 px) adalah
# perkiraan ANALISIS PIHAK KETIGA, bukan dari situs.
# Spesifikasi lengkap: replika-exo-ape-spesifikasi.md. Laporan perbedaan:
# replika-exo-ape-laporan-beda.md. Replika hasil build: exo-ape/index.html
# (+ work/index.html, studio/index.html, 4 halaman case, news.html, contact.html — kerangka).
# Detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly kini redirect
# ke recent.design) — tidak ada skor/deskripsi Godly yang diklaim.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Axis Collective House (https://axiscollectivehouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Digital Design Experience" tetap begitu.
  "Data Informs, — Emotion Converts" tetap dengan koma dan em-dash seperti tercatat.
  "We explore and push the boundaries of digital for brands and businesses that strive
  to enhance peopl…" tetap TERPOTONG seperti tercatat — jangan dilengkapi.
  "Reduce latency in autonomy st…" BUKAN dari situs ini — jangan campur dengan situs lain.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Elipsis "…" dalam teks WebGL Amaterasu
  ("…capabilities… compressed textures and optimized shaders… prevent GPU strain")
  dipertahankan apa adanya — itu menandai teks yang terpotong di sumber.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "01/14" jangan jadi "01/15". "Awwwards x50"
  jangan jadi "Awwwards x51". "Best Navigation Structure '26" jangan jadi "'2026".
  "8 interactive questions" dan "favorite three titles" tetap begitu.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah caption atau
  ringkasan teks di samping "Play Reel", JANGAN tambah scrim gradien di belakang
  headline, JANGAN tambah custom cursor atau animasi entrance huruf-per-huruf —
  semuanya itu rekomendasi audit format lama Tole, BUKAN elemen situs asli.
  JANGAN tambah tombol CTA di hero — situs asli TIDAK punya tombol CTA di hero.
  JANGAN tambah form kontak — tidak ada form yang teramati di situs ini.
- JANGAN UBAH MODEL INTERAKSI. Showreel aslinya video Vimeo yang tidak terputar saat
  observasi — jangan dibuat pemutar yang memutar isi karangan. "Menu" aslinya tombol
  di nav yang isinya tidak tercatat — jangan dibuat mega-menu dengan isi karangan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Work +
  Studio + halaman case + News + Contact terpisah. JANGAN jadikan satu halaman
  panjang, dan JANGAN menggabungkan konten Studio (Partners, Belief, Recognition)
  ke homepage seperti diperintahkan generation prompt format lama Tole.
- JANGAN PINDAH ELEMEN. Alamat, email, dan telepon aslinya di FOOTER — tetap di footer
  (boleh tampil juga sebagai info kontak di halaman Contact yang isinya tidak tercatat,
  hanya sebagai penanda, bukan sebagai isi halaman).
- JANGAN UBAH BERAT FONT. Headline aslinya TIDAK tercatat berat pastinya — pakai medium
  (500), jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat di situs
  ini — jangan membekukan apa pun.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/film berhak cipta — pakai stand-in gradien
  gelap yang paling mirip suasananya; catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Axis Collective House — https://axiscollectivehouse.example — Portfolio / company profile (studio desain digital
global, Roermond, Belanda; "experience-driven brands — from hospitality and fashion to
entertainment"). Pengakuan di situs: Awwwards x50, The FWA x10, CSSDA x8, Behance x26.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch + konten terindeks pencarian untuk
/studio dan halaman case) + Fase 0 22 Nov 2026, 21:20–21:44 WIB (browser, live).

## 2. PETA SITUS
Multi-page. Homepage https://axiscollectivehouse.example Nav minimal: Work, Studio, News, Contact
+ Menu. Halaman: / (home), /work/, /studio/, News, Contact, halaman case di bawah
/work/ (Columbia Pictures, Ottografie, Amaterasu, Cambium, Fluid Glass).
Tanpa login/paywall. Konten STATIS + video/animasi berat + showreel Vimeo dengan audio.
Bahasa Inggris saja. Tema GELAP; tanpa toggle terang/gelap.

## 3. PALET WARNA (SEMUA hex adalah PERKIRAAN VISUAL — tidak ada hex yang dipublikasikan)
Canvas gelap nyaris hitam #0d0d0f; panel #161618; garis #26262a; headline putih #f5f5f2;
sekunder #c9c9c7; muted #9a9a9a. TIDAK ADA warna aksen. Palet efektif: fotografi + tipe
putih di atas imagery gelap; tidak ada tombol berisi di mana pun. Foto hero (deskripsi
pihak ketiga, tak terverifikasi): full-bleed cinematic photo — Venice at blue hour.

## 4. TIPOGRAFI
Neo-grotesque sans (nama font TIDAK dipublikasikan — system grotesque stack). Display
sangat besar, tight line-height, negative tracking — perkiraan pihak ketiga: headline
hero sekitar 144–250 px. Berat: medium (500), bukan extra-bold. Label section kecil,
uppercase, letterspaced. Body kecil, polos, tertahan.

## 5. LAYOUT UMUM
Full-bleed photography di layar pertama; tipe display putih kolosal di atas imagery.
Pola berulang: label kecil uppercase + headline raksasa + body copy polos. Halaman case
satu template tetap: judul + sub-judul, Objective, Solution, kutipan klien (nama + peran).
Halaman Studio menambah prinsip bernomor ("01 …") dan daftar penghargaan.

## 6. URUTAN SECTION (homepage, atas ke bawah — mengikuti audit Tole §3)
Header/nav → Hero ("Digital Design Experience") → Work → Work in motion → In the media
→ Footer (satu daftar). KONFLIK: generation prompt lama Tole menempatkan "Work in motion"
langsung setelah hero — build mengikuti audit §3 (lihat §12).
Work (/work/): heading "Work" + grid 14 proyek. Studio (/studio/): intro terpotong →
Partners → How we work → What we believe → The Apes → Recognition → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "Axis Collective House" (bentuk persis tidak tercatat). Nav: Work, Studio, News,
Contact + "Menu". Tidak ada: pencarian, keranjang/akun, pengalih bahasa, toggle tema,
tombol CTA di header.

### Hero
Headline: "Digital Design Experience" (mengikuti Fase 0 — text fetch Tole tidak
mengembalikan teks headline). Sub/intro: "We create digital experiences that merge art,
design and technology." / "We are Axis Collective House, a digital design studio in the Netherlands,
turning ambitious visions into delightful digital experiences." TIDAK ADA tombol di hero.

### Work (homepage)
Heading: "Work". Copy: "Highlights of cases that we passionately built with
forward-thinking clients and friends over the years." CTA teks: "Browse all work".
Judul case di grid homepage TIDAK TERCATAT (penanda).

### Work in motion
Heading: "Work in motion". CTA teks: "Play Reel" (Vimeo). Copy: "Our work is best
experienced in motion. Don't forget to put on your headphones." Video TIDAK TERPUTAR
saat Fase 0 — isi showreel tidak tercatat; blok video hanya penanda.

### In the media
Heading: "In the media". Sub-heading: "Spread the News". Copy: "Find out more about
our work on these leading design and technology platforms." CTA teks: "Browse all news".
Daftar platform TIDAK TERCATAT (penanda).

### Footer
Satu daftar (bukan kolom): Work, Studio, News, Contact. Sosial: Behance, Dribbble,
LinkedIn, Instagram. Alamat: "Willem II Singel 8, 6041 HS Roermond, Netherlands".
Email: hello@axiscollectivehouse.example. Telepon: +31 772 086 200. Baris copyright TIDAK TERCATAT.
KONFLIK: catatan Tole §9 menyatakan footer hanya email + telepon — build mengikuti
Fase 0 (alamat + sosial teramati live). Lihat §12.

### Work (/work/)
Heading: "Work". Proyek pertama: "Fluid Glass — Bespoke Glass Systems" (01/14).
Proyek 02/14–14/14 TIDAK TERCATAT (penanda bernomor).

### Studio (/studio/)
Intro (TERPOTONG — jangan dilengkapi): "We explore and push the boundaries of digital
for brands and businesses that strive to enhance peopl…"
Partners: "We partner with brands and businesses that create exceptional experiences
where people live, work and unwind." Sektor: "Interior Design & Furniture",
"Architecture & Real Estate", "Hospitality, Travel & Tourism".
How we work: "We believe that all good things are achieved by those who are willing to
put in passion, courage and craftsmanship." Prinsip "01 Elevating sophistication across
all senses": "We ensure that the high standards and sophistication of your product are
experienced by all senses while blurring the lines between the physical and the digital
world. We go deep into details to provide a holistic experience that leaves a lasting
impression on your customers and fits seamlessly into your existing ecosystem."
Prinsip lain HANYA fragmen: intuition — "the most advanced technology we have";
curiosity — "our most powerful tool"; "compassion and honesty in our day-to-day
communications"; "people value feeling more than information"; "simplicity and
elegance… the perfect blend of form and function that focuses on the essentials and
leaves behind the frivolous"; "push boundaries and exceed expectations… award-winning
digital experiences" (nomor/judul/wording lengkap tidak tercatat).
What we believe — headline: "Data Informs, — Emotion Converts". Copy: "We believe that
the most effective outcomes are achieved when data-driven insights are used to inspire
emotive experiences." / "Our approach is informed by insight and research, but at the
end of the day, we focus on making people feel."
The Apes — "Design & Technology Enthusiasts": "We are a team* of like-minded design
enthusiasts and tech aficionados that explore the digital frontier with grit and
dedication. Intrigued by beauty, fascinated by technology and fuelled with an
everlasting devotion to digital craftsmanship and meaningful aesthetics."
Footnote: "*We believe in a fluid team approach that allows us to bring together the
best designers, developers and agencies in the world in order to serve the needs of
today's clients."
Recognition — "Awards & Publications": "Ottografie — Best Navigation Structure '26 —
The Webby Awards"; "Ottografie — Gold Lovie Award '25 — Lovie Awards"; "Ali Ali —
Site of the Month — Awwwards"; "Awwwards x50"; "The FWA x10"; "CSSDA x8"; "Behance x26".

### Case pages (template: judul + sub-judul → Objective → Solution → kutipan klien)
- Columbia Pictures — "100 Years Columbia Pictures" / "Celebrating a Century of Cinema".
  Objective: "For a century, Columbia Pictures has brought drama, suspense, laughter,
  and love to the big screen." Solution (kuis): "we guide users on an interactive
  journey through Columbia Pictures' collection of film titles and TV shows" — 8
  interactive questions per run, ending in "a personalized, one-of-a-kind shareable
  asset that highlights the visitors' favorite three titles within their favorite genre".
  Kutipan klien TIDAK TERCATAT.
- Ottografie / "Seamless Photographic Journey". "Less interface, more photography".
  "Dynamic UI" — "A single, dynamic UI element powers the experience, intelligently
  adapting its appearance based on page content and interactions." — di galeri
  "transforms into a quick and easy-to-use zoom tool". Kutipan dari Otto van den Toorn,
  Photographer — TEKS TIDAK TERCATAT.
- Amaterasu / "Frontier Health Innovation". "A story in every pixel". "unravels the
  complexities of Aleph, their first quantum algorithm prototype" — "an immersive audio
  landscape". "Performance in every frame" — Optimization: "Our WebGL implementation
  ensures a smooth, immersive experience across all devices by adapting to each one's
  capabilities… compressed textures and optimized shaders… prevent GPU strain".
  Kutipan dari David Gundisch, Founder — Amaterasu — TEKS TIDAK TERCATAT.
- Cambium / "Pioneering Sustainable Solutions". Objective/Solution/kutipan TIDAK TERCATAT.
- Fluid Glass: hanya tercatat sebagai proyek 01/14 ("Bespoke Glass Systems"); isi halaman
  case-nya TIDAK TERCATAT — tidak dibangun sebagai halaman case.

### News & Contact
Isi TIDAK TERCATAT — dibangun sebagai kerangka (header/footer + heading + penanda).

## 8. KOMPONEN & INTERAKSI
- Text-link CTA: "Browse all work", "Play Reel", "Browse all news" — teks polos, tanpa fill.
- Case cards di grid Work (gambar + judul + sub-judul); penempatan judul dan hover TIDAK
  TERCATAT — tampilkan statis.
- Showreel player: video Vimeo (klaim Tole — sumber video belum terverifikasi); pilot 22 Nov
  mengamati klik "Play Reel" membuka modal fullscreen hitam dan showreel TERPUTAR
  (slider 0→77,5 dalam ~5 dtk) — hanya blok penanda di replika.
- Menu overlay: pilot 22 Nov mengamati overlay hitam fullscreen (tautan besar
  Work/Studio/News/Contact + sosial + gambar kiri, stagger slide-up diduga) — overlay
  replika hanya berisi keempat tautan nav + kontak footer (pendekatan, unverified).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Custom cursor (lerped, berlabel) | mouse / hover | Disc abu-abu translusen ~115 px mengikuti pointer dengan lag terlihat (pointer di tepi kiri atas disc, ~45 px dari pusat); label di dalam disc berubah menurut konteks: "Scroll" di atas hero, "View" (disc gelap) di atas proyek, "Play" di atas reel, "Close" di atas reel yang terbuka | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.4) |
| 2 | Hero pinned + H1 scroll-reveal baris-per-baris | scroll | Hero (Venice) tetap pinned sementara H1 raksasa naik melewati viewport baris-per-baris: "Digital" → "Digital Design" → "Experience"; paragraf intro "We help experience-driven companies thrive…" fade/slide-in; tautan footer Work/Studio/News/Contact muncul kanan bawah | scroll-linked (~440 px per 0,5 halaman scroll); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.2) |
| 3 | Project image reveal + expand saat hover | scroll / hover | Saat scroll, gambar proyek reveal di dalam frame hitam (inset lalu mengisi frame); saat hover gambar meluas mengisi kolom edge-to-edge dan kursor menjadi disc gelap "View"; grid dua kolom staggered dengan offset parallax berbeda | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.5) |
| 4 | Huruf headline beranimasi masuk saat load | load | Klaim huruf-per-huruf saat load TIDAK teramati; yang teramati adalah H1 naik baris-per-baris saat scroll (baris 2) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 6 | Video/animasi berat (sifat umum situs) | auto | Fase 0: portfolio statis dengan video/animasi berat dan showreel dengan audio; rincian gerak kini sebagian tercatat (baris 1, 2, 3, 7, 9, 11, 12, 13) | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Showreel "Play Reel" diputar on-demand | klik | Klik "Play Reel" membuka modal video fullscreen hitam; showreel terputar (frame beton vs langit, kamera pan); slider progres 0→77,5 dalam ~5 dtk; kontrol Pause/Mute ada di DOM tapi tidak terlihat di stills (diduga fade-in saat mouse bergerak) | slider 0→77,5 dalam ~5 dtk; easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.6) |
| 8 | Animasi entrance/scroll-triggered (di luar hero) | scroll | Entrance tiap section di luar hero (Work, Work in motion, In the media, footer) TIDAK teramati rinci | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati entrance tiap section di luar hero saat load dan scroll |
| 9 | Loader/preloader | load | Layar hitam + logo ape putih (dengan sparkle) di tengah ~6 dtk, lalu curtain hitam terangkat/memudar dan hero (Venice) terungkap | ~6 dtk layar hitam sebelum lift; durasi lift/easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.1) |
| 10 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 11 | Hero video motion (perahu) | auto | Perahu/gondola melintasi air kanan bawah dengan motion blur antar stills; langit/kubah identik di stills berjarak 5 dtk — hero adalah video lambat atau still dengan layer perahu bergerak | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.3; hanya perahu yang teramati bergerak) |
| 12 | Reel poster video (loop) | auto | Di balik teks raksasa "Play Reel", video poster berputar loop (frame berubah: potret berbaju zirah, kerah ruff) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.7) |
| 13 | Full-screen menu | klik | Klik "open menu": overlay hitam terbuka seketika di still; tautan putih besar Work / Studio / News / Contact, tautan sosial di bawah (Behance, Dribbble, Linkedin, Instagram — bagian bawah sedikit terpotong/staggered, diduga slide-up staggered); gambar di kiri; Close kembali ke halaman | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026, §4.8; stagger slide-up diduga, belum terukur) |
| 14 | Smooth-scroll | scroll | Scroll terasa melambat/ease (langkah scroll bergerak kurang dari yang diminta); library smooth-scroll TIDAK teridentifikasi di kode | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: identifikasi library smooth-scroll (DevTools) dan catat durasi/easing-nya |

- Catatan batasan: DevTools TIDAK bisa dibuka di browser cloud saat pilot (22 Nov 2026), jadi semua @keyframes, durasi, easing, dan delay persis dari kode TIDAK TERCATAT — semua durasi di atas hanya yang terukur dari stills berwaktu. Perlu inspeksi ulang di Chrome Jo untuk nilai kode persis.

- State (kosong/loading/error/hover/aktif), filter/sort/pencarian, pagination/load more:
  TIDAK TERCATAT. Form: TIDAK ADA yang tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu/footer →
halaman terkait; "Browse all work" → Work; "Browse all news" → News; "Play Reel" →
showreel (pilot 22 Nov: terputar di modal fullscreen; tidak terputar saat Fase 0).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar di replika adalah ASUMSI.

## 11. YANG TIDAK ADA
Tidak ada tombol berisi di mana pun; tidak ada warna aksen; tidak ada tombol CTA di hero;
tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie,
newsletter, atau testimonial di homepage; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada caption/ringkasan reel, scrim, atau baris copyright
yang tercatat. Custom cursor dan loader/preloader kini TERAMATI di pilot 22 Nov
(§8A baris 1 dan 9) tapi TIDAK dibangun di replika. PENYIMPANGAN SADAR dari generation prompt format lama Tole: prompt itu
memerintahkan situs SATU HALAMAN + caption/ringkasan reel + scrim + custom cursor +
animasi entrance — semuanya TIDAK dibangun karena bukan elemen situs asli.

## 12. YANG BELUM PASTI
- Headline hero: Tole tidak mendapatkannya dari text fetch; Fase 0 mengamati "Digital
  Design Experience" — build mengikuti Fase 0.
- KONFLIK FOOTER: Tole §9 (hanya email + telepon) vs Fase 0 (alamat + sosial) — build
  mengikuti Fase 0.
- KONFLIK URUTAN HOMEPAGE: audit §3 (Work sebelum Work in motion) vs generation prompt
  lama (Work in motion setelah hero) — build mengikuti audit §3.
- Penempatan kedua baris sub/intro hero, bentuk wordmark, isi/perilaku overlay Menu,
  judul grid homepage, proyek Work 02–14, posisi grid keempat case tercatat, URL persis
  News/Contact/halaman case, daftar "Spread the News", kelanjutan intro Studio, prinsip
  Studio selain 01, teks kutipan Ottografie/Amaterasu/Columbia, bentuk kata kerja
  Amaterasu ("unravel[s]"), isi News/Contact, heading persis halaman Studio, gaya
  daftar Recognition, foto hero "Venice at blue hour" (pihak ketiga), perilaku header
  saat scroll, title tag, baris copyright, layout tablet/mobile —
  semuanya TIDAK TERCATAT / belum terverifikasi; lihat spesifikasi §12.
- KONFLIK (revisi 23 Nov, pilot 22 Nov): klaim lama "tidak ada loader / custom cursor
  tidak teramati / showreel tidak terputar" TERBANTAH — preloader (~6 dtk, logo ape,
  curtain lift), custom cursor (disc ~115 px, label Scroll/View/Play/Close), showreel
  modal fullscreen yang terputar, dan menu fullscreen kini TERAMATI (§8A baris 1, 7, 9,
  13); klaim "huruf headline masuk saat load" TIDAK terverifikasi — yang teramati H1
  naik baris-per-baris saat scroll. Semua @keyframes/durasi/easing persis BELUM
  TERCATAT (DevTools tidak bisa dibuka di browser cloud; perlu Chrome Jo).
- Semua hex adalah PERKIRAAN VISUAL; nama font TIDAK dipublikasikan.
- Foto/film berhak cipta: stand-in gradien, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: exo-ape/index.html (hero → Work → Work in motion → In the media → footer).
- Work: exo-ape/work/index.html (heading + grid 14 proyek; 01 Fluid Glass tercatat,
  02–14 penanda).
- Studio: exo-ape/studio/index.html (intro terpotong + Partners + How we work +
  What we believe + The Apes + Recognition).
- Halaman case: exo-ape/work/columbia-pictures.html, ottografie.html, amaterasu.html,
  cambium.html (template Objective → Solution → kutipan; kutipan yang teksnya tidak
  tercatat hanya penanda + nama/peran quoter).
- News & Contact: exo-ape/news.html, exo-ape/contact.html — kerangka (header/footer +
  heading + penanda), jangan dikarang isinya.
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: stand-in gradien gelap, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-exo-ape-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-exo-ape-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-exo-ape-final.md` — file ini.
4. Replika hasil build: `exo-ape/index.html`, `exo-ape/work/index.html`,
   `exo-ape/studio/index.html`, `exo-ape/work/columbia-pictures.html`,
   `exo-ape/work/ottografie.html`, `exo-ape/work/amaterasu.html`,
   `exo-ape/work/cambium.html`, `exo-ape/news.html`, `exo-ape/contact.html`.
