# SPESIFIKASI REPLIKA — Grids (signalpresssystems.example)
# URL: https://signalpresssystems.example
# JENIS SITUS: Company profile / landing page (SATU halaman — halaman jualan kursus video berbayar "Grids — Signal Press Systems Season 03", Studio Lesson Series × Signal Press Systems)
# Tanggal observasi: 22 Nov 2026 (Fase 1, research file Awwwards batch 3, bagian 6)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: (1) ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md bagian "## 6. Grids — 2 Nov 2026" (satu-satunya sumber fakta Fase 1);
# (2) ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md bagian "## 6. Grids" (jenis situs + peta situs + sifat konten).
# PENTING: kursus berbayarnya ada di signalpresssystems.example (di luar halaman ini) — hanya tampilan luar halaman ini yang direplikasi; CTA keluar dicatat apa adanya.
# TIDAK ADA harga yang ditampilkan di homepage — jangan karang harga apa pun.

---

## 1. IDENTITAS
- Nama situs: Grids — Signal Press Systems Season 03 (Grids — Studio Lesson Series Season 03)
- URL: https://signalpresssystems.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang menjual kursus video berbayar "Grids — Signal Press Systems Season 03" (Studio Lesson Series × Signal Press Systems). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat di research file — JANGAN dikarang (lihat section 12).
- Award: Awwwards Site of the Day 2 Nov 2026, SOTD 7.63/10 (tertinggi di set ini); DEV AWARD 7.64/10.
- SOTD breakdown (Design 40% / Usability 30% / Creativity 20% / Content 10%): 7.67 / 7.54 / 7.72 / 7.50.
- DEV breakdown (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive Design, Markup/Meta-data): 7.60 / 8.40 / 7.60 / 7.80 / 7.00 / 7.60.
- Creator: Signal Press Systems PRO, Vadim Orlenko, Olena Orlenko.
- Deskripsi Awwwards: "Grids is an interactive project exploring grids, composition, and key design principles through visual experiments."
- Technologies & tools (Awwwards): Contentful, WebGL, GSAP, Locomotive Scroll.
- Kategori (Awwwards): Culture & Education, Web & Interactive, Experimental, Animation, Clean, Typography, Interaction Design.
- Elemen yang disorot Awwwards: Grids Loading, Grids Hover, Grids Footer.
- Tanggal observasi: 22 Nov 2026.

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Satu halaman panjang: hero → daftar kurikulum lecture (dengan durasi) → demo grid interaktif → About Project → empat kartu penawaran → footer. (Urutan ini mengikuti research file Fase 1; lihat catatan konflik Fase 0 di section 12.)
- Halaman utama (ditiru dulu, dan satu-satunya halaman): Homepage — https://signalpresssystems.example — itu sendiri situsnya.
- Tidak ada halaman lain di domain ini yang tercatat. Tidak ada menu navigasi antar-halaman yang tercatat.
- Tautan eksternal (terverifikasi dari Fase 0): SEMUA CTA (Enroll Now, Learn for Free, More About Season) mengarah KELUAR ke https://signalpresssystems.example (dan #cta di sana). Footer menautkan Instagram (signalpresssystems.example/instagram) dan signalpresssystems.example.
- Tanpa login di halaman ini; kursusnya sendiri (berbayar, berbasis akun) ada di signalpresssystems.example — hanya tampilan luarnya yang bisa direplikasi dari sini.
- Sifat konten: STATIS. Baris lecture punya tombol play video (preview video, di-host di platform Signal Press Systems eksternal) — tapi TIDAK ADA lecture yang diputar saat observasi, jadi playback TIDAK terverifikasi. Tanpa harga/feed live, audio, peta, atau 3D. Bahasa Inggris saja; tanpa toggle gelap/terang (desain hitam di atas putih).

## 3. PALET WARNA (perkiraan visual)
- Hitam: #000000 (palet Awwwards; warna utama — pola blok hero, teks, wordmark)
- Putih: #ffffff (palet Awwwards; latar utama — daftar lecture teks hitam di atas putih)
- Latar off-white / abu pucat di section bawah: perkiraan visual ~#F4F4F2 (perkiraan — nilai pasti tidak tercatat)
- Tidak ada warna aksen lain yang teramati: hitam dan putih saja.
- Semua hex di atas adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Display: sans-serif sangat besar, tebal, hitam — dipakai untuk "GRIDS S03" dan lettering vertikal "GRIDS".
- Isi: sans-serif kecil polos — dipakai untuk daftar lecture dan body.
- Kredit font dari situs live sendiri (di kredit footer): "Typography: OTF Signal Press Systems NG by Signal Press Systems" — nama font ini dinyatakan oleh situs itu sendiri, bukan ditebak.
- Tidak ada nama font lain yang dipublikasikan oleh Awwwards — jangan karang nama font.
- Berat font: display "sangat besar, tebal" (teramati); isi "kecil polos" (teramati). Jangan ubah berat font saat build.
- Radius sudut, bayangan, garis pemisah: tidak tercatat di research file — JANGAN dikarang (lihat section 12).

