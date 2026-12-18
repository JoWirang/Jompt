# PROMPT FINAL — REPLIKA 1:1 Cinder Press 15 (cinderpress15.example)
# URL: https://cinderpress15.example
# JENIS SITUS: Portofolio (creative developer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch kena
# rate-limit HTTP 429). Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live).
# Catatan: semua hex adalah PERKIRAAN VISUAL dari observasi Fase 0, bukan nilai
# dari stylesheet. Tidak ada nama font yang dipublikasikan situs.
# Catatan Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED — Fase 0 adalah
# sumber utama; di mana keduanya bertentangan, build mengikuti Fase 0.
# Spesifikasi lengkap: replika-stas-bondar-spesifikasi.md. Laporan perbedaan:
# replika-stas-bondar-laporan-beda.md. Replika hasil build:
# stas-bondar/index.html (+ cases.html, contacts.html — kerangka bertanda).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Cinder Press 15 (https://cinderpress15.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Creative Developer" / "Developer" / "Creative" tetap begitu.
  "# 001 Runway" tetap begitu. "Case studies by Cinder Press 15" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di situs ini — tapi
  jangan mengubah apa pun yang tercatat.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "# 001"–"# 005" jangan jadi "01"–"05" atau
  "1"–"5". "hello@cinderpress15.example" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah subhead di hero —
  situs asli TIDAK punya subhead di hero (hanya tiga baris teks + tombol "LET'S TALK"),
  meskipun generation prompt Tole menaruh kalimat galeri di hero. JANGAN tambah
  section Awards/About atau contact block dengan social links — tidak terverifikasi
  live. JANGAN tambah teks footer — tidak ada yang tercatat.
- JANGAN UBAH MODEL INTERAKSI. Halaman Cases aslinya GRID gambar berulang (Fase 0) —
  jangan dibuat kolom yang scroll independen seperti kata studi kasus. Teks hero
  aslinya tampil normal saat diam dan pecah saat scroll — jangan dibekukan dalam
  keadaan pecah; keadaan akhirnya selalu teks normal yang bisa dibaca.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home + Cases +
  Contacts (kerangka bertanda); jangan jadikan satu halaman panjang seperti
  generation prompt Tole, jangan tambah halaman studi kasus yang URL-nya tidak
  tercatat.
- JANGAN PINDAH ELEMEN. Tombol "LET'S TALK" (mailto:hello@cinderpress15.example) adalah
  tautan nav — tetap di nav (dan di hero), bukan isi halaman Contacts.
- JANGAN UBAH BERAT FONT. Display hero aslinya bold seperti dideskripsikan —
  jangan dibuat extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Teks fisika yang pecah saat scroll harus berakhir
  menjadi teks normal yang bisa dibaca ("Creative Developer" / "Developer" /
  "Creative"), sesuai keadaan akhir yang tercatat.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar case berhak cipta — pakai stand-in
  gelap; scene canvas tidak teramati isinya — tampilkan halaman hitam + penanda,
  jangan karang isi scene. Catat pengganti sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Cinder Press 15 — https://cinderpress15.example — Portofolio (creative developer).
