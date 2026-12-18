# SPESIFIKASI REPLIKA — Cairn Provisions 62
# URL: https://cairnprovisions62.example
# JENIS SITUS: Company profile / landing page (brand minuman energi zero-sugar, 5 rasa)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2-2026-11-22.md §1 (observasi live 22 Nov 2026) + cssda-fase-0-batch2-2026-11-22.md §11 (Fase 0)

---

## 1. IDENTITAS
- Nama situs: Cairn Provisions 62 (Cairn Provisions 62)
- URL: https://cairnprovisions62.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan satu brand minuman energi zero-sugar dalam 5 rasa. Bukan toko (tanpa keranjang/checkout), bukan blog, bukan portofolio, bukan SaaS.
- Award: Website of the Day 11 Nov 2026 (CSS Design Awards); skor juri akhir 8.53; public UI 8.60, UX 8.61, INN 8.39 (20 votes). Desainer: Studio Vireo, Port Halden. Kategori: Food & Drink. Tags: Animated, Colorful, Responsive.
- Design Gallery "About" (teks halaman detail Design Gallery, BUKAN teks situs): "Zero-sugar Cairn Provisions 62 drink in 5 bold flavors — vibrant, interactive site designed to showcase flavor characters and connect with customers."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: PADA DASARNYA SATU HALAMAN + SATU halaman legal terpisah. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Homepage — https://cairnprovisions62.example — semua section dicapai lewat anchor in-page. Nav header: Flavors → /#flavors, About us → /#about, FAQ (anchor), Contacts (anchor). Footer menambah: Why Cairn Provisions 62, Flavors, FAQ, Contacts (anchor).
- Halaman 2: Privacy Policy — https://cairnprovisions62.example — halaman terpisah, dicapai dari link footer. Isi halaman ini TIDAK TEREKAM dalam observasi ini — lihat section 12.
- Hierarki: homepage halaman primer; Privacy Policy halaman legal sekunder. Urutan replikasi: homepage, lalu Privacy Policy.
- Tanpa toko, keranjang, atau checkout. Pembelian diarahkan keluar: via Marketplace One dan ClipShop (lihat §7.8).
- Sifat konten: STATIS (teks dan angka tetap). Tanpa harga live, stok, feed, atau data API. Tanpa video, audio, peta, atau 3D; hanya gambar rasa animasi/marquee. Bahasa: Inggris saja, tanpa pemilih bahasa. Tanpa toggle gelap/terang. (Catatan Fase 0 menyebut "Latar gelap seluruhnya" — bertentangan dengan observasi live yang menunjukkan gradient pastel terang di sebagian besar halaman; spesifikasi ini mengikuti observasi live; konflik dicatat di section 12.)

## 3. PALET WARNA (perkiraan visual)
- Gradient pastel lembut yang membasahi SELURUH halaman: lavender/violet pucat di atas meleleh lewat pink dan peach ke kuning hangat di bawah — perkiraan: lavender ~#E6D9F5, pink ~#F6C9DD, peach ~#FBD9C0, kuning hangat ~#FBE9A8 (perkiraan).
- Kaleng: biru jenuh (blueberry) ~#2E6BFF, merah/pink (strawberry) ~#F43F5E, oranye ~#FF7A1A (perkiraan).
- Tipe utama: putih ~#FFFFFF.
- Teks body / footer / statement besar "Not For Everyone": hitam ~#111111–#000000 (perkiraan).
- Section rasa masing-masing warna datar full-screen: hot pink ~#FF2E88, mint/hijau pucat ~#C8F0D8, biru pucat ~#C9DCFF, kuning pucat ~#FFF3B0 (perkiraan). Hanya 4 warna tercatat untuk 5 rasa — pemetaan warna ke rasa TIDAK TEREKAM, lihat section 12.
- Footer: hitam ~#000000–#111111 dengan tipe putih.
- Blok shop: hijau (warna hijau persisnya tidak terekam) — lihat section 12.
- Underline headline About: merah bergelombang digambar tangan ~#E63946 (perkiraan).
- Banner cookie: warna latar tidak terekam — lihat section 12.