## 5. LAYOUT UMUM
- Satu halaman panjang, full-bleed (tidak ada container sempit yang tercatat).
- Hero: pola blok geometris hitam-putih di atas; wordmark raksasa "GRIDS S03" tumpang tindih dengan daftar lecture.
- Daftar lecture: teks hitam di atas putih, satu baris per lecture (nomor, judul, durasi).
- Section bawah memakai latar off-white / abu pucat.
- Padding sisi, lebar maksimum, jarak antar-section: tidak tercatat dengan angka di research file — JANGAN dikarang (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, mengikuti urutan research file Fase 1):
1. Header (baris atas)
2. Hero — pola blok geometris hitam-putih + "Scroll to Explore" + wordmark raksasa "GRIDS S03" (tumpang tindih dengan daftar lecture) + lettering vertikal "GRIDS"
3. Lecture index — daftar 00–18 (nomor, judul, durasi)
4. Demo grid interaktif — "Set Up Columns / Choose Gutter / Add Margin"
5. Pernyataan "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…"
6. About Project
7. Empat kartu penawaran (01–04)
8. Footer — kredit + tautan (Instagram, signalpresssystems.example)

## 7. PER SECTION
### 7.1 Loader
- Awwwards menyorot elemen "Grids Loading" — ADA loader di situs ini.
- Tampilan loader TIDAK tercatat di research file (warna latar, bentuk, animasi, teks, persen — semuanya tidak tercatat). JANGAN dikarang. Lihat section 12.

### 7.2 Header (baris atas)
- Kiri: "Studio Lesson Series® × Signal Press Systems" — teks persis, termasuk "®" dan "×".
- Tidak ada menu navigasi, logo lain, tombol CTA, ikon pencarian, atau pengalih bahasa yang tercatat di header.
- Perilaku header saat scroll (fixed/menyusut/hilang): tidak tercatat — JANGAN dikarang.

### 7.3 Hero
- Gambar/pola: pola blok geometris hitam-putih di atas (melintasi bagian atas hero). Bukan foto — pola blok.
- Teks di hero, verbatim:
  - "Grids — Signal Press Systems Season 03. 17 lectures. 4+ hours on grids and composition."
  - "Scroll to Explore" (kiri bawah)
  - Wordmark raksasa: "GRIDS S03" — tumpang tindih dengan daftar lecture.
  - Lettering vertikal: "GRIDS" (posisi persis tidak tercatat — lihat section 12).
- Tombol: TIDAK ADA tombol yang tercatat di hero.

### 7.4 Lecture index (daftar kurikulum)
- Pola per baris: nomor (00–18) + judul + durasi. Semua baris tampil sekaligus (daftar indeks, bukan accordion — tidak ada perilaku buka/tutup yang tercatat).
- Daftar lengkap — SALIN VERBATIM, termasuk "…" di akhir tiap judul dan typo asli:
  - 00 Trailer: About Grids, Season and Contents… — 01:59
  - 01 Introduction: About Grids, Season and Contents… — 03:35
  - 02 Composition pt. 1: Basics of Composition, Form, Format… — 09:50
  - 03 Composition pt. 2: Balance, Hierarchy, Consistency… — 14:52
  - 04 Composition pt. 3: Types of Composition, Rhythm, Contrast… — 13:01
  - 05 Gestalt Principles: Enclosure, Connection, Proximity, Closure… — 12:17
  - 06 Leading Lines: Phychology [sic — dieja "Phychology" di situs, JANGAN diperbaiki] of Grid, Theory of Lines… — 22:46
  - 07 Visual Tension: Theory of Visual Tension with Examples… — 08:12
  - 08 Grid: What Grids Are, How They Work, Layouts… — 10:19
  - 09 Types of Grids: Column, Modular and Other Grid Systems… — 22:16
  - 10 Trends and Inspiration: Grid Systems Masters, Trends and Evolution… — 05:49
  - 11 Books and Sources: Essential Books and Useful Tools for Grids… — 05:11
  - 12 Grid Mistakes: Common Grid Mistakes and How to Avoid… — 07:15
  - 13 Secret Techniques: Our Secret Sauce for Better Design… — 26:08
  - 14 Works Deconstruction: Project Breakdowns, Grids & Composition… — 34:51
  - 15 Working on Project pt.1: Behind the Scenes of This Project… — 31:02
  - 16 Working on Project pt.2: Behind the Scenes of This Project… — 34:03
  - 17 Homework Assignment: Grid & Composition Assignments… — 02:08
  - 18 Working on Project pt.3: Behind the Scenes of This Project (Coming…) — ~30:00
