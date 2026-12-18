# SPESIFIKASI REPLIKA — Kern & Measure Lab
# URL: https://kernmeasurelab.example
# JENIS SITUS: Company profile / landing page (agensi kreatif, multi-page)
# Tanggal observasi: 22 Nov 2026 (live, via the gallery batch 2 + Fase 0)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md (## 5. Kern & Measure Lab —
# satu-satunya sumber fakta observasi) dan
# ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md (## 5. Kern & Measure Lab —
# jenis situs, peta situs, sifat konten).

---

## 1. IDENTITAS
- Nama situs: Kern & Measure Lab
- URL: https://kernmeasurelab.example
- JENIS SITUS: Company profile / landing page (agensi kreatif) — homepage panjang
  dengan section hero, specialisms, about, work, contact, newsletter, dan footer;
  ditambah halaman-halaman terpisah (Work, About, dan lain-lain — lihat §2).
  Bukan toko, bukan blog, bukan portofolio perorangan, bukan SaaS.
- Deskripsi galeri (the gallery, BUKAN teks situs live — lihat §12): "Agency of The
  Year 2018-2026. The most awarded creative agency in the world. PR specialist in
  Consumer, Sports and Entertainment, Corporate, and Social. Part of the Harbour family."
- Judul halaman: tidak tercatat verbatim di observasi — lihat §12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan di mana pun.
  (Newsletter ada di halaman, tetapi TIDAK disubmit saat observasi.)
- Halaman utama (ditiru dulu): Homepage — https://kernmeasurelab.example
- Halaman 2: Work — dicapai dari menu atas "WORK" dan dari tombol "VIEW ALL WORK"
  di section Work homepage. Slug URL persis halaman Work TIDAK terverifikasi di
  observasi (hanya nama dan cara pencapaiannya yang tercatat, bukan slug tebakan) —
  lihat §12. Isi halaman Work yang terverifikasi: kartu-kartu case yang sama dengan
  yang tampil di homepage (§7.6); isi lain halaman Work tidak terobservasi.
- Halaman 3: About — dicapai dari menu atas "ABOUT" dan dari tombol "Find out more"
  di section About homepage. Slug URL persis TIDAK terverifikasi. Isi halaman About
  yang terverifikasi: "CREATIVE PR FOR FAME HUNGRY BRANDS" + paragraf About (§7.5);
  isi lain halaman About tidak terobservasi.
- Halaman lain yang tercatat namanya (dari tab galeri Gallery dan menu): Consumer,
  Join Us, Latest, Contact, Specialisms. Tab galeri Gallery: Home, Work, About,
  Consumer, Join-us, Latest, OG Image. Menu atas homepage (§7.2) memuat WORK,
  ABOUT, SPECIALISMS, JOIN US, CONTACT US, LATEST. Isi halaman-halaman ini TIDAK
  terobservasi — jangan dikarang; lihat §12.
- Hirarki: Home → Work (case study) / About / Latest / Join Us / Contact; dalam
  halaman/footer: Awards, Culture, spesialisasi (Global, Consumer, Corporate,
  Sports, Social, Studio, Tech) dan kantor (London, New York, Dubai, Amsterdam,
  Berlin). Urutan replikasi: Homepage, lalu Work, lalu About.
- Tautan eksternal: sosial media di footer — LinkedIn, Instagram, YouTube, WhatsApp
  (href persis tidak terverifikasi — lihat §12). Tidak ada alamat email atau nomor
  telepon yang tercatat di observasi.
- Sifat konten: SEBAGIAN BESAR STATIS (teks dan kartu case tetap). Elemen dinamis:
  (1) video hero ("Play full video") — TIDAK diputar saat observasi, isinya tidak
  terverifikasi; (2) jam live kantor Dubai — terlihat "16:07" saat capture (jam
  Dubai, UTC+4). Tidak ada harga live, stok, feed, atau data API. Tidak ada audio,
  peta, 3D, atau embed lain yang teramati. Bahasa: Inggris saja, tidak ada pengalih
  bahasa. Hero gelap/hitam dengan section terang; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar hero dan section gelap: hitam ~#000000–#111111 (perkiraan)
