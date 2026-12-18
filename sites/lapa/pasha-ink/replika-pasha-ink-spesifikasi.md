# SPESIFIKASI REPLIKA — Maren Lind 90 (marenlind90.example)
# URL: https://marenlind90.example
# JENIS SITUS: Portofolio / situs layanan — tattoo artist (Solana Bay / North Haven / Kaimara)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari observasi, bukan nilai
# dari stylesheet. TIDAK ADA hex atau nama font yang dipublikasikan situs ini — jangan
# karang nama font atau nilai hex lain. Catatan Tole sendiri menyatakan "no hex codes or
# font names are published — colours and type are described, never invented."
# Sumber: ~/the earlier prompt.md in this folder (catatan Fase 1 Tole)
# dan ~phase-0 notes phase-0 batch-2 notes (22 Nov 2026) bagian 9 (Fase 0).
# PENTING: bila catatan Tole dan Fase 0 berkonflik, spesifikasi dan build mengikuti FASE 0
# (observasi browser live, paling baru). Konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Maren Lind 90
- URL: https://marenlind90.example
- JENIS SITUS: Portofolio / situs layanan — tattoo artist; layanan aplikasi proyek tattoo yang dikurasi, dengan studio di Solana Bay, North Haven, dan Kaimara. Bukan toko online (tidak ada katalog/harga/keranjang) dan bukan blog.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage, /about, dan /gallery di browser. Pemutaran video tidak bisa diverifikasi di browser Fase 0 (video menampilkan "Unable to play media").

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://marenlind90.example
- Menu fullscreen (terverifikasi di Fase 0, browser): (1) HOME, (2) GALLERY, (3) ABOUT, (4) PRE-CARE, (5) AFTERCARE, (6) FAQ, plus "APPLY" (form booking — tidak dikirim saat observasi).
- Halaman anak yang dikunjungi di Fase 0: /about dan /gallery. Pre-care, Aftercare, dan FAQ ada di menu tetapi TIDAK dikunjungi di Fase 0 dan isinya TIDAK tercatat di catatan Tole — dibangun sebagai kerangka pada pass ini (lihat section 12).
- Tautan footer "DISCOVER" (terverifikasi di Fase 0): FAQ, DESIGNS, GALLERY, PRE-CARE, ABOUT, AFTERCARE. Halaman "DESIGNS" tidak dikunjungi dan isinya tidak tercatat — tidak dibangun pada pass ini.
- Tautan footer "LEGALS": Privacy Policy, Cookie Policy, Terms of Use — isi halaman legal tidak tercatat; tidak dibangun pada pass ini.
- Halaman login/paywall: tidak ada. Tanpa login/paywall.
- Urutan replikasi (per Fase 0): homepage, Gallery, About, lalu Pre-care / Aftercare / FAQ. Pada pass ini yang dibangun: homepage + Gallery + About (isi penuh sesuai catatan) dan Pre-care / Aftercare / FAQ (kerangka dengan penanda).
- Sifat konten: sebagian besar konten marketing STATIS, dengan VIDEO berat: showreel homepage (durasi 1:35) dan item-item galeri berupa video. Pemutaran video TIDAK bisa diverifikasi (menampilkan "Unable to play media" di browser Fase 0). Tidak ada peta, audio, atau 3D yang teramati. Bahasa: Inggris saja (label "USA" di kiri atas; tanpa pemilih bahasa). Tema: GELAP (hitam, tipe putih), tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar: hitam / near-black — perkiraan visual #000000–#0a0a0a. Tidak ada hex yang dipublikasikan.
- Tipe utama: putih — perkiraan visual #ffffff.
- Tipe sekunder / label kecil: abu — perkiraan visual #888888–#aaaaaa.
- Foto: fotografi tattoo hitam-putih / monochrome dengan selective colour sesekali di dalam artwork realism (warna hanya muncul di dalam gambar, bukan sebagai warna aksen UI). Tidak ada warna aksen UI yang dipublikasikan.
- Garis pemisah: abu sangat gelap — perkiraan visual #1a1a1a–#222222.
- Tidak ada gradien UI, tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan. Headline: sans-serif kapital sangat besar, uppercase, wide-tracked (letter-spacing lebar) — contoh: "BEGIN A PROJECT", "HOW A PROJECT MOVES", "REALISM, INTERRUPTED.", "SELECTED WORK", "BUILT FOR ONE BODY. NEVER REPEATED."
- Body copy: sans-serif kecil, plain, sentence-case.
- Angka dan label: treatment mono-ish kecil uppercase dengan letter-spacing — contoh: "01 PROJECT REQUEST", "01 / 05".
- Berat font: tidak tercatat berat pastinya — jangan menebak berat; headline tampil bold/medium berat visual, body tampil regular. Jangan dibuat extra-bold.
- Radius sudut: tidak tercatat; tampilan datar tanpa sudut membulat yang menonjol. Bayangan: tidak ada bayangan yang tercatat. Divider: garis pemisah tipis.