## 4. TIPOGRAFI
- Display: grotesque sans SANGAT BESAR, BERAT, AGAK CONDENSED — dipakai untuk huruf raksasa "Cairn Provisions 62" di hero dan heading. Berat: heavy/bold (teramati).
- Headline About "It's a real Cairn Provisions 62. For real focus.": SERIF BOLD ITALIC dengan underline merah bergelombang digambar tangan.
- Label/nav kecil: sans kecil, rapi, UPPERCASE.
- Nama rasa ("WILD STRAWBERRY", "SOLAR ORANGE"): sans condensed TINGGI dan BOLD.
- Pertanyaan FAQ: sans MID-WEIGHT.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed heavy + serif bold italic yang mirip.
- Radius sudut: pill (membulat penuh) untuk nav dan tombol CTA; sudut kartu/kaleng mengikuti bentuk objek. Tidak ada nilai radius persis yang terekam.
- Bayangan: tidak ada bayangan yang tercatat secara eksplisit dalam observasi.

## 5. LAYOUT UMUM
- Satu halaman panjang, full-bleed; section rasa full-screen (satu layar penuh per rasa).
- Header: satu baris — pill nav di tengah; tombol pill kiri dan kanan. Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK TEREKAM — lihat section 12.
- Jarak antar-section, lebar maksimum container, dan padding sisi TIDAK TEREKAM secara numerik — lihat section 12.
- Garis pemisah: tidak ada garis pemisah yang tercatat; pemisah antar-section adalah perubahan warna/gradient full-screen.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (pill nav + tombol "Shop now" / "Photogram")
2. Hero — "Cairn Provisions 62" raksasa + tiga kaleng miring + kartu "Zero sugar Cairn Provisions 62 drink in 5 bold flavors"
3. Flavours — carousel full-screen, satu rasa sekali (urutan: Citrus Lemon, Blueberry Rush, Wild Strawberry, Solar Orange, Green Apple)
4. About — "It's a real Cairn Provisions 62. For real focus." + paragraf + gambar kaleng + 5 benefit (01–05)
5. "Not For Everyone" — section hitam full-width
6. Gallery — mosaik kartu persegi (foto + tile warna datar)
7. FAQ — delapan pertanyaan (accordion)
8. Contact — "Have a question? Want to collaborate? Or just say hi." + form kontak + blok hijau "Check out the full assortment" ("Shop on Marketplace One")
9. Footer — hitam
10. Cookie banner (muncul di atas halaman; "No thanks" diklik saat observasi)
Halaman Privacy Policy: header + isi (tidak terekam) + footer — lihat section 12.

## 7. PER SECTION
### 7.1 Header
- Satu baris. Kiri: tombol pill "Shop now". Tengah: pill nav berisi, berurutan: "Flavors", "About", "FAQ", "Contacts". Kanan: tombol pill "Photogram".
- Href terverifikasi: Flavors → /#flavors; About us → /#about; FAQ dan Contacts berupa anchor (URL anchor persisnya tidak terekam satu per satu — lihat section 12).
- Logo: TIDAK ADA logo terpisah yang tercatat di header selain tombol-tombol di atas — jangan tambahkan logo.
- Tidak ada: kolom pencarian, ikon keranjang/akun, jam live, pengalih bahasa, hamburger (di desktop).

### 7.2 Hero
- Latar: gradient pastel (lavender di atas → pink → peach → kuning hangat di bawah).
- Huruf raksasa "Cairn Provisions 62" putih, selebar penuh, di atas gradient.
- Tiga kaleng MIRING (biru, merah, oranye) berdiri di atas huruf.
- Kartu kecil di kiri: "Zero sugar Cairn Provisions 62 drink in 5 bold flavors".
- Tombol: TIDAK ADA tombol CTA di hero (tombol "Shop now" dan "Photogram" ada di header, bukan di hero).
- TIDAK ADA teks lain di hero yang terekam.

