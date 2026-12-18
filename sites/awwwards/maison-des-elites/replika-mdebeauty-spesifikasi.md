# SPESIFIKASI REPLIKA 1:1 — Rivulet Ceramics Studio

- **URL situs:** https://rivuletceramicsstudio.example
- **JENIS SITUS:** Toko online / e-commerce (skincare mewah)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live langsung oleh pengamat, 05:04–05:09 +03)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch1-2026-11-26.md`, bagian "5. Rivulet Ceramics Studio"
- **Catatan:** nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

---

## 1. IDENTITAS

- **Nama situs:** Rivulet Ceramics Studio
- **URL:** https://rivuletceramicsstudio.example
- **Jenis situs:** Toko online / e-commerce — brand skincare mewah
- **Tanggal observasi:** 26 Nov 2026

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru: homepage + The Collection + About + Contact + Journal + Consultation.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| The Collection | /collections/all | Nav "The Collection" |
| The Masion (About) | /pages/about-us | Nav "The Masion" [sic] |
| Contact | /pages/contact | Nav "Contact" / footer "CONTACT US" |
| Journal | /blogs/all | Nav "Journal" |
| Consultation | /pages/consultation | Nav "Consultation" |
| Halaman produk individual | tidak tercatat | Dari kartu produk Collection ("QUICK VIEW" / klik produk) — tidak dibuka saat observasi |

Tidak ada halaman di balik login/paywall yang teramati. Search, Account, dan widget Rewards tidak dibuka/diklik saat observasi.

## 3. PALET WARNA

Perkiraan visual dari observasi (hex adalah perkiraan visual):

- Hitam pekat — latar loader full-screen, ruang lengkung "Beauty for Every Skin", footer gelap: `#0A0A0A` (perkiraan)
- Emas — monogram "RCS", border samping loader, garis progres loader, pill "Rewards", aksen Art-Deco/floral: `#C9A227` (perkiraan)
- Krem / putih gading — latar utama halaman: `#F7F3EC` (perkiraan)
- Putih — teks di atas hitam: `#FFFFFF` (perkiraan)
- Beige — placeholder gambar Journal saat loading lambat: `#E8DCC8` (perkiraan)

## 4. TIPOGRAFI

- Font display: serif elegan (gaya Art-Deco / mewah), huruf kapital untuk headline besar, berat medium (teramati).
- Font isi: sans-serif / serif ringan untuk teks tubuh dan label, berat regular (teramati).
- Monogram "RCS" emas di tengah nav atas.
- Headline hero huruf kapital semua, rata tengah (teramati).
- Ukuran relatif, line-height, dan nama font persis tidak terverifikasi — tidak tercatat.

## 5. LAYOUT UMUM

- Layout lebar penuh dengan konten terpusat; section bergantian latar terang dan gelap (teramati).
- Nav atas satu baris: kiri "The Masion", "Journal", "Contact", "The Collection", "Search"; tengah monogram emas "RCS"; kanan "Consultation", "Account", "Cart".
- Footer gelap dengan kolom tautan dan teks besar "Rivulet Ceramics Studio".
- Radius sudut, bayangan, dan lebar maksimum tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (atas ke bawah)

1. Nav atas
2. Hero — carousel berputar
3. "THE Rivulet Ceramics Studio CODE" (tombol bernomor "1"–"6", ikon floral dalam busur)
4. "Beauty for Every Skin"
5. "OUR PHILOSOPHY"
6. "MISSION" / "BORN BEYOND CONVENTION." / "CRAFTED TO REDEFINE EXPECTATION."
7. "MEET OUR PRODUCTS" (2 produk, tanpa harga di homepage)
8. "INGREDIENTS" (strip bergulir + tile bahan + tautan "BROWSE CATALOGUE")
9. "WHAT OUR CLIENTS SAY" / "REVIEWS THAT STOLE OUR HEARTS" (3 review, semua dari Lakeshire, Canada)
10. Footer

### 6.2 The Collection — /collections/all

