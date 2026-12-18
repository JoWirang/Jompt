# PROMPT FINAL — REPLIKA 1:1 Monolith Atelier Two (monolithateliertwo.example)
# URL: https://monolithateliertwo.example
# JENIS SITUS: Portofolio — design engineer
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada hex atau
# nama font yang dipublikasikan oleh galeri maupun situs live.
# Spesifikasi lengkap: replika-david-ukauwa-spesifikasi.md. Laporan perbedaan:
# replika-david-ukauwa-laporan-beda.md. Replika hasil build:
# david-ukauwa/index.html (+ work.html, work-grip.html).
# Entri galeri Lapa Ninja mengkurasi situs ini dengan deskripsi era galeri (2025-02-18);
# replika ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan deskripsi galeri.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Monolith Atelier Two (https://monolithateliertwo.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "I design products you feel something about," tetap begitu
  (termasuk koma). "Aug 2023 to present" tetap begitu. "Grip (grip.events)" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation "Grip Web Networking…" dipertahankan apa
  adanya — jangan dilengkapi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "591 contributions in the last year" jangan diubah.
  "2023 to now" jangan jadi "2023–present".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero;
  JANGAN tambah section film/fotografi (deskripsi galeri menyebut "Film Maker.
  Photographer" tapi live site saat ini tidak menampilkannya); JANGAN beri caption pada
  shot Dribbble; JANGAN tambah contact block placeholder — footer/kontak yang dibangun
  adalah yang terverifikasi di Fase 0.
- JANGAN UBAH MODEL INTERAKSI. H1 hero adalah animasi typewriter yang BERAKHIR pada teks
  lengkap — jangan bekukan teks sebagian. Game Pong adalah permainan yang bisa dimainkan
  (tombol "PLAY") — jangan dibuat animasi pasif. Widget GitHub/Spotify adalah snapshot,
  bukan live — jangan klaim live.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + indeks /work +
  case study /work/grip; jangan jadikan satu halaman panjang, jangan tambah halaman case
  study yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Paragraf About tetap di section About; meta Grip tetap di halaman
  case study Grip.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat pasti — pakai berat normal/medium yang
  teramati secara umum, jangan extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Typewriter harus berakhir menjadi teks lengkap yang
  bisa dibaca.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Video hero proyek, shot Dribbble, dan gambar tanda
  tangan berhak cipta — pakai stand-in gradien/SVG yang paling mirip; catat sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Konflik Tole-vs-Fase 0:
  build mengikuti FASE 0.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Monolith Atelier Two — https://monolithateliertwo.example — Portofolio (design engineer).
Live site saat ini menampilkan "Monolith Atelier Two · Design Engineer"; judul era galeri
("Product designer. Film Maker. Photographer.") sudah tidak dipakai.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://monolithateliertwo.example (section Work, About, Contact
sebagai anchor). Indeks work /work ("All work / projects", 8 proyek). Case study di
bawah /work/<slug>; yang dibangun: /work/grip. "Read my book" → https://monolithateliertwo.example
(eksternal). "Ask Jinx" — tombol asisten AI (perilaku tidak teramati). Tanpa login/paywall.
Konten STATIS + widget LIVE/dinamis (Pong, GitHub, Spotify, Dribbble) — nilai widget
adalah snapshot 22 Nov 2026, bukan live. Inggris saja. Tema TERANG, tanpa toggle.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar putih #ffffff; teks utama near-black #111111; teks sekunder abu muted #6b6b6b;
garis pemisah #e5e5e5. Warna lain hanya di dalam gambar proyek. Tidak ada hex yang
dipublikasikan; semua hex di atas perkiraan visual.

## 4. TIPOGRAFI
Modern sans-serif (NAMA FONT TIDAK DIPUBLIKASIKAN — jangan karang nama font; pakai
system sans-serif stack). Hierarki: judul besar percaya diri (nama + H1 hero), heading
section medium, label metadata kecil dan polos. Berat font tidak tercatat pasti — jangan
klaim berat tertentu. Tanda tangan tulisan tangan di bawah teks About.

