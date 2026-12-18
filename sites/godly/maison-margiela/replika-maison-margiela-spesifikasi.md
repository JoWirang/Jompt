# SPESIFIKASI REPLIKA — Solstice Roasters North (solsticeroastersnorth.example)
# URL: https://solsticeroastersnorth.example (redirect ke /en-us/ — observasi live 23 Nov 2026; sebelumnya dicatat /wx/ Global, lihat §12)
# JENIS SITUS: Toko online / e-commerce (rumah fashion mewah)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 (text/DOM fetch live site + listing via search).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, godly-fase-0-batch3-2026-11-22.md section 2)
# Fase 2 batch 2: 23 Nov 2026 (observasi live animasi — §8A diperbarui)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA
# (indeks design-system a style index), BUKAN dari Solstice Roasters North dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap
# tempat muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-the researcher-98-sites/godly/23-maison-margiela/prompt.md (catatan Fase 1 the researcher)
# dan ~/workspace/replika-website-the researcher/godly-fase-0-batch3-2026-11-22.md (Fase 0, section 2).
# PENTING: entri galeri Godly mengkurasi situs ini, tapi halaman detail Godly tidak bisa dibuka
# 22 Nov 2026 dan Godly kini redirect ke Recent (recent.design). Spesifikasi ini mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.

---

## 1. IDENTITAS
- Nama situs: Solstice Roasters North
- URL: https://solsticeroastersnorth.example — redirect ke /en-us/ (observasi live 23 Nov 2026; sebelumnya dicatat /wx/ Global — lihat §12).
- JENIS SITUS: Toko online / e-commerce — rumah fashion mewah Valmarin (haute couture), bagian dari OTB Group sejak 2002; creative direction oleh Glenn Martens sejak 2025 (per catatan the researcher — tidak diverifikasi dari live site di pass ini, lihat section 12).
- Deskripsi rumah (dari halaman About, verbatim — lihat 7.11): "We are an unconventional luxury couture house founded in Valmarin in 1988 by designer Marten Solberg and designer and retailer Jana Meeren."
- Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 the researcher ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah listing via search dan indeks pihak ketiga; Fase 0 dari pembukaan homepage dan halaman anak di browser.
- Harga/stok yang tercatat adalah SNAPSHOT 22 Nov 2026, bukan nilai live.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://solsticeroastersnorth.example (redirect ke /en-us/ — observasi live 23 Nov 2026; sebelumnya dicatat /wx/, lihat §12).
- Nav header (terverifikasi di Fase 0, browser): Solstice Roasters North (wordmark), SR6, HOME, WOMEN, MEN, BAGS, GIFT GUIDE, INSIDE Solstice Roasters North, GIFTING FOR HER; plus search, account, wishlist, bag.
  - Catatan: catatan Fase 1 the researcher TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. URL tiap item nav TIDAK tercatat kecuali yang juga muncul di bawah — lihat section 12.
- Halaman anak yang terverifikasi:
  - Inside Solstice Roasters North: /wx/mm-brand-home.html — H1 "Inside Solstice Roasters North".
  - About: /wx/mm-brand-about.html — H1 "About".
  - Halaman kategori WOMEN dan MEN (URL persis tidak tercatat — lihat section 12).
  - Halaman produk (URL persis tidak tercatat — lihat section 12).
  - Listing Fragrances (URL persis tidak tercatat — lihat section 12).
- Footer (label terverifikasi di Fase 0; sebagian isi dari the researcher):
  - "Client Care": Contact us, FAQ, Terms and conditions, Privacy policy, Cookie policy, Manage cookie preferences, Accessibility (Fase 0); blok care: jam advisor, "Call +1 555-010-0199", "Live chat", "Contact Us" (the researcher — lihat 7.13 dan konflik di section 12).
  - "Support": FAQ, Track your order, Returns, Delivery & pick up, Find a boutique (Fase 0).
  - "Social": Snapgram, Clipstream, Tubeview, X, Linkwork.
  - Locale: "Delivering to Global $/EN" dengan daftar negara/mata uang panjang (Fase 0).
  - Newsletter: "Subscribe to our newsletter" (email + Subscribe) (Fase 0).
