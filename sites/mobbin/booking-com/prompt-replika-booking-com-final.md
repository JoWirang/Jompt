# PROMPT FINAL — REPLIKA 1:1 ridgelinetrails.example (ridgelinetrails.example)
# URL layar Mobbin: https://ridgelinetrails.example
# URL situs live: https://ridgelinetrails.example
# JENIS SITUS: Marketplace / direktori — travel booking (homepage pencarian hotel & akomodasi)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet.
# Spesifikasi lengkap: replika-booking-com-spesifikasi.md. Laporan perbedaan:
# replika-booking-com-laporan-beda.md. Replika hasil build: booking-com/index.html.
# Yang direplikasi adalah SATU LAYAR homepage 1440×900 seperti di capture Mobbin,
# bukan seluruh situs ridgelinetrails.example.
# KONFLIK SUMBER: catatan Tole menyebut layar ini "My Account & Profile"; Fase 0 (browser,
# URL layar yang sama) mengamati homepage pencarian travel. Build mengikuti FASE 0.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang SATU LAYAR
homepage ridgelinetrails.example (https://ridgelinetrails.example) seperti terlihat di capture Mobbin
(https://ridgelinetrails.example 1440×900, desktop
landscape) agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna,
layout, komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Find your next stay" tetap begitu. "Toronto, Canada, Apr 10 — Apr 13,
  2 adults" tetap begitu. "2 adults · 0 children · 1 room" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang teramati di layar ini — jangan
  menambahkan "perbaikan" apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Apr 10 — Apr 13" jangan jadi tanggal lain.
  "2 adults · 0 children · 1 room" jangan diubah angkanya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah banner Black Friday,
  section deals, section Genius, layar My Account & Profile, kartu properti dengan
  harga/review score, atau tombol "I'll reserve" — semua itu hanya ada di catatan
  Tole dari bukti pencarian, TIDAK terlihat di capture Fase 0. JANGAN tambah saran
  destinasi live, countdown, atau photo-picker avatar.
- JANGAN UBAH MODEL INTERAKSI. Search bar aslinya tiga field + tombol "Search" —
  jangan dibuat form yang berfungsi bila perilakunya tidak terverifikasi. Tab kategori
  aslinya enam tab dengan "Stays" aktif — jangan dibuat navigasi yang berfungsi bila
  perilakunya tidak terverifikasi. Kartu destinasi aslinya kartu foto statis —
  jangan ditambah efek hover lift atau zoom yang tidak teramati.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar homepage tetap satu layar; jangan
  jadikan situs multi-halaman, jangan tambah halaman hasil pencarian, halaman properti,
  atau halaman akun yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Strip footer "About ridgelinetrails.example · Terms & conditions · How We Work ·
  Privacy & Cookie Statement · Help Center" tetap di bawah section Browse by property type,
  bukan di tempat lain.
- JANGAN UBAH BERAT FONT. Headline "Find your next stay" bold (teramati) — jangan dibuat
  extra-bold. Judul section bold — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di layar ini —
  jangan menambahkan animasi apa pun.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto destinasi berhak cipta — pakai stand-in
  gradien yang paling mirip nuansanya; catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  JANGAN terapkan "perbaikan" dari audit format lama Tole: JANGAN buat header sticky,
  JANGAN gabungkan tab kategori dengan search form, JANGAN potong modul di atas fold.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
ridgelinetrails.example — https://ridgelinetrails.example — Marketplace / direktori travel booking;
homepage pencarian hotel & akomodasi. Layar Mobbin:
https://ridgelinetrails.example
Observasi: Fase 1 (Tole) 22 Nov 2026 + Fase 0 22 Nov 2026, 21:20–21:22 WIB (browser,
capture Mobbin 1440×900). Live homepage tidak bisa dibuka di sesi Tole (fetch diblokir policy).

## 2. PETA SITUS
Situs ridgelinetrails.example secara keseluruhan multi-halaman, tapi YANG DIREPLIKASI pada pass ini
HANYA SATU LAYAR homepage seperti di capture Mobbin — satu file index.html.
Halaman hasil pencarian, halaman properti ("I'll reserve"), dan layar akun/profil
("My Account & Profile") TIDAK dibangun (isi tidak terverifikasi dari capture ini).
Konten DINAMIS sebagian — tanggal dan pencarian terakhir adalah snapshot observasi
22 Nov 2026. Tidak ada video/audio/peta/3D di layar ini. Bahasa Inggris seperti teramati
("USD" + ikon bendera di top bar). Tema terang (latar putih, header biru gelap).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture, bukan nilai stylesheet)
Header/hero biru gelap #003580 (perkiraan visual); tombol "Search" biru #0071c2
(perkiraan visual) dengan teks putih; latar halaman putih #ffffff (perkiraan visual);
teks utama #1a1a1a (perkiraan visual); teks sekunder #595959 (perkiraan visual);
garis/border kartu #e7e7e7 (perkiraan visual). Foto destinasi berwarna (stand-in gradien
di replika). Kuning/emas Genius dan hijau "free cancellation" yang disebut catatan Tole
TIDAK terlihat di capture — tidak dipakai.

