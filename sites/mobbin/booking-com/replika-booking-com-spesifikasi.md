# SPESIFIKASI REPLIKA — ridgelinetrails.example (ridgelinetrails.example)
# URL layar Mobbin: https://ridgelinetrails.example
# URL situs live: https://ridgelinetrails.example
# JENIS SITUS: Marketplace / direktori — travel booking (homepage pencarian hotel & akomodasi)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch Mobbin detail page + bukti pencarian pihak ketiga;
# live homepage ridgelinetrails.example TIDAK bisa dibuka — fetch diblokir policy, tidak di-retry).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin 1440×900 desktop landscape).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Mobbin, bukan nilai
# dari stylesheet ridgelinetrails.example. Tidak ada hex atau nama font yang dipublikasikan ridgelinetrails.example
# di materi yang teramati. Tidak ada hex/nama font "third-party reported" yang dipakai di sini —
# warna hanya dideskripsikan + perkiraan visual.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/24-booking-com/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian 4).
# KONFLIK SUMBER YANG MENENTUKAN: catatan Tole menyebut layar Mobbin ini "My Account & Profile"
# (dengan side navigation, avatar, edit profil). Fase 0 (browser, URL layar yang SAMA)
# mengamati HOMEPAGE pencarian travel — bukan layar akun. Build mengikuti FASE 0.
# Semua isi yang hanya ada di catatan Tole (banner Black Friday, deals, Genius, layar profil)
# TIDAK dibangun pada pass ini; dicatat di section 12.
# PENTING: yang direplikasi adalah SATU LAYAR homepage 1440×900 seperti yang terlihat di
# capture Mobbin, bukan seluruh situs ridgelinetrails.example.

---

## 1. IDENTITAS
- Nama situs: ridgelinetrails.example
- URL layar Mobbin: https://ridgelinetrails.example
- URL situs live: https://ridgelinetrails.example
- JENIS SITUS: Marketplace / direktori — travel booking; homepage pencarian hotel & akomodasi (hotels, apartments, vacation rentals, flights, car rentals, airport taxis, attractions). Pembuat: ridgelinetrails.example B.V.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari pembukaan halaman detail Mobbin (text fetch) + bukti pencarian pihak ketiga; live homepage ridgelinetrails.example TIDAK bisa dibuka di sesi Tole (fetch diblokir policy, 22 Nov 2026, tidak di-retry). Fase 0 dari pembukaan capture Mobbin di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (situs ridgelinetrails.example secara keseluruhan adalah marketplace multi-halaman: homepage, halaman hasil pencarian, halaman properti, halaman akun). Namun YANG DIREPLIKASI pada pass ini HANYA SATU LAYAR: homepage seperti yang terlihat di capture Mobbin 1440×900 — satu file index.html, bukan seluruh situs.
- Halaman utama untuk ditiru dulu (per Fase 0): homepage (https://ridgelinetrails.example) seperti di capture Mobbin.
- Halaman lain yang disebutkan di catatan Tole (halaman hasil pencarian dengan filter, halaman properti dengan CTA "I'll reserve", layar "My Account & Profile" dengan side navigation) — isi dan tampilannya TIDAK terverifikasi dari capture ini; tidak dibangun pada pass ini. Lihat section 12.
- Halaman di balik login: akun/profil ("My Account & Profile") — Tole mengklaim layar Mobbin ini adalah layar itu, Fase 0 mengamati homepage. Konflik ini dicatat di section 12; layar akun tidak dibangun.
- Sifat konten: konten DINAMIS sebagian — hasil pencarian dan harga adalah data live; yang teramati di capture adalah snapshot: pencarian terakhir "Toronto, Canada, Apr 10 — Apr 13, 2 adults" dan daftar destinasi. Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris seperti yang teramati (pemilih mata uang "USD" dan ikon bendera terlihat di top bar — bahasa/mata uang lain tidak teramati). Mode gelap/terang: tidak teramati; halaman tampil terang (latar putih) dengan header biru gelap.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet)
- Header / hero: biru gelap (navy) — perkiraan visual #003580 — latar top bar, tab kategori, dan blok hero pencarian; teks di atasnya putih.
- Tombol utama "Search": biru terang — perkiraan visual #0071c2 — dengan teks putih.
- Latar halaman: putih — perkiraan visual #ffffff.
- Teks utama: hitam/abu sangat gelap — perkiraan visual #1a1a1a.
- Teks sekunder / sub-copy: abu gelap — perkiraan visual #595959.
- Garis pemisah / border kartu: abu terang — perkiraan visual #e7e7e7.
- Foto destinasi: berwarna (foto kota sungguhan — skyline, jalan kota, pemandangan) — tidak bisa disalin mentah; replika memakai stand-in gradien (lihat section 7 dan laporan verifikasi).
- Warna lain yang disebut catatan Tole (kuning/emas Genius, hijau label "free cancellation") TIDAK terlihat di capture Fase 0 — tidak dipakai di build; lihat section 12.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar. Nama font TIDAK dipublikasikan ridgelinetrails.example di materi yang teramati — jangan karang nama font; replika memakai sans-serif sistem (BlinkMacSystemFont / "Segoe UI" / Arial) sebagai pengganti terdekat.
- Headline hero "Find your next stay": besar, tebal (bold, teramati), putih, rata kiri.
- Judul section ("Popular destinations", "Trending destinations", "Browse by property type"): sedang, tebal (bold, teramati), hitam, rata kiri.
- Sub-judul section ("Travellers love these destinations", "Most popular choices for travellers from Canada", "Explore stays in Toronto, Canada"): regular, abu gelap, rata kiri.
- Teks isi / label kartu: regular; label kartu destinasi putih tebal di atas foto.
- Search bar: teks field regular; placeholder/label field abu gelap; tombol "Search" putih tebal di biru.
- Berat font: bold untuk headline, judul section, dan label kartu; regular untuk body — sesuai yang teramati. Jangan dibuat extra-bold.
- Radius sudut: search bar dan tombol membulat kecil (perkiraan visual ~4px); kartu foto membulat kecil (perkiraan visual ~8px). Bayangan: tidak ada bayangan menonjol yang teramati pada kartu (flat, foto penuh).

