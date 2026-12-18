# SPESIFIKASI REPLIKA — Signal Press Works (signalpressworks.example)
# URL layar Mobbin: https://signalpressworks.example
# URL live: https://signalpressworks.example
# JENIS SITUS: Marketplace / direktori — travel, vacation rentals / sewa penginapan (homes, apartments, cabins)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage + halaman detail Mobbin).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, Mobbin batch 3).
# Catatan: hex adalah perkiraan visual — dan pada situs ini TIDAK ADA satu pun nilai hex yang
# dipublikasikan Signal Press Works atau teramati secara visual, jadi tidak ada hex yang diberikan di bawah
# ini kecuali yang ditandai eksplisit sebagai perkiraan untuk keperluan build.
# ⚠️ TIDAK TERVERIFIKASI SECARA VISUAL — PERINGATAN UTAMA: media layar Mobbin TIDAK TER-RENDER
# di Fase 0 (persegi abu terang kosong dengan pesan "Unable to play media." di tengah; reload
# menghasilkan hasil yang sama). TIDAK ADA teks, layout, warna, atau gambar layar Signal Press Works yang
# bisa dilihat di Fase 0. Seluruh isi visual di spesifikasi ini berasal dari catatan Fase 1
# Tole (prompt.md) dan TIDAK TERVERIFIKASI secara visual. Setiap fakta di bawah ini diberi
# label sumbernya: [Tole — tidak terverifikasi visual] atau [Fase 0 — terverifikasi].
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/25-airbnb/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian Signal Press Works).

---

## 1. IDENTITAS
- Nama situs: Signal Press Works
- URL live: https://signalpressworks.example
- URL layar Mobbin: https://signalpressworks.example
- JENIS SITUS: Marketplace / direktori — travel, vacation rentals / sewa penginapan (homes, apartments, cabins, experiences). Pembuat: Signal Press Works, Inc. [Tole — tidak terverifikasi visual]
- Layar yang di-capture Mobbin: "User / Group Profile" screen (menurut catatan Tole; capture berupa video di Mobbin). [Tole — tidak terverifikasi visual; Fase 0 tidak bisa melihat isi capture-nya]
- Judul halaman (page title): "Vacation rentals, cabins, beach houses, & more". [Tole — tidak terverifikasi visual]
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage tanggal 22 Nov 2026 (240 baris, listing-heavy) ditambah halaman detail Mobbin — BUKAN dari screenshot/rendered browser. Fase 0 membuka layar Mobbin di browser dan media TIDAK TER-RENDER.
- Metadata Mobbin [Fase 0 — terverifikasi]: "Signal Press Works", "Web Screen", 1440×900, "Last Updated 15 Oct 2024", "1 view, 1 download", tag "Hero Section, Homes, Minimal, Travel", "Add to collection".
- Tech stack live site: tidak dipublikasikan di halaman [Tole]. Gallery score: tidak dipublikasikan [Tole].

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (marketplace) — homepage listing + halaman detail listing (room page) + profile screen — tetapi peta lengkap TIDAK tercatat di kedua sumber; lihat section 12.
- Homepage: https://signalpressworks.example — judul "Vacation rentals, cabins, beach houses, & more". [Tole — tidak terverifikasi visual]
- Halaman detail listing: tiap listing tertaut ke room page-nya dengan tanggal check-in/check-out di URL [Tole — tidak terverifikasi visual]. URL tiap listing TIDAK tercatat — lihat section 12.
- Profile screen ("User / Group Profile" per Mobbin): layar profil pengguna/grup untuk mengelola stays, review, dan identitas [Tole — tidak terverifikasi visual]. Label/field persisnya TIDAK tercatat — lihat section 12.
- Header/nav, search bar, footer: TIDAK TERCATAT — text fetch Tole tidak menangkap daftar tautan nav/header atau label search bar [Tole]. Lihat section 12.
- Halaman login/paywall: tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada dan apa isinya — lihat section 12.
- Urutan replikasi pada pass ini: SATU layar desktop 1440×900 berisi homepage (judul + 3 baris listing) + penanda profile screen (isi tidak tercatat). Halaman detail listing TIDAK dibangun pada pass ini (isinya tidak tercatat).
- Sifat konten: DINAMIS — listing, harga, dan rating adalah data live (harga total 2 malam dengan tanggal tetap di tautan) [Tole]. Nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026, bukan live. Tidak ada video, audio, peta, atau embed 3D yang teramati di konten tercatat [Tole]; capture Mobbin sendiri berupa video, tetapi itu video capture Mobbin, bukan media situs Signal Press Works. Bahasa: Inggris seperti yang teramati — tidak ditemukan pemilih bahasa di konten tercatat. Mode gelap/terang: tidak tercatat.

