# SPESIFIKASI REPLIKA — Hearth & Mill
# URL: https://hearthmill.example
# JENIS SITUS: E-commerce / situs brand (selai, pesto, dan awetan Solmare; jualan via toko eksternal)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md
#   bagian "## 3. Hearth & Mill — 5 Nov 2026" (observasi live Fase 1)
#   dan ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md
#   bagian "## 3. Hearth & Mill" (Fase 0: jenis situs + peta situs + sifat konten).
# Tidak ada sumber fakta lain yang dipakai.

---

## 1. IDENTITAS
- Nama situs: Hearth & Mill
- URL: https://hearthmill.example (versi Inggris; pengalih IT/EN di kiri atas)
- Awwwards detail URL: https://hearthmill.example
- JENIS SITUS: E-commerce / situs brand — selai, pesto, dan awetan Solmare; jualan via toko eksternal (bukan checkout di domain ini). Bukan company profile satu halaman, bukan blog, bukan portofolio, bukan SaaS/dashboard.
- Creator: Studio Q27.
- Award: SOTD 5 Nov 2026, 7.33/10; DEV AWARD 7.58/10.
- SOTD breakdown (Design / Usability / Creativity / Content): 7.40 / 7.29 / 7.23 / 7.40. DEV breakdown: 7.60 / 8.20 / 7.60 / 7.60 / 7.20 / 7.40.
- Awwwards description (verbatim): "An immersive web journey through Hearth & Mill, blending Solmaran heritage with Three.js, Nuxt, GSAP and smooth Lenis interactions."
- Technologies & tools (menurut Awwwards): GSAP, Three.js, Nuxt.js. Categories: Food & Drink, Promotional, Animation, Navigation Menu, Typography, 3D, Interaction Design. Highlighted elements (menurut Awwwards): Product Page, Hover, Loading, Hero – Home (Scroll).
- Heading halaman (DOM): "Hearth & Mill: Solmaran artisan marmalades, spreads and preserves".
- Tanggal observasi: 22 Nov 2026.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, dicapai via overlay MENU full-screen. Bukan satu halaman panjang.
- Halaman utama (ditiru dulu): Home — https://hearthmill.example
- Halaman lain:
  - Pantry — /en/dispensa
  - Production — /en/produzione
  - Experience — /en/experience
  - About — /en/chi-siamo
  - Contacts — /en/contatti
  - Shop — tautan eksternal https://hearthmill.example (membuka situs lain, bukan halaman di domain ini)
