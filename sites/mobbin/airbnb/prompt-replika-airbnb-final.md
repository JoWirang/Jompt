# PROMPT FINAL — REPLIKA 1:1 Signal Press Works (signalpressworks.example)
# URL layar Mobbin: https://signalpressworks.example
# URL live: https://signalpressworks.example
# JENIS SITUS: Marketplace / direktori — travel, vacation rentals / sewa penginapan
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage + halaman detail Mobbin)
# | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, Mobbin batch 3)
# Catatan: hex adalah perkiraan visual — dan pada situs ini TIDAK ADA satu pun nilai hex yang
# dipublikasikan Signal Press Works atau teramati secara visual, jadi tidak ada hex observasi; hex di build
# adalah perkiraan untuk keperluan render, bukan nilai stylesheet.
# ⚠️ TIDAK TERVERIFIKASI SECARA VISUAL: media layar Mobbin TIDAK TER-RENDER di Fase 0
# (persegi abu terang kosong, pesan "Unable to play media." di tengah; reload sama saja).
# TIDAK ADA teks, layout, warna, atau gambar layar Signal Press Works yang bisa dilihat di Fase 0.
# Seluruh isi visual di bawah ini berasal dari catatan Fase 1 Tole dan TIDAK TERVERIFIKASI
# secara visual. Spesifikasi lengkap: replika-airbnb-spesifikasi.md. Laporan perbedaan:
# replika-airbnb-laporan-beda.md. Replika hasil build: Signal Press Works/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Signal Press Works (https://signalpressworks.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Vacation rentals, cabins, beach houses, & more" tetap begitu.
  "$2,305 for 2 nights" tetap begitu. "5.0 out of 5 average rating" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — jangan mengarang
  "perbaikan" apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$1,550 for 2 nights" jangan jadi "$1,500".
  "4.78 out of 5 average rating" jangan jadi "4.8 out of 5 average rating".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah search bar (labelnya
  tidak tercatat), JANGAN tambah tautan nav/header (daftarnya tidak tercatat), JANGAN
  tambah footer (isinya tidak tercatat), JANGAN tambah harga per malam di samping total
  2 malam, JANGAN tambah baris panduan first-timer di bawah judul, JANGAN tambah
  kontrol panah di baris listing, JANGAN tambah field profil (avatar/nama/ringkasan
  review) — semuanya tidak terobservasi, meskipun audit/generation prompt format lama
  Tole merekomendasikannya.
- JANGAN UBAH MODEL INTERAKSI. Baris listing aslinya horizontal scrolling rows — tampilkan
  sebagai native horizontal scroll; jangan dibuat carousel berpaginasi, jangan ditambah
  kontrol panah. Jangan tambah hover lift/zoom foto, pop-in badge, atau scroll-reveal —
  tidak satu pun terobservasi.
- JANGAN UBAH DATA TERAMATI. Badge "Guest favorite" dipertahankan persis seperti tercatat
  (23 dari 24 kartu; kartu Nashville "$612" SENGAJA tanpa badge) — jangan dibatasi hanya
  untuk top-rated, meskipun audit format lama merekomendasikannya.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar desktop 1440×900 (judul + 3 baris listing +
  penanda profile screen) tetap begitu; jangan tambah halaman detail listing, halaman
  profil lengkap, atau halaman lain yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Heading "Stay in Gatlinburg" dan "Available in Indianapolis next
  weekend" tetap di barisnya masing-masing; "See all" tetap di tiap baris.
- JANGAN UBAH BERAT FONT. Headline bold, judul kartu medium/semi-bold, body regular —
  sesuai deskripsi Tole; jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang tercatat — jangan
  mengarang animasi apa pun.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto listing berhak cipta — pakai stand-in gradien
  netral yang paling mirip suasananya (hangat, terang) dan beri label penanda; catat itu
  sebagai perbedaan di laporan verifikasi. Jangan mendeskripsikan isi tiap foto — isinya
  tidak tercatat.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Bagian yang tidak tercatat
  diberi penanda "[… not recorded …]", bukan diisi karangan.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Signal Press Works — https://signalpressworks.example — Marketplace / direktori travel, vacation rentals /