Entri galeri: Lapa Ninja, Published 2025-01-03 (Lapa Inspiration #11).
Observasi: Fase 1 (Tole) 22 Nov 2026 (LIVE NOT VERIFIED — fetch 429) + Fase 0
22 Nov 2026, 21:20–21:34 WIB (browser, live).

## 2. PETA SITUS
Multi-page. Homepage https://cinderpress15.example (/). CASES (/cases), CONTACTS
(/contact), tombol "LET'S TALK" (mailto:hello@cinderpress15.example). Nav: HOME, CASES,
CONTACTS, "LET'S TALK" — tanpa dropdown. Tanpa login/paywall.
Konten DINAMIS / BERBASIS CANVAS: homepage scene WebGL ter-render hitam polos di
browser observasi; halaman Cases hitam di awal, grid baru muncul setelah ~15 detik.
Inggris saja. Tema GELAP (hitam, aksen merah/oranye). Tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Canvas hitam pekat #0a0a0a; teks near-white #f2f2f2; teks sekunder #b8b8b8;
aksen merah/oranye #ff3d00 (dipakai hemat: tombol "LET'S TALK" dan detail aksen).
KONFLIK: Tole (studi kasus + Muzli) melaporkan aksen hijau-kuning vivid / hijau
vivid. Build mengikuti Fase 0 (merah/oranye). Semua hex = perkiraan visual.

## 4. TIPOGRAFI
Display bold, oversized, sans-serif ("bold, oversized display typography" —
studi kasus). Tidak ada nama font yang dipublikasikan — jangan karang nama font.
Berat: bold (seperti dideskripsikan), jangan extra-bold. Isi/nav: sans-serif
bersih yang lebih kecil.

## 5. LAYOUT UMUM
Full-bleed dark canvas; scene canvas menutupi homepage; nav minimal; hero
memenuhi viewport (canvas hitam + teks besar + satu tombol); halaman Cases:
heading di atas, grid gambar berulang di bawahnya. Lebar maksimum, padding sisi,
dan jarak antar-section tidak tercatat.

## 6. URUTAN SECTION (per halaman, atas ke bawah)
Homepage: Header/nav → Hero (canvas + "Creative Developer" / "Developer" /
"Creative" + "LET'S TALK", tanpa subhead) → [konten bawah hero tidak terlihat —
kanvas menutupi halaman; hanya penanda] → Footer [tidak terlihat — hanya penanda].
Cases: Header/nav → Heading "Case studies by Cinder Press 15" (tanpa paragraf intro)
→ Grid lima case → Footer [tidak tercatat — hanya penanda].
Contacts: Header/nav → [isi tidak tercatat — halaman tidak dibuka; kerangka
bertanda saja].

## 7. PER SECTION (teks verbatim)
### Header (semua halaman)
Wordmark/logo — bentuk dan teksnya TIDAK TERCATAT (replika memakai teks polos
"Cinder Press 15" sebagai pendekatan, lihat §12). Tautan: HOME (/), CASES (/cases),
CONTACTS (/contact). Tombol: "LET'S TALK" (mailto:hello@cinderpress15.example).
Tidak ada dropdown, pencarian, keranjang/akun, pengalih bahasa, toggle tema.

### Hero (homepage)
Latar: scene gelap bergaya WebGL yang ter-render HITAM POLOS di browser observasi
— ISI SCENE TIDAK TERCATAT, jangan dikarang; replika menampilkan halaman hitam +
teks + penanda. Teks hero: "Creative Developer" / "Developer" / "Creative".
TANPA SUBHEAD. Tombol: "LET'S TALK" (satu-satunya tombol di hero).
Teks fisika (DILAPORKAN studi kasus, tidak terverifikasi live): "The text appears
normal but breaks apart as users scroll" (Matter.js + GSAP) — keadaan akhir yang
bisa dibaca adalah ketiga baris di atas. Simulasi fluida (DILAPORKAN studi kasus):
"a subtle fluid simulation runs beneath the whole site" — tidak terlihat di
browser observasi.

### Konten homepage di bawah hero (DILAPORKAN STUDI KASUS — tidak terverifikasi live)
Hanya penanda di replika, bukan konten. Kutipan verbatim dari studi kasus
Awwwards "Cinder Press 15 '25" dan galeri Lapa:
- Copy galeri: "An award-winning multidisciplinary freelancer that is competent
  in solving tasks of any level: from designing a unique design concept to
  creating advanced animation." — KONFLIK: kalimat ini TIDAK muncul di hero
  live Fase 0.
- Cases: "What began as a standard grid evolved into a playful, interactive
  showcase featuring independently scrolling columns" — KONFLIK dengan grid
  yang diamati Fase 0; build mengikuti Fase 0.
- Awards cube: "Visitors encounter a complex feature: a 3D cube highlighting
  awards. The cube uses CSS 3D transforms and GSAP for animations, reacting to
  scroll and mouse movements."
- Awards (catatan publik): Awwwards Site of the Day (Apr 2022), CSS Design
  Awards Site of the Day (Jun 2023, Portfolio 2.0), GSAP Site of the Week /
  Site of the Month (versi '25).
- About/process: "how can I share not just my work, but also my thought
  process?" dan "a portfolio that does more than display my work — it
  demonstrates my approach to web development through every interaction."
- Penulis: "This is the fifth portfolio I've created for myself… each new folio
  takes longer to complete than the last"; versi '25 memakan "more than a year
  of late nights, iterative design". Design direction oleh Den Potapov. Stack:
  Astro + GSAP + Three.js.
- Versi sebelumnya (Muzli + htmlburger): latar hitam dengan detail hijau-kuning
  vivid, dua mode "casual" (black background with green details) dan "fancy"
  (green background with black interface elements); portrait dengan efek
  pixel-distortion saat hover; falling letters.

### Cases (/cases)
Heading: "Case studies by Cinder Press 15". TANPA PARAGRAF INTRO. Grid gambar
berulang — lima case, dalam urutan ini: "# 001 Runway", "# 002 Depo Studio",
"# 003 Dima Kutsenko", "# 004 Orb Space", "# 005 Bulletproof". Isi tiap gambar
TIDAK TERCATAT — stand-in gelap di replika. Grid muncul setelah ~15 detik di
live (halaman hitam di awal). Apakah kartu menaut ke halaman studi kasus TIDAK
TERCATAT — kartu tidak diberi tautan.

### Contacts (/contact)
Teridentifikasi dari nav; TIDAK DIBUKA saat Fase 0 — tidak ada teks, form, atau
kontak halaman ini yang tercatat. Hanya kerangka + penanda. Satu-satunya kontak
terverifikasi adalah "LET'S TALK" (mailto:hello@cinderpress15.example) di nav.

### Footer
Tidak ada heading kolom atau teks footer yang terlihat di homepage (kanvas
menutupi halaman). Tidak dibangun — hanya penanda.

## 8. KOMPONEN & INTERAKSI
- Nav: tiga tautan teks + tombol "LET'S TALK" (mailto). Tanpa dropdown.
- Hero: canvas hitam + tiga baris teks display + tombol "LET'S TALK". Teks fisika:
  normal saat diam, pecah saat scroll, kembali utuh — DILAPORKAN studi kasus,
  tidak terverifikasi live; di replika efek scatter ringan yang selalu berakhir
  ke teks utuh; statis bila reduced-motion.
- Fluid simulation — DILAPORKAN studi kasus, tidak terverifikasi live; tidak
  dibangun sebagai efek berfungsi.
- Awards cube 3D (CSS 3D + GSAP, scroll + mouse) — DILAPORKAN studi kasus, tidak
  terverifikasi live; tidak dibangun.
- Cases: grid gambar berulang (Fase 0), BUKAN kolom scroll independen (studi
  kasus). Grid tampil langsung di replika (tanpa penundaan 15 detik).
- Pixel-distortion hover + falling letters — dilaporkan untuk VERSI SEBELUMNYA;
  tidak dibangun.
- State komponen (empty/loading/error/hover/aktif): tidak tercatat. Filter/sort/
  search, pagination/load more: tidak tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 19 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Intro layar hitam lalu hero fade/scramble-in | load | URL termuat sekaligus, tetapi paint pertama layar hitam polos tanpa teks preloader atau spinner; hero (grid angka merah, wordmark outline raksasa "Cinder Press 15", pill merah "MENU" dan "LET'S TALK") lalu fade/scramble-in; pada reload berikutnya intro hitam yang sama berulang, dengan heading masih mid-scramble pada +6 detik; nav bisa dipakai begitu pill muncul | ~5 detik layar hitam, lalu ~5 detik fade/scramble-in; nav bisa dipakai ~5–10 detik setelah navigasi; durasi scramble persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 2 | Letter-scramble heading berputar berulang | auto / masuk viewport | Heading menjalankan efek letter-scramble yang berputar berulang — contoh "Building Loopsii for freelancers" tertangkap mid-cycle sebagai "B u i l k h l f s l h t s i i f o r f c o r e y r e h r s", lalu resolve dan scramble lagi saat masuk kembali ke viewport; "Nominee Independent of the Year '25 by Awwwards" dan label "Telegram"/"WhatsApp" scramble dengan cara yang sama | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 3 | Rolling counter grid angka merah | auto | Nilai grid angka merah berubah antar screenshot sementara posisi tetap — nilai kanan atas berputar 950 → 185 → 589/654/719; rolling counter lambat | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 4 | Kolase gambar halftone fade-in di kanan atas | load / rest | Kolase gambar halftone fade-in di kanan atas selama ~10 detik pertama saat diam; pada satu titik menampilkan motif glitch "404" dekoratif | ~10 detik; easing tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 5 | Pill "MENU" dan "LET'S TALK" pinned dan invert warna | scroll | Pill tetap fixed kiri atas sepanjang scroll, membalik warna (merah di hitam → putih di merah) mengikuti section di belakangnya | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 6 | Huruf "Creative Developer" tersebar saat scroll (teks fisika hero) | scroll | Scroll hero pinned yang panjang menyebar huruf-huruf "Creative Developer" ke seluruh viewport (berotasi, melayang terpisah); ini bentuk teramati dari teks fisika yang dilaporkan studi kasus (tampil normal saat diam, pecah saat scroll, lalu kembali utuh) — mekanisme Matter.js + GSAP tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk scroll-nya terverifikasi live, mekanismenya tidak) |
| 7 | Wordmark outline raksasa "Cinder Press 15" bergeser/menskala saat scroll | scroll | Wordmark outline raksasa "Cinder Press 15" bergeser dan berskala mengikuti scroll; saat diam terpotong sebagian di tepi bawah viewport | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 8 | Kolase foto halftone masuk diagonal di kanan atas | scroll | Kolase foto halftone bergeser masuk secara diagonal di kanan atas saat scroll hero pinned | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 9 | Wipe hijau-olive layar penuh | scroll | Setelah hero pinned, wipe hijau-olive layar penuh menutupi viewport | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 10 | Ruangan kubus 3D scroll-driven (awards cube) | scroll | Ruangan kubus 3D yang digerakkan scroll (merah, lalu hitam) berisi panel berulang "Nominee Independent of the Year '25" / "Now building Loopsii" yang dilewati kamera saat scroll; ini bentuk teramati dari awards cube 3D yang dilaporkan studi kasus — reaksi terhadap mouse tidak teramati | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk scroll-nya terverifikasi live, reaksi mouse tidak) |
| 11 | Marquee gambar case | scroll | Marquee gambar case muncul dalam urutan scroll setelah ruangan kubus 3D, sebelum kontak/footer | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 12 | Pill nav "CASES" putih → merah saat hover | hover | Pill nav "CASES" berubah putih → merah saat hover (jelas, instan) | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 13 | "MENU" mengembangkan nav di tempat | klik | Klik "MENU" seketika mengembangkan nav di tempat — pill putih "HOME", "CASES", "CONTACTS" muncul di sampingnya, tanpa panel overlay | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 14 | Transisi cube-flip 3D layar penuh ke /cases | klik | Klik "CASES" bernavigasi ke /cases lewat transisi cube-flip 3D layar penuh; masih mid-flip ~1 detik setelah klik, settle dalam 5 detik | masih mid-flip ~1 detik setelah klik, settle dalam 5 detik; durasi persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 15 | Kolom /cases auto-scroll vertikal (kolom scroll independen) | auto | /cases adalah grid staggered lima kartu (#001 Runway, #002 Depo Studio, #003 Dima Kutsenko, #004 Orb Space, #005 Bulletproof), diduplikasi untuk loop, yang kolomnya auto-scroll vertikal saat diam; ini bentuk teramati dari "independently scrolling columns" yang dilaporkan studi kasus | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026; laporan studi kasus Awwwards — bentuk auto-scroll-nya terverifikasi live) |
| 16 | Wipe "blinds" bar krem vertikal ke halaman case | klik | Klik "Runway" bernavigasi ke /cases/runway di balik wipe "blinds" bar krem vertikal; halaman case settle dalam 5 detik di latar krem dengan label merah tersebar, heading raksasa "Runway" dan foto pesawat, plus link "Visit Live Site" dan footer "Depo Studio Next Project" | halaman case settle dalam 5 detik; durasi persis tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 17 | Hover link footer "Telegram"/"WhatsApp" — tidak ada perubahan terlihat | hover | Hover link footer "Telegram"/"WhatsApp" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026 — ketiadaan perubahan teramati) |
| 18 | Hover kartu case "Runway" di /cases — tidak ada efek hover berbeda | hover | Hover kartu case "Runway" di /cases tidak menunjukkan efek hover yang berbeda; grid terus auto-scroll | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026 — ketiadaan efek teramati) |
| 19 | Elemen video di halaman case Runway tidak main | load | Halaman /cases/runway mengekspos elemen video yang dilaporkan "Unable to play media." [disabled] — video yang tidak main; tidak ada video autoplay di homepage | tidak tercatat | Terverifikasi (sumber: observasi Chrome 23 Nov 2026) |
| 20 | Grid Cases muncul setelah ~15 detik | load | Halaman Cases ter-render hitam di awal; grid gambar baru muncul setelah ~15 detik (klaim Fase 0) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi Chrome 23 Nov 2026 — /cases settle dalam 5 detik setelah transisi cube-flip, tanpa penundaan 15 detik yang teramati) |
| 21 | Simulasi fluida di bawah seluruh situs | auto | Simulasi fluida halus berjalan di bawah permukaan seluruh halaman (klaim studi kasus) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati homepage live dengan WebGL berfungsi dan catat apakah ada simulasi fluida di bawah permukaan halaman |
| 22 | Pixel-distortion hover pada foto portrait + falling letters | hover | Foto portrait hero terdistorsi pixel saat hover; huruf-huruf jatuh (dilaporkan untuk versi sebelumnya) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati foto portrait hero live dan hover-nya, serta apakah ada huruf jatuh; catat apakah efek ini ada di versi live saat ini |
| 23 | Audio via tombol "UNMUTE" | klik | Tombol "UNMUTE" ada di homepage; perilaku audio saat diklik tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "UNMUTE" (dengan izin audio) dan catat apakah audio main, jenisnya, dan kontrolnya |
| 24 | Hasil klik "LET'S TALK", "VISIT LOOPSII", "Open the Loopsii page" | klik | Tujuan/perilaku klik ketiga tautan/tombol ini tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik masing-masing dan catat tujuan (mailto, URL, halaman) serta transisinya |
| 25 | Daftar awards (AWWWARDS SOTD / DEV AWARD, contoh "LOLO | APR '26", "CIRIDAE | FEB '26") | auto / scroll | Entri awards ada di data halaman tetapi tidak pernah terlihat secara visual; gerakan/animasi daftar ini tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage sampai daftar awards terlihat dan catat entri serta animasinya |
| 26 | Halaman case selain Runway (Depo Studio, Dima Kutsenko, Orb Space, Bulletproof) | klik | Isi dan animasi halaman case selain Runway tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tiap halaman case dan catat transisi, layout, dan animasinya |
## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi (nav →
halaman terkait) dan "LET'S TALK" → mailto:hello@cinderpress15.example.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada subhead di hero; tidak ada paragraf intro di halaman Cases; tidak ada
teks footer yang teramati; tidak ada form, kolom pencarian, keranjang, checkout,
popup, modal, banner cookie, newsletter, pengalih bahasa, toggle gelap/terang,
testimonial/quote, atau video/audio/peta di luar scene canvas. Isi halaman
Contacts tidak ada yang tercatat.
PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole
menginstruksikan SATU HALAMAN dengan nav (Work/Cases, Awards, About, Contact),
hero berisi kalimat galeri + portrait pixel-distortion, Cases dengan kolom scroll
independen + "clearly placeholder case titles", awards cube 3D yang berfungsi,
section About, dan contact block dengan social links. Itu instruksi format audit
lama, BUKAN situs asli — replika TIDAK membangunnya. Aturan Moy melarang
menambah/mengubah.

