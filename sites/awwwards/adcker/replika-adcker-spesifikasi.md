# Replika — Adcker — Spesifikasi

- URL: https://adcker.com/
- JENIS SITUS: Company profile / landing page agensi social media (banyak halaman)
- Tanggal observasi: 26 Nov 2026
- hex adalah perkiraan visual

Sumber kebenaran satu-satunya: laporan inspeksi visual di `~/workspace/replika-website-270/inspeksi-visual-batch5-2026-11-26.md`, bagian "## 22. Adcker" dan "Catatan penutup". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat.

## 1. IDENTITAS

- Nama situs: Adcker
- URL: https://adcker.com/
- JENIS SITUS: Company profile / landing page — agensi social media untuk brand beauty, fashion, dan wellness
- Tanggal observasi: 26 Nov 2026
- Bahasa: Inggris (semua halaman yang dikunjungi berbahasa Inggris)
- Tidak ada harga atau mata uang yang ditampilkan di mana pun di homepage maupun halaman mana pun yang dikunjungi; tidak ada toko.

## 2. PETA SITUS

- Situs ini BANYAK HALAMAN.
- Halaman utama untuk ditiru: homepage + Services + Our Work + About + detail proyek TOTY.
- Halaman / URL:
  - `/` — homepage
  - `/services/` — Services ("WHAT WE DO")
  - `/our-work/` — Our Work ("THIS IS OUR WORK")
  - `/about/` — About ("WE ARE ADCKER")
  - `/work/toty/` — detail proyek TOTY
  - Contact BUKAN halaman terpisah: menu "CONTACT" mengarah ke `/about/#contact`, yang scroll ke area kontak footer.
- Semua halaman dicapai lewat nav atas ("adcker" / "Menu"), menu overlay, footer, dan tautan di dalam halaman.
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Abu-abu muda / off-white | #EDEAE3 | Latar loader (layar penuh) dan latar utama situs |
| Hitam | #111111 | Teks utama, asterisk loader, menu overlay full-screen |
| Putih | #FFFFFF | Teks di atas menu overlay hitam |
| Abu-abu teks | #6B6B6B | Teks sekunder (perkiraan) |

- Tidak ada warna aksen cerah yang terverifikasi sebagai aksen dominan.
- Warna pasti dari stylesheet tidak terverifikasi; semua hex di atas perkiraan visual.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, huruf besar (uppercase) untuk headline besar — berat medium (teramati), bukan extra-bold.
- Font isi: sans-serif, regular, untuk paragraf dan deskripsi layanan.
- Font label: huruf kecil kapital / tracking lebar untuk label seperti "Our Services", "Featured Projects", "Brands we've worked with".
- Headline hero: "THE ART * ( ) OF HACKING" — campuran huruf kapital dengan asterisk dan kurung besar sebagai elemen visual.
- Alignment: rata kiri untuk sebagian besar teks; headline hero rata kiri.
- Ukuran relatif: headline hero sangat besar; judul section besar; teks isi sedang; label kecil.
- Line-height dan ukuran piksel pasti tidak tercatat.

## 5. LAYOUT UMUM

- Full-bleed dengan padding sisi; konten rata kiri.
- Nav atas satu baris: "adcker" kiri atas, "Menu" kanan atas.
- Jarak antar-section besar; tiap section dipisah oleh ruang kosong, bukan garis tebal yang tercatat.
- Radius sudut: tidak ada radius yang tercatat (elemen tampil bersudut tajam).
- Bayangan: tidak ada bayangan yang tercatat.
- Lebar maksimum, padding sisi, dan jarak antar-section pasti tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`/`)