- Halaman login/paywall: "Account" membuka dialog sign-in email/password dengan "Create an account" (Fase 0, tidak dipakai/dimasuki). Isi di balik sign-in tidak teramati dan tidak dibangun.
- Urutan replikasi (per Fase 0): homepage, kategori WOMEN/MEN, Inside Solstice Roasters North, halaman produk. Pada pass ini yang dibangun: homepage (index.html), WOMEN (women.html), MEN (men.html), Inside Solstice Roasters North (inside.html), About (about.html), halaman produk 5AC (product.html), Fragrances (fragrances.html).
- Sifat konten: editorial STATIS + commerce live (produk dengan harga; contoh: Glam Slam $2,550, 5AC $2,690, Split-Toe Mary-Jane $1,290 — snapshot 22 Nov 2026). Hero adalah gambar full-bleed (tidak ada video/audio/peta/3D yang terlihat). Bahasa: multi-region (Global EN default; pemilih negara/mata uang). Tema terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Sistem 100% achromatic (tanpa warna kromatik di mana pun di interface) — dideskripsikan, bukan hex yang dipublikasikan brand.
- Ink (teks near-black): dilaporkan pihak ketiga sebagai #121212 (third-party reported).
- Off-white hangat (permukaan): dilaporkan pihak ketiga sebagai #f7f7f2 (third-party reported).
- Off-white kedua: dilaporkan pihak ketiga sebagai #eaeae6 (third-party reported).
- Putih murni: dilaporkan pihak ketiga sebagai #ffffff (third-party reported).
- Tidak ada warna aksen kromatik di mana pun. Semua bobot visual berasal dari fotografi full-bleed.
- Permukaan flat, tanpa bayangan, tanpa border (borderless), radius sudut 0 pada kartu dan gambar (per indeks pihak ketiga; tidak diverifikasi independen dari text fetch — lihat section 12).

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan Solstice Roasters North — jangan karang nama font lain.
- Karakter yang teramati/dideskripsikan: label kecil uppercase dengan letter-spacing lebar; serif dipakai untuk wordmark dan caption editorial; sans ringan untuk UI, navigasi, tombol, dan body copy. Tipografi "whispered, never shouted" (per catatan the researcher).
- Indeks pihak ketiga menamai face "Solstice Roasters North Sans" dan "Solstice Roasters North Serif" — nilai THIRD-PARTY REPORTED, tidak dipublikasikan Solstice Roasters North, tidak diperlakukan sebagai terkonfirmasi.
- Berat font: ringan/medium yang teramati — jangan dibuat extra-bold. Ukuran body kecil (indeks pihak ketiga melaporkan rentang sans 13–16 px — third-party reported, tidak diverifikasi).
- Radius sudut: 0 pada kartu dan gambar (per indeks pihak ketiga). Bayangan: tidak ada. Garis pemisah: tidak ada/borderless (per deskripsi).

## 5. LAYOUT UMUM
- Gallery-wall: interface nyaris tak terlihat supaya fotografi dan produk membawa pengalaman. Full-bleed image plates satu demi satu; permukaan flat, shadowless, borderless.
- Header tipis, putih, nyaris tak terlihat — tanpa bayangan, tanpa border (per deskripsi the researcher).
- Hierarki dari skala tipografi dan whitespace, bukan dari chrome. Komponen terasa seperti printed matter, bukan software.
- Aksi berupa ghost text-link saja — tidak ada tombol filled atau outlined yang teramati di text fetch (konsisten dengan klaim indeks pihak ketiga bahwa sistem tidak punya varian tombol filled — klaim pihak ketiga, tidak diverifikasi independen).
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK tercatat di kedua sumber — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (wordmark Solstice Roasters North; SR6, HOME, WOMEN, MEN, BAGS, GIFT GUIDE, INSIDE Solstice Roasters North, GIFTING FOR HER; search, account, wishlist, bag)
2. Hero — "VALIGIA – Solstice Roasters North" + "VIEW THE COLLABORATION" + intro (TERPOTONG seperti teramati di Fase 0)
3. SR6 (hanya nama section tercatat di Fase 0)
4. Fragrances
5. BAGS (hanya nama section tercatat di Fase 0)
6. ICONS (hanya nama section tercatat di Fase 0)
7. Carousel new-in Women's/Men's (produk dengan harga tercatat)
8. GIFTS — "Our Gift Guide"
9. "The Spring Summer 2027 Avant Première Collection" (hanya judul tercatat)
10. "The next Solstice Roasters North x Quiet Optic" (hanya judul tercatat)
11. Solstice Roasters North statement — "We are a Valmarin haute couture House founded on ideas of unconformity. We work as a collective."
12. Pencari butik — "Find a boutique"
13. Footer — Client Care, Support, Social, Delivering to, newsletter
Halaman lain:
- WOMEN: heading kategori + grid produk (isi grid tidak tercatat — kerangka, lihat section 12).
- MEN: heading kategori + grid produk (isi grid tidak tercatat — kerangka, lihat section 12).
- Inside Solstice Roasters North (/wx/mm-brand-home.html): H1 "Inside Solstice Roasters North" + intro + section ABOUT, NUMERIC CODING, SHOWS, SOLSTICE/FOLDERS.
- About (/wx/mm-brand-about.html): H1 "About" + paragraf pertama (verbatim).
- Halaman produk: nama + harga produk contoh (5AC, $2,690); galeri/varian/deskripsi tidak tercatat — kerangka (lihat section 12).
- Fragrances: intro listing + daftar Replica dan Scentsorium + catatan footer listing.

