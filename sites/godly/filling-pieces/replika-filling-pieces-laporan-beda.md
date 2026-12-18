# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kopi Senja House (kopisenjahouse.example)
# URL: https://kopisenjahouse.example
# JENIS SITUS: Toko online / e-commerce (sepatu & fashion, the shop platform)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 12 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 1 (hero video terkonfirmasi main, carousel 1 kartu/klik, 3 video bawah disabled di cloud browser).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini di sumber mana pun —
# replika memakai deskripsi visual saja (putih/hitam, palet autumnal produk), tanpa hex/font karangan.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/gallery/27-filling-pieces/kopi-senja-house/) terhadap
# dokumen spesifikasi Fase 2 (replika-filling-pieces-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + gallery-fase-0-batch3-2026-11-22.md §6), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 21 KB), men.html (koleksi Men, 17 KB),
  product-court-all-white.html (halaman produk, 13 KB), about.html (About, 12 KB).
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "A Story in New York" + "The Art of Cinema, our Autumn/Winter '26 campaign." +
  "DISCOVER NOW"; bar atas "FREE SHIPPING FROM €150 TO EU, UK, US & CANADA"; bar bahasa
  "Choose the language in which you want to view our website." + ENGLISH/NEDERLANDS/DEUTSCH +
  CONTINUE; header Men/Women/Our World/Rewards + SEARCH/LOGIN/WISHLIST/BAG (0); 15 kartu
  BESTSELLERS dengan nama+harga+tag; Comfort+ + "Discover our renewed comfort" + 3 produk;
  "Customers are saying" + "4.88 ★ (214)" + "Verified"; "Kopi Senja House Unity" + copy loyalitas
  + "Every 10 points is €1 off your next purchase"; 4 ubin brand story; 10 brand kolaborasi;
  footer 5 kolom + "Join Our Newsletter" + 8 ikon pembayaran + "Kopi Senja House 2026 @ ALL RIGHTS RESERVED";
  koleksi Men H1 "All" + intro + "144 products" + filter + badge; produk Court All White €180
  (list €200) + deskripsi lengkap + ukuran 35–46; About 2 paragraf pendiri + "Bridge the gap." +
  "Bridging the Gap: 10 Years of Kopi Senja House" + "WATCH NOW".
- Cek negatif lolos: TIDAK ADA "VIEW ALL" / pembatasan grid 12 kartu / editorial break (perintah
  audit format lama Tole SENGAJA tidak diterapkan — lihat item 5); TIDAK ADA animasi Ken Burns,
  sticky header menyusut, atau fade/slide-in staggered; TIDAK ADA teks karangan (quote founder
  yang terpotong TIDAK dilengkapi; 129 produk Men yang tidak tercatat TIDAK dikarang namanya).
- Satu catatan cek: nama brand "IWC Schaffhausen" dan "Just Eat Takeaway.com" tercatat mixed-case
  di Fase 0 dan ditulis begitu di source HTML, tapi dirender uppercase oleh CSS (seperti strip logo
  aslinya yang tampil all-caps) — lihat item 14.
- Yang paling merusak kemiripan: semua foto/video asli diganti stand-in (isi video hero/grid/About
  tidak terverifikasi — "Unable to play media" saat Fase 0); hanya 15 dari 144 produk Men yang
  tercatat nama+harganya; detail halaman produk (galeri, label tombol beli, review, produk terkait)
  tidak tercatat; halaman Women/Our World/Rewards dan sebagian besar halaman footer tidak dibangun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, About | Hero, video grid, video About | Video kampanye New York (hero) + video lain di grid + video pembuka About | Penanda "[Video — content not verified]" — isi video tidak dibangun | Observasi ulang video (isi, durasi, autoplay/mute, poster frame) dan bangun penanda visual yang sesuai; video berhak cipta tidak bisa disalin mentah | High |
