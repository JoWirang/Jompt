# SPESIFIKASI REPLIKA — Henrik Solberg Craft
# URL: https://henriksolbergcraft.example
# JENIS SITUS: Company profile (studio arsitektur), multi-page
# Tanggal observasi: 22 Nov 2026 (Fase 1 live, godly-research-2-2026-11-22.md §8;
# Fase 0, godly-fase-0-batch2-2026-11-22.md §19)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Godly tidak mempublikasikan hex atau nama font — warna dan tipografi di bawah
# dideskripsikan hanya seperti yang terlihat.
# Sumber: ~/workspace/design-prompts/godly-research-2-2026-11-22.md §8 (Fase 1)
# dan ~/workspace/replika-website/godly-fase-0-batch2-2026-11-22.md §19 (Fase 0).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

## 1. IDENTITAS
- Nama situs: Henrik Solberg Craft (Henrik Solberg Craft)
- URL: https://henriksolbergcraft.example
- JENIS SITUS: Company profile (studio arsitektur) — multi-page. Bukan toko, bukan blog, bukan SaaS, bukan portofolio satu halaman. Homepage yang diamati adalah halaman Info ("We do social space.") — menu "Info" digarisbawahi sebagai halaman saat ini.
- Judul halaman: tidak tercatat di observasi.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage / Info — https://henriksolbergcraft.example — semua section di §6 dicapai lewat scroll satu halaman. Menu header: "Projects", "Info" (digarisbawahi — halaman saat ini), "Contact". Pengalih bahasa kanan-atas: "En / 中文".
- Halaman 2: Projects — daftar proyek (dicapai dari menu header "Projects" dan dari tautan "View projects +" / "View completed projects +"). Path URL tidak tampil di tampilan homepage — tidak ditebak.
- Halaman 3: About / Team — dicapai dari footer "About" dan "Team", serta tautan "View team +" dan "View careers +". Path URL tidak tampil — tidak ditebak.
- Halaman lain yang tercantum di footer (path tidak tampil, tidak ditebak): Awards, News, Careers, Contact, Privacy Policy, Terms & Conditions.
- Halaman proyek individual: "Recent awarded projects" menaut ke halaman proyek individual, mis. Wuhan Ski Resort dan Duhui Peninsula Kunming. Path tidak tampil — tidak ditebak.
- Hierarki: homepage/Info halaman primer; Projects dan About/Team halaman sekunder; halaman proyek individual di bawah Projects. Urutan replikasi: homepage/Info, lalu Projects, lalu About/Team.
- Tautan eksternal (nama tercatat, href tidak terverifikasi): Instagram, WeChat (tombol), LinkedIn, Pinterest, Telegram, Newsletter.
- Sifat konten: STATIS (teks dan gambar tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed yang teramati di homepage. Multi-bahasa: pengalih "En / 中文" di kanan-atas header. Tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF
- Teks utama: hitam ~#000000
- Teks sekunder / body: hitam, ukuran kecil (tidak ada warna abu yang dicatat sebagai warna sekunder yang berbeda — body copy hitam di atas putih)
- Aksen: tidak ada warna aksen yang tercatat selain isi foto — satu foto dominan full-width (interior merah, rak grid merah, palem hijau, atap kaca)
- Foto hero: merah lengkung ~#C8102E (perkiraan), rak grid merah ~#D02030 (perkiraan), palem hijau ~#2E7D32 (perkiraan), atap kaca terang
- Dialog cookie: hitam (latar) dengan teks putih — "We use cookies to improve your experience. Learn more" / "OK, I accept +" / "×"
- Bar loader: hitam di atas putih — angka + bar hitam "We are Henrik Solberg Craft."
- Garis pemisah: tidak ada warna garis yang tercatat secara terpisah; desain didominasi putih/hitam.

## 4. TIPOGRAFI
- Satu keluarga font yang teramati: sans-serif polos (plain sans-serif), hitam, tanpa nama font yang dipublikasikan — jangan karang nama font.
- Display: SANGAT BESAR, rapat (tight), hitam, untuk headline hero "We do social space." dan untuk heading yang digandakan (lihat §7).
- Heading section: sans-serif besar yang sama, hitam — beberapa heading dirender GANDA/berulang (lihat §7.4, §7.6, §7.7).
- Body: sans-serif kecil, polos, hitam, rata kiri.
- Berat font: tidak ada berat yang dicatat secara terpisah per elemen (display besar hitam pekat seperti teramati; body regular). Jangan menebak berat — bangun display dengan bobot tebal seperti teramati pada headline raksasa, body regular.
- Radius sudut: tidak tercatat (desain datar, tanpa sudut membulat yang menonjol).
- Bayangan: tidak ada yang tercatat.
- Garis pemisah: tidak ada divider yang dicatat secara eksplisit antar section.

## 5. LAYOUT UMUM
- Satu halaman panjang (homepage/Info), latar putih, teks hitam, rata kiri.
- Header: satu baris — logo kiri, menu tengah ("Projects", "Info", "Contact"), pengalih bahasa kanan-atas ("En / 中文"). "Info" digarisbawahi sebagai halaman saat ini.
- Hero: headline raksasa "We do social space." di atas, lalu foto full-width di bawahnya.
- Section mengikuti satu di bawah yang lain dari atas ke bawah (§6), tanpa container sempit yang tercatat.
- Jarak antar-section dan lebar maksimum: tidak tercatat angkanya — bangun dengan padding sisi yang longgar dan jarak section yang lega seperti halaman studio minimal.
- Dialog cookie: mengambang di kanan-bawah, latar hitam.

## 6. URUTAN SECTION PER HALAMAN
Homepage / Info (atas ke bawah):
1. Loading screen (setiap kali halaman dimuat)
2. Header (logo + menu "Projects" / "Info" / "Contact" + "En / 中文")
3. Hero — "We do social space." + foto full-width interior merah
4. Intro — dua paragraf (terpotong di tampilan halaman)
5. "Our work" — heading ganda + empat paragraf (terpotong) + "View projects +" + strip thumbnail proyek
6. Definition — "Henrik Solberg Craft /klu:/ noun — Ordinary to extraordinary" + dua paragraf (terpotong)
7. "Our approach" — heading ganda + dua paragraf (terpotong)
8. "Our services" — heading ganda + delapan layanan
9. "Our offices" — tombol "Shanghai +", "Beijing +", "Hong Kong +"
10. "Our team" — heading + paragraf + "View team +" / "View careers +" + dua paragraf (terpotong)
11. "Our clients" — heading + paragraf
12. "Our awards" — paragraf + "View all awards +"
13. Counters — empat counter (semua menampilkan "0" saat observasi)
14. "Recent awarded projects" — "Wuhan Ski Resort" dan "Duhui Peninsula Kunming"
15. Footer — "Back to top" + Navigation + Social + copyright + legal + kredit
16. Dialog cookie (kanan-bawah, tidak diterima)
Halaman Projects: daftar proyek (strip thumbnail dari homepage menjadi daftar — lihat §7.5).
Halaman About/Team: shell dengan teks tim yang tercatat saja (lihat §7.10).

## 7. PER SECTION
### 7.1 Loading screen
- Latar: putih.
- Sebuah angka (terlihat pada "49") — angka loading yang menghitung naik.
- Bar hitam dengan teks "We are Henrik Solberg Craft." di atas putih.
- TIDAK ADA elemen lain yang tercatat di layar loading (tidak ada logo, tidak ada progress bar, tidak ada teks lain).
- Durasi total dan angka awal/akhir loader TIDAK tercatat — hanya angka "49" yang tertangkap visual.

### 7.2 Header (satu baris, semua halaman)
- Kiri: logo Henrik Solberg Craft — bentuk geometris hitam: half-circle (setengah lingkaran), triangle (segitiga), circle (lingkaran), square (persegi). Tidak ada teks logo yang tercatat terpisah dari bentuk geometris ini.
- Tengah: menu, berurutan: "Projects" / "Info" / "Contact". "Info" DIGARISBAWAHI — halaman saat ini.
- Kanan-atas: "En / 中文" (pengalih bahasa).
- Tidak ada: tombol CTA, kolom pencarian, ikon keranjang/akun, hamburger, jam live.

### 7.3 Hero
- Headline (sangat besar, hitam, sans-serif rapat): "We do social space."
- Di bawah headline: foto full-width — interior melengkung merah, unit rak grid merah, palem hijau, atap kaca.
- TIDAK ADA tombol, sub-teks, atau label lain di hero yang tercatat.

### 7.4 Intro
- Paragraf 1 (verbatim, terpotong di tampilan halaman): "Founded by German architect Jan Clostermann, Henrik Solberg Craft is a cosmopolitan team of Henrik Solberg Craft and designers"
- Paragraf 2 (verbatim, terpotong di tampilan halaman): "Combining smart creativity with commercial savvy, we take our clients' challenges and transform them" [cut off in page view]
- TIDAK ADA heading yang tercatat untuk section intro ini.

### 7.5 "Our work"
- Heading (verbatim, dirender GANDA seperti tercatat): "We do social space. We do social space."
- Paragraf 1 (verbatim, terpotong): "Our work focuses on the most vibrant places in today's world: retail and leisure destinations, large…" [cut off]
- Paragraf 2 (verbatim, terpotong): "We define ourselves as creators of social spaces: we design projects that place the human being at c…" [cut off]
- Paragraf 3 (verbatim, terpotong): "We deliver lively public spaces which are intimately connected to the people who use them and transf…" [cut off]
- Paragraf 4 (verbatim, terpotong): "Our experience and creative spirit enables us to take advantage of unexpected potentials, manage com…" [cut off]
- Tautan: "View projects +"
- Strip thumbnail proyek — enam thumbnail, teks alt verbatim (dipakai sebagai identitas tiap proyek; gambar aslinya tidak dideskripsikan selain alt text-nya):
  1. "retail street, mixed use, chengdu wuhou"
  2. "community mall, retail architecture, shenyang rotterdam"
  3. "retail street, mixed use, shopping mall architecture, public space"
  4. "qr code facade, interactive facade, chengdu unifun tianfu, shopping mall"
  5. "mixed use tower, hangzhou, vantone center"
  6. "retail street, cube gallery, glass curtain wall, aluminium grille facade, hangzhou xiaoshan"

### 7.6 Definition
- Baris definisi (verbatim): "Henrik Solberg Craft /klu:/ noun — Ordinary to extraordinary"
- Paragraf 1 (verbatim, terpotong): "A Henrik Solberg Craft is an idea that transforms the ordinary into something extraordinary. We strive to serve our…" [cut off]
- Paragraf 2 (verbatim, terpotong): "A Henrik Solberg Craft is a smart design that fulfils multiple objectives and connects economic, social, and environ…" [cut off]

### 7.7 "Our approach"
- Heading (verbatim, dirender GANDA seperti tercatat): "We find the Henrik Solberg Craft. We find the Henrik Solberg Craft."
- Paragraf 1 (verbatim, terpotong): "We love challenging projects. Through intense research, analysis, idea generation and refinement, we…" [cut off]
- Paragraf 2 (verbatim, terpotong): "From conception to completion, each project is advanced by a dedicated, tight-knit team of designers…" [cut off]

### 7.8 "Our services"
- Heading (verbatim, dirender GANDA seperti tercatat): "We do Inside-Outside design. We do Inside-Outside design."
- Delapan layanan — nama + deskripsi, verbatim, berurutan:
  1. "Master Planning — Civic structuring and place making"
  2. "Architecture — Integrated building development through all scales"
  3. "Façade Design — Interactive envelopes with urban impact"
  4. "Urban Renewal — Re-thinking spaces into stimulating new identities"
  5. "Landscape Design — Captivating connectivity of nature and community"
  6. "Interior Design — Unique spatial concepts for meaningful experiences"
  7. "Retail Consultancy — Innovative and efficient retail strategies"
  8. "Wayfinding and Visual Identity — Coherent visual and architectural form"
- TIDAK ADA tautan atau tombol yang tercatat di section ini.

### 7.9 "Our offices"
- Tiga tombol tertutup (collapsed buttons), verbatim: "Shanghai +", "Beijing +", "Hong Kong +".
- Isi di balik tiap tombol (alamat, kontak kantor) TIDAK tercatat — tombol-tombol ini tampil tertutup dan perilaku bukanya TIDAK terverifikasi. Jangan dikarang isinya.

### 7.10 "Our team"
- Heading (verbatim): "We are a community of optimists."
- Paragraf (verbatim): "To work at Henrik Solberg Craft means to design optimistic architecture in an ambitious and joyful spirit, transcending borders and specialisation."
- Tautan: "View team +" dan "View careers +"
- Paragraf 2 (verbatim, terpotong): "As we grow our team, we remain socially conscious and committed to foster individual development…" [cut off]
- Paragraf 3 (verbatim, terpotong): "Henrik Solberg Craft emphasises equal opportunities, and welcomes diversity and people of all backgrounds. If you wo…" [cut off]
- CATATAN: catatan tipografi di berkas observasi juga mencatat bentuk render ganda "We are a community of optimists. of optimists." — lihat §12 (konflik/ketidakpastian). Spesifikasi ini mengikuti catatan section ("We are a community of optimists.").

### 7.11 "Our clients"
- Heading (verbatim): "We work with ambitious clients."
- Paragraf (verbatim): "We share our clients' vision to create iconic destinations that positively influence the people who live, work, and play there."

### 7.12 "Our awards"
- Paragraf (verbatim): "Over the years, our projects have been internationally recognised by receiving numerous awards. We are proud to share this honour with our clients, collaborators, and contractors."
- Tautan: "View all awards +"

### 7.13 Counters
- Empat counter — SEMUANYA menampilkan "0" dalam tampilan halaman saat observasi, jadi TIDAK ADA animasi count-up yang terverifikasi. Nilai yang tampil (verbatim, seperti teramati):
  1. "Creative minds: 0 — Become part of the family! — View our team +"
  2. "Awards won: 0 — We are honoured and humbled. — View our awards +"
  3. "Projects built: 0 — With attention to detail we are devoted to realising each project's potential. — View completed projects +"
  4. "Social spaces: 0 — Social space is the Henrik Solberg Craft of every commercial project. — View projects +"
- PENTING: berkas Fase 0 mencatat statistik yang dimaksud (70 creative minds, 103 awards won, 63 projects built, 450 social spaces) — nilai itu TIDAK tampil di tampilan halaman yang diamati (semuanya "0"). Replika menampilkan "0" seperti yang teramati; selisihnya dicatat di §12. JANGAN membangun counter sebagai 70/103/63/450.

### 7.14 "Recent awarded projects"
- Dua proyek, masing-masing dengan tautan "View project +":
  1. "Wuhan Ski Resort" — "View project +"
  2. "Duhui Peninsula Kunming" — "View project +"
- Gambar/desktripsi proyek TIDAK tercatat selain nama dan tautannya.

### 7.15 Footer
- Tautan: "Back to top"
- Kolom "Navigation": Projects, About, Team, Awards, News, Careers, Contact
- Kolom "Social": Instagram, WeChat (tombol), LinkedIn, Pinterest, Telegram, Newsletter
- Baris copyright (verbatim): "Henrik Solberg Craft | All rights reserved ©2026"
- Tautan legal: "Privacy Policy", "Terms & Conditions"
- Nomor registrasi (verbatim): "(沪ICP备2021037401号-2)"
- Kredit (verbatim): "Website by Unseen Studio"
- TIDAK ADA alamat email, nomor telepon, atau alamat kantor yang tercatat di footer.

### 7.16 Dialog cookie (kanan-bawah)
- Teks (verbatim): "We use cookies to improve your experience. Learn more"
- Tombol: "OK, I accept +"
- Tombol tutup: "×"
- Status saat observasi: TIDAK diterima (dialog masih tampil). Latar dialog hitam.

## 8. KOMPONEN & INTERAKSI
- Loading screen: angka menghitung naik (terlihat pada "49") + bar hitam "We are Henrik Solberg Craft." di atas putih; muncul sebelum konten halaman.
- Logo: empat bentuk geometris hitam (half-circle, triangle, circle, square).
- Menu header: "Projects" / "Info" (digarisbawahi = aktif) / "Contact"; pengalih bahasa "En / 中文".
- Thumbnail strip: enam thumbnail proyek (§7.5) — tidak ada perilaku carousel/slider yang tercatat; tampil sebagai strip.
- Office accordions: tombol "Shanghai +", "Beijing +", "Hong Kong +" tampil TERTUTUP; perilaku buka/tutup TIDAK terverifikasi — jangan dibuat membuka isi karangan.
- Counters: menampilkan "0" untuk keempatnya saat observasi; TIDAK ADA animasi count-up yang terverifikasi (lihat §7.13).
- Tautan "View … +": "View projects +", "View team +", "View careers +", "View all awards +", "View our team +", "View our awards +", "View completed projects +", "View project +" (×2) — tujuan tiap tautan (path URL) tidak tampil di tampilan homepage.
- Dialog cookie: tampil di kanan-bawah, belum diterima; tombol "OK, I accept +" dan "×".
- TIDAK ADA: carousel yang diklik, filter/sort/pencarian, pagination, "load more", infinite scroll, form, video player, audio, peta, penampil 3D.
- State komponen: loading state teramati (loader). Empty/no-data state, error state, disabled state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: "Info" digarisbawahi di menu header.
- CATATAN PENTING: cincin orbital thumbnail berputar (spinning orbital ring) yang dideskripsikan Godly ("a spinning orbital ring of project thumbnails organized by sector around a central preview image") TIDAK MUNCUL saat observasi live — homepage saat ini adalah halaman Info dengan strip thumbnail biasa. JANGAN membangun cincin orbital.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loading screen / intro (angka menghitung naik + teks peran berganti) | load | Bar hitam dengan teks putih "We are Henrik Solberg Craft." memenuhi layar; teks peran berganti ("We are Henrik Solberg Craft. / graphic designers. / interior designers. / model makers. / project managers. / retail planners. / Henrik Solberg Craft.") lalu hero tampil: tipografi hitam raksasa "We do social space." di atas foto atrium merah; angka loader menghitung naik (terlihat pada "49" di observasi 22 Nov) | ~4 detik (total intro, observasi 23 Nov); durasi tiap langkah teks tidak tercatat | Terverifikasi (sumber: riset + observasi live 23 Nov) |
| 2 | Cincin orbital thumbnail berputar (klaim Godly) | auto | Menurut Godly: cincin orbital thumbnail berputar mengelilingi preview tengah; TIDAK MUNCUL saat observasi live — homepage saat ini halaman Info dengan strip thumbnail biasa | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari Godly; live tidak tampil) — jangan dibangun; perlu observasi ulang di halaman lain bila ada |
| 3 | Counters (Creative minds / Awards won / Projects built / Social spaces) | scroll | Keempat counter terbaca "0" di setiap pengecekan setelah scroll melewati section-nya (observasi 22 Nov dan 23 Nov); tidak ada count-up ke nilai akhir yang teramati di sesi ini — ini OBSERVASI, bukan bukti count-up tidak ada; nilai akhir (Fase 0: 70 / 103 / 63 / 450) belum teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: nilai akhir dan animasi count-up |
| 4 | Office accordions (Shanghai / Beijing / Hong Kong +) | klik | Tombol tampil TERTUTUP; perilaku buka/tutup tidak terverifikasi — percobaan klik "Shanghai plus" pada 23 Nov gagal karena tombol tidak terlihat di posisi scroll itu, dan scroll lanjut tidak membawa baris "Our offices" ke tampilan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan perilaku buka/tutup accordion |
| 5 | Dialog cookie | klik | Tampil di kanan-bawah, latar hitam; ditutup dengan tombol silang "×" pada observasi 23 Nov; tombol "OK, I accept +" belum dites diklik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov — penutupan via "×"; penutupan via "OK, I accept +" belum teramati) |
| 6 | Strip "Our work" — melengkung terikat scroll | scroll | Gambar proyek naik dan miring mengikuti busur di bawah hero, dan saat scroll gambar saat ini (pertama: "Wuhan Ski Resort", berlabel "(01)") membesar hingga memenuhi lebar viewport | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov) |
| 7 | Foto hero + strip work — tanpa gerak otomatis | auto | Foto hero statis selama tunggu 5 detik; strip work tidak auto-advance dalam waktu itu | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov — tidak ada auto-advance dalam 5 detik pengamatan) |
| 8 | Kursor kustom (titik kecil mengikuti pointer) | pointer | Titik kecil mengikuti pointer ke mana-mana; warnanya berubah mengikuti latar: teal di putih/merah, olive di gambar ski-resort biru, hitam di gambar terang | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov) |
| 9 | Scroll halus / inersia, lambat | scroll | Scrolling halus/inersia dan lambat — satu aksi scroll kena deadline tool, dan tampilan terus settling setelah berhenti scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov) |
| 10 | Section bawah fade/slide-in | scroll | Section bawah fade/slide-in dengan gap putih besar saat settling | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov) |
| 11 | Highlight wipe pada "We find the Henrik Solberg Craft." | scroll | Heading "We find the Henrik Solberg Craft." terlihat dengan blok highlight hitam menyapu kata "Henrik Solberg Craft." (teks putih di hitam) di satu pemberhentian scroll, dan tanpa highlight itu setelah scroll lewat — highlight wipe terikat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov) |
| 12 | Hover (selain kursor kustom) | hover | Tidak ada efek hover yang tercatat di luar titik kursor kustom | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: efek hover tiap elemen (tautan, thumbnail, tombol) |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik menu header → halaman Projects / Info / Contact; klik tautan "View … +" → halaman terkait; klik "Back to top" → atas halaman; klik "OK, I accept +" / "×" → menutup dialog cookie (perilaku tutup ini adalah fungsi tombolnya; dialog tidak diterima saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (tampilan halaman, 22 Nov 2026). Lebar viewport persis tidak tercatat di berkas observasi.
- Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada cincin orbital thumbnail berputar (spinning orbital ring) — dideskripsikan Godly, tapi tidak muncul live (lihat §8).
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero.
- Tidak ada popup atau modal selain dialog cookie.
- Tidak ada newsletter signup form (hanya tautan "Newsletter" di kolom Social footer).
- Tidak ada akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat.
- Tidak ada alamat email, nomor telepon, atau alamat kantor yang tercatat di footer atau di section kantor (kantor hanya tombol tertutup "Shanghai +", "Beijing +", "Hong Kong +").

## 12. YANG BELUM PASTI
- Paragraf terpotong: intro (2 paragraf), "Our work" (4 paragraf), Definition (2 paragraf), "Our approach" (2 paragraf), "Our team" (2 paragraf) — semuanya terpotong di tampilan halaman ("[cut off]"). JANGAN dilengkapi dengan karangan; tampilkan persis seperti tercatat, dengan penanda terpotong.
- Counter: tampilan halaman menunjukkan "0" untuk keempat counter, sementara berkas Fase 0 mencatat statistik yang dimaksud: 70 creative minds, 103 awards won, 63 projects built, 450 social spaces. Keduanya dicatat di sini; replika mengikuti tampilan halaman ("0"). Perlu dicek ulang di situs asli apakah counter menghitung naik saat scroll ke angka-angka itu.
- Heading tim: catatan section menulis "We are a community of optimists.", sementara catatan tipografi di berkas yang sama mencatat bentuk render ganda "We are a community of optimists. of optimists." — tidak pasti apakah heading itu sendiri digandakan seperti heading lain ("We do social space. We do social space." dst.) atau hanya pengulangan fragmen "of optimists." saat render. Spesifikasi ini mengikuti catatan section; perlu verifikasi ulang.
- Isi kantor: apa yang terbuka dari tombol "Shanghai +", "Beijing +", "Hong Kong +" (alamat/kontak) tidak terverifikasi — tombol tidak dibuka saat observasi.
- Path URL halaman: Projects, About, Team, Awards, News, Careers, Contact, Privacy Policy, Terms & Conditions, dan halaman proyek individual (Wuhan Ski Resort, Duhui Peninsula Kunming) — path tidak tampil di tampilan homepage, tidak ditebak.
- Href tautan sosial (Instagram, WeChat, LinkedIn, Pinterest, Telegram, Newsletter) — tidak terverifikasi.
- Perilaku pengalih bahasa "En / 中文" — tidak diuji (tidak diklik).
- Durasi dan angka awal/akhir loader — hanya "49" yang tertangkap; durasi total tidak tercatat.
- Foto hero dan foto thumbnail: foto berhak cipta — replika memakai pengganti yang paling mirip (deskripsi warna/isi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang teramati — semua konten statis; satu-satunya elemen yang berubah adalah angka loader.
- Godly mendeskripsikan situs ini sebagai portofolio dengan "spinning orbital ring of project thumbnails" — desain itu TIDAK muncul live pada 22 Nov 2026; kemungkinan dari desain lama atau dari halaman lain yang tidak dibuka. Jangan membangunnya tanpa verifikasi ulang.
- Revisi 23 Nov (observasi live batch 20): strip "Our work" teramati scroll-linked melengkung (gambar naik/miring mengikuti busur, gambar aktif membesar memenuhi lebar viewport) — bertentangan dengan asumsi lama bahwa strip itu grid statis (lihat laporan beda item 12); replika belum diperbarui untuk gerakan ini (revisi dokumen saja). Counter tetap "0" di semua pengecekan 23 Nov, tapi count-up TIDAK dibantah — nilai akhir belum teramati.
