# SPESIFIKASI REPLIKA — Studio Vesper North (studiovespernorth.example)
# URL: https://studiovespernorth.example
# JENIS SITUS: Company profile / situs agensi (agensi fotografer & produksi foto komersial, New York)
# Tanggal observasi: 22 Nov 2026 (observasi live, sesi browser Environment 1)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md bagian "## 2. Studio Vesper North — 6 Nov 2026"
# (Fase 1) dan ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md bagian "## 2. Studio Vesper North" (Fase 0).
# Hanya fakta dari kedua sumber itu yang dipakai di bawah ini.

---

## 1. IDENTITAS
- Nama situs: Studio Vesper North — Studio Vesper North
- URL: https://studiovespernorth.example
- JENIS SITUS: Company profile / situs agensi — agensi fotografer & produksi foto komersial, New York. Bukan toko, bukan blog, bukan portofolio perorangan, bukan SaaS.
- Judul halaman: "Photographer Agency & Commercial Photo Production — Studio Vesper North"
- Awwwards: SOTD 6 Nov 2026, 7.28/10; DEV AWARD 7.30/10. Creator: Theo Marsh PRO.
- SOTD breakdown (Design / Usability / Creativity / Content): 7.47 / 7.05 / 7.14 / 7.55. DEV breakdown: 7.60 / 7.00 / 7.20 / 7.60 / 7.20 / 7.00.
- Deskripsi Awwwards: "A new identity and website for Studio Vesper North, a New York artist management and production company, designed to put its roster and production work front and centre."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://studiovespernorth.example
- Nav atas (Fase 0): Artists — /artists ; News — /news ; About — /about ; Production — /production.
- Footer menambah (Fase 0): Legal (tautan), email hello@studiovespernorth.example, Photogram.
- Tanpa halaman Contact mandiri — kontak hanya via email.
- Hierarki: Home → Artists → halaman artis individual (/artist/aurelio-tovar, dst., ~15 artis); Home → News → post berita individual.
- Urutan replikasi (Fase 0): homepage + indeks Artists + satu halaman artis + About.
- Sifat konten: SEBAGIAN BESAR STATIS; homepage slideshow gambar full-screen dengan navigasi manual; konten diperbarui hanya saat ada artis/berita baru. Tanpa video, audio, peta, 3D, atau embed. Bahasa Inggris saja; tanpa toggle gelap/terang (desain terang).
- Elemen yang disorot Awwwards: Filter, Sidebar, Artist Nav, Home photo swipe, Footer.

## 3. PALET WARNA (perkiraan visual)
- Palet yang dipublikasikan Awwwards: #000000 dan #ffffff (black and white).
- Latar halaman: putih ~#FFFFFF (perkiraan visual).
- Tipografi dan wordmark: hitam ~#000000 (perkiraan visual).
- Foto: berwarna penuh (beauty/portrait, swim, still-life, hair/flower) — bukan hitam-putih.
- Tidak ada warna flat merek lain yang terlihat di homepage.
- Warna di dalam foto (deskripsi visual, bukan hex merek): biru baju renang, putih krim/daisy, lilac/peach, beige, hijau tanaman — lihat §7.2. Hex untuk warna-warna foto ini tidak dicatat; jangan dikarang sebagai nilai merek.

## 4. TIPOGRAFI
- Wordmark: "Studio Vesper North" sans-serif raksasa hitam — huruf "i" bertitik bulat, huruf "V" bersudut tajam.
- Isi: sans-serif kecil polos untuk navigasi, label, dan body.
- Tidak ada nama font yang dipublikasikan atau dinyatakan — jangan karang nama font; pakai sans-serif yang mirip.
- Berat font: tidak dinyatakan secara spesifik dalam observasi — catat yang teramati (wordmark tebal/raksasa, teks kecil polos); jangan menebak berat (mis. jangan tulis "extra-bold" bila tidak teramati).
- Radius sudut: tidak tercatat dalam observasi — lihat section 12.
- Bayangan: tidak tercatat dalam observasi — lihat section 12.
- Garis pemisah: tidak tercatat dalam observasi — lihat section 12.