1. Nav atas: "adcker" (kiri atas), "Menu" (kanan atas)
2. Hero: "THE ART * ( ) OF HACKING" + "Showreel" di samping kurung + "We're built for" (kata "SOCIAL" terungkap saat scroll) + foto hero kecil yang membesar ke full-screen saat scroll
3. "LET'S MAKE SOME NOISE" — "Our Services" — "FOR BEAUTY FASHION & WELLNESS BRANDS" + "( image ) Click me" + daftar 5 layanan bernomor
4. "Featured Projects" — TOTY, Pacifica Beauty, Pixi Beauty, Isabella Ladera + "See all our work →"
5. "Brands we've worked with" — carousel bernomor "1 / 8" sampai "8 / 8"
6. "WHAT OUR CLIENTS SAY" — testimonial Sari, TOTY
7. CTA penutup: "We don't just do social media, we master it. …" + "Don't be shy, contact us now" / "Don't be shy, contact us now →"
8. Footer: "( Menu ) Index / Services / Our Work / About", "( Reach out ) Email / Instagram", "© 2025", "By ( Emele Collab )"

### Services (`/services/`)

1. Heading "WHAT WE DO", "In 2025", "* ( ) Showreel"
2. "Our Services" + lima layanan bernomor dengan deskripsi pendek
3. Penutup "We don't just do social media, we master it." + CTA/kaki yang sama seperti homepage

### Our Work (`/our-work/`)

1. "THIS IS OUR * ( ) WORK", "Where we shine", "Projects"
2. "We craft and deliver top-tier social media solutions for visionary brands."
3. Empat proyek: TOTY, Pixi Beauty, Pacifica Beauty, Isabella Ladera
4. CTA/footer yang sama seperti homepage

### About (`/about/`)

1. "WE ARE * ( ) ADCKER"
2. "Our story is built on a deep understanding of beauty, fashion, and wellness."
3. "The team", "The minds behind the magic" — Ana Haack — Founder; Gabriela Osuna; Laisha Elkadi; Valentina Castaño
4. CTA/footer yang sama seperti homepage; area kontak di `#contact`

### Detail proyek TOTY (`/work/toty/`)

1. "TOTY's 360° social media engine, from strategy to execution, their right hand for building brand identity and digital presence across Instagram, TikTok, Facebook, UGC, paid media, and beyond."
2. Section "OUR ROLE"
3. Section "THE WORK AND" — "Full management of Instagram, TikTok, and Facebook with 25+ posts and 150+ stories monthly."; "Produced 8+ UGC and 20+ in-house TikTok videos monthly."
4. Section "OUTCOME" — "Consistent, data-driven execution drove 1.5% avg. monthly IG growth, 10% TikTok growth, and a 0.8% boost in engagement…"
5. "Gallery ( 01 )" sampai "( 09 )"
6. "Other projects you might be interested in" — Pixi Beauty, Pacifica Beauty, Isabella Ladera

## 7. PER SECTION

### 7.1 Loader (semua halaman)

- ADA di setiap load halaman dan navigasi, bukan hanya yang pertama.
- Layar penuh abu-abu muda/off-white.
- Asterisk hitam di tengah dan kurung besar "* ( [foto kecil] )" dengan persen di kanan, contoh "0%", "46%", "93%", "100%".
- TIDAK ada wordmark "adcker" atau teks lain yang ditampilkan di loader.
- Foto kecil di dalam kurung bervariasi (sepasang kekasih, wanita berbaju garis).
- Durasi yang teramati: load pertama sekitar 90 detik (0% → 01% → 05% → 46% → loaded); navigasi ulang kemudian load dalam ~20–30 detik; reload kedua mencapai 100% dalam hitungan detik.
- ANOMALI JUJUR: satu percobaan reload timeout dengan ERR_TIMED_OUT dan harus di-navigasi ulang, jadi waktu load tampaknya bergantung network/cache, bukan tetap.
- ANOMALI JUJUR (durasi loader): durasi asli sangat bervariasi antar kunjungan. Replika memakai durasi loader yang jauh lebih pendek dan wajar (sekitar 2–3 detik), BUKAN loader 90 detik. Durasi asli yang pasti tidak terverifikasi.

### 7.2 Nav atas (semua halaman)

- "adcker" (kiri atas) dan "Menu" (kanan atas) saja.
- Tidak ada tautan nav lain, tombol CTA, kolom pencarian, atau ikon keranjang/akun di nav atas.