## 5. LAYOUT UMUM
- Full-bleed, fotografi tattoo memenuhi lebar layar; teks jarang dan percaya diri, ruang gelap yang lega di antara section.
- Satu kolom vertikal dengan ritme lega; headline raksasa uppercase berhadapan dengan body copy kecil yang tenang — kontras tipe ini adalah inti suara visual situs.
- Karakter visual: gelap, editorial, seperti galeri / fashion lookbook untuk kulit. Hampir tidak ada ilustrasi dekoratif; foto adalah portofolio.
- Penanda eksternal yang konsisten: "↗" pada tautan keluar ("VIEW THE PROCESS ↗", "BEHIND THE WORK ↗", "WATCH ON NORTHLINE ↗").

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header — label "USA" kiri atas + pemicu menu fullscreen (label pemicu tidak tercatat — lihat section 12)
2. Hero — wordmark "Maren Lind 90" + H1 kota + subhead
3. Showreel — blok video "showreel", durasi "1:35"
4. Begin a project — "BEGIN A PROJECT" + "APPLY"
5. How a project moves — 4-step accordion
6. Artist quote — foto + kutipan (terpotong di tampilan Fase 0)
7. Realism, Interrupted — pernyataan gaya + interaksi "drag"
8. Selected work — "CURATED SELECTION" / "SELECTED WORK", 5 proyek bernomor
9. Editorial feature — "ROWAN VALE NORTHLINE TATTOO TOUR"
10. Testimonial — 5 kutipan klien (penempatan section persis tidak tercatat — lihat section 12)
11. Closing — "BUILT FOR ONE BODY. NEVER REPEATED."
12. Footer — SOCIALS / NEWSLETTER / CONTACT / DISCOVER / LEGALS + baris copyright

Halaman Gallery (/gallery):
1. Header (sama)
2. H1 "GALLERY (41)" + 41 item video
3. Footer (sama)

Halaman About (/about):
1. Header (sama)
2. H1 "ABOUT Maren Lind 90" + subhead + paragraf pertama + kutipan intro (terpotong)
3. Footer (sama)

Halaman Pre-care / Aftercare / FAQ: isi TIDAK tercatat — dibangun sebagai kerangka (header + judul halaman + penanda + footer).

## 7. PER SECTION
### 7.1 Header / navigasi
- Kiri atas: label "USA" (tidak ada pemilih bahasa; label ini saja yang teramati).
- Tidak ada top nav bar konvensional yang terlihat di text fetch Tole — navigasi utama adalah MENU FULLSCREEN (terverifikasi di Fase 0).
- Menu fullscreen (teks + urutan persis):
  - (1) HOME
  - (2) GALLERY
  - (3) ABOUT
  - (4) PRE-CARE
  - (5) AFTERCARE
  - (6) FAQ
  - plus "APPLY" (form booking — tidak dikirim saat observasi).
- Label pemicu menu (tombol yang membuka menu fullscreen) TIDAK tercatat di kedua sumber — lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.