| 2 | Homepage, Men | Foto produk & kampanye | Foto studio produk asli (dua gambar per produk) + foto kampanye/ubin kategori | Stand-in blok netral + label deskriptif ("Product image — …", "Category image") | Tidak ada perbaikan tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai foto produk berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 3 | Men | Grid koleksi | 144 produk dengan nama + harga masing-masing | 15 kartu tercatat (dari BESTSELLERS) + penanda bahwa 129 produk lain tidak tercatat | Observasi koleksi /collections/men-all dan salin ke-144 nama+harga verbatim, lalu lengkapi grid | High |
| 4 | Produk | Halaman produk Court All White | Galeri foto, label tombol beli, review, produk terkait, tab/accordion (bentuk rinci tidak tercatat) | Galeri stand-in 2 gambar, nama + harga + deskripsi verbatim + pemilih ukuran 35–46 + tombol "ADD TO BAG" | Observasi halaman produk live dan catat galeri, label tombol persis, review, produk terkait; ganti tombol bila labelnya berbeda | High |
| 5 | Homepage | BESTSELLERS | Grid 100+ produk tanpa batas yang tercatat, tanpa editorial break/quote di tengah | Grid 15 kartu tercatat, tanpa batas, tanpa editorial break — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MEMBATASI grid ke 12 kartu + tombol "VIEW ALL" dan MENYISIPKAN editorial break (gambar kampanye + quote) sebagai "fix" audit. Aturan Moy melarang menambah/mengubah — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah batas/break | — |
| 6 | Semua halaman | Arsitektur | Multi-page (homepage, koleksi, produk, About, dst.) | Multi-page (4 halaman) — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole: prompt Tole memerintahkan "one single-page site". Itu SALAH — situs aslinya multi-page (Fase 0). Replika mengikuti situs live. Bukan bug | — |
| 7 | Semua halaman | Header/footer | Header + footer lengkap seperti teramati Fase 0 | Header + footer lengkap mengikuti Fase 0 — SAMA | KONFLIK SUMBER: catatan Tole menyatakan header/search/cart/footer "not visible in the text fetch and are not verified". Fase 0 (browser live) melihat semuanya. Build mengikuti Fase 0. Bukan bug; observasi ulang hanya bila ada keraguan | — |
| 8 | Produk | Tombol beli | Label tombol beli persis TIDAK tercatat | Tombol "ADD TO BAG" (label asumsi pola the shop platform standar, ditandai di halaman) | Observasi halaman produk live, salin label tombol verbatim, ganti bila berbeda | Medium |
| 9 | Men | Filter & sort | Filter (size, fit, color, product type, category, materials, price €0–1250, tags) + opsi urutan; quick-add + wishlist per kartu | Filter ditampilkan sebagai kontrol statis berlabel; opsi sort hanya penanda "[options not recorded]"; quick-add/wishlist tidak dibangun sebagai tombol (label tidak tercatat) | Amati perilaku filter/sort/quick-add/wishlist live (label, opsi, hasil); bangun interaksinya bila terverifikasi | Medium |
| 10 | Homepage | Reviews | Ringkasan "4.88 ★ (214)" / "Verified" (+ teks review individual, tidak tercatat) | Hanya ringkasan + penanda; teks review tidak dibangun | Observasi ulang section review dan salin teks review individual verbatim bila ditampilkan | Medium |
| 11 | Homepage | Animasi & hover | Hover kartu menukar gambar sudut kedua (terverifikasi fetch); Ken Burns hero, sticky header menyusut, fade/slide-in staggered, hover invert tombol — HANYA di generation prompt Tole, TIDAK terverifikasi observasi | Hover kartu menukar gambar (fade) dibangun; Ken Burns/sticky menyusut/staggered TIDAK dibangun; hover tombol invert sederhana dipakai | Amati animasi live (hero, scroll, header) dan bangun hanya yang terverifikasi; hapus hover invert bila terbukti tidak ada | Medium |
| 12 | Homepage, About | About | Section About di luar paragraf/film tercatat; quote Gilles Perrin (terpotong) | Hanya paragraf + penanda quote terpotong + "Bridge the gap." + film + "WATCH NOW" | Observasi /pages/about-us lengkap dan salin sisa section + quote lengkap verbatim | Medium |
| 13 | Semua halaman | Halaman anak lain | Women, Our World, Rewards, NEW ARRIVALS, BESTSELLERS, LOAFERS & DERBIES, SHOES, CLOTHING, FAQ, SHIPPING, RETURNS, CAREERS, dll. | TIDAK dibangun (isi tidak tercatat); tautan memakai href "#" | Observasi tiap halaman dan bangun yang masih hilang | Medium |
| 14 | Homepage | Logo kolaborasi | Strip logo brand (wordmark gambar) | Nama brand sebagai teks; "IWC Schaffhausen" dan "Just Eat Takeaway.com" ditulis mixed-case di source (seperti tercatat Fase 0) tapi dirender uppercase oleh CSS | Verifikasi tampilan strip (caps vs wordmark) di live site; sesuaikan casing bila perlu | Low |
| 15 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Tanpa hex dan tanpa nama font — hanya deskripsi visual (putih/hitam, palet autumnal produk) karena TIDAK ADA nilai yang dipublikasikan di sumber mana pun | Tidak ada perbaikan tanpa sumber tepercaya — jangan karang hex/font. Bila nilai teridentifikasi dari sumber tepercaya, tambahkan dengan label sumbernya | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (grid menumpuk, nav membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar atas "FREE SHIPPING FROM €150 TO EU, UK, US & CANADA" + bar bahasa + header (Men, Women, Our World, Rewards; SEARCH, LOGIN, WISHLIST, BAG (0)).
- Hero: H1 "A Story in New York", subhead "The Art of Cinema, our Autumn/Winter '26 campaign.", CTA "DISCOVER NOW".
- Ubin kategori 8 + Statement Kopi Senja House / Signature Kopi Senja House; ubin Clothing, Loafers.
- BESTSELLERS: 15 kartu dengan nama+harga+tag verbatim + CTA "SHOP BESTSELLERS".
- Comfort+: judul + "Discover our renewed comfort" + "DISCOVER" + 3 produk + "SHOP COMFORT+".
- Reviews: "Customers are saying", "4.88 ★ (214)", "Verified".
- Loyalty: "Kopi Senja House Unity", copy lengkap, "Every 10 points is €1 off your next purchase", CTA "ABOUT US".
- Brand story tiles: "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product".
- Kolaborasi: "Some of the brands we've worked with" + 10 brand.
- Footer: 5 kolom + FIND US ON + newsletter "Join Our Newsletter" (All/Men/Women + SEND) + 8 ikon pembayaran + "Kopi Senja House 2026 @ ALL RIGHTS RESERVED".
- Koleksi Men: H1 "All", intro lengkap, "144 products", filter tercatat, badge tercatat.
- Produk: Court All White €180 (list €200), deskripsi lengkap verbatim, ukuran 35–46.
- About: 2 paragraf pendiri verbatim, "Bridge the gap.", film "Bridging the Gap: 10 Years of Kopi Senja House", "WATCH NOW"; quote founder yang terpotong TIDAK dilengkapi.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote di homepage, tidak ada popup/modal/banner cookie (selain bar bahasa), tidak ada H1 di About, tidak ada toggle gelap/terang, tidak ada peta/audio.
- Perbaikan audit format lama Tole (batasi grid + VIEW ALL + editorial break; satu halaman) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 8, 9, 10, 12, 13, 16 (isi video, foto produk, 144 produk Men, detail halaman produk, label tombol beli, perilaku filter/sort, teks review, sisa About, halaman anak lain, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login: tautan LOGIN tidak dibuka/dimasuki — isi tidak teramati, tidak dibangun.
- Data live: harga/stok adalah snapshot 22 Nov 2026 (Poppy s1 + catatan Tole), bukan nilai live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan penanda, dicatat sebagai perbedaan (item 1, 2).
- TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — spesifikasi dan replika sengaja tanpa hex/font, dicatat sebagai perbedaan (item 15), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