### 7.3 Flavours (carousel)
- Carousel full-screen, SATU rasa sekali. Panah "PREV" dan "NEXT" di sisi kiri/kanan. Nama rasa dalam tipe besar di BAWAH TENGAH.
- Urutan carousel (verbatim, sesuai urutan tampil): Citrus Lemon, Blueberry Rush, Wild Strawberry, Solar Orange, Green Apple.
- Nama rasa tampil huruf kapital semua: "WILD STRAWBERRY", "SOLAR ORANGE" (teramati); tiga rasa lain tampil dengan pola yang sama ("CITRUS LEMON", "BLUEBERRY RUSH", "GREEN APPLE" — bentuk kapital mengikuti pola dua nama yang teramati).
- Teks section (verbatim):
  - "Fruity Cairn Provisions 62. Zero sugar."
  - "Each flavour is built around a single fruit — not a mystery blend."
- Pemetaan warna latar per rasa TIDAK TEREKAM (hanya 4 warna datar tercatat untuk 5 rasa: hot pink, mint/hijau pucat, biru pucat, kuning pucat) — lihat section 12.
- Perilaku TIDAK TER-RENDER (live): di carousel hanya kaleng Strawberry yang menampilkan label cetaknya; empat kaleng lain tampil sebagai silinder silver/abu-abu kosong; kaleng besar tengah (berlabel "SOLAR ORANGE" di bawah) juga silver kosong — tekstur kaleng 3D tidak termuat saat observasi. Replika membangun kaleng sebagai stand-in silinder dan mencatatnya sebagai perbedaan (lihat laporan verifikasi).

### 7.4 About
- Headline (serif bold italic, dengan underline merah bergelombang digambar tangan): "It's a real Cairn Provisions 62. For real focus."
- Paragraf (verbatim): "Cairn Provisions 62 isn't a party drink. It's an Cairn Provisions 62 drink for focus, clarity and steady Cairn Provisions 62 — without sugar, without the crash. Each can gives you 200 mg of caffeine and a clean, natural taste. No fake flavours. No weird aftertaste. Just something that works — and doesn't make you feel bad about it."
- Gambar: kaleng-kaleng di atas rak putih, sebuah blueberry, kaleng-kaleng "WILD STRAWBERRY". (Deskripsi gambar seadanya ini saja yang terekam; komposisi persis tiap gambar tidak terekam — lihat section 12.)
- Lima benefit sebagai tabel/list (verbatim):
  - "01 — 200 mg of natural caffeine from green coffee beans"
  - "02 — Zero sugar, zero calories, zero aspartame"
  - "03 — L-theanine for smooth, focused Cairn Provisions 62"
  - "04 — B-group vitamins to support Cairn Provisions 62 metabolism"
  - "05 — Adaptogens to help you stay steady under stress"

### 7.5 "Not For Everyone" (section hitam full-width)
- Judul/statement besar (hitam latar, tipe putih/hitam — tipe utama putih, statement besar hitam di atas latar hitam? Perhatian: observasi mencatat "black for body copy, footer, large 'Not For Everyone' statement" dan section ini "full-width black section" — tipe statement tampil kontras di atas latar hitam; warna tipe persis statement tidak terekam terpisah — lihat section 12): "Not For Everyone"
- Teks (verbatim): "If you want a sugary soda with a caffeine kick — this isn't for you. But if you want focus without the crash, welcome. Cairn Provisions 62 is for people who work, train, create and stay in control of their day."

### 7.6 Gallery
- Mosaik kartu PERSEGI: foto + tile warna datar.
- Foto yang teridentifikasi: foto orang berkacamata di kolam renang; foto orang berdiri di samping kaleng pink besar.
- Dua tile TIDAK TER-RENDER: tampil sebagai blok solid kuning mustard dan oranye terbakar tanpa foto — lihat section 12.
- Judul/heading section galeri TIDAK TEREKAM — jangan tambahkan judul.
- Tampilan yang dimaksud (hanya dari Design Gallery capture, DILABELI sebagai itu, BUKAN observasi live): laptop di rumput di samping kaleng, karakter buah kartun, headline "THIS ISN'T ABOUT HYPING YOU UP. IT'S ABOUT STAYING LOCKED IN TO YOUR OWN THING." hitam dan merah bergelombang. Headline ini TIDAK terverifikasi live — jangan dimasukkan ke replika sebagai teks situs; dicatat di sini hanya sebagai petunjuk tampilan yang dimaksud.

