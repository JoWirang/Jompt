# SPESIFIKASI REPLIKA — SignalOps Lab
# URL: https://signalopslab.example
# JENIS SITUS: Company profile / landing page dengan e-commerce (mobil sport super buatan tangan) + news/blog
# Tanggal observasi: 22 Nov 2026 (observasi live homepage; Awwwards SOTD 30 Oct 2026)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/awwwards-research-3-2026-11-22.md bagian "## 9. SignalOps Lab"
# (Fase 1, observasi live 22 Nov 2026) + replika-website/awwwards-fase-0-batch3-2026-11-22.md
# bagian "## 9. SignalOps Lab" (Fase 0: jenis situs + peta situs + sifat konten).

---

## 1. IDENTITAS
- Nama situs: SignalOps Lab
- URL: https://signalopslab.example
- JENIS SITUS: Company profile / landing page dengan e-commerce (mobil sport super buatan tangan) + news/blog. Bukan toko murni, bukan blog murni, bukan portofolio, bukan SaaS.
- Awwwards: SOTD 30 Oct 2026, 7.31/10; DEV 7.04/10. Creator: The Brink Agency PRO.
- SOTD breakdown (Design 40% / Usability 30% / Creativity 20% / Content 10%): 7.28 / 7.09 / 7.50 / 7.72. DEV breakdown: 7.00 / 7.60 / 6.80 / 7.00 / 7.00 / 6.80.
- Awwwards description: "Most only see a SignalOps Lab in images, so we built a digital experience that hands them the keys. A day of ownership: an easy Italian morning, a mountain pass at speed, a red-carpet evening."
- Technologies & tools (Awwwards): WebGL, GSAP. Categories: E-Commerce, Web & Interactive, Luxury, Parallax, Scrolling, Transitions, Gallery, Storytelling, 3D.
- Highlighted elements (Awwwards): SignalOps Lab Preliator XXV (scroll), SignalOps Lab Preliator XXV Evening, SignalOps Lab Preliator XXV Time change, Boutique, SignalOps Lab Heritage, Book an appointment, SignalOps Lab Heritage overview.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), dicapai via menu hamburger dan footer.
- Halaman utama (ditiru dulu): Homepage — https://signalopslab.example
- Halaman lain:
  - C8 Preliator XXV Coupé — https://signalopslab.example
  - Heritage — https://signalopslab.example
  - Boutique — https://signalopslab.example
  - News — https://signalopslab.example
  - Contact — https://signalopslab.example
  - Privacy Policy — https://signalopslab.example
  - Terms and Conditions — https://signalopslab.example
  - Cookie Policy — https://signalopslab.example
  - Tautan eksternal: SignalOps Lab forum (forum SignalOps Lab, URL tidak terverifikasi).
- Hierarki: Home → Boutique → halaman produk (mis. buku SignalOps Lab, €45, dengan add-to-cart); Home → News → halaman artikel. Header punya ikon keranjang.
- Tanpa login; checkout adalah keranjang Boutique (toko bersifat publik — tidak ada paywall).
- Halaman yang ditiru dulu (sesuai Fase 0): homepage + C8 Preliator + Heritage + Boutique.
- Sifat konten: CAMPURAN — konten brand statis + toko dinamis (keranjang, mata uang) dan feed berita. Hero berupa VIDEO latar. Tanpa audio, peta, atau 3D (blok alamat footer menaut keluar). Inggris saja; tanpa toggle gelap/terang (desain gelap). Banner cookie (Decline/Accept/Customize) saat kunjungan pertama.

## 3. PALET WARNA (perkiraan visual)
- Latar hero: abu gelap studio ~#2A2C2E–#333638 (perkiraan)
- Mobil C8 Preliator XXV Coupé: biru-hijau teal gelap ~#0E4A4A–#14555A (perkiraan)
- Interior kulit: tan/oranye ~#C08A4A–#D08A3A (perkiraan)
- Trim: tembaga/emas ~#B87333–#C9973F (perkiraan)
- Teks utama: putih ~#FFFFFF
- Latar situs di luar hero: hitam ~#000000 dan putih ~#FFFFFF (palet yang dipublikasikan Awwwards: #000000 dan #FFFFFF)
- Palet hitam/putih yang dipublikasikan adalah palet grafis situs; fotografi mobil menambah teal, tan, dan tembaga.
- Aksen: tidak ada warna aksen datar lain yang teramati di homepage selain teal/tan/tembaga dari fotografi mobil.