## 3. PALET WARNA
- TIDAK ADA nilai hex yang dipublikasikan Signal Press Works di situsnya, dan TIDAK ADA warna yang teramati secara visual di Fase 0 — jadi TIDAK ADA hex observasi di section ini. [Tole + Fase 0]
- Deskripsi warna menurut catatan Tole [Tole — tidak terverifikasi visual]:
  - Canvas halaman: putih bersih.
  - Teks utama (heading dan body): hitam.
  - Aksen: coral-red khas Signal Press Works ("Rausch") — dipakai hemat hanya untuk logo, primary CTA, dan badge "Guest favorite".
  - Permukaan kartu dan divider: abu hangat lembut (soft warm-grey).
  - Fotografi listing mendominasi: imagery rumah asli yang hangat dan terang, dalam kartu bersudut membulat.
- Untuk keperluan build, CSS memakai perkiraan visual berikut — DITANDAI SEBAGAI PERKIRAAN, bukan nilai stylesheet: putih #ffffff (perkiraan visual), hitam #000000 / teks #222222 (perkiraan visual), coral-red #ff5a5f (perkiraan visual untuk "Rausch"), abu hangat #f7f7f7 / #ebebeb (perkiraan visual). Nilai-nilai ini TIDAK terverifikasi terhadap situs asli dan harus diganti bila hex teridentifikasi dari sumber tepercaya.

## 4. TIPOGRAFI
- Satu keluarga sans-serif modern yang bersih di seluruh situs [Tole — tidak terverifikasi visual]. Nama font TIDAK dinyatakan di mana pun di halaman live — jadi nama font TIDAK diberikan; dideskripsikan, bukan dinamai [Tole].
- Display headline: besar, bold, sentence-case [Tole — tidak terverifikasi visual].
- Judul kartu: medium [Tole — tidak terverifikasi visual].
- Body copy: regular, 15–16px menurut catatan Tole [Tole — tidak terverifikasi visual; ukuran ini perkiraan Tole, bukan nilai stylesheet].
- Label kecil untuk harga ("$284 for 2 nights") dan rating ("4.78 out of 5 average rating") [Tole — tidak terverifikasi visual].
- Berat font: tidak ada berat yang terverifikasi dari observasi visual — jangan dikarang; build memakai bold untuk headline/judul kartu dan regular untuk body, mengikuti deskripsi Tole.
- Radius sudut: kartu foto bersudut membulat (rounded corners) [Tole — tidak terverifikasi visual]. Bayangan: tidak tercatat. Divider: permukaan abu hangat lembut [Tole].

## 5. LAYOUT UMUM
- Homepage browse-led: halaman langsung membuka ke baris-baris listing yang dikelompokkan per destinasi/tema, dengan tautan "See all" [Tole — tidak terverifikasi visual].
- Pola kartu listing tunggal yang diulang di semua baris: satu pola kartu, satu gaya badge, satu format harga ("$X for 2 nights"), satu format rating ("X out of 5 average rating"); repetisi itu adalah sistemnya [Tole — tidak terverifikasi visual].
- Lebar maksimum container, padding sisi, dan jarak antar-section: TIDAK tercatat di kedua sumber — lihat section 12. Build memakai satu kolom terpusat dengan padding sisi dan jarak antar-baris yang wajar untuk viewport 1440×900; nilai-nilai itu adalah pendekatan build, bukan hasil observasi.
- Baris listing: horizontal scrolling rows [Tole — tidak terverifikasi visual].

