# SPESIFIKASI REPLIKA — Rule & Space Studio
# URL: https://rulespacestudio.example
# JENIS SITUS: Company profile / landing page (studio digital experience; multi-page via menu popup kecil)
# Tanggal observasi: 22 Nov 2026 (Fase 1: research Awwwards SOTD 12 Nov 2026; Fase 0: 22 Nov 2026, 19:31–19:48 WIB)
# REVISI 22 Nov 2026 (perbandingan live): spesifikasi ini diperbarui dari perbandingan
# langsung situs live vs replika (~/workspace/replika-website/awwwards/06-auge-experience/auge-perbandingan-live-2026-11-22.md,
# browser Chrome 22 Nov 2026, 22:42–22:54 WIB). Semua fakta "LIVE" di bawah berasal dari
# perbandingan itu. Fakta lama dari Fase 1/Fase 0 yang bertentangan dengan observasi live
# sudah diganti dan konfliknya dicatat di §12.
# Catatan: semua hex adalah PERKIRAAN VISUAL, kecuali dua hex yang dipublikasikan Awwwards (#000000, #EDEEE5) — keduanya dipakai verbatim.
# Sumber: ~/workspace/design-prompts/awwwards-research-2-2026-11-22.md bagian "1. Rule & Space Studio"
# + ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md bagian "06. Rule & Space Studio"
# + perbandingan live 22 Nov 2026 (lihat di atas).

---

## 1. IDENTITAS
- Nama situs: Rule & Space Studio (Rule & Space Studio)
- URL: https://rulespacestudio.example
- JENIS SITUS: Company profile / landing page — studio digital experience yang mempresentasikan nama studio dan daftar proyeknya. Bukan toko, bukan blog, bukan SaaS, bukan dokumentasi. Multi-page (lihat §2).
- Judul halaman: "Rule & Space Studio" (judul tab browser saat observasi live — teramati di tab replika; judul tab situs live tidak dicatat terpisah, lihat §12).
- Tanggal observasi: 22 Nov 2026 (revisi perbandingan live: 22 Nov 2026, 22:42–22:54 WIB)
- Metadata Awwwards (bukan teks situs — dicatat sebagai konteks sumber): SOTD 12 November 2026; skor SOTD 7.33/10 — Design 7.44 (40%), Usability 7.24 (30%), Creativity 7.24 (20%), Content 7.31 (10%); DEV Award 7.35/10 — Semantics/SEO 7.00, Animations/Transitions 8.20, Accessibility 6.80, WPO 7.20, Responsive Design 7.60, Markup/Meta-data 7.20. Creator: Rule & Space Studio (PRO). Halaman Awwwards: https://rulespacestudio.example Tag/teknologi menurut Awwwards: Business & Corporate, Design Agencies, Web & Interactive, Animation, Fullscreen, Portfolio, Filters and Effects, Photo & Video, Microinteractions, Prismic, Javascript, Next.js.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, dicapai dari menu popup kecil (BUKAN menu fullscreen — lihat §7.5). Tidak ada login, paywall, atau langganan yang terlihat.
- Halaman utama: Homepage — https://rulespacestudio.example
- Halaman 2: Works — https://rulespacestudio.example — TERVERIFIKASI live (perbandingan 22 Nov 2026): daftar vertikal auto-scroll dengan preview besar proyek aktif, ketujuh proyek diulang 3×. Dicapai dari menu popup.
- Halaman 3: About — ada di menu popup. URL dan isi TIDAK tercatat di observasi (lihat §12).
- Halaman 4: TIDAK ADA item menu keempat. "Lez'z zaix" (catatan Fase 0) TERPECAHKAN: bentuk itu tidak terlihat di situs live maupun replika — kemungkinan besar frame scramble huruf yang tertangkap di tengah animasi (situs live mengacak teks saat terbentuk). Menu live hanya berisi TIGA item: "Works", "About", "Let's talk" (dieja normal).
- Halaman anak: Works memiliki banyak halaman case-study anak — tiap baris proyek di Works bisa diklik. URL dan isi tiap case study TIDAK tercatat di observasi (lihat §12).
- Hierarki: Home → Works (→ halaman case-study anak) / About / Let's talk. Urutan replikasi: Homepage, lalu Works, lalu About.
- Tautan eksternal: footer live HANYA menaut ke LINKEDIN dan INSTAGRAM — TIDAK ADA Behance, X, atau Vimeo di footer live (konflik Fase 0 terpecahkan oleh observasi live; lihat §12). URL tiap tautan sosial TIDAK tercatat (lihat §12). Tautan PRIVACY dan COOKIES ada di footer; URL tujuan keduanya TIDAK tercatat.
- Sifat konten: STATIS (teks dan daftar proyek tetap). Sangat berbasis gambar (foto proyek tampil sebagai marquee di hero dan preview besar di Works — foto live adalah canvas/WebGL, bukan elemen <img>). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio (kontrol suara ada, tetapi audio aktual tidak terverifikasi), peta, atau 3D yang teramati selain imagery proyek. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang.

