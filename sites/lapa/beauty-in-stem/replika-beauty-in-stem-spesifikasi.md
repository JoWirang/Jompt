# Spesifikasi Replika — Arunika Craft

- URL situs: https://arunikacraft.example
- Nama situs: Arunika Craft
- Jenis situs: Toko online / e-commerce (skincare Korea, katalog + halaman detail produk)
- Tanggal observasi: Kamis, 26 November 2026, 12:10–12:16 +03 (Asia/Riyadh), desktop, viewport 1919×998
- Sumber: laporan observasi visual `~/workspace/replika-website-270/inspeksi-visual-batch25-2026-11-26.md`, section "Arunika Craft"
- Catatan: nilai hex warna adalah perkiraan visual, bukan nilai dari stylesheet situs asli.

## 1. IDENTITAS

- Nama situs: Arunika Craft
- URL: https://arunikacraft.example
- Judul halaman homepage: "Arunika Craft — Korean Skincare"
- Jenis situs: toko online / e-commerce — skincare Korea (5 produk, halaman Shop, halaman detail produk, keranjang, akun)
- Tagline/konsep: "KOREAN FORMULAS engineered for ultimate skin fitness" / "SKIN FITNESS"
- Tanggal observasi: Kamis, 26 November 2026, 12:10–12:16 +03
- Tidak ada sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent saat observasi.

## 2. PETA SITUS

- Situs BANYAK HALAMAN.
- Halaman utama:
  - Homepage — https://arunikacraft.example (judul "Arunika Craft — Korean Skincare")
  - Science — https://arunikacraft.example (judul "The science of skin fitness — Arunika Craft")
  - US (pengganti About) — https://arunikacraft.example (judul "About us — Arunika Craft")
  - Shop — https://arunikacraft.example (judul "Shop — Arunika Craft")
  - PDP Hydra-Foam Cleanser — https://arunikacraft.example
  - PDP Reset Serum — https://arunikacraft.example
  - PDP Hydra-Nutrition Essence — https://arunikacraft.example (tidak dibuka saat observasi; harga hanya dari listing)
  - PDP Lash and Eye Conditioner — https://arunikacraft.example (tidak dibuka; harga hanya dari listing)
  - PDP Skin Fitness Collection — https://arunikacraft.example (tidak dibuka; harga hanya dari listing)
- Halaman 404 polos Next.js (hanya header, tanpa footer, tanpa redirect): /pricing, /about, /blog, /contact, /careers — semuanya mengembalikan "404: This page could not be found." / "This page could not be found."
- Hierarki: header (SCIENCE / US / SHOP / ACCOUNT / SHOPPING CART) → homepage / science / us / shop → PDP produk. Footer (SCIENCE / ABOUT US / SHOP / FAQ, FOLLOW US, newsletter, pemilih SHOP IN, legal).
- Halaman di balik sign-in: ACCOUNT dan SHOPPING CART tidak dibuka/diklik saat observasi; isinya tidak terverifikasi.
- TIDAK ada Blog/Journal. TIDAK ada halaman pricing. TIDAK ada form kontak.

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih / off-white | #FFFFFF / #FAF8F5 | Latar utama halaman |
| Hitam / arang | #111111 | Teks utama, header, footer |
| Abu-abu muda | #E8E6E1 | Garis pemisah, latar panel |
| Beige / krem lembut | #EFE9E2 | Latar section, kartu produk |
| Aksen lembut (pink pucat) | #F3E3DE | Panel hero / aksen visual |
| Hijau zaitun lembut | #8A8F7A | Aksen kecil (tidak tercatat pasti) |

## 4. TIPOGRAFI

- Font display: sans-serif grotesk, huruf kapital semua pada heading besar (teramati).
- Font isi: sans-serif, regular, rata kiri.
- Berat: medium (teramati) untuk heading; regular untuk isi. Berat persis tidak tercatat dari stylesheet.
- Heading besar memakai huruf kapital semua, mis. "KOREAN FORMULAS engineered for ultimate skin fitness" (campuran kapital + lowercase seperti tertulis).
- Nama font persis tidak tercatat — replika memakai sans-serif sistem netral.

## 5. LAYOUT UMUM