## 5. LAYOUT UMUM
- Lebar penuh (full-bleed) header biru gelap; konten halaman dalam container rata kiri dengan padding sisi (perkiraan visual ~24px pada 1440px).
- Urutan vertikal: top bar → tab kategori → hero pencarian (di dalam blok biru gelap) → "Continue your search" → "Popular destinations" → "Trending destinations" → "Browse by property type" → strip footer (terpotong di bawah capture).
- Kartu destinasi: grid horizontal berisi kartu foto (foto memenuhi kartu, label putih di atas foto, di bagian bawah kartu).
- Kartu property type: grid horizontal berisi kartu foto dengan label jenis properti.
- Jarak antar-section: sedang (perkiraan visual ~32–48px antar section).
- Garis pemisah: tipis abu terang antar blok konten bila ada; search bar berupa satu bar putih dengan pembagi antar field.

## 6. URUTAN SECTION PER HALAMAN
Homepage — SATU LAYAR 1440×900 (atas ke bawah, sesuai capture Fase 0):
1. Top bar (header biru gelap): logo "ridgelinetrails.example" + "USD", ikon bendera, "List your property", "Register", "Sign in"
2. Tab kategori (di dalam header biru gelap): "Stays, Flights, Flight + Hotel, Car rental, Attractions, Airport taxis"
3. Hero pencarian: headline "Find your next stay" + sub-copy "Search deals on hotels, homes, and much more..." + search bar ("Where are you going?", "Check-in date — Check-out date", "2 adults · 0 children · 1 room", tombol "Search")
4. "Continue your search" + baris pencarian kedua ("Toronto, Canada, Apr 10 — Apr 13, 2 adults")
5. "Popular destinations" / "Travellers love these destinations" — kartu: Toronto, Canada; New York, United States; Los Angeles, United States; San Francisco, United States
6. "Trending destinations" / "Most popular choices for travellers from Canada" — kartu: Montreal, Canada; Toronto, Canada; Banff, Canada
7. "Browse by property type" / "Explore stays in Toronto, Canada" — kartu: Hotels, Apartments, Resorts, Villas, Cabins
8. Strip footer (TERPOTONG di bawah capture): "About ridgelinetrails.example · Terms & conditions · How We Work · Privacy & Cookie Statement · Help Center"

