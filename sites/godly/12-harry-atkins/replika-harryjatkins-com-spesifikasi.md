# SPESIFIKASI REPLIKA — Cinder Press West
# URL: https://cinderpresswest.example
# JENIS SITUS: Portofolio (portfolio)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/gallery-research-2-2026-11-22.md Section 1 "Cinder Press West"
# (observasi live Fase 1, 22 Nov 2026) + replika-website/gallery-fase-0-batch2-2026-11-22.md
# Section 12 "Cinder Press West" (Fase 0). the gallery/Recent tidak mempublikasikan hex atau
# nama font — warna dan tipografi di bawah ini hanya dideskripsikan seperti yang terlihat.

---

## 1. IDENTITAS
- Nama situs: Cinder Press West
- URL: https://cinderpresswest.example
- JENIS SITUS: Portofolio — galeri karya (grid proyek bernomor) dengan halaman Information dan halaman proyek individual. Bukan toko, bukan blog, bukan SaaS, bukan landing page satu halaman.
- the gallery/Recent: https://cinderpresswest.example
- Catatan the gallery (dikutip dari halaman detail Cinder Press West, bukan teks situs itu sendiri): "A sparse portfolio showcasing large typography, project indexes, and an understated personal introduction, with a monochrome toggle for project previews." 5mo ago. Impressions 343.2K, Outbound 2.6K, Source cinderpresswest.example. Category: Portfolio. Style: Typographic, Minimal, Clean, Large Type, Editorial, Light. Interaction: Transitions.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://cinderpresswest.example — grid proyek.
- Halaman 2: Information — https://cinderpresswest.example (dicapai dari tautan menu atas "Information"). Isi halaman ini TIDAK dibuka saat observasi — lihat section 12.
- Halaman 3: Projects — tautan menu "Projects" = https://cinderpresswest.example (homepage itu sendiri).
- Halaman proyek individual: 26 halaman bernomor, mis. https://cinderpresswest.example (KIRUHO 26, Gunnar Vellberg 25, TwoBench 24, This is Meridia 23, dst.). Pola URL /projects/<slug> hanya terverifikasi untuk contoh /projects/kiruho; slug 25 proyek lainnya tidak terverifikasi satu per satu.
- Hierarki: Home → Information; Home → Projects → proyek individual.
- Urutan replikasi: homepage, lalu Information, lalu 2 halaman proyek (KIRUHO dan Gunnar Vellberg).
- Sifat konten: STATIS, dipimpin gambar (screenshot proyek). Bahasa Inggris saja. Tidak ada video, audio, peta, 3D, atau embed yang teramati. Toggle tampilan (bukan switch dark-mode biasa): Text mode, Dark mode, Monochrome.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000 (perkiraan)
- Label: abu sedang ~#888888 (perkiraan) — dipakai untuk tipe proyek dan nomor proyek
- Blok preview proyek sebelum loading: abu-biru redup ~#8A94A6 (perkiraan), abu ~#808080 (perkiraan), merah terang ~#E53935 (perkiraan), dan biru teal ~#00838F (perkiraan). Warna per proyek TIDAK dicatat satu per satu saat observasi — jangan dikarang per proyek.
- Mode Monochrome: semuanya berubah menjadi abu/hitam/putih (greyscale).
- Tidak ada warna aksen lain yang teramati. Tidak ada hex yang dipublikasikan the gallery — semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI
- Dua ukuran/berat yang teramati (tanpa nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif polos yang mirip):
  1. Display: sans-serif polos, sangat besar, hitam, untuk monogram "H" / "A" dan nama-nama proyek. Berat tidak diberi label pasti di observasi — tampil sebagai sans-serif polos tebal-biasa (bukan serif, bukan mono).
  2. Label/isi: sans-serif polos, kecil, abu muda, untuk tipe proyek ("Website", "Portfolio", "Theme", "Digital product", "Type foundry", "Studio website") dan nomor proyek.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Radius sudut: tidak teramati (kartu berupa blok gambar persegi, tanpa sudut membulat yang tercatat).
- Bayangan: tidak ada yang teramati.
- Divider: garis hairline tipis di atas footer.

