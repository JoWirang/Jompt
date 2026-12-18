# LAPORAN PERBEDAAN — Replika vs Situs Asli: Bramble & Oak Group (brambleoakgroup.example)
# URL: https://brambleoakgroup.example
# JENIS SITUS: Toko online / e-commerce (fashion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB |
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 9 (16 baris: 6 Terverifikasi, 3 TIDAK terverifikasi, 7 BELUM TERAMATI) — panel menu Shop full-width abu-abu dan lompat scroll instan 1.167 px terverifikasi; hero "Video poster" dan video HUGO X ES tetap BELUM TERAMATI; konflik menu/banner/grid vs Fase 0 dicatat di §12 spesifikasi.
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di mana pun yang
# ditemukan — semua hex di replika adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/28-entire-studios/entire-studios/) terhadap
# dokumen spesifikasi Fase 2 (replika-entire-studios-spesifikasi.md) dan kedua berkas
# sumber (prompt.md Tole + godly-fase-0-batch3-2026-11-22.md section 7), termasuk parse
# HTML dan pengecekan string verbatim otomatis (rendered-text, dengan decode entity).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), fw26.html (koleksi FW26), product.html (halaman
  produk — kerangka)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  banner "archive now open - limited time only", wordmark "Bramble & Oak Group", nav
  shop/search/info/usd/bag (0), "FW26" + "shop the collection", "HUGO X ES" +
  "explore the collection", ke-12 produk baris homepage dengan harga ($1,030…$980),
  seluruh isi menu SHOP (FW26, UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE, HUGO X Bramble & Oak Group
  STUDIOS, ADIDAS X Bramble & Oak Group, all, new arrivals, outerwear, sweats, tops,
  bottoms, knitwear, dresses, denim, suiting, accessories, activewear) dan panel INFO
  (shipping & returns, privacy, terms, stockists, careers, instagram, tiktok,
  spotify), intro FW26 lengkap, filter (all/tops/bottoms/outerwear/dresses/denim/
  knitwear/suiting, FILTER & SORT, model/image/item, view catalog), keempat item
  FW26 ber-tag ($370.00/$690.00/$450.00/$290.00 USD), "Bramble & Oak Group ©" +
  "back to top" di halaman koleksi dan produk, "Perex jacket — $1,030" di halaman produk.
- Cek negatif lolos: TIDAK ADA "Notify me", fit-note "runs large", brand line
  "founded 2020"/"Sebastian Hunt", newsletter, "Sign up"/"subscribe" di replika
  (tambahan dari generation prompt format lama Tole — sengaja tidak dibangun);
  TIDAK ADA footer di homepage (0× "back to top" di index.html — sesuai situs asli).
- Yang paling merusak kemiripan: isi kedua video hero tidak teramati sama sekali
  (hanya teks overlay yang tercatat) sehingga keduanya hanya stand-in gradien;
  isi grid lengkap FW26 tidak teritemisasi; isi halaman produk sama sekali tidak
  tercatat sehingga hanya kerangka; dan ada konflik harga Tailored drape skirt
  ($500 Fase 0 vs $570 catatan Tole).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Video hero 1 (FW26), Video 2 (HUGO X ES) | Dua video fullscreen autoplay dengan footage asli (isi video tidak dideskripsikan di kedua sumber) | Stand-in gradien gelap + teks overlay verbatim + penanda "[Video stand-in…]" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa footage asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: observasi ulang live, deskripsikan isi kedua video, lalu ganti stand-in dengan footage berlisensi atau stand-in yang lebih mirip, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Video hero — posisi teks overlay | Posisi "FW26"/"shop the collection" dan "HUGO X ES"/"explore the collection" di dalam video tidak tercatat | Teks overlay diposisikan di tengah video (pendekatan) | Observasi ulang live dan catat posisi persis teks overlay (tengah/bawah/kiri); pindahkan bila berbeda | High |