## 12. YANG BELUM PASTI
- KONFLIK AKSEN WARNA: Tole (hijau-kuning vivid / hijau vivid) vs Fase 0
  (merah/oranye) — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK LAYOUT CASES: studi kasus ("independently scrolling columns") vs
  Fase 0 (grid gambar berulang) — build mengikuti Fase 0.

- KONFLIK VIDEO RUNWAY (observasi Chrome 23 Nov 2026): spesifikasi/laporan sebelumnya menyatakan tidak ada video di luar scene canvas; halaman case /cases/runway ternyata mengekspos elemen video yang dilaporkan "Unable to play media." [disabled] — video ada tetapi tidak main. Perlu observasi ulang apakah video itu memang rusak/nonaktif atau hanya gagal di browser observasi.
- KONFLIK GRID CASES ~15 DETIK (observasi Chrome 23 Nov 2026): Fase 0 mencatat grid Cases baru muncul setelah ~15 detik; di Chrome 23 Nov /cases settle dalam 5 detik setelah transisi cube-flip, tanpa penundaan 15 detik yang teramati. Penundaan itu mungkin artefak browser/GPU observasi Fase 0, atau perilaku muat yang berubah; perlu cek ulang live.
- KONFLIK SCRAMBLE PERMANEN (observasi Chrome 23 Nov 2026): heading "Nominee Independent of the Year '25" tetap permanen mid-scramble di accessibility tree bahkan saat terlihat resolve secara visual — scramble tampaknya berjalan terus, bukan animasi sekali jalan yang berakhir di teks final.
- OBSERVASI 23 NOV 2026 (Chrome Jo, cinderpress15.example — menyelesaikan sebagian §12 lama): footer kini teramati — "Drop me a line: Telegram / WhatsApp", "copy: hello@cinderpress15.example", "Social Media: Awwwards / LinkedIn / X | Twitter", "Cinder Press 15 © 2026"; kartu case MENAut ke halaman studi kasus — "Runway" membuka /cases/runway (latar krem, label merah tersebar, heading raksasa "Runway", foto pesawat, link "Visit Live Site", footer "Depo Studio Next Project"); wordmark hero kini teramati sebagai outline raksasa "Cinder Press 15" yang terpotong sebagian di tepi bawah viewport saat diam; kolase kanan atas sempat menampilkan motif glitch "404" dekoratif; awards cube dan kolom Cases independen kini terverifikasi dalam bentuk ruangan kubus 3D scroll-driven dan kolom auto-scroll (lihat §8A baris 10 dan 15). Masih belum teramati: audio "UNMUTE", klik "LET'S TALK"/"VISIT LOOPSII"/"Open the Loopsii page", daftar awards secara visual, halaman case selain Runway, dan durasi/easing persis scramble, cube-flip, dan wipe.
- KONFLIK TEKS HERO: kalimat galeri Tole tidak muncul di hero live Fase 0 —
  mungkin di section lain atau hanya copy galeri; perlu cek ulang live.
