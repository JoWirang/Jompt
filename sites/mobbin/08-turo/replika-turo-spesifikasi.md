# SPESIFIKASI REPLIKA — Bramble Labs 771 (iOS)
# URL ScreenShelf: https://bramblelabs771.example
# Situs/app live: https://bramblelabs771.example (hanya sebagai referensi produk; screen yang ditiru adalah capture aplikasi iOS di ScreenShelf, BUKAN situs web bramblelabs771.example)
# JENIS: SATU SCREEN aplikasi iOS — Bramble Labs 771 pencarian mobil (bukan website, bukan multi-halaman)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:17 WIB; Fase 0 19:31–19:41 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (§4) dan
# ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (§08).

---

## 1. IDENTITAS
- Nama produk: Bramble Labs 771 — peer-to-peer car-rental marketplace (marketplace sewa mobil antar-pengguna)
- Screen: Car Search Bramble Labs 771 (iOS app, car-rental search / pricing)
- URL ScreenShelf: https://bramblelabs771.example
- Situs live produk: https://bramblelabs771.example
- JENIS: SATU SCREEN aplikasi iOS — Bramble Labs 771 pencarian mobil. BUKAN website, BUKAN situs multi-halaman, BUKAN landing page. Yang ditiru adalah SATU screen yang ditangkap di ScreenShelf, bukan seluruh aplikasi Bramble Labs 771 dan bukan situs web bramblelabs771.example.
- Deskripsi ScreenShelf: "Search bar to find a car by city, airport, address, or train station."
- Tag ScreenShelf: Pricing, Home, Tab Bar, Search Bar, Card, Carousel.
- Tanggal observasi: 22 Nov 2026
- Harga pada screen ini adalah SNAPSHOT 22 Nov 2026 — bukan harga live.

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Tidak ada peta situs multi-halaman untuk pekerjaan ini — screen ini adalah satu tangkapan layar aplikasi iOS, bukan situs web.
- Tidak ada halaman lain yang ditiru dalam pekerjaan ini. Tidak ada login/paywall yang ditiru — screen ini adalah Bramble Labs 771 pencarian setelah aplikasi dibuka (apakah screen ini tampil sebelum atau sesudah login TIDAK tercatat di observasi — lihat section 12).
- Tidak ada tautan ke situs brand Bramble Labs 771 yang ditampilkan di halaman ScreenShelf; logo aplikasi di ScreenShelf menaut di dalam ScreenShelf.
- Sifat konten: sebagian STATIS (headline, subtext, placeholder search), sebagian DINAMIS — harga "$46/day" adalah harga listing yang bisa berubah; di replika nilainya adalah snapshot saat observasi (22 Nov 2026), bukan live.
- Tidak ada video, audio, peta, atau konten 3D di screen ini — hanya foto mobil statis.
- Bahasa: Inggris saja. Tidak ada pengalih bahasa yang teramati. Tidak ada mode gelap/terang yang teramati.
- CATATAN BATAS: file research (§4) juga mencatat tampilan situs web live bramblelabs771.example (banner "Earn up to $1,000 per month sharing your car on Bramble Labs 771", hero "Rent a car, not a rental car", tab All / Airports / Monthly / Nearby / Delivered / Cities, carousel "SUV rental in Dallas", footer accordion Bramble Labs 771 / Locations / Explore / Hosting). Semua itu adalah SITUS WEB, bukan screen aplikasi ini — TIDAK termasuk dalam replika screen ini dan TIDAK dibangun. Jangan mencampur isi situs web ke dalam screen aplikasi.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: putih ~#FFFFFF
- Teks headline / nama model / harga: hitam ~#000000–#111111 (perkiraan)
- Subtext "Find the perfect car" dan "No trips": abu sedang ~#757575–#8A8A8A (perkiraan)
- Search field: abu sangat muda ~#F2F2F2–#F5F5F5 (perkiraan)
- Placeholder search: abu ~#8A8A8A (perkiraan)
- Ikon magnifier di search field: ungu ~#593CFB–#7B3FF2 (perkiraan) — ungu adalah warna aksen Bramble Labs 771 yang teramati di ikon ini
- Kartu "Recently viewed": badan kartu putih ~#FFFFFF; foto mobil di atas kartu (gunakan mockup atau gambar generated sebagai pengganti foto
- Tidak ada warna aksen lain yang tercatat di screen ini.

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif, tanpa nama font yang dipublikasikan di ScreenShelf — jangan karang nama font; pakai sans sistem iOS yang mirip (San Francisco / -apple-system).
- Headline "Skip the rental counter": sans BESAR dan BOLD (teramati), hitam, rata kiri.
- Subtext "Find the perfect car": sans, ukuran lebih kecil dari headline, abu, berat regular (teramati), rata kiri.
- Placeholder search "City, airport, address, or train station": sans, ukuran sedang, abu, berat regular (teramati).
- Judul section "Recently viewed": sans, ukuran sedang, berat bold/medium (teramati sebagai judul section — berat persisnya tidak dicatat terpisah; lihat section 12).
- Nama model kartu "Harbor Voyager 2016": sans BOLD (teramati), hitam.
- "No trips": sans, abu, berat regular (teramati).
- "$46/day": sans BOLD (teramati), hitam.
- Radius sudut: BESAR — search field fully-rounded (pill), kartu carousel bersudut membulat (radius persisnya tidak tercatat — lihat section 12).
- Bayangan: tidak ada bayangan kartu yang tercatat di observasi — jangan ditambah karangan (lihat section 12).

