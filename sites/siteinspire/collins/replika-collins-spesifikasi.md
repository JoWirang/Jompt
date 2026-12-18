# Spesifikasi Replika — Julian Weber Lab (https://julianweberlab.example)

- URL: https://julianweberlab.example
- JENIS SITUS: Company profile / agensi konsultan brand & desain (portofolio + layanan)
- Tanggal observasi: Kamis, 26 November 2026, 12:52–12:54 +03 (09:52–09:54 UTC), viewport desktop 1919×998
- Sumber: observasi visual live di browser (inspeksi-visual-batch28-2026-11-26.md, section "Julian Weber Lab")
- Catatan: nilai hex di bawah adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Julian Weber Lab
- URL: https://julianweberlab.example
- Jenis situs: konsultan brand/desain (agensi). Bukan produk SaaS: tidak ada harga, plan, trial, sign-in, atau alur pembelian di halaman mana pun yang dikunjungi.
- Judul halaman homepage: "Julian Weber Lab".

## 2. PETA SITUS

Situs banyak halaman. Halaman yang diamati dan direplikasi:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Home | / | — |
| Programs | /programs/ | Menu overlay, footer, "Explore Programs" / "All Programs (11)" di homepage |
| Arts & Culture | /arts-culture/ | Menu overlay, footer, "Explore" di homepage |
| 404 (situs) | /pricing, /blog, /careers | URL langsung (ketiganya mengembalikan halaman 404 situs, tanpa redirect) |

Redirect yang terverifikasi (bukan halaman sendiri):

- /about → redirect ke https://julianweberlab.example ("Programs | Julian Weber Lab").
- /contact → redirect ke https://julianweberlab.example ("Arts & Culture | Julian Weber Lab", H1 "Arts & Culture", "Learning to see."). Diverifikasi dua kali, sendiri dan paralel.

Halaman yang judulnya tercantum tapi TIDAK dibuka (tidak direplikasi sebagai halaman): halaman case-study individual (mis. Red Wing Shoes, Bose, Robinhood), halaman program individual, halaman kolaborasi, esai Reflection individual, dan halaman "Stories" individual.

## 3. PALET WARNA

Perkiraan visual dari screenshot:

- Latar utama: putih / off-white krem terang (perkiraan #F5F2EC) — latar homepage dan halaman konten.
- Teks utama: hitam pekat (perkiraan #111111).
- Panel video: gelap (perkiraan #1A1A1A) dengan ilustrasi di dalamnya.
- Halaman 404: latar coklat gelap (perkiraan #3A2A22) dengan teks terang.
- Aksen: tidak ada warna aksen dominan yang teridentifikasi; situs didominasi hitam-putih/krem dengan blok gambar berwarna sebagai aksen.
- Badge laurel penghargaan: teks hitam di latar terang.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, berat medium–bold untuk H1 "Rewrite your worth." dan heading besar footer "Case Studies".
- Font isi: sans-serif regular untuk teks section dan daftar.
- Heading besar rata kiri. H1 hero satu baris pendek ("Rewrite your worth.").
- Berat font persis (light/regular/medium/bold) tidak tercatat dari stylesheet — yang dipakai di build adalah grotesque medium/bold untuk heading dan regular untuk isi, sesuai kesan visual.

## 5. LAYOUT UMUM

- Layout lebar penuh dengan padding sisi yang longgar; konten rata kiri.
- Header collapsed: satu baris, wordmark kiri atas, hamburger kanan atas.
- Section ditumpuk vertikal dari atas ke bawah; jarak antar-section besar.
- Sudut panel video membulat (rounded).
- Tidak ada sidebar.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header collapsed (wordmark "Julian Weber Lab" + hamburger "open menu").
2. Hero: H1 "Rewrite your worth." (tanpa subtext, tanpa tombol CTA).
3. "8x Agency of the Year" + badge laurel penghargaan.
4. Region video (panel gelap membulat, ilustrasi tangan memegang ponsel).
5. "Programs" — "Eleven ways we help brands find and command their unique premium."
6. "Case Studies" — "Design a future so irresistible, it becomes inevitable." (region video kedua setelah "Bose").
7. "Arts & Culture" — "Learning to see." (carousel).
8. Footer — heading besar "Case Studies", link, tombol, newsletter, sosial media.

### 6.2 /programs/

1. Header (sama seperti homepage).
2. Daftar 11 program (lengkap).
3. "Our Programs Deliver Impact" (6 butir).
4. "Capabilities — Built to Move Companies Upmarket".
5. Kolase gambar case-study yang melayang (beberapa blur).
6. Footer (sama seperti homepage).

### 6.3 /arts-culture/

1. Header (sama seperti homepage).
2. H1 "Arts & Culture" — "Learning to see."
3. "Collaborations", "Gatherings", "Leadership Sojourns", "Treehaus".
4. "Reflections" — "Writing on the art—and practice—of seeing differently."
5. Footer (sama seperti homepage).

### 6.4 Halaman 404 (situs)

Latar coklat gelap, "404", teks khas per URL, tombol "Home". Tiga varian teks teramati (lihat §7.5).

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Wordmark "Julian Weber Lab" di kiri atas.
- Hamburger di kanan atas dengan label "open menu".
- Tidak ada link header lain yang terlihat sampai menu dibuka.

### 7.2 Menu overlay (full-screen, dibuka dari hamburger)

- Kiri: "Case Studies", "Programs", "Arts & Culture", "Work with us", "Team", "Careers", "Press".
- Kanan: "Stories" / "Read the latest in…" — "Resilient Futures", "Design is Enchantment", "How to Slay a Plastic Dragon", "To Be Creative, Practice", "Design Is Not What We Make", "See more".
- Bawah: newsletter "Keep up to date" / "Your email" dan "X (Twitter)", "LinkedIn", "Instagram".
- Ditutup dengan Escape (teramati). Tombol tutup eksplisit tidak tercatat.

### 7.3 Hero (homepage)

- H1: "Rewrite your worth."
- Tidak ada paragraf subtext hero dan tidak ada tombol CTA hero.
- Di bawah H1: "8x Agency of the Year" dengan badge laurel: "AdAge 2026", "AdAge 2025", "AdAge 2024", "AdAge 2023", "D&AD 2021", "AdAge 2021", "AdAge 2020", "AdAge 2019".

### 7.4 Region video (homepage, 2 region)

- Region pertama di hero; region kedua di dalam Case Studies setelah "Bose".
- Keduanya berlabel "video player" dalam struktur halaman.
- Tampilan: panel gelap membulat, ilustrasi tangan memegang ponsel (hero).
- TIDAK ada tombol play, durasi, kontrol, dan pemutaran yang terlihat yang teramati; panel menampilkan ilustrasi statis di setiap screenshot dan tidak ada gerakan yang terlihat.
- Apakah ini elemen video sungguhan atau autoplay TIDAK terverifikasi dari halaman yang terlihat.
- Replika memakai panel berlabel, BUKAN elemen video.

### 7.5 Section "Programs" (homepage)

- Judul: "Programs".
- Teks: "Eleven ways we help brands find and command their unique premium."
- Link: "Explore Programs".
- 4 program yang ditampilkan di homepage:
  - "Brand Refresh — Stay Relevant. Stay Valuable."
  - "Reposition — Don’t Become the Best. Become the Only."
  - "Expansion — Enter New Markets with an Edge."
  - "Turnaround — Make Your Next Move Your Turning Point."
- Link: "All Programs (11)".

### 7.6 Halaman /programs/ (11 program lengkap)

1. "Brand Refresh — Stay Relevant. Stay Valuable."
2. "Reposition — Don’t Become the Best. Become the Only."
3. "Premiumization — Elevate Every Signal."
4. "Expansion — Enter New Markets with an Edge."
5. "Turnaround — Make Your Next Move Your Turning Point."
6. "Scale-Up — Go From Growing Pains to High Performance."
7. "Brand Creation — Build the Next Hottest Thing."
8. "Architecture Restructure — Greater Portfolio Value. Less Confusion."
9. "Value-Market Fit — Expand Your Value. Command Your Market."
10. "Exit (IPO/Sale) — Be Designed to Attract. Positioned to Sell."
11. "Brand Merger — Turn an Addition Into a Multiplier."

"Our Programs Deliver Impact":

- "Establish Market Distinction"
- "Create Cultural Relevance"
- "Command Premium Pricing"
- "Optimize Portfolios"
- "Accelerate Growth"
- "Open Market Opportunity"

"Capabilities — Built to Move Companies Upmarket" (teks intro diringkas saat observasi: mereka bermitra dengan pemimpin yang siap menggerakkan perusahaan ke upmarket, memadukan logika komersial dengan imajinasi kreatif; teks Inggris verbatim intro tidak tercatat — lihat §12).

Kolase gambar case-study yang melayang dengan ukuran/posisi berbeda, beberapa di antaranya blur — konsisten dengan efek scroll/depth, tetapi blur/posisi statis di screenshot.

### 7.7 Section "Case Studies" (homepage)

- Judul: "Case Studies".
- Teks: "Design a future so irresistible, it becomes inevitable."
- Link: "Explore".
- 9 klien, dalam urutan ini: "Red Wing Shoes", "Target: up&up", "Bose", "Robinhood", "Arcane", "San Francisco Symphony", "Primary", "YouTube Gaming", "Cadia".
- Region video kedua terletak setelah "Bose" (lihat §7.4).
- Halaman case-study individual tidak dibuka.

### 7.8 Section "Arts & Culture" (homepage)

- Judul: "Arts & Culture".
- Teks: "Learning to see."
- Link: "Explore".
- Carousel dengan tombol "previous slide" / "next slide" (slide tidak di-advance, transisi tidak teramati).
- 10 kartu tercatat: "Hope as Defiance", "Enjoy the Rays", "Resilient Futures", "Design Is Not What We Make", "Rehearsing Tomorrow", "How to Slay a Plastic Dragon", "The Imaginals", "To Be Creative, Practice", "Design is Enchantment", "From Plastic to Seaweed".

### 7.9 Halaman /arts-culture/

- H1: "Arts & Culture".
- Teks: "Learning to see."
- Bagian yang tercantum: "Collaborations", "Gatherings", "Leadership Sojourns", "Treehaus", "Reflections".
- "Reflections" — "Writing on the art—and practice—of seeing differently." — esai: "101 Design Rules", "The Rabbit and the Banjo", "Julian Weber Lab’ Masters Series", "I Hope You Stay", "Hope as Defiance".
- Angka non-uang yang teramati di area ini: "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus), "A 10-year partnership in seeing" (David Whyte Sessions). Penempatan section persis kedua item ini tidak tercatat.

### 7.10 Footer (semua halaman)

- Heading besar: "Case Studies".
- Link: "Case Studies", "Programs", "Arts & Culture".
- Tombol: "Work with us", "Team", "Careers", "Press".
- Newsletter: label "Keep up to date", textbox email wajib dengan placeholder "Your email", tombol "subscribe to newsletter". Form TIDAK diisi/dikirim saat observasi.
- Sosial media: "X (Twitter)", "LinkedIn", "Instagram".
- TIDAK ada alamat email, nomor telepon, atau baris copyright yang terlihat di mana pun di footer.

### 7.11 Tombol "Work with us" dan "Careers" (copy-email)

- Mengkliknya tidak membuka form atau halaman — ia menyalin alamat email ke clipboard dan sebentar menampilkan tooltip "Email copied".
- Alamatnya sendiri tidak ditampilkan di teks halaman, jadi tidak dikutip di sini dan TIDAK boleh dikarang.
- Replika: tombol menampilkan tooltip "Email copied" tanpa menampilkan alamat.

### 7.12 Halaman 404 (tiga varian)

- /pricing → 404 situs: latar coklat gelap, "404", "B apologies for tysops & grammar" [sic — typo asli situs, dipertahankan], tombol "Home". Tidak ada redirect.
- /blog → 404: "404" / "Stand by." / tombol "Home", tanpa redirect.
- /careers → 404: "404" / "Would you like a tea?" / tombol "Home". Tidak ada halaman careers/jobs yang setara yang ditemukan; tombol "Careers" (menu/footer) juga hanya menyalin alamat email (tooltip "Email copied") dan tidak membuka halaman. Tidak ada daftar pekerjaan dan gaji yang terlihat di mana pun.

### 7.13 Harga / mata uang

- Tidak ada. Tidak ada angka uang yang muncul di homepage, /programs/, /arts-culture/, atau halaman 404; pencarian teks "$" tidak menghasilkan apa-apa di homepage dan di /programs/.
- Satu-satunya angka yang terlihat adalah non-uang: "8x Agency of the Year", tahun penghargaan, "All Programs (11)", "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus), "A 10-year partnership in seeing" (David Whyte Sessions).
- Tidak ada mata uang yang ditampilkan di mana pun.

### 7.14 Loader / preloader

- Tidak ada yang teramati. Homepage, /programs/, /arts-culture/, dan halaman 404 langsung ter-render saat load tanpa loading screen, spinner, atau teks progres yang terlihat. Durasi: tidak berlaku / tidak tercatat.

### 7.15 Cookie banner / pop-up / modal / form

- Tidak ada cookie/consent banner yang muncul di halaman mana pun yang dikunjungi, dan tidak ada tombol cookie yang diklik. Tidak ada pop-up yang muncul.
- Satu-satunya overlay yang terlihat adalah menu navigasi full-screen (dibuka dengan sengaja, ditutup dengan Escape).
- Satu-satunya form di situs adalah form newsletter footer/menu (lihat §7.10), yang TIDAK diisi.
- TIDAK ada form kontak di /contact atau di /arts-culture/: tidak ada field nama/pesan/subject di sana.

## 8. KOMPONEN & INTERAKSI

- Menu overlay full-screen: dibuka dari hamburger "open menu", ditutup dengan Escape.
- Carousel Arts & Culture: tombol "previous slide" / "next slide"; slide tidak di-advance saat observasi, transisi tidak teramati; auto-advance tidak teramati.
- Kolase gambar melayang di /programs/: ukuran/posisi berbeda, beberapa blur; konsisten dengan efek scroll/depth, tetapi blur/posisi statis di screenshot.
- Section terungkap saat scroll (scroll-reveal).
- Tooltip "Email copied": muncul sebentar setelah mengklik "Work with us" / "Careers".
- Region "video player": tidak ada tombol play, durasi, kontrol, dan pemutaran yang terlihat; apakah elemen video sungguhan atau autoplay tidak terverifikasi.
- Tidak ada marquee, counter animasi, animasi hover yang terkonfirmasi bergerak, loader, atau cookie banner.
- Form newsletter: satu textbox email wajib + tombol "subscribe to newsletter"; perilaku submit tidak terverifikasi (form tidak dikirim).

### §8A

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Menu overlay full-screen terbuka saat hamburger "open menu" diklik | Klik hamburger "open menu" | Overlay full-screen tampil dengan daftar navigasi kiri, "Stories" kanan, dan newsletter + sosial media di bawah | tidak tercatat | V |
| 2 | Menu overlay full-screen tertutup dengan Escape | Tekan Escape | Overlay hilang dan halaman kembali tampil | tidak tercatat | V |
| 3 | Section terungkap saat scroll (scroll-reveal) | Scroll | Section/konten halaman muncul saat halaman di-scroll | 500ms opacity cubic-bezier(.445,.05,.55,.95) + 1000ms transform cubic-bezier(.19,1,.22,1) (gambar saat muncul); 800ms clip-path + transform cubic-bezier(.19,1,.22,1) (kartu) | V |
| 4 | Tooltip "Email copied" muncul sebentar setelah klik "Work with us" / "Careers" | Klik tombol "Work with us" / "Careers" | Tooltip "Email copied" tampil sementara, lalu hilang; tidak ada form atau halaman yang terbuka | tidak tercatat | V |
| 5 | Carousel Arts & Culture: transisi slide saat tombol "previous slide" / "next slide" diklik | Klik "previous slide" / "next slide" | Slide tidak di-advance saat observasi, jadi transisi slide itu sendiri tidak teramati | tidak tercatat | B |
| 6 | Kolase gambar case-study melayang di /programs/ (efek scroll/depth, beberapa blur) | Scroll | Blur/posisi statis di screenshot; gerakan efek scroll/depth tidak teramati | tidak tercatat | B |
| 7 | Region "video player" memutar video (hero dan Case Studies setelah "Bose") | Otomatis / load halaman | Tidak ada tombol play, durasi, kontrol, atau pemutaran yang terlihat; panel menampilkan ilustrasi statis di setiap screenshot; apakah ini elemen video sungguhan atau autoplay tidak terverifikasi | tidak tercatat | B |
| 8 | Auto-advance carousel Arts & Culture | Otomatis | Tidak teramati apakah carousel berputar sendiri | tidak tercatat | B |
| 9 | Efek hover pada tombol, kartu, dan link | Hover | Tidak diuji saat observasi | 250ms (all/color) cubic-bezier(.215,.61,.355,1) (transisi umum hover/link, CSS situs) | B |
| 10 | Pengiriman form newsletter (tombol "subscribe to newsletter") | Klik "subscribe to newsletter" | Form tidak diisi/dikirim saat observasi; perilaku submit tidak terverifikasi | tidak tercatat | B |
| 11 | Perubahan header saat scroll | Scroll | Tidak tercatat apakah header berubah (menyusut/hilang/sticky) saat scroll | tidak tercatat | B |
| 12 | Loader / preloader | Load halaman | Tidak ada di situs | tidak tercatat | X |
| 13 | Cookie banner / consent banner | Load halaman | Tidak ada di situs | tidak tercatat | X |
| 14 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee yang teramati di situs | tidak tercatat | X |
| 15 | Animated counter / count-up angka | Scroll / masuk viewport | Tidak ada counter animasi yang teramati; angka tampil statis | tidak tercatat | X |
| 16 | Pop-up / modal selain menu navigasi | Otomatis / load halaman | Tidak ada pop-up atau modal lain yang muncul di halaman mana pun | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- Alur menu: klik hamburger "open menu" → overlay full-screen tampil → pilih link navigasi / "Stories" / newsletter → tutup dengan Escape.
- Alur kontak (pengganti form): klik "Work with us" atau "Careers" → alamat email disalin ke clipboard → tooltip "Email copied" tampil sebentar. Alamat email tidak ditampilkan di teks halaman.
- Alur newsletter: isi textbox email wajib (placeholder "Your email") → klik "subscribe to newsletter". Form tidak diisi/dikirim saat observasi.
- Alur carousel: klik "previous slide" / "next slide" di section Arts & Culture. Slide tidak di-advance saat observasi.
- Tidak ada alur pembelian, sign-in, atau checkout (tidak ada di situs).

## 10. RESPONSIF

- Hanya viewport desktop (1919×998) yang teramati. Layout mobile/tablet tidak terverifikasi — jangan ditebak; di build dipakai layout responsif sederhana (kolom mengecil, nav membungkus) dengan catatan bahwa perilaku mobile asli tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada harga, plan, toggle billing, free plan, atau trial di mana pun.
- Tidak ada halaman pricing yang setara (padanan terdekat adalah /programs/).
- Tidak ada loader / preloader.
- Tidak ada cookie banner / consent banner.
- Tidak ada pop-up.
- Tidak ada form kontak di mana pun (tidak ada field nama/pesan/subject di /contact atau /arts-culture/).
- Tidak ada tombol CTA di hero (tidak ada subtext hero dan tidak ada tombol hero).
- Tidak ada alamat email, nomor telepon, atau baris copyright di footer.
- Tidak ada halaman careers/jobs (tombol "Careers" hanya menyalin alamat email).
- Tidak ada elemen video yang terverifikasi (dua region "video player" tidak terkonfirmasi sebagai elemen video sungguhan atau autoplay).
- Tidak ada marquee, animated counter, atau video yang bergerak yang teramati.

## 12. YANG BELUM PASTI

- Apakah kedua region "video player" di homepage adalah elemen video sungguhan atau autoplay (tidak ada tombol play, durasi, kontrol, atau gerakan yang terlihat).
- Halaman case-study, program, kolaborasi, esai Reflection, dan "Stories" individual (judul tercantum, halaman tidak dibuka).
- Tombol "Team" dan "Press" (perilakunya tidak terverifikasi).
- Link "Explore" / "Explore Programs" / "All Programs (11)" (tujuan persisnya tidak diklik; diasumsikan mengarah ke halaman terkait).
- Tombol previous/next carousel (slide tidak di-advance; transisi tidak teramati).
- Tombol subscribe newsletter (form tidak dikirim).
- Link X (Twitter) / LinkedIn / Instagram (tidak diklik).
- Alamat email yang disalin oleh "Work with us" / "Careers" (tidak ditampilkan di teks halaman).
- Hover state.
- Teks Inggris verbatim intro "Capabilities — Built to Move Companies Upmarket" (hanya ringkasan yang tercatat saat observasi).
- Penempatan section persis "5,275 books & a cup of coffee" (Julian Weber Lab Coffeehaus) dan "A 10-year partnership in seeing" (David Whyte Sessions).
- Layout mobile/tablet (hanya viewport desktop yang teramati).
- Warna hex persis (semua hex di §3 adalah perkiraan visual).
- Halaman apa pun di luar yang tercantum di §2.
