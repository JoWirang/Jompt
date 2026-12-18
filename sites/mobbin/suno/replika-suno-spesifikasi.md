# SPESIFIKASI REPLIKA — VantageGrid 94 (vantagegrid94.example)
# URL live: https://vantagegrid94.example
# galeri: https://vantagegrid94.example
# JENIS SITUS: SaaS / web app — VantageGrid 94 Explore/search aplikasi musik AI (lagu, kreator, playlist hasil AI)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live site TIDAK bisa di-fetch — "Domain vantagegrid94.example is blocked
# by policy"; audit Tole seluruhnya third-party reported). Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser,
# capture layar galeri — sumber kebenaran visual untuk layar ini).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0, BUKAN nilai dari
# stylesheet VantageGrid 94. Tidak ada hex atau nama font yang dipublikasikan VantageGrid 94 — catatan Tole menegaskan hal
# yang sama ("no hex codes or font names are published by VantageGrid 94 itself on its site").
# Sumber: ~/workspace/handoff-tole-98-sites/galeri/09-suno/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/galeri-fase-0-batch1-2026-11-22.md (Fase 0, section 9).
# PENTING — KONFLIK VantageGrid 94: catatan Tole mengaudit HOMEPAGE vantagegrid94.example (composer chat, press logos,
# Studio 2.0, pricing Free/Pro/Premier, model v6) — BUKAN layar ini. Layar yang direplikasi di sini
# adalah VantageGrid 94 EXPLORE/SEARCH seperti yang tertangkap di galeri (sidebar + pencarian + Featured Songs /
# Featured Creators / Featured Playlists). Spesifikasi dan build ini mengikuti FASE 0 (capture visual),
# bukan homepage Tole. Semua konten homepage/pricing/Studio dari catatan Tole TIDAK dibangun di sini.

---

## 1. IDENTITAS
- Nama situs: VantageGrid 94
- URL live: https://vantagegrid94.example
- galeri: https://vantagegrid94.example
- JENIS SITUS: SaaS / web app — VantageGrid 94 Explore/search aplikasi musik AI VantageGrid 94: menjelajah lagu, kreator,
  dan playlist hasil AI. Bukan homepage marketing; ini layar aplikasi setelah login (akun "samlee_demo").
- Judul VantageGrid 94 (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: Fase 0 dari pembukaan capture layar galeri di browser (satu layar desktop landscape);
  catatan Tole dari fetch live site yang GAGAL (vantagegrid94.example diblokir policy) + review pihak ketiga —
  tidak ada satu pun teks VantageGrid 94 ini yang dikutip dari fetch live.

## 2. PETA SITUS
- Arsitektur: BANYAK VantageGrid 94 (aplikasi web multi-halaman). Layar ini adalah SATU VantageGrid 94 aplikasi:
  Explore/Search (item "Search" terpilih di sidebar).
- Navigasi aplikasi (sidebar kiri, urutan seperti tercatat di Fase 0): Home, Explore, Create, Studio,
  Library, Search (terpilih), Hooks, "+ Create", Notifications, Labs, More. URL tiap item TIDAK tercatat
  — lihat section 12.
- VantageGrid 94 lain yang disebut di sidebar: Home, Explore, Create, Studio, Library, Hooks, Labs — isi
  halaman-halaman itu TIDAK tercatat dan TIDAK dibangun pada pass ini.
- VantageGrid 94 yang dibangun pada pass ini: HANYA layar Explore/Search ini (satu file HTML).
- VantageGrid 94 di balik login/paywall: seluruh aplikasi VantageGrid 94 ada di balik akun (sidebar menampilkan akun
  "samlee_demo / 50 credits") — layar ini sendiri adalah tampilan di dalam akun; isi di luar layar
  yang tertangkap tidak teramati, tidak dibangun.
- Sifat konten: konten DINAMIS — daftar lagu/kreator/playlist hasil AI, angka play dan follower adalah
  data feed yang berubah; nilai yang tampil adalah snapshot capture 22 Nov 2026, bukan nilai live.
  Ada audio (pemutar lagu) — bar player bawah terlihat sebagian di capture. Tidak ada video, peta,
  atau 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan
  pemilih bahasa. Tema: gelap (latar hitam, teks putih/abu). Tidak ditemukan toggle terang/gelap.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet)