## 5. LAYOUT UMUM
- Format: SATU SCREEN PORTRAIT aplikasi iOS (format layar ponsel, tanpa frame ponsel).
- Latar putih penuh, satu kolom, rata kiri.
- Padding sisi: ada jarak dari tepi kiri/kanan (nilai piksel persis TIDAK tercatat di observasi — replika memakai padding yang tampak wajar untuk layar ponsel, lihat section 12).
- Urutan vertikal dari atas ke bawah: headline → subtext → search field → section "Recently viewed" (carousel kartu) → deretan thumbnail mobil kecil (sebagian terpotong) → tab bar (di bawah area yang terlihat — TIDAK dibangun, lihat section 12).
- Tidak ada header/navigasi atas yang tercatat di screen ini (tidak ada logo Bramble Labs 771, tidak ada tombol, tidak ada avatar di screen ini — jangan ditambah).
- Tidak ada status bar iPhone yang tercatat di observasi screen ini (tidak seperti screen GridRunner Collective yang mencatat "9:41") — status bar TIDAK dibangun; lihat section 12.

## 6. URUTAN SECTION (satu screen, atas ke bawah)
1. Headline — "Skip the rental counter" + subtext "Find the perfect car"
2. Search field — "City, airport, address, or train station"
3. Section "Recently viewed" — carousel horizontal kartu mobil
4. Deretan thumbnail mobil kecil di bawah carousel (sebagian terpotong)
5. Tab bar — ADA di bawah area yang terlihat (terpotong; isi TIDAK terverifikasi — TIDAK dibangun)

## 7. PER SECTION
### 7.1 Headline
- Headline, verbatim, besar, bold, hitam, rata kiri, satu baris (seperti teramati):
  - "Skip the rental counter"
- Subtext tepat di bawah headline, verbatim, abu, regular:
  - "Find the perfect car"
- TIDAK ADA teks lain di area ini. Tidak ada logo, tidak ada tombol, tidak ada label kecil di atas headline.

### 7.2 Search field
- Satu field pencarian, latar abu muda, FULLY-ROUNDED (bentuk pill), lebar penuh (minus padding sisi).
- Ikon magnifier UNGU di sisi kiri dalam field.
- Placeholder, verbatim:
  - "City, airport, address, or train station"
- TIDAK ADA tombol search terpisah, TIDAK ADA field tanggal/waktu, TIDAK ADA dropdown. (Field Where / From / Until dan tombol search ungu persegi adalah bagian SITUS WEB bramblelabs771.example, bukan screen aplikasi ini — jangan ditambah.)
- TIDAK ADA teks yang sudah diisi di field ini — hanya placeholder.

### 7.3 Section "Recently viewed" — carousel kartu mobil
- Judul section, verbatim:
  - "Recently viewed"
