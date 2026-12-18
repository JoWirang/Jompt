# SPESIFIKASI REPLIKA — Lina Bergstrom Group (Lina Lina Bergstrom Group)
# URL: https://linabergstromgroup.example
# JENIS SITUS: Portofolio (desainer Lina Lina Bergstrom Group — brand & product design)
# Tanggal observasi: 22 Nov 2026 — research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB (desktop)
# Catatan: hex yang dipublikasikan Pagefolio ditulis verbatim; semua hex lain adalah
# PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/pagefolio-research-2026-11-22.md (§3 Lina Bergstrom Group + AT-A-GLANCE baris 3)
# dan replika-website/pagefolio-fase-0-batch1-2026-11-22.md (§03 Lina Bergstrom Group).

---

## 1. IDENTITAS
- Nama situs: Lina Bergstrom Group (Lina Lina Bergstrom Group)
- URL: https://linabergstromgroup.example
- URL Pagefolio: https://linabergstromgroup.example
- JENIS SITUS: Portofolio — personal portfolio, brand & product designer (Lina Lina Bergstrom Group).
  Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Pagefolio: Portfolio, verified Nov 20, author Lina Lina Bergstrom Group, styles Black & White / Cards /
  Visible Borders, industry Design, Sans Serif, Personal & Service.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, kecil. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Homepage — https://linabergstromgroup.example
- Header (tiga tombol pill outline):
  - PROJECTS → #work (terverifikasi — anchor dalam halaman, BUKAN halaman terpisah;
    scroll ke grid proyek di homepage)
  - ABOUT → about.html (terverifikasi)
  - CONTACT → membuka dialog, BUKAN halaman (terverifikasi sebagai perilaku;
    isi dialog tidak tercatat — lihat §12)
- Halaman case-study (pola *.html yang sama), dicapai dari kartu proyek di homepage:
  - Linkfield (terverifikasi linkfield.html)
  - Unibank Co, Airvault, Aftonly, Oystera, Zellar, Lumora, Paddlo, Kikora, Mooly, Upward, dan lainnya
    (nama tercantum di Fase 0; URL persis masing-masing tidak diverifikasi satu per satu
    dalam pass Fase 0 ini — pola menunjukkan nama-klien.html seperti linkfield.html)
- Footer: ProNet (eksternal) dan kontak via ProNet.
- Hierarki: homepage halaman primer; About dan halaman case-study halaman sekunder.
  Urutan replikasi: homepage, lalu About, lalu case study Linkfield.
- Sifat konten: STATIS (teks dan gambar tetap). Tidak ada harga live, stok, feed, atau
  data API. Tidak ada video, audio, peta, 3D, atau embed yang terdeteksi di homepage.
  Bahasa: Inggris saja, tidak ada pengalih bahasa. Desain gelap (hitam) seluruhnya —
  tanpa mode terang atau toggle gelap/terang.

## 3. PALET WARNA
- Palet yang DIPUBLIKASIKAN Pagefolio (verbatim, dari halaman detail Pagefolio):
  #080A07, #4E2270, #233621, #BFC1B7, #C6ED4D, #C8D56B, #D49566, #9B6D58, #6C7A09, #65541F
  (near-black, purple, deep green, lime, terracotta — sesuai deskripsi Pagefolio).
- Latar halaman: hitam pekat #080A07 (dipublikasikan Pagefolio).
- Teks utama hero: cream (perkiraan visual ~#F2EFE4 — BUKAN nilai Pagefolio; hex cream
  tidak dipublikasikan, jadi ini perkiraan dari tampilan).
- Ungu kartu Linkfield: #4E2270 (dipublikasikan Pagefolio; research mencatat kartu
  Linkfield "on purple" — ungu ini adalah yang dipublikasikan).
- Warna kartu proyek lain (Hyperform, Thanksly, Kismo, Dwellnest, Zigrail, Torana Motors, Arnhaven,
  Civic Rights Council): TIDAK tercatat satu per satu — hanya palet Pagefolio di atas
  yang diketahui; pemakaian warna per kartu dicatat di §12 sebagai belum pasti.
