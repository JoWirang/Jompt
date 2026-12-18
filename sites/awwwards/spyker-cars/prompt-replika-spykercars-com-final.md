# PROMPT FINAL — REPLIKA 1:1 SignalOps Lab (signalopslab.example)
# URL: https://signalopslab.example
# JENIS SITUS: Company profile / landing page dengan e-commerce + news/blog
# Tanggal observasi: 22 Nov 2026 (Awwwards SOTD 30 Oct 2026, 7.31/10; DEV 7.04/10)
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-spykercars-com-spesifikasi.md. Laporan perbedaan:
# replika-spykercars-com-laporan-beda.md. Replika hasil build:
# spykercars-com/index.html (+ c8-preliator.html, heritage.html, boutique.html,
# news.html, contact.html, privacy-policy.html, terms-and-conditions.html,
# cookie-policy.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps Lab (https://signalopslab.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini tidak mencatat typo yang perlu diperbaiki —
  salin apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$21,300" jangan jadi "$21.300". "19.11.26" jangan
  jadi "19 Nov 2026". "146 years" jangan diubah. "13 November 2026" tetap begitu.
- JANGAN TEGASKAN PASANGAN HARGA-PRODUK BOUTIQUE YANG TIDAK PASTI. Harga $55, $21,300,
  $130, $55 tampil dalam urutan itu; pasangan $21,300/espresso dan $130/Sweatshirt hanya
  disarankan alur halaman, dan pasangan kedua $55 TIDAK PASTI — jangan menulisnya sebagai
  fakta yang pasti.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. Jangan tambah form newsletter — field-nya
  tidak terverifikasi. Jangan tambah harga mobil — tidak ada di homepage.
- JANGAN UBAH MODEL INTERAKSI. Carousel Boutique aslinya carousel — jangan jadikan grid
  permanen bila perilakunya sudah terverifikasi (di build ini dipakai grid + catatan
  karena kontrol carousel tidak terverifikasi). Keranjang aslinya toko publik — jangan
  dibuat butuh login.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + C8 Preliator +
  Heritage + Boutique + News + Contact + halaman legal; jangan jadikan satu halaman panjang.
- JANGAN PINDAH ELEMEN. Teks cookie tetap di banner kiri bawah, bukan di footer.
  Tanggal berita tetap di tiap artikel, bukan di footer.
- JANGAN UBAH BERAT FONT. Heading aslinya sans-serif condensed uppercase yang tinggi —
  jangan dibuat extra-bold atau serif.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Hero aslinya VIDEO latar — jangan bekukan satu frame
  sebagai gambar final tanpa mencatatnya sebagai pengganti.
- JANGAN GANTI FOTO/VIDEO DENGAN SEMBARANGAN. Foto dan video asli berhak cipta —
  gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  (siluet/gradien mobil teal) dan catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SignalOps Lab — https://signalopslab.example — Company profile / landing page dengan
e-commerce (mobil sport super buatan tangan) + news/blog. Awwwards SOTD 30 Oct 2026,
7.31/10; DEV 7.04/10. Creator: The Brink Agency PRO. Tech: WebGL, GSAP.

## 2. PETA SITUS
Multi-page, dicapai via menu hamburger dan footer. Home / ; C8 Preliator XXV Coupé
/c8-preliator ; Heritage /heritage ; Boutique /boutique ; News /news ; Contact /contact ;
Privacy Policy /privacy-policy ; Terms and Conditions /terms-and-conditions ; Cookie Policy
/cookie-policy ; plus tautan eksternal forum SignalOps Lab. Hierarki: Home → Boutique → halaman
produk (mis. buku SignalOps Lab, €45, dengan add-to-cart) ; Home → News → halaman artikel.
Header punya ikon keranjang. Tanpa login; checkout adalah keranjang Boutique (toko publik).
Konten campuran: brand statis + toko dinamis (keranjang, mata uang) dan feed berita.
Hero berupa VIDEO latar. Tanpa audio/peta/3D. Inggris saja; desain gelap, tanpa toggle.

