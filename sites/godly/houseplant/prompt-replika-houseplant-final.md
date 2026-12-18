# PROMPT FINAL — REPLIKA 1:1 Arunika Two (arunikatwo.example)
# URL: https://arunikatwo.example
# JENIS SITUS: Toko online / e-commerce (home goods / keramik / scent, Shopify, Seth Rogen)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA hex yang dipublikasikan di live site — semua hex di bawah ini adalah
# PERKIRAAN VISUAL, bukan nilai stylesheet. Font "Helvetica Neue" adalah THIRD-PARTY
# REPORTED (metadata filter galeri Godly), bukan dari kode live site.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
# Spesifikasi lengkap: replika-houseplant-spesifikasi.md. Laporan perbedaan:
# replika-houseplant-laporan-beda.md. Replika hasil build:
# Arunika Two/index.html (+ shop-all.html, ashtray-by-seth.html, our-story.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Arunika Two (https://arunikatwo.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "WE LIKE NICE THINGS" tetap kapital semua. "Seth Rogen has single
  handedly changed what the image of a stoner is." tetap begitu. Quote yang terpotong
  "Seth Rogen, president of stoners, has a housewares brand that makes this beautiful
  mid-century-style..." tetap terpotong — jangan dilengkapi. Truncation "hi[gh standards]..."
  di Our Story tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "single handedly" (tanpa hyphen) tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$46.40" jangan jadi "$46.00". "$278.44 with SMS code"
  jangan jadi "$278.00". "4.8/5, 26 reviews" jangan diubah. "Ashtray by Seth" ($46.40) dan
  "Ashtray 3.0 by Seth" ($76.00) adalah DUA PRODUK BERBEDA — jangan disamakan harganya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN menyederhanakan harga menjadi
  satu harga payable (itu rekomendasi audit format lama Tole, BUKAN situs asli — situs
  asli menampilkan harga BERTINGKAT: reguler / sale / SMS-code). JANGAN tambah brand band/
  craft story di antara grid produk dan kolaborasi. JANGAN tambah atribusi quote pers.
  JANGAN tambah tombol "Add to cart" yang tidak tercatat. JANGAN tambah age gate.
- JANGAN UBAH MODEL INTERAKSI. Harga tampil SEMUA sekaligus — jangan dibuat interaksi
  klik-"SMS code"-untuk-reveal. Carousel quote pers aslinya carousel — jangan dibuat
  daftar statis; tapi kontrol persisnya tidak tercatat, jadi pakai kontrol minimal.
  Feed Instagram aslinya terbuka di popup saat diklik — jangan dibuat tautan biasa.
  Kontrol "Pause animation" aslinya menjeda grafik animasi hero — jangan dihilangkan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Shop All /
  Black Friday sale + halaman produk Ashtray by Seth + Our Story. JANGAN jadikan satu
  halaman panjang (itu instruksi format lama Tole, BUKAN situs asli).
- JANGAN PINDAH ELEMEN. Teks "Exclusions apply. While supplies last." tetap di hero,
  bukan di footer. Quote Seth Rogen tetap di Our Story, bukan di homepage.
- JANGAN UBAH BERAT FONT. Tipenya sans polos (Helvetica Neue, third-party reported) —
  jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Grafik animasi hero BLACK FRIDAY harus tetap beranimasi
  dengan kontrol "Pause animation" yang berfungsi; jangan dibekukan jadi gambar statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto produk/kolaborasi/Instagram berhak cipta —
  pakai stand-in dan catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Arunika Two — https://arunikatwo.example — Toko online / e-commerce (home goods, keramik,