## 6. URUTAN SECTION PER HALAMAN
Homepage / layar yang dibangun (atas ke bawah) — urutan mengikuti catatan Tole §3:
1. Page title — "Vacation rentals, cabins, beach houses, & more"
2. Listing row 1 — Nashville (label baris menurut Tole; heading baris verbatim TIDAK tercatat — lihat section 12)
3. Listing row 2 — "Stay in Gatlinburg"
4. Listing row 3 — "Available in Indianapolis next weekend"
5. User / Group Profile screen (layar yang di-capture Mobbin; label/field persis TIDAK tercatat — hanya penanda)
6. Footer — TIDAK tercatat (tidak ter-capture di fetch Tole); tidak dibangun.
- Header/nav dan search bar TIDAK tercatat posisinya — tidak dibangun (lihat section 12).
- Urutan relatif profile screen terhadap baris listing mengikuti urutan tercantum di catatan Tole §11.D ("Title → destination rows (Nashville → Gatlinburg → Indianapolis) → profile screen (Mobbin) → footer (not captured)").

## 7. PER SECTION
### 7.1 Page title
- Judul (verbatim) [Tole — tidak terverifikasi visual]: "Vacation rentals, cabins, beach houses, & more"
- Sub-copy di bawah judul: TIDAK tercatat — jangan dikarang. Catatan format lama Tole merekomendasikan MENAMBAH satu baris panduan first-timer ("Book unique homes hosted by locals — free cancellation on many stays" — hanya jika benar); itu rekomendasi audit, BUKAN situs asli. Aturan Moy melarang menambah teks: replika TIDAK menambahkan baris itu. Lihat laporan verifikasi.
- Search bar: label TIDAK tercatat [Tole]. Generation prompt format lama Tole menyuruh me-render "simple destination/dates/guests search bar" — itu instruksi format lama, BUKAN hasil observasi. Aturan Moy melarang menambah elemen yang tidak terobservasi: replika TIDAK membangun search bar; posisinya ditandai sebagai tidak tercatat. Lihat laporan verifikasi.

### 7.2 Header / navigasi
- TIDAK TERCATAT. Text fetch Tole tidak menangkap daftar tautan nav/header atau label search bar [Tole]. Logo Signal Press Works (coral-red "Rausch") disebutkan hanya sebagai pemakaian warna aksen [Tole], bukan sebagai hasil observasi posisi/bentuk logo. TIDAK ADA tautan nav, CTA header, atau kolom pencarian yang dibangun — semuanya ditandai sebagai tidak tercatat. Lihat section 12.