## 5. LAYOUT UMUM
- Desain terang, latar putih, tipografi hitam; layout bersih/minimal (kategori Awwwards: Clean, Flat Design, Minimal).
- Top bar satu baris (lihat §7.1).
- Hero: wordmark raksasa di tengah dengan kolase foto di atas/di bawahnya (lihat §7.2).
- Section-section berikutnya ditumpuk vertikal dari atas ke bawah sesuai urutan di section 6.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat dalam observasi — lihat section 12. Jangan mengarang angka layout; replika memakai padding yang wajar dan mencatatnya sebagai pendekatan di laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai urutan observasi):
1. Top bar
2. Hero — wordmark "Studio Vesper North" + baris "Artist management + production." + kolase foto + nama-nama artis di area hero
3. Intro line (diulang): "Studio Vesper North is an artist management and production company."
4. News — heading "News" + daftar berita + link "All News"
5. Manifesto — empat baris "Studio Vesper North is artist management." / "Studio Vesper North is production." / "We make beautiful work." / "Come create with us."
6. Artists — heading "Artists" + daftar 9 nama artis
7. Footer
Halaman Artists (indeks): nav atas + daftar artis + footer (isi detail halaman ini TIDAK dibuka saat observasi — lihat section 12).
Halaman artis individual (contoh: /artist/aurelio-tovar): TIDAK dibuka saat observasi — lihat section 12.
Halaman About (/about): TIDAK dibuka saat observasi — lihat section 12.
Halaman News (/news) dan Production (/production): TIDAK dibuka saat observasi — lihat section 12.

## 7. PER SECTION
### 7.1 Top bar
- Kiri: "+ Artists" (dengan ikon +).
- Tengah-kanan: "News / About / All".
- Kanan: "Production +".
- Teks persis seperti di atas, termasuk tanda "+" pada "+ Artists" dan "Production +".
- Href tiap item nav (dari Fase 0): Artists → /artists ; News → /news ; About → /about ; Production → /production. Href untuk "All" dan untuk "+ Artists" / "Production +" sebagai kontrol buka (apakah "+" membuka filter/sidebar) TIDAK terverifikasi — lihat section 12.

### 7.2 Hero
- Wordmark raksasa "Studio Vesper North" di tengah.
- Baris di kanannya: "Artist management + production."
- Kolase foto, di atas/di bawah wordmark — lima foto yang terdeskripsi:
  - wanita pirang bertop hitam (kiri)
  - perenang berbaju renang biru di bawah air (tengah)
  - tangan memegang bunga daisy putih di rambut cokelat (kanan)
  - gumpalan krim putih di lilac/peach (kiri bawah)
  - tanaman hijau di beige (tengah-kanan bawah)
- Tiga gambar hero masih "pending" (loading belum selesai) saat halaman disampling — lihat section 12.
- Nama artis di area hero (sesuai urutan dalam catatan observasi): Jonah Merrow, Bea Stillwell, Cora Haskell, Delia Morrow, Edwin Tam.
- Tombol: TIDAK ADA tombol yang tercatat di hero — jangan tambah tombol CTA.
- Awwwards menyebut elemen "Home photo swipe": kolase foto disajikan sebagai susunan foto yang bisa di-swipe; dalam sesi ini hero tampil sebagai kolase statis — tidak ada swipe, filter, atau sidebar yang dilakukan/diuji, jadi tidak ada animasi swipe/filter yang terverifikasi dalam sesi live (lihat section 8 dan 12).

### 7.3 Intro line
- Baris ini diulang di halaman: "Studio Vesper North is an artist management and production company."
- Salin verbatim, termasuk titik di akhir.