### 7.3 Menu overlay

- Overlay hitam full-screen.
- Isi: "INDEX — Home", "SERVICES — What we do", "OUR WORK — Projects", "ABOUT — Who we are", "CONTACT — Get in touch", plus "* ( ) Showreel", "( Email )" dan "( Instagram )".
- Cara menutup overlay tidak tercatat rinci di laporan.

### 7.4 Hero homepage

- Headline, verbatim: "THE ART * ( ) OF HACKING" dengan "Showreel" di samping kurung.
- Di bawahnya: "We're built for" (kata "SOCIAL" terungkap saat scroll).
- Saat scroll, foto hero kecil membesar ke gambar full-screen.
- ANOMALI JUJUR: media hero "Showreel" TIDAK terkonfirmasi video atau foto. Elemen hero "Showreel" adalah foto diam di dalam kurung yang membesar ke full screen saat scroll; klik foto maupun kata "Showreel" tidak membuka player, modal, atau halaman baru dan tidak menampilkan kontrol play/pause, timeline, atau durasi, dan tidak ada audio yang terdengar. Apakah media hero yang diperbesar itu video atau gambar diam tidak bisa diverifikasi dari yang terlihat. Replika menampilkannya sebagai gambar (placeholder berlabel) dengan catatan jujur ini.

### 7.5 Services homepage

- "LET'S MAKE SOME NOISE" — "Our Services" — "FOR BEAUTY FASHION & WELLNESS BRANDS" dengan "( image ) Click me".
- ANOMALI JUJUR: pill "( image ) Click me" TIDAK diklik selama observasi, jadi fungsinya tidak terverifikasi. Replika menampilkan pill apa adanya tanpa fungsi yang dikarang.
- Layanan tercantum sebagai:
  - "01 Social Media Management"
  - "02 Content Creation"
  - "03 Paid Media & Ads"
  - "04 UGC"
  - "05 Brand Design & Development"
- Deskripsi layanan di halaman Services (`/services/`), yang tercatat verbatim:
  - 01: "We handle the full social ecosystem — strategy, content, posting, and community — so your brand shows up consistently and converts followers into loyal customers."
  - 04 UGC: "Real content from real people. We connect your brand with creators who produce scroll-stopping, authentic content your audience actually trusts."
  - 05: "From logos to full visual identities, we design brands that stand out, feel premium, and stay unforgettable."
  - Deskripsi layanan 02 dan 03 tidak tercatat kata per kata di laporan — tidak dikarang di replika.

### 7.6 Featured Projects homepage

- "Featured Projects" — "TOTY", "Pacifica Beauty", "Pixi Beauty", "Isabella Ladera", dengan "See all our work →".
- Urutan nama proyek di homepage seperti tercatat di atas; urutan di halaman Our Work: TOTY, Pixi Beauty, Pacifica Beauty, Isabella Ladera.

### 7.7 Brands we've worked with

- "Brands we've worked with" — carousel bernomor "1 / 8" sampai "8 / 8" (logo berupa gambar; nama brand tidak terbaca sebagai teks).
- ANOMALI JUJUR: 8 nama brand di carousel tidak terbaca (logo berupa gambar, bukan teks). Replika menampilkan 8 slide placeholder bernomor ("Brand 1" sampai "Brand 8") dengan catatan jujur bahwa nama brand tidak terverifikasi.

### 7.8 Testimonial

- "WHAT OUR CLIENTS SAY" — testimonial: "They've become an extension of our team, bringing fresh ideas and flawless execution every time." atas nama "Sari, TOTY" (peran ditampilkan sebagai "Marketing Director" di teks halaman).

### 7.9 CTA penutup + footer