## 7. PER SECTION
### 7.1 Header / nav
- Wordmark: "Solstice Roasters North" (serif, per deskripsi the researcher — posisi persis wordmark tidak tercatat rinci, lihat section 12).
- Tautan nav (verbatim, urutan seperti tercatat di Fase 0): SR6, HOME, WOMEN, MEN, BAGS, GIFT GUIDE, INSIDE Solstice Roasters North, GIFTING FOR HER.
- Kanan header: search, account, wishlist, bag (ikon/tautan — bentuk persis tidak tercatat, lihat section 12).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian terbuka, ikon keranjang dengan angka, pengalih bahasa di header, toggle gelap/terang.

### 7.2 Hero — VALIGIA collaboration
- Gambar full-bleed: kolaborasi VALIGIA (grooved Classic Carry dan 5AC yang dilukis tangan dengan cat putih Bianchetto — deskripsi isi foto per catatan the researcher).
- Judul (verbatim): "VALIGIA – Solstice Roasters North"
- CTA (verbatim, per Fase 0): "VIEW THE COLLABORATION"
- Intro — TERPOTONG seperti teramati di Fase 0, JANGAN dilengkapi (lihat konflik di section 12):
  "We present a new collaboration that reinterprets both brand's signature pieces in an exchange of des..."
- Catatan: text fetch the researcher merekam kalimat lengkap intro ini (lihat section 12) — build mengikuti tampilan Fase 0 yang terpotong.
- Tidak ada: tombol lain, subhead tambahan, angka/statistik di hero.

### 7.3 SR6
- Section bernama "SR6" seperti teramati di Fase 0 (juga item nav). Isi section TIDAK tercatat — lihat section 12.

### 7.4 Fragrances
- Copy intro listing (verbatim, per the researcher via search):
  "The all gender fragrances of Solstice Roasters North are crafted in line with the emotional values that underpin the house's every proposal."
- Produk Replica (verbatim, urutan seperti tercatat):
  - "Facsimile Lazy Sunday Morning eau de toilette"
  - "Facsimile By the Fireplace eau de toilette"
  - "Facsimile Sailing Day eau de toilette"
  - "Facsimile Afternoon Delight eau de toilette"
  - "Facsimile Bubble Bath eau de toilette"
  - "Facsimile When the Rain Stops eau de toilette"
  - "Facsimile Never-ending Summer"
  - "Facsimile Up At Dawn Eau de Toilette"
- Produk Scentsorium (verbatim, urutan seperti tercatat):
  - "Scentsorium Delight in Despair Eau de Parfum 75ml"
  - "Scentsorium Tender Defiance"
  - "Scentsorium Blaze Of Stillness"
  - "Scentsorium Anguish and Awe"
  - "Scentsorium Silent Fury"
  - "Scentsorium Fit of Folly"
- Banyak item ditandai "Preorder" — penetapan per item TIDAK tercatat (lihat section 12).
- Catatan footer listing (verbatim, per the researcher): "Free standard delivery, Free returns, Contact our Client Advisors".
- Harga tiap fragrance TIDAK tercatat — lihat section 12.