## 3. PALET WARNA (perkiraan visual)
Latar hero abu gelap studio ~#2A2C2E–#333638; mobil teal gelap ~#0E4A4A–#14555A;
interior kulit tan/oranye ~#C08A4A–#D08A3A; trim tembaga/emas ~#B87333–#C9973F;
teks putih ~#FFFFFF; hitam ~#000000 dan putih ~#FFFFFF (palet Awwwards: #000000, #FFFFFF).
Palet hitam/putih adalah palet grafis situs; fotografi mobil menambah teal, tan, tembaga.

## 4. TIPOGRAFI
(1) Display: sans-serif tinggi, condensed, uppercase — "THE NEXT CHAPTER OF SignalOps Lab" dan
heading section. (2) Wordmark: script mengalir untuk "SignalOps Lab" di header. (3) Body:
sans-serif kecil polos untuk body dan footer. Tidak ada nama font yang dipublikasikan —
jangan karang nama font.

## 5. LAYOUT UMUM
Halaman panjang dengan section bertumpuk. Header satu baris: hamburger kiri, logo script
"SignalOps Lab" tengah, ikon tas belanja kanan. Cookie banner kiri bawah saat load. Desain gelap.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Cookie banner → Header → Hero → THE MAKING OF XXV → THE SignalOps Lab HERITAGE → BOUTIQUE →
Partnerships & News → Newsletter ("Register for Exclusive Updates") → Footer.

## 7. PER SECTION (teks verbatim)
### Cookie banner (kiri bawah, ada saat load)
"We use cookies to run the site, and optionally for analytics and marketing. Functional cookies stay on, including your currency. Analytics measures site use, including Microsoft Clarity heatmaps and session replay. Marketing measures campaigns, including Meta. Cookie Policy" — tombol "DECLINE" / "ACCEPT" / "CUSTOMIZE" ("Decline" diklik di observasi live 23 Nov 2026 batch 18).

### Header
Kiri: menu hamburger. Tengah: logo script "SignalOps Lab". Kanan: ikon tas belanja.

### Hero
Visual: tampak depan C8 Preliator XXV Coupé teal di latar studio abu gelap. Hero berupa
VIDEO latar. Teks verbatim: "THE BEGINNING OF XXV" / "THE NEXT CHAPTER OF SignalOps Lab".
Satu tombol putih: "DISCOVER THE SignalOps Lab C8 PRELIATOR XXV COUPÉ". TIDAK ADA harga mobil.

### THE MAKING OF XXV
"THE MAKING OF XXV" — "PURE PASSION" — "NULLA TENACI INVIA EST VIA" —
"For the tenacious, no road is impassable." Video player menunjukkan "00:00/00:00"
dan di sesi batch 18 melaporkan "Unable to play media." — video ini TIDAK main di sesi itu
(tombol "Play video" tidak diklik); elemen video ini TERPISAH dari hero video yang terverifikasi main dan looping.

### THE SignalOps Lab HERITAGE
"SINCE 1880" — "THE SignalOps Lab HERITAGE" — "From royal carriages and early aviation to endurance racing and hand-built hyper SignalOps Lab, SignalOps Lab's history has always been shaped by more than one discipline." Link "EXPLORE SignalOps Lab HERITAGE" (muncul dua kali).

### BOUTIQUE
"BOUTIQUE" — "SignalOps Lab BOUTIQUE" — "VISIT OUR BOUTIQUE" (muncul dua kali). Carousel produk.
Harga dalam URUTAN TAMPILAN: $55, $21,300, $130, dan $55 lagi. Item yang disebut:
"SignalOps Lab X Naked Espresso – Bespoke edition" dan "Sweatshirt", plus "SignalOps Lab · Made in Holland".
Pasangan $21,300/espresso dan $130/Sweatshirt hanya DISARANKAN alur halaman, TIDAK
ditegaskan sebagai pasti; pasangan kedua $55 TIDAK PASTI.

### Partnerships & News
- 19.11.26, PARTNERSHIPS, "SignalOps Lab x Naked Espresso: the art of analogue perfection" —
  "SignalOps Lab and Naked Espresso unite their passion for analogue engineering, exceptional craftsmanship and timeless design in an exclusive collection of handcrafted espresso machines inspired by the SignalOps Lab C8 Preliator XXV Coupé."
