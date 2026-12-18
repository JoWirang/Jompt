# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sable Goods 18 (sablegoods18.example)
# URL: https://sablegoods18.example
# JENIS SITUS: E-commerce (toko online tas & aksesori, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 5 (8 Terverifikasi, 5 BELUM TERAMATI, 5 klaim lama tidak terverifikasi).
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — warna di
# replika adalah deskripsi + perkiraan visual, bukan nilai stylesheet. Harga = SNAPSHOT
# 22 Nov 2026, bukan nilai live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/25-baggu/Sable Goods 18/) terhadap dokumen spesifikasi
# Fase 2 (replika-baggu-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch3-2026-11-22.md §4), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Sable Goods 18/index.html (homepage), Sable Goods 18/crossbody-bags.html (koleksi),
  Sable Goods 18/design-and-materials.html (Design & Materials)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  announcement bar dua kalimat ("Free shipping on U.S. orders $60+." /
  "Free international shipping to select countries starting at $150+"), header
  (Sable Goods 18, SHOP, INFO, CART (0)), mega-menu SHOP lengkap (FEATURED, BAGS, COLLABORATIONS,
  HOME; grup ACCESSORIES/KIDS/GIFTS tanpa item tercatat), menu INFO
  ("Sable Goods 18 makes simple, playful things for everyday living."), hero overlay
  ("SHOP / STUDDED BAGS"), trio CTA 3× "SHOP METALLICS" dan 3× "SHOP *HAPPY MIX*",
  strip Instagram 4× "@sablegoods18 Sable Goods 18 FOLLOW", footer datar 15 tautan +
  "SIGN UP FOR UPDATES" + SUBSCRIBE + "Contact: hello@sablegoods18.example", H1 "CROSSBODY BAGS"
  + breadcrumb "BAGS", ke-11 produk All Bags dengan nama/harga/COLOR/deskripsi verbatim,
  H1 "DESIGN AND MATERIALS" + paragraf pertama lengkap + 15 nama section/sub-section.
- Cek negatif lolos: tidak ada baris bestsellers, strip cerita merek, label
  "Was $X, now $Y", filter print, tombol dismiss, atau URL /shop/bags di replika
  (semua itu rekomendasi/tambahan audit format lama Tole atau URL 404 — sengaja tidak
  dibuat); tidak ada fakta Wikipedia ("three plastic grocery bags", "40% recycled",
  "50 pounds") sebagai copy halaman.
- Yang paling merusak kemiripan: daftar produk koleksi Crossbody Bags TIDAK tercatat di
  kedua sumber (grid memakai listing All Bags sebagai isi sementara dengan penanda);
  isi body halaman Design & Materials tidak tercatat (hanya nama section + paragraf
  pertama); semua foto adalah stand-in; dan sisa homepage di bawah fold tidak tercapture
  di text fetch Tole sehingga section lain yang mungkin ada belum terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Crossbody Bags | Grid produk | Daftar produk koleksi Crossbody Bags live | Grid memakai 11 produk listing "All Bags" (Tole, 22 Nov 2026) dengan penanda eksplisit bahwa keanggotaan di koleksi ini belum terverifikasi | Observasi halaman /collections/crossbody-bags live dan salin daftar produknya verbatim (nama, harga, warna, deskripsi), lalu ganti isi grid | High |