- KONFLIK NAV: Tole tidak memverifikasi label nav; Fase 0 memverifikasi
  HOME / CASES / CONTACTS + "LET'S TALK" — build mengikuti Fase 0.
- ISI SCENE CANVAS homepage: ter-render hitam polos — bentuk, warna, gerakan
  tidak tercatat; jangan dikarang.
- KONTEN HOMEPAGE DI BAWAH HERO: tidak terlihat (kanvas menutupi halaman);
  keberadaan awards cube / about-process di homepage live tidak terverifikasi.
- FOOTER: tidak ada teks yang tercatat di kedua sumber.
- HALAMAN CONTACTS (/contact): tidak dibuka — seluruh isinya belum pasti.
- WORDMARK/LOGO header: bentuk dan teksnya tidak tercatat; replika memakai teks
  polos "Cinder Press 15" sebagai pendekatan.
- LOADER/PRELOADER, title tag, perilaku header saat scroll, alignment hero,
  posisi persis tombol "LET'S TALK" di hero: tidak tercatat.
- Isi gambar kelima case; apakah kartu case menaut ke halaman studi kasus (dan
  URL-nya); lebar maksimum, padding sisi, jarak antar-section, radius sudut,
  garis pemisah: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Semua hex: PERKIRAAN VISUAL dari Fase 0, bukan nilai stylesheet. Tidak ada
  nama font yang dipublikasikan situs.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — stand-in gelap, catat
  sebagai perbedaan.
- Versi situs: galeri Lapa mengkurasi versi '25; liputan Muzli/htmlburger
  menggambarkan versi SEBELUMNYA. Spesifikasi dan build mengikuti LIVE SITE
  SAAT INI (22 Nov 2026) sejauh teramati di Fase 0.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: stas-bondar/index.html — nav + hero (canvas hitam + tiga baris teks
  + tombol "LET'S TALK") + penanda untuk scene canvas, konten bawah hero, fluid
  simulation, dan footer.
- Cases: stas-bondar/cases.html — nav + heading "Case studies by Cinder Press 15" +
  grid lima case dengan stand-in gelap + penanda gambar dan footer.
- Contacts: stas-bondar/contacts.html — nav + penanda "[Contacts page content —
  not recorded]" saja; jangan karang isinya.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gelap; catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-stas-bondar-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-stas-bondar-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-stas-bondar-final.md` — file ini.
4. Replika hasil build: `stas-bondar/index.html`, `stas-bondar/cases.html`,
   `stas-bondar/contacts.html`.