scent, Shopify; didirikan Seth Rogen, Evan Goldberg, Michael Mohr; Kanada 2018, AS 2021).
Judul halaman: "Ceramics, Home Goods & Accessories" — "| Arunika Two by Seth Rogen".
Observasi: Fase 1 (Tole) 22 Nov 2026 + Fase 0 22 Nov 2026, 21:20–21:31 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://arunikatwo.example Nav: Shop (dropdown), BLACK FRIDAY SALE,
New, The Gift Guide, Ashtrays, Scent, Furniture; search, Account, Cart. Baris "Shop by
collection": New Arrivals, Gift Sets, Scent, Furniture, Best Sellers, Gloopy, Ashtrays,
Smoke Accessories, By Seth, Home, Rugs, Shop All.
- Footer: kolom "Shop" (Shop All, New, Ashtrays, Scents, Furniture); "Company" (Our Story,
  Collaborations, Drink Arunika Two); "Support" (Contact, FAQ, Promo Terms); "Social"
  (Instagram, TikTok); "Sign up for the Newsletter" (email + "Subscribe"; "By signing up
  you are agreeing with our Privacy Policy."); Accessibility, Privacy Policy, Terms of Service.
- Login: ikon Account membuka dialog (tidak dibuka saat observasi) — dicatat saja, tidak dibangun.
- Konten: commerce DINAMIS/live (harga sale, stok per varian) + editorial statis. Hero adalah
  grafik animasi BLACK FRIDAY (kontrol "Pause animation"). Feed Instagram tertanam (16 post,
  terbuka di popup). Inggris saja, USD $. Tema krem/beige terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
Latar krem hangat #F5EFE4; panel beige #EDE3D0; teks utama near-black #1A1714; teks sekunder
cokelat-abu #6B5D4F; garis #D8CBB2; kartu #FBF8F1. Warna aksen dibawa PRODUK (kemasan oranye
terang dan pink neon, glasir keramik earthy) — tidak ada warna aksen chrome tunggal yang tercatat.

## 4. TIPOGRAFI
Helvetica Neue — THIRD-PARTY REPORTED (metadata filter galeri Godly; tidak terverifikasi dari
kode live site). Sans bersih, ramah, tidak ribet; headline dan harga diset polos. Berat font
pastinya tidak tercatat — jangan dibuat extra-bold.

## 5. LAYOUT UMUM
Toko Shopify shop-first: hero animasi → section brand → grid produk Best sellers → section
scent → kartu kolaborasi → carousel quote pers → feed Instagram → footer. Kartu produk
seragam (foto, nama, harga bertingkat). Kartu kolaborasi: gambar besar + judul + satu baris
deskripsi. Tidak ada loader yang tercatat.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → baris "Shop by collection" → Hero (BLACK FRIDAY) → "Welcome to Arunika Two" /
"WE LIKE NICE THINGS" → "Our most-loved" / Best sellers → "Scents by Seth" →
"Collaborations" → Carousel quote pers → Feed Instagram (16 post) → Footer.
(Urutan relatif feed Instagram vs carousel quote tidak terverifikasi — lihat §12.)
Shop All: header/footer + grid produk katalog. Produk Ashtray by Seth: header/footer +
detail produk. Our Story: header/footer + H1, subhead, quote, section founders, Best sellers,
feed Instagram.

## 7. PER SECTION (teks verbatim)
### Header
Logo Arunika Two. Menu (urutan persis): Shop (dropdown), BLACK FRIDAY SALE, New, The Gift
Guide, Ashtrays, Scent, Furniture. Kanan: search, Account, Cart. Isi dropdown Shop TIDAK
tercatat (jangan dikarang). Baris "Shop by collection": New Arrivals, Gift Sets, Scent,
Furniture, Best Sellers, Gloopy, Ashtrays, Smoke Accessories, By Seth, Home, Rugs, Shop All.

### Hero
Grafik animasi BLACK FRIDAY + kontrol "Pause animation". Teks: "NOW LIVE" / "UP TO 30% OFF"
(sebagai gambar/grafik) / "Black Friday is open to everyone. No code needed, and quantities
are limited." / tombol "Shop the Sale" / "Exclusions apply. While supplies last."
Visual persis grafik animasi TIDAK tercatat rinci.

### Welcome to Arunika Two / WE LIKE NICE THINGS
"We started Arunika Two because we love weed and believe the objects we use to smoke should
be just as thoughtful and beautiful as the plant itself. We pour that love into everything
we create, and we're proud to share it with all of you." — Seth, Evan & Mikey.
Tautan: "How We Got Here" (ke Our Story).