## 4. TIPOGRAFI
Satu keluarga sans-serif bersih di seluruh layar. Nama font TIDAK dipublikasikan — jangan
karang nama font; pakai sans-serif sistem sebagai pengganti terdekat. Headline hero besar
bold putih rata kiri; judul section sedang bold hitam rata kiri; sub-judul regular abu
gelap; label kartu putih bold di atas foto; search bar regular dengan tombol "Search"
putih bold di biru. Radius sudut kecil (search bar ~4px, kartu ~8px — perkiraan visual).

## 5. LAYOUT UMUM
Full-bleed header biru gelap; konten dalam container dengan padding sisi ~24px pada
1440px. Urutan vertikal: top bar → tab kategori → hero pencarian (blok biru gelap) →
"Continue your search" → "Popular destinations" → "Trending destinations" →
"Browse by property type" → strip footer (terpotong di bawah capture). Kartu destinasi
dan property type: grid horizontal, foto memenuhi kartu, label putih di bagian bawah kartu.

## 6. URUTAN SECTION (satu layar, atas ke bawah)
Top bar → Tab kategori → Hero pencarian → "Continue your search" →
"Popular destinations" → "Trending destinations" → "Browse by property type" →
Strip footer (terpotong).

## 7. PER SECTION (teks verbatim)
### Top bar
Kiri: logo "ridgelinetrails.example" (putih, tebal, di biru gelap). Kanan (urutan persis): "USD",
[ikon bendera — negara tidak teridentifikasi], "List your property", "Register", "Sign in"
(tombol outline putih).

### Tab kategori
Enam tab, rata kiri, di dalam header biru gelap (urutan persis): "Stays", "Flights",
"Flight + Hotel", "Car rental", "Attractions", "Airport taxis". Tab aktif: "Stays"
(penanda aktif: garis bawah putih).

### Hero pencarian
Headline: "Find your next stay". Sub-copy: "Search deals on hotels, homes, and much more..."
Search bar — satu bar putih, tiga field + tombol (verbatim):
- "Where are you going?"
- "Check-in date — Check-out date"
- "2 adults · 0 children · 1 room"
- Tombol: "Search" (biru, teks putih)
Tidak ada tombol CTA lain di hero, tidak ada banner promo, tidak ada countdown.

### "Continue your search"
Judul: "Continue your search". Baris pencarian kedua (verbatim):
"Toronto, Canada, Apr 10 — Apr 13, 2 adults".

### "Popular destinations"
Judul: "Popular destinations". Sub-judul: "Travellers love these destinations".
4 kartu foto + label (verbatim): "Toronto, Canada", "New York, United States",
"Los Angeles, United States", "San Francisco, United States".
(Catatan: di capture, label "New York" dan "Los Angeles" sebagian terpotong.)

### "Trending destinations"
Judul: "Trending destinations". Sub-judul: "Most popular choices for travellers from Canada".
3 kartu foto + label (verbatim): "Montreal, Canada", "Toronto, Canada", "Banff, Canada".

### "Browse by property type"
Judul: "Browse by property type". Sub-judul: "Explore stays in Toronto, Canada".
5 kartu + label (verbatim): "Hotels", "Apartments", "Resorts", "Villas", "Cabins".

### Strip footer
Satu baris tautan (verbatim, urutan persis): "About ridgelinetrails.example · Terms & conditions ·
How We Work · Privacy & Cookie Statement · Help Center". Strip TERPOTONG di bawah capture —
footer lengkap tidak teramati, tidak dibangun.

## 8. KOMPONEN & INTERAKSI
- Search bar: tiga field + tombol "Search". Perilaku picker/saran TIDAK terverifikasi dari
  capture statis — tampilkan sebagai teks statis; tombol tidak mengarah ke mana pun.