## 5. LAYOUT UMUM
Single column terpusat, ritme vertikal lega. Urutan: work → about → building in the
open (GitHub) → where I've been → awards → services (+ Dribbble) → footer. Kartu proyek:
logo + pitch + metadata + area video hero/still. Daftar karier/penghargaan: list polos.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (typewriter) → Game Pong → Latest work / projects (5 kartu +
"See all work →") → About → Building in the open (GitHub) → Where I've been →
Awards I've picked up along the way → I've got your back with… (Dribbble + layanan) →
Spotify "Last played" → Footer/contact (satu kolom).
(Posisi Pong dan Spotify adalah pendekatan — posisi persis tidak tercatat, lihat §12.)
Indeks /work: header → "All work / projects" (8 proyek) → footer.
/work/grip: header → H1 + paragraf pertama + meta + "Read aloud" → Overview /
The Challenge / Approach / The Tools / Outcome → footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: "Monolith Atelier Two · Design Engineer". Menu: Work, About, Contact. Lainnya:
"Read my book" (eksternal monolithateliertwo.example), "Ask Jinx" (tombol asisten AI).

### Hero
H1 (typewriter, berakhir pada teks lengkap): "I design products you feel something about,"
Subhead: "I'm Monolith Atelier Two — a design engineer who thrives where design meets code. Currently designing at Grip and building Genie Studio, while making the web a more delightful place."
TIDAK ADA tombol CTA di hero.

### Game Pong
Game Pong yang bisa dimainkan, tombol "PLAY", not musik 8-bit. Perilaku not musik
TIDAK terverifikasi — hanya labelnya yang ditampilkan.

### Latest work / projects
- Grip — "Making business relationships happen at the world's biggest events." — "Product Design · Mobile · Design Systems, 2023 to now" — "Grip mobile app and organiser dashboard, Meeting scheduler, Native integrations wizard"
- Genie Studio — "Visuals true to your brand, without starting from scratch." — "Co-founder · Product · Design · Front-end, 2025 to now" — "Making a wish, Select an Area, Styles from a brand guideline"
- Grain — "Turning everyday conversations into insight teams can act on." — "Design Strategy · UX · Visual, 2023" — "Automated insights, Deal & coaching view"
- SalonCentric — "A digital home for the professionals behind the chair." — "UX · Research · Visual, 2021" — "L'Oréal · SalonCentric"
- California Pizza Kitchen — "Bottling California sunshine into a brand refresh." — "UX · Visual Design, 2020"
- "See all work →" → indeks /work.

### About
"A design engineer with a deep passion for blending design and code, I've spent 10 years across agencies, startups, and product teams — building web experiences, design systems, and products people love. Along the way, I've led design teams, engineered interfaces for major brands, and shipped products used by millions."
KONFLIK: Tole merekam blok About berbeda ("Hello, I'm Monolith Atelier Two. Thanks for stopping by." + 4 paragraf + "Cheers, Monolith Atelier Two" + "Design Engineer · Manchester, UK") — build mengikuti Fase 0; lihat §12.

### Building in the open (GitHub)
"…and I build in the open, too." — "591 contributions in the last year · davee02" —
label bulan: "Jul Aug Sep Oct Nov Dec Jan Feb Mar Apr May Jun". Snapshot 22 Nov 2026,
bukan live. KONFLIK USERNAME: Tole "@monolithateliertwo" vs Fase 0 "davee02" — build mengikuti Fase 0.

### Where I've been
"Genie Studio — Co-Founder & Product Designer — 2025 to now" / "Grip — Senior Design Engineer — 2023 to now" / "Grain — Product Designer — 2022 to 2023" / "PingPong — Product Designer — 2020 to 2022" / "YML — Product Designer — 2019 to 2020" / "Hotels.ng — Designer — 2017 to 2018"

### Awards I've picked up along the way
"Honorable Mention — Awwwards · Genie Studio — Oct 2025" / "Honorable Mention — Awwwards · Monolith Atelier Two of Design — Oct 2024" / "Site of the Day — CSS Winner — Oct 2024" / "Website of the Day — CSS Design Awards — Oct 2024" / "Innovation Design Award — CSS Design Awards Community — Sep 2024"

### I've got your back with…
"Craft that makes products feel considered, from the first pixel to the shipped code."
Grid sembilan shot Dribbble (tanpa caption; stand-in di replika), lalu layanan:
"Product design", "Websites / Apps", "Design systems", "Prototyping", "Motion",
"Front-end", "Figma", "Brand & identity", "Storytelling".

### Spotify "Last played"
Widget 5 lagu terakhir. JUDUL LAGU TIDAK TERCATAT — jangan dikarang; pakai penanda.
Snapshot 22 Nov 2026, bukan live.

### Footer / contact (satu kolom)
"Monolith Atelier Two — Design Engineer" (navigasi, email hello@monolithateliertwo.example, sosial
GitHub, LinkedIn, X, Dribbble, Spotify, YouTube), "© 2026 Monolith Atelier Two. All rights reserved."
(Tole tidak menemukan footer di text fetch — keterbatasan fetch, bukan ketiadaan; Fase 0
memverifikasinya. URL persis profil sosial tidak tercatat — pakai "#" dengan penanda.)