## 7. PER SECTION
### 7.1 Top bar
- Kiri: logo teks "ridgelinetrails.example" (putih, tebal, di biru gelap).
- Kanan (urutan seperti teramati): "USD", [ikon bendera — negara tidak teridentifikasi dari capture], "List your property", "Register", "Sign in".
- "Sign in" tampil sebagai tombol/border putih (teramati sebagai elemen yang dibedakan dari tautan teks) — detail bentuk persisnya (outline vs fill) tidak tercatat rinci; replika memakai tombol outline putih.
- Tidak ada: kolom pencarian di top bar, ikon keranjang, ikon notifikasi.

### 7.2 Tab kategori
- Enam tab, rata kiri, di dalam header biru gelap, di bawah top bar (verbatim, urutan persis): "Stays", "Flights", "Flight + Hotel", "Car rental", "Attractions", "Airport taxis".
- Tab aktif: "Stays" (teramati sebagai tab yang terpilih — hero pencarian di bawahnya adalah pencarian stays). Penanda aktif: teks/border yang dibedakan — detail penanda persis (underline/garis) tidak tercatat rinci; replika memakai garis bawah putih pada "Stays".
- Tab lain tidak aktif. Klik tab tidak diamati perilakunya (tidak ada interaksi yang diverifikasi) — di replika tab adalah tautan statis.

### 7.3 Hero pencarian
- Headline (verbatim, putih, besar, rata kiri): "Find your next stay"
- Sub-copy (verbatim, putih, di bawah headline): "Search deals on hotels, homes, and much more..."
- Search bar — satu bar putih dengan tiga field + tombol (verbatim):
  - Field 1: "Where are you going?"
  - Field 2: "Check-in date — Check-out date"
  - Field 3: "2 adults · 0 children · 1 room"
  - Tombol: "Search" (biru, teks putih)
- Perilaku search bar (tidak ada interaksi yang diverifikasi di capture statis): field ditampilkan sebagai teks/label statis di replika; date picker, guest picker, dan saran destinasi ("Popular destinations nearby" menurut catatan Tole) TIDAK terverifikasi di capture Fase 0 — tidak dibangun sebagai interaksi yang berfungsi. Lihat section 12.
- Tidak ada: tombol CTA lain di hero, banner promo, countdown.

### 7.4 "Continue your search"
- Judul section (verbatim): "Continue your search"
- Baris pencarian kedua — satu bar/kartu yang menampilkan pencarian terakhir (verbatim): "Toronto, Canada, Apr 10 — Apr 13, 2 adults"
- Detail tampilan baris ini (ikon, tombol, pemisah) tidak tercatat rinci di Fase 0; replika menampilkan baris teks sederhana dengan pemisah tipis, tanpa elemen tambahan.

### 7.5 "Popular destinations"
- Judul section (verbatim): "Popular destinations"
- Sub-judul (verbatim): "Travellers love these destinations"
- Kartu foto (pola berulang: foto memenuhi kartu + label putih tebal di bagian bawah kartu), 4 kartu yang teramati:
  1. "Toronto, Canada"
  2. "New York, United States" — label di capture sebagian terpotong, terbaca "New York"
  3. "Los Angeles, United States" — label di capture sebagian terpotong, terbaca "Los Angeles"
  4. "San Francisco, United States"
- Foto asli tiap kartu (isi foto persis) tidak dideskripsikan di Fase 0 — replika memakai stand-in gradien berwarna yang berbeda per kartu dan mencatatnya sebagai perbedaan. Label lengkap ("New York, United States", "Los Angeles, United States") ditulis lengkap di replika mengikuti teks yang dimaksud di catatan Fase 0 — bagian yang terpotong di capture dicatat di section 12.
- Jumlah kartu di luar 4 yang teramati (apakah ada kartu ke-5 dst. di luar frame) tidak tercatat — tidak ditambah.

