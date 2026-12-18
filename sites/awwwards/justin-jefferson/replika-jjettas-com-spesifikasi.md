# SPESIFIKASI REPLIKA — Loom Works Press (loomworkspress.example)
# URL: https://loomworkspress.example
# JENIS SITUS: Portofolio / personal-brand pemain pro football (dengan journal/blog)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, kecuali dua warna palet yang
# dipublikasikan Sitehonors (#4F2BAB dan #D4A24A).
# Sumber: (1) ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md,
# bagian "## 1. Loom Works Press — 7 Nov 2026" (observasi live Fase 1);
# (2) ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md,
# bagian "## 1. Loom Works Press" (Fase 0: jenis situs + peta situs +
# sifat konten). TIDAK ADA sumber lain. Yang tidak ada di kedua sumber itu
# ditulis di section 12, BUKAN dikarang.

---

## 1. IDENTITAS
- Nama situs: Loom Works Press
- URL: https://loomworkspress.example
- JENIS SITUS: Portofolio / personal-brand pemain pro football Loom Works Press, dengan journal/blog. Bukan toko, bukan SaaS, bukan company profile biasa.
- Judul halaman: tidak tercatat di research file — lihat section 12.
- Tanggal observasi: 22 Nov 2026 (observasi live; situs ini SOTD 7 Nov 2026)
- Kreator: Stitchlab. Award: SOTD 7.26/10; DEV AWARD 7.45/10.
- SOTD breakdown (Design 40% / Usability 30% / Creativity 20% / Content 10%): 7.31 / 7.09 / 7.41 / 7.28. DEV breakdown (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive Design, Markup/Meta-data): 7.00 / 8.00 / 7.20 / 8.00 / 7.40 / 7.00.
- Deskripsi Sitehonors (verbatim): "The official site of Loom Works Press. A full portrait of his influence on the field and beyond it, from his countless records to the style, the partnerships and the Lightspool Foundation."
- Teknologi & tools (menurut Sitehonors): GSAP, Three.js, Next.js.
- Kategori (menurut Sitehonors): Fashion, Film & TV, Sports, Animation, Scrolling, Sound-Audio, 3D, Gestures/Interaction, Photo & Video.
- Elemen yang disorot Sitehonors (label Sitehonors, BUKAN semuanya terverifikasi live — lihat section 12): Button Hover, Signature Moments scroll, Footer, Off-field card throw, Journal Page, Record Books Carousel, Off-field Page Scroll, Cards Scroll Transition, Intro Animation, Page Transition, On-Field Page, Loom Works Press 404 Page, Foundation Page, Partnerships Interaction.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Hirarki datar — semua halaman anak dari Home.
- Navigasi utama ada di FOOTER (tanpa menu atas — tidak ada header/nav atas yang teramati). Daftar tautan footer, berurutan: Home / ; On-Field /on-field ; Off-Field /off-field ; Foundation /foundation ; Partnerships /partnerships ; Journal /journal ; Inquiries /inquiries.
- Halaman utama (ditiru dulu, sesuai Fase 0): homepage + On-Field + Off-Field + Foundation.
- Halaman lain yang ada di peta situs (tercatat di footer, TETAPI TIDAK DIBUKA saat observasi — isinya tidak terverifikasi, lihat section 12): Partnerships /partnerships ; Journal /journal (dengan entri journal sebagai halaman anak di bawah /journal) ; Inquiries /inquiries.
- Footer juga menautkan sosial: X, Instagram, TikTok, dan kontak mailto (alamat email tidak tercatat di research file — lihat section 12).
- Halaman 404: Sitehonors menyorot "Loom Works Press 404 Page" — halaman itu ada di situs asli, tetapi TIDAK dibuka saat observasi; tampilannya tidak terverifikasi.
- Tanpa login/paywall di mana pun (Fase 0).
- Sifat konten: sebagian besar STATIS. Hero berupa video (Fase 0). Journal bergaya CMS (kemungkinan diperbarui seiring waktu — Fase 0). Tanpa harga/stok/feed live. Tanpa peta, 3D, atau embed (Fase 0 mencatat "tanpa peta, 3D, atau embed" — catatan: teknologi Three.js tercantum di Sitehonors, tetapi tidak ada elemen 3D/embed yang terverifikasi di observasi; lihat section 12). Bahasa: Inggris saja, tanpa pengalih bahasa. Tanpa toggle gelap/terang (hero gelap, section isi terang — Fase 0).