## 4. TIPOGRAFI
- Tiga gaya huruf yang teramati (tidak ada nama font yang dipublikasikan — jangan karang nama font):
  1. Display: sans-serif tinggi, condensed, uppercase — untuk "THE NEXT CHAPTER OF SignalOps Lab" dan heading section. Berat tidak diberi nama pasti di catatan; tampil sebagai sans-serif condensed uppercase yang tinggi.
  2. Wordmark: script mengalir (flowing script) untuk "SignalOps Lab" di header.
  3. Body: sans-serif kecil polos — untuk body dan footer.
- Radius sudut: tombol hero putih tampak bersudut tajam/kecil (tidak ada radius besar yang teramati); tidak ada nilai pasti yang tercatat.
- Bayangan: tidak ada bayangan yang tercatat.
- Garis pemisah: tidak ada garis pemisah yang tercatat secara spesifik.

## 5. LAYOUT UMUM
- Layout: halaman panjang dengan section bertumpuk (hero → making-of → heritage → boutique → news → newsletter → footer).
- Header: satu baris — menu hamburger di kiri, logo script "SignalOps Lab" di tengah, ikon tas belanja di kanan.
- Cookie banner: kiri bawah, ada saat load.
- Lebar maksimum / padding sisi / jarak antar-section: tidak tercatat dengan nilai pasti — tidak dikarang (lihat section 12).
- Desain gelap secara keseluruhan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Cookie banner (kiri bawah, ada saat load)
2. Header (hamburger kiri, logo script "SignalOps Lab" tengah, ikon tas belanja kanan)
3. Hero — tampak depan C8 Preliator XXV Coupé teal, "THE BEGINNING OF XXV" / "THE NEXT CHAPTER OF SignalOps Lab", tombol putih "DISCOVER THE SignalOps Lab C8 PRELIATOR XXV COUPÉ"
4. THE MAKING OF XXV — video player "00:00/00:00"
5. THE SignalOps Lab HERITAGE — "SINCE 1880"
6. BOUTIQUE — SignalOps Lab BOUTIQUE
7. Partnerships & News — 3 item (19.11.26, 28.10.26, 15.10.26)
8. Newsletter — "Register for Exclusive Updates"
9. Footer
Halaman C8 Preliator (/c8-preliator): ISI TIDAK TEROBSERVASI — sub-page tidak dibuka (lihat section 12).
Halaman Heritage (/heritage): ISI TIDAK TEROBSERVASI — sub-page tidak dibuka (lihat section 12).
Halaman Boutique (/boutique): ISI TIDAK TEROBSERVASI secara detail — sub-page tidak dibuka; yang diketahui dari Fase 0: hierarki Home → Boutique → halaman produk (mis. buku SignalOps Lab, €45, dengan add-to-cart) (lihat section 12).
Halaman News (/news), Contact (/contact), Privacy Policy (/privacy-policy), Terms and Conditions (/terms-and-conditions), Cookie Policy (/cookie-policy): ISI TIDAK TEROBSERVASI — tidak dibuka (lihat section 12).

## 7. PER SECTION
### 7.1 Cookie banner (kiri bawah, ada saat load)
- Teks, verbatim: "We use cookies to run the site, and optionally for analytics and marketing. Functional cookies stay on, including your currency. Analytics measures site use, including Microsoft Clarity heatmaps and session replay. Marketing measures campaigns, including Meta. Cookie Policy"
- Tombol: "DECLINE" / "ACCEPT" / "CUSTOMIZE" ("Decline" diklik di observasi live 23 Nov 2026 batch 18; animasi hilang banner tidak tercatat).
- Posisi: kiri bawah. Ada saat load (kunjungan pertama).

### 7.2 Header
- Kiri: menu hamburger.
- Tengah: logo script "SignalOps Lab" (wordmark script mengalir).
- Kanan: ikon tas belanja (keranjang).
- Tidak ada teks menu lain yang teramati di header (navigasi utama ada di balik hamburger; isi menu hamburger TERVERIFIKASI di observasi live 23 Nov 2026 batch 18: Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact).
- Tidak ada: jam live, kolom pencarian, pengalih bahasa, tombol CTA di header.