### 7.7 FAQ (accordion, delapan pertanyaan)
- Pertanyaan (verbatim, berurutan):
  1. "What is Cairn Provisions 62?"
  2. "How much caffeine is in each can?"
  3. "Is Cairn Provisions 62 sugar-free?"
  4. "What's in a can of Cairn Provisions 62?"
  5. "Is Cairn Provisions 62 vegan?"
  6. "Is Cairn Provisions 62 safe for kids?"
  7. "Where can I buy Cairn Provisions 62?"
  8. "How much does Cairn Provisions 62 cost?"
- Jawaban: kata-kata jawaban verbatim LENGKAP tidak terekam; yang terekam adalah fakta-fakta jawaban di DOM sebagai berikut (jangan karang kalimat jawaban di luar fakta ini):
  - 200 mg caffeine per can; 0 sugar, 0 calories, 0 aspartame
  - dimaniskan stevia dan erythritol
  - bahan: carbonated water, natural flavours, citric acid, caffeine, L-theanine, B-group vitamins, adaptogens
  - vegan, gluten-free, tidak cocok untuk anak di bawah 18 atau wanita hamil/menyusui
  - dijual via Marketplace One dan ClipShop
  - harga $30 untuk pack 12 kaleng / $60 untuk 24
- Model interaksi: ACCORDION (klik pertanyaan untuk membuka jawaban; sisanya tersembunyi). Apakah satu jawaban terbuka menutup yang lain, atau beberapa bisa terbuka sekaligus — TIDAK TEREKAM, lihat section 12.

### 7.8 Contact
- Teks (verbatim): "Have a question? Want to collaborate? Or just say hi."
- Form kontak: field "Name", "Email", "Message", tombol "Send message". Form TIDAK disubmit saat observasi. Placeholder tiap field, field wajib/tidak, dan pesan error TIDAK TEREKAM — lihat section 12.
- Blok hijau: "Check out the full assortment" dengan tombol "Shop on Marketplace One".
- Posisi blok hijau relatif terhadap form (di samping/di bawah) TIDAK TEREKAM persis — lihat section 12.

### 7.9 Footer (hitam, tipe putih)
- Teks (verbatim):
  - "Cairn Provisions 62 — Made with care in the EU"
  - "Not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine."
- Tautan footer: Why Cairn Provisions 62, Flavors, FAQ, Contacts (anchor) + Privacy Policy (/privacy-policy).
- Baris copyright ("© …") TIDAK TEREKAM — jangan tambahkan.
- Alamat, email, atau nomor telepon TIDAK TEREKAM di footer — jangan tambahkan.