1. Nav atas
2. Heading "PRODUCTS", "7 results"
3. Filter "Availability", "Price", "Sort by: Featured"
4. Grid 7 produk (nama + harga + "ADD TO CART" + "QUICK VIEW")
5. Footer

### 6.3 The Masion / About — /pages/about-us

ANOMALI (lihat §12): halaman TIDAK menunjukkan isi body utama di browser observasi — hanya nav dan footer. Replika halaman ini adalah halaman kosong (nav + footer saja).

### 6.4 Contact — /pages/contact

1. Nav atas
2. "CLIENT CARE"
3. "THE BOUTIQUE" — alamat, email, jam
4. Form kontak
5. Footer

### 6.5 Journal — /blogs/all

1. Nav atas
2. "STORIES & RITUALS"
3. Filter "ALL" / "NEWS"
4. 6 artikel
5. Footer

### 6.6 Consultation — /pages/consultation

1. Nav atas
2. "EXPERIENCE A PRIVATE CONSULTATION WITH OUR SKIN EXPERTS" / "THE ART OF PERSONALIZED SKIN CARE"
3. "RESERVE YOUR CONSULTATION"
4. Daftar ahli (2 orang) — "30 min", "English & Spanish"
5. Embed booking "SELECT A DATE & TIME"
6. Footer

## 7. PER SECTION

### 7.1 Loader (load pertama)

- Full-screen hitam dengan border samping emas gaya Art-Deco/floral.
- Garis progres emas tipis.
- Kata "OPENING" di atas persen yang naik: terlihat berturut 9%, lalu 24%, lalu 86–99%.
- Total load pertama ~10 detik atau lebih (tidak diukur pasti); homepage muncul setelah tunggu 5 detik lagi setelah 86–99%.
- Tombol bundar emas kecil dengan panah bawah di kanan bawah selama loading.
- Reload 1 dan 2: tidak ada frame loader yang tertangkap — kedua reload langsung ke homepage (loader dilewati atau terlalu singkat).
- Tidak ada loader di navigasi internal (Collection, About, Contact, Journal, Consultation).

### 7.2 Nav atas

- Kiri ke kanan: "The Masion" [sic — ejaan asli dipertahankan apa adanya], "Journal", "Contact", "The Collection", "Search".
- Tengah: monogram emas "RCS".
- Kanan: "Consultation", "Account", "Cart".
- Teks cart drawer (terlihat di struktur halaman, tidak dibuka dengan klik): "SHOPPING BAG" / "Your shopping bag is empty."
- Pill emas kecil "Rewards" (widget widget rewards) menetap di kanan bawah setiap halaman; tidak diklik.

### 7.3 Hero (homepage)

- Carousel berputar — berganti slide tanpa klik.
- Slide 1: headline "UNVEILING SKIN'S HIDDEN BRILLIANCE" di atas bunga lili dan toples emas, tombol "DISCOVER".
- Slide 2: triptych produk (Élixir du Rucher / Perle des Marées) dengan tombol "ENTER THE Rivulet Ceramics Studio".
- Semua media hero adalah gambar diam; hero BUKAN video.

### 7.4 "THE Rivulet Ceramics Studio CODE"

- Judul: "THE Rivulet Ceramics Studio CODE".
- Tombol bernomor "1"–"6" (ikon floral dalam busur).
- Isi tiap nomor tidak tercatat.

### 7.5 "Beauty for Every Skin"

- Judul: "Beauty for Every Skin".
- Subheading: "Every complexion. Every ritual. Skincare without boundaries."
- ANOMALI OBSERVASI: di scroll-through pertama, area ini sebagian besar kosong — ruang lengkung hitam dengan heading dan subheading tapi 4 gambar "column"-nya tidak terlihat di screenshot itu, meski tercantum di struktur halaman; apakah itu slow loading atau efek reveal tidak dapat dipastikan. Di build, section ini ditampilkan lengkap dengan catatan anomali.

### 7.6 "OUR PHILOSOPHY"

- Judul: "OUR PHILOSOPHY".
- Teks: "We believe performance is a discipline. Design is a responsibility and permanence is intentional."

