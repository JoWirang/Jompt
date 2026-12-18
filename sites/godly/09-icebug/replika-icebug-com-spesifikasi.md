# SPESIFIKASI REPLIKA — Verdant Market Digital
# URL: https://verdantmarketdigital.example
# JENIS SITUS: E-commerce (webshop alas kaki)
# Tanggal observasi: 22 Nov 2026 (research Godly 14:44–15:01 WIB; Fase 0 19:17–19:19 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/godly-research-2026-11-22.md bagian "9. Verdant Market Digital" +
# replika-website/godly-fase-0-batch1-2026-11-22.md bagian "09. Verdant Market Digital".
# Detail galeri: https://verdantmarketdigital.example (255.7K impressions, 2.5K outbound;
# Style: Clean, Big Background Image, Large Type, Editorial; Colour: Dark, Earthy;
# Cart Functionality, Hostwell).

---

## 1. IDENTITAS
- Nama situs: Verdant Market Digital
- URL: https://verdantmarketdigital.example
- JENIS SITUS: E-commerce (webshop alas kaki). Bukan company profile saja, bukan blog, bukan portofolio, bukan SaaS.
- Tanggal observasi: 22 Nov 2026
- Catatan musim: observasi live dilakukan di musim dingin; mata uang yang tampil adalah EN/SEK. Preview galeri Godly/Recent (dikurasi ~5 bulan sebelum observasi) menampilkan musim panas dengan mata uang EN/GBP — keduanya dicatat di bawah, dan spesifikasi ini mengikuti situs LIVE untuk teks yang berubah.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Halaman utama (ditiru dulu): Homepage — https://verdantmarketdigital.example
- Menu atas (berurutan): WOMEN, MEN, IMPACT (dropdown), SHOE FINDER, SEARCH, HELP, pemilih bahasa/mata uang (EN/SEK), LOGIN (dialog), CART (0).
- Section homepage menaut ke halaman produk dan kategori: Ready for Winter, Explore by Category (Walking Shoes, Winter Boots, Winter Running Shoes, Studded Winter Boots, Sneakers, Hiking Shoes, Waterproof Shoes, Trail Running Shoes, New Arrivals, Outlet), Winter Boots, Winter Running Shoes, Shoe Finder.
- Halaman yang ditiru dulu: homepage + kategori Women/Men + satu halaman produk + Shoe Finder.
- Footer — kolom INFO: FAQ, Shoe care, Privacy Policy, Shipping & Terms, Store Locator, Withdraw order, Create Return, Cookie Policy, Contact.
- Footer — kolom SOCIAL MEDIA: Picturegram, Facespace, Linkline, Viewtube, Pinboardly.
- Footer — kolom Verdant Market Digital: About Verdant Market Digital, Explore Verdant Market Digital, Impact, Traction Technology, Work at Verdant Market Digital, Speak up, Verdant Market Digital Xperience, Verdant Market Digital Stores, Press, Media.
- Footer juga memuat signup newsletter.
- Halaman di balik login/pembayaran: LOGIN (dialog), keranjang, dan checkout — hanya tampilan luar yang bisa direplikasi.
- Hierarki: homepage halaman primer; halaman kategori (Women/Men), halaman produk, dan Shoe Finder adalah halaman sekunder yang dicapai dari menu atas dan section homepage.
- URL halaman kategori/produk/Shoe Finder yang persis TIDAK tercatat dalam observasi ini — lihat section 12.
- Sifat konten: COMMERCE DINAMIS: harga produk live dalam SEK di homepage (mis. 1.599–2.599 SEK) dan carousel produk — HARGA ADALAH SNAPSHOT 22 Nov 2026. Dua kontrol "Play video" di homepage; tanpa audio, peta (hanya tautan Store Locator), atau 3D. Multi-bahasa/mata uang via pemilih EN/SEK. Toggle tema di footer: LIGHT / DARK / SYSTEM (System dipilih).