## 3. PALET WARNA (perkiraan visual)
- Palet yang dipublikasikan Sitehonors (nilai pasti dari Sitehonors, bukan perkiraan): #4F2BAB (deep purple / ungu) dan #D4A24A (gold / emas).
- Warna live (seperti terlihat, perkiraan visual): latar sangat gelap, nyaris hitam/ungu; garis-garis emas (gold linework); ungu dan emas pada citra "21" Raiders; teks putih.
- Section isi terang (Fase 0: "hero gelap, section isi terang") — warna latar terang yang persis tidak tercatat; lihat section 12.
- Tidak ada hex lain yang terverifikasi dari observasi. Semua hex di luar dua warna Sitehonors di atas adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Display: sans-serif sangat besar, bold, condensed/uppercase untuk "Loom Works Press" dan heading record.
- Isi: sans-serif kecil yang bersih untuk body copy.
- Tanda tangan: tanda tangan bergaya tulisan tangan warna emas (gold handwritten-style signature) — teksnya tidak tercatat di research file; lihat section 12.
- Tidak ada nama font yang dipublikasikan atau dinyatakan — jangan karang nama font; pakai condensed uppercase bold + sans-serif bersih yang mirip.
- Berat font: display bold (teramati); body regular (teramati). Berat yang persis (mis. 700 vs 800) tidak terverifikasi.
- Radius sudut, bayangan, dan garis pemisah: tidak tercatat di research file — lihat section 12.

## 5. LAYOUT UMUM
- Multi-page; homepage tersusun dari atas ke bawah sesuai urutan di section 6.
- TIDAK ADA menu atas / header navigasi — navigasi utama ada di footer (§2).
- Hero gelap (latar gelap berasap, full-screen intro); section isi terang (Fase 0).
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat di research file — lihat section 12.
- Loading screen tampil sebelum homepage (lihat §7.1).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai urutan di research file):
1. Loading screen
2. Hero — heading "Loom Works Press" + intro full-screen
3. Record cards (kartu rekor, masing-masing sebuah tombol)
4. Partnerships — "Featured partnerships" + tombol pemilih kemitraan + section Ironhide
5. Quote heading — "21 IS GONNA GO OUT THERE AND MAKE A PLAY"
6. Photo gallery (tautan galeri foto)
7. Footer — navigasi + "Open journal" + sosial + kredit + kontrol suara
Halaman On-Field, Off-Field, Foundation, Partnerships, Journal, Inquiries: urutan section TIDAK DIBUKA dan tidak terverifikasi — lihat section 12. Replika membangun halaman-halaman itu hanya sebagai halaman sederhana berdasarkan struktur yang diketahui (navigasi footer yang sama + penanda belum terverifikasi), tanpa mengarang isi.

## 7. PER SECTION
### 7.1 Loading screen
- Teks: "Still loading the experience."
- Tombol: "Retry loading"
- Logo: "LW"
- Latar: layar ungu gelap/hitam (dark purple/black screen — teramati saat load macet).
- Perilaku teramati: pada load pertama situs macet di 86% ("Still loading the experience. Retry loading"); klik "Retry loading" gagal dengan browser screenshot error dan tidak ada yang terkirim. Intro kemudian muncul pada observasi berikutnya tanpa klik retry yang berhasil — TIDAK terverifikasi apakah retry atau menunggu yang menyebabkannya.
- Yang TIDAK tercatat: bentuk/animasi loader selain teks dan tombol di atas (apakah ada progress bar/angka persen selain "86%" yang teramati saat macet, posisi persis tiap elemen) — lihat section 12.
- TIDAK ADA (yang tercatat tidak ada): tidak ada teks loader lain yang tercatat.