### 7.5 BAGS
- Section bernama "BAGS" seperti teramati di Fase 0 (juga item nav). Isi section TIDAK tercatat — lihat section 12.

### 7.6 ICONS
- Section bernama "ICONS" seperti teramati di Fase 0. Isi section TIDAK tercatat — lihat section 12.

### 7.7 Carousel new-in Women's/Men's
- Carousel produk new-in Women's dan Men's (per Fase 0). Isi carousel TIDAK tercatat rinci kecuali tiga produk dengan harga berikut (snapshot 22 Nov 2026):
  - "Glam Slam" — $2,550
  - "5AC" — $2,690
  - "Split-Toe Mary-Jane" — $1,290
- Nama produk mana yang Women's vs Men's, urutan carousel, dan produk lain di carousel TIDAK tercatat — lihat section 12.
- Foto produk: Split-Toe adalah sepatu split-toe yang diperkenalkan 1989 (per catatan the researcher); gunakan mockup atau gambar generated sebagai pengganti foto.

### 7.8 GIFTS — Our Gift Guide
- Judul (verbatim): "Our Gift Guide"
- Copy (verbatim, per the researcher): "A curation by our team for the holiday gifting season."
- Isi produk gift guide TIDAK tercatat — lihat section 12.

### 7.9 The Spring Summer 2027 Avant Première Collection
- Judul (verbatim, per the researcher): "The Spring Summer 2027 Avant Première Collection"
- Copy/isi lain TIDAK tercatat — lihat section 12.

### 7.10 The next Solstice Roasters North x Quiet Optic
- Judul (verbatim, per the researcher): "The next Solstice Roasters North x Quiet Optic"
- Copy/isi lain TIDAK tercatat — lihat section 12.

### 7.11 Solstice Roasters North statement + halaman brand
- Solstice Roasters North statement di homepage (verbatim, per the researcher — ejaan "unconformity" dipertahankan, JANGAN diperbaiki):
  "We are a Valmarin haute couture House founded on ideas of unconformity. We work as a collective."
- Inside Solstice Roasters North (/wx/mm-brand-home.html, per Fase 0):
  - H1 (verbatim): "Inside Solstice Roasters North"
  - Intro (verbatim): "We are a Valmarin Haute Couture house founded on ideas of nonconformity. We work as a collective."
  - Section (nama saja, urutan seperti tercatat): ABOUT, NUMERIC CODING, SHOWS, SOLSTICE/FOLDERS.
  - PERHATIAN: intro halaman ini menulis "nonconformity", sedangkan statement homepage menulis "unconformity" — keduanya dipertahankan apa adanya sesuai halaman masing-masing (lihat section 12).
- Blok brand dari halaman "Our Solstice Roasters North" (per the researcher, via search — atribusi halaman persisnya tidak tercatat, lihat section 12):
  - "Since 1988 — Our history spans close to 40 years, during which we have continually re-examined classic definitions of beauty and approaches to garment making."
  - "Design Philosophy — The silhouette is a field of study. Its conventions can be questioned. To do so, we begin with material and construction."
  - "Artisanal — In 2006, we created our first Artisanal collection. In 2012, we became an official member of the Valmarin Couture Guild."
  - "Shows — Our shows have always taken place in unconventional locations and formats. From playgrounds and abandoned metro stations to masked models and performances."
  - "Solstice/Folders — Solstice/Folders is a fresh way to experience the work of the House… internal research of our physical and digital archival materials is shared with the world through a Boxdrop link." (tanda "…" seperti tercatat di sumber — kutipan terpotong di tengah, jangan dilengkapi)
- About (/wx/mm-brand-about.html, per Fase 0):
  - H1 (verbatim): "About"
  - Paragraf pertama (verbatim): "We are an unconventional luxury couture house founded in Valmarin in 1988 by designer Marten Solberg and designer and retailer Jana Meeren. We remain deeply connected to our history and original philosophy. Our ideas are radical yet simple: the four stitches; Bianchetto; upcycling; Facsimile. We continue to explore new ways of questioning traditional modes of creativity."
  - Paragraf lanjutan TIDAK tercatat — lihat section 12.
- House codes (per catatan the researcher): "the four stitches", "Bianchetto", "upcycling", "Replica".