| 3 | Koleksi FW26 | Grid produk | Grid produk FW26 lengkap (jumlah item tidak tercatat) | Hanya 4 item ber-tag FW26 dari catatan search-result Tole + penanda grid lengkap tidak teritemisasi | Observasi ulang halaman /collection/fw26?view=grid dan salin seluruh isi grid (nama, harga, stok) verbatim, lalu lengkapi grid | High |
| 4 | Halaman produk | Seluruh halaman | Halaman detail produk live (galeri, varian, deskripsi, add-to-bag) | Kerangka saja: "Perex jacket — $1,030" + penanda; galeri/varian/deskripsi/add-to-bag tidak dibangun | Observasi satu halaman produk live dan salin isinya verbatim (galeri, varian ukuran, deskripsi, harga, tombol), lalu bangun halaman produk penuh | High |
| 5 | Homepage | Baris produk — harga Tailored drape skirt | KONFLIK SUMBER: Fase 0 mencatat "$500"; catatan search-result Tole mencatat "TAILORED DRAPE SKIRT BLACK, 570.00 USD" | Baris homepage mengikuti Fase 0 ($500); $570 dipertahankan hanya di spesifikasi §7.7 sebagai item search-record | Observasi ulang live dan tentukan harga yang benar (kemungkinan varian/warna berbeda); samakan | High |
| 6 | Semua halaman | Header — posisi & perilaku | Posisi persis wordmark dan item nav; perilaku header saat scroll (fixed? menyusut? hilang?) | Wordmark kiri + nav kanan (pendekatan); header statis | Observasi ulang live: catat posisi persis tiap elemen header dan perilaku saat scroll; samakan | Medium |
| 7 | Semua halaman | Menu SHOP / panel INFO — model interaksi | Cara menu terbuka (hover/klik; dropdown/panel; posisi panel) tidak tercatat | Dibuka dengan klik (toggle), panel di kanan atas | Amati perilaku buka menu di live site; samakan bila berbeda (mis. hover atau panel fullscreen) | Medium |
| 8 | Semua halaman | Banner, search, usd, bag | Tujuan tautan banner; perilaku "search"; opsi pemilih "usd"; perilaku klik "bag (0)" — semuanya tidak tercatat | Banner sebagai teks tanpa tautan; "search"/"usd"/"bag (0)" sebagai teks tanpa perilaku | Observasi ulang live: catat tujuan banner dan perilaku ketiga kontrol itu; bangun sesuai observasi | Medium |
| 9 | Homepage | Baris produk — flag stok & foto | Flag stok "ONLY 5 REMAINING" / "SOLD OUT" ada di situs (pola terverifikasi); foto produk asli | Foto = stand-in gradien abu; flag stok TIDAK dipasang (pemetaan ke produk tidak tercatat) | Observasi ulang: petakan flag stok ke produk tertentu dan deskripsikan foto; pasang flag yang terverifikasi; foto tetap stand-in (berhak cipta) | Medium |
| 10 | Homepage | "explore the collection" (HUGO X ES) | Tautan ke koleksi HUGO X ES (tujuan persis tidak tercatat) | Teks tanpa tautan (halaman HUGO X ES tidak dibangun — isinya tidak tercatat) | Observasi halaman kolaborasi HUGO X ES; bangun halamannya dan tautkan | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #6b6b6b, #e5e5e5) adalah PERKIRAAN VISUAL dari observasi browser; font = system sans netral (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan di mana pun yang ditemukan; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Semua halaman | Halaman lain (UNIFORM, Bramble & Oak Group DENIM, ARCHIVE SALE, ADIDAS X ES, kategori produk, halaman INFO) | Halaman-halaman tersebut ada (dari menu SHOP/INFO) | TIDAK dibangun — isi tidak tercatat di kedua sumber | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | Medium |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid menumpuk, video 80vh) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner: "archive now open - limited time only" di semua halaman.
- Header/nav: wordmark lowercase "Bramble & Oak Group", lima item "shop / search / info / usd /
  bag (0)"; menu SHOP lengkap (collection FW26/UNIFORM/Bramble & Oak Group DENIM/ARCHIVE SALE,
  collaboration HUGO X Bramble & Oak Group/ADIDAS X Bramble & Oak Group, product all/new arrivals/
  outerwear/sweats/tops/bottoms/knitwear/dresses/denim/suiting/accessories/activewear);
  panel INFO lengkap (shipping & returns, privacy, terms, stockists, careers,
  instagram, tiktok, spotify).
- Video hero: "FW26" + "shop the collection" dan "HUGO X ES" + "explore the collection",
  tanpa teks subhead — sesuai situs asli.
- Baris produk homepage: ke-12 produk dengan nama + harga verbatim per Fase 0
  (Perex jacket $1,030, Echo bomber $1,050, Arcform coat $1,040, Pod puffer $1,130,
  Jack raincoat $870, Robe coat $1,110, Side drape dress $630, Tailored drape skirt
  $500, Odeon draped top $340, Seb pant $420, Cloak short $420, Tailored cap jacket $980).
- Koleksi FW26: H1 "FW26", intro lengkap verbatim, filter lengkap, "FILTER & SORT",
  "model / image / item", "view catalog", penutup "Bramble & Oak Group ©" + "back to top".
- TIDAK ADA footer di homepage — sesuai situs asli.
- Yang TIDAK ADA tetap tidak ada: tidak ada footer, newsletter, halaman login, form,
  popup, modal, banner cookie, testimonial, audio, peta, 3D, pengalih bahasa, atau
  toggle gelap/terang.
- Tambahan generation prompt format lama Tole ("Notify me", fit-note band, brand line
  "founded 2020…", pulsing dot banner, fade-in produk) SENGAJA tidak diterapkan —
  aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum
    menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13 (isi
    video, posisi overlay, grid FW26 lengkap, halaman produk, konflik harga Tailored
    drape skirt, header, menu, banner/search/usd/bag, flag stok, halaman HUGO X ES,
    halaman lain, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada halaman login yang terlihat — tidak ada yang
  dibangun di balik login.
- Data live: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan
  mencatatnya sebagai perbedaan (item 1, 9).
- Hex dan nama font: tidak ada yang dipublikasikan — semua hex adalah perkiraan visual,
  font adalah system sans netral, dan dicatat sebagai perbedaan (item 11), bukan
  diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 13), bukan ditebak.
- Catatan Tole bahwa homepage "hanya mengembalikan wordmark + banner" pada text fetch
  adalah keterbatasan fetch (situs JS-heavy), bukan bukti homepage hanya berisi dua
  elemen — spesifikasi dan build mengikuti Fase 0 (browser).