### 7.2 Hero (homepage)
- Wordmark: "Maren Lind 90".
- H1 (verbatim, per Fase 0): "SOLANA BAY / NORTH HAVEN / KAIMARA"
- Subhead (verbatim, per Fase 0): "15 projects each quarter" dan "Each request is reviewed individually."
- KONFLIK: catatan Tole (text fetch) mencatat baris hero "SOLANA BAY NORTH HAVEN KAIMARA  2027 APPLICATIONS OPEN · 15 PROJECTS EACH QUARTER" — frasa "2027 APPLICATIONS OPEN" TIDAK muncul di catatan Fase 0. Build mengikuti Fase 0 (lihat section 12).
- Tidak ada tombol di hero yang tercatat (satu-satunya CTA adalah "APPLY" di section Begin a project).

### 7.3 Showreel (homepage)
- Blok video berlabel "showreel", durasi "1:35", dengan ikon play.
- Pemutaran TIDAK bisa diverifikasi — video menampilkan "Unable to play media" di browser Fase 0. Isi video tidak tercatat; jangan dikarang.
- Di replika: area video dibangun sebagai placeholder hitam + penanda (lihat laporan verifikasi).

### 7.4 Begin a project (homepage)
- Heading (verbatim): "BEGIN  A PROJECT" (dua spasi seperti tercatat di catatan Tole).
- Sub-line (verbatim): "SOLANA BAY / NORTH HAVEN / KAIMARA"
- Tombol: "APPLY"
- Copy pendukung (verbatim):
  - "15 projects each quarter"
  - "Each request is reviewed individually."

### 7.5 How a project moves (homepage)
- Heading (verbatim): "HOW A PROJECT MOVES"
- Foto studio ("Maren Lind 90 studio") — deskripsi foto: foto studio; isi detail tidak tercatat.
- Accordion 4 langkah (verbatim, langkah 01 terbuka secara default):
  - "01 PROJECT REQUEST −" (terbuka) — "Begin with the idea, the references, and what matters to you. That becomes the starting point for the work."
  - "02 ARTISTIC REVIEW ＋" — "Each request is reviewed for visual fit, placement, scale, and the level of creative freedom required to build the strongest version of the idea."
  - "03 RESERVATION ＋" — "Once the direction is confirmed, the reservation is secured and the session plan is set."
  - "04 SESSION ＋" — "The session is a focused execution, with precision, close attention to the skin, and careful control throughout every stage of the process."
- Tautan (verbatim): "VIEW THE PROCESS ↗"

### 7.6 Artist quote (homepage / intro About)
- Foto Maren Lind 90 sedang bekerja (deskripsi foto; isi detail tidak tercatat).
- Kutipan — TAMPILAN TERPOTONG di Fase 0, tulis apa adanya dengan elipsis, JANGAN dilengkapi:
  - "My work begins with the person. Their world becomes part of the process. The result belongs to one…"
- KONFLIK: catatan Tole mencatat kutipan lengkap "My work begins with the person. Their world becomes part of the process. The result belongs to one body only." — build mengikuti Fase 0 (versi terpotong seperti tampil), lihat section 12.
- Tautan (verbatim): "BEHIND THE WORK ↗"

### 7.7 Realism, Interrupted (homepage)
- Heading (verbatim): "REALISM,  INTERRUPTED." (dua spasi seperti tercatat di catatan Tole).
- Copy (verbatim):
  - "Natural form, monochrome foundation with sculptural detail."
  - "Selective color shifts perception, transforming material, surface, and the sense of reality."
- Tag (verbatim): "NATURE / STRUCTURE / REFRACTION"
- Artwork realism dengan label interaksi "drag" (interaksi drag TIDAK terverifikasi dari text fetch; perilaku persisnya tidak tercatat — lihat section 12).

### 7.8 Selected work (homepage)
- Label (verbatim): "CURATED SELECTION"
- Heading (verbatim): "SELECTED WORK"
- Lima proyek sebagai urutan bernomor "01 / 05" sampai "05 / 05". Subjek gambar menurut catatan Tole: butterfly-eye, moth, shell, cactus, dan satu karya lain.
- Judul proyek TIDAK tercatat di kedua sumber — jangan dikarang; di replika proyek hanya ditampilkan dengan nomor dan deskripsi subjek gambar seperti tercatat (lihat section 12).