### 7.4 News
- Heading: "News"
- Daftar berita, verbatim, dalam urutan ini:
  - "AURELIO TOVAR x SALTLINE"
  - "DELIA MORROW x HARBOR GOODS BTS"
  - "JONAH MERROW x NORTHSTRIDE"
  - "JASPER KELL x MAUVELLE II"
  - "DELIA MORROW & AURELIO TOVAR X KEYLINE"
  - "AURELIO TOVAR x FAIRWAY & CO"
- Link: "All News"
- Perhatikan ejaan persis: "x" kecil pada lima item pertama dan keenam; "&" dan "X" kapital pada item kelima ("DELIA MORROW & AURELIO TOVAR X KEYLINE"). Jangan diseragamkan.
- Tanggal, gambar, atau ringkasan tiap berita TIDAK tercatat dalam observasi — lihat section 12.

### 7.5 Manifesto
- Empat baris, verbatim, dalam urutan ini:
  - "Studio Vesper North is artist management."
  - "Studio Vesper North is production."
  - "We make beautiful work."
  - "Come create with us."

### 7.6 Artists (section di homepage)
- Heading: "Artists"
- Daftar nama, verbatim, dalam urutan ini:
  - Aurelio Tovar
  - Bea Stillwell
  - Cora Haskell
  - Delia Morrow
  - Edwin Tam
  - Garrick Byrne
  - Jasper Kell
  - Jonah Merrow
  - Quill Graves
- Jumlah artis di halaman individual menurut Fase 0 adalah ~15 artis; hanya 9 nama di atas yang tercatat di section Artists homepage — jangan tambah nama artis lain.

### 7.7 Footer
- Teks/tautan footer, verbatim, dalam urutan catatan observasi: "Explore / Production / News / About / All / Connect / Contact / Linkline / Photogram / © 2026 Studio Vesper North, All Rights Reserved."
- Baris copyright persis: "© 2026 Studio Vesper North, All Rights Reserved."
- Tambahan dari Fase 0: footer menambah tautan "Legal", email hello@studiovespernorth.example, dan Photogram.
- Alamat, nomor telepon, dan harga TIDAK ada di homepage — jangan ditambahkan.