### 7.2 Hero
- Heading: "Loom Works Press"
- Kalimat hero (verbatim, TERPOTONG di observasi — teks berlanjut di halaman, jangan lengkapi dengan karangan): "From a St. Ellen, Delta County to the Grand Gala runway. Every move Loom Works Press makes carries intention, style,"
- Intro full-screen: terowongan/grid garis emas wireframe berupa garis-garis yang menyatu (converging lines) dengan figur samar berjersey No. 21 di tengah, di atas latar gelap berasap (smoky dark background). Intro animation TERAMATI BERMAIN (animasi intro memang diputar).
- Yang TIDAK tercatat: kelanjutan kalimat hero setelah "style,"; apakah ada tombol di hero; label kecil/statistik di hero — lihat section 12.

### 7.3 Record cards
- Lima kartu rekor, MASING-MASING SEBUAH TOMBOL (button). Teks tiap kartu, verbatim:
  1. "THE CITRINE BOWL — 14 REC · 227 YDS · 4 TD"
  2. "SINGLE SEASON RECORD — 88 REC · 1,400 YDS · 7 TD"
  3. "THE CATCH — 4TH & 21 · 32-YARD ONE-HANDED GRAB"
  4. "OFFENSIVE PLAYER OF THE YEAR — 128 REC · 1,809 YDS · 8 TD"
  5. "ALL-STAR BOWL SELECTION — 4× SELECTION · 2020–2024"
- Sitehonors menyebut elemen ini "Record Books Carousel" dan "Signature Moments scroll" — model interaksi persisnya (carousel yang diklik vs scroll) TIDAK terverifikasi di observasi live; kartu-kartu itu adalah tombol di DOM. Lihat section 12.
- Foto/gambar di kartu rekor (jika ada): tidak tercatat — lihat section 12.

### 7.4 Partnerships
- Label/heading: "Featured partnerships"
- Tombol pemilih kemitraan (buttons), berurutan: Ironhide, Surgeade, Pippa Cola, Prairie Mills, Okapi, Thump.
- Section Ironhide:
  - Heading (level 3): "Ironhide"
  - Copy (verbatim, TERPOTONG di observasi — jangan lengkapi): "The signature partnership. Loom Works Press is the face of Ironhide football — custom game-day cleats, des…"
  - Tautan: "VIEW ALL"
- Isi untuk kemitraan lain (Surgeade, Pippa Cola, Prairie Mills, Okapi, Thump): tidak tercatat di research file — apakah tiap tombol menampilkan section serupa TIDAK terverifikasi; lihat section 12.
- Sitehonors menyebut "Partnerships Interaction" — perilaku klik tombol pemilih TIDAK terverifikasi di observasi live.

### 7.5 Quote heading
- Heading (verbatim, huruf kapital semua): "21 IS GONNA GO OUT THERE AND MAKE A PLAY"
- Teks lain di sekitar quote (atribusi, paragraf): tidak tercatat — lihat section 12.

### 7.6 Photo gallery
- Galeri berupa TAUTAN (links), berurutan seperti tercatat:
  1. "All-hands at Ironhide HQ"
  2. "White on white, road game"
  3. "Aubenne, all white"
  4. "Loom Works Press in a sparkly suit"
  5. "Jets camp days"
  6. "Suited for the honors"
  7. "Big in Lanhai"
  8. "On set with Pippa Cola"
  9. "Orchard Gardens, off duty"
  10. "Touchdown, Union Trust"
  11. "Aubenne tailoring"
  12. "Aubenne streets"
  13. "Rain check, Aubenne"
  14. "Coliseu moment"
  15. "Furnace Field nights"
  16. "Hoshigawa drip"
- Plus sebuah gambar: "Loom Works Press in his Raiders helmet"
- Isi foto tiap tautan galeri (apa yang tampak di tiap foto), caption, dan tujuan tautan: tidak tercatat — lihat section 12.

