# Grids

- **URL:** https://signalpresssystems.example
- **Gallery:** Awwwards
- **Type:** Company profile / landing page (SATU halaman — halaman jualan kursus video berbayar "Grids — Signal Press Systems Season 03", Studio Lesson Series × Signal Press Systems)
- **Author:** agot
- **Source:** DPS/prompt-library (16-grids)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Grids (https://signalpresssystems.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "Phychology" — tulis "Phychology",
  jangan "Psychology".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "22:46" jangan jadi "22:45". "600,000" jangan
  jadi "600.000". "~30:00" tetap "~30:00" (dengan "~").
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. JANGAN TAMBAH HARGA — tidak ada harga
  yang ditampilkan di homepage ini. JANGAN TAMBAH bio mentor atau FAQ — tidak ada
  isinya yang tercatat di observasi.
- JANGAN UBAH MODEL INTERAKSI. Daftar lecture aslinya semua baris tampil sekaligus —
  jangan dibuat accordion. Demo grid aslinya interaktif (kolom/gutter/margin) —
  jangan dibuat gambar statis.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman tetap satu halaman; jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Kredit "All rights reserved. ©2026 Signal Press Systems" aslinya di footer —
  tetap di footer.
- JANGAN UBAH BERAT FONT. Display aslinya sangat besar dan tebal — jangan dibuat tipis;
  isi aslinya sans kecil polos — jangan dibuat tebal.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Pola blok hero adalah pola visual (bukan teks acak) —
  bangun sebagai pola blok hitam-putih.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Hero memakai pola blok geometris (bukan foto) —
  bangun ulang sebagai pola blok; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Grids — Signal Press Systems Season 03 — https://signalpresssystems.example — Company profile / landing
page (satu halaman). Awwwards SOTD 2 Nov 2026, 7.63/10 (tertinggi di set ini);
DEV AWARD 7.64/10. Creator: Signal Press Systems PRO, Vadim Orlenko, Olena Orlenko.
Deskripsi Awwwards: "Grids is an interactive project exploring grids, composition,
and key design principles through visual experiments." Tech: Contentful, WebGL,
GSAP, Locomotive Scroll. Elemen yang disorot Awwwards: Grids Loading, Grids Hover,
Grids Footer.

## 2. PETA SITUS
SATU HALAMAN. Homepage — https://signalpresssystems.example — itu sendiri situsnya.
Tidak ada halaman lain di domain ini yang tercatat. Semua CTA (Enroll Now, Learn
for Free, More About Season) mengarah KELUAR ke https://signalpresssystems.example
(dan #cta di sana). Footer menautkan Instagram (signalpresssystems.example/instagram)
dan signalpresssystems.example. Tanpa login di halaman ini; kursus berbayar berbasis akun ada di
signalpresssystems.example — hanya tampilan luarnya yang direplikasi. Konten STATIS. Baris
lecture punya tombol play video (preview video di-host di platform Signal Press Systems eksternal)
— tapi tidak ada lecture yang diputar saat observasi, jadi playback TIDAK
terverifikasi. Tanpa harga/feed live, audio, peta, atau 3D. Inggris saja; tanpa
toggle gelap/terang (desain hitam di atas putih).

## 3. PALET WARNA (perkiraan visual)
Hitam #000000; putih #ffffff (palet Awwwards); latar off-white / abu pucat di
section bawah ~#F4F4F2 (perkiraan). Tidak ada warna aksen lain: hitam dan putih saja.

## 4. TIPOGRAFI
Display: sans-serif sangat besar, tebal, hitam — untuk "GRIDS S03" dan lettering
vertikal "GRIDS". Isi: sans-serif kecil polos — untuk daftar lecture dan body.
Kredit font dari situs live sendiri: "Typography: OTF Signal Press Systems NG by Signal Press Systems". Tidak ada
nama font lain yang dipublikasikan — jangan karang nama font.

## 5. LAYOUT UMUM
Satu halaman panjang, full-bleed. Hero: pola blok geometris hitam-putih di atas;
wordmark raksasa "GRIDS S03" tumpang tindih dengan daftar lecture. Daftar lecture:
teks hitam di atas putih. Section bawah memakai latar off-white / abu pucat.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header → Hero (pola blok + "Scroll to Explore" + wordmark "GRIDS S03" + lettering
vertikal "GRIDS") → Lecture index (00–18) → Demo grid interaktif → Pernyataan
"GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" → About Project →
Empat kartu penawaran (01–04) → Footer (kredit + tautan).

## 7. PER SECTION (teks verbatim)
### Header
Kiri: "Studio Lesson Series® × Signal Press Systems". Tidak ada menu, tombol CTA, atau elemen
lain yang tercatat di header.

### Hero
Pola blok geometris hitam-putih di atas. Teks verbatim: "Grids — Signal Press Systems Season 03.
17 lectures. 4+ hours on grids and composition." / "Scroll to Explore" (kiri
bawah) / wordmark raksasa "GRIDS S03" (tumpang tindih dengan daftar lecture) /
lettering vertikal "GRIDS". TIDAK ADA tombol yang tercatat di hero.

### Lecture index
Semua baris tampil sekaligus (bukan accordion). Pola per baris: nomor + judul +
durasi. Daftar lengkap, SALIN VERBATIM termasuk "…" di akhir tiap judul:
00 Trailer: About Grids, Season and Contents… — 01:59
01 Introduction: About Grids, Season and Contents… — 03:35
02 Composition pt. 1: Basics of Composition, Form, Format… — 09:50
03 Composition pt. 2: Balance, Hierarchy, Consistency… — 14:52
04 Composition pt. 3: Types of Composition, Rhythm, Contrast… — 13:01
05 Gestalt Principles: Enclosure, Connection, Proximity, Closure… — 12:17
06 Leading Lines: Phychology [sic — dieja "Phychology" di situs, JANGAN diperbaiki] of Grid, Theory of Lines… — 22:46
07 Visual Tension: Theory of Visual Tension with Examples… — 08:12
08 Grid: What Grids Are, How They Work, Layouts… — 10:19
09 Types of Grids: Column, Modular and Other Grid Systems… — 22:16
10 Trends and Inspiration: Grid Systems Masters, Trends and Evolution… — 05:49
11 Books and Sources: Essential Books and Useful Tools for Grids… — 05:11
12 Grid Mistakes: Common Grid Mistakes and How to Avoid… — 07:15
13 Secret Techniques: Our Secret Sauce for Better Design… — 26:08
14 Works Deconstruction: Project Breakdowns, Grids & Composition… — 34:51
15 Working on Project pt.1: Behind the Scenes of This Project… — 31:02
16 Working on Project pt.2: Behind the Scenes of This Project… — 34:03
17 Homework Assignment: Grid & Composition Assignments… — 02:08
18 Working on Project pt.3: Behind the Scenes of This Project (Coming…) — ~30:00
(Hero menyebut "17 lectures" — baris 01–17 berjumlah 17 lecture; baris 00 adalah
Trailer dan baris 18 ditandai "(Coming…)".) Baris lecture punya tombol play video
(preview di platform Signal Press Systems eksternal) — playback TIDAK terverifikasi.

### Demo grid interaktif
Label langkah (verbatim): "Set Up Columns / Choose Gutter / Add Margin". Nilai
default (verbatim): "4-COLUMN GRID / 10 PX GUTTER / 20 PX MARGIN". Demo interaktif:
pengguna mengatur kolom, gutter, dan margin. Pernyataan (verbatim, TEREKAM
TERPOTONG — jangan lengkapi karangan): "GRIDS ARE JUST TOOLS — POWERFUL …but
these tools are…".

### About Project
Teks lengkap, verbatim: "Grids began as the Signal Press Systems project in 2021 and has since
been visited by more than 600,000 designers. It later became part of Design
Education Series, with Season 03 focused on grids, composition, visual tension,
and other key design principles. This website celebrates the release of Season 03
through an experimental and interactive experience, continuing the original Grids
idea: visually showing how grids work and sharing Signal Press Systems experience."

### Empat kartu penawaran
01 "Grids S03: 17 lectures and 4+ hours of content about grids. More About Season"
02 "All Season Pass: Three Signal Press Systems Seasons at a better price. Enroll Now"
03 "Free Education: A community for sharing design experience. Learn for Free"
04 "Creative Web Design Practice: 10 weeks, personalized feedback and live sessions. Enroll Now"
CTA mengarah KELUAR ke https://signalpresssystems.example TIDAK ADA harga di kartu
mana pun — hanya "at a better price" dan "Enroll Now". JANGAN karang harga.

### Footer
Kredit (verbatim): "Idea: Olena Orlenko / Design: Vadim Orlenko /
Typography: OTF Signal Press Systems NG by Signal Press Systems / All rights reserved. ©2026 Signal Press Systems". Tautan:
Instagram (signalpresssystems.example/instagram) dan signalpresssystems.example.

## 8. KOMPONEN & INTERAKSI
- Daftar lecture: indeks interaktif utama; SEMUA baris tampil sekaligus (bukan
  accordion). Hover per elemen ("Grids Hover" — Awwwards); detail efek hover
  tidak tercatat.
- Demo grid: interaktif — tiga kontrol (kolom / gutter / margin), default 4 kolom /
  10 px gutter / 20 px margin. Model kontrol persis dan rentang nilai TIDAK tercatat.
- Pola blok hero hitam-putih: teramati sebagai pola visual (animasi WebGL/GSAP
  menurut Awwwards, tapi perilaku animasi persisnya tidak tercatat).
- "Scroll to Explore": prompt scroll di kiri bawah hero.
- Wordmark "GRIDS S03" tumpang tindih dengan daftar lecture.
- Playback video lecture: TIDAK terverifikasi. Alur pricing/enroll: TIDAK
  terverifikasi (tidak ada tombol Enroll yang diklik; alurnya di signalpresssystems.example).
- Loading state ADA (elemen "Grids Loading" disorot Awwwards) tapi tampilannya
  tidak tercatat. Empty/no-data, error, disabled, filter/sort/search, pagination —
  TIDAK ADA di situs ini.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian di halaman ini. Satu-satunya
alur: klik CTA → keluar ke https://signalpresssystems.example (dan #cta di sana).
Klik tombol play pada baris lecture → preview video di platform Signal Press Systems eksternal
(menurut Fase 0) — TIDAK terverifikasi.

## 10. RESPONSIF
Ukuran viewport observasi dan perilaku tablet/mobile TIDAK tercatat — BELUM
TERVERIFIKASI, jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
TIDAK ADA harga di mana pun di teks homepage — untuk Season 03, All Season Pass,
maupun praktik 10 minggu. Tidak ada form apa pun; tidak ada popup, modal, atau
banner cookie yang tercatat; tidak ada newsletter, langganan, akun/login, keranjang,
atau checkout di halaman ini; tidak ada pagination/load more/infinite scroll; tidak
ada filter/sort/search; tidak ada video player terverifikasi di halaman ini, tidak
ada audio, peta, penampil 3D, atau embed sosial yang tercatat; tidak ada pengalih
bahasa; tidak ada toggle gelap/terang; tidak ada tombol "back to top" yang tercatat.
Tidak ada bio mentor, isi FAQ, atau harga di section enroll yang tercatat di
research file Fase 1 — ketiganya TIDAK dibuat di replika.

## 12. YANG BELUM PASTI
- KONFLIK FASE 0 vs FASE 1: Fase 0 menyebut "bio mentor → preview 'Learn for Free'
  → pricing/enroll (harga ditampilkan di section enroll) → FAQ". Research file
  Fase 1 TIDAK mencatat isi bio mentor, harga, atau isi FAQ apa pun. Spesifikasi
  ini mengikuti Fase 1: ketiganya TIDAK dibuat — jangan dikarang. Perlu observasi
  ulang untuk memastikan apakah section-section itu memang ada di halaman live.
- KONFLIK (observasi live 23 Nov 2026): elemen video trailer halaman Signal Press Systems (signalpresssystems.example) bertuliskan "Unable to play media" — video yang diklaim tidak main di browser cloud Env 1; dicatat apa adanya, BUKAN sebagai "tidak ada video". Perlu observasi ulang di browser lain.
- Tampilan loader ("Grids Loading") — tidak tercatat.
- Judul halaman (title tag) — tidak tercatat.
- Posisi persis lettering vertikal "GRIDS" — tidak tercatat.
- Detail efek hover tiap baris lecture — tidak tercatat.
- Model interaksi persis kontrol demo grid dan rentang nilai tiap kontrol — tidak
  tercatat; hanya label dan nilai default yang tercatat.
- Pernyataan "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" terekam
  terpotong — kelanjutan kalimat tidak tercatat.
- Tampilan dan perilaku tombol play per baris lecture — tidak terverifikasi;
  tujuan tautan play tidak tercatat eksplisit.
- CTA mana yang ke https://signalpresssystems.example dan mana yang ke
  https://signalpresssystems.example — tidak dibedakan per tombol.
- Radius sudut, bayangan, garis pemisah, padding sisi, lebar maksimum, jarak
  antar-section — tidak tercatat dengan angka.
- Layout tablet/mobile — belum terverifikasi.
- Kursus berbayar berbasis akun di signalpresssystems.example — hanya tampilan luarnya yang
  direplikasi; isi kursus tidak bisa direplikasi dari halaman ini.
- Foto/ilustrasi berhak cipta: hero memakai pola blok geometris (bukan foto) —
  pola ini dibangun ulang dengan CSS/JS, bukan disalin.

---

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Intro load: grid piksel hitam-putih full-screen menyusut jadi strip atas | load | Paint pertama grid piksel hitam-putih full-screen, menyusut dalam ~5 detik menjadi strip ~170 px di atas, menampilkan judul raksasa "GRIDS S03" dan daftar lecture ("— Signal Press Systems Season 03. 17 lectures.", "4+ hours on grids and composition."); tidak ada teks preloader yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 2 | Statis setelah intro (tidak ada gerakan kontinu) | auto | Setelah intro selesai, tinggi strip tidak berubah selama 3 detik berikutnya; tidak ada gerakan kontinu yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 3 | Scroll: judul pinned + strip piksel kiri + demo grid pinned maju langkah | scroll | "GRIDS S03" tetap pinned di atas dan ter-clip/terbalik di bawah bar hitam saat konten lewat; strip piksel vertikal fixed di tepi kiri; daftar lecture (00 Trailer sampai 18) scroll lewat, diselingi demo grid 4 kolom pinned yang panjang yang indikator langkahnya maju "Set Up Columns" → "Choose Gutter" saat scroll, menunjukkan "4-COLUMN GRID / 10PX GUTTER / 20PX MARGIN" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 4 | Hover foto wajah ubin hitam-putih: blob putih mengikuti kursor | hover | Hover foto wajah ubin hitam-putih menghasilkan blob organik putih dengan garis grid halus yang mengikuti kursor di atas foto | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 5 | Klik "More About Season": buka tab baru halaman season Signal Press Systems, teks slide/fade-in saat load | klik | Membuka tab baru di https://signalpresssystems.example (halaman season Signal Press Systems, "$170 Grids"), teks meluncur/fade-in saat load; duplikat pertama link dilaporkan "covered" dan tidak bisa diklik, hanya duplikat kedua yang bekerja | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 6 | Video trailer halaman Signal Press Systems | load | Elemen video trailer halaman Signal Press Systems bertuliskan "Unable to play media" — video yang diklaim tidak main di browser ini; dicatat apa adanya, BUKAN sebagai "tidak ada video" | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, cloud browser Env 1) |
| 7 | Hover baris lecture ("Grids Hover") | hover | Hover per elemen tercatat (Awwwards "Grids Hover"); detail efek hover tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap baris lecture dan catat efeknya |
| 8 | Kontrol demo grid via klik (kolom/gutter/margin) | klik | Tiga kontrol (kolom/gutter/margin, default 4 kolom / 10 px gutter / 20 px margin) mengubah tampilan grid; model interaksi persis tiap kontrol tidak tercatat; yang teramati hanya kemajuan langkah via scroll (baris 3) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji tiap kontrol via klik dan catat perilakunya |
| 9 | Langkah "Add Margin" demo grid | scroll | Langkah "Add Margin" dari demo grid tidak teramati saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai langkah "Add Margin" dan catat tampilannya |
| 10 | Playback video lecture / trailer | klik | Tidak ada lecture yang diputar; playback video tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar satu lecture/trailer dan amati playback-nya |
| 11 | Klik "Enroll Now" / "Learn for Free" | klik | Tidak diklik saat observasi (pembelian/sign-up) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik dan amati alur enroll/sign-up |

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Demo grid: bangun sebagai kontrol interaktif nyata (kolom/gutter/margin) dengan
  nilai default 4 kolom / 10 px gutter / 20 px margin.
- CTA keluar: semua CTA menaut ke https://signalpresssystems.example
- Pola blok hero: bangun ulang dengan CSS/JS sebagai pola blok hitam-putih, dan
  catat sebagai pendekatan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section. Buat laporan perbedaan dengan format: No. | Halaman |
Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan |
Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan:
(1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen
hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo
"diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal,
styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-grids03-obys-agency-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-grids03-obys-agency-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-grids03-obys-agency-final.md` — file ini.
4. Replika hasil build: `grids03-Signal Press Systems-agency/index.html`.
