# SPESIFIKASI REPLIKA — GridRunner Collective (iOS, satu screen)
# URL ScreenShelf: https://gridrunnercollective.example
# URL live (aplikasi/situs brand, hanya konteks — BUKAN yang direplika): https://gridrunnercollective.example
# JENIS: Screen aplikasi iOS — SATU screen (bukan website, bukan multi-halaman)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:17 WIB; Fase 0 19:31–19:41 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (§3) dan
# ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (§06).
# Batasan sumber: ScreenShelf tanpa sign-in — hanya satu screen yang terdaftar di bawah
# flow tags-nya yang tersedia; tidak ada urutan flow multi-screen. Gambar detail
# ScreenShelf untuk screen ini TERMUAT (bukan placeholder). Tidak ada hex atau nama font
# yang dipublikasikan di halaman ScreenShelf — warna dari tampilan, tipografi dari gaya
# yang teramati saja.

---

## 1. IDENTITAS
- Nama: GridRunner Collective (iOS app, menu browse / add-to-cart)
- URL ScreenShelf: https://gridrunnercollective.example
- URL live (brand): https://gridrunnercollective.example
- JENIS: Screen aplikasi iOS — SATU screen daftar menu (menu browsing dan menambahkan item ke bag — langkah sebelum checkout). Bukan website, bukan landing page, bukan toko multi-halaman. Yang direplika adalah SATU screen yang ditangkap ScreenShelf ini saja.
- Deskripsi ScreenShelf: "Menu screen displaying various food items with corresponding images and names."
- ScreenShelf tags: Browse & Discover, Stacked List, Adding to Cart & Bag, Selecting & Choosing, Sharing, Copying & Duplicating.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Bukan satu halaman website dan bukan banyak halaman — ini satu tampilan aplikasi iOS yang ditangkap di ScreenShelf. Tidak ada peta situs multi-halaman untuk screen ini.
- Screen yang ditiru: Menu Items — satu-satunya screen dalam tugas ini.
- Tidak ada halaman lain yang ditiru dalam tugas ini (tidak ada halaman detail item, keranjang/bag, checkout, atau halaman lain dari aplikasi). Screen-screen lain dari flow yang sama TIDAK tersedia tanpa sign-in ke ScreenShelf (lihat §12).
- Halaman di balik login/paywall: tidak ada yang relevan — screen ini terlihat di ScreenShelf tanpa sign-in; aplikasi GridRunner Collective sendiri mungkin meminta login untuk checkout, tapi itu di luar screen ini dan tidak teramati.
- Sifat konten: STATIS pada capture (daftar nama menu + foto + badge). Konten dinamis yang mungkin ada di aplikasi asli (harga live, stok, personalisasi) TIDAK terlihat di capture ini dan tidak dicatat sebagai isi screen.
- Tidak ada video, audio, peta, atau konten 3D di screen ini (hanya foto makanan statis). Tidak ada bahasa lain / multi-bahasa yang terlihat di screen ini. Tidak ada mode gelap/terang yang terlihat di screen ini.
- Catatan konteks (BUKAN bagian dari screen yang direplika — hanya dari observasi situs live di research file): situs live gridrunnercollective.example punya header putih dengan logo pepper merah melingkar, navigasi MENU, CATERING, REWARDS, OUR VALUES, NUTRITION, dan grid menu yang mengulang item-item aplikasi (FAMILY MEALS, BURRITO, BURRITO BOWL, HIGH PROTEIN MENU "NEW", QUESADILLA "DIGITAL ONLY", SALAD, TACOS, KID'S MEAL, CHIPS & SIDES). Semua itu TIDAK ada di screen ScreenShelf ini dan TIDAK dibangun di replika ini.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: putih ~#FFFFFF
- Teks nama menu: cokelat gelap ~#451400 (perkiraan — cokelat gelap khas GridRunner Collective)
- Label "GROUP": emas/tan ~#C2A878 (perkiraan — emas/tan pucat)
- Badge "DIGITAL ONLY": latar cokelat gelap ~#451400 (perkiraan, sama dengan teks nama), teks putih ~#FFFFFF
- Foto makanan: warna alami makanan (foil perak/abu untuk burrito, hijau alpukat/guacamole pada burrito bowl, warna sayur pada salad) — foto asli, bukan warna UI; di replika diganti stand-in (lihat §12 dan laporan perbedaan).
- Status bar iOS: teks hitam di atas putih (standar iOS).
- Tidak ada warna aksen lain yang teramati di screen ini.

## 4. TIPOGRAFI
- Nama menu: sans-serif bold, huruf KAPITAL SEMUA, berat BOLD (teramati), ukuran relatif besar untuk nama item, rata kiri, di kanan foto.
- Label "GROUP": sans-serif kecil, huruf KAPITAL SEMUA, berat regular/medium (teramati — lebih ringan dari nama menu), warna emas/tan, dengan ikon orang (people icon) di sampingnya.
- Badge "DIGITAL ONLY": sans-serif kecil, huruf KAPITAL SEMUA, berat medium/bold (teramati), teks putih di atas pill cokelat gelap.
- Status bar: angka jam standar iOS ("9:41"), sans-serif sistem iOS, berat semibold (teramati).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif sistem yang mirip (system sans/Arial).
- Radius sudut: foto makanan tampak bersudut sedikit membulat atau persegi (tidak terverifikasi persis — lihat §12); badge pill membulat penuh; tidak ada sudut tajam yang menonjol selain itu.
- Bayangan: tidak ada bayangan yang teramati di screen ini.
- Divider: TIDAK ADA garis pemisah yang terlihat antar baris (lihat §7).

## 5. LAYOUT UMUM
- Format: layar ponsel PORTRAIT (format layar ponsel, tanpa frame ponsel), satu kolom vertikal.
- Latar putih penuh; konten memenuhi lebar layar dengan padding sisi.
- Struktur atas ke bawah: status bar iOS → label "GROUP" (dengan ikon orang) → daftar bertumpuk (stacked list) item menu.
- Daftar: tiap baris = foto makanan di KIRI, nama item di KANAN (dengan badge "DIGITAL ONLY" di bawah/di samping nama pada dua item — lihat §7).
- Jarak antar baris: renggang/lega (generous spacing) — baris-baris tidak rapat.
- TIDAK ADA garis pemisah/divider yang terlihat antar baris.
- TIDAK ADA tab bar yang terlihat di capture ini.
- TIDAK ADA header aplikasi (judul screen, tombol kembali, tombol cari, ikon bag/keranjang) yang terlihat di capture ini — hanya status bar iOS di atas label "GROUP".

## 6. URUTAN SECTION PER HALAMAN
Satu screen, atas ke bawah:
1. Status bar iOS ("9:41")
2. Label "GROUP" (dengan ikon orang)
3. Daftar menu bertumpuk (stacked list), berurutan:
   - BURRITO
   - BURRITO BOWL
   - LIFESTYLE BOWL (badge "DIGITAL ONLY")
   - QUESADILLA (badge "DIGITAL ONLY")
   - SALAD
   - Satu item lagi — TERPOTONG di bawah (nama tidak terbaca; lihat §12)
4. (Tidak ada section lain yang terlihat — tidak ada harga, tidak ada tab bar, tidak ada footer.)

## 7. PER SECTION
### 7.1 Status bar iOS
- Di paling atas screen: jam "9:41" (teks standar status bar iOS pada capture ScreenShelf).
- Status bar adalah bagian dari capture perangkat iOS, bukan isi aplikasi GridRunner Collective sendiri — tapi tampil di screen yang ditangkap dan ikut direplika sebagai bagian dari tampilan screen.
- Detail status bar lain (sinyal, Wi-Fi, baterai): tidak dicatat secara terpisah di research file maupun file Fase 0 — lihat §12.

### 7.2 Label "GROUP"
- Label kecil di atas daftar, di bawah status bar: teks "GROUP" (huruf kapital semua) warna emas/tan, dengan ikon orang (people icon) di sampingnya.
- Posisi: atas, di atas baris menu pertama (BURRITO).
- Tidak ada teks lain di baris label ini yang tercatat.

### 7.3 Daftar menu (stacked list) — pola berulang
- Pola tiap baris (sama untuk semua item): foto makanan di KIRI, nama item di KANAN dalam huruf kapital semua, bold, cokelat gelap. Jarak antar baris lega. TIDAK ADA garis pemisah antar baris.
- Isi tiap baris, berurutan dari atas:
  1. BURRITO — foto: burrito terbungkus foil.
  2. BURRITO BOWL — foto: burrito bowl dengan guacamole.
  3. LIFESTYLE BOWL — foto: lifestyle bowl; dengan badge pill kecil cokelat gelap bertuliskan "DIGITAL ONLY" (teks putih, huruf kapital semua).
  4. QUESADILLA — foto: quesadilla; dengan badge pill kecil cokelat gelap bertuliskan "DIGITAL ONLY" (teks putih, huruf kapital semua).
  5. SALAD — foto: salad.
  6. Satu item lagi — TERPOTONG di bawah (hanya sebagian yang terlihat di capture; nama tidak terbaca — lihat §12).
- Harga: TIDAK ADA harga pada screen ini ("no prices on this screen").
- Model interaksi daftar: semua baris TAMPIL SEKALIGUS sebagai daftar bertumpuk (stacked list) — BUKAN accordion, BUKAN carousel. Cara kerja memilih/menambahkan item ke bag TIDAK teramati dari satu capture statis ini (tidak ada tombol tambah yang terlihat; tidak ada status terpilih yang terlihat) — lihat §8 dan §12.

## 8. KOMPONEN & INTERAKSI
- Daftar: STACKED LIST — semua baris tampil sekaligus, bukan accordion (tidak ada baris yang tersembunyi), bukan carousel (tidak ada panah/dot), bukan pagination. Scroll vertikal adalah cara melihat item yang terpotong di bawah (satu item terpotong menunjukkan daftar bisa di-scroll).
- Badge "DIGITAL ONLY": pill kecil cokelat gelap dengan teks putih, pada LIFESTYLE BOWL dan QUESADILLA. Bukan stempel miring, bukan label teks polos.
- Label "GROUP": label kecil emas/tan dengan ikon orang — penanda grup/kategori daftar ini.
- Status bar iOS: "9:41" — statis pada capture.
- Animasi: TIDAK ADA animasi yang teramati dari satu capture statis ini ("No animation observed in motion" — catatan itu ada pada observasi situs live di research file; untuk screen aplikasi ini sendiri, tidak ada animasi yang tercatat). Jangan menambahkan animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang screen menu dan amati teks saat load |
| 2 | Count-up harga | load | Tidak ada harga di screen ini, jadi tidak ada count-up yang bisa teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka screen dan amati apakah ada angka yang berhitung naik |
| 3 | Video hero live ("SMOKED BRISKET") | load | Di situs live gridrunnercollective.example, video hero gagal diputar saat observasi (hero tampil abu pucat); tidak ada gerak yang teramati — ini konteks live, bukan isi screen aplikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang gridrunnercollective.example dan amati apakah video hero terputar |
| 4 | Efek scroll daftar menu | scroll | Daftar bisa di-scroll vertikal (satu item terpotong di bawah); perilaku scroll persisnya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll daftar dan amati perubahan baris/header |
| 5 | Transisi ketuk baris menu (ke detail / tambah ke bag) | klik | Perilaku ketuk baris tidak teramati; flow multi-screen tidak tersedia tanpa sign-in ke ScreenShelf | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk baris menu dan amati layar tujuan + transisinya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi iOS, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di iOS; amati respons ketuk pada baris |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: loading state, empty state, error state, hover state, active/selected state — TIDAK ADA yang teramati di capture ini. Filter/sort/search: TIDAK ADA di screen ini. Pagination/load more/infinite scroll: tidak ada yang teramati selain daftar yang terpotong di bawah (scroll vertikal biasa).
- Mengetuk sebuah baris (menuju detail item / menambah ke bag): TIDAK teramati — flow multi-screen tidak tersedia tanpa sign-in ke ScreenShelf. Jangan mengarang perilaku ketuk.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout yang teramati di screen ini. Screen ini adalah langkah sebelum checkout (menu browsing dan menambahkan item ke bag), menurut product/flow di research file — tapi langkah-langkah alurnya (pilih item → detail → tambah ke bag → checkout) TIDAK teramati dari satu capture ini dan tidak dibangun.
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya sebagai SATU screen aplikasi iOS dalam format portrait (capture ScreenShelf). Tidak ada ukuran layar lain yang tersedia untuk screen ini.
- Tampilan desktop/tablet TIDAK BERLAKU — ini screen aplikasi iOS, bukan website. Perilaku di ukuran layar ponsel lain (mis. iPhone yang lebih kecil/besar) BELUM TERVERIFIKASI — jangan ditebak.
- Replika dibangun sebagai satu file HTML portrait (format layar ponsel, tanpa frame ponsel).

## 11. YANG TIDAK ADA
- TIDAK ADA harga pada screen ini — jangan menambahkan harga pada baris mana pun.
- TIDAK ADA tab bar yang terlihat di capture ini — jangan menambahkan tab bar.
- TIDAK ADA header aplikasi (judul screen, tombol kembali, tombol cari, ikon bag/keranjang) yang terlihat di capture ini — jangan menambahkan.
- TIDAK ADA tombol tambah ke bag / tombol aksi lain yang terlihat di capture ini — jangan menambahkan.
- TIDAK ADA garis pemisah/divider antar baris — jangan menambahkan.
- TIDAK ADA form, popup, modal, banner cookie, newsletter, login, atau footer di screen ini.
- TIDAK ADA filter/sort/search, pagination, atau "load more" di screen ini.
- TIDAK ADA video, audio, peta, atau konten 3D di screen ini.
- Daftar di atas adalah batas screen ini: yang tidak terlihat di capture TIDAK DIBANGUN, sekalipun mungkin ada di aplikasi GridRunner Collective yang sebenarnya.

## 12. YANG BELUM PASTI
- Item keenam (di bawah SALAD): TERPOTONG di bawah capture — nama dan fotonya tidak terbaca. JANGAN dikarang. Di replika, baris ini ditampilkan sebagai baris yang terpotong di tepi bawah layar (hanya sebagian foto pengganti yang terlihat, tanpa nama) — sesuai keadaan capture.
- Detail status bar iOS selain jam "9:41" (sinyal, Wi-Fi, baterai): tidak dicatat di research file maupun file Fase 0. Di replika dipakai tampilan status bar iOS standar (jam "9:41" + indikator standar) — tandai sebagai pendekatan, bukan hasil observasi.
- Radius sudut foto makanan (persegi vs sedikit membulat): tidak terverifikasi persis dari catatan. Di replika dipakai sudut sedikit membulat — tandai sebagai pendekatan.
- Posisi persis badge "DIGITAL ONLY" relatif terhadap nama (di bawah nama vs di samping nama): catatan hanya menyebut badge ada pada kedua item itu; posisi pastinya tidak dirinci. Di replika badge diletakkan di bawah nama — tandai sebagai pendekatan.
- Jarak/padding persis antar baris dan padding sisi: tidak ada angka di catatan — hanya "generous spacing". Di replika dipakai jarak lega yang mendekati tampilan capture — tandai sebagai perkiraan.
- Warna hex: SEMUA hex adalah perkiraan visual dari deskripsi (putih, cokelat gelap, emas/tan) — bukan nilai dari stylesheet; tidak ada hex yang dipublikasikan di ScreenShelf.
- Nama font: tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Perilaku ketuk pada baris (ke detail item / tambah ke bag), state terpilih, dan langkah checkout: TIDAK teramati — flow multi-screen tidak tersedia tanpa sign-in ke ScreenShelf. Jangan mengarang.
- Apakah ada tab bar / header aplikasi di luar area capture (di atas label "GROUP" atau di bawah item terpotong): TIDAK terlihat di capture ini — dicatat sebagai belum terverifikasi, bukan sebagai "tidak ada di aplikasi". Yang pasti: tidak terlihat di capture ini, jadi tidak dibangun.
- Harga, stok, dan personalisasi: tidak terlihat di screen ini; bila ada di aplikasi asli, nilainya tidak teramati.
- Foto berhak cipta: foto makanan asli tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien sesuai deskripsi tiap foto) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs screen ScreenShelf dibuka bersamaan) TIDAK dilakukan pada pass ini — lihat laporan perbedaan.
- Konteks situs live (gridrunnercollective.example) di research file — header, hero "SMOKED BRISKET", rewards strip, grid menu, dialog "Your Privacy Preferences" — adalah observasi situs live, BUKAN isi screen ini; tidak dipakai sebagai isi replika dan tidak diverifikasi ulang di pass ini.