### 7.10 Cookie banner
- Teks (verbatim): "Yes, we use cookies. Sugar-free. SiteMetrics cookies show us how the site performs. No ads, no selling your data."
- Tombol: "Cool got it" dan "No thanks". Saat observasi, "No thanks" DIKLIK (banner tertutup).
- Posisi banner di layar dan warna latarnya TIDAK TEREKAM — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Pill navigation (header): tautan anchor ke section dalam halaman.
- Pill CTA: "Shop now" (kiri header), "Photogram" (kanan header). Tujuan href keduanya TIDAK TEREKAM — lihat section 12.
- Flavour carousel: maju/mundur lewat klik "PREV" / "NEXT"; seluruh section berubah warna per rasa. BUKAN scroll-pinned, BUKAN autoplay (autoplay tidak teramati).
- Benefit table: list bernomor 01–05, tampil sekaligus (bukan accordion).
- Mosaik galeri foto: grid kartu persegi, statis (tidak ada interaksi klik yang teramati).
- FAQ accordion: klik pertanyaan membuka jawaban; sisanya tersembunyi. Aturan buka-tutup ganda tidak terekam.
- Form kontak: field Name, Email, Message + tombol "Send message"; tidak disubmit saat observasi.
- Blok shop Marketplace One: tombol "Shop on Marketplace One" (tautan keluar ke Marketplace One; URL persis tidak terekam).
- Cookie banner: dua tombol ("Cool got it" / "No thanks"); "No thanks" diklik dan banner tertutup.
- Animasi: kaleng hero miring di atas huruf; scroll bergerak antar blok warna full-screen; carousel mewarnai ulang seluruh section per rasa.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader layar hitam + counter persen | load | Layar hitam, logotype "Cairn Provisions 62" outline dan "0 %" kanan bawah; hilang dalam beberapa detik ke hero | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 2 | Carousel rasa "Next flavor" + recolour section | klik | Klik "Next flavor" memindahkan kaleng tengah dari Wild Strawberry ke Solar Orange, latar berubah dari pink ke oranye, label bawah berubah dari "WILD STRAWBERRY" menjadi "SOLAR ORANGE"; kelima rasa: Blueberry, Wild Strawberry, Solar Orange, Citrus Lemon, Black Cherry | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 3 | Kaleng hero miring di atas huruf "Cairn Provisions 62", tanpa bobbing kontinu | load | Tiga kaleng miring (Blueberry, Wild Strawberry, Orange) di atas huruf "Cairn Provisions 62" raksasa pada gradient pink–oranye–kuning; sampling piksel ~4,5 detik menunjukkan kaleng di posisi yang praktis identik — tidak ada bobbing kontinu yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 4 | Pergeseran hue gradient latar saat scroll | scroll | Gradient latar bergeser hue mengikuti scroll: hero pink-oranye → section rasa pink → area FAQ pink-oranye-kuning | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 5 | FAQ accordion | klik | Klik item FAQ pertama ("What is Cairn Provisions 62?") membuka accordion — "+" menjadi "−", jawaban muncul ("Cairn Provisions 62 is an Cairn Provisions 62 drink that brings Cairn Provisions 62, flavor and a little bit of attitude…"), dan halaman melompat ke section FAQ | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 6 | Cookie banner tertutup | klik | Banner cookie dengan tombol "Cool got it" / "No thanks"; klaim lama "No thanks" diklik dan banner tertutup | tidak tercatat | TIDAK terverifikasi di observasi (observasi live batch 14, 23 Nov 2026 tidak menguji banner cookie) |
| 7 | Scroll antar blok warna full-screen (satu rasa satu layar penuh) | scroll | Klaim lama: scrolling bergerak antar blok warna full-screen; yang teramati live justru pergeseran hue gradient (baris 4), bukan blok full-screen per rasa | tidak tercatat | TIDAK terverifikasi di observasi (observasi live batch 14, 23 Nov 2026) |
| 8 | Autoplay carousel rasa | auto | Carousel hanya maju lewat klik di sesi batch 14; apakah maju sendiri belum diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: diamkan halaman dan catat apakah carousel maju sendiri |
| 9 | Animasi hover | hover | Hover state tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu rasa/tautan dan catat perubahannya (batch 14: hover tidak teramati di sesi ini) |
| 10 | Durasi total preloader dan nilai akhir counter | load | Preloader terlihat (baris 1), tetapi durasi total dan nilai akhir counter tidak diukur/dicatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi preloader dan catat nilai akhir counter |
| 11 | Fade-in / parallax saat scroll | scroll | Tidak ada fade-in atau parallax yang teramati jelas di sesi batch 14 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan dan catat fade-in/parallax bila ada |
| 12 | Marquee / video / counter di homepage | kontinu | Tidak ada marquee, video, atau counter yang teramati di sesi batch 14 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada marquee, video, atau counter yang berjalan |
- State komponen: loading state — TIDAK ADA loader yang teramati. Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Disabled state: tidak ada di situs ini. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi anchor: klik menu → scroll ke section; klik "Shop now" / "Shop on Marketplace One" → keluar ke toko (Marketplace One/ClipShop); klik "Photogram" → keluar ke Photogram.
- Form kontak tidak dikirim saat observasi; tidak ada transaksi yang diselesaikan.