### 7.7 "MISSION"

- Judul: "MISSION".
- Teks: "BORN BEYOND CONVENTION." / "CRAFTED TO REDEFINE EXPECTATION."

### 7.8 "MEET OUR PRODUCTS"

- Judul: "MEET OUR PRODUCTS".
- 2 produk, tanpa harga di homepage.
- Nama kedua produk tidak tercatat di section ini (produk bernama di strip Ingredients dan halaman Collection).

### 7.9 "INGREDIENTS"

- Judul section: "INGREDIENTS".
- Strip bergulir menyebut "ÉLIXIR DU RUCHER MASK" dan "PERLE DES MARÉES EYE CREAM".
- Tile bahan, masing-masing "Read more": "MANUKA HONEY 28+", "NIACINAMIDE", "KAOLIN CLAY", "PREBIOTICS", "LICORICE ROOT EXTRACT", "POTASSIUM AZELOYL DIGLYCINATE".
- Tautan di bawah "EXPLORE OUR SIGNATURE INGREDIENTS": "BROWSE CATALOGUE".

### 7.10 "WHAT OUR CLIENTS SAY"

- Judul: "WHAT OUR CLIENTS SAY".
- Subjudul: "REVIEWS THAT STOLE OUR HEARTS".
- 3 review pendek, semua dari Lakeshire, Canada; contoh inisial "K.R" / "LAKESHIRE, CANADA".
- Teks lengkap review tidak tercatat.

### 7.11 Footer

- Kolom "DISCOVER BRAND": "THE Rivulet Ceramics Studio", "CREATE ACCOUNT", "CONTACT US", "OUR CRAFT".
- Newsletter: "SUBSCRIBE TO THE" dengan field "e-mail" dan tombol "SEND" (tidak dipakai).
- Kolom "NEED HELP?": "TRACK MY ORDER", "FAQ", "FIND A STORE".
- Teks besar: "Rivulet Ceramics Studio".
- "© 2025 Rivulet Ceramics Studio. ALL RIGHTS RESERVED."
- "DEVELOPED BY" / "DESIGNED BY" / "LANTERN DESIGN AGENCY".
- Tautan: "PRIVACY POLICY", "COOKIE POLICY", "TERMS & CONDITIONS", "RETURN POLICY".

### 7.12 The Collection — /collections/all

- Heading: "PRODUCTS".
- "7 results".
- Filter: "Availability", "Price", "Sort by: Featured".
- 7 produk dengan harga "$" (tanpa kode mata uang di halaman):
  1. "Élixir du Rucher Mask — $98.00"
  2. "Élixir du Rucher Mask Duo — $148.00"
  3. "Perle des Marées Eye Cream — $98.00"
  4. "Perle des Marées Eye Cream Duo — $148.00"
  5. "The Ritual Duo — $148.00"
  6. "Anti-Blemish Cleanser — $29.00"
  7. "RCS Custom Bundle — $263.00"
- Tiap produk: "ADD TO CART" dan "QUICK VIEW".
- Harga HANYA ada di halaman Collection; tidak ada harga di homepage.

### 7.13 Contact — /pages/contact

- Judul: "CLIENT CARE".
- "THE BOUTIQUE" — "Calle del Alba 12, 00112 Solmar, Spain".
- Email: "hello@rivuletceramicsstudio.example".
- Jam: "MON - FRI | 9AM - 6PM CET".
- Form (tidak diisi): "FIRST NAME", "LAST NAME", "E-MAIL", "HOW CAN WE HELP YOU?", tombol "SEND MESSAGE".

### 7.14 Journal — /blogs/all

- Judul: "STORIES & RITUALS".
- Filter: "ALL" / "NEWS".
- 6 artikel:
  1. "The Ritual Behind Élixir du Rucher"
  2. "Why Skin Barrier Health Matters More Than Ever"
  3. "The Art of Layering: Building Your Ritual"
  4. "Inside the Rivulet Ceramics Studio: Our Commitment to Craft"
  5. "The Science of Manuka Honey 28+"
  6. "Meet the Founder: Isra's Vision"