sewa penginapan (homes, apartments, cabins, experiences). Pembuat: Signal Press Works, Inc.
Layar Mobbin: https://signalpressworks.example
("User / Group Profile" screen, menurut catatan Tole; capture berupa video).
Metadata Mobbin [Fase 0 — terverifikasi]: "Signal Press Works", "Web Screen", 1440×900,
"Last Updated 15 Oct 2024", "1 view, 1 download", tag "Hero Section, Homes, Minimal,
Travel", "Add to collection".
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch live homepage, 240 baris, listing-heavy +
halaman detail Mobbin) + Fase 0 22 Nov 2026, 21:20–21:22 WIB (browser — media tidak ter-render).

## 2. PETA SITUS
Marketplace multi-halaman (homepage listing + halaman detail listing + profile screen),
tetapi peta lengkap TIDAK tercatat. Homepage: https://signalpressworks.example Tiap listing tertaut
ke room page-nya dengan tanggal check-in/check-out di URL (URL tiap listing TIDAK tercatat).
Profile screen ("User / Group Profile" per Mobbin) untuk mengelola stays, review, dan
identitas — label/field persis TIDAK tercatat. Header/nav, search bar, footer TIDAK tercatat.
Halaman login/paywall tidak disebutkan di kedua sumber. Konten DINAMIS (listing, harga,
rating adalah data live) — nilai yang ditampilkan adalah snapshot 22 Nov 2026, bukan live.
Bahasa Inggris seperti yang teramati. Tidak ada video/audio/peta/3D yang teramati di konten
tercatat (video capture Mobbin bukan media situs Signal Press Works).

## 3. PALET WARNA
TIDAK ADA hex yang dipublikasikan Signal Press Works atau teramati secara visual. Deskripsi menurut
catatan Tole [tidak terverifikasi visual]: canvas putih bersih; teks utama hitam; aksen
coral-red khas Signal Press Works ("Rausch") dipakai hemat hanya untuk logo, primary CTA, dan badge
"Guest favorite"; permukaan kartu dan divider abu hangat lembut; fotografi listing hangat
dan terang dalam kartu bersudut membulat. Hex di build adalah PERKIRAAN VISUAL untuk
keperluan render, bukan nilai stylesheet: putih #ffffff, hitam #000000 / teks #222222,
coral-red #ff5a5f (perkiraan untuk "Rausch"), abu hangat #f7f7f7 / #ebebeb.

## 4. TIPOGRAFI
Satu keluarga sans-serif modern yang bersih di seluruh situs [Tole — tidak terverifikasi
visual]. Nama font TIDAK dinyatakan di halaman live — jangan karang nama font; saran Tole
"Inter or similar" adalah substitusi yang disarankan Tole, bukan nama font situs. Display
headline besar, bold, sentence-case; judul kartu medium; body regular 15–16px (perkiraan
Tole); label kecil untuk harga dan rating. Kartu foto bersudut membulat.