## 5. LAYOUT UMUM
- Latar putih, teks hitam, layout bersih/minimal dengan banyak ruang kosong.
- Header: monogram raksasa terbelah — "H" di ujung kiri dan "A" di ujung kanan — dengan "Cinder Press West" (image) dan "Independent / Developer" bertumpuk di kiri; tautan tengah "Information" dan "Projects"; toggle di kanan; readout viewport/OS di ujung kanan.
- Main: grid 4 kolom kartu proyek.
- Footer: garis hairline, lalu "© 2026" di kiri dan "Designed by / QX—B" (tautan) di tengah.
- Lebar maksimum, padding sisi, dan jarak antar-section tidak terukur dalam observasi — jangan klaim angka yang tidak tercatat; replika memakai padding dan gap yang wajar mengikuti tampilan yang teramati.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header — monogram raksasa "H" / "A", nama + "Independent / Developer", tautan "Information" dan "Projects", toggle "Text mode ( N )", "Dark mode ( N )", "Monochrome ( Y )", readout viewport/OS
2. Main — grid 4 kolom, 26 kartu proyek (26 → 01)
3. Footer — garis hairline, "© 2026" (kiri), "Designed by / QX—B" (tengah)
Halaman Information: header + isi halaman + footer (isi TIDAK teramati — lihat section 12).
Halaman proyek individual: header + isi halaman proyek + footer (isi selain nama, tipe, dan nomor TIDAK teramati — lihat section 12).

## 7. PER SECTION
### 7.1 Header
- Monogram raksasa terbelah: "H" di ujung kiri, "A" di ujung kanan.
- Kiri, bertumpuk: "Cinder Press West" (image) dan "Independent / Developer".
- Tengah: dua tautan, berurutan: "Information" dan "Projects".
- Kanan: tiga tombol toggle, berurutan: "Text mode ( N )", "Dark mode ( N )", "Monochrome ( Y )" — huruf dalam kurung adalah keyboard shortcut (seperti yang dicatat observasi).
- Ujung kanan: readout live viewport dan OS, mis. "1919x998 / Linux" (nilai contoh saat observasi: viewport 1919x998, OS Linux).
- Tidak ada: logo lain, tombol CTA, kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger, jam live.

### 7.2 Main — grid proyek
- Grid 4 kolom kartu proyek, tiap kartu berupa gambar tinggi dengan nama, tipe, dan nomor dua digit di bawahnya.
- Urutan TERBALIK (reverse order), 26 → 01, persis seperti di bawah ini (nama — tipe — nomor):
  - 26 KIRUHO — Website
  - 25 Gunnar Vellberg — Website
  - 24 TwoBench — Website
  - 23 This is Meridia — Studio website
  - 22 SkinSystem — Theme
  - 21 Nils-Ottos Konsthall — Website
  - 20 Bearings — Website
  - 19 Free Makers Collective — Studio website
  - 18 Northern Conduct Group — Website
  - 17 Re-Shelf — Digital product
  - 16 FindSystem — Website
  - 15 Lead Vessel — Studio website
  - 14 Formula Nova — Website
  - 13 QR Type — Type foundry
  - 12 PL Studios — Studio website
  - 11 Vorne — Website
  - 10 Spirited Rye — Website
  - 09 Galería Morén — Website
  - 08 Ledgerly — Website
  - 07 Crown — Studio website
  - 06 Austin Gbg — Studio website
  - 05 Hector Valmeda — Portfolio
  - 04 QRX — Website
  - 03 The Levelup Company — Website
  - 02 Iker Zabala — Portfolio
  - 01 Novelette Film Festival — Website
- Ejaan nama persis seperti di atas, termasuk "Galería Morén" (dengan aksen) dan "Nils-Ottos Konsthall".
- Gambar kartu: sebagian besar TIDAK dimuat saat observasi — kartu hanya menunjukkan blok datar abu/hitam; 6 gambar masih dilaporkan "pending" di bagian bawah halaman. Hanya gambar KIRUHO yang terlihat (saat hover — lihat §8).
- Tidak ada: filter kategori, sort, pencarian, pagination, "load more", infinite scroll yang teramati.

### 7.3 Footer
- Garis hairline di atas footer.
- Kiri: "© 2026"
- Tengah: "Designed by / QX—B" (tautan).
- Tidak ada teks, tautan, kontak, atau sosial media lain yang tercatat di footer. Href tautan "Designed by / QX—B" tidak terverifikasi.