- Tab kategori: enam tab, "Stays" aktif. Perilaku klik TIDAK terverifikasi — statis.
- Kartu destinasi / property type: kartu foto + label. Perilaku hover/klik TIDAK
  terverifikasi — tidak ada interaksi yang ditambahkan.
- "Continue your search": baris pencarian tersimpan, statis.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Destination field live suggestions | klik | Field destinasi menampilkan saran live ("Popular destinations nearby") saat mengetik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Search form retains last search | load | Form pencarian mempertahankan pencarian terakhir saat dimuat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Deal cards lift | hover | Kartu deal terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Black Friday banner countdown feel | auto | Banner Black Friday memberi kesan hitung mundur | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Profile avatar upload photo-picker | klik | Upload avatar profil membuka pemilih foto | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State: empty/loading/error TIDAK teramati. Tidak ada accordion, carousel, pagination,
  "load more", atau infinite scroll di layar ini. Loader: tidak terverifikasi apakah ada.

## 9. ALUR
Alur pencarian yang tersirat: isi destinasi → pilih tanggal → pilih tamu/kamar →
klik "Search" → (halaman hasil — TIDAK teramati, tidak dibangun). Tidak ada alur lain
yang terverifikasi di layar ini (tidak ada form, keranjang, checkout, atau alur akun).

## 10. RESPONSIF
Diamati hanya di DESKTOP 1440×900. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop. Fallback responsif dasar di replika adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada banner Black Friday, section deals, section Genius, layar My Account & Profile,
kartu properti dengan harga/review score, tombol "I'll reserve", form, kolom pencarian
di top bar, keranjang, checkout, popup, modal, banner cookie, newsletter, video, audio,
peta, penampil 3D, embed, pengalih bahasa yang teramati, atau toggle gelap/terang di
layar ini. Tidak ada footer lengkap — hanya strip tautan yang terpotong.
Perbaikan audit format lama Tole (header sticky, gabung tab dengan search, declutter,
saran destinasi live, hover lift, countdown Black Friday, photo-picker avatar) SENGAJA
tidak diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER — JENIS LAYAR: Tole menyebut layar Mobbin ini "My Account & Profile"
  (side nav, avatar, edit profil); Fase 0 mengamati homepage pencarian travel pada URL
  layar yang sama. Build mengikuti Fase 0. Perlu cek ulang halaman detail Mobbin.
- KONFLIK SUMBER — ISI HOMEPAGE: urutan Tole (search → Black Friday → property type →
  deals → flights/cars → Genius → akun → footer) dari bukti pencarian, bukan live fetch.
  Yang teramati Fase 0: search → Continue your search → Popular destinations →
  Trending destinations → Browse by property type → strip footer. Banner/deals/Genius
  mungkin di bawah fold atau memang tidak ada di layar ini.
- Label kartu terpotong: "New York" dan "Los Angeles" sebagian terpotong di capture;
  label lengkap mengikuti maksud catatan Fase 0 — perlu verifikasi live.
- Strip footer terpotong; footer lengkap, copyright, sosial tidak teramati.
- Detail top bar: negara ikon bendera tidak teridentifikasi; bentuk persis tombol
  "Sign in" dan penanda aktif tab "Stays" tidak tercatat rinci.
- Detail baris "Continue your search" (ikon/tombol/pemisah) tidak tercatat rinci.
- Foto asli tiap kartu tidak dideskripsikan — replika memakai stand-in gradien.
- Perilaku interaksi (date picker, guest picker, saran destinasi, klik tab/kartu, hover)
  tidak terverifikasi — replika statis.
- Semua hex perkiraan visual; nama font tidak dipublikasikan; title tag tidak tercatat;
  perilaku header saat scroll tidak tercatat; layout tablet/mobile belum terverifikasi;
  halaman hasil/properti/akun tidak dibangun; tanggal adalah snapshot 22 Nov 2026;
  live homepage tidak bisa dibuka di sesi Tole (fetch diblokir policy).
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: SATU LAYAR 1440×900 sesuai urutan section di atas (booking-com/index.html).
- Satu file, self-contained (inline CSS+JS). Tidak ada halaman lain pada pass ini.
- Foto berhak cipta: pakai stand-in gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-booking-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-booking-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-booking-com-final.md` — file ini.
4. Replika hasil build: `booking-com/index.html`.