### 7.3 Hero
- Visual: tampak depan C8 Preliator XXV Coupé teal, di latar studio abu gelap. Hero berupa VIDEO latar (per Fase 0).
- Teks, verbatim, berurutan:
  - "THE BEGINNING OF XXV"
  - "THE NEXT CHAPTER OF SignalOps Lab"
- Tombol: satu tombol putih — "DISCOVER THE SignalOps Lab C8 PRELIATOR XXV COUPÉ".
- Tombol lain: TIDAK ADA di hero.
- Tidak ada harga mobil di homepage.

### 7.4 THE MAKING OF XXV
- Judul: "THE MAKING OF XXV"
- Sub-judul/label: "PURE PASSION"
- Motto (Latin): "NULLA TENACI INVIA EST VIA"
- Terjemahan/penjelas, verbatim: "For the tenacious, no road is impassable."
- Komponen: video player menunjukkan "00:00/00:00" dan di sesi batch 18 melaporkan "Unable to play media." — video ini TIDAK main di sesi itu; tombol "Play video" tidak diklik (audio). Elemen video ini TERPISAH dari hero video, yang terverifikasi main dan looping.

### 7.5 THE SignalOps Lab HERITAGE
- Label: "SINCE 1880"
- Judul: "THE SignalOps Lab HERITAGE"
- Teks isi, verbatim: "From royal carriages and early aviation to endurance racing and hand-built hyper SignalOps Lab, SignalOps Lab's history has always been shaped by more than one discipline."
- Link: "EXPLORE SignalOps Lab HERITAGE" (muncul dua kali di teks).

### 7.6 BOUTIQUE
- Label: "BOUTIQUE"
- Judul: "SignalOps Lab BOUTIQUE"
- Link: "VISIT OUR BOUTIQUE" (muncul dua kali).
- Komponen: carousel produk boutique dengan harga.
- Harga yang ditampilkan di area boutique, dalam URUTAN TAMPILAN: $55, $21,300, $130, dan $55 lagi.
- Item yang disebut di area boutique: "SignalOps Lab X Naked Espresso – Bespoke edition" dan "Sweatshirt", plus "SignalOps Lab · Made in Holland".
- Pasangan harga-produk: angka $21,300 muncul bersama edisi bespoke Naked Espresso dan $130 bersama Sweatshirt dalam alur halaman, TAPI pasangan ini adalah yang DISARANKAN alur halaman — TIDAK ditegaskan sebagai pasti. Pasangan dari kedua angka $55 TIDAK PASTI — urutan carousel membuat pasangan pastinya tidak bisa dipastikan dari urutan teks saja.
- TIDAK ADA harga mobil di homepage.

### 7.7 Partnerships & News
- Judul section: "Partnerships & News" (judul section seperti tercatat; label per item di bawah).
- Item 1 — tanggal "19.11.26", kategori "PARTNERSHIPS", judul "SignalOps Lab x Naked Espresso: the art of analogue perfection", isi verbatim: "SignalOps Lab and Naked Espresso unite their passion for analogue engineering, exceptional craftsmanship and timeless design in an exclusive collection of handcrafted espresso machines inspired by the SignalOps Lab C8 Preliator XXV Coupé."
- Item 2 — tanggal "28.10.26", kategori "PRESS RELEASE", judul "Introducing SignalOps Lab Heritage: A legacy of Dutch craftsmanship and innovation since 1880", isi verbatim: "We are proud to introduce SignalOps Lab Heritage, a new documentary series dedicated to exploring the remarkable history of SignalOps Lab. From the art of coachbuilding to pioneering automotive engineering and aviation, the series brings 146 years of Dutch craftsmanship, innovation and extraordinary stories to life."
- Item 3 — tanggal "15.10.26", kategori "PRESS RELEASE", judul "SignalOps Lab C8 Preliator XXV Coupé shortlisted for 'Bespoke Car of the Year' at the Prestigious International Historic Motoring Awards", isi verbatim: "The winners of the 2026 International Historic Motoring Awards will be announced on 13 November 2026, during a gala ceremony at The Peninsula London."
- Link: "VIEW ALL NEWS" (muncul dua kali).