- Full-bleed hero (foto/video penuh layar), konten di bawahnya dalam container lebar dengan padding sisi.
- Header satu baris: kiri menu (SCIENCE, US, SHOP), tengah logo "Arunika Craft", kanan ACCOUNT dan SHOPPING CART.
- Kartu produk dalam grid (homepage "THE COLLECTION" menampilkan empat kartu produk).
- Radius sudut: kecil / nyaris 0 (teramati, tampilan bersih minimal).
- Garis pemisah tipis antar section.
- Footer gelap/terang dengan beberapa kolom link, form newsletter, dan pemilih negara.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://arunikacraft.example)

1. Header (SCIENCE / US / SHOP — logo Arunika Craft — ACCOUNT / SHOPPING CART)
2. Hero — foto/video penuh layar wanita mengaplikasikan produk; H1 "KOREAN FORMULAS engineered for ultimate skin fitness". Tidak ada subtext hero dan tidak ada tombol hero yang ditampilkan.
3. "THE COLLECTION" — empat kartu produk
4. "OUR PHILOSOPHY" / "OUR PRODUCTS ARE DESIGNED AS SKIN FITNESS TOOLS" — "SUPPORTING the skin's ability to withstand stress", "RECOVER faster", "MAINTAIN optimal performance over time"; link "EXPLORE OUR SCIENCE"
5. "THE SKIN FITNESS SYSTEM" — "4 ESSENTIAL STEPS" / "that support recovery, strength, and long-term skin performance." — langkah 1 CLEANSE → 2 ACTIVATE → 3 RECOVERY → 4 MAINTAIN; link "SHOP"
6. Footer — logo, link SCIENCE / ABOUT US / SHOP / FAQ; "FOLLOW US: INSTAGRAM", "TIKTOK"; "SUBSCRIBE TO OUR NEWSLETTERS", textbox "Enter your email address", tombol "SUBMIT"; pemilih "SHOP IN:" default "Canada (CAD)"; "© 2026. All right reserved. Arunika Craft" [sic]; link "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA"

### 6.2 Shop (/shop)

1. Header
2. Breadcrumb "HOME / SHOP"
3. Carousel hero bernomor "01 02 03 04 05" (slide 01 Hydra-Foam Cleanser, slide 02 Hydra-Nutrition Essence; slide 03–05 tidak tercatat isinya)
4. "OUR PRODUCTS" — "Korean formulation science emphasises how skin behaves, not how it appears." / "This is why Korean formulas lead in barrier-first design, advanced delivery systems, and recovery-focused skincare."
5. "A NEW PHILISOPHY OF SKINCARE" [sic] dengan link "DISCOVER THE SCIENCE"
6. Daftar kelima produk, masing-masing dengan tagline "OPTIMIZE YOUR SKIN'S FITNESS."
7. Footer (sama seperti homepage)

### 6.3 Science (/science)

1. Header
2. H1 "THE SCIENCE OF SKIN FITNESS"
3. "Training, Not Treatment."
4. "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS"
5. "SKIN FITNESS BEGINS HERE."
6. "OUR FOCUS" ("+ Faster skin recovery - cellular turnover", "+ Hydration - replenish moisture at a cellular level", "+ Calm & reduce inflammation", "+ Stronger skin barrier")
7. "WHY CELLULAR DELIVERY MATTERS"
8. "CORE TECHNOLOGIES" — "MICROSPHERIZED PDRN FORMULATED FOR ENHANCED DERMAL ABSORPTION & CELLULAR UPTAKE" ("5,000 - 30,000 ppm (0.5-3%)"), plus Ectoin/Betaine, Hyaluronic Acid ("Maintains hydration up to 72 hours") dan Bio-Ceramide Complex, dengan kontrol "Previous slide" / "Next slide"
9. Footer

### 6.4 US (/us — pengganti About)

1. Header
2. H1 "ABOUT US"
3. H2 "OUR LEGACY"
4. H3 yang diawali "DR. AI LING JEAVONS is a clinician by training, with decades of experience in facial aesthetics and skin health."
5. "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS."
6. "SCIENCE THAT WORKS IN HARMONY WITH SKIN."
7. "THIS IS SKINCARE DEVELOPED WITH BIOLOGICAL RESPECT: EFFECTIVE, MEASURED, AND BUILT FOR LONGEVITY."
8. Footer