- CTA penutup: "We don't just do social media, we master it. From scroll-stopping content to high-impact designs that drive real results, we make brands impossible to ignore. Let's create something unforgettable." dan "Don't be shy, contact us now" / "Don't be shy, contact us now →".
- Footer: "( Menu ) Index / Services / Our Work / About", "( Reach out ) Email / Instagram", "© 2025" dan "By ( Emele Collab )".
- Kontak hanya via email/Instagram: tautan "Email" adalah mailto:ana@adcker.com dan "Instagram" adalah https://www.instagram.com/adcker_/ (terverifikasi dari target tautan).
- Tujuan tautan "By ( Emele Collab )" tidak tercatat.

### 7.10 About — tim

- "WE ARE * ( ) ADCKER", "Our story is built on a deep understanding of beauty, fashion, and wellness.", "The team", "The minds behind the magic".
- Anggota tim: "Ana Haack — Founder", "Gabriela Osuna", "Laisha Elkadi", "Valentina Castaño".
- ANOMALI JUJUR: peran tiga anggota tim selain Ana Haack tidak terverifikasi. Replika menampilkan nama ketiganya tanpa peran yang dikarang.

### 7.11 Detail proyek TOTY

- "TOTY's 360° social media engine, from strategy to execution, their right hand for building brand identity and digital presence across Instagram, TikTok, Facebook, UGC, paid media, and beyond."
- Section "OUR ROLE" — isinya tidak tercatat kata per kata di laporan.
- Section "THE WORK AND": "Full management of Instagram, TikTok, and Facebook with 25+ posts and 150+ stories monthly."; "Produced 8+ UGC and 20+ in-house TikTok videos monthly."
- Section "OUTCOME": "Consistent, data-driven execution drove 1.5% avg. monthly IG growth, 10% TikTok growth, and a 0.8% boost in engagement…"
- "Gallery ( 01 )" sampai "( 09 )" — isi tiap gambar galeri tidak tercatat; hanya penomorannya.
- "Other projects you might be interested in" — Pixi Beauty, Pacifica Beauty, Isabella Ladera.

## 8. KOMPONEN & INTERAKSI