- Garis hairline: abu terang tipis (perkiraan visual ~#3A3A38) — pemisah grid dan
  hairline vertikal hero.

## 4. TIPOGRAFI
- Display hero: sans CONDENSED besar, huruf kapital semua, warna cream. Dipakai untuk
  "FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW". Berat persis (medium/bold) TIDAK
  tercatat — jangan dikarang; pakai condensed dengan berat sedang-tebal yang teramati
  sebagai besar dan tegas (lihat §12).
- Script hero: handwritten script warna cream, kata "Lina Bergstrom Group", menumpang tindih (overlapping)
  headline display. Nama font script TIDAK dipublikasikan — jangan karang nama font;
  pakai script/cursive yang mirip.
- Serif: dipakai untuk baris kanan hero "Let's work together. Get in touch via ProNet"
  (dengan "ProNet" underlined). Nama font serif TIDAK dipublikasikan.
- Nav: tiga tombol pill outline dengan teks "PROJECTS" / "ABOUT" / "CONTACT" (kapital semua).
- Klasifikasi Pagefolio: Sans Serif.
- Radius sudut: 0 pada kartu gambar (gambar mengisi kartu edge-to-edge TANPA border
  radius); tombol nav berbentuk pill (membulat penuh).
- Bayangan: tidak ada yang tercatat.
- Divider: garis hairline tipis yang terlihat — hairline vertikal di hero dan garis
  grid antar kartu proyek.

## 5. LAYOUT UMUM
- Hero: SPLIT-SCREEN tegas — kiri headline display besar, kanan baris serif; dipisah
  hairline vertikal tipis.
- Header: di atas halaman, tiga tombol pill outline (PROJECTS / ABOUT / CONTACT).
  Perilaku header saat scroll TIDAK tercatat (lihat §12).
- Grid proyek: 2 kolom, dipisah garis hairline grid yang terlihat. Tiap proyek =
  kartu gambar dipasangkan kartu teks (image card + text card).
- Gambar mengisi kartu edge-to-edge, tanpa border radius.
- Footer: mengulang lockup hero dengan "Back to top".
- Lebar maksimum / padding sisi / jarak antar-section: TIDAK tercatat (lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Layar intro "Loading" (setiap kali halaman dimuat — homepage butuh ~15 detik untuk
   render saat Fase 0)
2. Header — tiga tombol pill outline (PROJECTS / ABOUT / CONTACT)
3. Hero split-screen — kiri: headline display + script "Lina Bergstrom Group" + tombol panah melingkar;
   kanan: baris serif "Let's work together. Get in touch via ProNet"
4. Grid proyek 2 kolom (id #work) — kartu gambar + kartu teks per proyek
5. Footer — mengulang lockup hero + "Back to top" + ProNet
Halaman About (about.html): isi TIDAK tercatat — lihat §12.
Halaman case study Linkfield (linkfield.html): isi TIDAK tercatat — lihat §12.

## 7. PER SECTION
### 7.1 Layar intro / loader
- Ada layar intro bertuliskan "Loading" (tercatat di Fase 0).
- Homepage butuh ~15 detik untuk render di browser saat Fase 0.
- Warna latar loader, ukuran/posisi teks "Loading", dan elemen lain di layar intro
  TIDAK tercatat (lihat §12). Jangan mengarang elemen loader di luar kata "Loading".

### 7.2 Header (atas halaman)
- Tiga tombol pill outline, berurutan: "PROJECTS" / "ABOUT" / "CONTACT".
- PROJECTS → #work (anchor dalam halaman). ABOUT → about.html. CONTACT → membuka
  dialog, bukan halaman.
- Tidak ada logo/wordmark lain yang tercatat di header. Tidak ada elemen lain yang
  tercatat (tidak ada jam, pencarian, keranjang, pengalih bahasa).

### 7.3 Hero (split-screen)
- Latar: hitam tegas (stark black).
- KIRI — headline display, sans condensed besar, warna cream, huruf kapital semua,
  verbatim:
  "FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW"
- KIRI — script handwritten warna cream, kata "Lina Bergstrom Group", menumpang tindih (overlapping)
  headline display. Teks verbatim: "Lina Bergstrom Group".
- KIRI — tombol panah melingkar: panah "→" di dalam lingkaran outline.
  Tujuan tautan tombol panah TIDAK tercatat (lihat §12).
- KANAN — baris serif, verbatim:
  "Let's work together. Get in touch via ProNet"
  dengan "ProNet" underlined (tautan ke ProNet; URL persis tidak tercatat).
- Kiri dan kanan dipisah hairline vertikal tipis.
- Jumlah baris headline, ukuran relatif, dan posisi persis script "Lina Bergstrom Group" TIDAK
  tercatat (lihat §12).
- Tombol lain di hero: TIDAK ADA yang tercatat selain tombol panah melingkar.

### 7.4 Grid proyek (id #work)
- Grid 2 kolom; kartu dipisah garis hairline grid yang terlihat.
- Pola per proyek (sama untuk semua): satu kartu GAMBAR dipasangkan satu kartu TEKS.
- Gambar mengisi kartu edge-to-edge, tanpa border radius.
- Proyek yang tercantum di research (urutan sesuai daftar di research; urutan grid
  persis TIDAK terverifikasi — lihat §12):
  1. Linkfield — gambar: on purple (ungu #4E2270) with basketball (bola basket)
  2. Hyperform
  3. Thanksly
  4. Kismo
  5. Dwellnest
  6. Zigrail
  7. Torana Motors
  8. Arnhaven
  9. Civic Rights Council
- Isi tiap kartu teks (deskripsi, peran, tahun, kategori) TIDAK tercatat — hanya nama
  proyek yang tercatat. Jangan dikarang (lihat §12).
- Gambar tiap kartu selain Linkfield TIDAK dideskripsikan di catatan — jangan dikarang.
- Halaman case-study yang tercantum di Fase 0 (pola *.html): Linkfield (linkfield.html),
  Unibank Co, Airvault, Aftonly, Oystera, Zellar, Lumora, Paddlo, Kikora, Mooly, Upward, dan lainnya.
  Perhatikan: daftar ini LEBIH PANJANG dari daftar 9 proyek di grid research —
  hubungan keduanya (apakah semua punya kartu di grid, atau hanya sebagian) TIDAK
  tercatat (lihat §12).

### 7.5 Footer
- Mengulang lockup hero (headline display + script "Lina Bergstrom Group" — bentuk persis pengulangan
  ini TIDAK tercatat detailnya; lihat §12).
- Teks "Back to top" (tautan kembali ke atas halaman).
- ProNet (tautan eksternal) dan kontak via ProNet.
- Baris copyright, alamat email, nomor telepon, alamat: TIDAK ADA yang tercatat.

## 8. KOMPONEN & INTERAKSI
- Nav pill: PROJECTS adalah anchor #work (scroll dalam halaman); ABOUT membuka
  about.html; CONTACT membuka dialog (bukan halaman).
- Tombol panah melingkar (→ dalam lingkaran outline) di hero — tujuan tautan tidak
  tercatat.
- Dialog Contact: membuka dialog — isi dialog TIDAK tercatat (lihat §12).
- "Back to top" di footer: kembali ke atas halaman.
- Animasi: HANYA fade-in saat load yang teramati di bagian yang dilihat. TIDAK ADA
  marquee, parallax, atau gerakan scroll-triggered yang terlihat. Ada gerakan di
  logo/tipografi animasi (tercatat di Fase 0) — bentuk persisnya TIDAK tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Layar intro "Loading" | load | Preloader hitam, status "Loading"; masih loading pada 5 detik, bersih pada 15 detik (waktu persis tidak tercatat) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25; juga Fase 0) |
| 2 | Logo script "Lina Bergstrom Group" menggambar diri | load | Logo script "Lina Bergstrom Group" menggambar dirinya sendiri di preloader — oval kecil dulu, logo penuh pada 5 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 3 | Fade-in saat load | load | Elemen halaman memudar masuk (fade-in) saat load, di bagian yang dilihat | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Diam saat rest | kontinu | Setelah load, halaman sepenuhnya statis — tidak ada gerakan saat diam (5 detik setelah load) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 5 | Hero kiri pinned saat scroll | scroll | Layout split: hero kiri "FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW" tetap pinned saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 6 | Gambar case slide-up saat masuk tampilan | scroll | Gambar case kolom kanan (Linkfield, Hyperform, Thanksly, Kismo, Dwellnest, Zigrail, Torana Motors, Arnhaven, Civic Rights Council) meluncur ke atas saat masuk tampilan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 7 | Tombol panah melingkar muncul saat scroll | scroll | Tombol panah melingkar muncul di kanan atas viewport saat scrolling | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 8 | Hover nav "PROJECTS" | hover | Tidak ada perubahan terlihat saat hover link nav "PROJECTS" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 9 | Hover gambar case Linkfield | hover | Tidak ada zoom atau scale terlihat saat hover gambar case Linkfield | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 10 | Nav pill PROJECTS (anchor #work) | klik | Klik PROJECTS melakukan scroll dalam halaman ke grid proyek (#work) | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 11 | Tombol panah melingkar hero | klik | Tombol panah (→ dalam lingkaran outline) di hero; tujuan tautan tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 12 | Dialog Contact | klik | Klik CONTACT membuka dialog sisi kiri seketika dengan "Your name", "Your email", "Tell us about your project" (placeholder "John Doe", "hello@linabergstromgroup.example", "We'd like to build a brand for…") dan tombol "Send"; halaman di belakang blur/redup | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 13 | Close dialog Contact | klik | "Close" menutup dialog tetapi mengembalikan halaman ke atas (posisi scroll hilang) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 25) |
| 14 | "Back to top" footer | klik | Klik kembali ke atas halaman | tidak tercatat | Terverifikasi (sumber: riset) |
| 15 | Tidak ada gerakan scroll-triggered | scroll | Klaim lama: tidak ada parallax atau gerakan scroll-triggered yang terlihat — TERBANTAH live: hero kiri pinned dan gambar case slide-up saat scroll teramati | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 25) |
| 16 | Marquee | auto | Tidak ada marquee yang teramati di bagian yang dilihat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: konfirmasi tidak ada marquee di seluruh halaman |
| 17 | Perilaku header saat scroll | scroll | Apakah header fixed, menyusut, atau hilang saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku header saat scroll |
| 18 | Animasi halaman case-study | klik/scroll | Halaman studi kasus tidak diklik — animasinya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman case-study dan catat animasinya |
| 19 | Animasi halaman ABOUT | klik/scroll | Halaman ABOUT tidak dibuka — animasinya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman ABOUT dan catat animasinya |
| 20 | Pengiriman form Contact | klik | Form Contact tidak dikirim — perilaku submit (loading/sukses/error) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: kirim form dan catat perilaku submitnya |

- Filter/sort/pencarian: TIDAK ADA yang tercatat.
- Pagination / "load more" / infinite scroll: TIDAK ADA yang tercatat.
- State komponen: loading state teramati (layar intro "Loading", ~15 detik render).
  Empty/no-data state, error state, hover state, active/selected state, disabled state:
  TIDAK ADA yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik PROJECTS → scroll ke grid (#work); klik ABOUT →
  about.html; klik CONTACT → dialog; klik kartu proyek → halaman case-study *.html;
  klik "Back to top" → atas halaman; klik ProNet → ProNet (eksternal).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop; ukuran persis tidak tercatat di research
  maupun Fase 0 untuk situs ini). Layout tablet dan mobile BELUM TERVERIFIKASI —
  jangan ditebak dari desktop. (Tidak ada menu hamburger yang tercatat di ukuran
  desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada pricing (portfolio).
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak
  pencarian, signup newsletter, form login).
- Tidak ada popup, modal (selain dialog Contact yang tercatat), atau banner persetujuan
  cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada
  filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed
  sosial yang terdeteksi di homepage; tidak ada pengalih bahasa; tidak ada toggle
  gelap/terang atau mode terang (desain gelap seluruhnya); tidak ada komentar; tidak
  ada widget chat.
- Tidak ada marquee, parallax, atau gerakan scroll-triggered yang terlihat.

## 12. YANG BELUM PASTI
- Isi kartu teks tiap proyek (deskripsi, peran, tahun, kategori) — hanya nama proyek
  yang tercatat; JANGAN dikarang.
- Isi halaman About (about.html) — TIDAK tercatat sama sekali. Halaman About di replika
  hanya dibangun kerangkanya (header/footer/nav yang sama) dengan penanda isi belum
  terekam; jangan diisi karangan.
- Isi halaman case study Linkfield (linkfield.html) — TIDAK tercatat sama sekali selain
  namanya dan gambarnya ("on purple with basketball"). Halaman case study di replika
  hanya dibangun kerangkanya dengan penanda isi belum terekam; jangan diisi karangan.
- Halaman case study lain (Unibank Co, Airvault, Aftonly, Oystera, Zellar, Lumora, Paddlo, Kikora,
  Mooly, Upward, dan lainnya) — isi TIDAK tercatat; TIDAK DIBANGUN di replika (hanya
  dicatat sebagai batasan). URL persis masing-masing tidak diverifikasi satu per satu.
- Urutan persis proyek di grid 2 kolom — daftar di §7.4 mengikuti urutan penyebutan
  di research, bukan urutan grid yang terverifikasi.
- Hubungan antara daftar 9 proyek grid (research) dan daftar 11+ halaman case-study
  (Fase 0) — apakah semua halaman case-study punya kartu di grid — TIDAK tercatat.
- Gambar tiap kartu proyek selain Linkfield — TIDAK dideskripsikan; warna latar tiap
  kartu selain Linkfield TIDAK tercatat (hanya palet Pagefolio yang diketahui).
- Warna latar loader, posisi/ukuran teks "Loading", dan elemen lain layar intro —
  TIDAK tercatat. Durasi ~15 detik adalah waktu render di browser Fase 0, bukan
  durasi animasi loader yang terukur.
- Berat font persis headline display (medium/bold) dan nama font (display, script,
  serif) — TIDAK dipublikasikan/dicatat; jangan karang nama font.
- Jumlah baris headline hero, ukuran relatif, dan posisi persis script "Lina Bergstrom Group" yang
  tumpang tindih — TIDAK tercatat.
- Tujuan tautan tombol panah melingkar (→) di hero — TIDAK tercatat.
- Isi dialog Contact — TIDAK tercatat. Di replika, dialog hanya memakai baris kontak
  yang tercatat di hero ("Let's work together. Get in touch via ProNet").
- Bentuk persis footer yang "mengulang lockup hero" (apakah headline + script penuh
  atau sebagian) dan posisi persis "Back to top" — TIDAK tercatat detailnya.
- URL ProNet persis (footer dan hero) — TIDAK tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — TIDAK tercatat.
- Lebar maksimum, padding sisi, jarak antar-section — TIDAK tercatat.
- Bentuk persis "gerakan di logo/tipografi animasi" (Fase 0) — TIDAK tercatat
  detailnya; hanya fade-in saat load yang teramati di research.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/gambar berhak cipta: semua foto/gambar proyek tidak bisa disalin mentah —
  replika memakai pengganti paling mirip (gradien/siluet sesuai deskripsi, mis.
  kartu Linkfield ungu dengan bola basket) dan mencatatnya sebagai perbedaan di
  laporan verifikasi.
- KONFLIK 23 Nov 2026 (observasi live batch 25): klaim lama "tidak ada gerakan
  scroll-triggered" TERBANTAH — hero kiri pinned dan gambar case meluncur ke atas
  saat masuk tampilan teramati live; pernyataan yang sama di §8 dan §11 kini
  kedaluwarsa. Gambar case tidak menunjukkan animasi hover sama sekali (tidak ada
  zoom/scale pada Linkfield saat hover) — berlawanan dengan ekspektasi zoom gambar
  yang biasa. Isi dialog Contact kini tercatat (§8A baris 12–13): field "Your name" /
  "Your email" / "Tell us about your project" + tombol "Send"; "Close" menutup dialog
  tetapi mengembalikan halaman ke atas (posisi scroll hilang). Logo "Lina Bergstrom Group" di
  preloader hitam menggambar dirinya sendiri (oval kecil dulu, logo penuh pada
  5 detik).