### 6.5 PDP Hydra-Foam Cleanser (/products/hydra-foam-cleanser)

1. Header
2. Nama produk "Hydra-Foam Cleanser", harga "$35.00"
3. "Volume: 3.38 Fl.Oz / 100 mL", "+ 0.5% PDRN & HYALURONIC ACID"
4. "AGE-DEFYING. GENTLE HYDRATION SUPPORT."
5. "With 0.5% Microspherized PDRN, hyaluronic acid, and natural plant based ingredients, it lifts sweat," [terpotong di tampilan browser]
6. "HOW TO USE" — "Apply to damp skin. Massage gently, rinse with warm water. Use AM & PM."
7. Benefit termasuk "Removes impurities without compromising comfort", "Maintains hydration and barrier readiness for up to 72 hours."
8. Kuantitas "− 1 +" dan tombol "ADD TO CART" (tidak diklik)
9. Footer

### 6.6 PDP Reset Serum (/products/reset-serum)

1. Header
2. Nama produk "Reset Serum", harga "$75.00"
3. "Volume: 1.01 Fl.Oz / 30 mL", "+ 3% PDRN & EXOSOMES"
4. "SKIN RADIANCE. SKIN VITALITY. GLOW."
5. "A professional-grade recovery serum powered by 3% Microspherized PDRN and bioengineered exosomes. It" [terpotong di tampilan browser]
6. "HOW TO USE" — "Apply to clean skin. Gently press into face and neck. Use AM & PM for best results."
7. Kuantitas dan tombol "ADD TO CART" (tidak diklik; detail kuantitas tidak tercatat terpisah)
8. "SEE ALSO" — link ke Hydra-Nutrition Essence (lihat anomali §12)
9. Footer

### 6.7 PDP Hydra-Nutrition Essence, Lash and Eye Conditioner, Skin Fitness Collection

- PDP-nya tidak dibuka saat observasi; hanya harga dari listing Shop/homepage: Hydra-Nutrition Essence $65.00, Lash and Eye Conditioner $65.00, Skin Fitness Collection $225.00.
- Ukuran/deskripsi dari PDP-nya sendiri: tidak tercatat.
- Pack shot Hydra-Nutrition Essence di carousel Shop berbunyi "1.01 FLOZ" dan "Moisture. Nourish. + PDRN (Salmon DNA) & Multi-Peptide".

### 6.8 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Judul "404: This page could not be found.", heading "404" dan "This page could not be found."
- Hanya header situs (SCIENCE / US / SHOP / ACCOUNT / SHOPPING CART), tanpa footer, tanpa konten lain, tanpa redirect.

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Kiri: "SCIENCE", "US", "SHOP". Tengah: logo "Arunika Craft" (image alt "Arunika Craft"). Kanan: "ACCOUNT", "SHOPPING CART".
- Header tampil juga di halaman 404 (tanpa footer).

### 7.2 Hero homepage

- Foto/video penuh layar wanita yang mengaplikasikan produk.
- H1: "KOREAN FORMULAS engineered for ultimate skin fitness"
- Tidak ada subtext hero dan tidak ada tombol hero yang ditampilkan di tampilan halaman.
- Visual hero berubah antar observasi berurutan (wanita/pose berbeda, H1 sama) tanpa scroll atau klik — konsisten dengan video hero yang bergerak atau gambar hero yang berputar, tapi tidak dikonfirmasi sebagai elemen <video>.

### 7.3 THE COLLECTION (homepage)

- Empat kartu produk (produk kelima, Skin Fitness Collection, hanya di listing Shop — lihat §12).
- Pola kartu: gambar produk, nama produk, harga, tagline.
- Produk di homepage: Hydra-Foam Cleanser $35.00, Reset Serum $75.00, Hydra-Nutrition Essence $65.00, Lash and Eye Conditioner $65.00.

### 7.4 OUR PHILOSOPHY (homepage)

- Judul: "OUR PHILOSOPHY"
- H2: "OUR PRODUCTS ARE DESIGNED AS SKIN FITNESS TOOLS"
- Tiga poin: "SUPPORTING the skin's ability to withstand stress", "RECOVER faster", "MAINTAIN optimal performance over time"
- Link: "EXPLORE OUR SCIENCE" (tidak diklik)