### 7.9 Editorial feature (homepage)
- Label (verbatim): "EDITORIAL FEATURE"
- Heading (verbatim): "ROWAN VALE  NORTHLINE TATTOO TOUR" (dua spasi seperti tercatat).
- Pull-quote (verbatim): "“ONE OF THE BEST IN THE WORLD.”"
- Tautan (verbatim): "WATCH ON NORTHLINE ↗" (ke northline.example — eksternal, tidak dibuka saat observasi).

### 7.10 Testimonial (homepage)
- Lima testimonial (verbatim, per Fase 0):
  - "No waiting, no uncertainty, the whole process was clear from the first message." — Marco
  - "I came with a tattoo idea… and now I've changed completely…" — Nadia
  - "He didn't just create a design… he created a style for my whole team." — Detective
  - "I feel like it wasn't just a tattoo, it was a part of my story…" — Riley
  - "It feels like everything is under control…" — Bram
- Penempatan section persis dan heading section TIDAK tercatat di kedua sumber — lihat section 12. Di replika kelima kutipan ditampilkan sebagai satu blok setelah editorial feature, sebelum closing, tanpa heading karangan.

### 7.11 Closing (homepage)
- Baris penutup (verbatim): "BUILT FOR ONE BODY. NEVER REPEATED."

### 7.12 Footer (semua halaman)
- Kolom "SOCIALS": Instagram, Telegram.
- Kolom "NEWSLETTER": "Subscribe to the newsletter" + field email.
- Kolom "CONTACT": "hello@marenlind90.example"
- Kolom "DISCOVER": FAQ, DESIGNS, GALLERY, PRE-CARE, ABOUT, AFTERCARE.
- Kolom "LEGALS": Privacy Policy, Cookie Policy, Terms of Use.
- Baris bawah (verbatim): "Maren Lind 90 ©2026 ALL RIGHTS RESERVED" dan "SOLANA BAY / UNITED STATES".
- KONFLIK: catatan Tole menyatakan footer "was not present in the fetched text and is not verified" dan "No email address or phone number appears in the fetched copy" — footer di atas berasal dari Fase 0 (browser live). Build mengikuti Fase 0 (lihat section 12).

### 7.13 Gallery (/gallery)
- H1 (verbatim): "GALLERY (41)"
- 41 item, masing-masing berupa video dengan "DOWNLOAD VIDEO" dan lightbox.
- Judul per item TIDAK tercatat — jangan dikarang; di replika 41 kartu bernomor 01–41 dengan penanda video.
- Isi tiap video tidak tercatat; pemutaran tidak bisa diverifikasi ("Unable to play media").

### 7.14 About (/about)
- H1 (verbatim): "ABOUT Maren Lind 90"
- Subhead (verbatim): "CRAFTING IDENTITY" / "CREATIVE PRECISION AND MASTERY"
- Paragraf pertama (verbatim): "At the core of Maren Lind 90 lie precision, control, and mastery. Creativity here is conscious and refined. Every decision is intentional and carefully considered. You work only with the best specialists — tattoo artists, jewelry designers, videographers, photographers — while Maren Lind 90 oversees every stage."
- Kutipan intro (terpotong, seperti di 7.6): "My work begins with the person. Their world becomes part of the process. The result belongs to one…"
- Isi About selain yang di atas TIDAK tercatat — lihat section 12.