## 8. KOMPONEN & INTERAKSI
- Top navigation: tautan teks seperti §7.1; perilaku dropdown/mega-menu TIDAK terverifikasi.
- "Filter", "Sidebar", "Artist Nav" (elemen yang disorot Awwwards): hanya tersirat dari Awwwards — TIDAK ada interaksi filter/sidebar yang dilakukan atau terverifikasi dalam sesi live. Jangan membangun filter/sidebar yang perilakunya dikarang; catat sebagai belum terverifikasi.
- Home photo swipe: kolase hero disajikan sebagai susunan foto yang bisa di-swipe menurut Awwwards; dalam sesi ini tampil sebagai kolase statis — TIDAK ADA animasi swipe yang terverifikasi. Replika membangun kolase statis sesuai yang teramati.
- News list: daftar tautan berita + link "All News" (tujuan link tiap item berita TIDAK terverifikasi — post berita individual tidak dibuka).
- Artist index: daftar nama artis (tautan ke halaman artis individual menurut peta situs Fase 0; halaman individual TIDAK dibuka, jadi isi dan perilakunya tidak terverifikasi).
- Animasi: TIDAK ADA animasi yang terverifikasi dalam sesi live selain penyajian kolase foto. Jangan tambah animasi (fade/slide/parallax) yang tidak teramati.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 3 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Home photo swipe | drag | Kolase hero disajikan sebagai susunan foto yang bisa di-swipe menurut Awwwards; swipe tidak diuji dalam observasi live 23 Nov 2026, jadi animasi swipe tetap tidak terverifikasi — namun klaim lama bahwa kolase tampil statis DIBANTAH: kolase berubah susunan antar view (lihat baris 9) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: swipe kolase hero dan amati animasinya |
| 2 | Slideshow homepage (navigasi manual) | klik | Fase 0 mencatat homepage berupa slideshow gambar full-screen dengan navigasi manual; navigasi tidak diuji dalam observasi live 23 Nov 2026; kolase yang teramati berubah susunan antar view (baris 9), bukan slideshow manual yang terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji navigasi slideshow dan amati transisi antar-gambar |
| 3 | Filter (elemen Awwwards) | klik | Hanya tersirat dari Awwwards; tidak ada interaksi filter yang dilakukan atau terverifikasi dalam sesi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cari dan uji filter artis |
| 4 | Sidebar | klik | Hanya tersirat dari Awwwards; tidak ada sidebar yang dibuka atau terverifikasi dalam sesi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka sidebar dan amati perilaku serta animasinya |
| 5 | Artist Nav | klik | Hanya tersirat dari Awwwards; perilaku navigasi artis tidak terverifikasi dalam sesi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji navigasi artis dan amati perilakunya |
| 6 | Loader/preloader | load | Tidak ada loader (spinner/teks loading) yang terlihat saat load pertama dalam observasi live 23 Nov 2026 — yang terlihat hanya ruang putih dengan blok warna solid placeholder (baris 8); apakah ada loader tetap tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati load pertama dan pastikan ada/tidaknya loader |
| 7 | Animasi scroll/reveal (fade/slide/parallax) | scroll | Tidak ada fade, slide, atau parallax yang tertangkap dalam observasi live 23 Nov 2026; satu-satunya gerakan scroll yang terverifikasi adalah geser kolase masonry (baris 10) | tidak tercatat | TIDAK terverifikasi di observasi |
| 8 | Hero image load-in | load | Saat load pertama hero hanya menampilkan ruang putih dengan tiga blok warna solid (rose, beige, peach) dan 0 gambar ter-decode; di view berikutnya foto-foto sudah muncul (4 ter-decode, 1 pending) dalam kolase masonry bertahap — gambar load lazy di balik placeholder warna solid, lalu muncul | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Hero collage shift on hover/scroll | hover strip nama artis dan/atau scroll | Kolase berubah susunan antar view: dari baris rendah gambar kecil di bawah strip nama ("Jonah Merrow Quill Graves Delia Morrow Jasper Kell Edwin Tam") ke kolase lebih besar dan tinggi mengisi viewport dengan wordmark raksasa "Studio Vesper North" di tengah; gambar berbeda terlihat (egg carton, potret blonde, wanita tua, redhead) dan strip nama hilang dari view; gambar yang sama (mis. wanita tua, tembakan basket/hoop) berulang di grid — strip panjang yang scroll/berulang, bukan satu hero statis | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (perubahan layout terkonfirmasi; pemicu hover vs scroll tidak terisolasi) |
| 10 | Masonry collage scroll | scroll | Grid masonry foto tinggi bertahap scroll lewat, kolom offset vertikal; caption ("Delia Morrow", "Edwin Tam") muncul di bawah beberapa gambar; tidak ada perbedaan kecepatan parallax antar kolom yang terukur | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Statement text reveal kata demi kata | scroll ke view | Di struktur halaman statement dipecah jadi span kata terpisah ("Studio Vesper North", "is", "artist management", ".", "We make", "beautiful", "work.", "Come", "create", "with us.") — konsisten dengan scroll reveal kata demi kata, TAPI animasinya sendiri tidak teramati di view yang diambil; statement ada di bawah list News | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke statement dan amati apakah kata-kata ter-reveal satu per satu; span kata di struktur halaman saja bukan bukti animasi teramati |
| 12 | News list hover | hover | Item News berupa link teks saja tanpa thumbnail di struktur halaman; hover tidak dites dengan hover state yang tertangkap dalam observasi live 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap item News dan amati perubahan |
- State komponen: loading state sebagian teramati (tiga gambar hero masih "pending" saat sampling). Empty/no-data state, error state, hover state, active/selected state, disabled state: TIDAK terverifikasi — jangan dikarang.
- Filter/sort/search, pagination, "load more", infinite scroll: TIDAK terverifikasi dalam sesi live — jangan ditambahkan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur adalah navigasi: klik nav atas → halaman Artists / News / About / Production; klik nama artis → halaman artis individual; klik berita → post berita individual; klik "All News" → halaman News; kontak hanya via email hello@studiovespernorth.example (tidak ada halaman Contact mandiri).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport saat observasi TIDAK tercatat dalam research file — perilaku desktop/tablet/mobile TIDAK terverifikasi secara terpisah. Jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolase menumpuk di layar sempit) dan mencatatnya sebagai asumsi di laporan verifikasi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada harga, alamat, atau kontak di homepage (selain email hello@studiovespernorth.example yang dicatat Fase 0 di footer).
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat di hero.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang terverifikasi.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (desain terang saja).
- Tidak ada halaman Contact mandiri.