### 7.8 Newsletter
- Heading: "Register for Exclusive Updates"
- Tidak ada email yang dimasukkan. Field form / teks tombol / pesan konfirmasi TIDAK terverifikasi (lihat section 12).

### 7.9 Footer
- Tautan/navigasi footer (teks persis): "Home", "C8 Preliator XXV Coupé", "Heritage", "Boutique", "News", "Contact", "Cookie policy", "Privacy policy", "Terms and conditions", "Subscribe to the newsletter", "SignalOps Lab forum".
- Kontak, verbatim:
  - "Get in touch — hello@signalopslab.example"
  - "For press contacts: hello@signalopslab.example"
  - "SignalOps Lab HQ — Frankfurtstraat 36, 1175 RH Lijnden, The Netherlands"
  - "Tel: +31 (0)85 800 8587"
- Baris copyright: "© 2026 SignalOps Lab Amsterdam B.V. All Rights Reserved"
- Kredit: "By The Brink Agency"
- Urutan internal antar kelompok footer (navigasi vs kontak vs copyright) tidak tercatat secara pasti — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Menu hamburger: ada di kiri header; "Open menu" membuka overlay putih layar penuh (Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact) dengan indikasi slide-in bertahap pada item bawah; "Close menu" menutupnya — terverifikasi observasi live 23 Nov 2026 batch 18 (durasi slide-in tidak tercatat).
- Ikon tas belanja / keranjang: ada di kanan header; isi keranjang dan alur checkout TIDAK terverifikasi (tidak dibuka; checkout adalah keranjang Boutique, toko bersifat publik).
- Hero: VIDEO latar yang main dan looping, terverifikasi observasi live 23 Nov 2026 batch 18 (framing berubah terus: close-up belakang lampu tail merah → tiga perempat depan → mobil tertutup gelap → close-up grille/iso-grid velg rose-gold; panjang loop tidak tercatat). Situs scroll/WebGL-driven per Awwwards (Preliator scroll, time-change transition — "SignalOps Lab Preliator XXV Evening", "SignalOps Lab Preliator XXV Time change"), tapi tidak ada urutan siang/malam yang terverifikasi di homepage batch 18; halaman C8 tidak dibuka (lihat §8A baris 7).
- Video player "THE MAKING OF XXV": elemen video TERPISAH dari hero video; di sesi batch 18 melaporkan "Unable to play media.", 00:00/00:00, dengan tombol "Play video" — video ini TIDAK main di sesi ini; tombol Play tidak diklik (audio).
- Cookie banner: tiga tombol (DECLINE / ACCEPT / CUSTOMIZE); "Decline" diklik di sesi batch 18 (banner ditolak); animasi hilang banner setelah klik tidak tercatat (lihat §8A baris 10).
- Animasi scramble/glitch: tidak ada yang teramati di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero video latar (video sinematik layar penuh mengelilingi C8 Preliator XXV Coupé teal) | auto | Video main dan looping; framing berubah terus-menerus — close-up belakang dengan lampu tail merah → tiga perempat depan → mobil tertutup gelap → close-up grille/iso-grid dengan velg rose-gold. Sampling piksel hero: 35,19%, 43,74%, 11,10%, 45,50% per detik selama 4 detik, lalu 21,62%, 33,07%, 39,19% selama 3 detik pada sampling ulang. Panjang loop tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 2 | Video "THE MAKING OF XXV" (elemen video TERPISAH dari hero video — jangan digabung) | klik "Play video" | Video ini TIDAK main di sesi ini: melaporkan "Unable to play media.", 00:00/00:00, dengan tombol "Play video". Tombol Play tidak diklik (audio), jadi apakah video ini bisa main bila Play diklik tidak teramati. Kegagalan ini hanya berlaku untuk elemen video ini, bukan untuk hero video (baris 1) yang terlihat bergerak | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 3 | Overlay menu — buka dan tutup | klik "Open menu" / "Close menu" | "Open menu" membuka overlay putih layar penuh (Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact); item bawahnya masih bergeser/terpotong di screenshot pertama, mengindikasikan slide-in bertahap (staggered). "Close menu" menutup overlay | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 4 | Hover tombol "DISCOVER THE SignalOps Lab C8 PRELIATOR XXV COUPÉ" | hover | Tidak ada perubahan terlihat saat hover di sesi ini | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 5 | Load pertama / preloader | load | Tidak ada preloader yang terlihat; viewport pertama awalnya tampil putih kosong, lalu muncul still mobil — konsisten dengan video/poster hero yang sedang load, tetapi tidak ada waktu load yang tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 6 | Scroll homepage — fade-in / parallax / section pinned | scroll | Section di bawah hero ("THE MAKING OF XXV / PURE PASSION", "Nulla Tenaci Invia Est Via", "Since 1880 / The SignalOps Lab heritage", "SignalOps Lab Boutique", "Partnerships & News", "Register for Exclusive Updates") muncul sudah tampil penuh saat tiba; tidak ada fade-in, parallax, atau section pinned yang teramati di sesi ini (bukan bukti tidak ada — hanya tidak teramati di sesi ini) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 batch 18 |
| 7 | Preliator scroll + time-change (siang → evening) | scroll | Awwwards menyorot "SignalOps Lab Preliator XXV (scroll)", "SignalOps Lab Preliator XXV Evening", dan "SignalOps Lab Preliator XXV Time change"; di homepage batch 18 tidak ada transisi waktu (siang ke evening) atau parallax yang teramati, dan halaman C8 tidak dibuka di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi — perlu observasi ulang: buka halaman C8 (/c8-preliator), scroll, dan amati transisi waktu (siang ke evening) |
| 8 | Carousel Boutique | klik | Pola carousel dengan harga ($55, $21,300, $130, $55); kontrol carousel (panah/dot) dan perilaku gesernya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji kontrol carousel dan amati perilaku gesernya |
| 9 | Teks scramble/glitch | scroll | Tidak ada scramble/glitch yang teramati di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada teks scramble/glitch saat scroll atau saat buka menu |
| 10 | Cookie banner — animasi hilang setelah "Decline" | klik "Decline" | Banner cookie ditolak ("Decline") di sesi batch 18; apakah banner hilang seketika, fade, atau slide — dan apakah ada panel/konfirmasi setelahnya — tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Decline" dan amati cara banner hilang (seketika / fade / slide) |
- State komponen: loading state / preloader — tidak ada preloader yang terlihat di observasi live 23 Nov 2026 batch 18; viewport pertama awalnya putih kosong lalu muncul still mobil (waktu load tidak tercatat). Empty/no-data state, error state (kecuali "Unable to play media." pada video "THE MAKING OF XXV", lihat §8A baris 2), hover state — tidak terverifikasi, kecuali hover tombol DISCOVER yang tidak menghasilkan perubahan terlihat (lihat §8A baris 4).
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang tercatat di homepage.
## 9. ALUR (jika ada)
- Alur keranjang/checkout Boutique: HANYA tampilan luar yang diketahui (ikon keranjang di header; halaman produk contoh: buku SignalOps Lab, €45, dengan add-to-cart — per Fase 0). Langkah-langkah checkout TIDAK terverifikasi; tidak ada transaksi yang dilakukan saat observasi.
- Alur newsletter ("Register for Exclusive Updates"): TIDAK terverifikasi (tidak ada email yang dimasukkan).
- Alur "Book an appointment" (disebut sebagai highlighted element di Awwwards): TIDAK terverifikasi — sub-page tidak dibuka.
- Navigasi: menu hamburger dan footer menautkan ke halaman-halaman di peta situs (§2); tujuan tautan tidak dibuka kecuali homepage.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport tidak tercatat dengan angka pasti di research file). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Perilaku header/menu di layar kecil TIDAK terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada harga mobil di homepage.
- Tidak ada form yang diisi/dikirim saat observasi (tidak ada email yang dimasukkan di newsletter; tidak ada form kontak yang diuji).
- Tidak ada popup/modal lain yang tercatat selain cookie banner.
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle gelap/terang (desain gelap saja).
- Tidak ada peta, audio, atau penampil 3D yang teramati (blok alamat footer menaut keluar).
- Tidak ada akun/login.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat di homepage.
- Tidak ada loader/preloader yang terlihat di observasi live 23 Nov 2026 batch 18 (viewport pertama putih kosong, lalu still mobil muncul).

