# SPESIFIKASI REPLIKA — Nolan Reyes 76
# URL: https://nolanreyes76.example
# JENIS SITUS: Portofolio (situs personal founder & designer, Leipzig)
# Tanggal observasi: 22 Nov 2026 (research OnePageGallery 14:44–14:59 WIB; Fase 0 19:30–19:44 WIB; desktop)
# Catatan: TIDAK ADA hex yang terlihat di situs asli — warna dideskripsikan sebagaimana terlihat, hex TIDAK diinventarisasi.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2026-11-22.md (bagian 7, sumber utama isi/teks)
#         ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md (bagian 07, sumber jenis situs + peta situs)
# Aturan otoritas: bila research dan Fase 0 bertentangan, spesifikasi mengikuti RESEARCH untuk isi; konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Nolan Reyes 76 (wordmark header ditulis tanpa umlaut: "Nolan Reyes 76")
- URL: https://nolanreyes76.example
- JENIS SITUS: Portofolio — situs personal founder & designer. Nolan Reyes 76 menjalankan studio tinyfolk dan komunitas folkhaus di Leipzig. Bukan toko, bukan blog, bukan SaaS, bukan company profile biasa.
- Judul halaman / judul Gallery: "Nolan Reyes 76 — founder/designer personal portfolio" (Gallery: https://nolanreyes76.example diterbitkan 12 Nov 2026, oleh Arelo Studio; gaya Minimal, Scroll Effects, Typographic; White)
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage satu kolom panjang + halaman anak studi kasus proyek + halaman anak tulisan + halaman legal. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Homepage — https://nolanreyes76.example — section: Now, Companies, Selected work, Thoughts, About, Contact (menurut Fase 0). Menurut research, urutan section homepage: Hero → Now → Companies → Own products → Projects → Services → Thoughts → Artifacts → Footer. Perbedaan urutan/nama section antara research dan Fase 0 dicatat di section 12; spesifikasi mengikuti research untuk urutan isi homepage.
- Halaman anak — studi kasus proyek di bawah /projects/… (menurut Fase 0, contoh yang teramati: /projects/sonelle, /projects/dyra, /projects/vexa, /projects/sunwake, /projects/mondo, /projects/somna). Daftar ini BERTENTANGAN dengan daftar proyek di homepage menurut research (Sonelle, Werka, Manual, glimpses.example, amae, hoova) — lihat section 12.
- Halaman anak — tulisan di bawah /thoughts/… (menurut Fase 0, contoh yang teramati: /thoughts/prompting-naturally). Judul tulisan ini tidak terekam verbatim.
- Halaman legal: Privacy (/privacy), Imprint (/imprint) — dicapai dari tautan footer.
- Tautan eksternal (menurut research, footer): ProLink, Chirp, Photogram, Orbitboard. (Menurut Fase 0, sosial di Contact: ProLink, Photogram, Read.cv, Are.na — konflik dicatat di section 12.)
- Sifat konten: STATIS (teks dan angka tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed — gambar proyek berupa still. Bahasa Inggris saja, tidak ada pengalih bahasa. Tidak ada mode gelap/terang. Latar putih, layout minimal berbasis tipe.

## 3. PALET WARNA (perkiraan visual — TIDAK ADA HEX YANG TERLIHAT DI SITUS)
- Latar halaman: putih.
- Teks utama: hitam.
- Teks sekunder: abu-abu muda (dipakai pada teks yang sedang dalam animasi blur-to-sharp sebelum menajam menjadi hitam; lihat §8).
- Aksen: highlight KUNING pada satu frasa di paragraf hero — frasa "simply know what is good". Tidak ada warna aksen lain yang terekam.
- Kartu blog: putih dengan bayangan lembut.
- Bottom bar: tidak ada warna latar yang terekam secara terpisah; tombol dan pill status di atas latar putih halaman.
- PERINGATAN: research menegaskan "no hex codes were visible on any live site or Gallery page — colours are described as seen, never invented." Karena itu spesifikasi ini TIDAK mencantumkan nilai hex apa pun. Replika memakai putih (#FFFFFF) dan hitam (#000000) sebagai pendekatan literal dari "white background, black text", dan kuning generik untuk highlight — ketiganya adalah pendekatan, bukan nilai dari stylesheet, dan dicatat sebagai batasan di laporan verifikasi.

## 4. TIPOGRAFI
- Satu keluarga sans-serif restrained (tanpa nama font yang dipublikasikan — jangan karang nama font).
- Nama "Nolan Reyes 76" adalah tipe TERBESAR di halaman.
- "Founder & Designer" di bawah nama, dalam SMALL CAPS.
- Paragraf isi: sans-serif ukuran kecil/menengah, editorial, rata kiri.
- Judul section: sans-serif, ukuran sedang (tidak ada ukuran raksasa selain nama di hero yang terekam).
- Berat font: restrained/regular-medium (teramati); tidak ada berat heavy/black yang terekam. Jangan menebak berat — tulis "regular–medium (teramati)".
- Radius sudut: kartu blog rounded (sudut membulat, ukuran tidak terekam); tombol/pill membulat. Tidak ada radius 0 yang terekam.
- Bayangan: kartu blog putih punya bayangan lembut (soft shadow). Tidak ada bayangan lain yang terekam.
- Garis pemisah: tidak ada garis pemisah yang terekam secara spesifik (baris accordion Services dipisahkan sebagai baris bernomor, bukan garis tebal).

## 5. LAYOUT UMUM
- Satu kolom editorial SEMPIT di tengah halaman, dengan whitespace yang melimpah di kiri-kanan.
- Latar putih penuh; kolom konten sempit, bukan full-bleed.
- Header: satu baris — wordmark kecil kiri, nav kanan, tautan "Let's talk".
- Bottom bar FIXED: tetap terlihat di bawah viewport — tombol "Draw on this page (E)" dan pill status "Open for new projects".
- Kartu blog "Thoughts": posisi vertikal STAGGERED (offset, tidak sejajar).
- Jarak antar-section: besar, whitespace melimpah (tidak ada nilai piksel yang terekam).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, mengikuti research):
1. Header (fixed dalam arti posisi? — header tercatat sebagai bar atas; apakah fixed saat scroll TIDAK terekam — lihat §12)
2. Hero — nama, "Founder & Designer", paragraf editorial panjang
3. Now
4. Companies
5. Own products
6. Projects
7. Services
8. Thoughts
9. Artifacts
10. Footer (Contact) + bottom bar fixed
Halaman proyek (/projects/sonelle — dibangun sebagai contoh): isi halaman studi kasus TIDAK terekam verbatim — hanya penanda (lihat §7.12).
Halaman thought (/thoughts/prompting-naturally — dibangun sebagai contoh): isi halaman tulisan TIDAK terekam verbatim — hanya penanda (lihat §7.13).
Halaman legal /privacy dan /imprint: TIDAK dibangun pada pass ini — isi tidak terekam; hanya tautan footer yang tercatat (lihat §12).

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark kecil "Nolan Reyes 76" (ditulis "Reyes", tanpa umlaut — berbeda dari nama hero "Nolan Reyes 76" yang memakai umlaut; perbedaan ini ADA di catatan dan harus dipertahankan).
- Kanan: nav, berurutan: "About" / "Companies" / "Projects" / "Services" / "Thoughts" / "Artifacts".
- Tautan "Let's talk" (di kanan, di samping/setelah nav — posisi persis relatif terhadap nav tidak terekam lebih detail).
- Tidak ada: tombol CTA lain, ikon pencarian, pengalih bahasa, hamburger (di desktop), keranjang, jam live.

### 7.2 Hero
- Nama, tipe terbesar di halaman, verbatim: "Nolan Reyes 76"
- Di bawah nama, small caps, verbatim: "Founder & Designer"
- Paragraf editorial panjang — yang terekam verbatim (fragmen, dengan bagian tengah yang tidak terekam — JANGAN dikarang; bagian yang hilang ditandai "[…]"):
  "I am the founder of Tinyfolk and Folkhaus… I love building businesses and making products. In today's world of AI generated everything, I care more than ever about craft, quality and beauty…"
- Di dalam paragraf terdapat frasa dengan HIGHLIGHT KUNING, verbatim: "simply know what is good" — posisi persis frasa ini di dalam kalimat TIDAK terekam; frasa ini ada di paragraf hero.
- TIDAK ADA tombol di hero yang terekam. Tidak ada foto hero yang terekam (foto/signature tercatat di footer, bukan di hero).
- TIDAK ADA angka/statistik di hero yang terekam.

### 7.3 Now
- Judul section, verbatim: "Now"
- Isi (verbatim, dua pernyataan):
  - "I lead Daybreak Mechanics as the Head of Design"
  - "I build Tinyfolk and Folkhaus"
- Tidak ada tanggal, angka, atau elemen lain yang terekam di section ini.

### 7.4 Companies
- Judul section, verbatim: "Companies"
- Dua kartu BESAR, masing-masing berisi nama + satu kalimat deskripsi, verbatim:
  1. "folkhaus" — "Leipzig's creative home. A community of 200+ freelancers and startups in Leipzig."
  2. "tinyfolk" — "We design and build digital products — focused, fast and beautiful."
- Nama perusahaan ditulis lowercase ("folkhaus", "tinyfolk") — pertahankan.
- Tidak ada tombol, tautan, logo gambar, atau angka lain yang terekam di kartu-kartu ini.

### 7.5 Own products
- Judul section, verbatim: "Own products"
- Empat nama produk, verbatim, tanpa deskripsi yang terekam: "Werka" / "Handbook" / "amae" / "hoova"
- Tidak ada deskripsi, tanggal, tautan, atau gambar yang terekam untuk keempat produk ini di section ini.

### 7.6 Projects
- Judul section, verbatim: "Projects"
- Enam entri bertanggal, verbatim:
  1. "Sonelle" — "Design engineer" — "2025–Present"
  2. "Werka" — "2025"
  3. "Handbook" — "2025"
  4. "glimpses.example" — "2025"
  5. "amae" — "2023"
  6. "hoova" — "2018–Present"
- Peran ("Design engineer") hanya terekam untuk Sonelle; peran untuk lima entri lain TIDAK terekam — jangan dikarang.
- Bentuk visual tiap entri (kartu/baris/gambar) TIDAK terekam secara spesifik — hanya bahwa ini "enam entri bertanggal". Di replika dibangun sebagai daftar baris sederhana (nama + peran bila ada + tanggal), tanpa gambar, dan dicatat sebagai pendekatan di laporan verifikasi.
- KONFLIK: Fase 0 mencatat halaman anak /projects/… bernama sonelle, dyra, vexa, sunwake, mondo, somna — lima dari enam nama itu (dyra, vexa, sunwake, mondo, somna) TIDAK muncul di daftar Projects menurut research. Lihat §12.

### 7.7 Services
- Judul section, verbatim: "Services"
- Empat baris ACCORDION bernomor, verbatim:
  - "01" — "Fractional design lead"
  - "02" — "Brand and product design"
  - "03" — "AI design engineering"
  - "04" — "Strategic design partner"
- Setiap baris punya ikon chevron-down.
- Isi di dalam accordion saat terbuka TIDAK terekam — jangan dikarang. Di replika, accordion tetap berfungsi buka/tutup, dan isi terbukanya berisi penanda "[Service detail not captured verbatim in the observation notes]".
- Model interaksi: ACCORDION (klik baris untuk membuka; isi tersembunyi sebelum dibuka) — BUKAN semua baris tampil sekaligus.

### 7.8 Thoughts
- Judul section, verbatim: "Thoughts"
- Dua kartu blog, putih, rounded, bayangan lembut, posisi vertikal STAGGERED (offset):
  1. Judul lengkap, verbatim: "The taste gap: why our tools are better at making than at judging"
  2. Judul TERPOTONG di catatan, verbatim sejauh yang terekam: "Let me be bold: We need the new…" — akhir judul TIDAK terekam; jangan dilengkapi.
- Tanggal, author, ringkasan, dan gambar kartu TIDAK terekam — jangan dikarang. Kartu di replika hanya berisi judul (dan tautan ke /thoughts/… bila judulnya cocok; untuk kartu kedua tidak ada tautan yang bisa dipastikan — lihat §12).

### 7.9 Artifacts
- Judul section, verbatim: "Artifacts"
- Banyak tombol kecil yang MEMBUKA DIALOG. Kategori yang terekam sebagai contoh: "posters", "motion", "brand trailer", "etc." (daftar lengkap TIDAK terekam).
- Isi dialog TIDAK terekam. Di replika, tombol membuka dialog (<dialog>) yang berisi penanda "[Artifact content not captured verbatim in the observation notes]".
- Jumlah tombol yang persis TIDAK terekam — jangan mengarang jumlah yang spesifik; replika memakai tiga tombol sesuai tiga kategori yang terekam (posters, motion, brand trailer) dan mencatatnya sebagai pendekatan di laporan verifikasi.

### 7.10 Footer (Contact)
- Email, verbatim (menurut research): "hello@nolanreyes76.example"
- Teks/tautan lain yang terekam, verbatim: "tinyfolk" / "Contact" / "Privacy" / "Imprint"
- Sosial media, verbatim (menurut research): "ProLink" / "Chirp" / "Photogram" / "Orbitboard"
- Signature dan foto: tercatat ada di footer ("signature dan foto") — isi signature TIDAK terekam verbatim; foto diganti stand-in (lihat laporan verifikasi).
- KONFLIK email: Fase 0 mencatat email Contact "hello@nolanreyes76.example" dan sosial "ProLink, Photogram, Read.cv, Are.na". Spesifikasi ini mengikuti RESEARCH (hello@nolanreyes76.example; ProLink/X/Photogram/Orbitboard). Lihat §12.
- Baris copyright / tahun / alamat: TIDAK terekam — jangan ditambahkan.

### 7.11 Bottom bar (fixed)
- Selalu terlihat di bawah viewport:
  - Tombol, verbatim: "Draw on this page (E)"
  - Pill status, verbatim: "Open for new projects"
- Menekan tombol atau tombol keyboard "E" mengaktifkan mode menggambar di halaman (lihat §8).
- Tidak ada elemen lain yang terekam di bottom bar.

### 7.12 Halaman proyek — /projects/sonelle (contoh yang dibangun)
- Judul proyek, verbatim: "Sonelle"
- Peran, verbatim: "Design engineer"
- Tanggal, verbatim: "2025–Present"
- SELURUH isi lain halaman studi kasus (deskripsi, gambar, hasil, tautan) TIDAK terekam verbatim. Di replika halaman ini hanya berisi judul + peran + tanggal + penanda "[Case-study content not captured verbatim in the observation notes]". Jangan dikarang.

### 7.13 Halaman thought — /thoughts/prompting-naturally (contoh yang dibangun)
- Slug URL, verbatim (dari Fase 0): /thoughts/prompting-naturally
- Judul tulisan dan isi TIDAK terekam verbatim. Di replika halaman ini hanya berisi slug + penanda "[Thought content not captured verbatim in the observation notes]". Jangan dikarang judul dari slug.

## 8. KOMPONEN & INTERAKSI
- Blur-to-sharp text reveal (efek PALING KHAS): saat load dan saat scroll, baris teks mulai BLUR dan ABU-ABU MUDA lalu menajam menjadi HITAM, baris demi baris. Berlaku untuk teks di seluruh halaman. Teks akhir yang bisa dibaca adalah teks verbatim di §7 — jangan bekukan keadaan blur/abu sebagai teks final.
- Fade bawah halaman: bagian bawah halaman memudarkan teks ke PUTIH (mask/fade) — teks di dekat bawah memudar menuju putih.
- Services: ACCORDION — klik baris bernomor membuka isi; ikon chevron-down di tiap baris. Isi accordion tidak terekam (lihat §7.7).
- Artifacts: tombol membuka DIALOG (modal) — bukan navigasi ke halaman baru. Isi dialog tidak terekam (lihat §7.9).
- Draw on page: menekan tombol "Draw on this page (E)" ATAU tombol keyboard "E" mengaktifkan menggambar di halaman (canvas overlay; pengguna bisa menggambar di atas halaman). Detail perilaku menggambar (warna garis, ketebalan, cara menghapus) TIDAK terekam — replika memakai garis hitam tipis sederhana dan mencatatnya sebagai pendekatan.
- Kartu blog Thoughts: posisi vertikal staggered (offset) — bukan grid sejajar.
- Pill status "Open for new projects": status statis yang tampil, bukan tautan yang terekam.
- Animasi lain: TIDAK ADA parallax atau marquee yang teramati.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 10 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Blur-to-sharp text reveal | load | Baris teks mulai blur dan abu-abu muda lalu menajam menjadi hitam, baris demi baris, saat load dan scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Fade bawah halaman | scroll | Teks di dekat bawah memudar menuju putih (mask/fade) | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Fade-in saat scroll (kartu "Thoughts", kartu "Companies", teks artikel Sonelle) | scroll | Kartu dan teks tampak semi-transparan/memudar di tepi viewport saat masuk, lalu menjadi penuh | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Hover preview proyek ("Sonelle 2026") | hover | Link yang collapsed mengembang menjadi kartu preview besar yang menampilkan UI aplikasi Sonelle ("Find speakers", ruangan Bathroom / Bedroom / Living Room / Kitchen / Study / Terrace), kartu kedua yang lebih kecil, dan label "Sonelle Side project" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Klik "Sonelle" — navigasi ke halaman proyek | klik | Klik "Sonelle" bernavigasi ke https://nolanreyes76.example artikel proyek terbuka inline | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Services accordion ("01 Fractional design lead") | klik | Klik baris "01 Fractional design lead" mengembangkannya (chevron berbalik, deskripsi muncul) sementara 02–04 tetap collapsed; isi deskripsi tidak terekam verbatim | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Klik "Available" — salin email | klik | Klik "Available" menyalin alamat email dan label berubah menjadi "Email copied" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 8 | Artifacts dialog | klik | Tombol membuka dialog (modal), bukan navigasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Draw on page | klik | Tombol "Draw on this page (E)" atau tombol keyboard "E" mengaktifkan menggambar di halaman | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | Load halaman tanpa preloader | load | Tidak ada preloader; halaman putih minimal termuat langsung dengan "Nolan Reyes 76 / Founder & Designer" dan intro | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Parallax | scroll | Tidak ada parallax atau section pinned yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman penuh, catat apakah ada parallax atau section pinned |
| 12 | Marquee | auto | Tidak ada elemen yang bergerak terus-menerus yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati halaman penuh, catat apakah ada teks berjalan atau elemen bergerak kontinu |
| 13 | Denyut titik hijau di samping "Available" | auto | Apakah titik hijau berdenyut tidak tercatat pada observasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati titik hijau beberapa detik, catat apakah berdenyut dan intervalnya |
| 14 | Video film halaman proyek Sonelle | load | Video film di halaman /projects/sonelle bertuliskan "Unable to play media." — video tidak main di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah video bisa diputar, apa konten dan durasinya |
| 15 | Perilaku menggambar (warna/ketebalan garis, cara menghapus) | mouse | Tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gambar di halaman, catat warna/ketebalan garis dan cara keluar mode |
- State komponen: loading state TIDAK terekam (tidak ada loader yang dicatat); empty/no-data, error, disabled, filter/sort/search, pagination, "load more" — TIDAK ADA di situs ini sejauh yang terekam. Hover state: tidak diverifikasi sistematis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik nav → section di homepage (About/Companies/Projects/Services/Thoughts/Artifacts); klik entri Projects → halaman studi kasus /projects/…; klik kartu Thoughts → halaman tulisan /thoughts/…; klik "Let's talk" → Contact (footer/email); klik tombol Artifacts → dialog; klik/tekan "E" → mode menggambar.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop; ukuran persis tidak terekam). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (kolom sempit tetap, nav membungkus) dan mencatatnya sebagai asumsi di laporan verifikasi.
- Tidak ada menu hamburger yang terekam di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero yang terekam; satu-satunya tautan ajakan yang terekam adalah "Let's talk" di header dan email di footer.
- Tidak ada popup, modal (selain dialog Artifacts), atau banner persetujuan cookie yang terekam.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang terekam.
- Tidak ada loader/preloader yang terekam.

## 12. YANG BELUM PASTI
- KONFLIK EMAIL FOOTER/CONTACT: research mencatat "hello@nolanreyes76.example"; Fase 0 mencatat "hello@nolanreyes76.example". Spesifikasi ini mengikuti research. Perlu dicek ulang di situs asli mana yang benar (atau apakah keduanya ada di tempat berbeda).
- KONFLIK SOSIAL: research mencatat ProLink/X/Photogram/Orbitboard (footer); Fase 0 mencatat ProLink, Photogram, Read.cv, Are.na (Contact). Spesifikasi ini mengikuti research. Perlu dicek ulang.
- KONFLIK DAFTAR PROYEK: research mencatat enam entri Projects di homepage — Sonelle, Werka, Manual, glimpses.example, amae, hoova. Fase 0 mencatat halaman anak /projects/… bernama sonelle, dyra, vexa, sunwake, mondo, somna. Hanya "sonelle" yang cocok di kedua sumber. Lima nama Fase 0 (dyra, vexa, sunwake, mondo, somna) tidak muncul di daftar research, dan lima nama research (Werka, Manual, glimpses.example, amae, hoova) tidak muncul di daftar halaman anak Fase 0. Mungkin Fase 0 menangkap halaman proyek lama/arsip, atau research hanya mencatat "Selected work" terbaru. Spesifikasi ini mengikuti research untuk isi homepage. Perlu dicek ulang di situs asli.
- KONFLIK URUTAN/NAMA SECTION: Fase 0 menyebut section homepage "Now, Companies, Selected work, Thoughts, About, Contact"; research menyebut "Now, Companies, Own products, Projects, Services, Thoughts, Artifacts" (+ Hero + Footer). "Selected work" (Fase 0) kemungkinan nama lain untuk "Projects" (research); "About" dan "Contact" (Fase 0) kemungkinan merujuk pada hero/about dan footer. Urutan persis dan apakah ada section "About" terpisah BELUM PASTI. Spesifikasi ini mengikuti research.
- Paragraf hero TIDAK TEREKAM LENGKAP: hanya fragmen yang dikutip di §7.2 yang terverifikasi verbatim; teks di antara "…"-nya tidak terekam. Frasa highlight kuning "simply know what is good" terekam, tapi posisi persisnya di dalam kalimat tidak terekam. Perlu observasi ulang paragraf hero sampai lengkap.
- Judul Thoughts kedua TERPOTONG: "Let me be bold: We need the new…" — akhir judul tidak terekam. Perlu dicek ulang.
- Isi accordion Services (01–04) TIDAK terekam. Perlu observasi ulang (klik tiap baris, salin isi verbatim).
- Daftar tombol Artifacts lengkap + isi dialog TIDAK terekam. Perlu observasi ulang.
- Deskripsi Own products (Werka, Manual, amae, hoova) TIDAK terekam. Perlu observasi ulang.
- Peran untuk lima entri Projects selain Sonelle TIDAK terekam.
- Isi halaman studi kasus /projects/sonelle dan halaman tulisan /thoughts/prompting-naturally TIDAK terekam verbatim — di replika hanya penanda.
- Isi halaman /privacy dan /imprint TIDAK terekam — halaman legal tidak dibangun pada pass ini.
- Apakah header fixed saat scroll: TIDAK terekam.
- Perilaku menggambar (warna/ketebalan garis, cara menghapus/keluar mode): TIDAK terekam.
- Detail visual yang tidak terekam: ukuran font persis, lebar kolom persis (hanya "sempit"), jarak antar-section dalam piksel, warna kuning highlight (tanpa hex), bentuk/ukuran foto footer dan signature, tampilan kartu Companies (gambar atau teks saja), bentuk visual entri Projects.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang terekam — semua konten statis sejauh yang teramati.
- Foto berhak cipta: foto di footer (dan foto proyek di halaman anak) tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK PILL "Available" vs "Open for new projects" (observasi live 23 Nov 2026): situs live menampilkan pill berlabel "Available" dengan titik hijau di sampingnya; klik menyalin alamat email dan label berubah menjadi "Email copied". Research mencatat pill bottom bar "Open for new projects". Belum pasti apakah ini elemen yang sama atau dua elemen berbeda — perlu dicek ulang di situs asli.
- Video film halaman /projects/sonelle: pada observasi live 23 Nov 2026 video bertuliskan "Unable to play media." — belum teramati apakah video bisa diputar; konten dan durasi belum terekam.
- Denyut titik hijau di samping "Available": tidak tercatat pada observasi live 23 Nov 2026 — perlu observasi ulang.
- Isi accordion "01 Fractional design lead": deskripsi terlihat muncul saat diklik (observasi live 23 Nov 2026) tapi isinya tidak terekam verbatim — perlu observasi ulang dan salin verbatim.