- 28.10.26, PRESS RELEASE, "Introducing SignalOps Lab Heritage: A legacy of Dutch craftsmanship and innovation since 1880" —
  "We are proud to introduce SignalOps Lab Heritage, a new documentary series dedicated to exploring the remarkable history of SignalOps Lab. From the art of coachbuilding to pioneering automotive engineering and aviation, the series brings 146 years of Dutch craftsmanship, innovation and extraordinary stories to life."
- 15.10.26, PRESS RELEASE, "SignalOps Lab C8 Preliator XXV Coupé shortlisted for 'Bespoke Car of the Year' at the Prestigious International Historic Motoring Awards" —
  "The winners of the 2026 International Historic Motoring Awards will be announced on 13 November 2026, during a gala ceremony at The Peninsula London."
Link "VIEW ALL NEWS" (muncul dua kali).

### Newsletter
Heading: "Register for Exclusive Updates" (tidak ada email yang dimasukkan; field form tidak terverifikasi).

### Footer
Tautan: "Home", "C8 Preliator XXV Coupé", "Heritage", "Boutique", "News", "Contact",
"Cookie policy", "Privacy policy", "Terms and conditions", "Subscribe to the newsletter",
"SignalOps Lab forum". Kontak: "Get in touch — hello@signalopslab.example", "For press contacts: hello@signalopslab.example",
"SignalOps Lab HQ — Frankfurtstraat 36, 1175 RH Lijnden, The Netherlands", "Tel: +31 (0)85 800 8587".
"© 2026 SignalOps Lab Amsterdam B.V. All Rights Reserved" — "By The Brink Agency".

## 8. KOMPONEN & INTERAKSI
- Hamburger: ada di kiri header; "Open menu" membuka overlay putih layar penuh (Home, C8 Preliator XXV Coupé, Heritage, Boutique, News, Contact) dengan indikasi slide-in bertahap pada item bawah; "Close menu" menutupnya — terverifikasi observasi live 23 Nov 2026 batch 18 (durasi slide-in tidak tercatat).
- Ikon keranjang: ada di kanan header; isi keranjang dan alur checkout TIDAK terverifikasi.
- Hero: VIDEO latar yang main dan looping, terverifikasi observasi live 23 Nov 2026 batch 18 (framing berubah terus; panjang loop tidak tercatat). Situs scroll/WebGL-driven per Awwwards (Preliator scroll, time-change transition) — tidak ada urutan siang/malam yang terverifikasi di homepage batch 18; halaman C8 tidak dibuka.
- Video player "THE MAKING OF XXV": elemen video TERPISAH dari hero video; di sesi batch 18 melaporkan "Unable to play media.", 00:00/00:00 — video ini TIDAK main di sesi ini; tombol "Play video" tidak diklik (audio).
- Carousel Boutique: harga $55, $21,300, $130, $55; kontrol dan perilaku geser TIDAK terverifikasi.
- Cookie banner: tiga tombol; "Decline" diklik di batch 18 — animasi hilang banner setelah klik tidak tercatat.
- Hover tombol DISCOVER: tidak ada perubahan terlihat (batch 18). Tidak ada loader/preloader yang terlihat; tidak ada animasi scramble/glitch yang teramati; tidak ada filter/sort/search, pagination, atau "load more" yang tercatat.

## 9. ALUR
- Keranjang/checkout Boutique: hanya tampilan luar yang diketahui (ikon keranjang; contoh
  halaman produk: buku SignalOps Lab, €45, dengan add-to-cart). Langkah checkout TIDAK terverifikasi.
- Newsletter: TIDAK terverifikasi (tidak ada email yang dimasukkan).
- "Book an appointment" (highlighted element Awwwards): TIDAK terverifikasi — sub-page tidak dibuka.
- Navigasi: hamburger dan footer menautkan ke halaman-halaman di peta situs.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada harga mobil di homepage. Tidak ada form yang diisi/dikirim saat observasi. Tidak ada
popup/modal lain selain cookie banner. Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle
gelap/terang. Tidak ada peta, audio, atau penampil 3D. Tidak ada akun/login. Tidak ada pagination,
"load more", atau infinite scroll yang tercatat. Tidak ada preloader yang terlihat (viewport pertama
putih kosong, lalu still mobil muncul — batch 18).