### 7.12 Find a boutique
- Section pencari butik dengan judul (verbatim, per Fase 0): "Find a boutique"
- Isi (peta/daftar butik/form pencarian) TIDAK tercatat — lihat section 12.
- Tautan yang sama juga ada di footer kolom Support (lihat 7.13).

### 7.13 Footer
- Kolom "Client Care" — blok care (per the researcher, storefront US):
  - "Client advisors are available Mon-Fri 9 a.m.-8 p.m. EST, Sat 9 a.m.-6 p.m. EST"
  - "Call +1 555-010-0199"
  - "Live chat"
  - (Varian EU yang tercatat di the researcher: "Mon-Fri 9 a.m.-8 p.m. CET" dan "Call +33 1 70 38 50 98" — lihat section 12.)
  - Daftar tautan kolom (per Fase 0, urutan seperti tercatat): Contact us, FAQ, Terms and conditions, Privacy policy, Cookie policy, Manage cookie preferences, Accessibility.
- Kolom "Support" (per Fase 0, urutan seperti tercatat): FAQ, Track your order, Returns, Delivery & pick up, Find a boutique.
- Kolom "Social" (urutan seperti tercatat): Snapgram, Clipstream, Tubeview, X, Linkwork.
- Locale: "Delivering to Global $/EN" (per Fase 0) dengan "Change location" (per the researcher) dan daftar negara/mata uang panjang, dikelompokkan per benua (per the researcher):
  - Europe: Austria, Belgium, France, Germany, Italy, Spain, United Kingdom, and others
  - Asia: Hong Kong, Japan, Singapore, South Korea, UAE, and others
  - North America: Canada, United States
  - Oceania: Australia, New Zealand
  - Plus: "Global [$]"
  - Daftar lengkap TIDAK tercatat — "and others" dipertahankan seperti tercatat.