### 7.3 Listing row 1 — Nashville (8 kartu)
- Heading baris verbatim: TIDAK tercatat. "Nashville" di sini adalah label baris dari catatan Tole, bukan heading yang dikutip dari situs [Tole]. Di replika, baris ini diberi penanda, bukan heading karangan.
- Pola kartu (berlaku untuk semua baris): foto besar bersudut membulat, badge "Guest favorite" (pada sebagian besar kartu), baris tipe properti + lokasi, harga untuk 2 malam, rating rata-rata persis [Tole — tidak terverifikasi visual].
- Isi tiap kartu (verbatim) [Tole — tidak terverifikasi visual]:
  1. "Guest favorite" — "Apartment in Downtown Nashville" — "$284 for 2 nights" — "4.78 out of 5 average rating"
  2. "Guest favorite" — "Apartment in Downtown Nashville" — "$442 for 2 nights" — "4.91 out of 5 average rating"
  3. "Guest favorite" — "Home in East Nashville" — "$756 for 2 nights" — "5.0 out of 5 average rating"
  4. "Guest favorite" — "Apartment in Downtown Nashville" — "$789 for 2 nights" — "4.94 out of 5 average rating"
  5. (TANPA badge "Guest favorite") — "Apartment in Downtown Nashville" — "$612 for 2 nights" — "4.91 out of 5 average rating"
  6. "Guest favorite" — "Home in Nashville" — "$1,550 for 2 nights" — "4.97 out of 5 average rating"
  7. "Guest favorite" — "Apartment in Downtown Nashville" — "$440 for 2 nights" — "4.96 out of 5 average rating"
  8. "Guest favorite" — "Apartment in Downtown Nashville" — "$2,305 for 2 nights" — "4.98 out of 5 average rating"
- Tautan baris (verbatim): "See all" [Tole — tidak terverifikasi visual].
- PERHATIAN: kartu ke-5 TIDAK membawa badge — itu sesuai catatan Tole dan dipertahankan apa adanya. Generation prompt format lama Tole menyuruh "reserve the 'Guest favorite' badge for a genuinely small share of listings (top-rated only)" — itu rekomendasi "perbaikan" audit, BUKAN situs asli. Aturan Moy melarang mengubah data teramati: replika MEMPERTAHANKAN badge persis seperti tercatat (7 dari 8 kartu di baris ini). Lihat laporan verifikasi.

### 7.4 Listing row 2 — "Stay in Gatlinburg" (8 kartu)
- Heading baris (verbatim) [Tole — tidak terverifikasi visual]: "Stay in Gatlinburg"
- Isi tiap kartu (verbatim) [Tole — tidak terverifikasi visual]:
  1. "Guest favorite" — "Cabin in Sevierville" — "$492 for 2 nights" — "4.94 out of 5 average rating"
  2. "Guest favorite" — "Cabin in Gatlinburg" — "$805 for 2 nights" — "5.0 out of 5 average rating"
  3. "Guest favorite" — "Cabin in Gatlinburg" — "$1,264 for 2 nights" — "4.93 out of 5 average rating"
  4. "Guest favorite" — "Cabin in Sevierville" — "$447 for 2 nights" — "4.97 out of 5 average rating"
  5. "Guest favorite" — "Cabin in Sevierville" — "$496 for 2 nights" — "5.0 out of 5 average rating"
  6. "Guest favorite" — "Cabin in Gatlinburg" — "$1,114 for 2 nights" — "5.0 out of 5 average rating"
  7. "Guest favorite" — "Cabin in Gatlinburg" — "$543 for 2 nights" — "4.95 out of 5 average rating"
  8. "Guest favorite" — "Home in Sevierville" — "$845 for 2 nights" — "5.0 out of 5 average rating"
- Tautan baris (verbatim): "See all" [Tole — tidak terverifikasi visual].

### 7.5 Listing row 3 — "Available in Indianapolis next weekend" (8 kartu)
- Heading baris (verbatim) [Tole — tidak terverifikasi visual]: "Available in Indianapolis next weekend"
- Isi tiap kartu (verbatim) [Tole — tidak terverifikasi visual]:
  1. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$327 for 2 nights" — "4.83 out of 5 average rating"
  2. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$230 for 2 nights" — "4.82 out of 5 average rating"
  3. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$415 for 2 nights" — "4.91 out of 5 average rating"
  4. "Guest favorite" — "Home in Indianapolis" — "$298 for 2 nights" — "5.0 out of 5 average rating"
  5. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$1,062 for 2 nights" — "4.95 out of 5 average rating"
  6. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$335 for 2 nights" — "4.96 out of 5 average rating"
  7. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$256 for 2 nights" — "4.96 out of 5 average rating"
  8. "Guest favorite" — "Apartment in Downtown Indianapolis" — "$355 for 2 nights" — "4.88 out of 5 average rating"