## 5. LAYOUT UMUM
Homepage browse-led: langsung membuka ke baris-baris listing per destinasi/tema dengan
tautan "See all". Satu pola kartu listing diulang di semua baris (satu pola kartu, satu
gaya badge, satu format harga "$X for 2 nights", satu format rating "X out of 5 average
rating"). Baris listing: horizontal scrolling rows. Lebar container maksimum, padding sisi,
dan jarak antar-section TIDAK tercatat (nilai di build adalah pendekatan, bukan observasi).

## 6. URUTAN SECTION (atas ke bawah)
Page title → Listing row 1 — Nashville (heading baris verbatim TIDAK tercatat) →
Listing row 2 — "Stay in Gatlinburg" → Listing row 3 — "Available in Indianapolis next
weekend" → User / Group Profile screen (penanda saja; isi TIDAK tercatat) → Footer
(TIDAK tercatat; tidak dibangun). Header/nav dan search bar TIDAK tercatat posisinya —
tidak dibangun.

## 7. PER SECTION (teks verbatim — semua [Tole — tidak terverifikasi visual])
### Page title
"Vacation rentals, cabins, beach houses, & more"
Sub-copy di bawah judul TIDAK tercatat (jangan dikarang; baris panduan first-timer yang
direkomendasikan audit format lama TIDAK ditambah).

### Header / navigasi
TIDAK TERCATAT — text fetch tidak menangkap daftar tautan nav/header atau label search bar.
Tidak ada nav, CTA header, atau search bar yang dibangun.

### Listing row 1 — Nashville (8 kartu; heading baris verbatim TIDAK tercatat)
Pola kartu: foto besar bersudut membulat, badge "Guest favorite" (sebagian besar kartu),
baris tipe properti + lokasi, harga untuk 2 malam, rating rata-rata persis.
1. "Guest favorite" — "Apartment in Downtown Nashville" — "$284 for 2 nights" — "4.78 out of 5 average rating"
2. "Guest favorite" — "Apartment in Downtown Nashville" — "$442 for 2 nights" — "4.91 out of 5 average rating"
3. "Guest favorite" — "Home in East Nashville" — "$756 for 2 nights" — "5.0 out of 5 average rating"
4. "Guest favorite" — "Apartment in Downtown Nashville" — "$789 for 2 nights" — "4.94 out of 5 average rating"
5. (TANPA badge "Guest favorite") — "Apartment in Downtown Nashville" — "$612 for 2 nights" — "4.91 out of 5 average rating"
6. "Guest favorite" — "Home in Nashville" — "$1,550 for 2 nights" — "4.97 out of 5 average rating"
7. "Guest favorite" — "Apartment in Downtown Nashville" — "$440 for 2 nights" — "4.96 out of 5 average rating"
8. "Guest favorite" — "Apartment in Downtown Nashville" — "$2,305 for 2 nights" — "4.98 out of 5 average rating"
Tautan baris: "See all".

### Listing row 2 — "Stay in Gatlinburg" (8 kartu)
1. "Guest favorite" — "Cabin in Sevierville" — "$492 for 2 nights" — "4.94 out of 5 average rating"
2. "Guest favorite" — "Cabin in Gatlinburg" — "$805 for 2 nights" — "5.0 out of 5 average rating"
3. "Guest favorite" — "Cabin in Gatlinburg" — "$1,264 for 2 nights" — "4.93 out of 5 average rating"
4. "Guest favorite" — "Cabin in Sevierville" — "$447 for 2 nights" — "4.97 out of 5 average rating"
5. "Guest favorite" — "Cabin in Sevierville" — "$496 for 2 nights" — "5.0 out of 5 average rating"
6. "Guest favorite" — "Cabin in Gatlinburg" — "$1,114 for 2 nights" — "5.0 out of 5 average rating"
7. "Guest favorite" — "Cabin in Gatlinburg" — "$543 for 2 nights" — "4.95 out of 5 average rating"
8. "Guest favorite" — "Home in Sevierville" — "$845 for 2 nights" — "5.0 out of 5 average rating"
Tautan baris: "See all".

### Listing row 3 — "Available in Indianapolis next weekend" (8 kartu)
1. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$327 for 2 nights" — "4.83 out of 5 average rating"
2. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$230 for 2 nights" — "4.82 out of 5 average rating"
3. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$415 for 2 nights" — "4.91 out of 5 average rating"
4. "Guest favorite" — "Home in Indianapolis" — "$298 for 2 nights" — "5.0 out of 5 average rating"
5. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$1,062 for 2 nights" — "4.95 out of 5 average rating"
6. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$335 for 2 nights" — "4.96 out of 5 average rating"
7. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$256 for 2 nights" — "4.96 out of 5 average rating"
8. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$355 for 2 nights" — "4.88 out of 5 average rating"
Tautan baris: "See all".

### User / Group Profile screen (layar yang di-capture Mobbin)
Layar profil pengguna/grup untuk mengelola stays, review, dan identitas. Label/field persis
TIDAK TERCATAT (capture video; label tidak terbaca; Fase 0 juga tidak bisa melihat medianya).
Hanya penanda "[Profile screen content not recorded]" — jangan bangun avatar/nama/ringkasan
review karangan.

### Foto listing
Isi foto tiap kartu TIDAK tercatat — hanya deskripsi umum "warm, bright, real-home imagery
in rounded-corner cards". Foto berhak cipta diganti stand-in gradien netral + label penanda.

### Footer / kontak
TIDAK TERCATAT — footer tidak ter-capture di fetch Tole. Tidak dibangun.

## 8. KOMPONEN & INTERAKSI
- Kartu listing: foto besar bersudut membulat, badge "Guest favorite", tipe properti + lokasi,
  harga 2 malam, rating bintang dengan rata-rata persis.
- Header baris destinasi dengan tautan "See all".
- Baris listing: horizontal scrolling rows (native horizontal scroll; TANPA kontrol panah).
- Profile screen (per Mobbin): layar profil pengguna/grup; isi tidak tercatat.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 5 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Listing rows horizontal scroll + scroll fade | scroll | Baris listing bergulir horizontal dengan kontrol panah dan fade di tepi baris | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Listing cards lift + photo zoom | hover | Kartu listing terangkat sedikit dengan zoom foto lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | "Guest favorite" badge pop-in | scroll | Badge muncul dengan pop lembut saat kartu masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Search bar expands on focus | klik | Search bar mengembang saat fokus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Teks scramble/glitch saat load | load | Tidak ada yang bisa diamati — layar tidak ter-render di Fase 0 ("Unable to play media.") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka capture/layar Signal Press Works yang ter-render dan amati teks saat load |
| 7 | Loader/preloader saat layar dimuat | load | Tidak ada yang bisa diamati — layar tidak ter-render di Fase 0 ("Unable to play media.") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka capture/layar Signal Press Works yang ter-render dan amati saat load |
| 8 | Count-up harga/rating listing | scroll | Tidak ada angka yang bisa diamati — layar tidak ter-render di Fase 0 ("Unable to play media.") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka capture/layar Signal Press Works yang ter-render dan amati angka listing |

- State empty/loading/error/hover/aktif — TIDAK tercatat. Filter/sort/pencarian, pagination, "load more", infinite scroll — TIDAK tercatat.

## 9. ALUR
Browse: telusuri baris listing per destinasi/tema → buka kartu listing (foto, tipe, lokasi,
harga 2 malam, rating rata-rata) → alur booking → profile ("User / Group Profile" per Mobbin)
untuk mengelola stays, review, dan identitas. Titik masuk pencarian TIDAK tercatat.
Langkah booking/checkout TIDAK tercatat. Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
Diamati hanya dari SATU text fetch desktop [Tole] + capture desktop 1440×900 yang tidak
ter-render [Fase 0]. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
Inferensi Tole bahwa baris horizontal-scroll "suggests a mobile-friendly pattern" adalah
inferensi, bukan observasi. Build: SATU layar desktop 1440×900 landscape; fallback responsif
dasar di CSS adalah ASUMSI build, bukan hasil observasi.

## 11. YANG TIDAK ADA
Tidak ada search bar yang terverifikasi; tidak ada daftar tautan nav/header yang terverifikasi;
tidak ada footer yang terverifikasi; tidak ada harga per malam di kartu tercatat; tidak ada
baris panduan first-timer di bawah judul; tidak ada kontrol panah baris, hover lift/zoom, pop-in
badge, atau scroll-reveal yang terverifikasi; tidak ada penjelasan cara kerja Signal Press Works untuk
pengunjung pertama di konten tercatat; tidak ada konten trust di luar rating; tidak ada form,
keranjang, checkout, popup, modal, atau banner cookie yang tercatat; tidak ada video, audio,
peta, atau penampil 3D yang teramati di konten tercatat. Rekomendasi format lama Tole
("ROBUSTNESS" + "ANIMATIONS & INTERACTIONS": tambah harga per malam, batasi badge, tambah
search bar + animasi, tambah baris panduan) adalah instruksi audit lama, BUKAN situs asli —
aturan Moy melarang: replika TIDAK menerapkannya.

## 12. YANG BELUM PASTI
- ⚠️ KRITIS — SELURUH ISI VISUAL TIDAK TERVERIFIKASI: media layar Mobbin tidak ter-render
  di Fase 0 ("Unable to play media.", reload sama saja). Perlu observasi ulang visual sebelum
  replika ini bisa dinyatakan akurat.
- KONFLIK SUMBER: layar Mobbin adalah "User / Group Profile" screen, tetapi isi listing di
  catatan Tole berasal dari TEXT FETCH LIVE HOMEPAGE — konten listing menggambarkan homepage
  live, BUKAN layar profil Mobbin. Layar profil itu sendiri tidak punya satu pun label terbaca.
- Ambiguitas tanggal: Tole menyebut crawl 9 Nov 2026 + detail page dibuka 22 Nov 2026;
  metadata Fase 0 menyebut "Last Updated 15 Oct 2024".
- Header/nav, search bar, heading baris Nashville, foto tiap listing, profile screen,
  halaman detail listing (isi + URL), footer, peta situs lengkap, halaman login/paywall —
  semuanya TIDAK tercatat.
- Warna: TIDAK ADA hex yang dipublikasikan atau teramati; hex di build adalah PERKIRAAN VISUAL.
  Nama font TIDAK dipublikasikan; "Inter or similar" adalah substitusi yang disarankan Tole.
- Lebar container, padding sisi, jarak antar-section, ukuran foto kartu, jumlah kartu terlihat
  per baris di 1440px — TIDAK tercatat.
- Hover states, animasi, perilaku responsif — TIDAK terverifikasi. Layout tablet/mobile —
  BELUM TERVERIFIKASI.
- Harga dan rating adalah snapshot 22 Nov 2026 — bisa berubah; tanggal check-in/check-out di
  balik tiap tautan listing TIDAK tercatat.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.
- Skor audit Tole (Visual 9, Konsistensi 9, UX 7, Tipografi 8, Layout 8, Aksesibilitas 7,
  Profesionalisme 9) adalah penilaian subjektif Tole dari text fetch — bukan fakta situs.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- SATU layar desktop 1440×900: Signal Press Works/index.html, self-contained (inline CSS+JS).
- Isi: judul halaman + 3 baris listing × 8 kartu (semua teks verbatim di atas) + penanda
  profile screen + penanda header/footer yang tidak tercatat. Pita penanda "NOT VISUALLY
  VERIFIED" di atas halaman (bukan bagian situs asli) + label penanda "[… not recorded …]"
  di bagian yang tidak tercatat.
- TIDAK dibangun: search bar, daftar tautan nav, footer, harga per malam, pembatasan badge,
  kontrol panah baris, hover lift/zoom, pop-in badge, scroll-reveal, field profil karangan,
  halaman detail listing.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Foto berhak cipta: pakai stand-in gradien netral + label penanda; catat sebagai perbedaan
  di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.
CATATAN: pada pass ini perbandingan berdampingan LIVE tidak dilakukan — dan TIDAK BISA dilakukan
secara bermakna sebelum ada observasi visual, karena media Mobbin tidak ter-render. Itu
dicatat sebagai item Critical pertama di laporan verifikasi.

# HASIL YANG DIHARAPKAN
1. `replika-airbnb-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-airbnb-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-airbnb-final.md` — file ini.
4. Replika hasil build: `Signal Press Works/index.html`.