## 12. YANG BELUM PASTI
- Loader/preloader: TIDAK ADA catatan loader dalam observasi — apakah ada loader, bentuknya, dan teksnya tidak terverifikasi. Jangan mengarang loader.
- Tiga gambar hero masih "pending" (loading belum selesai) saat halaman disampling — isi ketiganya tidak terverifikasi penuh; deskripsi lima foto di §7.2 adalah yang tercatat, dan replika memakai pengganti (panel warna/gradien) untuk semuanya.
- Sub-page Artists (/artists), News (/news), About (/about), Production (/production) dan halaman artis individual TIDAK dibuka saat observasi — isi, urutan section, dan layoutnya TIDAK terverifikasi. Replika membangun indeks Artists (9 nama dari homepage), satu halaman artis (Aurelio Tovar — hanya nama yang terverifikasi), dan About (hanya kalimat intro yang terverifikasi) dengan penanda "[not verified]" pada isi yang tidak terobservasi; JANGAN mengarang bio, portofolio, atau teks About.
- Href "All" di top bar dan footer, dan fungsi "+" pada "+ Artists" / "Production +" (apakah membuka filter/sidebar) TIDAK terverifikasi.
- Apakah "Filter", "Sidebar", "Artist Nav" benar-benar ada dan bagaimana cara kerjanya — hanya tersirat dari daftar elemen Awwwards, TIDAK terverifikasi live.
- Apakah hero benar-benar bisa di-swipe dan bagaimana animasinya — TIDAK terverifikasi live (tampil statis dalam sesi ini).
- Revisi 23 Nov 2026 (observasi live batch 7): klaim lama "hero tampil sebagai kolase statis" DIBANTAH — kolase berubah susunan antar view (baris §8A 9); klaim "TIDAK ADA animasi yang terverifikasi dalam sesi live selain penyajian kolase foto" DIBANTAH — 3 gerakan terverifikasi live 23 Nov 2026 (load-in gambar di balik placeholder warna solid, collage shift, masonry scroll). Swipe hero, navigasi slideshow, filter, sidebar, artist nav, loader, dan reveal kata demi kata statement tetap tidak terverifikasi; reveal statement hanya code-only (span kata di struktur halaman), animasinya sendiri tidak teramati. Pemicu collage shift (hover strip nama vs scroll) tidak terisolasi. Tidak ada durasi/easing yang tercatat — tidak ada keyframes/durasi/easing yang bisa dibaca di inspeksi.
- Tanggal, gambar, ringkasan, dan tujuan tautan tiap item berita — TIDAK tercatat; post berita individual tidak dibuka.
- URL persis Linkline dan Photogram, dan URL/halaman "Legal" — TIDAK tercatat; hanya nama tautannya yang diketahui (Fase 0).
- Total artis ~15 (Fase 0) vs 9 nama di section Artists homepage — 6 nama lainnya TIDAK tercatat; jangan dikarang.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section, berat font yang persis — TIDAK tercatat dalam observasi.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada data live (harga/stok/feed) di situs ini; konten diperbarui hanya saat ada artis/berita baru.
- Foto berhak cipta: semua foto (kolase hero, foto artis, foto berita) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (panel warna/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