- Catatan hitung: hero menyebut "17 lectures" — baris 01–17 berjumlah 17 lecture; baris 00 adalah Trailer dan baris 18 ditandai "(Coming…)" dengan durasi "~30:00" (perkiraan, dengan "~").
- Baris lecture punya tombol play video (preview video, di-host di platform Signal Press Systems eksternal) menurut Fase 0 — tapi TIDAK ADA lecture yang diputar saat observasi, jadi tampilan dan perilaku play TIDAK terverifikasi.
- Daftar lecture adalah indeks interaktif utama (hover per elemen "Grids Hover" Awwwards). Detail perilaku hover (apa yang berubah saat hover) TIDAK tercatat — JANGAN dikarang.

### 7.5 Demo grid interaktif
- Label langkah (verbatim, dari teks halaman): "Set Up Columns / Choose Gutter / Add Margin"
- Nilai default yang ditampilkan (verbatim): "4-COLUMN GRID / 10 PX GUTTER / 20 PX MARGIN"
- Demo ini interaktif: pengguna dapat mengatur kolom, gutter, dan margin (tiga kontrol sesuai tiga label langkah). Rentang nilai yang tersedia di tiap kontrol TIDAK tercatat — JANGAN dikarang; build memakai nilai default yang tercatat dan pilihan yang masuk akal di sekitarnya (lihat laporan verifikasi).
- Pernyataan (verbatim, dari teks halaman): "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" — kalimat ini TEREKAM TERPOTONG di research file; kelanjutannya tidak tercatat. Tulis persis seperti ini, jangan lengkapi karangan.

### 7.6 About Project
- Teks lengkap, verbatim:
  "Grids began as the Signal Press Systems project in 2021 and has since been visited by more than 600,000 designers. It later became part of Studio Lesson Series, with Season 03 focused on grids, composition, visual tension, and other key design principles. This website celebrates the release of Season 03 through an experimental and interactive experience, continuing the original Grids idea: visually showing how grids work and sharing Signal Press Systems experience."
- Judul section persis ("About Project") berasal dari struktur research file — teks di atas adalah isi section tersebut.
- Angka: "2021", "more than 600,000 designers" — jangan diubah.

### 7.7 Empat kartu penawaran
- Pola per kartu: nomor (01–04) + judul + deskripsi singkat + teks CTA.
- Kartu 01 — "Grids S03: 17 lectures and 4+ hours of content about grids. More About Season"
- Kartu 02 — "All Season Pass: Three Signal Press Systems Seasons at a better price. Enroll Now"
- Kartu 03 — "Free Education: A community for sharing design experience. Learn for Free"
- Kartu 04 — "Creative Web Design Practice: 10 weeks, personalized feedback and live sessions. Enroll Now"
- CTA mengarah KELUAR ke https://signalpresssystems.example (dan #cta di sana) — lihat section 2.
- TIDAK ADA harga yang ditampilkan di kartu mana pun — hanya "at a better price" dan tombol "Enroll Now". JANGAN karang harga.

### 7.8 Footer
- Kredit (verbatim, dari research file):
  "Idea: Olena Orlenko / Design: Vadim Orlenko / Typography: OTF Signal Press Systems NG by Signal Press Systems / All rights reserved. ©2026 Signal Press Systems"
- Tautan footer (dari Fase 0): Instagram (signalpresssystems.example/instagram) dan signalpresssystems.example.
- Teks "All rights reserved. ©2026 Signal Press Systems" adalah bagian dari kredit footer — jangan dipindah ke tempat lain.
- Tidak ada teks footer lain yang tercatat (tidak ada alamat, email, telepon, newsletter).