- Gambar artikel loading lambat, awalnya placeholder beige (teramati).

### 7.15 Consultation — /pages/consultation

- Judul: "EXPERIENCE A PRIVATE CONSULTATION WITH OUR SKIN EXPERTS".
- Subjudul: "THE ART OF PERSONALIZED SKIN CARE".
- Tombol: "RESERVE YOUR CONSULTATION".
- Ahli: "ISRA MANSOUR — Medical esthetician/cosmetologist" dan "Elsa Kendrick — Cosmetologist".
- "30 min", "English & Spanish".
- Embed booking: "SELECT A DATE & TIME".

## 8. KOMPONEN & INTERAKSI

- Carousel hero: berganti slide otomatis tanpa klik (interval tidak tercatat).
- "THE Rivulet Ceramics Studio CODE": tombol bernomor "1"–"6"; perilaku klik tidak terverifikasi.
- Strip Ingredients: bergulir horizontal.
- Scroll-reveal / fade-in section saat masuk view.
- Filter Collection ("Availability", "Price", "Sort by: Featured"): perilaku klik tidak terverifikasi.
- Filter Journal ("ALL" / "NEWS"): perilaku klik tidak terverifikasi.
- Cart drawer: teks "SHOPPING BAG" / "Your shopping bag is empty." (terlihat di struktur halaman, tidak dibuka dengan klik).
- Widget "Rewards" (widget rewards): pill emas menetap di kanan bawah; tidak diklik.
- Embed booking di Consultation: alur booking tidak terverifikasi (tidak dibuka).
- Form newsletter footer dan form Contact: hanya tampil sebagai elemen, tidak diisi.
- Hover state: tidak dites.
- Tidak ada video, tidak ada cookie banner, tidak ada pop-up, tidak ada modal di halaman mana pun selama sesi observasi.

## §8A — ANIMASI PER GERAKAN INDIVIDUAL

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Persen loader "OPENING" naik (9% → 24% → 86–99%) | Load pertama halaman | Angka persen naik bertahap di atas kata "OPENING", lalu homepage muncul setelah tunggu 5 detik lagi | tidak tercatat | V |
| 2 | Garis progres emas tipis di loader | Load pertama halaman | Garis emas tipis berjalan seiring persen loader di layar hitam full-screen | tidak tercatat | V |
| 3 | Loader dilewati di reload | Reload halaman (reload 1 dan 2) | Tidak ada frame loader yang tertangkap; langsung ke homepage | tidak tercatat | V |
| 4 | Carousel hero berganti slide | Otomatis, tanpa klik | Slide headline "UNVEILING SKIN'S HIDDEN BRILLIANCE" berganti dengan slide triptych produk ("ENTER THE Rivulet Ceramics Studio") | 1000ms ease-in-out (slide, item aktif) + 500ms ease-in-out (scale, :before) + 1500ms/500ms ease-in-out (fi, img/:after) — CSS, .me-hero .me-hero__slider .product-slide--interactive.swiper-slide-active | V |
| 5 | Scroll-reveal / fade-in section | Section masuk view saat scroll | Section memudar/muncul saat masuk viewport | tidak tercatat | V |
| 6 | Strip bahan (INGREDIENTS) bergulir horizontal | Otomatis saat tampil | Strip menyebut "ÉLIXIR DU RUCHER MASK" dan "PERLE DES MARÉES EYE CREAM" bergulir horizontal | tidak tercatat | V |
| 7 | Ikon floral bernomor "THE Rivulet Ceramics Studio CODE" tersusun dalam busur | Tampil di section | Enam ikon floral bernomor "1"–"6" tersusun dalam busur | tidak tercatat | V |
| 8 | Reveal gambar kolom "Beauty for Every Skin" | Scroll ke section | 4 gambar "column" tidak terlihat di scroll-through pertama; apakah slow loading atau efek reveal tidak dapat dipastikan | tidak tercatat | B |
| 9 | Hover state (nav, tombol, kartu produk) | Hover kursor | Tidak dites saat observasi | 800ms ease (button-arrow-animation, hover .me-button-arrow, CSS); hover lain tidak tercatat | B |
| 10 | Gambar artikel Journal loading lambat | Load halaman Journal | Gambar awalnya placeholder beige, lalu muncul perlahan | tidak tercatat | V |
| 11 | Tombol bundar emas kecil dengan panah bawah di kanan bawah selama loading | Load pertama halaman | Tombol bundar emas kecil dengan panah bawah tampil selama loader berjalan | tidak tercatat | V |
| 12 | Video / autoplay di hero atau section | — | Tidak ada elemen video di situs; hero adalah carousel gambar diam | tidak tercatat | X |