## 12. YANG BELUM PASTI
- KONFLIK / KOREKSI 23 Nov 2026 (observasi live batch 18 — lihat §8A):
  - (a) Klaim lama "video (hero video latar dan video player 'THE MAKING OF XXV') tidak diputar" SUDAH TIDAK BERLAKU untuk hero: hero video TERVERIFIKASI main dan looping (baris 1). Yang TIDAK main di sesi ini hanyalah video "making of" yang terpisah ("Unable to play media.", 00:00/00:00 — baris 2). Kedua video itu elemen yang berbeda dan tidak boleh digabung.
  - (b) Klaim lama "isi dan perilaku buka/tutup menu hamburger TIDAK terverifikasi (tidak dibuka)" SUDAH TERKOREKSI: menu dibuka dan ditutup di batch 18 — overlay PUTIH layar penuh dengan 6 tautan yang sama dengan peta situs, plus indikasi slide-in bertahap (baris 3). KONFLIK DENGAN REPLIKA: replika memakai overlay menu GELAP (laporan beda item 6) — live overlay-nya putih.
  - (c) Klaim Awwwards "Preliator scroll / time-change (siang → evening)" TIDAK terverifikasi di homepage batch 18: scroll homepage tidak menunjukkan fade-in, parallax, section pinned, atau transisi waktu (baris 6–7). Klaim ini mungkin hanya berlaku di halaman C8, yang tidak dibuka — belum dibantah, belum terverifikasi.
  - (d) Klaim lama "cookie banner dibiarkan tak terjawab — tidak ada yang diklik" SUDAH TERKOREKSI: "Decline" diklik di batch 18; yang belum teramati hanyalah animasi hilang banner setelah klik (baris 10).