- Tautan baris (verbatim): "See all" [Tole — tidak terverifikasi visual].

### 7.6 User / Group Profile screen (layar yang di-capture Mobbin)
- Deskripsi menurut Tole: layar profil untuk pengguna atau grup, untuk mengelola stays, review, dan identitas [Tole — tidak terverifikasi visual].
- Label/field persis: TIDAK TERCATAT — capture Mobbin berupa video sehingga label field tidak terbaca di text fetch [Tole]. Fase 0 juga tidak bisa melihat capture-nya (media tidak ter-render) [Fase 0 — terverifikasi].
- Generation prompt format lama Tole menyuruh me-render "a simple profile header (avatar, name, review summary) in the same card style" — itu karangan, BUKAN hasil observasi. Aturan Moy melarang mengarang: replika TIDAK membangun avatar/nama/ringkasan review karangan; section ini hanya penanda "[Profile screen content not recorded…]". Lihat laporan verifikasi.
- Catatan Tole bahwa "Mobbin's similar screens for this pattern are rating summaries, stays filter modals, property details popups and map pins" adalah deskripsi pola layar serupa di Mobbin, BUKAN isi layar ini — jangan dibangun sebagai elemen layar ini.

### 7.7 Foto listing
- Foto tiap listing: TIDAK dideskripsikan per kartu di catatan Tole — hanya deskripsi umum "warm, bright, real-home imagery in rounded-corner cards" [Tole — tidak terverifikasi visual]. Isi foto tiap kartu TIDAK tercatat; jangan dikarang deskripsi per foto.
- Foto berhak cipta tidak disalin mentah — replika memakai stand-in gradien netral per kartu dan mencatatnya sebagai perbedaan di laporan verifikasi.

### 7.8 Footer / kontak
- TIDAK TERCATAT — footer tidak ter-capture di fetch Tole [Tole]. Tidak ada teks footer, tautan legal, email, telepon, alamat, atau baris copyright yang dibangun. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Kartu listing: foto besar bersudut membulat, badge "Guest favorite", baris tipe properti + lokasi, harga untuk 2 malam, rating bintang dengan rata-rata persis [Tole — tidak terverifikasi visual].
- Header baris destinasi dengan tautan "See all" [Tole — tidak terverifikasi visual].
- Baris listing: horizontal scrolling rows [Tole — tidak terverifikasi visual]. Di replika, baris memakai native horizontal scroll (overflow-x) — TIDAK ditambah kontrol panah.
- Profile screen (per Mobbin): layar profil pengguna/grup [Tole — tidak terverifikasi visual; isi tidak tercatat].
- YANG TIDAK DIBANGUN karena tidak terobservasi (generation prompt format lama Tole menyuruhnya, tetapi aturan Moy melarang — lihat laporan verifikasi):
  - Kontrol panah (arrow controls) di baris listing + "subtle scroll fade at the row edge" — tidak tercatat di audit Tole; JANGAN dibangun.
  - "Listing cards lift slightly on hover with a gentle photo zoom" — hover state tidak terverifikasi [Tole §2: "hover states … were not observed"]; JANGAN dibangun.
  - "'Guest favorite' badge has a soft pop-in when the card enters view" — animasi tidak terobservasi; JANGAN dibangun.
  - "Search bar expands on focus" — search bar tidak tercatat; JANGAN dibangun.
  - "Smooth scroll-triggered section reveals" — animasi scroll tidak terobservasi; JANGAN dibangun.
  - Harga per malam di samping total 2 malam — TIDAK ada di situs tercatat; JANGAN ditambah.
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber. Filter/sort/pencarian, pagination, "load more", infinite scroll — TIDAK tercatat di konten yang ada.
- Animasi transien (scramble/glitch): tidak ada yang tercatat.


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
## 9. ALUR (jika ada)
- Alur browse menurut catatan Tole [Tole — tidak terverifikasi visual]: telusuri baris listing per destinasi/tema → buka kartu listing (foto, tipe, lokasi, harga 2 malam, rating rata-rata) → alur booking → profile ("User / Group Profile" per Mobbin) untuk mengelola stays, review, dan identitas.
- Titik masuk pencarian (search entry point): TIDAK tercatat di fetch [Tole] — alur pencarian tidak bisa ditulis; jangan dikarang.
- Alur booking/checkout: langkah-langkahnya TIDAK tercatat — tidak dibangun, tidak ditulis.
- Tidak ada transaksi yang diselesaikan saat observasi; tidak ada form yang dikirim.