### Best sellers (8 produk, snapshot 22 Nov 2026)
- Glass Stash Jar — Sale $100.00 reg. $125.00; "$80.00 with SMS code"; 4.8/5, 26 reviews.
- Ashtray 3.0 by Seth — Sale $76.00 reg. $95.00; "$60.80 with SMS code".
- Stash Table — Sale $371.25 reg. $495.00; "$278.44 with SMS code".
- Standing Ashtray — $295.00.
- Gloopy® Vase by Seth — Sale $123.25 reg. $145.00; "$104.76 with SMS code".
- Ashtray Set by Seth — Sale $68.60 reg. $98.00; "$48.02 with SMS code".
- Droplet Ash and Scent Set — Sale $76.50 reg. $85.00.
- Droplet Reed Diffuser — Sale $40.50 reg. $45.00.
Harga SMS-code untuk 3 produk terakhir TIDAK tercatat — jangan dihitung/dikarang.
Rating/review produk 2–8 TIDAK tercatat. Indikator varian "+1"/"+2" teramati di beberapa
kartu, pemetaan TIDAK tercatat.

### Scents by Seth
"From Grasse, to your living room. Scents developed by Seth in the fragrance capital of the world."
Produk scent di section ini TIDAK tercatat rinci.

### Collaborations (3 kartu)
- "Arunika Two + Carbone Fine Foods" — "A collection of thoughtfully crafted, artisan-made items from Deruta, Italy, paired with the best damn marinara sauce you've ever had."
- "Arunika Two + Shopify" — "Our first IRL shopping experience, complete with a Gloopy climbing wall, custom cocktails, and a make-your-own Pet Gloopy workshop."
- "Arunika Two + Droplet" — "Scents developed in Grasse, France, crafted with Droplet home, and brought to you by Arunika Two."

### Carousel quote pers
Outlet (urutan tercantum): AD, Rolling Stone, Vice, Ad Week, UPROXX, Esquire, Bespoke, Wallpaper.
Quote pertama: "Seth Rogen has single handedly changed what the image of a stoner is."
Quote lain (TERPOTONG — jangan dilengkapi): "Seth Rogen, president of stoners, has a housewares brand that makes this beautiful mid-century-style..."
Atribusi tiap quote TIDAK tercatat; kontrol carousel TIDAK tercatat.

### Shop All / Black Friday sale
Grid produk dari data katalog teramati: Ashtray by Seth $46.40 (list $58.00); The Gloopy®
Candle 13oz $131.75 (list $155.00); Gloopy® Vase by Seth $123.25 (list $145.00); Droplet Ash
and Scent Set $76.50 (list $85.00); The Large Gloopy™ Planter $106.25 (list $125.00); plus
8 Best sellers. Komposisi grid persis TIDAK tercatat sebagai satu halaman.

### Halaman produk — Ashtray by Seth (https://arunikatwo.example)
Harga $46.40 (list $58.00). Deskripsi: "Designed by Seth to be the ideal ashtray and also
the ideal gift for any occasion. That is, if your occasion includes smoking - or great
looking ceramics." Varian: Sand — habis (sold out); Moss — tersedia. Galeri, review, produk
terkait TIDAK tercatat.

### Our Story (/pages/our-story)
H1: "Welcome to Arunika Two." Subhead: "We make nice things for people who love weed."
Quote: "Gone are the days of weed-loving folks' homes being clad with lava lamps and tie-dyes." — Seth Rogen.
Section: "A note from our founders" (isi TIDAK tercatat); "Premium Design Meets High Function" —
"Each piece goes through a rigorous process of development and testing to ensure that it meets
our hi[gh standards]... Trust us, your old soda cans will thank you." (terpotong seperti
tercatat); "By People Who Love Weed" / "Our Process" (isi TIDAK tercatat); Best sellers;
feed Instagram.

### Feed Instagram
16 post, terbuka di popup saat diklik. Isi/caption TIDAK tercatat — stand-in.

### Footer
Kolom "Shop": Shop All, New, Ashtrays, Scents, Furniture. "Company": Our Story,
Collaborations, Drink Arunika Two. "Support": Contact, FAQ, Promo Terms. "Social": Instagram,
TikTok. "Sign up for the Newsletter" — email + "Subscribe"; "By signing up you are agreeing
with our Privacy Policy." Baris bawah: Accessibility, Privacy Policy, Terms of Service.
Baris copyright TIDAK tercatat (jangan dibuat).