### 7.5 THE SKIN FITNESS SYSTEM (homepage)

- Judul: "THE SKIN FITNESS SYSTEM"
- Subjudul: "4 ESSENTIAL STEPS" / "that support recovery, strength, and long-term skin performance."
- Langkah 1/ CLEANSE — HYDRA-FOAM CLEANSER: "A recovery-first cleansing step that purifies while preserving the skin barrier from the very first" [terpotong]
- Langkah 2/ ACTIVATE — RESET SERUM: "A targeted activation serum that stimulates the skin cells in regaining strength, density, and balan…" [terpotong]
- Langkah 3/ RECOVERY — HYDRA-NUTRITION ESSENCE: "A barrier-training moisturiser designed to strengthen the skin's tolerance over time, reinforcing hy…" [terpotong]
- Langkah 4/ MAINTAIN — EYE & LASH CONDITIONER: "A multi-tasking eye fitness serum formulated to support the skin around the eyes and lashes, where i…" [terpotong]
- Link: "SHOP"
- Section ini pinned/scroll-driven: konten langkah berubah saat halaman di-scroll.

### 7.6 Footer (semua halaman kecuali 404)

- Logo "Arunika Craft".
- Link: "SCIENCE", "ABOUT US", "SHOP", "FAQ".
- "FOLLOW US: INSTAGRAM", "TIKTOK".
- Heading: "SUBSCRIBE TO OUR NEWSLETTERS".
- Textbox placeholder "Enter your email address", tombol "SUBMIT" (tidak diisi atau dikirim).
- Pemilih "SHOP IN:", default "Canada (CAD)", opsi "India (INR)", "Malaysia (MYR)", "United Kingdom (GBP)", "United States (USD)".
- Copyright: "© 2026. All right reserved. Arunika Craft" [sic — ejaan asli dipertahankan].
- Link: "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA".
- Tidak ada alamat email, nomor telepon, atau alamat pos di footer atau di mana pun di homepage.

### 7.7 Shop — carousel hero dan daftar produk

- Breadcrumb: "HOME / SHOP".
- Carousel hero bernomor "01 02 03 04 05"; slide "01" Hydra-Foam Cleanser, slide "02" Hydra-Nutrition Essence; isi slide 03–05 tidak tercatat.
- "OUR PRODUCTS" — "Korean formulation science emphasises how skin behaves, not how it appears." / "This is why Korean formulas lead in barrier-first design, advanced delivery systems, and recovery-focused skincare."
- "A NEW PHILISOPHY OF SKINCARE" [sic — ejaan asli dipertahankan] dengan link "DISCOVER THE SCIENCE" (tidak diklik).
- Kelima produk (nama — harga seperti ditampilkan):
  - Hydra-Foam Cleanser — $35.00
  - Reset Serum — $75.00
  - Hydra-Nutrition Essence — $65.00
  - Lash and Eye Conditioner — $65.00
  - Skin Fitness Collection — $225.00
- Tagline listing: "OPTIMIZE YOUR SKIN'S FITNESS."

### 7.8 Science — konten

- H1: "THE SCIENCE OF SKIN FITNESS"
- "Training, Not Treatment."
- "KOREAN FORMULAS ENGINEERED FOR ULTIMATE SKIN FITNESS"
- "SKIN FITNESS BEGINS HERE."
- "OUR FOCUS": "+ Faster skin recovery - cellular turnover", "+ Hydration - replenish moisture at a cellular level", "+ Calm & reduce inflammation", "+ Stronger skin barrier"
- "WHY CELLULAR DELIVERY MATTERS"
- "CORE TECHNOLOGIES": "MICROSPHERIZED PDRN FORMULATED FOR ENHANCED DERMAL ABSORPTION & CELLULAR UPTAKE" ("5,000 - 30,000 ppm (0.5-3%)"), Ectoin/Betaine, Hyaluronic Acid ("Maintains hydration up to 72 hours"), Bio-Ceramide Complex.
- Kontrol: "Previous slide" / "Next slide" (tidak diklik).

### 7.9 Harga / mata uang