- Latar section terang: putih ~#FFFFFF (perkiraan)
- Teks utama di latar hitam: putih ~#FFFFFF
- Teks utama di latar putih: hitam ~#000000–#111111 (perkiraan)
- Teks label kecil: abu ~#8A8A8A (perkiraan)
- Tidak ada warna aksen yang teramati di observasi (situs hitam-putih) — jangan
  menambahkan warna aksen. Tidak ada hex yang dipublikasikan Gallery maupun situs;
  semua hex di atas adalah perkiraan visual dari screenshot.

## 4. TIPOGRAFI
- Typeface menurut the gallery: condensed grotesque. (Gallery yang mencantumkan nama ini;
  tidak ada nama font yang terverifikasi dari stylesheet situs.)
- Gaya yang teramati live: headline SANGAT BESAR, bold, condensed, huruf kapital
  semua, sans-serif; nav dan label kecil huruf kapital semua sans-serif; body copy
  sans-serif regular. Berat font: headline bold (teramati); body regular (teramati).
- Jangan menebak berat font di luar yang teramati. Radius sudut: tidak tercatat
  (tidak ada elemen membulat yang teramati secara eksplisit) — lihat §12.
  Bayangan: tidak ada yang teramati. Garis pemisah: tidak tercatat secara eksplisit.

## 5. LAYOUT UMUM
- Homepage satu halaman panjang, scroll vertikal, section demi section dari atas
  ke bawah. Hero full-bleed hitam; section-section berikutnya bergantian latar
  putih/hitam (hero hitam; section terang putih dengan teks hitam).
- Header: satu baris — logo kiri, menu tengah, tombol "Offices" kanan (lihat §7.2).
  Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK terverifikasi —
  lihat §12.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis TIDAK
  tercatat di observasi — bangun dengan proporsi yang paling dekat dengan capture
  (full-bleed hero, konten section dengan padding sisi yang wajar) dan catat di
  laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (nav) — logo "Kern & Measure Lab", menu, tombol "Offices"
2. Hero (hitam) — "BYE BYE BORING PR... HELLO Kern & Measure Lab" + tombol dialog
   "Play full video" + indikator "Scroll down"
3. Specialisms — "SPECIALISMS" — GLOBAL / CONSUMER / CORPORATE / SPORTS /
   SOCIAL / STUDIO / TECH
4. "THIS IS WHY" — "There are approximately 131,271 PR agencies in the world.
   So why choose us?"
5. "ABOUT US" — "CREATIVE PR FOR FAME HUNGRY BRANDS" + paragraf + tombol
   "Find out more"
6. "WORK" — "GLOBAL CAMPAIGNS" — 6 kartu case + tombol "VIEW ALL WORK"
7. "GET IN TOUCH" — "WORK WITH US" + teks + tombol "GET IN TOUCH"
8. Newsletter — "Sign up to our newsletter" + email textbox + tombol "Subscribe"
9. Footer — sosial media, kantor, copyright, "Part of The Mother Family"
Halaman Work: header + daftar case (kartu yang sama seperti §7.6) + footer.
  (Isi lain halaman Work tidak terobservasi — lihat §12.)
Halaman About: header + "CREATIVE PR FOR FAME HUNGRY BRANDS" + paragraf About
  (§7.5) + footer. (Isi lain halaman About tidak terobservasi — lihat §12.)

## 7. PER SECTION
### 7.1 Header / navigasi (semua halaman)
- Kiri: logo — teks "Kern & Measure Lab" (bentuk/ikon logo tidak dideskripsikan di
  observasi; tampilkan sebagai wordmark teks "Kern & Measure Lab").
- Tengah: menu, berurutan, huruf kapital semua: "WORK" / "ABOUT" /
  "SPECIALISMS" / "JOIN US" / "CONTACT US" / "LATEST".
  (Catatan: berkas Fase 0 mencatat urutan menu yang berbeda — "Work, About,
  Latest, Join Us, Contact" — spesifikasi ini mengikuti berkas research yang
  merupakan sumber observasi utama; konflik dicatat di §12.)