### 7.15 Pre-care / Aftercare / FAQ
- Judul halaman mengikuti label menu: "PRE-CARE", "AFTERCARE", "FAQ".
- Isi TIDAK tercatat di kedua sumber — dibangun sebagai kerangka dengan penanda; jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Menu fullscreen bernomor (1)–(6) + "APPLY". Model interaksi: menu fullscreen dibuka dari header; perilaku buka/tutup persis (animasi, tombol tutup) TIDAK tercatat rinci — di replika menu dibuka/ditutup dengan tombol pemicu dan tombol tutup "×" (penanda penutup; label tombol tutup tidak tercatat).
- Accordion proses 4 langkah: langkah 01 terbuka secara default, langkah 02–04 tertutup dengan penanda "＋"; klik judul langkah membuka/menutup langkah itu (model accordion — teramati dari penanda − / ＋ di catatan Tole).
- Showreel: blok video dengan ikon play dan badge durasi "1:35" — pemutaran tidak terverifikasi; di replika hanya placeholder hitam + penanda, bukan pemutar yang berfungsi.
- Realism "drag": label "drag" pada artwork — interaksi drag TIDAK terverifikasi (tidak teramati dari text fetch); di replika hanya label yang ditampilkan, tanpa interaksi drag yang berfungsi.
- Selected work: urutan bernomor "01 / 05"–"05 / 05" (bukan carousel yang diklik — tidak ada kontrol carousel yang tercatat; tampil sebagai urutan).
- Gallery: 41 kartu video, masing-masing "DOWNLOAD VIDEO" + lightbox (klik membuka lightbox). Isi video tidak terverifikasi.
- Form "APPLY": form booking — field, urutan, dan placeholder TIDAK tercatat di kedua sumber. Di replika form dibangun sebagai tampilan STATIS dengan penanda "[Application form — fields not recorded; form is a static display, submissions are not sent]" dan tombol submit tidak mengirim apa pun.
- Newsletter footer: field email — perilaku pengiriman tidak tercatat; di replika statis (tidak mengirim).
- Tautan eksternal "↗": "VIEW THE PROCESS ↗", "BEHIND THE WORK ↗", "WATCH ON NORTHLINE ↗" (NORTHLINE: northline.example).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 3 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Accordion "How a Project Moves" membuka/menutup | klik | Langkah 01 terbuka default ("−"), 02–04 tertutup ("＋"); klik "02 Artistic Review" mengembang panelnya ke bawah (teks muncul, "＋" jadi "−", langkah 03/04 terdorong ke bawah) | tidak tercatat | Terverifikasi (sumber: Fase 0 + observasi live Fase 2 batch 11, 23 Nov 2026) |
| 2 | Cincin iridescent hero reaktif mouse | gerak mouse | Cincin pelangi besar / bentuk lens-flare di atas hitam, berpusat di "BEGIN A PROJECT"; identik setelah 5 detik idle dengan mouse diam; saat mouse ke busur atas cincin, flare/bentuk bergeser (cincin lebih bulat, flare terang berpindah); saat mouse ke sudut kiri bawah, kembali ke bentuk istirahat — warp/distorsi cincin reaktif mouse; implementasi (video, canvas, atau WebGL) tidak bisa dibaca dari page | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 11, 23 Nov 2026) |
| 3 | Carousel drag Selected Work | drag / swipe | Baris 5 proyek (01 EYE BUTTERFLY, 02 SNAKE, 03 MOTH, 04 SHELL, 05 CACTUS) berlabel "DRAG" / "SWIPE TO EXPLORE →", masing-masing garis progress tipis di bawah gambar; drag menggerakkan baris dan berhenti dengan 01/02/03 di posisi baru (01 lebih penuh di frame kiri); arah follow tidak terisolasi bersih | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 11, 23 Nov 2026) |
| 4 | Video showreel (1:35) terputar | load / klik thumbnail | GAGAL DI SINI: elemen video melaporkan "Unable to play media." [disabled]; tetap poster diam (tato burung/wajah warna-warni); klik thumbnail tidak menghasilkan apa-apa dan tidak navigasi — JANGAN dibangun sebagai video yang berputar | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: video tidak main di browser observasi Fase 2 batch 11; pemutaran belum terverifikasi |
| 5 | Video fitur editorial NORTHLINE terputar | load | GAGAL DI SINI: elemen video kedua juga melaporkan "Unable to play media." [disabled]; tetap potret hitam-putih diam ("ROWAN VALE NORTHLINE TATTOO TOUR — 'ONE OF THE BEST IN THE WORLD.'") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: video tidak main di browser observasi Fase 2 batch 11 |
| 6 | Baris pembagi bintang bergerak | idle | Baris bintang 4 titik bergradasi pink-ungu → biru → cyan → hijau → kuning, di antara dua garis tipis gradien pelangi; posisi identik setelah 4 detik idle | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada gerakan terlihat dalam 4 detik idle di Fase 2 batch 11 (bukan bukti tidak ada animasi) |
| 7 | Carousel testimonial berputar | otomatis dan/atau klik (tidak dites) | 5 quote (Marco, Nadia, Detective, Riley, Bram), counter "1 / 5", set digandakan 3× di page — konsisten dengan carousel looping, tapi tidak ada perubahan quote yang diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: code-only (markup triplikasi); pergantian quote tidak diamati di Fase 2 batch 11 |
| 8 | Scroll reveal section | scroll | Heading dan gambar muncul di tempat saat masuk viewport; tidak ada frame reveal perantara yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: code-only; reveal halus tidak terkonfirmasi di Fase 2 batch 11 |
| 9 | Menu fullscreen terbuka/tertutup | klik | Menu fullscreen bernomor (1)–(6) + "APPLY" terbuka dari header dan tertutup kembali | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku buka/tutup persis (animasi, tombol tutup) tidak tercatat rinci |
| 10 | Video galeri terputar | klik | 41 item galeri berupa video terputar (masing-masing "DOWNLOAD VIDEO" + lightbox) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: video menampilkan "Unable to play media" di browser Fase 0; konsisten dengan kegagalan kedua video homepage di Fase 2 batch 11 |
| 11 | Drag pada artwork Realism | drag | Artwork Realism bisa di-drag (interaksi before/after) dengan label "drag" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; drag yang terverifikasi di Fase 2 batch 11 adalah carousel Selected Work, bukan artwork Realism) |
| 12 | Zoom gambar halus saat hover di Selected Work | hover | Gambar Selected Work membesar halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Filter/sort/search — tidak ada yang tercatat. Pagination/load more/infinite scroll — tidak tercatat.
## 9. ALUR (jika ada)
- Alur utama: hero → showreel → "BEGIN A PROJECT" → "APPLY" (form booking) → proses 4 langkah → kutipan → realism → selected work → editorial → closing.
- Alur APPLY: klik "APPLY" → form booking. Isi form, langkah-langkah, dan apa yang terjadi setelah pengiriman TIDAK tercatat — form tidak dikirim saat observasi dan tidak difungsikan di replika.
- Tidak ada keranjang/checkout/pencarian. Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Elemen paling berisiko di layar kecil (tidak terverifikasi): interaksi "drag" di section Realism dan galeri 5 proyek bernomor — keduanya tidak diverifikasi di viewport kecil.