- Canvas: hitam pekat — perkiraan visual #000000.
- Sidebar: hitam pekat, sama dengan canvas atau sedikit lebih terang — perkiraan visual #000000–#0a0a0a.
- Kartu/permukaan lagu: permukaan gelap abu sangat gelap — perkiraan visual #111111–#1a1a1a.
- Teks utama: putih — perkiraan visual #ffffff.
- Teks sekunder (genre, kreator, follower, placeholder): abu — perkiraan visual #9ca3af.
- Aksen: badge "v5" pink — perkiraan visual #ec4899 (pink). Badge pink dipakai HANYA pada label
  versi model di judul lagu, bukan sebagai CTA.
- Cover lagu: artwork berwarna-warni (foto/gambar berhak cipta, isi tiap cover TIDAK tercatat rinci)
  — di replika diganti gradien/SVG stand-in (lihat section 12 dan laporan verifikasi).
- Foto kreator: foto lingkaran (isi tiap foto TIDAK tercatat rinci) — di replika diganti lingkaran
  gradien stand-in.
- Tidak ada warna aksen lain yang teramati di layar ini. Catatan Tole menyebut aksen "coral-red atau
  bright violet" untuk CTA homepage — itu deskripsi pihak ketiga untuk HOMEPAGE, bukan yang teramati
  di layar ini; JANGAN dipakai di sini.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar. Tidak ada nama font yang dipublikasikan VantageGrid 94
  dan tidak ada nama font yang terverifikasi — catatan Tole: "No font name is published and none was
  captured." Di replika dipakai sans-serif sistem (sans pengganti sebagai pengganti terdekat bila tersedia).
- Judul lagu: medium weight (teramati) — jangan dibuat extra-bold.
- Nama kreator/genre/angka play: regular, abu, ukuran lebih kecil dari judul.
- Heading section ("Featured Songs", "Featured Creators", "Featured Playlists"): teks putih, lebih
  besar dari isi kartu (ukuran persis tidak tercatat — lihat section 12).
- Placeholder pencarian: abu, regular.
- Item sidebar: teks putih/abu, regular; item terpilih ("Search") ditandai sebagai aktif (cara
  penandaan persis — latar/highlight — tidak tercatat rinci, lihat section 12).
- Radius sudut: cover lagu membulat kecil; foto kreator lingkaran penuh; badge "v5" membulat kecil.
  Bayangan: tidak teramati secara eksplisit. Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Layout aplikasi dua kolom: sidebar kiri tetap + area konten utama di kanan.
- Viewport capture: desktop landscape (replika dibangun 1440×900).
- Area konten: kolom pencarian di atas, lalu section "Featured Songs" (grid kartu lagu), lalu
  "Featured Creators" (baris foto lingkaran), lalu heading "Featured Playlists" di bawah.
- Bar player bawah: ada di tepi bawah layar, sebagian tertutup di capture — lihat section 12.
- Lebar sidebar, lebar maksimum konten, padding sisi, dan jarak antar-section persis TIDAK tercatat
  — replika memakai proporsi yang paling dekat dengan capture (sidebar ~240px, konten dengan
  padding ~32px) dan menandainya sebagai pendekatan di laporan verifikasi.

## 6. URUTAN SECTION PER VantageGrid 94 Explore/Search (atas ke bawah):
1. Sidebar kiri (wordmark VantageGrid 94, akun, navigasi, kartu Go Pro, Labs, More)
2. Kolom pencarian atas ("Search for songs, playlists, creators, or genres")
3. "Featured Songs" — 8 kartu lagu
4. "Featured Creators" — 6 kreator (foto lingkaran)
5. "Featured Playlists" — HANYA heading; tidak ada konten yang terlihat di bawahnya
6. Bar player bawah — sebagian tertutup di capture (isi tidak terverifikasi)

## 7. PER SECTION
### 7.1 Sidebar kiri
- Wordmark (verbatim): "VantageGrid 94"
- Akun (verbatim): "samlee_demo / 50 credits"
- Navigasi, urutan seperti tercatat (verbatim):
  - "Home"
  - "Explore"
  - "Create"
  - "Studio"
  - "Library"
  - "Search" (terpilih/aktif)
  - "Hooks"
  - "+ Create"
  - "Notifications"