## 8. KOMPONEN & INTERAKSI
- Monogram header: "H" / "A" raksasa, statis.
- Tautan navigasi: "Information" → /information; "Projects" → / (homepage).
- Toggle "Monochrome": mengklik "Monochrome" mengubah toggle menjadi "( Y )" dan mengubah preview menjadi greyscale (blok abu dan hitam). Model interaksi: toggle (klik untuk mengubah mode), BUKAN switch halaman atau dropdown.
- Toggle "Text mode" dan "Dark mode": tampil sebagai "Text mode ( N )" dan "Dark mode ( N )" — TIDAK diuji saat observasi; perilakunya saat diklik belum terverifikasi (lihat section 12).
- Readout viewport/OS: live — menampilkan ukuran viewport dan OS saat itu, mis. "1919x998 / Linux".
- Kartu proyek: HOVER-REVEAL — mengarahkan kursor ke kartu KIRUHO menampilkan screenshot aslinya (foto gelap dengan seseorang) di dalam blok warna. Hover pada kartu lain tidak diuji; gambar kartu lain tidak terlihat.
- Kartu proyek adalah tautan ke halaman proyek individual (pola /projects/<slug>, terverifikasi untuk /projects/kiruho).
- Animasi lain: tidak ada yang teramati (tidak ada loader yang tercatat, tidak ada animasi scroll, tidak ada teks scramble/glitch).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover-reveal kartu proyek (KIRUHO) | hover | Riset 22 Nov: hover menampilkan screenshot asli (foto gelap dengan seseorang) di dalam blok warna; observasi 23 Nov: hover kartu KIRUHO tidak menghasilkan perubahan terlihat (tanpa zoom, overlay, atau caption) | tidak tercatat | TIDAK terverifikasi di observasi |
| 2 | Toggle Monochrome | klik | Klik "Monochrome" mengubah toggle menjadi "( Y )" dan preview menjadi greyscale (blok abu dan hitam); observasi 23 Nov tidak menguji Monochrome | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Readout viewport/OS live | waktu | Menampilkan ukuran viewport dan OS saat itu; observasi 23 Nov: "1920x999 / Linux" di kanan atas; apakah readout berubah saat viewport diubah tidak diuji | tidak tercatat | Terverifikasi (sumber: riset; dikonfirmasi observasi 23 Nov 2026) |
| 4 | Toggle Dark mode | klik | Klik "Dark mode" mengganti situs seketika ke latar hampir hitam dengan teks putih dan label menjadi "Dark mode (Y)"; klik lagi mengembalikan tema terang dan "Dark mode (N)"; tidak ada durasi transisi yang terlihat/tercatat — terbaca sebagai potongan instan | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 5 | Load instan tanpa preloader | auto (saat load) | Halaman dimuat seketika tanpa preloader atau layar kosong yang teramati | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 6 | Kemunculan gambar kartu proyek | auto / saat masuk viewport | Saat tiba, kartu hanya menunjukkan blok warna datar (0 gambar ter-decode); beberapa detik kemudian / saat hover, keempat kartu yang terlihat menampilkan screenshot website penuh (4 gambar ter-decode); gambar muncul sudah terbentuk penuh saat masuk viewport tanpa fade-in atau parallax yang teramati; apakah ini lazy loading yang selesai atau reveal saat hover TIDAK bisa dipisahkan di sesi ini — dicatat sebagai yang teramati saja, bukan efek hover | tidak tercatat | Terverifikasi (observasi 23 Nov 2026 — hanya yang teramati; penyebab tidak terpisah) |
| 7 | Wordmark raksasa saat scroll | scroll | Saat scroll, wordmark "Cinder Press West" bergeser pergi menyisakan hanya "H" (kiri atas) dan "A" (kanan atas) yang terlihat di sudut atas | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 8 | Toggle Text mode | klik | Tampil sebagai "Text mode (N)"; klik tidak bisa dites di observasi 23 Nov — klik ditolak sebagai covered karena bar toggle sudah bergeser keluar tampilan setelah scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apa yang berubah saat Text mode diklik (uji dari posisi atas halaman, sebelum scroll) |
| 9 | Hover-reveal kartu proyek lain | hover | Hover pada kartu selain KIRUHO tidak diuji di observasi 23 Nov; kemunculan screenshot kartu tidak bisa dipisahkan antara lazy loading dan hover reveal | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover-reveal pada kartu proyek lain |
| 10 | Gerakan kontinu / scramble / glitch | auto | Tidak ada video, marquee, counter, atau teks berputar yang teramati; grid statis sepanjang sesi; tidak ada fade-in atau parallax saat scroll yang teramati | tidak tercatat | Terverifikasi (observasi 23 Nov 2026 — tidak ada yang teramati di sesi ini) |
- State komponen: loading state teramati pada gambar kartu (6 gambar "pending", blok datar abu/hitam). Empty/no-data state, error state, disabled state: tidak ada di situs ini. Hover state: hanya terverifikasi pada kartu KIRUHO. Active/selected state toggle: hanya Monochrome yang terverifikasi (menjadi "( Y )" + greyscale). Filter/sort/search: tidak ada. Pagination/load more/infinite scroll: tidak ada yang teramati.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik "Information" → halaman Information; klik "Projects" → homepage; klik kartu proyek → halaman proyek individual; klik toggle "Monochrome" → preview menjadi greyscale.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport contoh 1919x998). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. Jumlah kolom grid di tablet/mobile belum terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA, popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga.
- Tidak ada filter/sort/search, pagination, "load more", atau infinite scroll yang teramati.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang teramati.
- Tidak ada pengalih bahasa; tidak ada jam live, tanggal, alamat, atau kontak di header/footer selain yang tercatat di §7.
- Tidak ada teks perkenalan ("personal introduction" yang disebut the gallery) yang terekam verbatim — halaman Information tidak dibuka, jadi teks itu tidak ada di spesifikasi ini.