- Kanan: tombol dialog "Offices". Isi dialog TIDAK dibuka saat observasi —
  jangan karang isinya (lihat §12).
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, tombol CTA
  lain di header. Perilaku header saat scroll tidak terverifikasi.

### 7.2 Hero (hitam, homepage)
- Latar: hitam, tampil sebagai bidang hitam statis di capture (video TIDAK
  diputar saat observasi).
- Teks, verbatim: "BYE BYE BORING PR... HELLO Kern & Measure Lab"
  (tiga titik setelah "PR", persis seperti tercatat).
- Tombol dialog: "Play full video" — berada di dalam hero. Dialog TIDAK dibuka
  dan video TIDAK diputar saat observasi — isi video tidak terverifikasi.
- Indikator: "Scroll down".
- Tombol lain: TIDAK ADA di hero. Tidak ada sub-teks, statistik, atau label
  lain yang tercatat di hero.
- Foto/gambar hero: tidak terverifikasi (bidang hitam di capture; apakah ada
  gambar/video diam di baliknya tidak tercatat) — lihat §12.

### 7.3 Specialisms
- Label/heading: "SPECIALISMS"
- Daftar, berurutan, huruf kapital semua:
  "GLOBAL" / "CONSUMER" / "CORPORATE" / "SPORTS" / "SOCIAL" / "STUDIO" / "TECH"
- Teks lain, tombol, atau deskripsi per specialism TIDAK tercatat di observasi.
- Model interaksi daftar ini (tautan ke halaman masing-masing? filter? teks
  statis?) TIDAK terverifikasi — lihat §12.

### 7.4 "THIS IS WHY"
- Heading: "THIS IS WHY"
- Teks, verbatim: "There are approximately 131,271 PR agencies in the world.
  So why choose us?"
- Angka "131,271" adalah angka persis — JANGAN diubah, jangan dibulatkan,
  jangan ditulis ulang dengan format lain.
- Teks lain, tombol, atau gambar di section ini TIDAK tercatat di observasi.

### 7.5 "ABOUT US"
- Label: "ABOUT US"
- Heading, verbatim: "CREATIVE PR FOR FAME HUNGRY BRANDS"
- Paragraf, verbatim: "We are the world's most awarded PR agency, with offices
  in London, New York, Dubai, Berlin and Amsterdam. We are part of the Mother
  family, and we work with the world's most ambitious brands."
- Tombol: "Find out more".
- Foto/gambar di section ini TIDAK tercatat di observasi.

### 7.6 "WORK" — "GLOBAL CAMPAIGNS"
- Label: "WORK"
- Heading: "GLOBAL CAMPAIGNS"
- 6 kartu case, berurutan (format "Klien — Judul case"):
  1. "Larkmart — Trolley Bag"
  2. "Velocar — Black Mambas"
  3. "Biscora — Cake Wing"
  4. "Crema Nova — Vertuo World — Lena Starr"
  5. "Brouwer — First F1 Season Ticket"
  6. "Riverside Athletic — Kern & Measure Lab FC — Pride Playbook"
- Gambar tiap kartu (foto case): TIDAK terverifikasi isinya — pakai placeholder
  berlabel sesuai nama case, dan catat sebagai perbedaan di laporan verifikasi.
- Tombol: "VIEW ALL WORK" (di bawah grid kartu).
- (Catatan Fase 0: "Case study di homepage termasuk Stride, Unihome, Orbit Foods,
  Fizzco, Skyline, NBC Isles, ClipTok, Northwind, Streamly, Soundly." — nama-nama ini
  TIDAK muncul sebagai kartu case di berkas research; apakah itu daftar klien
  lain di halaman atau bagian dari halaman Work tidak terverifikasi — lihat §12.
  Jangan tambahkan sebagai kartu.)

### 7.7 "GET IN TOUCH"
- Label: "GET IN TOUCH"
- Heading: "WORK WITH US"
- Teks, verbatim: "We'd love to hear from you. Whether you're looking for a
  new agency, or just want to say hello, get in touch."
- Tombol: "GET IN TOUCH".
- Alamat email, nomor telepon, atau form kontak di section ini TIDAK tercatat
  di observasi.