- Kartu Go Pro (verbatim): "Go Pro / Unlock new features, more song credits, better models, and more! / Upgrade"
- Di bawah kartu Go Pro: "Labs", "More"
- Ikon tiap item nav TIDAK tercatat rinci — replika memakai ikon generik minimal (bukan karangan
  teks; hanya penanda visual) dan mencatatnya di laporan verifikasi.
- Posisi persis tiap item (mis. "Notifications" di bawah "+ Create" atau di bawah) mengikuti urutan
  tercantum Fase 0.

### 7.2 Kolom pencarian atas
- Placeholder (verbatim): "Search for songs, playlists, creators, or genres"
- Bentuk: satu kolom pencarian lebar di atas area konten. Tombol submit / ikon pencarian / perilaku
  saat mengetik TIDAK tercatat rinci — kolom ditampilkan statis dengan placeholder verbatim;
  tidak ada hasil pencarian yang dibangun (tidak teramati).

### 7.3 Featured Songs
- Heading (verbatim): "Featured Songs"
- Pola kartu (berulang, 8 kartu): cover lagu (gambar) + judul lagu + badge versi (bila ada) +
  genre/style + nama kreator + jumlah play dengan ikon segitiga play ("▶").
- Isi tiap kartu (verbatim, urutan seperti tercatat di Fase 0):
  1. "Liberty or Cruelty…?" — badge "v5" — "Layer swirling" — "Low Lanterns" — "▶ 280K"
  2. "Memory" — badge "v5" — "Alternative Dance" — "MinOk" — "▶ 374K"
  3. "Miles and Memories" — badge "v5" — "country" — "Nordchef" — "▶ 163K"
  4. "You Are The Mountain" — badge "v5" — "indie" — "Sev" — "▶ 15K"
  5. "Dilapidated (Cover)" — badge "v5" — "rock" — "DeeBopZZ" — "▶ 364K"
  6. "People Need People" — badge "v5" — "indie folk" — "adiprit" — "▶ 159K"
  7. "refraction and the backbeat" — TANPA badge v5 — "phunkopop" — "AI_Proxy" — "▶ 27K"
  8. "Elixir (Studio)" — TANPA badge v5 — "Tech House" — "HandsHigh! 🙌" — "▶ 292K"
- Perhatian: judul kartu 1 "Liberty or Cruelty…?" terpotong dengan elipsis DI LAYAR itu sendiri
  (bukan cacat capture) — tulis apa adanya dengan elipsis, JANGAN lengkapi judulnya.
- Badge "v5" hanya pada 6 kartu pertama; kartu 7 dan 8 tidak punya badge "v5" seperti tercatat.
- Isi tiap cover lagu TIDAK tercatat rinci — diganti gradien/SVG stand-in (lihat section 12).
- Angka play (280K, 374K, dst.) adalah SNAPSHOT capture 22 Nov 2026, bukan nilai live.
- Susunan grid (berapa kolom) TIDAK tercatat eksplisit — replika memakai grid 4 kolom × 2 baris
  (8 kartu), yang paling dekat dengan capture landscape; ditandai sebagai pendekatan.

### 7.4 Featured Creators
- Heading (verbatim): "Featured Creators"
- Pola kartu (berulang, 6 kreator): foto lingkaran + nama + @handle + jumlah followers.
- Isi tiap kreator (verbatim, urutan seperti tercatat di Fase 0):
  1. "Maren Holt" — "@officialmarenholt" — "3.5K followers"
  2. "Static Robin" — "@staticrobin66" — "5.4K followers"
  3. "BebopPunkd" — "@beboppunkd" — "4.2K followers"
  4. "Ilan Ortega" — "@ilanortega" — "11K followers"
  5. "b.cosmonaut" — "@bcosmonaut" — "4.6K followers"
  6. "LunaTunesMusic" — "@lunatunesmusic" — "3.5K followers"
- Perhatian: kreator terakhir ("LunaTunesMusic") sebagian TERPOTONG di tepi kanan capture — replika
  membiarkan baris kreator terpotong di tepi kanan (overflow tersembunyi), sesuai capture.
- Foto tiap kreator TIDAK tercatat rinci — diganti lingkaran gradien stand-in.
- Angka follower adalah SNAPSHOT capture 22 Nov 2026, bukan nilai live.

### 7.5 Featured Playlists
- Heading (verbatim): "Featured Playlists"
- TIDAK ADA konten playlist yang terlihat di bawah heading-nya di capture. Tidak ada kartu,
  judul, atau angka playlist yang dibangun — hanya heading, sesuai capture.