## 12. YANG BELUM PASTI
- Halaman Information TIDAK dibuka saat observasi — isinya (termasuk "understated personal introduction" yang disebut the gallery) tidak diketahui dan TIDAK boleh dikarang. Di replika, halaman Information hanya berisi header/footer yang sama dan penanda bahwa isinya belum teramati.
- Isi halaman proyek individual (deskripsi, gambar, hasil) TIDAK teramati — yang diketahui hanya nama, tipe, dan nomor tiap proyek (§7.2). Di replika, halaman proyek hanya berisi nama/tipe/nomor dan blok gambar pengganti, plus penanda bahwa isinya belum teramati.
- Gambar proyek: sebagian besar TIDAK dimuat saat observasi (blok datar abu/hitam; 6 gambar "pending"). Warna blok preview per proyek (abu-biru redup, abu, merah terang, biru teal) dicatat sebagai palet umum, bukan per proyek — warna tiap kartu di replika adalah pengganti dan dicatat sebagai perbedaan di laporan verifikasi.
- Hanya screenshot KIRUHO yang terlihat (saat hover: foto gelap dengan seseorang). Screenshot 25 proyek lainnya tidak terlihat.
- Toggle "Text mode" dan "Dark mode" tidak diuji — perilakunya saat diklik belum terverifikasi; di replika keduanya tampil sebagai tombol tanpa perilaku yang dikarang.
- Arti huruf dalam kurung pada toggle belum sepenuhnya pasti: observasi mencatat huruf itu sebagai keyboard shortcut ("Text mode ( N )", "Dark mode ( N )", "Monochrome ( Y )"), tetapi mengklik "Monochrome" juga mengubah tampilannya menjadi "( Y )" — apakah "( Y )" berarti shortcut tombol Y, atau status aktif (Yes), tidak diisolasi. Fase 0 mencatat keyboard "N" untuk toggle tampilan. Replika memakai tampilan "( Y )" untuk Monochrome aktif dan "( N )" untuk non-aktif, dan mencatat ambiguitas ini di sini.
- Keadaan default Monochrome saat pertama kali dimuat tidak diisolasi: header mencatat "Monochrome ( Y )" sementara blok preview berwarna juga teramati sebelum/saat observasi. Replika memakai default Monochrome ( Y ) aktif sesuai daftar header.
- Href tautan footer "Designed by / QX—B" tidak terverifikasi.
- Slug URL 25 halaman proyek selain /projects/kiruho tidak terverifikasi satu per satu.
- Layout tablet/mobile belum terverifikasi.
- Foto/screenshot proyek berhak cipta: tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (blok warna/siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Readout viewport/OS adalah live di situs asli (mis. "1919x998 / Linux" adalah nilai saat observasi) — di replika dibangun sebagai readout live juga, bukan teks statis.
- Konflik 23 Nov 2026 (observasi live batch 19): riset 22 Nov mencatat hover kartu KIRUHO menampilkan screenshot aslinya, tetapi observasi 23 Nov menemukan hover kartu KIRUHO tidak menghasilkan perubahan terlihat; kemunculan screenshot kartu di sesi itu tidak bisa dipisahkan antara lazy loading yang selesai dan hover reveal, jadi klaim hover-reveal KIRUHO TIDAK terverifikasi di observasi 23 Nov (lihat §8A baris 1 dan 6). Perlu observasi ulang untuk mengisolasi penyebabnya.