### 7.8 Newsletter
- Teks, verbatim: "Sign up to our newsletter"
- Komponen: satu email textbox + satu tombol "Subscribe".
- Form TIDAK disubmit saat observasi — tidak ada pesan sukses/error yang
  terverifikasi. Placeholder textbox TIDAK tercatat — jangan karang placeholder;
  pakai textbox email kosong.
- Posisi: di homepage, di antara section "GET IN TOUCH" dan footer (sesuai
  urutan di berkas research).

### 7.9 Footer
- Sosial media, berurutan seperti tercatat: LinkedIn, Instagram, YouTube,
  WhatsApp. (Href persis tidak terverifikasi — tampilkan sebagai teks/tautan
  bernama sama; jangan karang URL.)
- Kantor, berurutan seperti tercatat: Amsterdam, Berlin, Dubai, London,
  New York.
- Jam live kantor Dubai: terlihat "16:07" saat capture — bangun sebagai jam
  live (waktu Dubai, UTC+4, berdetak). Letak persis jam di halaman TIDAK
  tercatat (lihat §12); di replika jam ditempatkan di samping entri kantor
  Dubai di footer, dan dicatat sebagai asumsi penempatan di laporan verifikasi.
- Baris copyright, verbatim: "© 2026 Kern & Measure Lab. All rights reserved."
- Teks, verbatim: "Part of The Mother Family"
  (perhatikan: di deskripsi Gallery tertulis "Part of the Harbour family" dengan
  huruf kecil — di footer situs tertulis "Part of The Mother Family" seperti
  di atas; spesifikasi ini mengikuti teks footer situs).
- Tautan legal (Privacy/Terms), alamat kantor lengkap, email, telepon: TIDAK
  tercatat di observasi — jangan ditambahkan.

## 8. KOMPONEN & INTERAKSI
- Nav dengan tombol dialog "Offices": dialog TIDAK dibuka saat observasi —
  isi dan perilakunya tidak terverifikasi. Di replika, tombol membuka dialog
  yang hanya memuat daftar lima nama kantor yang sudah terverifikasi di footer
  (Amsterdam, Berlin, Dubai, London, New York) — tanpa isi karangan lain.
- Tombol dialog "Play full video" di hero: TIDAK dibuka saat observasi. Di
  replika, tombol membuka dialog berisi area video placeholder (bidang hitam
  berlabel) — isi video asli tidak terverifikasi dan tidak dikarang.
- Daftar Specialisms: model interaksi tidak terverifikasi (tautan/filter/statis
  tidak diketahui) — di replika tampil sebagai daftar teks statis.
- Grid 6 kartu Work: klik kartu mengarah ke halaman Work (sesuai arsitektur
  multi-page); halaman detail tiap case TIDAK terobservasi — kartu di halaman
  Work replika menampilkan judul case yang sama, tanpa isi detail karangan.
- Tombol "Find out more" → halaman About. Tombol "VIEW ALL WORK" → halaman
  Work. Tombol "GET IN TOUCH" → tidak ada tujuan terverifikasi (tidak ada
  halaman Contact yang terobservasi isinya) — di replika tombol ini tidak
  menavigasi ke halaman karangan; dicatat di §12.
- Newsletter: email textbox + tombol "Subscribe", TIDAK disubmit saat
  observasi. Di replika form dibangun tampilannya saja, tanpa fungsi submit
  nyata (klik Subscribe tidak mengirim apa pun).
- Jam live Dubai: berdetak (waktu Dubai, UTC+4); nilai "16:07" adalah snapshot
  saat capture observasi, bukan nilai tetap.
- Animasi: hero tampil sebagai bidang hitam statis di capture karena video hero
  tidak terputar di sesi observasi batch 17 (23 Nov 2026); hero sangat
  pinned/tahan scroll; jam live Dubai berdetak; hover "GLOBAL" tidak
  menghasilkan perubahan terlihat. Tidak ada animasi lain yang terverifikasi
  bergerak. Jangan tambahkan animasi. Detail per gerakan: lihat §8A.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jam live kantor Dubai | waktu | Jam berdetak (waktu Dubai, UTC+4); "16:07" saat capture Fase 0, "DXB 04:55" pada tombol Offices di observasi batch 17 — cocok dengan waktu Dubai saat load | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset + observasi live batch 17, 23 Nov 2026) |
