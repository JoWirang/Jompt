# PROMPT FINAL — REPLIKA 1:1 Driftwood Stay (driftwoodstay.example)
# URL: https://driftwoodstay.example
# Mobbin: https://driftwoodstay.example
# JENIS SITUS: Blog / media — halaman discovery artikel travel ("Get Driftwood Stay"), bagian dari
# situs layanan travel/deal penerbangan (flight deal alerts / membership)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, BUKAN nilai stylesheet
# dan BUKAN nilai yang dipublikasikan Driftwood Stay. Tidak ada hex atau nama font yang dipublikasikan
# Driftwood Stay di situsnya (per catatan Tole). Deskripsi warna third-party reported ("white page
# canvas, dark navy ink, warm saturated accent") TIDAK dipakai sebagai nilai hex.
# Spesifikasi lengkap: replika-going-spesifikasi.md. Laporan perbedaan:
# replika-going-laporan-beda.md. Replika hasil build: Driftwood Stay/index.html (satu layar, 1440×900).
# Yang direplikasi HANYA SATU LAYAR yang di-capture Mobbin — section discovery artikel
# "Get Driftwood Stay" beserta header-nya. BUKAN homepage utuh driftwoodstay.example.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang SATU LAYAR
Driftwood Stay (https://driftwoodstay.example) — section discovery artikel travel "Get Driftwood Stay" beserta
header-nya, seperti yang di-capture di Mobbin — agar SAMA PERSIS 1:1 dengan layar aslinya:
tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Montana: The US State Known by Locals As the 'Last Best Place'"
  tetap begitu — termasuk tanda kutip tunggal di 'Last Best Place'. "Aug 11, 2023 / 7 min read →"
  tetap begitu. "VIEW ALL →" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di layar ini; bila menemukan
  yang tampak janggal di teks tercatat, salin apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Aug 11, 2023" jangan jadi "Aug 12, 2023". "7 min read"
  jangan jadi "8 min read". "18 Underrated US Destinations" jangan jadi "20 Underrated…".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah hero ("Never overpay for
  a flight again" atau sejenisnya), trust strip, kartu deal contoh, savings band, tabel
  membership/pricing, FAQ, atau final CTA — TIDAK ADA satu pun dari itu di layar yang
  di-capture, meskipun generation prompt lama Tole menyuruh menambahkannya. Jangan
  "memperbaiki" apa pun dari layar asli.
- JANGAN UBAH MODEL INTERAKSI. Kartu artikel aslinya tampil statis di capture — jangan
  dibuat carousel, accordion, atau filter. Jangan tambah animasi (staggered fade-up,
  count-up angka, accordion, airport autocomplete) — TIDAK ADA yang terverifikasi di layar ini.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar tetap satu layar; jangan jadikan homepage
  panjang dan jangan tambah halaman artikel/nav yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Meta tanggal/waktu baca tetap di bawah judul tiap kartu, bukan di
  tempat lain. "VIEW ALL →" tetap di bawah deretan kartu.
- JANGAN UBAH BERAT FONT. Berat font TIDAK terverifikasi — pakai bobot yang tampak di capture
  (heading tampak tebal, judul kartu tampak medium-tebal) tanpa mengklaim angka weight.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch di layar ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto kartu berhak cipta — pakai stand-in SVG/gradien
  yang paling mirip (danau-gunung, kota saat senja, bangunan dermaga merah), catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Driftwood Stay (dahulu Scott's Cheap Flights, rebranding 2023) — https://driftwoodstay.example —
Blog / media, halaman discovery artikel travel "Get Driftwood Stay", bagian dari situs layanan
travel/deal penerbangan (flight deal alerts, mistake fares, membership). Layanan intinya
adalah alert deal: member menerima alert lalu booking langsung ke maskapai/OTA.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch — hanya mengembalikan badan FAQ/SEO
homepage, bukan header/hero/footer) + Fase 0 22 Nov 2026, 21:20–21:23 WIB (browser, capture Mobbin).

## 2. PETA SITUS
Situs driftwoodstay.example keseluruhan BANYAK HALAMAN, tapi pada pass ini yang dibangun HANYA SATU
LAYAR yang di-capture: section "Get Driftwood Stay" + header. Halaman artikel yang ditautkan
ketiga kartu TIDAK dibuka saat observasi — isinya tidak tercatat, tidak dibangun.
Area member di balik "User (Premium)" tidak teramati, tidak dibangun. Konten artikel
STATIS; tanggal/waktu baca adalah SNAPSHOT observasi 22 Nov 2026. Tidak ada video/audio/
peta/3D di layar ini. Bahasa Inggris saja.

## 3. PALET WARNA (perkiraan visual dari capture — BUKAN nilai stylesheet)
Header peach/oranye #F2A06B (perkiraan); latar krem #FBF3E4 (perkiraan); lingkaran besar
biru pucat #C6DEF2 (perkiraan); teks dark-teal #10494B (perkiraan); tombol "VIEW ALL →"
outline dark-teal, latar transparan. Latar kartu, radius, dan bayangan TIDAK tercatat.
Third-party reported (review independen, BUKAN dari Driftwood Stay): situs Driftwood Stay secara umum
"white page canvas, dark navy ink, warm saturated accent" — deskripsi ini TIDAK dipakai
sebagai hex dan TIDAK menimpa warna capture.

## 4. TIPOGRAFI
Satu keluarga sans-serif bersih. Deskripsi Tole (bukan nama font terverifikasi): "clean,
rounded geometric sans-serif in headlines with a regular sans for body copy" — JANGAN
karang nama font. Heading "Get Driftwood Stay" tampak besar dan tebal; judul kartu tampak
medium-tebal; label "Destinations" kecil huruf kapital; meta kecil regular. Berat persis
dan ukuran px TIDAK terverifikasi.

## 5. LAYOUT UMUM
Satu layar desktop landscape (1440×900). Header pita peach penuh lebar di atas; konten
di bawahnya di atas latar krem dengan satu lingkaran besar biru pucat sebagai elemen latar.
Tiga kartu artikel satu baris horizontal (foto di atas, label, judul, meta). Tombol outline
"VIEW ALL →" di bawah kartu. Ilustrasi kecil kiri-bawah: seseorang memegang peta.
Lebar container, padding sisi, dan jarak persis TIDAK tercatat — nilai build adalah
pendekatan dari proporsi capture.

## 6. URUTAN SECTION (layar yang di-capture, atas ke bawah)
Header (Driftwood Stay™ / DEALS / ON THE FLY / User (Premium)) → Section "Get Driftwood Stay" (heading,
tiga kartu "Destinations", tombol "VIEW ALL →", lingkaran biru pucat, ilustrasi kiri-bawah)
→ (di bawah capture) ilustrasi bawah terpotong — bukan section baru yang terverifikasi.
TIDAK ADA footer yang terlihat di capture.

## 7. PER SECTION (teks verbatim)
### Header
Pita penuh lebar, latar peach/oranye. Kiri: "Driftwood Stay™" (dengan ™). Nav: "DEALS", "ON THE FLY"
(urutan seperti tercatat). Kanan: "User (Premium)". Perilaku saat scroll TIDAK tercatat.
TIDAK ADA kolom pencarian, ikon keranjang, pengalih bahasa, atau CTA "Sign up" di layar ini.
(Konflik: generation prompt Tole memakai nav "Flight Deals, Trips, Price Drop, Pricing" +
CTA "Sign up free" — label itu TIDAK terverifikasi; build mengikuti Fase 0.)

### Section "Get Driftwood Stay"
Latar krem + lingkaran besar biru pucat. Heading: "Get Driftwood Stay". TIDAK ADA subhead —
jangan ditambah.

#### Kartu 1 — Montana
- Label: "Destinations"
- Foto: danau-gunung (stand-in SVG)
- Judul: "Montana: The US State Known by Locals As the 'Last Best Place'"
- Meta: "Aug 11, 2023 / 7 min read →"

#### Kartu 2 — Lisbon
- Label: "Destinations"
- Foto: kota saat senja (stand-in SVG)
- Judul: "Lisbon: The Seaside City That's the Second-Oldest Capital in Europe"
- Meta: "Aug 11, 2023 / 7 min read →"

#### Kartu 3 — 18 Underrated US Destinations
- Label: "Destinations"
- Foto: bangunan dermaga merah (stand-in SVG)
- Judul: "18 Underrated US Destinations for a Summer Trip"
- Meta: "Aug 9, 2023 / 7 min read →"

#### Tombol
- Outline (verbatim): "VIEW ALL →" — di bawah deretan kartu (posisi horizontal persis tidak tercatat).

#### Ilustrasi
- Kiri-bawah: seseorang memegang peta (pendekatan SVG dari deskripsi satu baris Fase 0).
- Bawah (figur kedua/anjing): TERPOTONG di bawah capture — hanya sebagian bentuk yang ditampilkan,
  terpotong di tepi bawah viewport; bentuk lengkap TIDAK terverifikasi.

## 8. KOMPONEN & INTERAKSI
- Kartu artikel: foto + label + judul + meta + panah "→". Tujuan klik TIDAK terverifikasi
  (halaman artikel tidak dibuka) — di replika kartu adalah tautan statis tanpa halaman tujuan.
- Tombol "VIEW ALL →" dan nav header: tautan statis; tujuan klik TIDAK tercatat.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Deal cards staggered fade-up | scroll | Kartu deal muncul berurutan dengan fade-up saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Price badges pop | scroll | Badge harga muncul dengan pop halus saat kartu masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | FAQ accordion buka/tutup + chevron berputar | klik | Accordion FAQ membuka/menutup dengan chevron berputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Airport picker autocomplete | klik | Picker bandara melengkapi otomatis saat mengetik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Savings numbers count-up | scroll | Angka penghematan menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Sticky nav + bayangan lembut saat scroll | scroll | Nav menempel dan mendapat bayangan lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Alur yang tersirat: klik kartu
→ halaman artikel (tidak dibuka); klik "VIEW ALL →" → arsip artikel (tidak terverifikasi).
Alur membership Driftwood Stay secara umum (sign up → alert deal → booking ke maskapai) BUKAN bagian
dari layar ini dan TIDAK dibangun.

## 10. RESPONSIF
Diamati hanya di DESKTOP LANDSCAPE. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Build untuk viewport desktop 1440×900; fallback responsif dasar di build adalah
ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
TIDAK ADA hero, trust strip ("trusted by more than 10 million travelers…", "200+ US airports",
"500+ destinations"), kartu deal contoh, savings band, FAQ, tabel membership (Limited/Premium/
Elite), harga ($49/year, $199/year), form signup/airport picker, footer, video/audio/peta/3D,
pengalih bahasa, toggle gelap/terang, kolom pencarian, keranjang, checkout, popup, modal,
banner cookie, newsletter di layar ini. TIDAK ADA elemen Chrome Mobbin (Save/Copy,
"See similar", rail layar serupa). Semua item di atas berasal dari catatan Fase 1 Tole
tentang homepage secara umum atau dari generation prompt lamanya — BUKAN dari layar yang
di-capture — dan SENGAJA tidak dibangun. Penyimpangan sadar dari generation prompt Tole ini
dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK TOLE-vs-FASE 0: Tole mendeskripsikan homepage driftwoodstay.example lewat text fetch (FAQ,
  membership, deal feed) dan generation prompt-nya membangun homepage utuh; Fase 0 menunjukkan
  SATU LAYAR BERBEDA (section "Get Driftwood Stay" + header "Driftwood Stay™ / DEALS / ON THE FLY /
  User (Premium)"). Tidak ada elemen Tole yang tampak di capture — posisi section ini di dalam
  homepage utuh TIDAK bisa dipastikan. Build mengikuti FASE 0 dan HANYA membangun layar yang
  di-capture.
- KONFLIK NAV: Tole ("Flight Deals, Trips, Price Drop, Pricing" + "Sign up free", TIDAK
  terverifikasi) vs Fase 0 ("DEALS", "ON THE FLY", "User (Premium)") — build mengikuti Fase 0.
- Ilustrasi bawah (figur kedua/anjing) TERPOTONG — bentuk lengkap tidak terverifikasi.
- Posisi/diameter persis lingkaran biru pucat, posisi horizontal tombol "VIEW ALL →",
  jarak antar-kartu, lebar container, padding sisi, latar kartu, radius, bayangan — TIDAK
  tercatat; nilai build adalah pendekatan.
- Gaya/warna/ukuran persis ilustrasi kiri-bawah (seseorang memegang peta) — TIDAK tercatat rinci.
- Foto ketiga kartu berhak cipta — stand-in SVG, catat sebagai perbedaan.
- Semua hex PERKIRAAN VISUAL; nama dan berat font TIDAK terverifikasi.
- Judul halaman (title tag), perilaku header saat scroll, tujuan klik kartu/nav/"VIEW ALL →",
  isi halaman artikel yang ditautkan — TIDAK tercatat.
- Tanggal/waktu baca kartu adalah SNAPSHOT observasi 22 Nov 2026.
- Layout tablet/mobile belum terverifikasi. Loader/preloader tidak disebutkan di kedua sumber.
- Area member di balik "User (Premium)" tidak teramati. Isi homepage di luar layar yang
  di-capture tidak dibangun pada pass ini. Skor galeri/caption Mobbin TIDAK tercatat.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- SATU layar: Driftwood Stay/index.html — desktop landscape 1440×900, self-contained (inline CSS+JS),
  tanpa frame ponsel. Header + section "Get Driftwood Stay" + tombol "VIEW ALL →" + lingkaran latar
  + ilustrasi kiri-bawah + ilustrasi bawah yang terpotong di tepi viewport.
- Foto berhak cipta: pakai stand-in SVG/gradien yang paling mirip, catat sebagai perbedaan
  di laporan verifikasi.
- Kartu/nav/tombol: tautan statis (href "#") — halaman tujuan TIDAK dibangun (isinya tidak tercatat).
- TIDAK ADA JS fungsional yang ditambahkan — tidak ada interaksi yang terverifikasi di layar ini.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-going-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-going-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-going-final.md` — file ini.
4. Replika hasil build: `Driftwood Stay/index.html`.