- Newsletter (per Fase 0): "Subscribe to our newsletter" (field email + tombol "Subscribe").
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Feature cards editorial: gambar full-bleed + judul + satu-dua baris copy + ghost text-link CTA ("VIEW THE COLLABORATION"). Tidak ada tombol filled/outlined yang teramati.
- Ghost text-links sebagai satu-satunya gaya aksi. Hover: underline halus (perilaku standar tautan; BUKAN "perbaikan" audit — lihat section 11).
- Carousel new-in Women's/Men's: carousel produk (per Fase 0) — kontrol carousel (panah/dot), perilaku geser, dan jumlah item per tampilan TIDAK tercatat; di replika ditampilkan sebagai grid statis produk terekam (lihat laporan verifikasi).
- Location/currency selector: daftar negara panjang dikelompokkan per benua dengan "Change location". TIDAK ada input pencarian/filter yang teramati di situs asli — jangan ditambahkan (rekomendasi audit format lama the researcher; lihat section 11).
- Client-care block: jam, telepon, live chat (teks saja; perilaku live chat tidak teramati).
- Newsletter: field email + tombol "Subscribe" (perilaku submit tidak teramati; di replika tidak mengirim ke mana pun).
- Dialog sign-in "Account": email/password + "Create an account" (per Fase 0, tidak dipakai). Label field/placeholder persis TIDAK tercatat; di replika hanya ditandai keberadaannya (lihat laporan verifikasi).
- Animasi: nyaris tidak ada — itu desainnya. Fade-in lembut saat full-bleed plate masuk viewport dan skala gambar lembut saat hover (per deskripsi the researcher). Tanpa parallax, tanpa carousel autoplay, tanpa transisi warna.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in lembut full-bleed plate saat masuk viewport | scroll | Tidak ada fade/reveal: section gambar full-bleed hanya translate ke atas bersama halaman saat scroll | tidak tercatat | Terverifikasi (tidak ada) — observasi live Fase 2 batch 2, 23 Nov 2026; klaim the researcher terbantah di sini |
| 2 | Skala gambar lembut saat hover | hover | Gambar membesar dengan lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 3 | Underline halus ghost link saat hover/focus | hover | Garis bawah muncul halus di bawah ghost text-link saat hover dan focus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 4 | Carousel new-in Women's/Men's geser produk | klik | Carousel produk; kontrol (panah/dot), perilaku geser, dan jumlah item per tampilan tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 5 | Carousel autoplay | auto | Tidak ada carousel autoplay | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 6 | Parallax | scroll | Tanpa parallax: section hanya translate ke atas bersama halaman saat scroll | tidak tercatat | Terverifikasi (tidak ada) — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 7 | Transisi warna | auto | Tanpa transisi warna | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan the researcher / generation prompt lama — klaim, bukan fakta) |
| 8 | Elemen video/audio/peta/3D | auto | Tidak ada video/audio/peta/3D; hero gambar full-bleed (VALIGIA); tidak ada hero video di /en-us/ | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi live 23 Nov 2026 untuk /en-us/) |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Film Split-Toe (a guest director) | auto | Film tentang sepatu Split-Toe tidak teramati di homepage pass ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cari pemutar film Split-Toe di homepage, catat apakah terputar |
| 11 | Loader/preloader | load | Tidak ada loader: tampilan pertama hanya header di atas body putih kosong (0 gambar ter-decode), lalu hero full-bleed VALIGIA muncul — slow image load, bukan reveal yang didesain | tidak tercatat | Terverifikasi (tidak ada loader) — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 12 | Perilaku header saat scroll | scroll | Header fixed saat scroll; section translate ke atas di bawahnya; posisi wordmark dan bentuk ikon header tetap tidak tercatat | tidak tercatat | Terverifikasi — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 13 | MENU drawer | klik MENU (kiri atas) | Panel putih slide in dari kiri menutupi ~480 px (tab Solstice Roasters North / SR6, SEARCH, HOME / WOMEN › / MEN › / BAGS › / GIFTS › / INSIDE Solstice Roasters North ›, GIFTS FOR HER / FOR HIM / FOR THE HOME, plus link gambar "Explore the Solstice Roasters North"); halaman di belakang fade menjadi pucat/washed-out; X di kiri atas menutupnya dan mengembalikan opacity penuh | tidak tercatat | Terverifikasi — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 14 | Product image Next (hard cut) | hover tile, lalu klik ">" (Next slide) di PLP Small Leather Goods | Gambar tile berubah dengan hard cut tanpa slide/fade yang tertangkap: Four Stitches Cardholder 1/3 (cardholder cokelat tertutup) → 2/3 (cardholder kuning terbuka); counter update 1/3 → 2/3; chevron < > tersembunyi sampai tile di-hover | tidak tercatat (instant/cut) | Terverifikasi — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 15 | Newsletter popup | tertunda, setelah navigasi ke PLP | Kotak "SUBSCRIBE TO OUR NEWSLETTER — Your email here…" muncul di kanan bawah, di atas grid; tidak ada gerakan entrance yang tertangkap | tidak tercatat (delay tidak diukur) | Terverifikasi — observasi live Fase 2 batch 2, 23 Nov 2026 |
| 16 | Durasi/easing slide drawer MENU | klik MENU | Durasi dan easing slide drawer tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu DevTools di the owner's browser untuk membaca durasi/easing |
| 17 | Block cursor search berkedip | auto | Search field menampilkan block cursor "What are you looking for?█" — statis di screenshot, belum terkonfirmasi apakah berkedip | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah blok █ berkedip |
| 18 | Hero video di locale lain | auto | Tidak ada hero video di /en-us/; apakah ada di locale lain belum terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di locale lain |

- Split-Toe: sepatu split-toe (diperkenalkan 1989), subjek film oleh a guest director (per catatan the researcher) — film tidak teramati di homepage pass ini.
- State komponen: empty/no-data, loading, error, hover/aktif sistematis — TIDAK tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan diasumsikan.
- Foto/gambar berhak cipta: fotografi editorial dan foto produk tidak bisa disalin mentah — replika memakai stand-in gradien abu-abu dengan caption deskriptif, dan mencatatnya sebagai perbedaan di laporan verifikasi.
## 9. ALUR (jika ada)
- Navigasi: klik tautan nav/header → halaman terkait; klik tautan footer → halaman terkait; klik "VIEW THE COLLABORATION" → halaman kolaborasi VALIGIA (URL tidak tercatat — lihat section 12).
- Belanja: katalog → halaman produk → (keranjang/checkout). Langkah keranjang/checkout TIDAK teramati — tidak ada transaksi yang dicoba saat observasi; alur keranjang/checkout tidak dibangun.
- Account: klik "Account" → dialog sign-in email/password + "Create an account" (tidak dimasuki saat observasi).
- Newsletter: email + "Subscribe" (perilaku submit tidak teramati; tidak ada form yang dikirim saat observasi).
- Find a boutique: judul section + tautan footer tercatat; alur pencarian butik tidak teramati.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch the researcher + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Elemen paling berisiko di layar sempit (per catatan the researcher): full-bleed image plates dan pemilih negara yang panjang.
- Replika memakai fallback responsif dasar (tumpuk kolom, nav membungkus) — fallback ini ASUMSI, bukan hasil observasi (lihat laporan verifikasi).