### 7.7 Footer
- Navigasi footer, berurutan: Home, On-Field, Off-Field, Foundation, Partnerships, Journal, Inquiries.
- Tautan: "Open journal"
- Tautan sosial: Instagram, TikTok, X, Twitch.
- Kredit/teks (verbatim): "A Gathering Project", Privacy, Terms, "©2026 Loom Works Press", "Site by Stitchlab".
- Kontrol suara: "Turn sound off" (ditampilkan ditekan / shown pressed, dideskripsikan sebagai "Sound on").
- Yang TIDAK tercatat: alamat email mailto (hanya "kontak mailto" yang dicatat Fase 0, tanpa alamat); URL profil sosial; teks Privacy/Terms lengkap; posisi persis tiap elemen footer — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Preloader dengan retry: layar loading "Still loading the experience." + tombol "Retry loading" + logo "LW". Load pertama macet di 86%; perilaku retry TIDAK terverifikasi (lihat §7.1).
- Record-card buttons: lima kartu rekor masing-masing sebuah tombol (§7.3). Perilaku klik TIDAK terverifikasi.
- Partnership selector buttons: enam tombol kemitraan (§7.4). Perilaku klik (apakah mengganti section yang tampil) TIDAK terverifikasi.
- Photo gallery: tautan-tautan galeri (§7.6). Perilaku klik TIDAK terverifikasi.
- Footer nav: tautan antar-halaman (§2, §7.7).
- Social links: Instagram, TikTok, X, Twitch (§7.7).
- Sound toggle: kontrol "Turn sound off" / "Sound on" (§7.7). Perilaku audio TIDAK terverifikasi.
- Intro animation: TERAMATI — terowongan/grid garis emas wireframe dengan figur jersey No. 21 di tengah, latar gelap berasap (§7.2).
- Animasi lain (Button Hover, Cards Scroll Transition, Page Transition, Off-field card throw, Scroll-pinned): hanya label dari Sitehonors — TIDAK terverifikasi di observasi live; lihat section 12.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Intro animation (terowongan wireframe emas) | load | Klaim riset Fase 1: terowongan/grid garis emas wireframe dengan garis-garis yang bertemu (converging lines) dan figur samar jersey No. 21 di tengah, latar gelap berasap | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026 membuka langsung dengan video fullscreen "The Catch" lalu portrait, tanpa terowongan wireframe yang terlihat; lihat §12 |
| 2 | Preloader (macet 86%) | load | Layar loading "Still loading the experience." + tombol "Retry loading" + logo "LW"; load pertama macet di 86%; perilaku retry tidak terverifikasi; tidak teramati ulang di observasi live 23 Nov 2026 (load berhasil langsung ke video hero) | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Button Hover | hover | Hanya label dari Sitehonors; perilaku hover persis tidak terverifikasi di observasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tombol dan catat efeknya |
| 4 | Cards Scroll Transition | scroll | Hanya label dari Sitehonors; perilaku transisi kartu saat scroll tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll section kartu rekor dan amati transisinya |
| 5 | Page Transition | klik | Hanya label dari Sitehonors; perilaku transisi antar-halaman tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pindah halaman dan amati transisinya |
| 6 | Off-field card throw | klik | Hanya label dari Sitehonors; perilaku "card throw" di halaman Off-Field tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman Off-Field dan amati card throw |
| 7 | Off-field Page Scroll (scroll-pinned) | scroll | Hanya label dari Sitehonors; perilaku scroll halaman Off-Field tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman Off-Field dan amati perilakunya |
| 8 | Record Books Carousel | klik | Hanya label dari Sitehonors (elemen yang disorot); perilaku carousel tidak terverifikasi. Observasi live 23 Nov 2026: lima kartu highlight tampil sebaris dengan foto dan statistik; entrance kartu tidak tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati carousel record books dan catat kontrol serta perilakunya |
| 9 | Signature Moments scroll | scroll | Hanya label dari Sitehonors; perilaku scroll section Signature Moments tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll section Signature Moments dan amati perilakunya |
| 10 | Partnerships Interaction (tab switch) | klik tab kemitraan | Klik tab (dites: "Surgeade") menukar konten instan dalam frame yang sama: wordmark "PARTNERSHIPS" raksasa bertekstur pebble ungu di belakang dua polaroid miring, heading "Surgeade" + deskripsi di kiri, dot-navigation kiri pindah ke dot ke-2 (elongated). Tab lain: Ironhide, Pippa Cola, Prairie Mills, Okapi, Thump | Selesai <~1 detik; crossfade vs cut tidak dibedakan; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Hero video → portrait transition | load, lalu scroll/waktu | Dibuka dengan video fullscreen "The Catch" (one-handed grab vs. Stags, "4TH & 21 · 32-YARD ONE-HANDED GRAB"); lalu berganti ke portrait studio hitam-putih Loom Works Press berkacamata; 30,61% pixel yang di-sample berubah dalam 4,71 detik sepanjang transisi | ~5 detik sampai transisi selesai; timing cut/fade persis tidak tercatat; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Video di dalam lensa kacamata | otomatis, kontinu | Di portrait, klip game hanya main di dalam dua lensa kacamata — refleksi berubah (scene pemain oranye/kuning → scene hijau lebih gelap) sementara portrait sendiri tetap diam | Loop kontinu; panjang klip tidak tercatat; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Scroll-linked polaroid stack | scroll | Band foto polaroid miring yang bertumpuk (jaket pink, headphone, kacamata merah) berada di atas teks outline raksasa ("I W… TO RE… OR MOR… BALL"); foto-foto mengipasi/menutupi teks saat halaman di-scroll, foto berbeda terlihat di posisi scroll berbeda | Scroll-linked; tanpa durasi tetap; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Partner logo marquee | otomatis, kontinu | Strip logo bawah (Thump, Barrow's, Union Trust, XP Sports, Tiny Emperor, B&H, Slumber Index, Ironhide…) scroll horizontal — logo paling kiri terpotong di tengah scroll dan set yang terlihat berbeda antar tampilan | Kontinu; kecepatan/durasi loop tidak tercatat; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Highlight-card modal ("Open …") | klik tombol kartu | Lima kartu highlight masing-masing punya tombol ("Open …"); modal/video yang dibukanya tidak dibuka saat observasi, jadi gerakannya belum terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Open The Catch" dan tombol kartu lain, amati modal/video yang terbuka |
- State komponen: loading state teramati (loader + macet 86%). Empty/no-data, error (selain macet 86%), hover, aktif/terpilih, nonaktif: TIDAK terverifikasi sistematis — lihat section 12.
- Filter/sort/search, pagination, "load more", infinite scroll: tidak tercatat di research file — lihat section 12.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di homepage.
- Satu-satunya alur yang tercatat: navigasi antar-halaman lewat tautan footer (Home / On-Field / Off-Field / Foundation / Partnerships / Journal / Inquiries) dan "Open journal".
- Halaman Inquiries TIDAK dibuka — apakah ada form di sana TIDAK terverifikasi; lihat section 12. Tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Observasi live: hanya teks/DOM homepage dan visual intro yang terverifikasi. Ukuran viewport observasi TIDAK tercatat di research file.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Apakah ada menu hamburger di mobile: BELUM TERVERIFIKASI (tidak ada menu atas di observasi; navigasi ada di footer).

## 11. YANG TIDAK ADA
- Tidak ada harga di homepage (tercatat di research file).
- Tidak ada menu atas / header navigasi — navigasi utama ada di footer (§2).
- Tidak ada login/paywall (Fase 0).
- Tidak ada toggle gelap/terang (Fase 0).
- Tidak ada tombol CTA yang tercatat di hero (tidak ada tombol yang tercatat di §7.2 — ketiadaan ini hanya sebatas catatan; lihat section 12).
- Tidak ada form, keranjang, checkout, atau harga jual yang teramati di homepage.

## 12. YANG BELUM PASTI
- Kelanjutan kalimat hero setelah "From a St. Ellen, Delta County to the Grand Gala runway. Every move Loom Works Press makes carries intention, style," — terpotong di observasi; JANGAN dilengkapi dengan karangan.
- Kelanjutan copy Ironhide setelah "The signature partnership. Loom Works Press is the face of Ironhide football — custom game-day cleats, des…" — terpotong di observasi; JANGAN dilengkapi dengan karangan.
- Load pertama macet di 86% ("Still loading the experience. Retry loading") — apakah itu perilaku normal situs (loading berat) atau gangguan sesi observasi TIDAK terverifikasi; apakah klik "Retry loading" berhasil juga TIDAK terverifikasi (klik gagal dengan browser screenshot error; intro muncul kemudian tanpa retry yang berhasil).
- Isi sub-page On-Field, Off-Field, Foundation, Partnerships, Journal, dan Inquiries TIDAK DIBUKA saat observasi — hanya homepage yang terverifikasi. Jangan karang isi sub-page. Halaman-halaman itu di replika dibangun sebagai halaman sederhana berdasarkan struktur yang diketahui (navigasi footer yang sama) dan ditandai belum terverifikasi.
- Entri Journal (judul, tanggal, isi artikel di bawah /journal): tidak terverifikasi.
- Halaman 404 ("Loom Works Press 404 Page" menurut Sitehonors): tidak dibuka; tampilannya tidak terverifikasi.
- Judul halaman (title tag), meta description, dan favicon: tidak tercatat di research file.
- Teks tanda tangan emas (gold handwritten-style signature): ada, tetapi teksnya tidak tercatat.
- Alamat email mailto di footer dan URL profil sosial (Instagram, TikTok, X, Twitch): tidak tercatat.
- Isi lengkap Privacy dan Terms (hanya kata "Privacy" dan "Terms" yang tercatat di footer): tidak terverifikasi.
- Warna latar terang section isi yang persis, lebar maksimum, padding sisi, jarak antar-section, radius sudut, bayangan, garis pemisah: tidak tercatat di research file.
- Model interaksi persis: Record Books Carousel vs scroll (Sitehonors: "Record Books Carousel", "Signature Moments scroll"); perilaku klik kartu rekor; perilaku klik tombol kemitraan ("Partnerships Interaction"); "Off-field card throw"; "Cards Scroll Transition"; "Page Transition"; "Button Hover" — semuanya label Sitehonors yang TIDAK terverifikasi perilakunya di observasi live.
- Perilaku kontrol suara ("Turn sound off" / "Sound on"): audio apa yang diputar, dan apakah suara default menyala, TIDAK terverifikasi.
- Foto galeri: hanya teks tautan dan satu alt "Loom Works Press in his Raiders helmet" yang tercatat; isi tiap foto tidak terverifikasi. Foto berhak cipta: tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Elemen Three.js / 3D: teknologi tercantum di Sitehonors, tetapi Fase 0 mencatat "tanpa peta, 3D, atau embed" dan observasi hanya memverifikasi intro wireframe tunnel — sifat elemen 3D lain TIDAK terverifikasi.
- Layout tablet/mobile, viewport observasi, dan perilaku responsif: belum terverifikasi.
- Apakah ada banner cookie, popup, newsletter, atau form lain: tidak tercatat di research file — belum terverifikasi, jangan diasumsikan ada atau tidak ada di luar yang tertulis di section 11.
- Konten dinamis: journal bergaya CMS (Fase 0) — isinya bisa berubah seiring waktu; replika memakai snapshot saat observasi (22 Nov 2026).
- Revisi 23 Nov 2026 (observasi live batch 4 — inspeksi-animasi-fase2-batch4-2026-11-23.md):
  - KOpro footballIK — Intro wireframe vs hero video: riset Fase 1 mengamati intro terowongan wireframe emas yang bermain; observasi live 23 Nov 2026 membuka langsung dengan video fullscreen "The Catch" lalu portrait studio hitam-putih, tanpa terowongan wireframe yang terlihat. Belum terverifikasi apakah intro wireframe hanya main pada load pertama/setelah loader, atau sudah diganti — perlu observasi ulang dari load awal dengan memperhatikan fase loader → intro → video.
  - Partnerships Interaction kini TERVERIFIKASI (sebelumnya label Sitehonors saja): klik tab Surgeade menukar konten instan, dot-navigation pindah ke dot ke-2; crossfade vs cut belum dibedakan.
  - Gerakan baru yang tidak ada di riset Fase 1: transisi hero video → portrait (~5 detik), video di dalam lensa kacamata (loop kontinu), polaroid stack scroll-linked, dan partner logo marquee — semuanya terverifikasi live 23 Nov 2026; durasi/easing persis belum terbaca (DevTools tidak terbuka).
  - Kontrol suara: toggle "Turn sound off" teramati dengan suara on secara default (pressed state, deskripsi "Sound on"); audio sendiri tidak dinilai.
  - Modal highlight-card ("Open …") tidak dibuka saat observasi — perilakunya masih belum teramati.