## 10. RESPONSIF
- Observasi live dilakukan di DESKTOP (ukuran viewport persis tidak tercatat dalam berkas observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — tag Design Gallery menyebut "Responsive" tapi tidak ada viewport tablet/mobile yang diamati. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada toko/keranjang/checkout di situs ini (pembelian lewat Marketplace One dan ClipShop eksternal).
- Tidak ada loader/preloader yang teramati.
- Tidak ada popup atau modal (selain cookie banner).
- Tidak ada newsletter signup, langganan, akun/login.
- Tidak ada harga jual di halaman utama selain harga pack di jawaban FAQ ($30 / 12 kaleng, $60 / 24 kaleng).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada tombol CTA di hero (hanya di header).
- Tidak ada baris copyright di footer yang terekam.

## 12. YANG BELUM PASTI
- Isi halaman Privacy Policy (/privacy-policy): TIDAK TEREKAM SAMA SEKALI — judul section, teks, maupun tabelnya. Replika membangun halaman dengan header/footer yang sama dan penanda bahwa isinya belum terekam. Perlu observasi ulang halaman tersebut dan salin verbatim.
- Pemetaan warna latar ke tiap rasa di carousel: hanya 4 warna datar tercatat (hot pink, mint/hijau pucat, biru pucat, kuning pucat) untuk 5 rasa; warna untuk rasa kelima dan pemetaan pastinya tidak terekam. Yang bisa dipastikan: Wild Strawberry = hot pink (sesuai kaleng merah/pink); pemetaan lain adalah perkiraan.
- Href persis: tombol "Shop now", tombol "Photogram", tombol "Shop on Marketplace One", dan anchor FAQ/Contacts di header — tidak terekam satu per satu. Jangan karang URL tujuan.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak terekam.
- Jarak antar-section, lebar maksimum container, padding sisi, ukuran font numerik — tidak terekam.
- Warna hijau blok "Check out the full assortment", warna latar banner cookie, dan posisi banner cookie di layar — tidak terekam.
- Warna tipe persis statement "Not For Everyone" di atas latar hitam — observasi mencatat hitam untuk statement besar itu sekaligus section hitam full-width; kontras persisnya tidak terekam.
- Aturan accordion FAQ (apakah membuka satu jawaban menutup yang lain) — tidak terekam.
- Placeholder field form, field wajib/tidak, pesan error, dan posisi blok hijau relatif terhadap form — tidak terekam.
- Komposisi persis tiap gambar About (kaleng di rak putih, blueberry, kaleng "WILD STRAWBERRY") dan tiap foto galeri selain dua yang teridentifikasi — tidak terekam.
- Dua tile galeri (kuning mustard dan oranye terbakar) tampil tanpa foto saat observasi — apakah itu tile warna datar yang disengaja atau foto yang gagal muat, TIDAK BISA DIBEDAKAN dari observasi ini.
- Headline "THIS ISN'T ABOUT HYPING YOU UP. IT'S ABOUT STAYING LOCKED IN TO YOUR OWN THING." hanya terlihat di Design Gallery capture (dilabeli sebagai itu) — kehadirannya di situs live TIDAK terverifikasi; jangan jadikan teks replika.
- KONFLIK ANTAR SUMBER: Fase 0 menulis "Latar gelap seluruhnya" untuk situs ini, sementara observasi live menunjukkan gradient pastel terang di sebagian besar halaman dengan section hitam hanya di "Not For Everyone" dan footer. Spesifikasi ini mengikuti observasi live.
- KONFLIK (observasi live batch 14, 23 Nov 2026): preloader ADA di situs live (layar hitam, "Cairn Provisions 62" outline, counter "0 %" kanan bawah) — bertentangan dengan klaim lama di §8 ("TIDAK ADA loader yang teramati") dan §11 ("Tidak ada loader/preloader yang teramati"). Ikuti observasi live batch 14; replika belum punya preloader.
- KONFLIK (observasi live batch 14, 23 Nov 2026): scroll live menggeser hue gradient latar (pink-oranye → pink → pink-oranye-kuning), BUKAN bergerak antar blok warna full-screen satu rasa satu layar penuh seperti klaim lama §8A baris 3. Ikuti observasi live batch 14.
- KONFLIK (observasi live batch 14, 23 Nov 2026): tombol carousel yang diklik live berlabel "Next flavor", sementara dokumen lama mencatat tombol "PREV" / "NEXT" (replika memakai PREV/NEXT). Label pasti tombol carousel perlu verifikasi ulang sebelum build diperbaiki.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada — semua konten statis; tidak ada data live yang perlu di-snapshot.
- Foto berhak cipta: semua foto (kaleng, buah, orang, galeri) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