## 3. PALET WARNA (perkiraan visual)
- Fotografi: abu-hijau / biru-abu muted ~#6E7B78–#8A9794 (perkiraan) — foto hero tepi laut abu-abu, sepatu trail biru-abu.
- Placeholder foto hero saat loading: abu-abu ~#9AA0A0 (perkiraan) — foto hero masih loading sebagai placeholder abu-abu di sesi observasi live ini.
- Teks di atas foto hero: putih ~#FFFFFF.
- Teks isi gelap: ~#1F1F1F–#222222 (perkiraan).
- Latar halaman: putih/putih pudar ~#FFFFFF–#F4F4F2 (perkiraan).
- Garis/pemisah: abu tipis ~#DDDDDD (perkiraan).
- Tombol: persegi panjang outline tipis (border tipis, bukan pill terisi) — warna border putih di atas foto hero, gelap di atas latar terang (perkiraan).
- Tidak ada warna aksen terang yang tercatat; palet didominasi fotografi muted, putih, dan teks gelap.

## 4. TIPOGRAFI
- Font display: sans grotesque, headline putih BOLD BESAR di hero (teramati: "bold besar"). Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sans bold yang mirip.
- Font isi: sans bersih, ukuran kecil–sedang untuk label kategori, nama produk, dan harga.
- Judul section ("READY FOR WINTER", "EXPLORE BY CATEGORY") tampil huruf kapital semua.
- Berat font headline hero: bold (teramati). Berat font teks isi: regular (teramati).
- Radius sudut: tombol berupa persegi panjang outline — sudut tajam/kecil, BUKAN pill terisi membulat (teramati: "tombol berupa persegi panjang outline tipis, bukan pill terisi").
- Bayangan: tidak ada bayangan yang tercatat.
- Garis pemisah: tipis antar section (perkiraan).

## 5. LAYOUT UMUM
- Full-bleed: hero fotografi full-bleed menutupi lebar halaman.
- Header: satu baris di atas. Logo "Verdant Market Digital" di TENGAH. Menu WOMEN / MEN / IMPACT / SHOE FINDER di KIRI. SEARCH / HELP / EN/SEK / LOGIN / CART 0 di KANAN.
- Hero: foto full-bleed; label kecil kiri-bawah ("EVA RX9" di preview musim panas) dan headline putih bold besar kiri-bawah dengan dua tombol outline persegi panjang di bawahnya.
- Di bawah hero: carousel produk, tile kategori, promo, Shoe Finder, Our Promise, blok "WE'RE IN IT FOR THE LONG RUN…", blok newsletter, footer.
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK tercatat — lihat section 12.
- Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai urutan catatan observasi):
1. Header (satu baris: menu kiri, logo tengah, utilitas kanan)
2. Hero — foto full-bleed + headline + tombol READ MORE / SHOP NOW
3. READY FOR WINTER — carousel produk dengan harga SEK
4. EXPLORE BY CATEGORY — tile kategori
5. Promo — ALDA VGRIP / WINTER BOOTS / MIRA VGRIP
6. SHOE FINDER — "FIND YOUR MATCH"
7. OUR PROMISE — "Great shoes. Fair conditions. Radical transparency."
8. "WE'RE IN IT FOR THE LONG RUN…"
9. Newsletter — "JOIN OUR COMMUNITY" / SIGN UP NOW
10. Footer — kolom INFO / SOCIAL MEDIA / Verdant Market Digital + toggle tema LIGHT / DARK / SYSTEM + "© Verdant Market Digital 2026" dengan mark Planet Pledge, FairMade dan Good Business Certified