## 11. YANG TIDAK ADA
- Tidak ada top nav bar konvensional (navigasi utama adalah menu fullscreen).
- Tidak ada harga / rentang harga, alamat studio, atau nomor telepon yang tercatat.
- Tidak ada pengalih bahasa (Inggris saja; hanya label "USA").
- Tidak ada toggle gelap/terang (tema gelap saja).
- Tidak ada kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal (selain menu fullscreen dan lightbox galeri), atau banner cookie yang teramati.
- Tidak ada halaman login/paywall.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH judul + satu baris konteks per proyek Selected Work dan MENAMBAH footer minimal dengan kontak — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengarang: replika TIDAK memberi judul karangan pada proyek (hanya nomor + deskripsi subjek yang tercatat) dan footer yang dibangun adalah footer yang TERVERIFIKASI di Fase 0, bukan tambahan karangan. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SELECTED WORK (Fase 2 batch 11, 23 Nov 2026): klaim lama "Selected Work bukan carousel, tampil sebagai urutan" DIBANTAH live — Selected Work adalah carousel drag ("DRAG" / "SWIPE TO EXPLORE →") dengan 5 proyek berjudul (01 EYE BUTTERFLY, 02 SNAKE, 03 MOTH, 04 SHELL, 05 CACTUS) dan garis progress tipis per proyek; judul proyek kini tercatat (sebelumnya "tidak tercatat"). Build perlu diperbaiki menjadi carousel drag.
- KONFLIK HERO / GRADIEN (Fase 2 batch 11, 23 Nov 2026): hero live punya cincin iridescent pelangi besar reaktif mouse berpusat di "BEGIN A PROJECT" dan baris pembagi bintang bergradasi pelangi (pink-ungu → biru → cyan → hijau → kuning) di antara dua garis gradien pelangi — bertentangan dengan §3 "tidak ada gradien UI, tidak ada warna aksen lain yang tercatat". Cincin dan pembagi bintang belum ada di spesifikasi/build; perlu observasi ulang implementasi cincin (video, canvas, atau WebGL tidak bisa dibaca).
- KONFLIK HERO: Tole mencatat baris hero "SOLANA BAY NORTH HAVEN KAIMARA  2027 APPLICATIONS OPEN · 15 PROJECTS EACH QUARTER"; Fase 0 mencatat H1 "SOLANA BAY / NORTH HAVEN / KAIMARA" + subhead "15 projects each quarter / Each request is reviewed individually" tanpa "2027 APPLICATIONS OPEN". Build mengikuti Fase 0; frasa "2027 APPLICATIONS OPEN" perlu cek ulang live.
- KONFLIK KUTIPAN: Tole mencatat kutipan lengkap "…The result belongs to one body only."; Fase 0 mencatat tampilan terpotong "…The result belongs to one…". Build mengikuti Fase 0 (terpotong apa adanya). Perlu cek ulang apakah kutipan lengkap tampil di tempat lain (mis. halaman About penuh) atau memang terpotong di tampilan.
- KONFLIK NAVIGASI: Tole (text fetch) tidak melihat nav bar konvensional; Fase 0 (browser) mencatat menu fullscreen bernomor + label "USA" kiri atas. Build mengikuti Fase 0.
- KONFLIK FOOTER: Tole menyatakan footer tidak ada di fetched text (tanpa email/telepon/sosial/alamat); Fase 0 mencatat kolom footer lengkap termasuk hello@marenlind90.example. Build mengikuti Fase 0.
- Label pemicu menu fullscreen (tombol yang membukanya) dan label tombol tutup menu TIDAK tercatat.
- Perilaku header saat scroll TIDAK tercatat.
- Isi halaman Pre-care, Aftercare, FAQ TIDAK tercatat di kedua sumber (tidak dikunjungi di Fase 0) — dibangun sebagai kerangka dengan penanda.
- Isi halaman DESIGNS (tautan footer DISCOVER) dan halaman legal (Privacy Policy, Cookie Policy, Terms of Use) TIDAK tercatat — tidak dibangun.
- Isi About selain H1, subhead, paragraf pertama, dan kutipan intro TIDAK tercatat.
- Judul proyek Selected Work (5 proyek) dan judul per item galeri (41 item) TIDAK tercatat — jangan dikarang.
- Penempatan section testimonial (5 kutipan) dan heading section-nya TIDAK tercatat.
- Isi form APPLY (field, urutan, placeholder, pesan setelah kirim) TIDAK tercatat — form dibangun statis dengan penanda.
- Perilaku pengiriman newsletter footer TIDAK tercatat.
- Interaksi "drag" di section Realism TIDAK terverifikasi (perilaku persis, label before/after, setara keyboard) — hanya label "drag" yang ditampilkan.
- Isi video showreel (1:35) dan isi tiap video galeri TIDAK tercatat; pemutaran tidak bisa diverifikasi ("Unable to play media" di browser Fase 0).
- Foto studio, foto Maren Lind 90 bekerja, dan artwork realism: isi detail di luar deskripsi singkat TIDAK tercatat; replika memakai stand-in (SVG/gradien) dan mencatatnya sebagai perbedaan.
- Urutan relatif testimonial vs editorial/closing TIDAK terverifikasi (sintesis: testimonial ditempatkan setelah editorial, sebelum closing).
- Judul halaman (title tag), loader/preloader (tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada), dan layout tablet/mobile: belum terverifikasi.
- Semua nilai hex: perkiraan visual, bukan nilai stylesheet. Tidak ada nama font yang dipublikasikan.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