- Semua harga persis seperti ditampilkan, mata uang hanya "$" (tanpa kode mata uang pada harga itu sendiri): $35.00, $65.00, $65.00, $75.00, $225.00.
- Pemilih footer "SHOP IN" default "Canada (CAD)" adalah pemilih negara/toko, BUKAN label mata uang harga — di build harga tetap "$" saja.
- Tidak ada angka bulanan/tahunan, langganan, sale, diskon, ongkir, atau pajak yang ditampilkan.
- Angka non-harga yang terlihat: "5,000 - 30,000 ppm (0.5-3%)", "5,000 ppm/0.5%", "30,000 ppm/3%", "0.5% PDRN", "3% PDRN", "72 hours" (hidrasi).

## 8. KOMPONEN & INTERAKSI

- Loader/preloader: bubble translusen + counter persentase (lihat §8A).
- Carousel hero /shop: maju otomatis, kontrol bernomor 01–05.
- Section "THE SKIN FITNESS SYSTEM": pinned/scroll-driven.
- Slider PDRN di /science: tombol "Previous slide" / "Next slide" (tidak diklik).
- PDP: pemilih kuantitas "− 1 +" dan tombol "ADD TO CART" (tidak diklik).
- Footer: form newsletter (textbox + "SUBMIT", tidak diisi/dikirim), pemilih "SHOP IN" (dibiarkan di Canada (CAD), tidak diubah).
- TIDAK ada cookie banner, pop-up, atau modal.
- TIDAK ada marquee, kata berputar, atau counter animasi selain persentase preloader.
- Efek hover tidak diuji.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bubble preloader membesar dan bergerak | Pemuatan halaman | Gelembung/bubble translusen mulai kecil di kiri bawah, membesar ke tengah layar, dengan "Arunika Craft" di dalamnya | tidak tercatat | V |
| 2 | Counter persentase preloader berputar | Pemuatan halaman | Counter persentase besar di kanan bawah, digit 9–0 berulang diakhiri "%", mis. "100%"; masih menampilkan "100%" dengan bubble besar di tengah setelah menunggu 8 detik di /shop; hilang setelah menunggu 10 detik di homepage | tidak tercatat | V |
| 3 | Visual hero homepage berubah antar observasi | Otomatis (tanpa scroll atau klik) | Foto/video hero menampilkan wanita/pose berbeda yang mengaplikasikan produk antar observasi berurutan, H1 sama; tidak dikonfirmasi sebagai elemen video | tidak tercatat | V |
| 4 | Carousel hero /shop maju otomatis | Otomatis | Slide "01" (Hydra-Foam Cleanser) berubah menjadi "02" (Hydra-Nutrition Essence) tanpa klik, dengan kontrol bernomor "01 02 03 04 05" | tidak tercatat | V |
| 5 | Section "THE SKIN FITNESS SYSTEM" pinned / scroll-driven | Scroll | Section pinned; konten langkah berubah saat halaman di-scroll: 1 CLEANSE → 2 ACTIVATE → 3 RECOVERY → 4 MAINTAIN | 2.5s ease-in-out infinite (steps-scroll-arrow, CSS — panah scroll di section langkah) | V |
| 6 | Slider PDRN di /science ("Previous slide" / "Next slide") | Klik tombol "Previous slide" / "Next slide" | Tombol ada di halaman; tidak diklik saat observasi; apakah slider bergerak otomatis | 3.8s ease-in-out infinite (science-pdrn-connector-pulse, CSS — denyut konektor PDRN, bukan transisi slide) | B |
| 7 | Marquee / teks berjalan | Otomatis / scroll | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 8 | Kata berputar / teks berganti | Otomatis | Tidak ada kata berputar atau teks berganti yang teramati | tidak tercatat | X |
| 9 | Animated counter / angka menghitung naik (selain % preloader) | Scroll / tampil di viewport | Tidak ada animated counter lain yang teramati di halaman mana pun | tidak tercatat | X |
| 10 | Reveal saat scroll (section muncul saat masuk viewport) | Scroll | Reveal saat scroll tidak diverifikasi secara terpisah sebagai gerakan — konten hanya muncul saat scroll | 200–900ms cubic-bezier(.11,.82,.39,.92) (transform .2–.8s; clip-path .9s, CSS) | B |
| 11 | Efek hover (tombol, kartu, link) | Hover | Efek hover tidak diuji; perilaku hover pada tombol, kartu, dan link | 200–400ms (color .2–.3s; opacity .3–.4s; transform .2s, CSS) | B |
| 12 | Cookie banner / pop-up / modal | Pemuatan halaman | Tidak ada cookie banner, pemberitahuan consent, pop-up, atau modal yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |
| 13 | Video hero / autoplay sebagai elemen video | Pemuatan halaman | Tidak ada elemen video, tombol play, kontrol video, label autoplay, atau durasi yang tercantum di tampilan halaman mana pun; apakah hero adalah elemen video | tidak tercatat | B |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan.

