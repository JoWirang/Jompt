# Spesifikasi Replika 1:1 — Cedar & Linen Nine

- URL situs: https://cedarlinennine.example
- JENIS SITUS: Portofolio personal-brand / blog & media (desainer/guru) — situs personal satu orang, bukan toko
- Tanggal observasi: Kamis, 26 November 2026, 12:37–12:39 +03 (live visual desktop, viewport 1919×998)
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet
- Sumber: ~/workspace/replika-website-270/inspeksi-visual-batch27-2026-11-26.md, section "## Cedar & Linen Nine"

## §1 — IDENTITAS
- Nama situs: Cedar & Linen Nine (Cedar & Linen Nine Teaches)
- URL: https://cedarlinennine.example
- Judul halaman homepage: "Cedar & Linen Nine Helps Designers Make More Money & Get Their Flowers"
- Jenis situs: situs personal-brand untuk desainer/guru Cedar & Linen Nine — newsletter mingguan gratis, artikel Learn, video dan podcast, portfolio, rekomendasi buku afiliasi. Bukan toko online.
- Tanggal observasi: Kamis, 26 November 2026, 12:37–12:39 +03, observasi visual live desktop. Tidak ada sign-in, pembelian, pengisian/pengiriman form, dan tidak ada tombol cookie/consent yang diklik.