## 3. PALET WARNA
- Dua warna persis, dipublikasikan Awwwards dan dipakai verbatim (bukan perkiraan): hitam `#000000` dan warm off-white `#EDEEE5`.
- Latar halaman: warm off-white `#EDEEE5` (dipublikasikan Awwwards).
- Teks utama / wordmark / judul proyek: hitam `#000000` (dipublikasikan Awwwards).
- Kuning (interaksi, teramati live — hex TIDAK tercatat, perkiraan visual saja): highlight hover item menu, pill "View project" yang mengikuti cursor, dan transisi klik proyek (fullscreen kuning pucat). Kuning dipakai HANYA untuk elemen interaksi ini, bukan sebagai warna desain statis.
- Tidak ada hex lain yang dipublikasikan atau teramati; tidak ada hex yang dikarang untuk spesifikasi ini.

## 4. TIPOGRAFI
- Kontras ekstrem antara skala dan suara (voice):
  1. Display: grotesque sangat berat (very heavy), ketat (tracked close), huruf kapital semua, mengisi lebar — dipakai untuk wordmark "Rule & Space Studio" dan judul-judul proyek. Berat font: sangat berat (teramati) — JANGAN dibuat medium atau light.
  2. Serif: serif italic ringan, kontras tinggi (high-contrast) — dipakai HANYA untuk kata "Experience" di loader (saat mengacak huruf menjadi "Experience"). Di hero jadi dan di statement, TIDAK ADA serif italic (lihat §7.1/§7.3).
  3. Label: grotesque kecil huruf kapital semua — dipakai untuk label-label kecil ("WEBSITE" / "INSTALLATION") pada daftar proyek homepage.
  4. Sans kecil polos (tiny plain sans) — dipakai untuk counter, detail footer, dan statement studio.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sangat berat + serif italic kontras tinggi yang mirip.
- Radius sudut: popup menu membulat (kecil, ~14 px — perkiraan visual dari observasi live). Nilai lain tidak tercatat — lihat §12.
- Bayangan: tidak tercatat di observasi — lihat §12.
- Garis pemisah: hairline dividers pada daftar proyek homepage (teramati di replika lama; di situs live, daftar homepage adalah marquee gambar — lihat §7.2).