### Indeks /work
"All work / projects" — 8 proyek: Grip, Genie Studio, Grain, SalonCentric, Inter V,
California Pizza Kitchen, Albertsons, A11y. Pitch/metadata Inter V, Albertsons, A11y
TIDAK tercatat (penanda).

### Case study Grip (/work/grip)
H1: "Making business relationships happen at the world's biggest events."
Paragraf pertama: "Grip is an AI-powered event platform for trade shows, conferences, and confex events: it matches the people who should meet, then helps them actually meet. I joined as Senior Product Designer in August 2023 and designed the design systems behind four of its products: Grip Manage, Grip Engage, the Grip mobile app and Grip Web Networking…"
Meta: Role "Sole designer"; Company "Grip (grip.events)"; Scope "Design systems across 4 products"; Timeline "Aug 2023 to present".
Section: Overview / The Challenge / Approach / The Tools / Outcome — ISI TIDAK TERCATAT (penanda).
Tombol: "Read aloud".

## 8. KOMPONEN & INTERAKSI
- H1 hero typewriter → berakhir pada teks lengkap.
- Pong: game yang bisa dimainkan (PLAY memulai; paddle digerakkan pengguna). Skor/aturan
  menang-kalah tidak tercatat — pakai aturan Pong standar sederhana.
- GitHub: grafik kontribusi + jumlah + label bulan; snapshot, bukan live.
- Spotify "Last played": 5 baris penanda; snapshot, bukan live.
- Dribbble: grid 9 gambar (stand-in). Kartu proyek: logo + pitch + metadata + video
  hero/still (stand-in di replika; video asli hero.mp4 berhak cipta).
- "See all work →": tautan ke /work. "Read my book": tautan eksternal monolithateliertwo.example.
- "Ask Jinx": tombol statis + penanda (perilaku AI tidak teramati — jangan dikarang).
- "Read aloud": tombol membacakan teks case study yang tampil.
- Tanda tangan: gambar tulisan tangan di bawah About (stand-in teks di replika).
- State empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 8 gerakan/elemen.

Catatan observasi 23 Nov 2026 (Fase 2 batch 34, cloud browser Environment 2): load menampilkan halaman abu terang kosong dengan garis vertikal tipis di tengah; hero terketik penuh sekitar 10 detik setelah load; setelah pengetikan selesai tidak ada gerakan kontinu (dua screenshot 5 detik identik). Tidak ada kontradiksi yang teramati live; counter "7,329TH VISITOR" ada di halaman tapi tidak terlihat di viewport.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Typewriter H1 hero | auto | Teks "I design products you feel something about," muncul huruf demi huruf; baris pertama terketik setelah 5 detik, hero penuh ("…feel something about," / "Then I build them.") dan kolase terlihat setelah sekitar 10 detik; berakhir pada teks lengkap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; observasi live 23 Nov 2026 batch 34) |
| 2 | Keadaan load: halaman abu terang kosong + garis vertikal tipis | load | Halaman abu terang kosong hanya dengan garis vertikal tipis di tengah — tanpa logo, teks atau counter — sebelum hero mulai terketik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 3 | Game Pong dimainkan pengguna | klik | Klik "Play" memulai Pong di bawah: "PONG · MOVE YOUR CURSOR TO PLAY", "YOU 0 · CPU 0", tombol "Pause", bola dan paddle; setelah 5 detik bola sudah bergerak dan paddle kiri mengikuti tinggi kursor; skor tetap 0–0; skor dan aturan menang-kalah tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; observasi live 23 Nov 2026 batch 34) |
| 4 | Keadaan diam setelah intro — tanpa gerakan kontinu | auto | Setelah pengetikan hero selesai, dua screenshot 5 detik identik — TIDAK ada gerakan kontinu lebih lanjut (tanpa video autoplay, marquee, drift, counter, atau rotasi) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 5 | Oval gelap kecil dengan glow biru di tepi kanan atas (statis) | auto | Oval gelap kecil dengan glow biru, terpotong di tepi kanan atas, muncul di setiap screenshot dan tidak bergerak | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 6 | Sidebar kiri pinned saat scroll; scroll normal tanpa parallax/scroll-jacking | scroll | Navigasi sidebar kiri tetap pinned; konten scroll normal ke "Latest work"; tanpa scroll-jacking atau parallax | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 7 | Hover "Work" di nav kiri | hover | "Work" di nav kiri berubah dari abu ke hitam/tebal saat hover | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 batch 34) |
| 8 | Video hero proyek autoplay muted loop, pause di luar layar | auto | Video hero (Grain, SalonCentric: hero.mp4) terputar muted dan berulang, berhenti saat di luar layar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Hover lift kartu proyek | hover | Kartu proyek terangkat halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Reveal tiap section saat scroll | scroll | Section muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Grafik kontribusi GitHub muncul sel demi sel | scroll | Sel grafik kontribusi muncul satu per satu | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Tanda tangan menggambar masuk (draw-in) | scroll | Gambar tanda tangan tergambar masuk secara halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Counter pengunjung "7,329TH VISITOR" | auto | Counter "7,329TH VISITOR" ada di halaman tapi tidak terlihat di viewport saat observasi; perilaku/animasi counter tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke posisi counter dan amati apakah angkanya berubah/beranimasi |
| 14 | "Ask Jinx", "Read my book", "Listen to my album" | klik | Perilaku/animasi ketiga elemen ini tidak teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik masing-masing dan amati apa yang terjadi |
| 15 | Halaman work individual, Copy email, footer | klik/scroll | Perilaku/animasi di halaman work individual, tombol Copy email, dan footer tidak teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman work individual, klik Copy email, dan scroll ke footer |

