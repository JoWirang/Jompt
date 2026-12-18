# SPESIFIKASI REPLIKA — Henrik Solberg Systems (henriksolbergsystems.example)
# URL: https://henriksolbergsystems.example
# JENIS SITUS: Portofolio (art director / designer — luxury branding)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live fetch GAGAL — HTTP 429, NOT VERIFIED).
# Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi warna
# Fase 0 ("hijau sage pucat, tipe hitam, aksen merah"), BUKAN nilai dari stylesheet dan
# BUKAN third-party reported — tidak ada hex atau nama font yang dipublikasikan di mana
# pun (galeri Gallery maupun situs live). Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/25-m-rodzik/prompt.md (catatan
# Fase 1 Tole — LIVE NOT VERIFIED) dan
# ~/workspace/replika-website-tole/lapa-fase-0-batch3-2026-11-22.md (Fase 0, bagian 5).
# ATURAN KONFLIK: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0
# (observasi browser live, paling baru). Semua konflik dicatat di section 12.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

## 1. IDENTITAS
- Nama situs: Henrik Solberg Systems
- URL: https://henriksolbergsystems.example
- JENIS SITUS: Portofolio — art director / designer independen, luxury branding
  (identitas dan pengalaman digital untuk maisons / brand mewah).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch live gagal, HTTP 429);
  Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri the gallery
  (https://henriksolbergsystems.example dibuka dan dibaca) + review Gallery + tautan
  "Visit Website" — situs live TIDAK PERNAH dimuat oleh Tole. Fase 0 membuka situs
  live di browser dan mengamati homepage + halaman Clinic Les Cimes.
- Entri galeri: the gallery, diterbitkan 2025-01-11 (Gallery Inspiration #11).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN — satu homepage + satu halaman per proyek.
  BUKAN satu halaman (berbeda dari klaim catatan Tole — lihat section 12).
- Homepage: https://henriksolbergsystems.example
- Halaman proyek (slug = nama proyek, dari Fase 0):
  - /clinic-les-cimes — Clinic Les Cimes
  - /pelletier — Pelletier
  - /sunmark — Sunmark
  - /kerran — Kerran
  - /lorevia — Lorevia
  - /alpbridge — Alpbridge
  - /valcour-constance — Valcour Constance
- Navigasi antar-halaman: dari homepage melalui daftar proyek (klik proyek →
  halaman proyek); dari halaman proyek melalui tautan "NEXT / <proyek berikutnya>"
  (teramati di Clinic Les Cimes: "NEXT / PELLETIER"). Tidak ada menu nav atas sama
  sekali — hanya logo "M ." dan tombol overlay "ABOUT" fullscreen.
- Halaman login/paywall: tidak ada. Tanpa login/paywall (terkonfirmasi Fase 0).
- Urutan replikasi: homepage dulu, lalu template halaman proyek (Clinic Les Cimes
  sebagai halaman proyek pertama/teratas). Pada pass ini yang dibangun: homepage +
  Clinic Les Cimes (lengkap dari catatan) + Pelletier sebagai kerangka (karena tautan
  NEXT / PELLETIER harus mengarah ke suatu tempat) + kerangka minimal untuk 5 halaman
  proyek lainnya (Sunmark, Kerran, Lorevia, Alpbridge, Valcour Constance) —
  isi kelima halaman itu TIDAK tercatat, lihat section 12.
- Sifat konten: STATIS, dipimpin gambar. Tidak ada video, audio, peta, atau 3D
  yang teramati. Tidak ada konten dinamis (harga live, stok, feed) — tidak ada.
  Bahasa: Inggris saja. Tidak ada pemilih bahasa. Tidak ada toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
- Latar halaman: hijau sage pucat (perkiraan visual: #DDE4D6) — tema terang.
- Teks utama: hitam (perkiraan visual: #111111).
- Aksen: merah (perkiraan visual: #C8102E) — dipakai hemat; posisi pemakaian
  persisnya TIDAK tercatat (lihat section 12).
- Layar intro/loader: putih kosong (perkiraan visual: #FFFFFF) — halaman
  ter-render putih kosong beberapa detik sebelum hero muncul.
- Tidak ada warna lain yang tercatat. Tidak ada gradien yang tercatat.
- Catatan konflik: catatan Tole mendeskripsikan palet "grayscale — hitam, putih,
  dan abu-abu" dari galeri/review Gallery. Fase 0 (live) mengamati latar hijau sage
  pucat + tipe hitam + aksen merah. Build mengikuti Fase 0.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih dan modern di seluruh situs (deskripsi
  kata-kata dari catatan Tole; TIDAK ADA nama font yang dipublikasikan di galeri
  maupun situs live — jangan karang nama font).
- Berat font: TIDAK tercatat (tidak ada berat yang teramati/dipublikasikan) —
  jangan klaim light/regular/medium/bold. Di replika dipakai sans-serif sistem
  dengan berat normal, dan judul memakai berat yang sama seperti teks isi
  kecuali dinyatakan lain.
- Hierarki dibawa oleh ukuran, bukan oleh huruf dekoratif (per catatan Tole).
- Judul halaman proyek ("CLINIC LES CIMES") tampil huruf kapital semua.
- Tidak ada font mono/label yang tercatat. Tidak ada ukuran px yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed, dipimpin gambar: hero homepage adalah gambar besar full-bleed;
  daftar proyek berupa gambar-gambar besar berurutan.
- Header minimal: hanya logo "M ." dan tombol "ABOUT" — tanpa menu nav atas,
  tanpa bar navigasi.
- Jarak/padding sisi, lebar maksimum, jarak antar-section: TIDAK tercatat —
  jangan klaim nilai. Di replika dipakai padding sisi yang lega dan gambar
  full-width, mengikuti karakter "generous white (light) space" dari catatan
  Tole dan tampilan image-led Fase 0.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak
  tercatat — jangan tambahkan.
- Footer homepage: tanpa heading kolom — hanya email dan tautan sosial.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header minimal (logo "M ." + tombol "ABOUT" — overlay fullscreen)
2. Hero — gambar besar full-bleed dengan nama/logo saja, TANPA subhead
3. Daftar proyek (berurutan): Clinic Les Cimes, Pelletier, Sunmark, Kerran,
   Lorevia, Alpbridge, Valcour Constance
4. Footer — email "hello@henriksolbergsystems.example" + tautan "INSTAGRAM" / "LINKEDIN"

Halaman proyek — Clinic Les Cimes (/clinic-les-cimes, atas ke bawah):
1. Header minimal (logo "M ." + tombol "ABOUT" — sama seperti homepage;
   kehadiran header di halaman proyek adalah asumsi mengikuti chrome situs,
   lihat section 12)
2. Heading "CLINIC LES CIMES"
3. Tag "Art direction / Brand identity / UI/UX / 2026"
4. Intro (TERPOTONG di halaman aslinya — jangan dilengkapi)
5. Gambar FIG 1 + caption verbatim
6. Tautan "NEXT / PELLETIER"
7. TIDAK ADA footer terpisah di halaman proyek (per Fase 0: "tampaknya tidak
   punya footer terpisah")

Halaman proyek lain (Pelletier, Sunmark, Kerran, Lorevia, Alpbridge,
Valcour Constance): isi TIDAK tercatat — hanya nama proyek dari daftar
homepage dan slug-nya. Dibangun sebagai kerangka pada pass ini (lihat
section 2 dan 12).

## 7. PER SECTION
### 7.1 Header minimal (semua halaman)
- Kiri: logo "M ." (teks "M", spasi, titik — persis seperti tercatat di Fase 0).
- Kanan: tombol "ABOUT" — membuka overlay fullscreen (bukan halaman terpisah).
- TIDAK ADA menu nav atas: tidak ada tautan Work / About / Contact di header
  (klaim generation prompt lama Tole tentang header "Henrik Solberg Systems" + tautan
  Work/About/Contact adalah karangan format lama dan DITOLAK — lihat
  section 12).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat —
  lihat section 12.
- Posisi persis logo dan tombol ABOUT (kiri/kanan, atas) TIDAK tercatat rinci;
  penempatan logo kiri + ABOUT kanan di replika mengikuti pola minimal yang
  umum dan ditandai sebagai pendekatan (lihat section 12).

### 7.2 Loader / intro (homepage)
- Halaman ter-render PUTIH KOSONG beberapa detik sebelum hero muncul
  (intro/loader lambat, teramati di Fase 0).
- Tidak ada teks, angka persen, progress bar, atau bentuk loader yang
  teramati — hanya layar putih kosong. JANGAN tambahkan teks/animasi loader.
- Di replika: layar putih yang memudar setelah halaman dimuat (meniru perilaku
  teramati: putih kosong lalu konten muncul).

### 7.3 Hero (homepage)
- Gambar besar full-bleed dengan nama/logo saja.
- TIDAK ADA teks subhead di hero — hero adalah gambar + nama/logo.
- TIDAK ADA tombol di hero.
- Isi gambar hero (subjek foto): TIDAK tercatat — gambar adalah stand-in
  (lihat section 8 dan laporan verifikasi).

### 7.4 Overlay ABOUT (fullscreen, dibuka dari tombol "ABOUT")
- Overlay fullscreen. Semua teks verbatim (per Fase 0):
  - "French independent art director, leading luxury branding with bold ideas. Over the past 10 years, I have crafted identities and digital experiences for the world's most prestigious maisons, alongside global design studios."
  - "My work merges classic elegance with modern design, ensuring each brand feels both timeless and contemporary."
  - "BASED IN VELDEN, NORTHMERE."
  - "Selected clients: Carrow, Sunmark, Lorevia, Valcour Constance, Kerran, Hollet, Jaegard-Lecourt, Pelletier, Alpbridge"
- Urutan keempat blok di atas mengikuti urutan pencatatan Fase 0.
- TIDAK ADA teks lain yang tercatat di overlay (tidak ada email, tidak ada
  tautan sosial di dalam overlay — email/sosial hanya tercatat di footer
  homepage).
- Cara menutup overlay (tombol CLOSE? klik di luar? tombol ABOUT lagi?)
  TIDAK tercatat — lihat section 12. Di replika, tombol "ABOUT" yang sama
  berfungsi sebagai toggle buka/tutup (tanpa menambah teks tombol CLOSE yang
  tidak tercatat).

### 7.5 Daftar proyek (homepage)
- Tujuh proyek, berurutan (verbatim, sesuai pencatatan Fase 0):
  1. Clinic Les Cimes
  2. Pelletier
  3. Sunmark
  4. Kerran
  5. Lorevia
  6. Alpbridge
  7. Valcour Constance
- Setiap entri: gambar besar + nama proyek; klik entri → halaman proyek.
- Tag/kategori/tahun per proyek di homepage TIDAK tercatat — jangan tambahkan
  (tag "Art direction / Brand identity / UI/UX / 2026" hanya tercatat di
  halaman Clinic Les Cimes, bukan di homepage).
- Isi gambar tiap proyek TIDAK tercatat — semua gambar adalah stand-in.

### 7.6 Footer (homepage)
- Tanpa heading kolom — hanya:
  - Email: "hello@henriksolbergsystems.example"
  - Tautan: "INSTAGRAM" dan "LINKEDIN"
- TIDAK ADA baris copyright yang tercatat. TIDAK ADA alamat, telepon, atau
  teks lain yang tercatat di footer.
- URL tujuan tautan INSTAGRAM / LINKEDIN TIDAK tercatat — lihat section 12.

### 7.7 Halaman proyek — Clinic Les Cimes (/clinic-les-cimes)
- Heading (verbatim, huruf kapital semua): "CLINIC LES CIMES"
- Tag (verbatim): "Art direction / Brand identity / UI/UX / 2026"
- Intro (verbatim — TERPOTONG di halaman aslinya, JANGAN dilengkapi):
  "Balance. Break. Build. Repeat: Crafting a brand identity for CLINIC LES CIMES required weaving togeth…"
  (teks berakhir di "togeth…" persis seperti tercatat di Fase 0).
- Gambar FIG 1 + caption (verbatim — TYPO ASLI DIPERTAHANKAN):
  "FIG 1. Steinmal: traditionally built by travelers in the Alps to mark safe passae through difficult…"
  Kata "passae" adalah typo di halaman aslinya — JANGAN diperbaiki menjadi
  "passage". Caption juga berakhir dengan "…" persis seperti tercatat.
- TIDAK ADA gambar/figure lain yang tercatat di halaman ini (hanya FIG 1).
- Penutup halaman (verbatim): tautan "NEXT / PELLETIER" (mengarah ke halaman
  Pelletier).
- TIDAK ADA footer terpisah di halaman proyek.

### 7.8 Halaman proyek lain (kerangka)
- Pelletier (/pelletier): isi TIDAK tercatat. Kerangka: heading "PELLETIER" (mengikuti
  pola heading halaman proyek = nama proyek huruf kapital semua, seperti
  "CLINIC LES CIMES") + penanda bahwa isi belum tercatat + tautan NEXT ke
  proyek berikutnya dalam urutan homepage (Sunmark) mengikuti pola yang
  teramati sekali di Clinic ("NEXT / PELLETIER") — pola NEXT ini belum
  terverifikasi per halaman (lihat section 12).
- Sunmark, Kerran, Lorevia, Alpbridge, Valcour Constance: kerangka yang
  sama (heading nama proyek huruf kapital + penanda + tautan NEXT mengikuti
  urutan homepage; Valcour Constance adalah proyek terakhir — tautan NEXT-nya
  TIDAK dibangun karena tujuan berikutnya tidak tercatat).

## 8. KOMPONEN & INTERAKSI
- Tombol "ABOUT": membuka overlay fullscreen berisi teks About (section 7.4).
  Menutup overlay: tombol "ABOUT" yang sama (toggle) + tombol Escape.
  Mekanisme penutup asli TIDAK tercatat — ini pendekatan replika, lihat
  section 12.
- Daftar proyek: entri berupa gambar + nama; klik → halaman proyek. Tidak ada
  filter, sort, pencarian, pagination, atau "load more" yang tercatat.
- Tautan "NEXT / PELLETIER": navigasi ke halaman proyek berikutnya.
- Tautan footer: email (mailto) + INSTAGRAM / LINKEDIN (URL tidak tercatat).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Preloader "&" besar di tengah latar pucat | load | "&" (ampersand) besar di tengah latar pucat, tanpa teks atau counter; hilang dalam 5 detik pertama, lalu hero fade-in | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 2 | Hero fade-in ("M." / "&" / "DESIGN / DIRECTION / INTERACTION") | load | Hero memudar masuk setelah preloader hilang; gambar proyek tetap sangat pucat/washed-out selama ~10 detik saat rest | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 3 | Fade/reveal gambar proyek terikat scroll | scroll | Scroll menampilkan gambar proyek pada opacity penuh (CLINICLESCIMES, Nicolai Ferro, Hum Brothers, Pelletier, GVX, Rolund, Prix Pelletier, NOIRE); tanpa parallax atau scroll-jacking | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 4 | Header "M." + toggle "+" tetap pinned | scroll | Header "M." dan toggle "+" tetap pinned di atas saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 5 | Hover baris menu "[01] PELLETIER — Design system" | hover | Di menu terbuka, baris yang di-hover jadi hitam/tebal sementara baris lain tetap abu | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 6 | Panel menu kanan terbuka dari toggle "+" | klik | Klik "+" membuka panel menu kanan ([01] PELLETIER Design system s.d. [08] CLINIC LES CIMES Branding, plus SERVICES / RECOGNITION / SELECTED CLIENTS / teks about dan MAIL, LINKEDIN, PORTFOLIO NET, INSTAGRAM); "+" menjadi "×", state toggle expanded | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 7 | Tidak ada gerakan kontinu saat rest | rest | Dua screenshot 5 detik apart tanpa perubahan selain fade-in lambat; tidak ada video, marquee, counter, atau rotasi | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 35) |
| 8 | Overlay ABOUT fullscreen terbuka/tertutup | klik | Tombol "ABOUT" membuka overlay fullscreen berisi teks About; menutup via tombol yang sama / Escape (mekanisme penutup asli tidak tercatat); tidak dites ulang di observasi 23 Nov — lihat konflik §12 | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Intro/loader: layar putih kosong beberapa detik | load | Klaim Fase 0: halaman ter-render putih kosong beberapa detik sebelum hero muncul, tanpa teks/animasi loader | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026, batch 35 — preloader "&" di latar pucat teramati, bukan layar putih kosong) |
| 10 | Scramble/glitch | load | Teks teracak/ber-glitch lalu tersusun | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada animasi scramble/glitch yang teramati di observasi 23 Nov 2026 |
| 11 | Hover link proyek homepage (scale/opacity gambar) | hover | Gambar membesar halus atau berubah opasitas saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover link proyek homepage tidak bisa ditempatkan ("covered") di observasi 23 Nov 2026 |
| 12 | Smooth scrolling | scroll | Gulir halus antar-section/halaman | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: durasi/easing scroll belum diukur; scroll teramati normal tanpa scroll-jacking di observasi 23 Nov 2026 |
| 13 | Video / counter / carousel / accordion / modal | — | Elemen-elemen tersebut bila ada | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada video, counter, carousel, accordion, atau modal yang dites di observasi 23 Nov 2026 |
- State komponen: empty/loading/error/hover/aktif — TIDAK tercatat kecuali
  layar putih saat loading awal (section 7.2).
- Gambar: SEMUA gambar di situs asli adalah foto/gambar proyek berhak cipta
  yang tidak bisa disalin mentah. Replika memakai stand-in (blok gradien
  bernuansa sage/abu dengan deskripsi alt-text) dan mencatatnya sebagai
  perbedaan di laporan verifikasi. Isi tiap gambar asli TIDAK tercatat
  (Fase 0 tidak mendeskripsikan subjek foto), jadi stand-in tidak mengklaim
  menyerupai subjek aslinya.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur:
  navigasi — homepage → klik proyek → halaman proyek → klik "NEXT / …" →
  halaman proyek berikutnya; tombol "ABOUT" → overlay fullscreen → tutup.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0). Layout tablet dan mobile BELUM
  TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (gambar full-width menumpuk satu
  kolom di layar sempit) — ini ASUMSI, bukan hasil observasi, dan dicatat
  sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada menu nav atas (tidak ada tautan Work / About / Contact di header)
  — hanya logo "M ." + tombol "ABOUT".
- Tidak ada subhead/teks di hero homepage.
- Tidak ada tombol CTA di hero.
- Tidak ada halaman About terpisah (About hanya overlay fullscreen).
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal (selain
  overlay About), banner cookie, atau newsletter yang teramati.
- Tidak ada footer terpisah di halaman proyek.
- Tidak ada testimonial/quote.
- Tidak ada video, audio, peta, penampil 3D, atau embed.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada baris copyright yang tercatat di footer.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan MENAMBAH:
  header dengan tautan Work/About/Contact, grid 6 proyek dengan caption
  judul+sektor+tahun, "sectors line", section About terpisah, footer "Contact"
  dengan "Lindau-am-See, Northmere", dan menjadikan situs satu halaman — itu
  instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang
  menambah/mengubah: replika TIDAK menambahkan satu pun dari itu. Penyimpangan
  sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
  Yang TIDAK diterapkan dari generation prompt Tole: (a) header Work/About/
  Contact, (b) struktur satu halaman, (c) grid 6 proyek + caption sektor+tahun,
  (d) sectors line, (e) section About terpisah, (f) footer "Contact" +
  "Lindau-am-See, Northmere".

## 12. YANG BELUM PASTI
- KONFLIK LOKASI: catatan Tole (dari galeri Gallery) menyebut "Lindau-am-See,
  Northmere" ("My name is Henrik, I live and work in Lindau-am-See, Northmere").
  Fase 0 (live) mencatat overlay About: "BASED IN VELDEN, NORTHMERE."
  Build mengikuti Fase 0 (Velden). Perlu cek ulang live apakah situs berubah
  atau salah satu sumber mengutip versi lama.
- KONFLIK INTRO: kutipan galeri "My name is Henrik, I live and work in Lindau-am-See,
  Northmere. I'm a designer and art director with 10+ years of experience
  working with in-house design teams of brands from various sectors, studios,
  startups and cultural institutions." TIDAK teramati di Fase 0 — hero live
  tanpa subhead, dan overlay About live membawa copy yang berbeda ("French
  independent art director…"). Kutipan galeri TIDAK dibangun di replika.
  Perlu cek ulang: apakah teks itu ada di bagian situs yang tidak teramati
  Fase 0, atau berasal dari versi lama situs.
- KONFLIK NAMA/IDENTITAS: galeri menyebut pemilik "Henrik (Henrik Solberg Systems)";
  overlay About live menyebut "French independent art director" tanpa nama
  "Henrik". Nama "Henrik" TIDAK dibangun di replika (tidak teramati live).
- KONFLIK NAVIGASI: generation prompt lama Tole mengklaim header "Henrik Solberg Systems"
  + tautan Work/About/Contact. Fase 0 (live): tidak ada menu nav atas —
  hanya logo "M ." + tombol overlay "ABOUT". Build mengikuti Fase 0.
- KONFLIK PALET: Tole/galleri: grayscale (hitam, putih, abu-abu). Fase 0
  (live): latar hijau sage pucat, tipe hitam, aksen merah. Build mengikuti
  Fase 0; semua hex adalah perkiraan visual.
- KONFLIK ARSITEKTUR: catatan Tole merekomendasikan rebuild satu halaman.
  Fase 0 (live): satu homepage + satu halaman per proyek. Build mengikuti
  Fase 0 (multi-page).
- KONFLIK JUMLAH PROYEK: generation prompt lama Tole menyebut "Six projects"
  / grid 6 proyek. Fase 0 (live): TUJUH proyek berurutan. Build mengikuti
  Fase 0 (7 proyek).
- Semua hex warna: perkiraan visual dari deskripsi kata-kata Fase 0 — bukan
  nilai stylesheet, bukan third-party reported. Posisi pemakaian aksen merah
  persisnya TIDAK tercatat.
- Nama font: tidak ada nama font yang dipublikasikan di mana pun.
- Berat font: tidak tercatat.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- KONFLIK LOADER (23 Nov 2026, batch 35): Fase 0 mencatat layar putih
  kosong beberapa detik; observasi live 23 Nov melihat preloader "&" besar
  di tengah latar pucat, tanpa teks/counter, hilang dalam 5 detik pertama
  lalu hero fade-in. Perlu cek ulang apakah situs berubah atau Fase 0
  melewatkan preloader — lihat §8A baris 1 dan 9.
- KONFLIK HEADER/MENU (23 Nov 2026, batch 35): Fase 0 mencatat tombol
  "ABOUT" membuka overlay fullscreen; observasi live 23 Nov melihat header
  "M." + toggle "+" yang membuka panel menu kanan ([01]–[08], SERVICES /
  RECOGNITION / SELECTED CLIENTS, MAIL, LINKEDIN, PORTFOLIO NET, INSTAGRAM;
  "+" menjadi "×"). Perlu cek ulang apakah kedua kontrol ada atau situs
  berubah — lihat §8A baris 6 dan 8.
- KONFLIK DAFTAR PROYEK (23 Nov 2026, batch 35): daftar homepage teramati
  23 Nov: CLINICLESCIMES, Nicolai Ferro, Hum Brothers, Pelletier, GVX,
  Rolund, Prix Pelletier, NOIRE (termasuk "Nicolai Ferro (coming soon)"); menu
  mencantumkan 8 proyek [01] PELLETIER s.d. [08] CLINIC LES CIMES — berbeda
  dari 7 proyek Fase 0. Perlu observasi ulang daftar lengkap.
- Perilaku header saat scroll: TERVERIFIKASI 23 Nov 2026 (batch 35) —
  header "M." + toggle "+" tetap pinned di atas saat scroll.
- Posisi persis logo "M ." dan tombol "ABOUT" (kiri/kanan, jarak dari tepi):
  tidak tercatat rinci — penempatan di replika adalah pendekatan.
- Cara menutup overlay About di situs asli: tidak tercatat.
- Latar/warna overlay About: tidak tercatat (replika memakai latar sage yang
  sama dengan halaman — pendekatan).
- Isi/subjek gambar hero dan gambar tiap proyek: tidak tercatat — semua
  gambar replika adalah stand-in.
- Tag/kategori/tahun proyek di homepage: tidak tercatat.
- Isi halaman proyek Pelletier, Sunmark, Kerran, Lorevia, Alpbridge,
  Valcour Constance: TIDAK tercatat sama sekali (hanya nama + slug dari
  daftar homepage). Kerangka pada pass ini hanya penanda.
- Pola tautan NEXT di halaman proyek selain Clinic: hanya "NEXT / PELLETIER"
  yang teramati (di Clinic). NEXT di halaman lain mengikuti urutan homepage
  sebagai pendekatan — belum terverifikasi.
- Intro Clinic Les Cimes TERPOTONG di halaman aslinya ("weaving togeth…") —
  kelanjutan teks TIDAK tercatat; jangan dilengkapi tanpa observasi ulang.
- Caption FIG 1 juga terpotong ("through difficult…") — kelanjutan TIDAK
  tercatat. Ada/tidaknya figure lain (FIG 2, FIG 3, dst.) di halaman Clinic
  TIDAK tercatat — hanya FIG 1 yang teramati.
- URL tujuan tautan INSTAGRAM / LINKEDIN: tidak tercatat.
- Footer homepage: hanya email + 2 tautan sosial yang tercatat; ada/tidaknya
  elemen footer lain (copyright, alamat) TIDAK tercatat.
- Halaman proyek "tampaknya tidak punya footer terpisah" — kata "tampaknya"
  dari Fase 0: belum 100% terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- Loader: hanya teramati sebagai layar putih kosong beberapa detik — tidak
  ada elemen loader lain yang teramati; apakah itu loader yang dirancang atau
  sekadar gambar yang lambat dimuat TIDAK dapat dibedakan dari catatan.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan
  adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: tidak disalin mentah — replika memakai stand-in,
  dicatat sebagai perbedaan di laporan verifikasi.
- Catatan Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED (fetch kena
  rate-limit 429) — seluruh isi catatan Tole tentang situs live (bukan galeri)
  tidak terverifikasi dan kalah oleh Fase 0 bila konflik.