## 5. LAYOUT UMUM
- Full-screen, satu bidang off-white penuh per tampilan; tidak ada navigation bar atas yang terlihat.
- Hero adalah satu layar penuh: strip marquee foto proyek di atas, wordmark raksasa "Rule & Space Studio" di kiri bawah, blok statement kecil di kanan bawah (lihat §7.1).
- Homepage TIDAK punya daftar proyek vertikal — daftar proyek yang scroll ada di halaman Works dan berjalan sendiri (lihat §7.2/§7.7).
- Statement studio: paragraf sans kecil di kanan "Rule & Space Studio" (lihat §7.3).
- Footer: bar FIXED di bawah viewport di semua halaman (lihat §7.4).
- Padding sisi, lebar maksimum, dan jarak antar-section: tidak tercatat dalam angka di observasi — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (satu layar penuh — perilaku scroll homepage live TIDAK teramati, lihat §12):
1. Loader / intro (~2–3 detik) — overlay sebelum hero (lihat §7.6)
2. Hero: marquee foto proyek (strip atas) + "Rule & Space Studio" raksasa kiri bawah + statement kecil kanan bawah
3. Footer fixed (selalu terlihat)
Halaman Works (https://rulespacestudio.example):
1. Daftar proyek vertikal auto-scroll (thumbnail kiri, nomor, nama kanan) — loop 7 proyek × 3
2. Preview besar proyek aktif di tengah layar + nama besar di kanan gambar
3. Footer fixed (sama seperti homepage)
Halaman About: isi TIDAK tercatat di observasi — lihat §12.
Halaman "Let's talk": isi dan URL TIDAK tercatat di observasi — lihat §12.

## 7. PER SECTION
### 7.1 Hero (homepage)
- Latar: warm off-white `#EDEEE5`, satu layar penuh.
- Strip marquee foto di atas layar: foto proyek full-colour yang tajam (tidak ada distorsi/warping; gambar berupa persegi bersih). 4 kolom terlihat sekaligus, rata atas, dengan ujung bawah bertangga: tiap kolom kira-kira 55–70 px lebih tinggi dari kolom di kirinya, membentuk tangga diagonal ke kanan bawah. Strip melayang ke kiri terus-menerus dan otonom (sekitar satu lebar gambar setiap 5–10 detik, kira-kira 40–90 px/detik), looping tanpa akhir melalui 7 proyek. Kecepatannya tidak tampak berubah dengan mouse; reaksinya terhadap scroll TIDAK teramati.
- Foto proyek BUKAN elemen <img> di halaman (hanya logo Rule & Space Studio) — konsisten dengan implementasi canvas/WebGL atau background-image. Foto tidak bisa disalin mentah — replika memakai pengganti netral.
- Di bawah strip: "Rule & Space Studio" raksasa hitam di KIRI BAWAH, dan blok statement kecil di KANAN BAWAH.
- TIDAK ADA "Experience" serif italic di hero jadi — kata itu hanya ada di scramble loader (§7.6).
- Hover gambar: pill kuning "View project" muncul di cursor dan mengikutinya; nama + tipe proyek yang di-hover (mis. "MAISON Rule & Space Studio / WEBSITE") meluncur naik ke band di bawah gambar; judul yang tidak di-hover hanya menampilkan potongan atas hurufnya. Nama sendiri tidak berubah warna; tidak ada underline; tidak ada thumbnail preview.
- Klik gambar: navigasi ke proyek itu lewat transisi fullscreen kuning pucat (gambar proyek kecil di tengah, judul raksasa terungkap lewat irisan horizontal, counter di tengah bawah — terlihat "018").
- Heading statement "Rule & Space Studio©" berulang kali mengacak hurufnya (mis. "SDGZ SEPEBZENCE©", "BNQY EPVZVLVUNE©") setiap kali proyek yang di-hover/aktif berubah atau saat navigasi.
- TIDAK ADA counter permanen di hero jadi; TIDAK ADA daftar proyek vertikal di homepage.

### 7.2 Project list — halaman Works (BUKAN homepage)
- Daftar proyek yang scroll ada di halaman Works (https://rulespacestudio.example), BUKAN di homepage. Homepage live tidak punya daftar proyek vertikal sama sekali.
- Daftar Works scroll SENDIRI, ke atas, terus-menerus (sekitar satu proyek tiap ~4 detik, ~40 px/detik), looping 7 proyek. Tiap baris: thumbnail kecil di ujung kiri, nomor "(001)"–"(007)", dan nama bold caps di kanan.
- Satu proyek dalam satu waktu "aktif": gambarnya ditampilkan BESAR di tengah layar dan namanya besar di kanan gambar.
- Nama tetap TAJAM saat daftar bergerak — TIDAK ADA motion blur di titik mana pun (judul live tidak pernah blur; blur adalah kesalahan replika lama).
- Band hitam bergerak melalui daftar; nama yang tumpang tindih dengannya membalik jadi putih (inversi blend-mode).
- Tidak ada counter di halaman Works. Tidak ada "036".
- Hover nama di Works: TIDAK ADA perubahan visual sama sekali (tidak ada perubahan warna, underline, pill, atau preview) — barisnya hanya bisa diklik.
- Ketujuh proyek (diulang 3×, total 21 entri):
  1. NERO GROUP — WEBSITE
  2. MAISON Rule & Space Studio — WEBSITE
  3. AC40 ROSSOVENTO — INSTALLATION
  4. DON PIETRO — WEBSITE
  5. MR. SPORE — WEBSITE
  6. IL FARO PRODUCTION — WEBSITE
  7. MASSIMA FONTEVIVA — INSTALLATION
- Tiap entri proyek menaut ke halaman case-study anaknya; URL dan isi case study TIDAK tercatat.

### 7.3 Studio statement
- Paragraf sans-serif KECIL di kanan "Rule & Space Studio" (di hero, kanan bawah):
  "Rule & Space Studio© — An award-winning digital experience studio partnering with ambitious brands to create distinctive experiences through design, technology and creative experimentation."
- Seluruh paragraf sans polos — TIDAK ADA kata yang serif italic (diverifikasi dengan crop zoom 2× pada observasi live). Dua frasa yang dulu dibuat serif italic di replika lama ("digital experience", "creative experimentation") adalah kesalahan.
- Teks di atas disalin verbatim, termasuk tanda "©" setelah "Rule & Space Studio" dan tanda hubung em-dash "—" setelahnya.
- Heading "Rule & Space Studio©" mengacak hurufnya berulang kali saat proyek hover/aktif berubah atau saat navigasi (lihat §7.1).

### 7.4 Footer
- Bar FIXED di bawah viewport di SEMUA halaman, berisi (verbatim, sesuai urutan live):
  - Kiri bawah: "© 2026 - P.IVA 00000000962 | PRIVACY | COOKIES | [ikon speaker]"
  - Kanan bawah: "LINKEDIN | INSTAGRAM"
  - Kanan atas: mark logo "A" (warnanya bersiklus, terlihat teal dan ungu)
  - Kanan bawah: tombol menu hitam (kotak kecil dengan dua garis kuning)
- TIDAK ADA link BEHANCE / X / VIMEO di footer live.
- Tombol suara: glyph speaker icon-only di bar footer kiri bawah (tanpa label teks terlihat). Label aksesibelnya mulai sebagai "Mute sound" dengan toggle pressed — alias suara ON secara default saat pertama load. Klik membaliknya ke "Unmute sound" (toggle unpressed). Pilihan tidak selalu bertahan antar navigasi (setelah navigasi ke halaman proyek terbaca "Mute sound" lagi). Apakah suara benar-benar terdengar TIDAK terverifikasi — browser observasi tidak bisa membaca audio halaman.
- Tautan PRIVACY dan COOKIES ada; URL tujuan keduanya TIDAK tercatat.

### 7.5 Menu (popup kecil — BUKAN fullscreen)
- Menu BUKAN fullscreen. Toggle-nya kotak hitam kecil dengan dua garis kuning, fixed di KANAN BAWAH viewport.
- Klik toggle membuka popup hitam kecil membulat (sekitar 230 × 200 px) di kanan bawah dengan tepat TIGA item: "Works", "About", "Let's talk" — yang ketiga dieja normal. TIDAK ADA item "Home".
- Item di bawah cursor mendapat highlight kuning. Menu menutup dengan klik di luar (Escape TIDAK menutupnya; toggle tersembunyi di balik popup yang terbuka).
- Animasi buka popup TIDAK tertangkap detail di observasi — replika memakai fade sederhana sebagai pendekatan (lihat §12).
- Menu menaut ke: Works → https://rulespacestudio.example (terverifikasi); About → URL tidak tercatat; "Let's talk" → URL tidak tercatat.

### 7.6 Loader / intro
- Intro ~2–3 detik di setiap load/reload. Layar off-white polos, "Rule & Space Studio" hitam di tengah (sekitar 430 px, jauh lebih kecil dari Rule & Space Studio raksasa hero), dan di bawahnya kata "Experience" serif italic yang mulai sebagai huruf acak lalu terbentuk huruf demi huruf (terlihat "Txduriqucb", "Vxpettqcue", "Txoefzqhae", "Jxperieqee").
- Counter kecil di tengah bawah naik selama load (terlihat 012, 015, 018, 022 di capture berurutan); nilai akhirnya TIDAK teramati — hilang saat hero muncul. Nilai maksimum yang pernah terlihat: 022.
- Tidak ada header atau footer yang terlihat selama intro. Saat selesai, hero muncul (transisi persisnya — fade atau potong — tidak tercatat secara terpisah; di Cyera teramati potong langsung, di Rule & Space Studio tidak dicatat).
- Counter adalah readout TRANSIENT, bukan meteran scroll: counter muncul di tengah bawah HANYA selama loader (naik) dan selama transisi halaman (terlihat "018" di tengah transisi, dua kali). Counter TIDAK terlihat di homepage jadi maupun di halaman Works.

### 7.7 Halaman Works (https://rulespacestudio.example)
- Lihat §7.2 untuk daftar auto-scroll, preview besar, dan inversion band.
- Footer fixed, logo "A", dan tombol menu yang sama seperti homepage. Tidak ada loader counter dan tidak ada "036".
- Halaman case-study anak berada di bawah Works; URL dan isi tiap case study TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Loader intro: overlay off-white ~2–3 detik; "Rule & Space Studio" tengah; "Experience" serif italic mengacak huruf menjadi bentuk final; counter tengah bawah menghitung naik (nilai akhir tidak terverifikasi — maks teramati 022); lalu hero muncul.
- Hero marquee: strip foto proyek horizontal, 4 kolom terlihat, ujung bertangga, melayang ke kiri terus-menerus (~40–90 px/detik), loop 7 proyek. Hover gambar: pill kuning "View project" mengikuti cursor + nama/tipe meluncur naik di bawah gambar. Klik gambar: transisi fullscreen kuning pucat ke halaman proyek (counter "018" di tengah transisi).
- Counter transient: hanya muncul saat load/transisi halaman, menghitung naik dari 000. TIDAK ADA kotak counter permanen; TIDAK diikat ke posisi scroll.
- Works auto-scroll: daftar vertikal scroll sendiri ke atas (~1 proyek/4 detik, ~40 px/detik), loop 7 proyek × 3; thumbnail kiri, nomor "(001)"–"(007)", nama bold caps kanan; satu proyek aktif dengan preview BESAR di tengah + nama besar di kanan gambar; nama tetap TAJAM (tanpa motion blur); black inversion band bergerak melalui daftar, nama yang tumpang tindih membalik jadi putih; hover nama tidak ada efek; baris bisa diklik.
- Scramble heading: "Rule & Space Studio©" mengacak hurufnya lagi setiap kali proyek hover/aktif berubah atau saat navigasi.
- Sound toggle: tombol icon-only speaker di footer fixed kiri bawah; state awal "Mute sound" (suara ON secara default). Klik membalik label ke "Unmute sound". Audio aktual tidak terverifikasi.
- Menu popup kecil: toggle kotak hitam dua garis kuning kanan bawah; popup hitam membulat ~230×200 px dengan 3 item (Works, About, Let's talk); highlight kuning saat hover; tutup saat klik di luar; Escape tidak menutup.
- Footer fixed: "© 2026 - P.IVA 00000000962 | PRIVACY | COOKIES | [ikon speaker]" kiri bawah; "LINKEDIN | INSTAGRAM" kanan bawah; mark "A" kanan atas (warna bersiklus teal/ungu); tombol menu hitam kanan bawah.
- Statement: paragraf sans kecil kanan "Rule & Space Studio"; tanpa serif italic.
- Animasi: TIDAK ADA motion blur pada judul di titik mana pun (judul live tetap tajam saat bergerak). Efek blur gerak pada judul yang tercatat di spesifikasi lama adalah kesalahan — dihapus. Jangan bekukan teks scramble/glitch transient sebagai keadaan akhir (scramble hanya saat transisi, lalu tampil final).
- State komponen: loading state — ada (loader intro §7.6). Empty/no-data state: tidak ada di situs ini sejauh tercatat. Error state: tidak ada yang tercatat. Hover state: ada pada gambar hero (pill kuning + title slide-up) dan item menu (highlight kuning); TIDAK ADA hover state pada nama proyek di Works. Active/selected state: proyek aktif di Works (preview besar + nama besar). Disabled state: tidak ada yang tercatat. Filter/sort/search: tidak ada yang tercatat. Pagination/load more/infinite scroll: tidak ada yang tercatat — daftar proyek adalah loop berulang, bukan pagination.

## 8A. ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 11 gerakan. Belum teramati: 4 gerakan/elemen.
Sumber: perbandingan live 22 Nov 2026, 22:42–22:54 WIB (auge-perbandingan-live-2026-11-22.md). Durasi/easing ditulis hanya bila teramati; bila tidak, "tidak tercatat".

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader: scramble "Experience" | Load/reload halaman | Kata serif italic mulai sebagai huruf acak ("Txduriqucb", "Vxpettqcue", "Txoefzqhae", "Jxperieqee") lalu terbentuk huruf demi huruf menjadi "Experience", di bawah "Rule & Space Studio" tengah pada overlay off-white | tidak tercatat (intro total ~2–3 detik) | Terverifikasi (perbandingan live) |
| 2 | Loader: counter naik | Load/reload halaman | Counter kecil tengah bawah menghitung naik selama load; terlihat 012, 015, 018, 022; nilai akhir tidak teramati (maks terlihat 022) | tidak tercatat | Terverifikasi (perbandingan live) |
| 3 | Hero: marquee foto drift kiri | Otomatis, terus-menerus setelah load | Strip foto 4 kolom (ujung bertangga 55–70 px per kolom) melayang ke kiri, looping 7 proyek; tidak tampak berubah kecepatan dengan mouse | ~40–90 px/detik (satu lebar gambar per 5–10 detik) | Terverifikasi (perbandingan live) |
| 4 | Hero: hover pill "View project" | Hover gambar hero | Pill kuning muncul di cursor dan mengikutinya; nama + tipe proyek (mis. "MAISON Rule & Space Studio / WEBSITE") meluncur naik ke band di bawah gambar; judul yang tidak di-hover hanya menampilkan potongan atas hurufnya | tidak tercatat | Terverifikasi (perbandingan live) |
| 5 | Hero: klik gambar → transisi halaman | Klik gambar hero | Transisi fullscreen kuning pucat: gambar proyek kecil di tengah, judul raksasa terungkap lewat irisan horizontal, counter tengah bawah (terlihat "018") | tidak tercatat | Terverifikasi (perbandingan live) |
| 6 | Heading "Rule & Space Studio©" scramble ulang | Proyek hover/aktif berubah, atau navigasi | Heading statement mengacak hurufnya lagi (mis. "SDGZ SEPEBZENCE©", "BNQY EPVZVLVUNE©") lalu kembali ke bentuk final | tidak tercatat | Terverifikasi (perbandingan live) |
| 7 | Works: daftar auto-scroll ke atas | Otomatis, terus-menerus | Daftar vertikal scroll sendiri ke atas, looping 7 proyek × 3; tiap baris thumbnail kiri, nomor "(001)"–"(007)", nama bold caps kanan; satu proyek aktif: gambar BESAR di tengah + nama besar di kanan gambar | ~1 proyek/4 detik, ~40 px/detik | Terverifikasi (perbandingan live) |
| 8 | Works: black inversion band | Otomatis, terus-menerus | Band hitam bergerak melalui daftar; nama yang tumpang tindih dengannya membalik jadi putih (inversi blend-mode) | tidak tercatat | Terverifikasi (perbandingan live) |
| 9 | Works: judul tetap tajam (tanpa blur) | Selama daftar bergerak | Nama proyek tetap TAJAM saat daftar bergerak — tidak ada motion blur di titik mana pun | tidak tercatat | Terverifikasi (perbandingan live) |
| 10 | Menu: popup kecil terbuka | Klik toggle kotak hitam kanan bawah | Popup hitam membulat (~230×200 px) muncul di kanan bawah dengan 3 item; highlight kuning pada item di bawah cursor; tutup saat klik di luar (Escape tidak menutup) | tidak tercatat | Terverifikasi (perbandingan live) |
| 11 | Footer: logo "A" ganti warna | Otomatis, terus-menerus | Mark logo "A" kanan atas warnanya bersiklus (terlihat teal dan ungu) | tidak tercatat | Terverifikasi (perbandingan live) |
| 12 | Counter "036" sebagai meteran scroll | — | TIDAK ADA: counter live hanya transient (loader + transisi). Kotak permanen "036" yang naik saat scroll adalah karangan replika lama — dihapus dari build | — | BELUM TERAMATI — tidak ada perilaku scroll-counter yang teramati di situs live; jangan dibangun |
| 13 | Perilaku scroll homepage live | Scroll (mouse-wheel asli) | TIDAK TERAMATI: homepage live tidak bisa di-scroll dengan input sintetis di browser observasi (diduga smooth-scroll library yang hanya merespon mouse-wheel asli) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang dengan mouse-wheel asli |
| 14 | Animasi buka menu popup | Klik toggle menu | Tidak tertangkap detail di observasi; replika memakai fade sederhana sebagai pendekatan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (rekam frame pembukaan popup) |
| 15 | Suara / audio | Load, klik toggle suara | Tidak ada kontrol suara yang terlihat selain tombol icon-only; apakah suara benar-benar terdengar tidak bisa diverifikasi (browser tidak bisa membaca audio halaman) | tidak tercatat | BELUM TERAMATI — perlu dengarkan langsung di browser |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini sejauh tercatat.
- Satu-satunya alur yang tercatat: loader → hero (klik gambar → transisi kuning pucat → halaman proyek) / klik toggle menu → popup kecil → klik Works / About / Let's talk → halaman terkait; klik baris proyek di Works → halaman case-study anaknya; klik tombol speaker → toggle suara (label "Mute sound" ↔ "Unmute sound").
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat dalam angka di sumber (Fase 1 tidak mencantumkan resolusi; Fase 0 tidak mencantumkan resolusi; perbandingan live tidak mencantumkan resolusi).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Skor Responsive Design 7.60/10 di DEV Award Awwwards adalah metadata Awwwards, bukan observasi layout.
- Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada navigation bar atas yang terlihat di hero maupun di Works.
- Tidak ada daftar proyek vertikal di homepage.
- Tidak ada kotak counter permanen "036" di halaman mana pun.
- Tidak ada headline selain wordmark "Rule & Space Studio" di hero (tidak ada "Experience" serif italic di hero jadi).
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat di hero maupun di statement.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan (menu popup kecil adalah menu navigasi, bukan modal promo).
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", filter/sort/search, video player, peta, penampil 3D, atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Tidak ada warna aksen di mana pun pada desain statis — hanya `#000000` dan `#EDEEE5` (kuning hanya muncul sebagai highlight interaksi).
- Tidak ada link BEHANCE / X / VIMEO di footer.

## 12. YANG BELUM PASTI
- REVISI PERBANDINGAN LIVE (22 Nov 2026, 22:42–22:54 WIB): perbandingan langsung situs live vs replika menutup banyak ketidakpastian lama dan membalik beberapa fakta spesifikasi lama: (a) hero live adalah marquee foto (bukan bidang kosong) — imagery WebGL/proyek ME-RENDER di browser Chrome observasi; (b) daftar proyek vertikal TIDAK ADA di homepage — daftar itu ada di Works dan auto-scroll sendiri; (c) counter "036" hanya transient, bukan meteran scroll; (d) menu live adalah popup kecil 3 item, bukan fullscreen; (e) statement live tanpa serif italic; (f) footer live fixed dan hanya LINKEDIN/INSTAGRAM. Fakta lama yang bertentangan sudah diganti di atas.
- "Lez'z zaix" TERPECAHKAN: bentuk itu tidak terlihat di situs live maupun replika pada perbandingan live. Kemungkinan besar frame scramble huruf yang tertangkap di tengah animasi (situs live mengacak teks saat terbentuk — lihat §7.1/§8A baris 6). Menu live hanya berisi Works, About, Let's talk. Jangan pakai "Lez'z zaix" di mana pun.
- Counter loader: nilai akhir TIDAK terverifikasi — maks teramati 022. Replika menghitung sampai 036 (nilai yang dipakai replika lama) sebagai target yang masuk akal, dicatat di sini sebagai TIDAK terverifikasi live.
- Perilaku scroll homepage live: TIDAK teramati (browser observasi tidak bisa scroll sintetis — diduga smooth-scroll library yang hanya merespon mouse-wheel asli). Jangan karang perilaku scroll homepage.
- Animasi buka menu popup: TIDAK tertangkap detail — replika memakai fade sederhana sebagai pendekatan.
- Audio: apakah suara benar-benar terdengar TIDAK terverifikasi (browser observasi tidak bisa membaca audio halaman). Tombol speaker hanya toggle label.
- Isi halaman About: TIDAK tercatat sama sekali; hanya keberadaannya di menu yang tercatat. URL-nya tidak tercatat.
- Halaman case-study anak (URL dan isi tiap proyek): TIDAK tercatat. Baris proyek di Works menaut ke "#" (tautan mati, tidak dikarang tujuannya).
- URL tujuan tautan PRIVACY dan COOKIES: TIDAK tercatat. Isi halaman Privacy/Cookies TIDAK tercatat.
- URL tautan sosial LINKEDIN dan INSTAGRAM: TIDAK tercatat.
- Judul halaman (title tag), meta, favicon: TIDAK tercatat sebagai observasi live (title "Works — Rule & Space Studio" di works.html adalah label replika).
- Kecepatan marquee hero (~40–90 px/detik) dan auto-scroll Works (~40 px/detik, ~1 proyek/4 detik) adalah perkiraan dari capture berurutan, bukan pengukuran presisi.
- Warna kuning interaksi (pill, highlight menu, transisi): hex TIDAK tercatat — nilai yang dipakai replika adalah perkiraan visual.
- Timing siklus warna logo "A" (teal/ungu): TIDAK tercatat — replika memakai 4 detik sebagai pendekatan.
- Periode gerak black inversion band di Works: TIDAK tercatat — replika memakai 12 detik per lintasan sebagai pendekatan.
- Durasi fade transisi preview proyek aktif di Works: TIDAK tercatat — replika memakai 0,25 detik sebagai pendekatan.
- Radius sudut, bayangan, garis pemisah, padding sisi, lebar maksimum, jarak antar-section: TIDAK tercatat dalam angka (kecuali popup menu membulat ~230×200 px).
- Layout tablet/mobile: belum terverifikasi (lihat §10).
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini sejauh tercatat.
- Konten dinamis: tidak ada yang tercatat sebagai dinamis selain loader, marquee, auto-scroll Works, inversion band, scramble heading, dan siklus warna logo "A".
- Foto/gambar berhak cipta: fotografi proyek tidak bisa disalin mentah — replika memakai pengganti netral (gradient) yang paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi. Foto live adalah canvas/WebGL, bukan elemen <img>.