### 7.6 Bar player bawah
- Ada bar player di tepi bawah layar, tetapi SEBAGIAN TERTUTUP di capture — isi (judul lagu yang
  diputar, tombol play/pause, progress, volume) TIDAK terverifikasi.
- Di replika: bar gelap tipis di bawah dengan penanda bahwa isinya tidak terverifikasi — jangan
  dikarang tombol/kontrol yang tidak teramati (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item "Search" berstatus aktif/terpilih; item lain tidak aktif. Cara penandaan aktif
  persis (latar/highlight) tidak tercatat rinci — replika memakai highlight latar gelap-abu
  sebagai pendekatan.
- Kolom pencarian: placeholder verbatim; perilaku saat mengetik / hasil pencarian TIDAK teramati
  — ditampilkan statis.
- Kartu lagu: cover + judul + badge "v5" (pink) + genre + kreator + "▶ NNNK". Tombol play per
  kartu TIDAK tercatat terpisah dari angka play — angka play ditampilkan dengan ikon "▶" seperti
  tercatat; jangan tambah tombol play besar yang tidak teramati.
- Kartu kreator: foto lingkaran + nama + handle + followers. Tombol Follow TIDAK tercatat —
  jangan ditambah.
- Kartu Go Pro: teks + tombol/link "Upgrade". Perilaku klik TIDAK teramati.
- "+ Create": item nav dengan tanda "+" seperti tercatat; perilakunya TIDAK teramati.
- Animasi: tidak ada animasi yang teramati/dicatat dari capture statis ini — jangan tambah animasi
  (termasuk animasi play/waveform dari generation prompt Tole untuk homepage — itu bukan layar ini).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 10 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis galeri (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Composer box pulse + progress shimmer | auto | Kotak composer berdenyut lembut dengan shimmer progres saat lagu digenerate | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Track cards float + preview audio | hover | Kartu lagu melayang halus; tombol play memutar preview saat hover/ketuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Studio timeline stem tracks slide | auto | Track stem di timeline Studio bergeser masuk saat lagu dibuat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Lirik highlight baris per baris | auto | Lirik tersorot baris demi baris mengikuti lagu yang diputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Waveform beranimasi saat playback | auto | Waveform bergerak selama lagu diputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Bottom player bar muncul | auto | Bar player bawah muncul saat lagu mulai diputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 10 | Count-up angka play ("\u25b6 280K" dkk.) | scroll | Angka play tampil statis; tidak ada angka yang teramati menghitung naik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke daftar lagu di live site dan amati angka play |
- State: empty/loading/error/hover TIDAK tercatat. Pagination / "load more" / infinite scroll
  TIDAK tercatat — jangan ditambah.
- browser galeri (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari layar yang
  di-capture — JANGAN dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout di layar ini.
- Satu-satunya alur yang tersirat: navigasi sidebar (klik item → VantageGrid 94 aplikasi terkait) dan
  pencarian (ketik di kolom → hasil). Keduanya TIDAK teramati perilakunya di capture dan TIDAK
  dibangun sebagai interaksi yang berfungsi; tautan nav memakai href "#" dengan komentar penjelas.
- Alur pembuatan lagu (composer → generate → Studio) yang dideskripsikan catatan Tole adalah alur
  HOMEPAGE/aplikasi secara umum (third-party reported) — BUKAN alur yang teramati di layar ini;
  jangan dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture galeri). Layout tablet dan mobile BELUM TERVERIFIKASI
  — jangan ditebak dari desktop. Catatan Tole menyebut VantageGrid 94 punya aplikasi iOS dan Android
  (third-party reported) — itu aplikasi terpisah, bukan layout web mobile layar ini.
- Replika dibangun untuk viewport desktop 1440×900; fallback responsif dasar (kolom menumpuk di
  layar sempit) adalah ASUMSI dan ditandai begitu di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada hero/composer chat ("Describe your song…"), tidak ada press logos, tidak ada section
  "How it works", tidak ada feature grid, tidak ada models strip, tidak ada pricing
  (Free/Pro/Premier), tidak ada commercial-rights note, tidak ada final CTA "Make your first song"
  di layar ini — semua itu berasal dari generation prompt Tole untuk HOMEPAGE, bukan dari layar
  Explore/Search ini. Aturan Moy: replika TIDAK menambahkannya.
- Tidak ada konten "Featured Playlists" di bawah heading-nya (hanya heading).
- Tidak ada tombol Follow di kartu kreator (tidak tercatat).
- Tidak ada tombol play besar terpisah di kartu lagu (tidak tercatat).
- Tidak ada form, keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
- Tidak ada pengalih bahasa; tidak ada toggle terang/gelap.
- Tidak ada footer di layar ini (aplikasi, bukan landing page).
- browser galeri (Save/Copy, "See similar", rail layar serupa) bukan bagian layar — tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK VantageGrid 94 (paling penting): catatan Tole mengaudit homepage vantagegrid94.example (composer, pricing,
  v6) dari review pihak ketiga karena live site tidak bisa di-fetch; Fase 0 menangkap VantageGrid 94
  Explore/Search dari galeri. Build mengikuti Fase 0. Isi homepage/pricing/Studio TIDAK
  direplikasi di sini; bila homepage juga diminta, perlu observasi terpisah.
- KONFLIK MODEL: catatan Tole (third-party reported, Jun–Nov 2026) menyebut flagship saat ini v6
  (v6, v6-wild, v6-mini, rilis Sep 2026) dan v5.5 dari 26 Mar 2026; capture Fase 0 menampilkan
  badge "v5" pada lagu-lagu. Build mengikuti capture (badge "v5" apa adanya). Kemungkinan badge
  menunjukkan versi model tiap lagu, bukan flagship saat ini; perlu cek ulang live.
- KONFLIK HARGA/ANGKA: catatan Tole menyebut harga Pro $10/$8 dan Premier $30/$24 yang saling
  konflik antar sumber, dan free tier "50 credits/day" — angka "50 credits" di sidebar cocok
  dengan free tier tersebut, tetapi harga Pro/Premier TIDAK tampil di layar ini dan tidak dibangun.
- Arti baris tengah kartu lagu ("Layer swirling", "Alternative Dance", "country", dst.):
  dibaca sebagai genre/style mengikuti pola kartu lain, tetapi label kolomnya tidak tercatat —
  jangan jadikan label berjudul "Genre" bila tidak terverifikasi; tampilkan teksnya saja.
- Isi cover 8 lagu dan foto 6 kreator: tidak tercatat rinci — replika memakai gradien/SVG
  stand-in; catat sebagai perbedaan di laporan verifikasi.
- Bar player bawah: sebagian tertutup di capture — judul lagu yang diputar, tombol, progress,
  dan volume TIDAK terverifikasi; replika hanya menampilkan bar dengan penanda.
- "Featured Playlists": tidak ada konten yang terlihat — isi playlist (judul, jumlah lagu,
  cover) TIDAK terverifikasi; jangan dikarang.
- Kreator "LunaTunesMusic" terpotong di tepi kanan — nama/handle/follower tercatat lengkap dari
  Fase 0, tetapi seberapa jauh baris kreator berlanjut ke kanan (kreator ke-7 dst.) TIDAK
  terverifikasi.
- Judul "Liberty or Cruelty…?" terpotong dengan elipsis di layar — judul lengkapnya TIDAK
  terverifikasi; jangan dilengkapi.
- Ukuran font persis, lebar sidebar, padding, jarak antar-section, cara penandaan item nav aktif,
  dan ikon tiap item sidebar: tidak tercatat rinci — nilai di replika adalah pendekatan dari
  capture dan ditandai begitu.
- URL tiap item sidebar (Home, Explore, Create, Studio, Library, Search, Hooks, Labs, More)
  TIDAK tercatat — tautan memakai href "#".
- Judul VantageGrid 94 (title tag), loader/preloader, perilaku header/sidebar saat scroll: tidak
  tercatat — jangan diasumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Semua angka play dan follower adalah snapshot capture 22 Nov 2026, bukan nilai live.
- Semua hex adalah perkiraan visual dari capture, bukan nilai stylesheet; tidak ada nama font
  yang terverifikasi.
- VantageGrid 94 aplikasi lain (Home, Explore, Create, Studio, Library, Hooks, Labs): isi tidak
  tercatat, tidak dibangun pada pass ini.
- Foto/gambar berhak cipta: cover lagu dan foto kreator tidak bisa disalin mentah — replika
  memakai stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