| 2 | Preloader | load | Tidak ada preloader yang teramati saat load | tidak tercatat | Terverifikasi (sumber: observasi live batch 17, 23 Nov 2026) |
| 3 | Video hero ("Kern & Measure Lab-Global_Sizzle_2026-V3 (No Intro)") | auto | Video TIDAK terputar di sesi ini: sampling piksel 0,00% / 0,00% / 0,00% titik berubah per interval 2,5 detik selama 7,5 detik; tidak ada teks error "Unable to play media" yang terlihat — video ada tapi tidak main di sini, BUKAN berarti tidak ada video | tidak tercatat | Terverifikasi (sumber: observasi live batch 17, 23 Nov 2026) |
| 4 | Hero pinned / tahan scroll | scroll | Hero sangat pinned — scroll dua halaman nyaris tidak melewatinya; tombol Home/End tidak melompat ke atas atau bawah | tidak tercatat | Terverifikasi (sumber: observasi live batch 17, 23 Nov 2026) |
| 5 | Hover "GLOBAL" (Specialisms) | hover | Hover "GLOBAL" tidak menghasilkan perubahan terlihat di sesi ini | tidak tercatat | Terverifikasi (sumber: observasi live batch 17, 23 Nov 2026) |
| 6 | Dialog "Offices" — animasi buka | klik | Tombol "Offices" ada; dialog tidak dibuka saat observasi, isi dan perilakunya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol "Offices", catat isi dialog dan animasi bukanya |
| 7 | Dialog "Play full video" | klik | Tombol di hero tidak diklik saat observasi; isi video asli tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Play full video", catat apakah video terputar dan kontrolnya |
| 8 | Fade-in / parallax section saat scroll | scroll | Tidak ada fade-in atau parallax yang terisolasi di section SPECIALISMS | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman, catat gerakan tiap section |
| 9 | Grid WORK dan footer | scroll | Grid case-study WORK dan footer tidak tercapai di sesi ini karena hero pinned dan Home/End tidak berfungsi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: capai grid WORK dan footer, catat animasi scroll dan hover kartu |
| 10 | Menu / nav utama | klik | Nav utama (WORK, ABOUT, SPECIALISMS, JOIN US, CONTACT US, LATEST) ada di konten halaman tapi tidak pernah terlihat di layar di screenshot mana pun di sesi ini; tombol "Scroll down" dilaporkan covered dan tombol nav SPECIALISMS tidak terlihat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tampilkan nav, catat animasi buka menu dan perilaku "Scroll down" |
| 11 | Hover kartu Work dan tautan nav | hover | Tidak teruji — grid WORK tidak tercapai dan nav tidak terlihat di layar di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu Work dan tautan nav, catat efeknya |
- State komponen: loading state tidak teramati; empty/no-data state tidak ada
  di situs ini; error state tidak teramati (form tidak disubmit); hover state
  tidak diverifikasi sistematis; filter/sort/search tidak ada; pagination/load
  more/infinite scroll tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik menu → halaman terkait; klik "Find out
  more" → About; klik "VIEW ALL WORK" → Work; klik "Offices" → dialog kantor;
  klik "Play full video" → dialog video; klik "Subscribe" → TIDAK disubmit
  saat observasi (tidak ada alur pengiriman yang terverifikasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim
  saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di berkas research (tidak ada
  catatan desktop/tablet/mobile). Layout tablet dan mobile BELUM TERVERIFIKASI
  — jangan ditebak dari desktop. Replika memakai fallback responsif dasar
  (menu menumpuk, grid kartu menjadi satu kolom di layar sempit) dan
  mencantumkannya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada harga di situs ini (agensi; tidak ada price list atau pricing page).
- Tidak ada form kontak, kotak pencarian, form login, keranjang, atau checkout.
- Tidak ada popup, modal (selain dua dialog yang tercatat: "Offices" dan
  "Play full video"), atau banner persetujuan cookie yang teramati.
- Tidak ada tombol CTA di hero selain "Play full video"; tidak ada tombol
  "back to top" yang teramati.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada
  filter/sort/search; tidak ada peta, penampil 3D, atau embed sosial di
  homepage; tidak ada pengalih bahasa; tidak ada toggle gelap/terang;
  tidak ada komentar atau widget chat.
- Tidak ada alamat email atau nomor telepon yang tercatat di observasi.
- Tidak ada tautan legal (Privacy/Terms) yang tercatat di footer observasi.

## 12. YANG BELUM PASTI
- Isi dialog "Offices" — tidak dibuka saat observasi; jangan karang isinya.
  Replika hanya menampilkan lima nama kantor dari footer.
- Isi video hero ("Play full video") — video tidak diputar; kontennya tidak
  terverifikasi. Replika memakai area video placeholder.
- Letak persis jam live kantor Dubai di halaman — hanya nilai "16:07" saat
  capture yang tercatat; penempatan di samping entri Dubai di footer adalah
  asumsi replika.
- Judul halaman (title tag) homepage — tidak tercatat verbatim.
- Slug URL persis halaman Work, About, Consumer, Join Us, Latest, Contact,
  dan Specialisms — hanya nama dan cara pencapaiannya yang tercatat, bukan
  slug tebakan. Replika memakai work.html dan about.html sebagai nama file
  lokal (bukan klaim slug asli).
- Isi halaman Work dan About di luar yang tampil di homepage — tidak
  terobservasi. Halaman Work/About replika hanya memakai konten homepage yang
  terverifikasi (kartu case / heading + paragraf About).
- Isi halaman Consumer, Join Us, Latest, Contact, dan Specialisms — tidak
  terobservasi sama sekali; halaman-halaman itu TIDAK dibangun di replika ini.
- Tujuan tombol "GET IN TOUCH" — tidak ada halaman Contact yang terobservasi
  isinya.
- Model interaksi daftar Specialisms (tautan/filter/statis) — tidak
  terverifikasi.
- Urutan menu atas: berkas research mencatat "WORK, ABOUT, SPECIALISMS,
  JOIN US, CONTACT US, LATEST"; berkas Fase 0 mencatat "Work, About, Latest,
  Join Us, Contact". Spesifikasi ini mengikuti berkas research.
- Nama merek di Fase 0 ("Stride, Unihome, Orbit Foods, Fizzco, Skyline, NBC Isles, ClipTok,
  Northwind, Streamly, Soundly") — tidak muncul sebagai kartu case di berkas
  research; perannya di halaman tidak terverifikasi.
- Href sosial media footer (LinkedIn, Instagram, YouTube, WhatsApp) — tidak
  terverifikasi; replika tidak mengarang URL (tautan memakai href "#").
- Gambar tiap kartu case Work — isi fotonya tidak terverifikasi; replika
  memakai placeholder berlabel.
- Foto/gambar hero — apakah ada gambar/video diam di balik bidang hitam tidak
  tercatat.
- Foto/gambar section About — tidak tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak terverifikasi.
- Radius sudut, bayangan, garis pemisah, lebar container, padding sisi, dan
  jarak antar-section persis — tidak tercatat di observasi.
- Layout tablet/mobile — belum terverifikasi.
- Placeholder textbox newsletter — tidak tercatat; replika memakai textbox
  kosong tanpa placeholder karangan.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu
  di situs ini.
- Foto/gambar berhak cipta: semua foto case dan gambar hero tidak bisa disalin
  mentah — replika memakai placeholder berlabel dan mencatatnya sebagai
  perbedaan di laporan verifikasi.
- Observasi live batch 17 (23 Nov 2026): video hero ADA
  ("Kern & Measure Lab-Global_Sizzle_2026-V3 (No Intro)") tetapi tidak terputar di sesi
  itu — klaim lama "tidak ada video yang terputar" jangan dibaca sebagai
  "tidak ada video". Hero juga sangat pinned/tahan scroll, sehingga grid WORK
  dan footer tidak tercapai; animasi scroll/hover di luar hero masih belum
  teramati.