## 9. ALUR
Tidak ada form/keranjang/checkout/pencarian. Alur hanya navigasi (nav → anchor/halaman;
"See all work →" → /work; kartu → /work/<slug>; "Read my book" → eksternal;
"Ask Jinx" → asisten AI, perilaku tidak teramati; "PLAY" → Pong dimulai;
"Read aloud" → case study dibacakan).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback responsif dasar di replika adalah asumsi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada form, kolom pencarian, keranjang, checkout,
popup, modal, banner cookie, newsletter; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada video latar, peta, atau 3D; tidak ada testimonial/quote; tidak
ada film/fotografi di live site saat ini; tidak ada login/paywall.
Penyimpangan sadar dari generation prompt format lama Tole (single-page, tambah contact
block placeholder, tambah strip film/fotografi, beri caption Dribbble) SENGAJA tidak
diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK USERNAME GITHUB: "@monolithateliertwo" (Tole) vs "davee02" (Fase 0) — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK TEKS ABOUT: paragraf Fase 0 vs blok About Tole — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK ARSITEKTUR: Tole single-page vs Fase 0 multi-page — build mengikuti Fase 0.
- KONFLIK FOOTER: Tole tidak menemukan footer di fetch vs Fase 0 memverifikasinya — build mengikuti Fase 0.
- KONFLIK ROLE GRIP: "Senior Design Engineer" vs "Senior Product Designer" — keduanya dicatat apa adanya.
- Posisi persis widget Pong dan Spotify — tidak tercatat (penempatan di replika adalah pendekatan).
- Judul 5 lagu Spotify, perilaku not musik 8-bit, skor/aturan Pong — tidak tercatat.
- Isi 5 section case study Grip; pitch/metadata Inter V, Albertsons, A11y; isi 7 halaman case study lain — tidak tercatat, tidak dibangun.
- URL persis profil sosial dan profil GitHub; perilaku "Ask Jinx"; perilaku header saat scroll; loader/preloader; title tag — tidak tercatat.
- Semua hex adalah perkiraan visual; nama font tidak dipublikasikan.
- Layout tablet/mobile — belum terverifikasi. Widget GitHub/Spotify — snapshot 22 Nov 2026.
- Foto/gambar/video berhak cipta: stand-in gradien/SVG, catat sebagai perbedaan.
- Copy era galeri Lapa Ninja — bukan copy live site; dicatat saja, tidak dibangun.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: david-ukauwa/index.html (hero typewriter + Pong + 5 kartu work + About +
  GitHub + karier + awards + layanan/Dribbble + Spotify + footer).
- Indeks /work: david-ukauwa/work.html (8 proyek; pitch hanya untuk 5 yang tercatat).
- Case study Grip: david-ukauwa/work-grip.html (H1 + paragraf pertama + meta + "Read aloud" +
  5 nama section + penanda isi).
- Halaman case study lain: TIDAK dibangun pada pass ini (isi tidak tercatat).
- Halaman login/signup: TIDAK ADA (tanpa login/paywall).
- Teknologi: HTML + CSS + JS, self-contained, inline CSS+JS. Navigasi antar-halaman berfungsi.
- Foto/video berhak cipta: stand-in gradien/SVG, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-david-ukauwa-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-david-ukauwa-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-david-ukauwa-final.md` — file ini.
4. Replika hasil build: `david-ukauwa/index.html`, `david-ukauwa/work.html`,
   `david-ukauwa/work-grip.html`.