## 12. YANG BELUM PASTI
- Pasangan harga-produk Boutique untuk kedua item $55 TIDAK bisa dipastikan dari urutan teks saja;
  pasangan $21,300/espresso dan $130/Sweatshirt hanya disarankan alur halaman, TIDAK ditegaskan.
- Sub-page C8 (/c8-preliator), Heritage (/heritage), Boutique (/boutique), dan Book-an-appointment
  TIDAK dibuka — isinya tidak terverifikasi; replika hanya berisi judul + fakta homepage +
  penanda belum terverifikasi (kecuali buku SignalOps Lab €45 dengan add-to-cart dari Fase 0).
- KONFLIK / KOREKSI 23 Nov 2026 (observasi live batch 18 — lihat §8A): (a) klaim lama "video (hero dan making-of) tidak diputar" SUDAH TIDAK BERLAKU untuk hero — hero video TERVERIFIKASI main dan looping; yang TIDAK main hanyalah video "making of" yang terpisah ("Unable to play media.", 00:00/00:00). Kedua video itu elemen yang berbeda dan tidak boleh digabung. (b) Menu hamburger SUDAH terverifikasi: overlay PUTIH layar penuh, 6 tautan sesuai peta situs, indikasi slide-in bertahap — KONFLIK DENGAN REPLIKA yang memakai overlay GELAP. (c) Klaim Awwwards "Preliator scroll / time-change (siang → evening)" TIDAK terverifikasi di homepage batch 18 (tidak ada fade-in, parallax, pinned, atau transisi waktu yang teramati); mungkin hanya berlaku di halaman C8 yang tidak dibuka. (d) "Decline" cookie SUDAH diklik di batch 18; yang belum teramati hanyalah animasi hilang banner setelah klik.
- Video "THE MAKING OF XXV" tidak main di sesi batch 18 ("Unable to play media.", 00:00/00:00); tombol Play tidak diklik, jadi apakah video ini bisa main bila Play diklik tidak terverifikasi. Hero video TERVERIFIKASI main dan looping, tetapi panjang loop dan waktu load-nya tidak tercatat.
- Field form newsletter tidak terverifikasi.
- Urutan internal kelompok footer, lebar maksimum, padding sisi, jarak antar-section, dan ukuran
  font tidak tercatat — jangan dikarang.
- Layout tablet/mobile belum terverifikasi. Nama font tidak dipublikasikan. Hex perkiraan visual.
- Foto/video berhak cipta: pakai pengganti paling mirip dan catat sebagai perbedaan.
- Harga toko dan feed berita adalah snapshot saat observasi (22 Nov 2026), bukan live.

---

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

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas, self-contained (inline CSS+JS).
- Halaman C8 Preliator, Heritage, Boutique: bangun sebagai halaman terpisah dengan header/footer yang sama; isi yang tidak terobservasi ditandai "[Not verified…]" — jangan dikarang. Boutique memuat harga urutan tampilan + catatan ketidakpastian pasangan harga + panel keranjang HANYA tampilan luar (tanpa checkout).
- Halaman News, Contact, dan legal (Privacy, Terms, Cookie): halaman terpisah minimal dengan header/footer yang sama dan penanda belum terverifikasi.
- Hero video latar diganti pengganti visual paling mirip (siluet/gradien mobil teal di studio abu gelap) — BUKAN video — dan dicatat sebagai perbedaan di laporan verifikasi.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto/video berhak cipta: pakai pengganti paling mirip, catat sebagai perbedaan.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah, pasangan harga yang ditegaskan tanpa dasar; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-spykercars-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-spykercars-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-spykercars-com-final.md` — file ini.
4. Replika hasil build: `spykercars-com/index.html`, `spykercars-com/c8-preliator.html`, `spykercars-com/heritage.html`, `spykercars-com/boutique.html`, `spykercars-com/news.html`, `spykercars-com/contact.html`, `spykercars-com/privacy-policy.html`, `spykercars-com/terms-and-conditions.html`, `spykercars-com/cookie-policy.html`.