## §2 — PETA SITUS
- Situs BANYAK HALAMAN.
- Halaman utama yang ditiru: homepage (https://cedarlinennine.example), Portfolio (https://cedarlinennine.example), halaman topik Learn — The Business of Design (https://cedarlinennine.example), dan halaman 404 Framer (untuk /pricing, /blog, /contact, /careers, dan ./design-the-agency).
- Hierarki:
  - / (homepage)
    - /learn → redirect ke /learn/the-business-of-design
    - /learn/the-business-of-design (halaman topik 1 dari 4)
    - /learn/design-leadership (halaman topik 2)
    - /learn/process-craft (halaman topik 3)
    - /learn/personal (halaman topik 4)
    - /learn/the-business-of-design/papa-bear-pricing/ (panduan gratis "PAPA BEAR PRICING")
    - /portfolio
    - /privacy (link footer, tidak dibuka saat observasi)
  - Rute yang 404 (halaman Framer "Page not found"): /pricing, /blog, /contact, /careers, ./design-the-agency (tujuan tombol "Start your quest" di homepage — dicek dengan dan tanpa trailing slash, keduanya 404).
  - /about: live hanya sebagai redirect — memuat https://cedarlinennine.example (homepage, judul yang sama); tidak ada halaman About terpisah, dan intro homepage adalah konten about.
- Tidak ada halaman di balik login/paywall yang ditemukan; tidak ada link sign-in di mana pun.

## §3 — PALET WARNA (perkiraan visual)
- Putih (latar utama): #FFFFFF — latar homepage, teks gelap di atasnya
- Hitam / nyaris hitam (teks utama, tombol pop-up survei): #111111 — teks, tombol hitam pop-up
- Pink / magenta terang (aksen utama): #FF2E7E (perkiraan) — tombol "Join 60K+ Readers", blok newsletter, manifesto raksasa, pop-up survei, ▸ di nav "Learn"
- Pink/putih bunga magnolia di foto hero (foto, bukan warna UI)
- Abu-abu gelap (hoodie dan rak buku di foto hero; foto, bukan warna UI)
- Tidak ada mode gelap/terang yang teramati.

## §4 — TIPOGRAFI
- Font situs (dinyatakan di footer): "This site is typeset in Bueno by Rajesh Rajput, Thermal by Reset Type Studio, Mark by Hannes von Döhren and Christoph Koeberlin, Manteca by Emyself Design, and Inter by Rasmus Andersson."
- Tipografi display raksasa (hero "Cedar & Linen Nine", manifesto pink "BEING A DESIGNER IS ONE OF THE BEST JOBS IN THE WORLD"): huruf kapital semua, sangat besar, bold — berat persis tidak tercatat dari stylesheet.
- Judul section ("GREATEST HITS", "ALL TOPICS", "FEATURED / MAKE MORE MONEY", "Books I'm Currently Reading"): huruf kapital semua.
- Teks isi: kalimat biasa (sentence case), rata kiri.
- Alignment: rata kiri untuk sebagian besar teks; wordmark hero "Cedar & Linen Nine" menutupi lebar viewport.

## §5 — LAYOUT UMUM
- Homepage satu halaman panjang, scroll vertikal, section berurutan dari atas ke bawah.
- Hero foto full-viewport (full-bleed) dengan tipografi raksasa putih "Cedar & Linen Nine" yang tumpang tindih di bawah foto.
- Header TIDAK sticky — ikut hilang saat scroll.
- Pop-up survei pink fixed kanan bawah (muncul setelah scroll/waktu).
- Radius sudut, lebar maksimum container, dan padding sisi: tidak tercatat secara numerik dari observasi.
- Garis pemisah antar-section: tidak tercatat secara spesifik.

## §6 — URUTAN SECTION PER HALAMAN

### Homepage (https://cedarlinennine.example)
1. Header (tidak sticky): potret bundar + wordmark "Cedar & Linen Nine" kiri; nav "Learn" (dengan ▸ pink) dan "Portfolio"; tombol pink "Join 60K+ Readers"
2. Hero: foto full-viewport Cedar & Linen Nine + tipografi raksasa putih "Cedar & Linen Nine"; H1 "I help designers make more money and get their flowers."
3. Manifesto pink raksasa: "BEING A DESIGNER IS ONE OF THE BEST JOBS IN THE WORLD" + paragraf manifesto
4. Strip logo: "I'VE SPENT THE LAST 27 YEARS WORKING FOR AND WITH SOME OF THE MOST WELL-KNOWN BRANDS IN THE WORLD" + 6 logo (nama tidak terbaca)
5. Blok newsletter pink (logo "Dan mail") — kemunculan pertama
6. "GREATEST HITS" — 3 esai
7. "ALL TOPICS" — 4 topik
8. Promo unggulan: "FEATURED / MAKE MORE MONEY" + tombol "Start your quest" + koordinat; dan "Pricing projects can feel tricky, but it doesn't have to." + tombol "Read the Free Guide"
9. "Books I'm Currently Reading" — 3 sampul buku (judul tidak terverifikasi)
10. Footer: blok newsletter (kemunculan kedua) + sosial + kredit font + versi + "Black lives matter." + copyright + "Made proudly in Philly." + link "Privacy policy"
11. Pop-up survei pink fixed kanan bawah (muncul setelah scroll/waktu)

### Portfolio (https://cedarlinennine.example)
1. Header (sama seperti homepage)
2. H1 "PORT / FOLIO" + "I built my first website in 1998…"
3. "IN TEXT" — 12 entri logo klien + kontrol "Show more"
4. "IN COLLABORATORS" — daftar nama panjang
5. "IN IMAGES" — tiga video player native + satu iframe YouTube
6. Newsletter + footer (seperti homepage)

### Halaman topik Learn — The Business of Design (https://cedarlinennine.example)
1. Header (sama seperti homepage)
2. Judul halaman: "The Business of Design: Pricing, Proposals & Profit — Cedar & Linen Nine"
3. 67 artikel bernomor (artikel, video, dan podcast tentang pricing)
4. Newsletter + footer (seperti homepage)
5. Pop-up survei pink fixed kanan bawah (juga muncul di halaman Learn)

### Halaman 404 Framer (/pricing, /blog, /contact, /careers, ./design-the-agency)
1. Judul halaman: "Page Not Found | Framer"
2. Heading "Page not found"
3. Teks "This page doesn't exist or has moved."
4. Link "Back to home"

## §7 — PER SECTION

### Homepage — Header
- Potret bundar + wordmark logo "Cedar & Linen Nine" di kiri.
- Nav: "Learn" (dengan ▸ pink) dan "Portfolio".
- Tombol pink: "Join 60K+ Readers" (pada load pertama; belakangan dalam sesi yang sama terbaca "Join 70K+ Readers" — lihat §12, angka tidak stabil).
- Header TIDAK sticky: ikut hilang saat scroll.

### Homepage — Hero
- Foto full-viewport Cedar & Linen Nine: rambut keriting, hoodie gelap, rak buku di belakang, bunga magnolia pink/putih besar di foreground.
- Tipografi raksasa putih "Cedar & Linen Nine" yang tumpang tindih di bawah foto.
- H1 di teks halaman: "I help designers make more money and get their flowers." — di screenshot atas, foto/wordmark mendominasi dan kalimat itu tidak terlihat sebagai teks di layar.
- Foto hero memuat terlambat: pada load pertama area hero hitam polos dengan hanya header yang terlihat; foto baru ter-decode dan terlihat setelah scroll menjauh dan kembali (beberapa menit dalam sesi).

### Homepage — Manifesto
- Tipografi pink raksasa: "BEING A DESIGNER IS ONE OF THE BEST JOBS IN THE WORLD"
- Diikuti: "Why aren't more designers living like it? You didn't become a designer to be bored, broke, or burned out…"
- Lalu: "Nonsense. The best designers don't just make great work."
- Lalu: "I'm living proof. Over my 28-year career, I've worked for web design companies & digital ad agencies; ran my own agency SuperFriendly for a decade and then sold it; started 5 companies; wrote 3 books; built a renowned personal brand…"
- Lalu: "You don't have to choose between a successful, lucrative career and a fulfilling personal and family life."
- Diskrepansi: manifesto menyebut "28-year career", sedangkan strip logo menyebut "27 YEARS" — didokumentasikan, jangan diperbaiki.

### Homepage — Strip logo
- Teks: "I'VE SPENT THE LAST 27 YEARS WORKING FOR AND WITH SOME OF THE MOST WELL-KNOWN BRANDS IN THE WORLD"
- 6 logo yang alt text-nya hanya "Logo", jadi nama brand tidak terbaca/dapat diverifikasi.

### Homepage — Blok newsletter (muncul 2× di homepage)
- Blok pink, logo "Dan mail".
- Teks: "Helping designers get their flowers."
- Teks: "Get articles about growing as a designer delivered directly to your inbox every Friday. Join 70K+ readers and subscribe to the Cedar & Linen Nine Teaches newsletter."
- Field: "First name", "Email address" (wajib).
- Tombol: "Subscribe".
- Form tidak diisi atau dikirim saat observasi; alur "Subscribe" tidak terverifikasi.

### Homepage — "GREATEST HITS"
- Eyebrow: "GREATEST HITS"
- Teks: "POSTS WRITTEN Since 2005 AND COUNTING"
- Teks: "I've written hundreds of articles over the years but these three essays seem to resonate with readers the most."
- "01 PAPA BEAR PRICING — A pricing framework that actually advocates for your client."
- "02 SAY, DO, SAY — The 3-step framework I use on every project."
- "03 STEALING YOUR WAY TO ORIGINAL DESIGNS — There's nothing new under the sun."

### Homepage — "ALL TOPICS"
- "01 THE BUSINESS OF DESIGN — Get paid well and build something that lasts."
- "02 DESIGN LEADERSHIP — Lead people, shape culture, and make better decisions."
- "03 PROCESS & CRAFT — Where great taste meets professional practice."
- "04 PERSONAL — Life outside the work."

### Homepage — Promo unggulan
- "FEATURED / MAKE MORE MONEY — Design the agency that funds the life you want to live."
- Tombol: "Start your quest" (link ./design-the-agency — link itu 404 JUGA; di build tombol mengarah ke halaman 404 situs, bukan halaman yang dikarang).
- Koordinat: "27.9881° N, 86.9250° E" dan "11.3733° N, 142.5917° E".
- "Pricing projects can feel tricky, but it doesn't have to."
- Tombol: "Read the Free Guide" (→ /learn/the-business-of-design/papa-bear-pricing/).

### Homepage — "Books I'm Currently Reading"
- Teks: "All links are affiliate links."
- Tiga sampul buku ditampilkan; judulnya tidak diberikan sebagai teks (hanya teks link deskriptif, mis. "MJ and Kobe's personal trainer breaks down the mindset that separates good from great…"), jadi judul tidak terverifikasi — di build dipakai panel berlabel, bukan judul karangan.

### Homepage — Footer
- Blok newsletter seperti di atas (kemunculan kedua).
- Baris sosial: LinkedIn "/in/danmall", Twitter "@Cedar & Linen Nine", YouTube "@danmallteaches", Instagram "@danmallteaches" (href: linkedin.com/in/danmall, twitter.com/danmall, youtube.com/danmallteaches, instagram.com/danmallteaches).
- "This site is typeset in Bueno by Rajesh Rajput, Thermal by Reset Type Studio, Mark by Hannes von Döhren and Christoph Koeberlin, Manteca by Emyself Design, and Inter by Rasmus Andersson."
- "This is version 6.0.60 of my personal website. Older versions: v5, v4, v3, v2 (no longer online), v1 (no longer online)."
- "Black lives matter."
- "© Cedar & Linen Nine Teaches 2005–2026. All rights reserved."
- "Made proudly in Philly. Thou shalt not steal—but feel free to remix."
- Link "Privacy policy" (./privacy).
- Tidak ada alamat email dan nomor telepon di mana pun di homepage/footer.

### Portfolio (https://cedarlinennine.example)
- Judul halaman: "Cedar & Linen Nine's Portfolio".
- H1: "PORT / FOLIO".
- Teks: "I built my first website in 1998…"
- "IN TEXT": 12 entri logo klien (nama klien tidak tercatat dari observasi — di build dipakai panel berlabel bernomor).
- Kontrol: "Show more" (tidak diklik — perilaku tidak tercatat).
- "IN COLLABORATORS": daftar nama panjang (nama-nama persis tidak tercatat dari observasi — di build dipakai panel berlabel).
- "IN IMAGES": tiga video player native, masing-masing dengan "play", "unmute" (disabled), "enter full screen" (disabled), "show more media controls", dan "video time scrubber" yang menampilkan "total time: 0:00" (alias tidak termuat), plus satu iframe "Youtube Video"; tidak ada durasi yang ditampilkan untuk semuanya dan tidak ada yang diputar. Di build dipakai panel berlabel, BUKAN elemen video.
- Deskripsi video (portfolio): "this beverage company that later exited for 8 figures."

### Halaman topik Learn — The Business of Design
- Judul halaman: "The Business of Design: Pricing, Proposals & Profit — Cedar & Linen Nine".
- 67 artikel bernomor di halaman topik itu, mis. "PAPA BEAR PRICING", "THE $100K TRAP NOBODY WARNS YOU ABOUT", "PRICING DESIGN, SECOND EDITION".
- Judul artikel lain yang terverifikasi dari observasi: "ATTRACTING 5-, 6-, AND 7-FIGURE CLIENTS", "THE ROI OF A $10 DISCOUNT", "I WOULDN'T DO IT FOR A MILLION DOLLARS".
- Deskripsi video: "How I went from a $90k salary to $231k freelancing…"
- Podcast: "How to price 7-figure design projects."
- Durasi video hanya sebagai teks: "43:37", "1:10:13", "2:00:54", "2:35:46", "47:24", "39:33", "51:39", "43:17", "44:31", "42:38", "34:48".
- Durasi podcast hanya sebagai teks: "1:00:43", "46:19", "1:11:00", "1:16:26", "45:00", "45:02", "33:09", "17:17", "50:20".
- Daftar lengkap ke-67 judul tidak tercatat dari observasi — di build hanya judul yang terverifikasi di atas yang ditulis verbatim; sisanya panel bernomor berlabel.
- Halaman topik lain (tidak dibuka detail): /learn/design-leadership, /learn/process-craft, /learn/personal.
- /learn redirect ke /learn/the-business-of-design.

### Halaman 404 Framer
- Judul halaman: "Page Not Found | Framer".
- Heading: "Page not found".
- Teks: "This page doesn't exist or has moved."
- Link: "Back to home".
- Berlaku untuk /pricing, /blog, /contact, /careers, dan ./design-the-agency. Tidak ada redirect.

### Pop-up survei (homepage dan halaman Learn)
- Panel pink fixed, kanan bawah, muncul setelah scroll/waktu (waktu pemicu persis tidak teramati).
- Heading: "What did your business bring in over the last 12 months?"
- Tombol "Close" (×).
- Lima tombol hitam: "Under $100K", "$100K – $250K", "$250K – $500K", "$500K – $1M", "Over $1M".
- Tidak diklik dan tidak ada opsi yang dipilih. Di build ditampilkan sebagai panel statis dengan catatan jujur.

### Harga / mata uang — setiap angka uang yang terlihat, persis seperti tertulis
- TIDAK ada harga produk/plan di mana pun. Tidak ada produk yang dijual dengan harga yang dinyatakan.
- Pop-up survei: "Under $100K", "$100K – $250K", "$250K – $500K", "$500K – $1M", "Over $1M".
- Deskripsi video: "How I went from a $90k salary to $231k freelancing…"
- Judul artikel: "THE $100K TRAP NOBODY WARNS YOU ABOUT", "ATTRACTING 5-, 6-, AND 7-FIGURE CLIENTS", "THE ROI OF A $10 DISCOUNT", "I WOULDN'T DO IT FOR A MILLION DOLLARS".
- Podcast: "How to price 7-figure design projects."
- Portfolio: "this beverage company that later exited for 8 figures."
- Semua angka uang memakai "$" seperti ditampilkan; tidak ada mata uang lain. Tidak ada harga plan, harga produk, jumlah billing, atau gaji di situs.

## §8 — KOMPONEN & INTERAKSI
- Header tidak sticky — ikut hilang saat scroll.
- Dropdown "Learn": mengklik dan meng-hover "Learn" di halaman topik tidak membuka menu yang terlihat dalam sesi ini, jadi isinya tidak terverifikasi.
- Tipografi display sangat besar dan gambar full-bleed bergeser/terungkap saat scroll (lihat §8A).
- Gambar hero memuat terlambat (lihat §8A); replika TIDAK mereplikasi kelambatan load.
- Angka pembaca header dan jumlah follower/subscriber footer berubah antar observasi (lihat §12) — konsisten dengan animasi count-up atau data live; tidak ada counter yang diamati cukup lama untuk diukur waktunya.
- Tidak ada marquee, carousel, atau elemen yang berputar otomatis yang terlihat.
- Tidak ada elemen video di homepage; tidak ada tombol play di DOM homepage; tidak ada autoplay yang terlihat.
- Form newsletter muncul dua kali di homepage dan lagi di halaman Learn dan Portfolio — tidak diisi/dikirim.
- Tidak ada form kontak di mana pun; tidak ada email/telepon yang dipublikasikan.
- Kontrol "Show more" Portfolio, tiga video player Portfolio, dan embed YouTube tidak diklik/diputar.
- Pop-up survei: tidak diklik, tidak ada opsi yang dipilih.
- Tidak ada cookie banner; tidak ada loader.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Wordmark hero raksasa "Cedar & Linen Nine" bergeser / terungkap saat scroll — terpotong oleh tepi viewport dan bergerak saat scroll | Scroll | Wordmark putih raksasa di atas foto hero bergeser dan terpotong tepi viewport saat halaman di-scroll | tidak tercatat | V |
| 2 | Scroll-reveal tipografi display dan gambar full-bleed — headline pink "BEING A DESIGNER IS ONE OF THE BEST JOBS IN THE WORLD", "GREATEST HITS", "FEATURED / MAKE MORE MONEY" muncul bertahap saat scroll | Scroll | Section dan headline besar muncul bertahap saat masuk viewport ketika halaman di-scroll | tidak tercatat | V |
| 3 | Foto hero memuat terlambat — area hero hitam polos saat load pertama, foto baru terlihat setelah scroll menjauh dan kembali | Load halaman / scroll | Area hero hitam polos dengan hanya header terlihat; foto ter-decode dan muncul setelah waktu/scroll | 300ms ease (opacity, inline style — fade-in gambar saat ter-decode) | V |
| 4 | Angka pembaca header berubah antar observasi — "Join 60K+ Readers" pada load pertama, "Join 70K+ Readers" belakangan dalam sesi yang sama | Load halaman / waktu | Angka pada tombol header berubah dari 60K+ menjadi 70K+ antar observasi dalam satu sesi; konsisten dengan animasi count-up atau data live, tidak diukur waktunya | tidak tercatat | V |
| 5 | Header tidak sticky — ikut hilang saat scroll | Scroll | Header (potret bundar, wordmark, nav, tombol) menghilang dari viewport saat halaman di-scroll ke bawah | tidak tercatat | V |
| 6 | Dropdown "Learn" — membuka menu | Klik / hover | Tidak tercatat — mengklik dan meng-hover "Learn" tidak membuka menu yang terlihat dalam sesi ini, isinya tidak terverifikasi | tidak tercatat | B |
| 7 | Kontrol "Show more" Portfolio — menampilkan entri logo klien tambahan | Klik | Tidak tercatat — tidak diklik, perilaku dan isi tambahannya tidak terverifikasi | tidak tercatat | B |
| 8 | Form newsletter — tombol "Subscribe" mengirim form | Klik / submit | Tidak tercatat — form tidak diisi atau dikirim, alur dan pesan hasilnya tidak terverifikasi | tidak tercatat | B |
| 9 | Pop-up survei — tombol "Close" (×) menutup panel | Klik | Tidak tercatat — tidak diklik, perilaku penutupan tidak terverifikasi | tidak tercatat | B |
| 10 | Pop-up survei — tombol opsi penghasilan ("Under $100K" dst.) memilih jawaban | Klik | Tidak tercatat — tidak diklik dan tidak ada opsi yang dipilih, alur setelah memilih tidak terverifikasi | tidak tercatat | B |
| 11 | Video player native Portfolio (3×) — memutar video | Klik | Tidak tercatat — tidak diputar, durasi tidak terlihat ("total time: 0:00"), perilaku putar tidak terverifikasi | tidak tercatat | B |
| 12 | Iframe YouTube Portfolio — memutar video | Klik | Tidak tercatat — tidak diputar, durasi dan perilaku putar tidak terverifikasi | tidak tercatat | B |
| 13 | Link sosial footer (LinkedIn, Twitter/X, YouTube, Instagram) — membuka situs eksternal | Klik | Tidak tercatat — tidak diklik, tujuan eksternal tidak dibuka | tidak tercatat | B |
| 14 | Link "Privacy policy" (./privacy) — membuka halaman privasi | Klik | Tidak tercatat — tidak diklik/dibuka | tidak tercatat | B |
| 15 | Link versi lama "v5 / v4 / v3" — membuka versi lama situs | Klik | Tidak tercatat — tidak diklik/dibuka | tidak tercatat | B |
| 16 | Link artikel / topik / buku afiliasi di halaman Learn — membuka artikel atau situs eksternal | Klik | Tidak tercatat — sebagian besar link individual tidak diklik | tidak tercatat | B |
| 17 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau teks loader yang teramati di halaman mana pun | tidak tercatat | X |
| 18 | Cookie banner / consent | Load halaman | Tidak ada di situs — pencarian teks "cookie" di homepage tidak menghasilkan konten, tidak ada teks atau tombol consent yang terlihat | tidak tercatat | X |
| 19 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 20 | Carousel yang maju otomatis | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 21 | Headline kata berputar | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 22 | Video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video dan tidak ada autoplay yang teramati di homepage | tidak tercatat | X |
| 23 | Efek kursor kustom | Gerakan mouse | Tidak ada di situs | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 18 gerakan.
## §9 — ALUR
- Newsletter: isi "First name" → isi "Email address" (wajib) → klik "Subscribe". Form tidak diisi/dikirim saat observasi; pesan sukses/error tidak tercatat.
- Pop-up survei: panel muncul setelah scroll/waktu → pilih satu dari lima opsi penghasilan ("Under $100K" / "$100K – $250K" / "$250K – $500K" / "$500K – $1M" / "Over $1M") atau klik "Close" (×). Tidak ada langkah yang dijalankan saat observasi.
- Navigasi 404: klik "Start your quest" (./design-the-agency) → halaman Framer 404 → klik "Back to home" → homepage.
- Tidak ada keranjang/checkout (bukan toko); tidak ada sign-in; tidak ada form kontak.

## §10 — RESPONSIF
- Hanya viewport desktop yang teramati (1919×998).
- Layout mobile/tablet tidak terverifikasi — tidak ditebak.
- Perilaku header saat scroll tercatat (tidak sticky); perilaku lain per ukuran layar tidak tercatat.

## §11 — YANG TIDAK ADA
- Tidak ada harga produk/plan, nama plan, toggle billing, free plan/trial di mana pun.
- Tidak ada halaman pricing (/pricing = 404).
- Tidak ada halaman About terpisah (/about redirect ke homepage).
- Tidak ada halaman blog (/blog = 404); padanannya halaman topik Learn.
- Tidak ada halaman kontak (/contact = 404); tidak ada form kontak, email, atau nomor telepon di mana pun.
- Tidak ada halaman careers (/careers = 404); tidak ada daftar pekerjaan dan gaji.
- Tidak ada halaman sign-in.
- Tidak ada loader/preloader.
- Tidak ada cookie banner.
- Tidak ada marquee, carousel otomatis, headline kata berputar, efek kursor, video autoplay.
- Tidak ada elemen video di homepage.
- Tidak ada halaman ./design-the-agency (404).

## §12 — YANG BELUM PASTI
- Angka follower/pembaca TIDAK STABIL (bukan nilai tetap): tombol header terbaca "Join 60K+ Readers" pada load pertama dan "Join 70K+ Readers" belakangan dalam sesi yang sama; jumlah sosial footer juga berubah antara dua observasi yang berjarak beberapa menit — 12:38: LinkedIn "45,601 followers • 15,979 connections", X "45,100 followers", YouTube "6,458 subscribers • 79 videos", Instagram "6,296 followers • 221 posts"; 12:39: LinkedIn "54,912 followers • 19,632 connections", X "47,965 followers", YouTube "9,370 subscribers • 104 videos", Instagram "7,183 followers • 350 posts". Ini terlihat seperti animasi count-up atau data live — jangan perlakukan salah satu snapshot sebagai nilai stabil untuk replika. Build memakai SATU nilai snapshot (observasi 12:38, header "Join 60K+ Readers") dengan catatan jujur ini.
- Apakah jumlah pembaca/follower yang berubah adalah animasi count-up, data live, atau nilai per-load — tidak terverifikasi.
- Judul 3 buku di "Books I'm Currently Reading" tidak terverifikasi (sampul hanya gambar).
- Nama 6 brand di strip logo tidak terbaca (alt hanya "Logo").
- Diskrepansi "28-year career" vs "27 YEARS" di strip logo — didokumentasikan, jangan diperbaiki.
- Dropdown "Learn" tidak terbuka saat diklik/hover — isinya tidak tercatat.
- Pemicu dan waktu persis pop-up revenue dan load gambar hero — tidak tercatat.
- Sebagian besar link individual tidak diklik: link artikel/topik/buku afiliasi, versi lama "v5 / v4 / v3", "Privacy policy" (./privacy), "but feel free to remix", kontrol "Show more" Portfolio, tiga video player Portfolio dan embed YouTube (tidak diputar), alur "Subscribe" newsletter, alur pop-up revenue, dan semua link sosial eksternal.
- Daftar lengkap ke-67 judul artikel halaman topik The Business of Design tidak tercatat (hanya contoh judul yang tercantum di §7).
- Nama-nama persis "IN COLLABORATORS" Portfolio dan nama 12 klien "IN TEXT" tidak tercatat dari observasi.
- Layout mobile (hanya viewport desktop, 1919×998).
- Semua durasi animasi: tidak tercatat.