Terdokumentasi: 9 gerakan. Belum teramati: 3 gerakan/elemen.
## 9. ALUR

- Belanja: Collection → kartu produk → "ADD TO CART" / "QUICK VIEW". Alur keranjang/checkout tidak terverifikasi (cart drawer tidak dibuka dengan klik; "ADD TO CART" tidak diklik).
- Konsultasi: Consultation → "RESERVE YOUR CONSULTATION" → embed booking "SELECT A DATE & TIME". Alur booking tidak terverifikasi.
- Newsletter: footer → field "e-mail" → tombol "SEND". Tidak diisi; hasil submit tidak terverifikasi.
- Contact: form "FIRST NAME" → "LAST NAME" → "E-MAIL" → "HOW CAN WE HELP YOU?" → "SEND MESSAGE". Tidak diisi; hasil submit tidak terverifikasi.
- Search, Account, widget Rewards: tidak dibuka/diklik; alurnya tidak terverifikasi.

## 10. RESPONSIF

- Observasi dilakukan di desktop (browser cloud). Layout mobile/tablet tidak terverifikasi.
- Perilaku responsif tidak tercatat — tidak ditebak.

## 11. YANG TIDAK ADA

- TIDAK ada video di homepage atau halaman yang dikunjungi (tidak ada player, tombol play, autoplay, durasi, atau elemen `<video>` di struktur halaman).
- TIDAK ada cookie banner, pop-up, atau modal di homepage maupun Collection, About, Contact, Journal, Consultation selama sesi observasi.
- TIDAK ada harga di homepage; harga hanya di halaman Collection.
- TIDAK ada loader di navigasi internal.
- TIDAK ada tombol "ADD TO CART" di homepage (hanya di Collection).
- TIDAK ada form di homepage selain newsletter footer.

## 12. YANG BELUM PASTI

- Halaman About (/pages/about-us) TIDAK menunjukkan isi body utama di browser observasi — hanya nav dan footer — baik saat pertama dibuka maupun setelah Home + reload; tidak diketahui apakah itu kesalahan situs atau masalah loading/reveal di sesi ini. Replika halaman About dibuat sebagai halaman kosong (nav + footer saja) dengan catatan jujur ini, bukan isi karangan.
- Apakah gambar "Beauty for Every Skin" dan halaman About gagal load atau hanya lambat/reveal lambat — tidak dapat dipastikan.
- Durasi pasti loader di load pertama (hanya progres persen yang teramati); interval auto-rotasi carousel hero; durasi semua animasi — tidak tercatat.
- Mata uang di balik harga "$" (tidak ada kode mata uang di halaman).
- Isi Search, Account, widget Rewards, alur booking booking, dan halaman produk individual — tidak dibuka/diklik.
- Teks lengkap review ("WHAT OUR CLIENTS SAY") dan artikel journal (hanya kutipan/judul pendek yang terlihat).
- Isi tiap nomor "1"–"6" di "THE Rivulet Ceramics Studio CODE".
- Nama font persis, ukuran relatif, line-height, lebar maksimum, radius sudut.
- Layout mobile/tablet.
- Video, cookie banner, atau pop-up yang mungkin muncul di kunjungan berikutnya, perangkat lain, atau setelah interaksi — tidak ada yang muncul di sesi ini.