- Video "THE MAKING OF XXV" tidak main di sesi batch 18 ("Unable to play media.", 00:00/00:00); tombol Play tidak diklik, jadi apakah video ini bisa main bila Play diklik tidak terverifikasi. Hero video TERVERIFIKASI main dan looping, tetapi panjang loop dan waktu load-nya tidak tercatat.
- Pasangan harga-produk Boutique untuk kedua item $55 TIDAK bisa dipastikan dari urutan teks saja. Pasangan $21,300 / edisi bespoke Naked Espresso dan $130 / Sweatshirt adalah yang disarankan alur halaman, tapi TIDAK ditegaskan sebagai pasti. JANGAN menegaskan pasangan mana pun sebagai fakta.
- Sub-page "Discover the C8" (/c8-preliator), Heritage (/heritage), Boutique (/boutique), dan Book-an-appointment TIDAK dibuka — isi halamannya tidak terverifikasi. Halaman C8, Heritage, dan Boutique dalam replika hanya berisi judul + tautan kembali + penanda belum terverifikasi, kecuali fakta Fase 0 (buku SignalOps Lab €45 dengan add-to-cart di bawah Boutique).
- Cookie banner: "Decline" diklik di batch 18; perilaku setelah ACCEPT / CUSTOMIZE dan animasi hilang banner tidak terverifikasi.
- Isi menu hamburger TERVERIFIKASI kata per kata di batch 18: Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact — sesuai peta situs Fase 0; yang belum terverifikasi hanyalah durasi slide-in bertahapnya.
- Field form newsletter ("Register for Exclusive Updates") — ada/tidaknya input email, teks tombol, dan pesan konfirmasi — tidak terverifikasi.
- Urutan internal kelompok footer dan posisi persis tiap tautan footer tidak tercatat; hanya daftar teksnya yang terverifikasi.
- Lebar maksimum, padding sisi, jarak antar-section, dan nilai ukuran font tidak tercatat — jangan dikarang; replika memakai nilai yang wajar dan mencatatnya sebagai pendekatan.
- Layout tablet/mobile belum terverifikasi.
- Nama font tidak dipublikasikan — jangan dikarang; replika memakai keluarga sistem yang mirip.
- Hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.
- Foto berhak cipta: foto mobil dan video tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: harga toko dan feed berita adalah snapshot saat observasi (22 Nov 2026), bukan live; keranjang/mata uang dinamis tidak direplikasi sebagai fungsi live.