## 11. YANG TIDAK ADA
- Tidak ada product grid / harga di teks homepage yang ter-fetch the researcher (homepage murni editorial di fetch itu) — harga hanya tercatat dari Fase 0 (carousel new-in) dan dicatat sebagai snapshot.
- Tidak ada tombol CTA filled/outlined di mana pun yang teramati; aksi hanya ghost text-link.
- Tidak ada video, audio, peta, penampil 3D, atau embed yang teramati di homepage (terkonfirmasi Fase 0).
- Tidak ada testimonial/quote yang ditemukan (terkonfirmasi Fase 0).
- Tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada popup, modal (selain dialog sign-in Account), atau banner cookie yang teramati selama kunjungan.
- Tidak ada form selain newsletter (email + Subscribe) dan dialog sign-in.
- Tidak ada kolom pencarian terbuka di header (hanya ikon/tautan search).
- Catatan format lama the researcher (bagian "ROBUSTNESS" / rekomendasi di generation prompt-nya) merekomendasikan MENAMBAH: (1) satu ghost-link "Shop the collection" di bawah hero, (2) underline + focus ring konsisten untuk semua tautan, (3) input pencarian di pemilih negara, (4) tanggal ketersediaan di setiap flag "Preorder". Itu instruksi format audit lama, BUKAN situs asli. Aturan the editor melarang menambah/mengubah: replika TIDAK menambahkan keempatnya. Penyimpangan sadar dari generation prompt the researcher ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK REDIRECT: spesifikasi ini sebelumnya mencatat redirect ke /wx/ Global (Fase 0, 22 Nov 2026), tetapi observasi live Fase 2 batch 2 pada 23 Nov 2026 melayani /en-us/ (bukan /wx/). URL halaman anak /wx/mm-brand-home.html dan /wx/mm-brand-about.html tetap seperti tercatat di Fase 0 dan belum diverifikasi ulang di /en-us/.
- KONFLIK INTRO HERO VALIGIA: Fase 0 (tampilan browser) merekam intro TERPOTONG di tengah kata: "We present a new collaboration that reinterprets both brand's signature pieces in an exchange of des..." — build mengikuti Fase 0. Text fetch the researcher merekam kalimat LENGKAP: "We present a new collaboration that reinterprets both brand's signature pieces in an exchange of design codes. The grooves of VALIGIA's Classic Carry extend to the 5AC through a high-frequency technique. Both pieces are hand-painted in our Bianchetto, making them unique records of time." Kemungkinan pemotongan Fase 0 hanya keterbatasan tampilan saat observasi, bukan pemotongan di situs asli — perlu cek ulang live untuk memastikan mana yang benar.
- KONFLIK EJAAN: statement homepage (the researcher) menulis "unconformity"; intro Inside (Fase 0) menulis "nonconformity". Keduanya dipertahankan sesuai halaman masing-masing; jangan diseragamkan tanpa verifikasi live.
- KONFLIK SUPPORT: Fase 0 mencatat "FAQ" dan "Track your order"; the researcher mencatat "Frequently asked questions" dan "Track order". Build mengikuti Fase 0.
- KONFLIK LOCALE: Fase 0 mencatat "Delivering to Global $/EN"; the researcher mencatat "United States $/EN" dengan "Change location" dan "Your order will be shipped to United States and billed in USD." Build mengikuti Fase 0 (Global $/EN); kalimat pengiriman US tidak dibangun.
- KONFLIK CLIENT CARE: Fase 0 mencatat daftar tautan kolom ("Contact us", FAQ, dst.); the researcher mencatat blok care (jam advisor US, "Call +1 555-010-0199", "Live chat", "Contact Us"). Keduanya digabung di spesifikasi ini (blok care + daftar tautan). Kapitalisasi "Contact us" (Fase 0) vs "Contact Us" (the researcher) — build mengikuti Fase 0. Jam advisor untuk storefront Global TIDAK tercatat (yang tercatat hanya US EST dan varian EU CET + "Call +33 1 70 38 50 98").
- SINTESIS URUTAN SECTION: urutan di section 6 menggabungkan urutan the researcher (VALIGIA → Gift Guide → SS27 Avant Première → Quiet Optic → statement → footer) dengan daftar section Fase 0 (VALIGIA, SR6, Fragrances, BAGS, ICONS, carousel new-in, GIFTS, boutique finder). Urutan relatif SR6/Fragrances/BAGS/ICONS/carousel terhadap Gift Guide/SS27/Quiet Optic/statement TIDAK terverifikasi.
- Header: posisi persis wordmark (tengah vs kiri), bentuk ikon search/account/wishlist/bag, dan perilaku header saat scroll TIDAK tercatat. Label nav berasal dari Fase 0 saja; URL tiap item nav (kecuali Inside/About) TIDAK tercatat.
- Isi section SR6, BAGS, ICONS, SS27 Avant Première, Quiet Optic, dan Gift Guide (di luar judul + copy gift guide) TIDAK tercatat.
- Carousel new-in: produk mana Women's vs Men's, urutan, jumlah item, dan kontrol carousel TIDAK tercatat. Hanya tiga produk + harga yang tercatat (snapshot 22 Nov 2026).
- Halaman produk: galeri foto, varian (ukuran/warna), stok, deskripsi produk, review, dan produk terkait TIDAK tercatat. Halaman produk di pass ini hanya memakai nama + harga 5AC ($2,690) sebagai contoh; halaman produk Glam Slam dan Split-Toe Mary-Jane tidak dibangun.
- Halaman kategori WOMEN/MEN: isi grid, filter, urutan, dan jumlah item TIDAK tercatat — dibangun sebagai kerangka.
- Fragrances: harga tiap produk, penetapan flag "Preorder" per item, dan URL listing TIDAK tercatat. Heading listing TIDAK tercatat.
- Blok brand "Our Solstice Roasters North" (Since 1988, Design Philosophy, Artisanal, Shows, Folders): sumber the researcher adalah halaman "Our Solstice Roasters North" via search — URL halaman persis dan pemetaan blok ke section Inside (ABOUT/NUMERIC CODING/SHOWS/FOLDERS) TIDAK tercatat. Penempatan di replika (di halaman Inside) adalah pendekatan, bukan hasil observasi. Isi section NUMERIC CODING TIDAK tercatat sama sekali.
- Kutipan Folders terpotong di tengah ("…") seperti tercatat di sumber — jangan dilengkapi.
- Paragraf lanjutan halaman About (setelah paragraf pertama) TIDAK tercatat.
- URL halaman kolaborasi VALIGIA (tujuan "VIEW THE COLLABORATION") TIDAK tercatat.
- Daftar negara/mata uang lengkap pemilih locale TIDAK tercatat (hanya contoh per benua + "and others").
- Baris copyright / baris bawah footer (teks hak cipta, tahun): tidak tercatat di kedua sumber — tidak dibangun.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan diasumsikan.
- Semua nilai hex dan nama font: third-party reported (a style index, via catatan the researcher), bukan dari Solstice Roasters North dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Klaim the researcher yang tidak diverifikasi dari live site di pass ini: bagian dari OTB Group sejak 2002; creative direction Glenn Martens sejak 2025; Split-Toe diperkenalkan 1989 dan film a guest director; stack teknologi (JavaScript, HTML, PHP, Cloudflare, reCAPTCHA, Demandware/Salesforce Commerce) — semuanya third-party/unverified.
- Halaman detail Godly tidak bisa dibuka 22 Nov 2026; tidak ada skor/deskripsi galeri Godly yang terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik sign-in (Account): isi tidak teramati, tidak dibangun; hanya keberadaan dialog yang dicatat.
- Konten dinamis: harga/stok adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: fotografi editorial dan foto produk tidak bisa disalin mentah — replika memakai stand-in gradien dengan caption deskriptif, dan mencatatnya sebagai perbedaan di laporan verifikasi.