## 10. RESPONSIF
- Diamati hanya dari SATU text fetch desktop [Tole] — dan Fase 0 hanya melihat capture desktop 1440×900 yang tidak ter-render.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Catatan Tole bahwa baris listing "horizontally scrollable by design, which suggests a mobile-friendly pattern" adalah INFERENSI Tole, bukan hasil observasi — dicatat sebagai inferensi, bukan fakta.
- Build pada pass ini: SATU layar desktop 1440×900 landscape. Fallback responsif dasar di CSS (kartu mengecil di viewport sempit) adalah ASUMSI build, bukan hasil observasi — ditandai sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada search bar yang terverifikasi — label search bar tidak tercatat [Tole]; search bar TIDAK dibangun.
- Tidak ada daftar tautan nav/header yang terverifikasi [Tole]; nav TIDAK dibangun.
- Tidak ada footer yang terverifikasi [Tole]; footer TIDAK dibangun.
- Tidak ada harga per malam di samping total 2 malam pada kartu tercatat [Tole]; harga per malam TIDAK ditambah (meski audit format lama merekomendasikannya).
- Tidak ada baris panduan first-timer di bawah judul pada situs tercatat [Tole]; baris itu TIDAK ditambah (meski audit format lama merekomendasikannya).
- Tidak ada kontrol panah baris, efek hover lift/zoom foto, pop-in badge, atau scroll-reveal yang terverifikasi [Tole]; semuanya TIDAK dibangun (meski generation prompt format lama menyuruhnya).
- Tidak ada penjelasan cara kerja Signal Press Works untuk pengunjung pertama di konten tercatat [Tole §6]; tidak ada konten trust di luar rating [Tole §6].
- Tidak ada form, keranjang, checkout, popup, modal, atau banner cookie yang tercatat di konten yang ada.
- Tidak ada video, audio, peta, atau penampil 3D yang teramati di konten tercatat (video capture Mobbin bukan media situs Signal Press Works).
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "ANIMATIONS & INTERACTIONS" di generation prompt-nya) merekomendasikan MENAMBAH harga per malam, MEMBATASI badge "Guest favorite" hanya untuk top-rated, MENAMBAH search bar, dan MENAMBAH animasi (panah, hover lift, pop-in, scroll reveal) — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- ⚠️ KRITIS — SELURUH ISI VISUAL TIDAK TERVERIFIKASI: media layar Mobbin tidak ter-render di Fase 0 ("Unable to play media.", reload sama saja) [Fase 0 — terverifikasi]. TIDAK ADA satu pun teks, layout, warna, atau gambar layar Signal Press Works yang bisa dilihat di Fase 0. Seluruh isi visual spesifikasi ini berasal dari catatan Fase 1 Tole dan ditandai "[Tole — tidak terverifikasi visual]" di tiap tempat. Perlu observasi ulang visual (rendered browser / capture Mobbin yang bisa diputar) sebelum replika ini bisa dinyatakan akurat.
- KONFLIK SUMBER — APA YANG SEBENARNYA DI-CAPTURE MOBBIN: catatan Tole menyebut layar Mobbin adalah "User / Group Profile" screen, tetapi isi listing di catatan Tole berasal dari TEXT FETCH LIVE HOMEPAGE (signalpressworks.example), bukan dari layar Mobbin itu. Jadi konten listing (3 baris, 24 kartu) menggambarkan homepage live, BUKAN layar profil yang di-capture Mobbin. Layar profil itu sendiri tidak punya satu pun label yang terbaca. Build pada pass ini mengikuti konten listing Tole (satu-satunya konten yang tercatat) + penanda profile screen; hubungan antara layar Mobbin dan homepage live TIDAK terverifikasi.
- KONFLIK/AMBIGUITAS — TANGGAL CRAWL: catatan Tole menyebut Mobbin screen "crawled 9 Nov 2026" dan "Mobbin detail page opened 22 Nov 2026", sementara metadata Fase 0 menyebut "Last Updated 15 Oct 2024". Apakah "Last Updated" itu tanggal capture atau tanggal metadata Mobbin — tidak bisa ditentukan dari sumber yang ada.
- Header/nav: daftar tautan, logo (posisi/bentuk), CTA, kolom pencarian — TIDAK tercatat [Tole]. Perlu cek rendered browser.
- Search bar: label (destination, dates, guests) TIDAK tercatat [Tole]. Perlu cek rendered browser.
- Heading baris Nashville: TIDAK tercatat verbatim [Tole]. Perlu cek live.
- Foto tiap listing: isi per foto TIDAK tercatat [Tole]; hanya deskripsi umum. Perlu cek live.
- Profile screen: semua label/field (avatar, nama, review, stays, filter, modal, map pin) TIDAK tercatat [Tole + Fase 0]. Perlu cek capture Mobbin yang bisa diputar atau layar profil live.
- Halaman detail listing (room page): isi TIDAK tercatat; URL tiap listing TIDAK tercatat [Tole]. Tidak dibangun pada pass ini.
- Footer: semua teks/tautan/kontak/copyright TIDAK tercatat [Tole]. Tidak dibangun.
- Peta situs lengkap (semua halaman + hierarki + URL): TIDAK tercatat di kedua sumber.
- Halaman di balik login/paywall: tidak disebutkan di kedua sumber — isi tidak teramati, tidak dibangun.
- Warna: TIDAK ADA hex yang dipublikasikan atau teramati [Tole + Fase 0]; hex di build (#ffffff, #ff5a5f, dst.) adalah PERKIRAAN VISUAL untuk keperluan render, bukan nilai stylesheet. Nama font TIDAK dipublikasikan [Tole]; saran Tole memakai "Inter or similar" adalah substitusi yang disarankan Tole, bukan nama font situs.
- Lebar container maksimum, padding sisi, jarak antar-section, ukuran foto kartu, jumlah kartu terlihat per baris di 1440px: TIDAK tercatat.
- Hover states, animasi, dan perilaku responsif: TIDAK terverifikasi [Tole §2]. Inferensi Tole bahwa baris horizontal-scroll "suggests a mobile-friendly pattern" adalah inferensi, bukan observasi.
- Layout tablet/mobile: BELUM TERVERIFIKASI.
- Harga dan rating: snapshot observasi 22 Nov 2026 [Tole] — harga live bisa berubah; nilai ini adalah snapshot, bukan live. Tanggal check-in/check-out di balik tiap tautan listing TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): "Vacation rentals, cabins, beach houses, & more" adalah page title menurut Tole — apakah itu title tag atau heading halaman tidak dibedakan di catatan Tole.
- Foto/gambar berhak cipta: foto listing tidak bisa disalin mentah — replika memakai stand-in gradien netral dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Skor audit Tole (Visual Quality 9, UI Consistency 9, UX Quality 7, Typography 8, Layout 8, Accessibility 7, Overall Professionalism 9) adalah penilaian subjektif Tole dari text fetch — BUKAN fakta situs; tidak dipakai sebagai dasar build.