Halaman kategori Women (women.html): header + judul kategori + daftar kategori + grid produk + footer. Isi grid produk TIDAK tercatat lengkap — lihat section 12.
Halaman kategori Men (men.html): header + judul kategori + daftar kategori + grid produk + footer. Isi grid produk TIDAK tercatat — lihat section 12.
Halaman produk (product.html): header + halaman produk contoh (Sola Women's VGrip, 1,799 SEK) + footer. Detail produk (deskripsi, varian, stok, review) TIDAK tercatat — lihat section 12.
Halaman Shoe Finder (shoe-finder.html): header + "FIND YOUR MATCH" + footer. Langkah/pertanyaan finder TIDAK tercatat — lihat section 12.

## 7. PER SECTION
### 7.1 Header (satu baris, semua halaman)
- Kiri, berurutan: "WOMEN" / "MEN" / "IMPACT" (dropdown) / "SHOE FINDER".
- Tengah: logo "Verdant Market Digital".
- Kanan, berurutan: "SEARCH" / "HELP" / "EN/SEK" / "LOGIN" / "CART 0".
- "LOGIN" membuka dialog (isi dialog tidak tercatat — lihat section 12).
- "CART 0" — angka keranjang tampil "0".
- Isi dropdown IMPACT tidak tercatat — lihat section 12.
- Perilaku header saat scroll tidak tercatat — lihat section 12.

### 7.2 Hero
- Foto: full-bleed. Preview Godly (musim panas): kaki berjeans digulung dan sepatu trail biru-abu di bebatuan tepi laut abu-abu. LIVE (musim dingin, sesi ini): foto hero masih loading sebagai placeholder abu-abu — foto aslinya tidak tampil di sesi ini.
- Teks, verbatim:
  - Preview Godly (musim panas): label kecil kiri-bawah "EVA RX9" dan headline putih bold besar "One Shoe for Every Summer Plan" dengan tombol outline persegi panjang "READ MORE" / "SHOP NOW".
  - LIVE (musim dingin): layout sama, headline kini "Soft steps. Solid traction." (NEW: MOLA) dengan tombol outline "READ MORE" / "SHOP NOW" yang sama.
- Spesifikasi ini mengikuti situs LIVE untuk headline ("Soft steps. Solid traction." + "NEW: MOLA"); headline musim panas dicatat sebagai versi preview galeri, bukan versi live.
- Tombol: dua tombol outline persegi panjang — "READ MORE" dan "SHOP NOW". Bukan pill terisi.

### 7.3 READY FOR WINTER — carousel produk
- Judul section, verbatim: "READY FOR WINTER".
- Bentuk: carousel produk (kartu produk: foto, nama, harga). Harga dalam SEK.
- Produk yang tercatat (verbatim, dengan harga):
  - "Sola Women's VGrip" — "1,799 SEK"
  - "Alda Women's VGrip" — "1,999 SEK"
- Rentang harga yang tercatat di homepage: 1.599–2.599 SEK.
- Nama/harga produk lain di carousel TIDAK tercatat — lihat section 12.
- HARGA ADALAH SNAPSHOT 22 Nov 2026, bukan harga live.

### 7.4 EXPLORE BY CATEGORY — tile kategori
- Judul section, verbatim: "EXPLORE BY CATEGORY".
- Tile yang tercatat (nama kategori, verbatim): "Walking Shoes", "Winter Boots", "Winter Running Shoes", "Studded Winter Boots", "Sneakers", "Hiking Shoes", "Waterproof Shoes", "Trail Running Shoes", "New Arrivals", "Outlet".
- Catatan research meringkas tile yang tampil sebagai: Walking, Winter Boots, Winter Running, Sneakers, Hiking, Trail.
- Tiap tile menaut ke halaman kategori.

### 7.5 Promo — ALDA VGRIP / WINTER BOOTS / MIRA VGRIP
- Tiga blok promo, teks verbatim: "ALDA VGRIP", "WINTER BOOTS", "MIRA VGRIP".
- Isi/detail tiap promo (gambar, sub-teks, tombol) TIDAK tercatat — lihat section 12.

### 7.6 SHOE FINDER — "FIND YOUR MATCH"
- Judul/teks section, verbatim: "FIND YOUR MATCH".
- Shoe Finder adalah halaman/fitur pencari sepatu, dicapai dari menu atas "SHOE FINDER" dan section homepage ini.
- Langkah/pertanyaan/opsi finder TIDAK tercatat — lihat section 12.

### 7.7 OUR PROMISE
- Judul section, verbatim: "OUR PROMISE".
- Teks, verbatim: "Great shoes. Fair conditions. Radical transparency."

### 7.8 "WE'RE IN IT FOR THE LONG RUN…"
- Teks section, verbatim: "WE'RE IN IT FOR THE LONG RUN…"
- Isi/detail lain section ini TIDAK tercatat — lihat section 12.

### 7.9 Newsletter — "JOIN OUR COMMUNITY" / SIGN UP NOW
- Judul blok, verbatim: "JOIN OUR COMMUNITY".
- Tombol, verbatim: "SIGN UP NOW".
- Field/placeholder form newsletter TIDAK tercatat — lihat section 12.

### 7.10 Footer
- Toggle tema: "LIGHT" / "DARK" / "SYSTEM" — "SYSTEM" dipilih (teramati).
- Kolom INFO (tautan, verbatim, berurutan): "FAQ", "Shoe care", "Privacy Policy", "Shipping & Terms", "Store Locator", "Withdraw order", "Create Return", "Cookie Policy", "Contact".
- Kolom SOCIAL MEDIA (tautan, verbatim, berurutan): "Picturegram", "Facespace", "Linkline", "Viewtube", "Pinboardly".
- Kolom Verdant Market Digital (tautan, verbatim, berurutan): "About Verdant Market Digital", "Explore Verdant Market Digital", "Impact", "Traction Technology", "Work at Verdant Market Digital", "Speak up", "Verdant Market Digital Xperience", "Verdant Market Digital Stores", "Press", "Media".
- Signup newsletter ada di footer (lihat juga §7.9).
- Baris copyright, verbatim: "© Verdant Market Digital 2026" dengan mark "Planet Pledge", "FairMade" dan "Good Business Certified".
- Alamat, email, dan nomor telepon di footer TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Carousel produk "READY FOR WINTER": carousel (kartu produk bergeser); kontrol carousel yang persis (panah/dot) TIDAK tercatat — lihat section 12.
- Dropdown "IMPACT": menu dropdown; isinya TIDAK tercatat — lihat section 12.
- "LOGIN": membuka dialog; isi dialog TIDAK tercatat — lihat section 12.
- Pemilih bahasa/mata uang "EN/SEK": pemilih multi-bahasa/mata uang; opsi lain selain EN/SEK TIDAK tercatat — lihat section 12.
- Toggle tema footer "LIGHT" / "DARK" / "SYSTEM": toggle tiga pilihan; "SYSTEM" dipilih (teramati). Perilaku: mengganti tema terang/gelap situs.
- Dua kontrol "Play video" di homepage, di section SHOE FINDER dan OUR PROMISE (penempatan terverifikasi live Fase 2 batch 10; sebelumnya tidak tercatat).
- Tombol hero "READ MORE" / "SHOP NOW": tombol outline persegi panjang.
- Tidak ada animasi scramble/glitch yang tercatat. Tidak ada odometer/count-up yang tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loading foto hero (placeholder abu-abu) | load | Foto hero masih loading sebagai placeholder abu-abu di sesi 22 Nov, lalu foto tampil; di sesi batch 10 foto hero sudah tampil utuh ("NEW: MOLA — Soft steps. Solid traction.") tanpa animasi load yang tertangkap | tidak tercatat | Terverifikasi (sumber: riset 22 Nov) |
| 2 | Carousel produk "READY FOR WINTER" | klik "Next" | Kartu produk bergeser horizontal ke kiri ~1 kartu: boot pertama (Sola Women's VGrip) bergerak sebagian keluar layar kiri, Mola NT / Boda Men's VGrip masuk ke view; settle ~1–2 detik antara klik dan screenshot berikutnya | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10) |
| 3 | Toggle tema LIGHT / DARK / SYSTEM | klik "DARK" di footer | Seluruh situs recolour sekaligus: header, footer, dan latar page jadi hitam/gelap dengan teks putih; tombol DARK tampil tertekan; reversibel via LIGHT; fase transisi tidak tertangkap (end state saja) | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10) |
| 4 | Dropdown IMPACT | klik | Menu dropdown; isinya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dropdown dan perilaku buka/tutupnya |
| 5 | Video (dua kontrol "Play video": Shoe Finder dan Our Promise) | klik "Play video" | Dua tombol "Play video" hadir di section Shoe Finder dan Our Promise; setelah klik satu, kedua tombol terbaca "Pause video", menandakan state playing; tapi tidak ada frame bergerak yang terlihat di still screenshot — gambar Shoe Finder (sol bertabur di atas es) dan poster subway tampak identik sebelum dan sesudah klik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah background video Shoe Finder / Our Promise benar-benar bergerak (hanya label tombol berubah; gerakannya sendiri tidak terlihat di still screenshot — Fase 2 batch 10; jangan simpulkan video tidak ada) |
| 6 | Dialog LOGIN | klik | "LOGIN" membuka dialog; isi dialog tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan perilaku dialog login |
| 7 | Animasi scramble/glitch dan count-up | auto | Tidak ada animasi scramble/glitch atau odometer/count-up yang tercatat; batch 10 juga tidak mengamati yang seperti itu | tidak tercatat | BELUM TERAMATI — tidak ada scramble/glitch atau count-up yang teramati (perlu observasi ulang untuk memastikan) |
| 8 | Mega-menu WOMEN | klik "WOMEN" | Panel overlay full-height terbuka dari kiri menutupi ~setengah viewport (kategori, koleksi, aktivitas, teknologi, link "Shop women"); "Close" kembali ke page; fase slide tidak tertangkap (end state saja) | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10) |
| 9 | Dialog Welcome / negara + panel cookie | load | Modal tengah ("Welcome to Verdant Market Digital! … You are browsing from Indonesia") muncul di atas page; memilih "Sweden" dari daftar negara menutupnya; panel cookie di kanan ("This website uses cookies…") tetap terlihat setelah dua klik "STRICTLY NECESSARY" saat modal masih terbuka, dan baru tertutup saat kontrol "Strictly necessary" diklik setelah modal hilang | tidak tercatat | Terverifikasi (sumber: observasi live Fase 2 batch 10) |
| 10 | Hero / scroll reveal | load dan scroll pelan | TIDAK terdeteksi di sesi batch 10: foto hero (orang berjalan di salju, "NEW: MOLA — Soft steps. Solid traction.") dan section kategori/produk sudah terlihat utuh saat dicapai; bintik putih di hero adalah bagian foto diam, bukan salju jatuh di screenshot | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: fade/slide-in saat load/scroll (tidak ada reveal terlihat di sesi batch 10; jangan simpulkan tidak ada reveal) |
- State komponen: loading state teramati (foto hero masih loading sebagai placeholder abu-abu di sesi ini). Empty/no-data state, error state, disabled state, hover state: TIDAK tercatat — lihat section 12.
- Filter/sort/pencarian di halaman kategori: TIDAK tercatat — lihat section 12.
- Pagination/load more/infinite scroll: TIDAK tercatat — lihat section 12.
## 9. ALUR (jika ada)
- Navigasi: klik menu → halaman kategori (WOMEN/MEN); klik "SHOE FINDER" → halaman Shoe Finder; klik tile kategori → halaman kategori; klik kartu produk → halaman produk; klik tautan footer → halaman terkait.
- Alur keranjang/checkout: di balik login/pembayaran — hanya tampilan luar yang bisa direplikasi; langkah-langkahnya TIDAK tercatat — lihat section 12.
- Alur Shoe Finder (langkah 1 → 2 → 3): TIDAK tercatat — lihat section 12.
- Alur signup newsletter: TIDAK tercatat (field dan pesan setelah submit tidak tercatat) — lihat section 12.
- Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Observasi dilakukan di DESKTOP (sesi browser; ukuran viewport persis tidak tercatat).
- Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat.
- Tidak ada audio, peta (hanya tautan Store Locator), atau 3D di homepage.
- Tidak ada popup, modal (selain dialog LOGIN), atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada harga dalam mata uang lain selain SEK di observasi live (preview galeri menampilkan EN/GBP — itu versi lama, bukan live).
- Tidak ada komentar, widget chat, atau tombol "back to top" yang tercatat.
- Checklist Fase 0 yang tidak ada/tidak tercatat: empty/no-data state, error state, disabled state, filter/sort/search detail, pagination/load more/infinite scroll — semuanya tidak tercatat di situs ini (lihat section 12).