- Hierarki: Home → Pantry → halaman detail produk (contoh URL yang dicatat Fase 0: /en/dispensa/jam-of-blood-oranges, dst.).
- Halaman mana yang jadi halaman utama untuk ditiru dulu (menurut Fase 0): homepage + Pantry + satu halaman produk + Production.
- Footer: Instagram (tautan sosial; alamat/handle Instagram tidak tercatat).
- Tanpa login/paywall di domain ini; checkout terjadi di Hearth & Mill (toko eksternal).
- Sifat konten: sebagian besar STATIS; tidak ada harga di homepage sendiri (produk mengarah ke Pantry/toko). Tidak ada harga live, stok, atau feed live yang teramati. Tanpa video, audio, peta, atau 3D (catatan Fase 0 — terlepas dari teknologi Three.js/WebGL yang tercantum Awwwards untuk hero; tidak ada video/audio/peta/embed yang teramati). MULTI-BAHASA: toggle IT/EN (kiri atas, path /it dan /en). Tanpa toggle gelap/terang (desain oranye/krem).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: krem pucat/ivory (perkiraan visual; tidak ada hex yang dipublikasikan untuk latar ini).
- Bentuk bulat besar di belakang stoples: burgundy gelap #762530 (palet Awwwards; dipakai juga untuk tombol diamond/lingkaran di kanan atas).
- Oranye-merah terang #E94E1B (palet Awwwards) — dipakai untuk: pil bahasa EN (aktif), aksen tombol MENU, dan huruf latar raksasa.
- Preloader: layar burgundy gelap solid (konsisten dengan #762530) dengan "%" dalam serif oranye.
- Label produk: oranye, pink/ungu, merah, krem (warna label bervariasi per produk, seperti teramati).
- Semua hex di atas adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet — kecuali #762530 dan #E94E1B yang merupakan palet yang dipublikasikan Awwwards.

## 4. TIPOGRAFI
- Display: serif kontras tinggi dengan bentuk flared/old-style — dipakai untuk kata latar raksasa dan untuk kata label produk di stoples ("Danza Antica", "Pesto Rosso"). Berat font tidak terverifikasi — jangan ditebak; jangan dibuat extra-bold.
- Isi/label kecil: sans-serif kecil polos — dipakai untuk "MENU", "SCROLL TO DISCOVER", "Privacy & Cookies", dan pil bahasa.
- Logo: "Hearth & Mill" — serif wordmark dengan ilustrasi kecil petani berkeranjang di atasnya.
- Menu overlay: link serif raksasa ("HOME", "PANTRY", "PRODUCTION", "EXPERIENCE").
- Tidak ada nama font yang dipublikasikan atau dinyatakan — jangan karang nama font; pakai serif kontras tinggi + sans-serif kecil polos yang mirip.
- Radius sudut: tombol "MENU" berbentuk pil (membulat); tombol diamond/lingkaran di kanan atas berbentuk diamond/lingkaran burgundy; bentuk burgundy di belakang stoples membulat besar. Nilai radius persis tidak terverifikasi.
- Bayangan: tidak ada bayangan yang tercatat dalam observasi.
- Garis pemisah: tidak ada garis pemisah yang tercatat dalam observasi.

## 5. LAYOUT UMUM
- Homepage pada dasarnya SATU hero WebGL full-screen, bukan halaman bertumpuk konvensional. Tidak ada container sempit yang terlihat; hero mengisi viewport penuh.
- Top bar: satu baris — pengalih bahasa IT / EN (EN aktif, oranye) di kiri; logo "Hearth & Mill" di tengah; tombol pil "MENU" dan tombol diamond/lingkaran burgundy di kanan.
- Tengah: deretan/carousel stoples kaca bertutup perak, miring, di atas bentuk burgundy dan huruf serif oranye raksasa.
- Bawah: "Privacy & Cookies" di kiri bawah; "SCROLL TO DISCOVER" di tengah bawah.
- Menu overlay: full-screen, menutupi seluruh halaman saat dibuka.
- Cookie banner: tampil saat kunjungan (ditutup dengan "Reject"); posisi persis banner tidak tercatat selain tombol "Accept" dan "Reject" yang ada di dalamnya.
- Jarak antar-section: tidak ada section bertumpuk yang teramati di homepage — homepage tetap di hero/carousel saat scroll (lihat §6).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Preloader (setiap kali halaman dimuat — teramati 0%)
2. Top bar: pengalih bahasa IT / EN | logo "Hearth & Mill" | tombol pil "MENU" + tombol diamond/lingkaran burgundy
3. Hero WebGL full-screen: deretan/carousel stoples kaca bertutup perak, miring, di atas bentuk burgundy dan huruf serif oranye raksasa
4. Bawah hero: "Privacy & Cookies" (kiri bawah) | "SCROLL TO DISCOVER" (tengah bawah)
5. Cookie banner (tampil saat kunjungan; ditutup dengan "Reject")
6. Menu overlay (hanya saat dibuka — bukan section tetap halaman)

Tidak ada section homepage lebih lanjut yang muncul saat scroll — homepage tetap di hero/carousel dalam sesi ini. JANGAN tambah section About/Production/Experience di homepage; itu destinasi menu, bukan section homepage yang terverifikasi.

Halaman Pantry (/en/dispensa), Production (/en/produzione), Experience (/en/experience), About (/en/chi-siamo), Contacts (/en/contatti): TIDAK DIBUKA dalam observasi — isi section tiap halaman itu TIDAK TERVERIFIKASI (lihat §12). Yang terverifikasi hanya: keberadaan dan URL-nya dari menu/Fase 0, dan daftar 10 produk di DOM homepage (§7.3).

## 7. PER SECTION
### 7.1 Preloader / loader
- Latar: layar burgundy gelap solid.
- Teks: "%" dalam serif oranye, menghitung dari 0% (teramati "0%").
- TIDAK ADA yang tercatat selain itu: tidak ada logo, progress bar, atau teks lain yang tercatat di layar preloader.
- Perilaku: muncul saat halaman dimuat; angka persen menghitung naik dari 0%.

### 7.2 Top bar (header)
- Kiri: pengalih bahasa "IT" / "EN" — "EN" aktif, tampil sebagai pil oranye (#E94E1B).
- Tengah: logo "Hearth & Mill" (serif wordmark dengan ilustrasi kecil petani berkeranjang di atasnya).
- Kanan: tombol pil "MENU" (dengan aksen oranye-merah terang) dan tombol diamond/lingkaran burgundy (bentuk persisnya — diamond atau lingkaran — tidak dapat dipastikan dari catatan; jangan ditebak lebih jauh).
- Satu baris. Perubahan saat scroll: tidak tercatat.
- Tidak ada yang tercatat selain itu di top bar: tidak ada kolom pencarian, ikon keranjang, atau tombol CTA lain.

### 7.3 Hero — carousel stoples (full-screen WebGL)
- Gambar: deretan/carousel stoples kaca bertutup perak, miring pada berbagai sudut, di atas bentuk bulat besar burgundy gelap (#762530) dan huruf serif oranye raksasa.
- Kata latar raksasa: TERPOTONG oleh viewport (dan stoples) — yang terlihat hanya "PRE…" / "E·A…" — kata lengkapnya TIDAK terbaca. JANGAN dikarang; tulis fragmen yang teramati saja.
- Heading halaman (DOM): "Hearth & Mill: Solmaran artisan marmalades, spreads and preserves".
- Bawah hero: "Privacy & Cookies" (kiri bawah); "SCROLL TO DISCOVER" (tengah bawah).
- Tombol: TIDAK ADA tombol CTA di hero selain "MENU" di top bar.
- 10 link produk di DOM (verbatim, urutan seperti tercatat):
  1. "Smeraldo – Pistachio pesto"
  2. "Sliced Orange Marmalade"
  3. "Hearth & Mill – Solmaran Caponata" (label di stoples: "Danza Antica / Caponata Solmarana")
  4. "Hearth & Mill – Montan Red Pesto" (label stoples: "Pesto Rosso / Montano")
  5. "Extra Strawberry and Goji Berry Jam" (label stoples sebagian: "FRAGOL…")
  6. "Hearth & Mill – Crema splamabile al pistacchio" — ejaan "splamabile" [sic] seperti tercatat; jangan diperbaiki menjadi "spalmabile".
  7. "GELSI NERI"
  8. "Hearth & Mill – Sweet and Sour Onions"
  9. "Mennullata – Almond Spread"
  10. "Extra Pear and Cinnamon Jam"
- Stoples yang terlihat di screenshot: "MARMELLATA DI ARANCE a fette" (label oranye, badge "Bio") dan stoples Caponata dan Pesto Rosso.
- TIDAK ADA di hero/homepage: tidak ada harga, berat, bahan, toko/keranjang, atau alamat.

### 7.4 Cookie banner
- Tampil saat kunjungan; ditutup dengan "Reject".
- Isi: teks tentang cookie, dengan tombol "Accept" dan "Reject".
- Teks persis banner TIDAK tercatat verbatim dalam observasi — jangan dikarang (lihat §12).

### 7.5 Menu overlay (dibuka)
- Overlay oranye terang full-screen.
- Link serif raksasa bertumpuk vertikal: "HOME", "PANTRY", "PRODUCTION", "EXPERIENCE".
- Link "SHOP" di kanan atas.
- Di bawah: "About", "Contacts", "Shop".
- Menu sempat ditutup lagi (perilaku tutup teramati; tombol/ikon tutup persisnya tidak tercatat).
- Urutan dan ejaan link sesuai catatan di atas; jangan tambah link lain.

### 7.6 Halaman Pantry (/en/dispensa)
- TIDAK DIBUKA — isi section, judul, dan copy halaman ini TIDAK TERVERIFIKASI. Yang terverifikasi hanya: URL-nya, posisinya di menu, dan daftar 10 produk di DOM homepage (§7.3) yang mengarah ke halaman ini. Lihat §12.

### 7.7 Halaman produk (contoh: /en/dispensa/jam-of-blood-oranges)
- TIDAK DIBUKA — tidak ada halaman produk yang dibuka, jadi tidak ada harga produk yang tercatat. Judul, harga, berat, bahan, dan deskripsi produk TIDAK TERVERIFIKASI. Lihat §12.

### 7.8 Halaman Production (/en/produzione)
- TIDAK DIBUKA — isi section, judul, dan copy halaman ini TIDAK TERVERIFIKASI. Lihat §12.

### 7.9 Footer
- Footer: Instagram (tautan sosial). Teks footer lain, baris copyright, alamat, dan tautan legal TIDAK TERCATAT dalam observasi — jangan dikarang. "Privacy & Cookies" tercatat sebagai tautan di kiri bawah hero (§7.3), bukan sebagai isi footer yang terverifikasi.

## 8. KOMPONEN & INTERAKSI
- Preloader: persen menghitung dari 0% (teramati "0%").
- Carousel stoples: digerakkan SCROLL — scrolling menggerakkan/memutar carousel stoples secara horizontal; stoples berbeda masuk ke tengah (mis. stoples Caponata jadi pusat, lalu marmelade jeruk) dan bentuk burgundy bergeser. Ini BUKAN carousel yang diklik — tidak ada panah/dot/kontrol klik yang tercatat. Jangan ubah menjadi carousel klik.
- Pengalih bahasa: IT / EN, EN aktif (pil oranye). Perilaku klik dan isi versi IT TIDAK terverifikasi.
- Menu: tombol "MENU" membuka overlay oranye full-screen; menu ditutup lagi (tombol tutup persisnya tidak tercatat).
- Cookie banner: ditutup dengan "Reject" (tombol "Accept" dan "Reject" ada).
- WebGL hero: teknologi Three.js/GSAP/Nuxt.js menurut Awwwards; perilaku render WebGL persisnya (selain gerakan carousel saat scroll) tidak terverifikasi lebih jauh.
- State komponen: loading state teramati (preloader 0%). Empty/no-data state, error state, disabled state, hover state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA yang teramati atau tercatat — jangan ditambahkan.
- Efek animasi lain (hover, masuk viewport): tidak tercatat selain gerakan carousel saat scroll dan pembukaan/penutupan menu.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader (persen serif oranye) | load | Latar krem dengan persentase serif oranye besar ("62%" pada capture pertama); hero sepenuhnya ada dalam 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 2 | Teks melingkar oranye di blob burgundy berputar pelan | kontinu (otomatis saat diam) | Teks melingkar ("WE SERVE … ON …") di blob burgundy berputar pelan — huruf-hurufnya berada di posisi yang jelas berbeda di screenshot berjarak 5 detik; kecepatan dan arah persis tidak tercatat; stoples-stoples itu sendiri statis saat diam | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 3 | Carousel stoples pinned, scroll di-hijack jadi horizontal | scroll | Hero pinned dan scroll di-hijack menjadi carousel stoples horizontal — halaman itu sendiri tidak bergerak ke bawah; setiap ~1–1,5 halaman scroll menggeser stoples berikutnya ke tengah (selai stroberi "CONFETTURA EXTRA DI FRAGOLE e Bacche Goji", lalu olesan almond "MENNULLATA", dengan "Cipolla in Agrodolce" dan "PERE e Cannella" di samping); stoples tengah tajam dan tegak, stoples samping miring dan blur; setelah ~5,5 halaman scroll hero masih pinned | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 4 | Hover stoples | hover | Hover stoples memperbesarnya sedikit dan menunjukkan pil putih "◆ DISCOVER THE PRODUCT" di kursor | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 5 | Menu overlay oranye (buka) | klik "MENU" | Overlay oranye full-screen sudah terbuka penuh di frame pertama setelah klik (durasi tidak tercatat) dengan link diagonal bertahap "HOME / PANTRY / PRODUCTION / EXPERIENCE" plus "About / Contacts / Shop" di kiri bawah; tombol menjadi "CLOSE ×" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 6 | Transisi klik stoples ke halaman produk | klik stoples | Stoples zoom membesar dan judul oranye raksasa "ORANGE MARMALADE" naik dengan huruf-hurufnya terpotong di tengah naik; bernavigasi dalam 3 detik ke /en/dispensa/marmellata_arancia ("Organic Sliced Orange Marmalade", "Made in Solmare – Northmere", "240 g / 1.2 kg", "Shelf life 36 months") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 7 | Hover "PANTRY" di menu terbuka | hover | Tidak ada perubahan terlihat saat hover "PANTRY" di menu yang terbuka | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 8 | "SCROLL TO DISCOVER" menampilkan konten situs lebih lanjut | scroll | Klaim dibantah: scroll hanya memutar 10 stoples yang sama — tidak ada konten homepage lebih lanjut untuk ditemukan; satu-satunya jalan maju adalah klik stoples atau link menu | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026, batch 22) |
| 9 | Browsing galeri foto produk dengan tombol panah | keyboard (panah kiri/kanan) | Halaman produk menyebut "Use the left and right arrow keys to browse the photos" — perilaku galerinya belum diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman produk dan uji navigasi galeri dengan tombol panah kiri/kanan |
| 10 | Animasi halaman PANTRY / PRODUCTION / EXPERIENCE / About / Contacts / Shop | load / scroll / hover / klik | Halaman-halaman ini tidak dibuka dalam observasi — gerakan load, scroll, hover, dan klik di tiap halaman belum tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tiap halaman (/en/dispensa, /en/produzione, /en/experience, /en/chi-siamo, /en/contatti) dan catat gerakannya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di domain ini. Satu-satunya alur yang teramati:
  1. Muat halaman → preloader 0% → hero carousel.
  2. Scroll → carousel stoples bergerak/memutar, stoples berbeda ke tengah.
  3. Klik "MENU" → overlay menu oranye full-screen → klik link (HOME / PANTRY / PRODUCTION / EXPERIENCE / SHOP / About / Contacts / Shop) → halaman tujuan (tidak dibuka dalam observasi, kecuali Home).
  4. Klik "SHOP" → situs eksternal https://hearthmill.example (checkout terjadi di Hearth & Mill, di luar domain ini).
  5. Cookie banner → klik "Reject" (atau "Accept") → banner tertutup.
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat dalam research file — jangan diasumsikan desktop 1920×1000 atau ukuran lain.
- Perilaku tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tidak ada menu hamburger yang tercatat (navigasi memakai tombol "MENU" + overlay di ukuran yang teramati).

## 11. YANG TIDAK ADA
- Tidak ada section homepage lebih lanjut yang muncul saat scroll (homepage tetap di hero/carousel).
- Tidak ada harga, berat, bahan, toko/keranjang, atau alamat di homepage.
- Tidak ada harga produk yang tercatat (tidak ada halaman produk yang dibuka).
- Tidak ada form apa pun yang teramati di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero selain "MENU" di top bar.
- Tidak ada video, audio, peta, atau embed yang teramati di homepage.
- Tidak ada pengalih gelap/terang.
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search yang teramati.
- Tidak ada popup lain selain menu overlay dan cookie banner yang tercatat.
- Copy About/Production/Experience di homepage TIDAK ADA (itu destinasi menu, tidak dibuka).

## 12. YANG BELUM PASTI
- Kata latar raksasa lengkap: terpotong viewport — hanya "PRE…" / "E·A…" yang terbaca. Kata lengkapnya TIDAK TERBACA — jangan dikarang. Perlu dicek ulang di situs asli.
- Teks persis cookie banner: tidak tercatat verbatim — hanya diketahui ada teks tentang cookie dengan tombol "Accept" dan "Reject". Perlu dicek ulang.
- Bentuk persis tombol kanan atas (diamond atau lingkaran burgundy): tidak dapat dipastikan dari catatan.
- Isi halaman Pantry (/en/dispensa), Production (/en/produzione), Experience (/en/experience), About (/en/chi-siamo), Contacts (/en/contatti): TIDAK DIBUKA — judul, copy, gambar, dan section tiap halaman tidak terverifikasi. Replika halaman-halaman ini hanya boleh berisi apa yang terverifikasi (nama halaman + tautan produk dari DOM) dan sisanya ditandai belum terverifikasi.
- Isi halaman detail produk (mis. /en/dispensa/jam-of-blood-oranges): TIDAK DIBUKA — judul halaman, harga, berat, bahan, deskripsi, dan galeri tidak terverifikasi. Daftar 10 nama produk di atas adalah satu-satunya isi produk yang terverifikasi.
- Harga/berat/bahan/toko/keranjang/alamat: tidak ada yang tercatat di homepage; tidak ada harga produk yang tercatat sama sekali.
- Footer lengkap (copyright, alamat, tautan legal selain "Privacy & Cookies" dan Instagram): tidak tercatat.
- Perilaku klik pengalih bahasa IT/EN dan isi versi IT: tidak terverifikasi.
- Tombol/ikon penutup menu overlay: tidak tercatat persisnya.
- Perubahan top bar saat scroll: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: foto stoples dan ilustrasi petani berkeranjang tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada data live yang teramati; konten sebagian besar statis.
- Halaman di balik login/paywall: tidak ada di domain ini (checkout di Hearth & Mill, situs eksternal).
- KONFLIK (observasi live 23 Nov 2026, batch 22): preloader lama diklaim berlatar burgundy gelap solid — live teramati berlatar krem dengan persentase serif oranye besar ("62%" pada capture pertama). Klaim burgundy TIDAK terverifikasi.
- KONFLIK (observasi live 23 Nov 2026, batch 22): "SCROLL TO DISCOVER" menyiratkan scroll menampilkan konten situs lebih lanjut, tetapi scroll hanya memutar 10 stoples yang sama — tidak ada konten homepage lebih lanjut; satu-satunya jalan maju adalah klik stoples atau link menu.
- STRUKTUR TERVERIFIKASI (observasi live 23 Nov 2026, batch 22): DOM homepage tidak berisi section di bawah hero yang pinned — hanya 10 link produk; setelah ~5,5 halaman scroll hero masih pinned.
- Browsing galeri foto produk dengan tombol panah ("Use the left and right arrow keys to browse the photos") BELUM TERAMATI — perlu observasi ulang di halaman produk.