## 8. KOMPONEN & INTERAKSI
- Daftar lecture: indeks interaktif utama; SEMUA baris tampil sekaligus (bukan accordion). Hover per elemen ("Grids Hover" — Awwwards). Detail efek hover tidak tercatat.
- Demo grid: interaktif — tiga kontrol (kolom / gutter / margin) dengan nilai default 4 kolom / 10 px gutter / 20 px margin. Model interaksi persis tiap kontrol (slider? tombol +/-? klik angka?) TIDAK tercatat — JANGAN dikarang; build memakai kontrol sederhana yang mengubah tampilan grid sesuai nilai yang dipilih.
- Pola blok hero hitam-putih: teramati sebagai pola visual (animasi WebGL/GSAP menurut Awwwards, tapi perilaku animasi persisnya tidak tercatat).
- "Scroll to Explore": prompt scroll di kiri bawah hero.
- Wordmark "GRIDS S03" tumpang tindih dengan daftar lecture (overlap, bukan di atas daftar secara terpisah).
- Lettering vertikal "GRIDS": teramati; posisi persis tidak tercatat.
- Playback video lecture: TIDAK terverifikasi (tidak ada lecture yang diputar).
- Alur pricing/enroll: TIDAK terverifikasi (tidak ada tombol Enroll yang diklik; alurnya ada di signalpresssystems.example, di luar halaman ini).
- State komponen: loading state ADA (elemen "Grids Loading" disorot Awwwards) tapi tampilannya tidak tercatat. Empty/no-data state, error state, disabled state: tidak ada di situs ini (tidak tercatat). Filter/sort/search: tidak ada. Pagination/load more/infinite scroll: tidak ada.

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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman ini.
- Satu-satunya alur: klik CTA (Enroll Now / Learn for Free / More About Season) → keluar ke https://signalpresssystems.example (dan #cta di sana). Alur setelah keluar dari halaman ini TIDAK terverifikasi (kursus berbayar berbasis akun di signalpresssystems.example).
- Klik tombol play pada baris lecture → preview video di platform Signal Press Systems eksternal (menurut Fase 0) — TIDAK terverifikasi (tidak ada lecture yang diputar).
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Research file tidak mencatat ukuran viewport observasi maupun perilaku tablet/mobile.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA harga di mana pun di teks homepage — untuk Season 03, All Season Pass, maupun praktik 10 minggu. Hanya "at a better price" dan tombol "Enroll Now".
- Tidak ada form apa pun di homepage (tidak ada form kontak, pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner cookie yang tercatat.
- Tidak ada newsletter, langganan, akun/login, keranjang, atau checkout di halaman ini.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search.
- Tidak ada video player yang terverifikasi di halaman ini (preview video di-host eksternal), tidak ada audio, peta, penampil 3D, atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle gelap/terang.
- Tidak ada tombol "back to top" yang tercatat.
- Tidak ada bio mentor, isi FAQ, atau harga di section enroll yang tercatat di research file Fase 1 (lihat konflik di section 12) — karena tidak tercatat, ketiganya TIDAK dibuat di replika.

## 12. YANG BELUM PASTI
- KONFLIK FASE 0 vs FASE 1 (paling penting): Fase 0 menyebut urutan halaman "hero → daftar kurikulum 17 lecture (dengan durasi) → bio mentor → preview 'Learn for Free' → pricing/enroll (harga ditampilkan di section enroll) → FAQ → footer". Research file Fase 1 TIDAK mencatat: (a) isi bio mentor apa pun, (b) harga apa pun di section enroll, (c) isi FAQ apa pun, (d) section "preview Learn for Free" sebagai section terpisah. Spesifikasi ini mengikuti research file Fase 1: bio mentor, FAQ, dan harga TIDAK dibuat — jangan dikarang. Perlu observasi ulang untuk memastikan apakah section-section itu memang ada di halaman live dan apa isinya.
- KONFLIK (observasi live 23 Nov 2026): elemen video trailer halaman Signal Press Systems (signalpresssystems.example) bertuliskan "Unable to play media" — video yang diklaim tidak main di browser cloud Env 1; dicatat apa adanya, BUKAN sebagai "tidak ada video". Perlu observasi ulang di browser lain untuk memastikan apakah video memang bisa diputar.
- Tampilan loader ("Grids Loading" disorot Awwwards) — tidak tercatat: warna latar, bentuk, animasi, teks, persen. Perlu observasi ulang.
- Judul halaman (title tag) — tidak tercatat.
- Posisi persis lettering vertikal "GRIDS" — tidak tercatat.
- Detail efek hover tiap baris lecture ("Grids Hover") — tidak tercatat (apa yang berubah saat hover).
- Model interaksi persis kontrol demo grid (slider/tombol/klik angka) dan rentang nilai tiap kontrol — tidak tercatat; hanya label dan nilai default yang tercatat.
- Pernyataan "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" terekam terpotong — kelanjutan kalimat tidak tercatat.
- Tampilan dan perilaku tombol play per baris lecture — tidak terverifikasi (tidak ada lecture yang diputar); tujuan tautan play tidak tercatat secara eksplisit.
- CTA mana yang mengarah ke https://signalpresssystems.example dan mana yang ke https://signalpresssystems.example — Fase 0 menyebut keduanya tanpa membedakan per tombol.
- Radius sudut, bayangan, garis pemisah, padding sisi, lebar maksimum, jarak antar-section — tidak tercatat dengan angka.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: kursus berbayar berbasis akun di signalpresssystems.example — hanya tampilan luarnya yang direplikasi; isi kursus tidak bisa direplikasi dari halaman ini.
- Konten dinamis: tidak ada (konten statis; tanpa harga/feed live).
- Foto/ilustrasi berhak cipta: hero memakai pola blok geometris (bukan foto) — pola ini dibangun ulang dengan CSS/JS, bukan disalin; tidak ada foto lain yang tercatat di halaman ini.