### 7.6 "Trending destinations"
- Judul section (verbatim): "Trending destinations"
- Sub-judul (verbatim): "Most popular choices for travellers from Canada"
- Kartu foto (pola sama seperti 7.5), 3 kartu yang teramati:
  1. "Montreal, Canada"
  2. "Toronto, Canada"
  3. "Banff, Canada"
- Foto asli tiap kartu tidak dideskripsikan — stand-in gradien, dicatat sebagai perbedaan.

### 7.7 "Browse by property type"
- Judul section (verbatim): "Browse by property type"
- Sub-judul (verbatim): "Explore stays in Toronto, Canada"
- Kartu (pola: foto + label jenis properti), 5 kartu yang teramati:
  1. "Hotels"
  2. "Apartments"
  3. "Resorts"
  4. "Villas"
  5. "Cabins"
- Foto asli tiap kartu tidak dideskripsikan — stand-in gradien, dicatat sebagai perbedaan.

### 7.8 Strip footer
- Satu baris tautan (verbatim, urutan persis): "About ridgelinetrails.example · Terms & conditions · How We Work · Privacy & Cookie Statement · Help Center"
- Strip ini TERPOTONG di bawah capture 1440×900 — hanya bagian atasnya terlihat. Footer lengkap (kolom footer, baris copyright, tautan sosial) TIDAK teramati — tidak dibangun. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Search bar: tiga field + tombol "Search". Model interaksi ASLI (date picker, guest picker, saran destinasi saat mengetik) TIDAK terverifikasi dari capture statis Fase 0 — di replika field ditampilkan sebagai teks statis; tombol "Search" tidak mengarah ke mana pun (tidak ada halaman hasil yang dibangun pada pass ini).
- Tab kategori: enam tab dengan "Stays" aktif. Perilaku klik TIDAK terverifikasi — di replika tab statis (tidak berpindah halaman).
- Kartu destinasi / property type: kartu foto dengan label. Perilaku hover/klik TIDAK terverifikasi dari capture statis — di replika tidak ada interaksi hover yang ditambahkan (tidak ada efek lift/zoom yang teramati).
- "Continue your search": baris pencarian tersimpan. Perilaku klik TIDAK terverifikasi — statis di replika.
- Animasi: tidak ada animasi yang teramati di capture statis (tidak ada scramble/glitch, odometer, carousel, atau animasi scroll). TIDAK ada animasi yang dibangun.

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
- State komponen: empty/loading/error state TIDAK teramati. Tidak ada accordion, carousel, pagination, "load more", atau infinite scroll yang teramati di layar ini.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; tidak dibangun.
## 9. ALUR (jika ada)
- Alur pencarian yang tersirat dari layar ini (langkah 1 → 2 → 3): isi destinasi → pilih tanggal → pilih tamu/kamar → klik "Search" → (halaman hasil — TIDAK teramati, tidak dibangun).
- Tidak ada alur lain yang terverifikasi di layar ini: tidak ada form pendaftaran, keranjang, atau checkout yang terlihat. Alur "I'll reserve" di halaman properti dan alur profil akun yang disebut catatan Tole TIDAK terverifikasi dari capture ini — tidak dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1440×900 (capture Mobbin). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (media query: grid kartu menumpuk, search bar menumpuk) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA banner promo Black Friday di layar ini (yang disebut catatan Tole dari bukti pencarian — tidak terlihat di capture Fase 0; tidak dibangun).
- TIDAK ADA section deals ("Promotions, deals, and special offers for you"), section Genius loyalty, section flights/cars/experiences di layar ini (hanya disebut catatan Tole; tidak terlihat di capture Fase 0; tidak dibangun).
- TIDAK ADA layar "My Account & Profile" (side navigation, avatar, edit profil) di layar ini — klaim Tole bahwa layar Mobbin ini adalah layar akun BERTENTANGAN dengan Fase 0; tidak dibangun.
- TIDAK ADA kartu properti dengan harga, review score, atau label "free cancellation" di layar ini.
- TIDAK ADA tombol "I'll reserve" di layar ini.
- TIDAK ADA form, kolom pencarian di top bar, keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di layar ini.
- TIDAK ADA pengalih bahasa yang teramati (hanya "USD" + ikon bendera di top bar); tidak ada toggle gelap/terang.
- TIDAK ADA footer lengkap (kolom footer, copyright, sosial) — hanya strip tautan yang terpotong.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH/MENGUBAH: header sticky, mengelompokkan tab kategori dengan search form, memotong modul di atas fold, menambah saran destinasi live saat mengetik, efek hover lift pada kartu deal, countdown di banner Black Friday, dan photo-picker avatar. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan satu pun perbaikan itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER — JENIS LAYAR: catatan Tole (prompt.md) menyebut layar Mobbin ini "My Account & Profile" dengan side navigation, avatar, dan kontrol upload/download foto, dan menamai galerinya "ridgelinetrails.example Web My Account & Profile Screen". Fase 0 (browser, URL layar yang sama: https://ridgelinetrails.example) mengamati HOMEPAGE pencarian travel. Build mengikuti Fase 0 (observasi visual langsung atas layar yang sama). Kemungkinan: judul galeri Tole salah, atau halaman detail Mobbin yang dibuka Tole menampilkan layar lain. Perlu cek ulang halaman detail Mobbin.
- KONFLIK SUMBER — ISI HOMEPAGE: catatan Tole merekonstruksi urutan homepage (search → banner Black Friday → browse by property type → deals → flights/cars/experiences → Genius → akun/profil → footer) dari bukti pencarian pihak ketiga, BUKAN dari live fetch. Urutan yang teramati di Fase 0: search → Continue your search → Popular destinations → Trending destinations → Browse by property type → strip footer. Banner Black Friday, deals, Genius, dan section flights/cars TIDAK terlihat di capture — entah di bawah fold (di luar frame 1440×900) atau memang tidak ada di layar ini. Build mengikuti yang terlihat di Fase 0 saja.
- Label kartu terpotong: "New York, United States" terbaca sebagian "New York"; "Los Angeles, United States" terbaca sebagian "Los Angeles" di capture. Label lengkap ditulis di replika mengikuti maksud catatan Fase 0; perlu verifikasi live bahwa label lengkapnya memang begitu.
- Strip footer terpotong di bawah capture: hanya "About ridgelinetrails.example · Terms & conditions · How We Work · Privacy & Cookie Statement · Help Center" yang terlihat sebagian; footer lengkap, baris copyright, dan tautan sosial tidak teramati.
- Detail top bar: negara pada ikon bendera tidak teridentifikasi; bentuk persis tombol "Sign in" (outline vs fill) dan penanda aktif tab "Stays" tidak tercatat rinci.
- Detail baris "Continue your search": ikon/tombol/pemisah di baris itu tidak tercatat rinci.
- Foto asli tiap kartu destinasi dan property type: isi foto tidak dideskripsikan di Fase 0 — replika memakai stand-in gradien.
- Perilaku interaksi (date picker, guest picker, saran destinasi, klik tab, klik kartu, hover): tidak terverifikasi dari capture statis — replika statis.
- Semua nilai hex: perkiraan visual dari capture, bukan nilai stylesheet.
- Nama font: tidak dipublikasikan; tidak ada nama font yang dikarang.
- Judul halaman (title tag): tidak tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat — replika memakai header statis (tidak sticky), sesuai ketiadaan bukti; catatan Tole yang menyebut nav "non-sticky" berasal dari audit pihak ketiga, bukan observasi langsung.
- Layout tablet/mobile: belum terverifikasi.
- Halaman hasil pencarian, halaman properti ("I'll reserve"), dan layar akun/profil: isi tidak teramati di capture ini; tidak dibangun pada pass ini.
- Konten dinamis: tanggal "Apr 10 — Apr 13" dan "2 adults" adalah snapshot observasi 22 Nov 2026, bukan live.
- Live homepage ridgelinetrails.example tidak bisa dibuka di sesi Tole (fetch diblokir policy) — tidak ada verifikasi live atas warna/copy/layout homepage saat ini di luar capture Mobbin.
- Foto/gambar berhak cipta: foto destinasi tidak bisa disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
