# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kanso Objects East (kansoobjectseast.example)
# URL: https://kansoobjectseast.example
# JENIS SITUS: E-commerce (kacamata / spectacles & sunglasses, Shopify)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 10 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 1 (hero statis 11 detik, newsletter tertunda terverifikasi; section Editions/Journal TIDAK ADA di homepage live saat ini — baris terkait tidak dapat diverifikasi).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di live site dan tidak ada
# analisis pihak ketiga yang dikutip — spesifikasi tidak memuat satu pun hex/nama font; nilai
# hex di CSS replika adalah PERKIRAAN VISUAL semata.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/26-cubitts/Kanso Objects East/) terhadap dokumen spesifikasi
# Fase 2 (replika-cubitts-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch3-2026-11-22.md section 5), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 13 KB), shop-all.html, product-herbrand.html, journal.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  homepage: "Digby and Hardwick" + "Hardwick is a sma..." (terpotong seperti tercatat),
  "Between Lines" kedua paragraf lengkap, "Your eyes are magnificent; dress them accordingly.",
  Accessories (David Shrigley, Tracey Emin, Grayson Perry), Sunglasses, The Speculator +
  "Try now", Workshops (Phoenix Mill, Manchester), "Introducing Athlone" + "bent lugs",
  ke-11 judul Editions + 4 copy Editions yang tercatat, brand story 2013, "materials
  include Mazzuchelli and Takiron acetate" (typo asli dipertahankan), artist cloths,
  workshop services, "London and a history of spectacle making" + "Trig Lane" +
  "mudlarking" + "Read more", footer 3 kolom lengkap, "Join our newsletter",
  "Indonesia — GBP £"; Shop All: H1 "Shop", intro lengkap, Bestsellers Herbrand/Judd/
  Jim Moir cloth/Panton dengan harga £175/£175/£10/£175; produk: Herbrand £175 +
  "with ZEISS prescription lenses", benefit strip 4 item, fit note Stoella; Journal:
  H1 + intro lengkap, 5 tag, "1 of 5".
- Cek negatif lolos: "from £175" muncul 0× (tidak ada harga yang ditambahkan di kartu
  Editions/homepage); tidak ada shop-by-shape strip; tidak ada frame-shape switcher
  Speculator; tidak ada animasi fade/slide-in/crossfade yang diklaim dari situs asli.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (copy
  "Digby and Hardwick" terpotong, copy WAWWA Solaris / Our stores / Bespoke, 7 dari 11
  copy kartu Editions, judul/isi ke-89 post Journal, isi 6 dari 7 section Shop All,
  galeri/varian produk), sehingga bagian itu hanya judul + penanda; logo situs tidak
  tercatat sehingga wordmark teks dipakai sebagai pendekatan; semua foto adalah stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section gambar | Fotografi asli (frame, makers, workshops, Sabae, Manchester mill) via Shopify CDN | Blok stand-in warna + label deskriptif; tidak ada foto asli | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Hero — "Digby and Hardwick" | Copy hero lengkap (live) | "Hardwick is a sma..." — TERPOTONG seperti tercatat di Fase 0, + penanda | Observasi ulang homepage dan salin sisa kalimat verbatim, lalu ganti penanda | High |