- Loader tampil di setiap load halaman dan navigasi (bukan hanya load pertama).
- Nav anchor/tautan halaman: klik "Menu" membuka overlay hitam full-screen; tautan menu mengarah ke halaman (INDEX — Home, SERVICES — What we do, OUR WORK — Projects, ABOUT — Who we are, CONTACT — Get in touch → /about/#contact).
- Huruf headline slide/reveal saat masuk halaman (contoh "THIS IS OUR WORK", "WE ARE ADCKER").
- Gambar hero scale naik ke full screen saat scroll.
- Section reveal saat scroll.
- Di Our Work, hover/scroll daftar proyek menampilkan foto preview besar untuk proyek yang di-highlight (TOTY, lalu Pixi Beauty).
- Section brands adalah carousel bernomor ("1 / 8" … "8 / 8").
- Tidak ada durasi animasi yang tercatat — "tidak tercatat" untuk durasi, karena tidak ada yang bisa diukur dari layar.
- Tidak ada video yang terkonfirmasi; tidak ada cookie banner, pop-up, modal, atau form.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Persen loader menghitung naik | Load halaman / navigasi | Angka persen di kanan kurung loader menghitung naik, contoh "0%", "46%", "93%", "100%" | tidak tercatat | V |
| 2 | Asterisk hitam + kurung "( foto )" di loader | Load halaman / navigasi | Layar penuh abu-abu muda menampilkan asterisk hitam di tengah dan kurung besar "* ( [foto kecil] )" | tidak tercatat | V |
| 3 | Foto kecil di kurung loader berganti | Load halaman yang berbeda | Foto kecil di dalam kurung bervariasi antar load (sepasang kekasih, wanita berbaju garis) | tidak tercatat | V |
| 4 | Loader tampil di setiap load dan navigasi | Load halaman / navigasi antar halaman | Loader muncul bukan hanya di load pertama, tetapi di setiap load halaman dan navigasi | tidak tercatat | V |
| 5 | Loader hilang, homepage tampil | Persen mencapai 100% | Loader tertutup dan konten halaman tampil | tidak tercatat | V |
| 6 | Huruf headline slide/reveal saat masuk halaman | Masuk halaman | Huruf headline slide/reveal saat masuk halaman (contoh "THIS IS OUR WORK", "WE ARE ADCKER") | tidak tercatat | V |
| 7 | Kata "SOCIAL" terungkap saat scroll | Scroll di hero | Kata "SOCIAL" setelah "We're built for" terungkap saat scroll | tidak tercatat | V |
| 8 | Foto hero kecil membesar ke full-screen saat scroll | Scroll di hero | Foto hero kecil membesar ke gambar full-screen saat scroll | tidak tercatat | V |
| 9 | Section reveal saat scroll | Scroll, saat masuk viewport | Section muncul saat di-scroll ke viewport | tidak tercatat | V |
| 10 | Menu overlay hitam full-screen terbuka | Klik "Menu" | Menu membuka sebagai overlay hitam full-screen | 1000ms, ease-custom-less (transition-all pada link menu di dalam overlay; delay stagger 0,067–0,333s; durasi overlay sendiri tidak tercatat) | V |
| 11 | Foto preview besar proyek yang di-highlight di Our Work | Hover/scroll daftar proyek | Hover/scroll daftar proyek menampilkan foto preview besar untuk proyek yang di-highlight (TOTY, lalu Pixi Beauty) | tidak tercatat | V |
| 12 | Carousel brands bernomor maju | Navigasi carousel | Carousel "Brands we've worked with" bernomor maju ("1 / 8" sampai "8 / 8") | tidak tercatat | V |
| 13 | Tautan Email | Klik "Email" | Tautan mailto:ana@adcker.com (terverifikasi dari target tautan) | tidak tercatat | V |
| 14 | Tautan Instagram | Klik "Instagram" | Tautan https://www.instagram.com/adcker_/ (terverifikasi dari target tautan) | tidak tercatat | V |
| 15 | Tautan "See all our work →" menuju Our Work | Klik "See all our work →" | Tautan dari Featured Projects menuju halaman Our Work | tidak tercatat | V |
| 16 | Fungsi pill "( image ) Click me" | Klik pill "Click me" | Pill tidak diklik selama observasi; fungsinya tidak terverifikasi | tidak tercatat | B |
| 17 | Peran tiga anggota tim selain Ana Haack | Tampil di halaman About | Nama Gabriela Osuna, Laisha Elkadi, Valentina Castaño tampil tanpa peran; peran mereka tidak terverifikasi | tidak tercatat | B |
| 18 | Deskripsi layanan 02 Content Creation dan 03 Paid Media & Ads | Tampil di halaman Services | Deskripsi kedua layanan ini tidak tercatat kata per kata di laporan | tidak tercatat | B |
| 19 | Isi section "OUR ROLE" halaman TOTY | Tampil di /work/toty/ | Judul section tercatat, isinya tidak tercatat kata per kata di laporan | tidak tercatat | B |
| 20 | Cara menutup menu overlay | Di dalam menu overlay | Cara menutup overlay (tombol close) tidak tercatat rinci di laporan | tidak tercatat | B |
| 21 | Isi Gallery TOTY (02)–(09) | Tampil di /work/toty/ | Hanya penomoran "Gallery ( 01 )" sampai "( 09 )" yang tercatat; isi tiap gambar tidak tercatat | tidak tercatat | B |
| 22 | Tujuan tautan "By ( Emele Collab )" | Klik "By ( Emele Collab )" di footer | Tujuan tautan tidak tercatat | tidak tercatat | B |
| 23 | Efek hover umum | Hover elemen lain | Efek hover di luar preview proyek Our Work tidak dites selama observasi | tidak tercatat | B |
| 24 | Layout / transisi mobile dan tablet | Ukuran layar kecil | Layout mobile/tablet tidak terverifikasi | tidak tercatat | B |
| 25 | Media hero "Showreel" video atau foto | Tampil di hero | Tidak ada kontrol, durasi, atau audio yang teramati; apakah media itu video atau foto tidak terverifikasi | tidak tercatat | B |
| 26 | Video terkonfirmasi / player / kontrol play / durasi / audio | — | Tidak ada video yang terkonfirmasi di situs: klik foto maupun kata "Showreel" tidak membuka player, modal, atau halaman baru | tidak tercatat | X |
| 27 | Cookie banner / pop-up / modal / form | — | Tidak ada cookie banner, pop-up, modal, dan form (kontak, newsletter, atau lainnya) di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 28 | Harga / mata uang | — | Tidak ada harga atau mata uang yang ditampilkan di mana pun | tidak tercatat | X |
| 29 | Wordmark "adcker" di loader | — | Tidak ada wordmark "adcker" atau teks lain yang ditampilkan di loader | tidak tercatat | X |
| 30 | Halaman Contact terpisah | — | Contact bukan halaman terpisah; menu "CONTACT" mengarah ke /about/#contact | tidak tercatat | X |
| 31 | Tombol Add to Cart / Buy / checkout | — | Tidak ada tombol beli atau checkout di situs (bukan toko) | tidak tercatat | X |

Ringkasan §8A: 15 V (terverifikasi) / 10 B (belum teramati / tidak terverifikasi) / 6 X (tidak ada di situs). Total 31 baris.

## 9. ALUR

- Masuk: load halaman → loader asterisk + "( foto )" + persen menghitung naik → 100% → homepage tampil.
- Navigasi: klik "Menu" → overlay hitam full-screen → klik item menu → loader muncul lagi → halaman tujuan tampil.
- Navigasi antar halaman: homepage → Services (`/services/`) → Our Work (`/our-work/`) → About (`/about/`) → detail TOTY (`/work/toty/`).
- Contact: klik "CONTACT" di menu → `/about/#contact` → scroll ke area kontak footer; kontak hanya via Email (mailto:ana@adcker.com) dan Instagram (https://www.instagram.com/adcker_/).
- Our Work: hover/scroll daftar proyek → foto preview besar proyek yang di-highlight tampil (TOTY, lalu Pixi Beauty).
- Brands: carousel bernomor "1 / 8" sampai "8 / 8".
- Tidak ada alur pembelian, form, checkout, atau pendaftaran.

## 10. RESPONSIF

- Observasi dilakukan di desktop (browser cloud).
- Layout mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Perilaku responsive apa pun tidak tercatat.

## 11. YANG TIDAK ADA

- Tidak ada harga atau mata uang di mana pun; tidak ada toko, keranjang, atau checkout.
- Tidak ada video yang terkonfirmasi (tidak ada player, kontrol play/pause, timeline, atau durasi).
- Tidak ada cookie banner, pop-up, modal, atau form (kontak, newsletter, atau lainnya) di halaman mana pun yang dikunjungi.
- Tidak ada wordmark "adcker" di loader.
- Tidak ada halaman Contact terpisah.
- Tidak ada tombol Add to Cart / Buy.

## 12. YANG BELUM PASTI

- Durasi loader yang pasti (sangat bervariasi antar kunjungan: sekitar 90 detik load pertama, ~20–30 detik navigasi ulang, hitungan detik di reload kedua; satu reload ERR_TIMED_OUT).
- Apakah media hero/showreel adalah video atau foto (tidak ada kontrol, durasi, atau audio yang teramati).
- Delapan nama brand di carousel "Brands we've worked with" (logo berupa gambar, bukan teks).
- Peran tiga anggota tim selain Ana Haack (Founder).
- Apa yang dilakukan pill "( image ) Click me" (tidak diklik).
- Deskripsi layanan 02 Content Creation dan 03 Paid Media & Ads (tidak tercatat kata per kata).
- Isi section "OUR ROLE" di halaman TOTY.
- Isi tiap gambar Gallery TOTY (02)–(09); hanya penomorannya yang tercatat.
- Cara menutup menu overlay dan tujuan tautan "By ( Emele Collab )".
- Efek hover umum dan layout mobile/tablet.
- Isi halaman apa pun di luar yang tercantum di atas.
