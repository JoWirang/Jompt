# Spesifikasi Replika 1:1 — Solstice Roasters Co (solsticeroastersco.example)

- Nomor gabungan: 386 (DPS-500 #186)
- URL: https://solsticeroastersco.example
- Diobservasi live: 27 November 2026, observasi ulang (Environment 1, batch 38, ~22:00–22:03 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada tiap tautan navigasi utama, satu halaman kedua dibuka (Inventory).
- **CATATAN ASAL (penting): spesifikasi ini ditulis ulang SEPENUHNYA dari observasi ulang 27 Nov ~22:00 Makkah. Observasi pertama situs ini TERBUKTI KARANGAN saat verifikasi (cek curl: homepage asli tidak punya grid produk / "New Releases" / harga SR; nama produk asli berbeda total). Seluruh isi observasi pertama — katalog produk "Our latest", blok "New Releases" berulang, "Shop By Look", nama produk R.1/No.1/T.1, harga SR, daftar T.1 T-Shirt 310 varian — adalah karangan dan TIDAK dipakai di sini sama sekali. Hanya teks yang benar-benar terlihat di layar pada observasi ulang yang dipakai.**
- Status situs: hidup, tidak butuh login. Tidak ada banner cookie yang muncul di kedua pemuatan.

## 1. Identitas

- Nama situs: Solstice Roasters Co — "Solstice Roasters Co – solsticeroastersco.example".
- Jenis: toko online merek fesyen (Shopify). Homepage bersifat editorial: foto besar, cerita kolaborasi, dan cerita outerwear — bukan katalog produk.
- Bahasa: Inggris.
- Tidak ada harga dan tidak ada mata uang yang terlihat di layar mana pun di homepage maupun di halaman Inventory. JANGAN bangun harga apa pun.

## 2. Peta Situs

- Homepage: https://solsticeroastersco.example
- Halaman kedua yang dibuka: Inventory — https://solsticeroastersco.example (halaman blog/inspirasi).
- Tautan menu header: "Shop", "Collections", "Inventory", "Information", "Search", "Cart (0)". Semua tautan menu adalah tautan navigasi situs; halaman tujuannya tidak dibuka kecuali Inventory, jadi isinya tidak didokumentasikan di sini.
- Tidak ada halaman login. Tidak ada pop-up.

## 3. Header & Navigasi

- Header TETAP (fixed): ada di semua posisi scroll.
- Kiri: "BERNERKÜHL.COM".
- Tengah-kiri: "Shop", "Collections", "Inventory", "Information".
- Kanan: "Search", "Cart (0)".
- Hover "Shop", "Collections", "Inventory", "Information" masing-masing 2×: tidak membuka dropdown dan tidak menghasilkan perubahan terlihat (tanpa perubahan warna, garis bawah, atau gerakan).
- Header berlatar putih dengan huruf hitam kecil polos.

## 4. Hero

- Dua foto besar berdampingan, selebar viewport, mengisi bagian atas halaman.
- Foto kiri berlabel kecil putih "01", foto kanan berlabel kecil putih "02". Label berupa kotak putih kecil bernomor hitam.
- Tidak ada judul section yang terlihat di hero.
- Kedua foto tetap sama di load awal, setelah ~2 menit scroll dan hover, dan setelah reload — tanpa auto-advance.
- Detail visual yang tidak dijelaskan: di satu tampilan, label "02" tampak sebagai persegi putih kosong yang lebar, dengan wording yang tidak terbaca. Ini TIDAK ditetapkan sebagai animasi (lihat §12).

## 5. Bagian Homepage

Urutan dari atas ke bawah:

- **Garis di bawah hero:** "Solstice Roasters Co" dan "55.6761° N, 12.5683° E".
- **Strip bernomor 01–05:** strip horizontal lima item gambar dengan caption di bawahnya. Caption, verbatim:
  - "01 1-57O57 Blazer Woolcash 009 Black"
  - "02 New Arrivals"
  - "03 5-2A10 Solstice Roasters Co Kuhl x Deriv Car Shoe Suede 066 Chocolate"
  - "04 About"
  - "05 4-27K23 Roll Neck Lana 081 Grey"
  - Isi strip berulang (lima item yang sama muncul lagi saat scroll). Di satu tampilan, caption pertama terpotong di tepi kiri layar, hanya menampilkan "1 1-57O57 / Blazer Woolcash 009 Black".
- **Section kolaborasi "Solstice Roasters Co x DERIV":** teks di kiri, dua foto di kanan. Teks lengkap, verbatim:
  - Judul: "Solstice Roasters Co x DERIV"
  - "Introducing our first footwear collaboration with Deriv."
  - "Founded in 2024 in Shanghai, China, Deriv is a footwear label that blends form and function with a sculptural approach to design."
  - "The collaboration reinterprets Deriv's distinctive low-profile silhouette through Solstice Roasters Co's focus on materiality and functional detailing. Presented in black grained leather and rich brown calf suede, both materials were sourced by Solstice Roasters Co, alongside the introduction of an elasticated heel for a more flexible, relaxed fit."
  - "Two interpretations of a singular silhouette, bringing together a shared interest in form, material and function."
  - Tautan: "■ DISCOVER THE COLLABORATION" ("■" adalah kotak hitam kecil sebelum tautan).
- **Section "AW26" / "New Arrivals":** grid produk berupa 45 tile HANYA foto, berbaris (jumlah tile terukur dari HTML situs: 45 blok `arrivals-block_item`, masing-masing 2 gambar; observasi ulang tidak menyebut jumlah, jadi jumlah ini berasal dari HTML situs, bukan dari laporan observasi). Teks yang terlihat di section ini: "AW26" — "New Arrivals" — "01" — "02". Tidak ada nama produk dan tidak ada harga yang terlihat di grid ini di layar. Tile dibangun sebagai blok foto saja, tanpa nama, tanpa harga, tanpa mata uang.
- **Section outerwear:** judul "Solstice Roasters Co" / "Made In Scotland outerwear". Teks di kiri, dua foto di kanan. Teks lengkap, verbatim:
  - "For us, outerwear has always been about protection as much as it's about craft, detail and endurance."
  - "For this release we partnered with specialist Scottish coat makers who still do everything by hand."
  - "Every piece of bonded cotton, sourced from Scottish producer Fothergill, is meticulously prepared."
  - "Then, using a specially formulated adhesive, makers apply this by hand, ensuring seamless bonding of fabric layers for superior durability and waterproofing."
  - "Each seam is carefully sealed with tape enhancing the garment's waterproof properties providing long-lasting protection again the elements." [Kata yang tampil adalah "again", tampaknya typo untuk "against" — dikutip persis seperti tampil.]
  - "It's a process guided by patience, precision and heritage. An honest reminder that the best garments aren't rushed, but built to last."
  - "Now available in store, online and with select retailers worldwide."
  - Tautan: "■ Check out the Hancock Rubber Coat" — "01" — "02".
- **Section "Newsletter":** "Newsletter" — kolom email berlabel "Email Address" — tombol "SIGN UP". Formulir tidak diisi saat observasi; tombol dibangun non-fungsional (tidak ada submit yang diuji).
- **Section "Contact":** "Contact" — "Email us :" — "General enquiries: hello@solsticeroastersco.example" — "Office Hours:" — "0900 - 1730 UTC" — "Instagram".

## 6. Footer

- Tautan footer, verbatim dan berurutan: "Shipping and Returns" — "Terms" — "Terms of Service" — "Refund policy" — "Stockists" — "Withdraw".
- Baris copyright: "© 2026 Solstice Roasters Co. All rights reserved."
- Tidak ada garis tanggal/waktu di footer yang terlihat di layar (lihat §12).

## 7. Tombol, Tautan, Menu

- Menu header: "Shop", "Collections", "Inventory", "Information", "Search", "Cart (0)".
- Tautan: "DISCOVER THE COLLABORATION", "Check out the Hancock Rubber Coat", "General enquiries: hello@solsticeroastersco.example", "Instagram", "Shipping and Returns", "Terms", "Terms of Service", "Refund policy", "Stockists".
- Tombol: "SIGN UP" (newsletter), "Withdraw" (footer).
- Tidak ada formulir yang diisi, tidak ada percobaan sign-in.

## 8. Animasi & Interaksi

- Pemuatan: kedua pemuatan homepage langsung dan segera — tidak ada loader, layar kosong, splash screen, gerbang login, atau banner cookie di kedua pemuatan.
- Gambar dimuat progresif saat section di-scroll ke tampilan (jumlah gambar ter-decode naik dari 2 di atas ke 58 di bawah); section sekadar muncul saat masuk viewport. Ini pemuatan, bukan animasi gerakan.
- Reload mengembalikan posisi scroll sebelumnya (tengah halaman, di strip bernomor), bukan kembali ke atas.
- Satu-satunya gerakan yang terverifikasi: strip bernomor 01–05 bergerak horizontal pelan ke kiri secara kontinu dan looping (posisinya bergeser ke kiri sekitar dua item antar tampilan tanpa scroll, dan berbeda lagi setelah reload).
- Hover navigasi: tanpa perubahan. Scroll: tanpa fade-in, slide-in, atau parallax. Foto hero: tanpa auto-advance. Baris foto Inventory: tanpa gerakan.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Strip bernomor 01–05 bergerak horizontal pelan ke kiri secara kontinu, looping (lima item yang sama berulang) | Otomatis saat load, homepage | TERVERIFIKASI | tidak tercatat |
| 2 | Foto hero: dua foto tetap sama, tidak ada auto-advance | Load, hero homepage | BELUM TERAMATI (tidak ada gerakan) | tidak tercatat |
| 3 | Hover navigasi utama "Shop" / "Collections" / "Inventory" / "Information": tidak ada perubahan warna, garis bawah, dropdown, atau gerakan | Hover 2×, header | BELUM TERAMATI (tidak ada perubahan) | tidak tercatat |
| 4 | Scroll: section muncul begitu masuk viewport, tanpa fade-in, slide-in, atau parallax; gambar dimuat progresif saat scroll | Scroll, homepage | BELUM TERAMATI (tidak ada gerakan) | tidak tercatat |
| 5 | Hover tile grid produk AW26: tidak diuji (tidak ada tile yang di-hover) | Hover, grid AW26 | BELUM TERAMATI (tidak diuji) | tidak tercatat |
| 6 | Baris foto Inventory: tidak bergerak antar tampilan ~1 menit berselang | Otomatis, halaman Inventory | BELUM TERAMATI (tidak ada gerakan) | tidak tercatat |

## 9. Warna & Tipografi

- Hampir seluruhnya latar putih dengan huruf hitam kecil polos; tampilan sempit, tertahan, minimal.
- Judul dan label memakai huruf kapital polos atau teks kecil huruf kecil; teks isi kecil dan abu-abu kehitaman.
- Foto-foto pucat dan kalem: latar studio abu-abu putih terang, pakaian hitam dan cokelat gelap, celana cokelat tanah dan sepatu suede cokelat; beberapa foto hitam-putih (adegan salju, pantai berbatu, mantel gelap).
- Strip bernomor dan grid memakai latar putih yang sama dan caption hitam kecil; label "01" dan "02" di foto berada di kotak putih kecil bernomor hitam.
- Tidak ada warna terang di halaman mana pun yang diamati.
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di spesifikasi ini (nilai CSS terukur ada di section INSPEKSI TERMINAL pada prompt final).

## 10. Halaman Kedua — Inventory

- URL: https://solsticeroastersco.example — "Inventory – solsticeroastersco.example".
- Layout: header tetap yang sama seperti homepage; garis horizontal tipis; "Inventory" di kiri dan "A catalog of inspiration, necessities and events." di tengah; satu baris lima foto hitam-putih, bernomor di bawahnya dari kiri ke kanan "05", "04", "03", "02", "01" (foto paling kiri, "05", terpotong di tepi kiri layar); lalu area putih kosong yang besar; lalu section "Newsletter", "Contact", dan footer yang sama seperti homepage.
- Semua teks terlihat, verbatim: "BERNERKÜHL.COM" — "Shop" — "Collections" — "Inventory" — "Information" — "Search" — "Cart (0)" — "Inventory" — "A catalog of inspiration, necessities and events." — "05" — "04" — "03" — "02" — "01" — "Newsletter" — "Email Address" — "SIGN UP" — "Contact" — "Email us :" — "General enquiries: hello@solsticeroastersco.example" — "Office Hours:" — "0900 - 1730 UTC" — "Instagram" — "Shipping and Returns" — "Terms" — "Terms of Service" — "Refund policy" — "Stockists" — "Withdraw" — "© 2026 Solstice Roasters Co. All rights reserved."
- Kelima foto, dengan kata-kata: mixer audio di atas meja (05); meja kerja penuh kumparan dan alat (04); dinding galeri putih dengan panel pucat panjang (03); ruangan interior dengan meja, kursi, dan rak tinggi (02); gedung beton tinggi di lembah pegunungan (01). Foto-foto itu tidak punya caption atau judul selain nomornya.
- Tidak ada harga, mata uang, atau teks lain di halaman ini. Animasi: tidak ada — baris gambar tidak bergerak antar dua tampilan ~1 menit berselang.
- Di halaman Inventory, pemeriksaan gambar pertama sempat menandai kelima gambar sebagai gagal decode, padahal kelimanya terlihat di screenshot; pada pemeriksaan ulang kelimanya ter-decode normal. Ini soal pemuatan, bukan animasi.

## 11. Responsif & Batasan

- Observasi hanya pada satu ukuran desktop (lebar viewport browser observasi). Perilaku responsif di ukuran lain tidak terverifikasi — tulis "not verified" bila ditanya, jangan karang.
- Build memakai satu file HTML dengan CSS/JS inline, tanpa aset eksternal; foto digantikan blok berwarna kalem (abu-abu terang, hitam, cokelat) karena tidak ada aset gambar yang diunduh.
- **Nilai simulasi yang diungkap (bukan nilai terukur):** loop strip bernomor 01–05 di build bergerak dengan kecepatan simulasi 20 piksel/detik (sekitar 75 detik per set 5 item) — nilai asli "tidak tercatat" (tidak ada durasi CSS untuk loop strip; gerakannya kemungkinan digerakkan JS; lihat INSPEKSI TERMINAL di prompt final). §8A #1 tetap "tidak tercatat" untuk durasi.
- Tombol "SIGN UP" newsletter dibangun non-fungsional (tidak ada submit yang diuji saat observasi).
- Tautan "Search" dan "Cart (0)" dibangun sebagai teks/tombol tanpa fungsi (laci keranjang tidak pernah dibuka saat observasi; isinya hanya §12).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- **Observasi pertama situs ini (bagian atas laporan batch 38) adalah KARANGAN dan tidak dipakai.** Yang dikarang: seluruh katalog produk ("Our latest", blok "New Releases" berulang, "Shop By Look", "Bags", "Knitwear", "Headwear", "Trousers", "Accessories", "Best Sellers"), semua nama produk gaya "R.1 Trouser" / "No.1 Shirt" / "T.1 T-Shirt", semua harga SR, daftar "T.1 T-Shirt" 310 varian, dan klaim baris bernomor statis. Tidak satu pun dari itu ada di situs asli dan tidak satu pun dibangun di sini.
- "Subtotal 0 SR" — hanya ada di laci keranjang yang tertutup (data halaman); laci tidak pernah dibuka dan teks itu tidak terlihat di layar. Hanya §12, tidak dibangun.
- Garis tanggal/waktu footer ("27 NOVEMBER 2026 20:00" / "20:01") — hanya ada di data halaman; tidak terlihat di screenshot mana pun bahkan di bagian paling bawah kedua halaman. Hanya §12, tidak dibangun sebagai teks footer.
- Wording tautan hero ("Outerwear" / "Deriv x Solstice Roasters Co Kuhl") — tidak terlihat sebagai teks di layar (hanya label "01"/"02" yang terbaca di foto hero). Hanya §12, tidak dibangun sebagai teks.
- Label "02" hero yang sempat tampak sebagai persegi putih kosong yang lebar — detail visual yang tidak dijelaskan, bukan animasi yang ditetapkan. Hanya §12.
- Reload mengembalikan posisi scroll sebelumnya (bukan ke atas) — perilaku browser, dicatat di sini, tidak dibangun sebagai animasi.
- Hover tile grid produk AW26 tidak diuji — efek hover tile tidak diketahui. Hanya §12.
- Gambar dimuat progresif saat scroll (2 gambar ter-decode di atas, 58 di bawah) — pemuatan, bukan animasi gerakan. Hanya §12.
- Tidak ada banner cookie yang muncul di kedua pemuatan; tidak ada pop-up; tidak ada gerbang login.