| 3 | Homepage | WAWWA Solaris, Our stores, Bespoke | Section dengan isi (live) | Hanya judul + penanda — copy tidak dibangun | Observasi ulang ketiga section dan salin copy verbatim, lalu ganti penanda | High |
| 4 | Homepage | Editions | 11 kartu dengan copy masing-masing | 4 kartu punya copy (Rimless, Titanium, Featherweight, Popism); 7 kartu hanya judul + penanda (Acetate, A Golden Age, A New Tomorrow, Chrome Waves, Chamfer, Raw Edge, Ivy League) | Observasi ulang halaman Editions dan salin copy ketujuh kartu verbatim | High |
| 5 | Journal | Daftar post | 89 post dengan judul/tanggal/author/ringkasan | Hanya H1, intro, 5 tag, pagination 1 dari 5; daftar post hanya penanda | Observasi ulang /blogs/journal dan salin judul + meta tiap post halaman 1 (dan halaman 2–5 bila dibangun) | High |
| 6 | Shop All | Spectacles, Sunglasses, New in, Bespoke frames, Titanium frames, Statement styles | Section dengan produk masing-masing | Hanya nama section + penanda; hanya Bestsellers yang berisi 4 produk tercatat | Observasi ulang /collections/shop-all dan salin isi tiap section (nama + harga produk) | High |
| 7 | Halaman produk | Galeri, varian, stok, deskripsi, review, terkait | Galeri foto, varian warna/ukuran, stok, deskripsi panjang, review, produk terkait (live) | Hanya nama + harga + benefit strip + fit note + stand-in video; sisanya penanda | Observasi ulang satu halaman produk dan salin galeri/varian/deskripsi/review verbatim | High |
| 8 | Homepage, semua halaman | Header — logo | Logo Kanso Objects East asli (bentuk tidak tercatat) | Wordmark teks "Kanso Objects East" + catatan pendekatan | Observasi ulang header dan catat bentuk/posisi logo; ganti wordmark dengan tiruan yang sesuai | Medium |
| 9 | Homepage | The Speculator | Tool virtual try-on yang berfungsi (live) | Hanya blok teks + tombol "Try now"; tool tidak dibangun | Amati antarmuka Speculator di live site (langkah, kontrol, hasil); bangun sebatas yang teramati | Medium |
| 10 | Homepage | Carousel produk | Carousel produk (disebutkan Fase 0) | Tidak ada carousel — hanya daftar produk tercatat di Shop All | Amati isi dan perilaku carousel di homepage live; bangun bila terverifikasi | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex di CSS (#f7f3ec, #1c1a17, dst.) adalah PERKIRAAN VISUAL; font serif/sans generik sebagai pendekatan deskriptif — TIDAK ADA hex atau nama font yang dipublikasikan di live site | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim nilai apa pun sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis Tole + Fase 0): "Digby and Hardwick" di atas "Between Lines"; "WAWWA Solaris" / "Our stores" / Bespoke di antara Athlone dan Editions | Verifikasi urutan relatif ketiga section Fase 0-only terhadap Editions di live site; pindahkan bila berbeda | Medium |
| 13 | Homepage | "Between Lines" | Paragraf kedua lengkap (live) | Teks lengkap dari catatan Tole — KONFLIK SUMBER: Fase 0 menampilkan paragraf ini terpotong ("...0.7mm thick...") karena tampilan halaman | Observasi ulang dan konfirmasi teks lengkap paragraf kedua | Low |
| 14 | Halaman produk | Fit note | Fit note milik produk tertentu (live) | "Stoella has a medium head and a medium nose. She wears a Medium in Caramel." ditampilkan di halaman Herbrand — produk pemilik note ini TIDAK terverifikasi | Observasi ulang halaman produk dan tentukan produk mana yang memakai fit note Stoella; pindahkan bila salah tempat | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 1 kolom, nav membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: Shop, Discover, Visit; Search, Account, Basket; Shop → shop-all.html, Discover → journal.html.
- Hero "Digby and Hardwick": judul + copy terpotong persis seperti tercatat (tidak dilengkapi).
- "Between Lines": kedua paragraf lengkap verbatim, termasuk "99.7% pure titanium, weigh five grams" dan "0.7mm thick" + Isamu Noguchi.
- Brand promise, Accessories, Sunglasses, Speculator, Workshops, Athlone: copy lengkap verbatim.
- Editions: ke-11 judul + 4 copy yang tercatat verbatim; TIDAK ADA harga di kartu mana pun.
- Brand story, Materials (termasuk "include" yang tidak diperbaiki), artist cloths, workshop services, History + "Read more": copy lengkap verbatim.
- Shop All: H1 "Shop", intro lengkap, Bestsellers 4 produk + harga snapshot 22 Nov 2026, nama 6 section lain.
- Produk Herbrand: £175 + "with ZEISS prescription lenses", benefit strip 4 item verbatim, fit note Stoella verbatim.
- Journal: H1, intro lengkap, 5 tag, pagination 1 dari 5, 89 post (angka).
- Footer: 3 kolom (Help/Company/Shop) dengan semua label, "Join our newsletter", locale Indonesia — GBP £.
- "Read more" history: expandable (klik menampilkan/menyembunyikan blok) — satu-satunya interaksi yang dibangun, sesuai model yang teramati.
- Perbaikan audit format lama Tole SENGAJA tidak diterapkan: tidak ada baris harga "from £175" di kartu Editions, tidak ada shop-by-shape strip, tidak ada Speculator frame-shape switcher, tidak ada fade/slide-in/crossfade/hover-lift yang diklaim dari situs asli. Aturan Moy: tiru situs apa adanya, jangan tambah/ubah.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga di homepage, tidak ada tombol CTA di hero, tidak ada popup/modal/banner cookie lain (ADA newsletter popup bottom sheet — terverifikasi live 23 Nov 2026, §8A baris 14; build belum memilikinya), tidak ada form newsletter yang berfungsi, tidak ada keranjang/checkout yang berfungsi, tidak ada toggle gelap/terang, tidak ada video/audio/peta/3D di homepage, tidak ada testimonial/quote.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16 (copy hero terpotong, isi section Fase 0-only, copy Editions, daftar post Journal, isi Shop All, detail produk, logo, Speculator, carousel, urutan section, fit note Stoella, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login: tautan Account tidak dibuka — isi di baliknya tidak teramati, tidak dibangun.
- Data live: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai stand-in (blok warna + label deskriptif) dan mencatatnya sebagai perbedaan (item 1, 7).
- Hex dan nama font: TIDAK ADA yang dipublikasikan di live site dan tidak ada analisis pihak ketiga yang dikutip — nilai di CSS replika adalah perkiraan visual, bukan nilai stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