## 9. ALUR

- Newsletter footer: masukkan email ke textbox "Enter your email address" → klik "SUBMIT". Tidak diisi atau dikirim saat observasi; perilaku setelah submit tidak tercatat.
- PDP: ubah kuantitas "− 1 +" → klik "ADD TO CART". Tidak diklik saat observasi; isi keranjang dan alur checkout tidak teramati.
- TIDAK ada form kontak. TIDAK ada alur sign-in, pembelian, atau checkout yang teramati.
- ACCOUNT dan SHOPPING CART tidak dibuka/diklik; alur di balik keduanya tidak terverifikasi.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet belum terverifikasi — tidak tercatat, jangan ditebak.
- Replika memakai layout yang menyempit di viewport kecil (container max-width + padding), sebagai perilaku responsif generik, bukan hasil observasi.

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing (/pricing 404).
- TIDAK ada halaman About di /about (404); penggantinya /us.
- TIDAK ada Blog/Journal (/blog 404).
- TIDAK ada form kontak (/contact 404); tidak ada email, telepon, atau alamat yang ditampilkan di situs.
- TIDAK ada halaman careers (/careers 404); tidak ada daftar pekerjaan dan gaji.
- TIDAK ada cookie banner, pop-up, atau modal.
- TIDAK ada section testimonial, statistik, marquee, atau blog/journal di homepage.
- TIDAK ada subtext hero dan TIDAK ada tombol hero di homepage.
- TIDAK ada elemen video yang terkonfirmasi, tombol play, atau kontrol video.
- TIDAK ada sale, diskon, ongkir, pajak, harga bulanan/tahunan, atau langganan.

## 12. YANG BELUM PASTI

- ANOMALI — link "SEE ALSO" ke Hydra-Nutrition Essence dari PDP Reset Serum mengarah ke https://arunikacraft.example (dengan akhiran .html) dan mengembalikan 404. Link ini direplikasi apa adanya di build (mengarah ke products/hydra-nutrition-essence.html yang tidak ada) dan didokumentasikan di sini; PDP Hydra-Nutrition Essence yang benar berada di /products/hydra-nutrition-essence.
- Durasi persis preloader tidak tercatat (tidak diukur dengan stopwatch); hilang setelah ~10 detik di homepage, masih "100%" setelah 8 detik di /shop. Apakah link "SEE ALSO" .html untuk produk lain juga 404 tidak tercatat.
- Apakah hero homepage adalah elemen <video> tidak dikonfirmasi; durasi, autoplay, dan format tidak tercatat.
- Interval carousel hero /shop tidak tercatat; isi slide 03–05 tidak tercatat.
- PDP Hydra-Nutrition Essence, Lash and Eye Conditioner, dan Skin Fitness Collection tidak dibuka — ukuran/deskripsi dari PDP-nya sendiri tidak tercatat; harga diambil hanya dari listing Shop/homepage.
- Paragraf panjang terpotong di tampilan browser (ditandai "[terpotong]" di atas).
- Konten apa pun di bawah fold di /science dan /us di luar heading/teks yang tercatat di atas tidak terverifikasi.
- Tujuan link yang tidak dibuka: footer "FAQ", "Return Policy", "Terms & Conditions", "Privacy policy", "Created by: O.LA", "INSTAGRAM", "TIKTOK"; tombol "EXPLORE OUR SCIENCE", "DISCOVER THE SCIENCE", "SUBMIT" (newsletter), "ADD TO CART", kuantitas "+ / −", "Previous slide" / "Next slide", pemilih "SHOP IN"; halaman ACCOUNT dan SHOPPING CART.
- Warna hex, nama font, dan berat font persis tidak tercatat dari stylesheet; nilai di replika adalah perkiraan visual.
- Layout mobile/tablet belum terverifikasi.