## 8. KOMPONEN & INTERAKSI
- Kartu produk: harga bertingkat tampil SEMUA sekaligus (bukan accordion, bukan reveal
  saat klik). TIDAK ADA interaksi klik-"SMS code"-untuk-reveal — itu rekomendasi audit
  format lama Tole, BUKAN perilaku live.
- Kontrol "Pause animation" di hero: menjeda grafik animasi Black Friday.
- Carousel quote pers: carousel (kontrol persis TIDAK tercatat — pakai kontrol minimal).
- Feed Instagram: klik post → popup.
- Pemilih warna produk: teramati di Best sellers (opsi per produk TIDAK tercatat kecuali
  Ashtray by Seth: Sand/Moss).
- Dropdown Shop: ada di header — isi TIDAK tercatat. Dialog Account: isi TIDAK tercatat.
- Newsletter footer: email + "Subscribe" (perilaku submit TIDAK diamati).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Grafik animasi hero BLACK FRIDAY — strobing emas↔hitam | auto | Panel kiri hero berbalik antara emas dan hitam dan teks "BLACK FRIDAY" yang berulang ikut terbalik (teks putih di hitam ↔ teks hitam di emas); 29.648/105.600 pixel hero yang di-sample (28%) berubah dalam 4 detik, perubahan terbatas pada hero; pada satu instant panel hampir seluruhnya hitam, di instant lain emas | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Kontrol "Pause animation" jeda / "Play animation" lanjutkan grafik hero | klik | Klik "Pause animation" (bawah hero) → flashing berhenti, hero menahan background emas statis dengan teks hitam; tombol menjadi "Play animation", klik itu melanjutkan flashing; stop/start instan di tampilan post-click | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Kartu produk lift + zoom gambar saat hover | hover | Kartu produk terangkat sedikit dan gambar membesar saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Harga update dengan highlight pulse saat harga SMS-code terungkap | klik | Harga diklaim diperbarui dengan denyut highlight kecil saat harga SMS-code terungkap (klik "SMS code"); TIDAK ADA interaksi klik-SMS-code untuk reveal harga di situs asli | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Kartu kolaborasi zoom gambar + judul geser naik saat hover | hover | Kartu kolaborasi membesarkan gambar saat hover dengan judul bergeser naik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Quote pers fade-in saat scroll | scroll | Quote pers diklaim memudar masuk saat scroll; observasi live 23 Nov 2026: TIDAK ada scroll reveal yang terdeteksi — section founders, best sellers, collaborations, dan press tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Smooth scrolling | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Carousel quote pers geser | klik | Klik "Slide right" → baris logo press bertranslasi horizontal satu logo: UPROXX pindah ke tengah dalam hitam tebal sementara logo tetangga (Vice, Adweek, Esquire) duduk faded/abu, dan quote di bawah swap ke quote UPROXX ("Seth Rogen has single handedly changed what the image of a stoner is.") | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Feed Instagram buka popup saat klik post | klik | Klik post membuka popup | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Teks hero "UP TO 30% OFF" animasi huruf | load | Teks hero tampil sebagai gambar/grafik, bukan teks yang dianimasikan huruf per huruf | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema krem/beige terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 12 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 13 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; isi dropdown Shop juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 14 | Dialog Account isi | klik | Ikon Account membuka dialog (tidak dibuka saat observasi); isi tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dialog Account, catat isinya |
| 15 | Pemilih warna produk — swap foto saat klik swatch | klik | Klik radio warna (mis. Blue untuk Glass Stash Jar) → foto produk swap dari jar hijau ke jar biru, cincin swatch terpilih pindah ke Blue; lengkap di tampilan post-click, tidak ada fade yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Baris "Shop by collection" geser horizontal | scroll/drag | Baris tile koleksi yang bisa di-scroll horizontal; drag/scroll-nya tidak dites di observasi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag/scroll baris koleksi dan amati perilaku gesernya |
| 17 | Scroll reveal section (umum) | scroll | TIDAK ADA scroll reveal: section founders, best sellers, collaborations, dan press tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 18 | Periode flip hero & jenis transisi (hard cut vs fade) | auto | Periode flip emas↔hitam tidak diukur; apakah flip itu hard cut atau fade tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur periode flip dan amati apakah transisinya hard cut atau fade |
| 19 | Durasi/easing geser carousel quote pers | klik | Durasi dan easing translasi logo + swap quote tidak diukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing geser carousel |

- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/pagination
  TIDAK tercatat.

## 9. ALUR
Browse (homepage / Shop All) → halaman produk (pilih varian) → keranjang → checkout.
Langkah keranjang/checkout TIDAK diamati (tidak ada pembelian saat observasi) — tidak dibangun.
Newsletter: isi email → "Subscribe" (perilaku setelah submit tidak diamati).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA tambahan di hero selain "Shop the Sale". Tidak ada video, audio, peta,
penampil 3D; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada age gate
(kemungkinan ada menurut Tole, tapi TIDAK teramati — jangan dibangun); tidak ada popup/
banner cookie; tidak ada form pencarian/keranjang/checkout yang dibangun; tidak ada
penanda teks karangan di replika.
PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan
(a) menyederhanakan harga jadi satu harga payable, (b) menambah brand band/craft story,
(c) menambah persistent category nav, (d) menambah atribusi quote, (e) membuat situs satu
halaman panjang, (f) interaksi klik "SMS code" untuk reveal harga, (g) animasi hover/fade-in.
Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah:
replika TIDAK menerapkan satu pun dari (a)–(g).

## 12. YANG BELUM PASTI
- "Ashtray by Seth" $46.40 vs "Ashtray 3.0 by Seth" $76.00 — BUKAN konflik: dua produk berbeda.
- Harga SMS-code hanya tercatat untuk 5 produk; untuk 3 lainnya JANGAN dihitung (diskon SMS bervariasi 15–30%).
- Visual persis grafik animasi hero, isi dropdown Shop, perilaku header saat scroll, bentuk persis logo, baris copyright — TIDAK tercatat.
- Indikator "+1"/"+2", rating/review produk 2–8, opsi warna per produk Best sellers — TIDAK tercatat.
- Isi "Scents by Seth" selain intro; atribusi quote pers + teks lengkap quote terpotong + kontrol carousel — TIDAK tercatat.
- Komposisi grid Shop All / Black Friday sale; apakah Black Friday punya URL koleksi sendiri — TIDAK tercatat.
- Halaman produk: galeri, review, produk terkait — TIDAK tercatat.
- Our Story: isi "A note from our founders" dan "Our Process", daftar Best sellers persis di halaman itu — TIDAK tercatat.
- Isi/caption 16 post Instagram; posisi feed vs carousel quote di homepage — TIDAK terverifikasi.
- Semua hex: PERKIRAAN VISUAL. Font Helvetica Neue: THIRD-PARTY REPORTED (metadata galeri Godly).
- Layout tablet/mobile: belum terverifikasi. Dialog Account: isi tidak teramati.
- Harga/stok: snapshot 22 Nov 2026. Foto berhak cipta: pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: Arunika Two/index.html (hero animasi + Welcome + Best sellers 8 produk + Scents by Seth + 3 kartu kolaborasi + carousel quote + feed Instagram 16 post + footer).
- Shop All / Black Friday sale: Arunika Two/shop-all.html (grid 11 produk dari data katalog teramati).
- Halaman produk: Arunika Two/ashtray-by-seth.html (harga, deskripsi, varian Sand sold out / Moss tersedia).
- Our Story: Arunika Two/our-story.html (H1, subhead, quote Seth Rogen, section founders, Best sellers, feed Instagram; isi yang tidak tercatat memakai penanda "[Content not recorded…]").
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: pakai stand-in gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-houseplant-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-houseplant-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-houseplant-final.md` — file ini.
4. Replika hasil build: `Arunika Two/index.html`, `Arunika Two/shop-all.html`,
   `Arunika Two/ashtray-by-seth.html`, `Arunika Two/our-story.html`.