- Carousel HORIZONTAL kartu mobil — kartu pertama terlihat penuh, kartu kedua SEBAGIAN TERLIHAT (terpotong di tepi kanan layar).
- Pola kartu (satu pola, dicatat sekali): foto mobil di ATAS, badan kartu putih di bawah foto, nama model bold hitam, "No trips" abu, harga bold "$/day" rata kanan.
- Kartu 1 (terlihat penuh, verbatim):
  - Foto: foto mobil (minivan — Harbor Voyager; gunakan mockup atau gambar generated sebagai pengganti foto
  - Nama model: "Harbor Voyager 2016"
  - "No trips"
  - Harga, bold, rata kanan: "$46/day"
- Kartu 2: SEBAGIAN TERLIHAT — hanya sebagian foto/kartu yang tampak di tepi kanan. Model, teks, dan harganya TIDAK tercatat di observasi — JANGAN dikarang. Di replika, kartu kedua tampil sebagai kartu terpotong dengan foto stand-in saja, tanpa teks yang dikarang.
- TIDAK ADA tombol prev/next panah yang tercatat di carousel ini. TIDAK ADA indikator dot yang tercatat. TIDAK ADA rating bintang atau jumlah review yang tercatat di kartu ini (rating "★4.96 (32)" adalah bagian SITUS WEB bramblelabs771.example, bukan screen ini — jangan ditambah).
- TIDAK ADA tombol hati/favorit yang tercatat di kartu ini (tombol hati putih adalah bagian SITUS WEB bramblelabs771.example — jangan ditambah).

### 7.4 Deretan thumbnail mobil kecil (di bawah carousel)
- Satu deretan horizontal thumbnail mobil KECIL di bawah carousel "Recently viewed".
- Deretan ini SEBAGIAN TERPOTONG di bawah area yang terlihat pada capture ScreenShelf — isi tiap thumbnail (model, harga, teks) TIDAK tercatat di observasi — JANGAN dikarang.
- Di replika, deretan ini tampil sebagai baris thumbnail stand-in (foto mobil pengganti) yang terpotong di tepi bawah screen, tanpa teks yang dikarang.
- Judul section untuk deretan ini TIDAK tercatat — jangan ditambah judul karangan.

### 7.5 Tab bar (di bawah area yang terlihat)
- Tab bar ADA — ScreenShelf menandai screen ini dengan tag "Tab Bar", dan catatan Fase 0 menyatakan: "Tab bar ada di bawah area yang terlihat."
- Isi tab bar (label, ikon, jumlah tab, tab yang aktif) TIDAK terverifikasi — TIDAK tercatat di observasi mana pun.
- Tab bar TIDAK dibangun di replika ini. Jangan mengarang isi tab bar. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Search field: field teks dengan placeholder. Perilaku saat diketuk (apakah membuka layar pencarian, menampilkan saran, keyboard) TIDAK teramati di capture statis ScreenShelf — di replika, field tampil sebagai input teks tanpa navigasi ke layar lain (tidak ada layar lain dalam pekerjaan ini).
- Carousel "Recently viewed": carousel HORIZONTAL yang digeser (swipe/scroll horizontal) — kartu kedua sebagian terlihat adalah tanda carousel. Tidak ada tombol prev/next yang tercatat; jangan ditambah.
- Kartu mobil: kartu statis dalam carousel. Perilaku saat diketuk (membuka detail listing) TIDAK teramati — di replika kartu tidak menavigasi ke mana pun (tidak ada halaman detail dalam pekerjaan ini).
- Deretan thumbnail: deretan horizontal; perilaku scroll-nya TIDAK terverifikasi (apakah bisa digeser atau statis) — lihat section 12.
- Animasi: TIDAK ADA animasi yang teramati/dicatat di screen ini. Tidak ada teks scramble/glitch. Tidak ada odometer/count-up.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang screen dan amati teks saat load |
| 2 | Count-up harga ("$46/day") | load | Harga tampil sebagai teks statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka screen dan amati apakah harga berhitung naik |
| 3 | Geser carousel "Recently viewed" | drag | Kartu kedua sebagian terlihat sebagai tanda carousel horizontal; tidak ada tombol prev/next yang tercatat; gerak geser tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: geser carousel dan amati perpindahan kartu |
| 4 | Transisi ketuk search field (keyboard/saran) | klik | Field tampil statis dengan placeholder; apakah ketukan membuka layar pencarian/saran/keyboard tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk search field dan amati apa yang muncul + transisinya |
| 5 | Transisi ketuk kartu mobil (ke detail listing) | klik | Kartu tampil statis; perilaku ketuk dan layar detail tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk kartu dan amati layar detail + transisinya |
| 6 | Animasi hover | hover | Hover tidak berlaku (aplikasi sentuh iOS); tidak ada animasi hover yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di iOS; amati respons ketuk pada kartu |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: loading state TIDAK tercatat; empty state TIDAK tercatat (section "Recently viewed" terisi satu kartu penuh + satu kartu sebagian); error state TIDAK tercatat; hover state tidak berlaku (aplikasi sentuh iOS); active/selected state tab bar TIDAK terverifikasi (tab bar terpotong).
- Filter/sort/pencarian lanjutan: TIDAK ADA yang tercatat di screen ini. Pagination/load more/infinite scroll: TIDAK ADA yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout yang tercatat di screen ini.
- Satu-satunya alur yang tersirat dari deskripsi ScreenShelf: pengguna mengetik kota/bandara/alamat/stasiun di search bar untuk mencari mobil ("Search bar to find a car by city, airport, address, or train station."). Langkah setelah mengetik (layar hasil, filter, detail mobil, pemesanan) TIDAK ada dalam screen ini dan TIDAK dibangun.
- Tidak ada transaksi yang bisa diselesaikan dari screen ini; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Screen ini HANYA diamati sebagai SATU CAPTURE aplikasi iOS (portrait, format layar ponsel) di ScreenShelf.
- Ukuran layar ponsel persis (model iPhone, resolusi piksel) TIDAK tercatat — replika dibangun pada lebar portrait ponsel yang wajar (~390 px) tanpa frame ponsel.
- Tampilan desktop/tablet TIDAK berlaku untuk screen aplikasi ini — jangan dibangun.
- Bagian yang terpotong di capture (kartu kedua carousel, deretan thumbnail, tab bar) adalah keterbatasan capture, bukan responsif — lihat section 12.

## 11. YANG TIDAK ADA
- Tidak ada logo Bramble Labs 771, header, atau navigasi atas di screen ini.
- Tidak ada tombol CTA di screen ini (tidak ada tombol "Search" terpisah, tidak ada "Earn on Bramble Labs 771").
- Tidak ada field tanggal/waktu (From / Until) — itu bagian situs web, bukan screen ini.
- Tidak ada tab kategori (All / Airports / Monthly / Nearby / Delivered / Cities) — itu bagian situs web, bukan screen ini.
- Tidak ada rating bintang, jumlah review, atau tombol hati/favorit di kartu — itu bagian situs web, bukan screen ini.
- Tidak ada banner promo ("Earn up to $1,000 per month sharing your car on Bramble Labs 771") — itu bagian situs web, bukan screen ini.
- Tidak ada footer, tautan legal, atau accordion (Bramble Labs 771 / Locations / Explore / Hosting) — itu bagian situs web, bukan screen ini.
- Tidak ada form, popup, modal, banner cookie, newsletter, keranjang, atau checkout di screen ini.
- Tidak ada video, audio, peta, atau konten 3D di screen ini.
- Tidak ada status bar iPhone yang tercatat di observasi screen ini.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat di screen ini.

## 12. YANG BELUM PASTI
- Tab bar: ADA di bawah area yang terlihat (tag ScreenShelf "Tab Bar" + catatan Fase 0), tapi label, ikon, jumlah tab, dan tab aktif TIDAK terverifikasi. TIDAK dibangun; jangan dikarang. Perlu dicek ulang di capture ScreenShelf yang menampilkan bagian bawah screen.
- Kartu kedua carousel "Recently viewed": hanya SEBAGIAN TERLIHAT — model, "No trips" atau teks lain, dan harga TIDAK tercatat. Jangan dikarang.
- Deretan thumbnail mobil kecil di bawah carousel: SEBAGIAN TERPOTONG — isi tiap thumbnail, jumlahnya, dan apakah ada judul section TIDAK tercatat. Jangan dikarang.
- Status bar iPhone (jam, sinyal, baterai): TIDAK tercatat di observasi screen ini — tidak dibangun. (Screen GridRunner Collective di batch yang sama mencatat "9:41", tapi itu screen lain, bukan Bramble Labs 771.)
- Apakah screen ini tampil sebelum atau sesudah login — TIDAK tercatat.
- Berat font persis judul "Recently viewed" (bold vs medium) — tidak dicatat terpisah; replika memakai bold sebagai judul section.
- Radius sudut persis kartu carousel dan ada/tidaknya bayangan kartu — TIDAK tercatat; replika memakai sudut membulat sedang dan bayangan sangat halus sesuai tampilan kartu iOS yang umum — ini pendekatan visual, bukan fakta terverifikasi.
- Padding sisi dan jarak antar-section dalam piksel — TIDAK tercatat; replika memakai nilai yang tampak wajar.
- Perilaku saat search field diketuk, kartu diketuk, atau deretan thumbnail digeser — TIDAK teramati dari capture statis; replika tidak menavigasi ke mana pun.
- Warna hex: SEMUA hex adalah perkiraan visual — tidak ada hex atau nama font yang dipublikasikan di halaman ScreenShelf (lihat "IMPORTANT LIMITS" di file research).
- Foto mobil berhak cipta: foto Harbor Voyager 2016 dan foto mobil lain TIDAK bisa disalin mentah — replika memakai stand-in (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Harga "$46/day" adalah SNAPSHOT 22 Nov 2026 — harga listing Bramble Labs 771 berubah-ubah; di replika nilainya tetap seperti saat observasi, bukan live.
- Isi situs web bramblelabs771.example yang tercatat di file research (hero "Rent a car, not a rental car", tab kategori, carousel "SUV rental in Dallas", harga "$236/day, $708 total", footer accordion) adalah permukaan BERBEDA dari screen aplikasi ini — tidak termasuk dalam replika ini. Kalau suatu hari situs web itu ikut ditiru, perlakukan sebagai pekerjaan terpisah.
- Perbandingan berdampingan LIVE (replika vs capture ScreenShelf dibuka bersamaan) TIDAK dilakukan pada pass ini — dicatat di laporan verifikasi.
- Batasan akses ScreenShelf: tanpa sign-in, hanya screen pertama yang bisa dijelajahi; tidak ada urutan "flow" multi-screen yang tersedia — screen ini adalah satu screen tunggal sesuai tag ScreenShelf.