## 12. YANG BELUM PASTI
- Foto hero asli (musim dingin): tidak tampil di sesi observasi live — hanya placeholder abu-abu yang terlihat. Foto musim panas hanya diketahui dari preview galeri Godly/Recent (kaki berjeans digulung dan sepatu trail biru-abu di bebatuan tepi laut abu-abu).
- Nama/harga produk lain di carousel "READY FOR WINTER" selain "Sola Women's VGrip" (1,799 SEK) dan "Alda Women's VGrip" (1,999 SEK) — tidak tercatat; JANGAN dikarang.
- Isi dropdown IMPACT — tidak tercatat; JANGAN dikarang.
- Isi dialog LOGIN — tidak tercatat; JANGAN dikarang.
- Opsi pemilih bahasa/mata uang selain EN/SEK — tidak tercatat.
- Penempatan persis dua kontrol "Play video" di homepage — TERVERIFIKASI live Fase 2 batch 10: di section SHOE FINDER dan OUR PROMISE (bukan lagi tidak tercatat).
- KONFLIK (Fase 2 batch 10 vs §11): §11 mencatat "tidak ada popup, modal (selain dialog LOGIN), atau banner persetujuan cookie yang tercatat", tetapi observasi live batch 10 mengamati modal Welcome/negara ("Welcome to Verdant Market Digital! … You are browsing from Indonesia") dan panel cookie ("This website uses cookies…") — keduanya ADA di situs live. §11 belum diperbarui; konflik ini dicatat di sini sampai §11 direvisi.
- Detail blok promo ALDA VGRIP / WINTER BOOTS / MIRA VGRIP (gambar, sub-teks, tombol) — tidak tercatat.
- Isi section "WE'RE IN IT FOR THE LONG RUN…" selain teks judulnya — tidak tercatat.
- Field/placeholder form newsletter dan pesan setelah submit — tidak tercatat.
- Detail halaman kategori Women/Men (judul halaman, grid produk, filter/sort) — tidak tercatat; hanya nama-nama kategori dari §7.4 yang terverifikasi.
- Detail halaman produk (deskripsi, varian ukuran/warna, stok, review, produk terkait) — tidak tercatat; hanya nama "Sola Women's VGrip" dan harga "1,799 SEK" (atau "Alda Women's VGrip", "1,999 SEK") yang terverifikasi.
- Langkah/pertanyaan/opsi Shoe Finder — tidak tercatat; hanya teks "FIND YOUR MATCH" yang terverifikasi.
- URL persis halaman kategori/produk/Shoe Finder — tidak tercatat.
- Alamat, email, dan nomor telepon di footer — tidak tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak tercatat.
- Kontrol carousel "READY FOR WINTER" yang persis (panah/dot) — tidak tercatat.
- Lebar maksimum container, padding sisi, dan jarak antar-section — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- State hover/empty/error/disabled tiap komponen — tidak tercatat.
- Alur keranjang/checkout dan langkah Shoe Finder — tidak tercatat (di balik login/pembayaran).
- Harga SEK adalah SNAPSHOT 22 Nov 2026 — harga live bisa sudah berubah; jangan klaim sebagai harga saat ini.
- Foto berhak cipta: semua foto (hero, produk, kategori, promo) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (gradien/foto placeholder abu) dan mencatatnya sebagai perbedaan di laporan verifikasi.