| 2 | Homepage | Hero, trio cards | Foto asli produk/kampanye (foto hero STUDDED BAGS, 6 foto trio card FA26) | Blok stand-in pola print/warna dari nama print yang tercatat | Tidak ada perbaikan tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Homepage | Di bawah fold | Sisa homepage di bawah fold tidak tercapture di text fetch Tole — mungkin ada section lain (bestsellers, story, sustainability) di antara trio card, strip Instagram, dan footer | Hanya trio card → strip Instagram → footer (sesuai yang terverifikasi) | Observasi ulang homepage lengkap (scroll sampai bawah) dan catat semua section yang ada verbatim; tambahkan bila ada yang terlewat | High |
| 4 | Design & Materials | Semua sub-section | Isi body tiap sub-section (Minimal Waste Design, Designing For Longevity, As Few Materials as Possible, Recycled Nylon, Denim and Recycled Canvas, A Note on Percentages, Recycled Mesh & Polyfill, Packaging Materials, Shipping Materials, Bio Dry Packets, Recycled Leather, Production & Product Lifecycle, Questions or Feedback?) | Hanya nama section/sub-section + penanda "[Body text not recorded]" | Observasi halaman /design-and-materials live dan salin isi tiap sub-section verbatim, lalu ganti penanda | High |
| 5 | Semua halaman | Foto produk | Foto produk asli (putih, lifestyle) | Blok stand-in pola print/warna dari nama print yang tercatat | Sama seperti item 2 — gunakan mockup atau gambar generated sebagai pengganti foto
| 6 | Homepage | Instagram strip | Strip Instagram "@sablegoods18" (Fase 0); text fetch Tole mencatat "@sablegoods18 Sable Goods 18 FOLLOW" 4× | 4× "@sablegoods18 Sable Goods 18 FOLLOW" (mengikuti Tole) | KONFLIK SUMBER: verifikasi visual live apakah strip memang tampil 4× atau pengulangan itu artefak text fetch; samakan jumlahnya | Medium |
| 7 | Homepage | Announcement bar | Dua kalimat ongkir | Dua kalimat dengan titik akhir (mengikuti Tole) | KONFLIK KECIL: Fase 0 menulis tanpa titik akhir. Cek ulang live apakah ada titik; samakan | Low |
| 8 | Homepage | Trio cards | 6 kartu FA26 dengan CTA "SHOP METALLICS" / "SHOP *HAPPY MIX*" | 6 kartu dengan CTA yang sama; label kartu ("FA26 downpage trio card 1 1/3" dst.) dipakai sebagai alt text gambar stand-in, bukan teks terlihat | Verifikasi visual apakah label kartu itu tampil sebagai teks di halaman atau memang hanya alt text; bila tampil, pindahkan ke teks terlihat | Medium |
| 9 | Homepage | Trio cards | Posisi CTA terhadap gambar (di atas/di bawah gambar) | CTA di bawah gambar (pendekatan) | Verifikasi posisi CTA di live site; pindahkan bila berbeda | Low |
| 10 | Homepage | Urutan section | Urutan section live | Hero → trio METALLICS → trio *HAPPY MIX* → Instagram → footer (sintesis Tole + Fase 0) | Verifikasi urutan relatif hero vs trio card di live site; samakan bila berbeda | Medium |
| 11 | Semua halaman | Header | Mega-menu SHOP (7 grup), menu INFO, search, CART (0) | Sama; perilaku buka memakai hover (pendekatan — hover vs klik tidak tercatat rinci); grup ACCESSORIES/KIDS/GIFTS hanya nama grup + penanda "[items not recorded]" | Verifikasi perilaku buka menu (hover vs klik) dan isi item ACCESSORIES/KIDS/GIFTS di live site | Medium |
| 12 | Semua halaman | INFO menu / FAQ | Accordion FAQ (6 pertanyaan) — pertanyaan, jawaban, dan letak persis tidak tercatat | Tidak dibangun (hanya tautan "General FAQ" ke "#") | Observasi FAQ: catat 6 pertanyaan + jawaban verbatim dan letaknya (menu INFO vs halaman General FAQ); bangun accordion-nya | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Putih + teks gelap (#ffffff / #111111 — PERKIRAAN VISUAL dari deskripsi); system sans (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim nilai ini sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Footer | Daftar tautan datar + newsletter + strip Instagram | Sama; placeholder field email kosong (tidak tercatat); baris copyright tidak dibangun (tidak tercatat); URL tiap tautan footer tidak tercatat (tautan memakai "#", kecuali Design and Materials → design-and-materials.html) | Observasi footer live: placeholder email, baris copyright, dan URL tiap tautan; lengkapi | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 1 kolom, nav disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 18 | Semua halaman | Halaman lain | Koleksi All Bags / Purses / Cloud Bags, halaman Travel System, halaman produk, keranjang, checkout, halaman Account | TIDAK dibangun pada pass ini (di luar cakupan replikasi dulu: homepage + 1 koleksi + Design & Materials); isi All Bags/Purses/Cloud Bags/Travel System tercatat di spesifikasi §7 sebagai observasi | Observasi tiap halaman dan bangun bila masuk cakupan | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Announcement bar: dua kalimat ongkir verbatim (dengan titik, mengikuti Tole).
- Header: wordmark "Sable Goods 18", SHOP, INFO, search, CART (0); mega-menu SHOP lengkap
  (FEATURED 9 item, BAGS 9 item, COLLABORATIONS 13 item, HOME 16 item; grup
  ACCESSORIES/KIDS/GIFTS tanpa item tercatat); menu INFO (ABOUT blurb verbatim,
  SUPPORT 3 item, CONNECT 3 item, EVERYTHING ELSE 2 item).
- Hero: overlay "SHOP / STUDDED BAGS", tanpa subhead, tanpa tombol tambahan.
- Trio cards: 2 baris × 3 kartu, CTA 3× "SHOP METALLICS" dan 3× "SHOP *HAPPY MIX*"
  (asterisk dipertahankan); strip Instagram 4× "@sablegoods18 Sable Goods 18 FOLLOW".
- Footer: TANPA heading kolom — daftar datar 15 tautan dalam urutan tercantum Fase 0;
  newsletter "SIGN UP FOR UPDATES" + SUBSCRIBE; "Contact: hello@sablegoods18.example".
- Crossbody Bags: breadcrumb "BAGS", H1 "CROSSBODY BAGS", TANPA paragraf intro.
- Grid koleksi: pola kartu nama → harga → "COLOR: X" → deskripsi; harga sale dua angka
  ("$44" dicoret + "$29") TANPA label "Was … now …".
- Design & Materials: H1 "DESIGN AND MATERIALS" + paragraf pertama lengkap verbatim +
  15 nama section/sub-section.
- TIDAK ADA /shop/bags (URL 404) — koleksi memakai URL benar /collections/crossbody-bags.
- Tema terang; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa; tidak ada toggle
  gelap/terang; tidak ada testimonial; tidak ada popup/modal/banner cookie.
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole
  merekomendasikan MENAMBAH bestsellers row, brand-story strip, label sale
  "Was $X, now $Y", filter print/warna, dedupe strip Instagram, hover lift/zoom, dan
  tombol dismiss announcement bar. Aturan Moy melarang menambah/mengubah — replika
  mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan
  menambah elemen-elemen itu.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
20. Observasi ulang untuk menutup item 1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18
    (daftar produk Crossbody, sisa homepage, isi Design & Materials, strip Instagram,
    titik announcement bar, label/posisi CTA trio card, urutan hero vs trio, perilaku
    menu, FAQ 6 pertanyaan, footer, layout tablet/mobile, loader, halaman lain).

## Batasan yang jujur
- Isi di balik login ("Account"), keranjang, checkout, dan halaman produk: tidak
  teramati, tidak dibangun; hanya tampilan luar (tautan "Account" di footer,
  "CART (0)" di header) yang direplikasi.
- Data live: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai blok stand-in
  pola print/warna dari nama print yang tercatat, dan mencatatnya sebagai perbedaan
  (item 2 dan 5).
- TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — nilai warna di
  replika adalah deskripsi + perkiraan visual, dan dicatat sebagai perbedaan
  (item 13), bukan diklaim sebagai nilai stylesheet.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 15), bukan ditebak.
- Fakta merek dari Wikipedia (tas asli $8, setara tiga kantong plastik, 40% recycled
  ripstop nylon, tahan 50 pounds/23 kg, daftar kolaborasi) BUKAN copy situs — tidak
  dipakai sebagai teks halaman.
