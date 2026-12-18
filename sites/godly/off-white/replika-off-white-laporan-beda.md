# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cedar & Linen West (cedarlinenwest.example)
# URL: https://cedarlinenwest.example (redirect ke /en-id/)
# JENIS SITUS: E-commerce (fashion mewah / luxury streetwear)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 09:57 UTC) |
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 2 (hover swap + biru, carousel 1 kartu, mega-menu MEN, popup Black Friday terverifikasi; tanpa animasi load/scroll).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser) | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan — warna dan tipografi
# dideskripsikan saja. Semua harga/stok adalah SNAPSHOT 22 Nov 2026, bukan nilai live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/24-off-white/Cedar & Linen West/) terhadap dokumen
# spesifikasi Fase 2 (replika-off-white-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch3-2026-11-22.md §3), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), new-in.html, 10x10.html, men.html, women.html
  (kerangka) — 5 file, self-contained, inline CSS+JS.
- Parse HTML: kelima file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "10X10" / "RAUL LOPEZ" / "SHOP NOW" (tanpa subhead); seluruh label nav
  (BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN, SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB,
  "FOR GIFTING"); "Country Indonesia / Language English"; kesembilan judul section
  homepage (NEW IN, BEST SELLERS, ICONS, KIDS, BLACK FRIDAY, 10X10, SNEAKERS, ACCESSORIES,
  CATEGORIES); footer HELP/SERVICES/LEGAL AREA + seluruh 10 tautan + newsletter
  "JOIN THE Cedar & Linen West™ COMMUNITY" dengan copy TERPOTONG persis seperti tercatat;
  NEW IN "NEW ARRIVALS" + "390 ITEMS"; 10X10 "THE IMAGINARY PALACE" + intro terpotong
  + kalimat lokasi terpotong + "CLICK ON A ROOM TO ENTER" + copy kampanye lengkap +
  kesepuluh ikon dan kreatornya + "SIGN UP FOR UPDATES".
- Cek negatif lolos: interstitial aplikasi / kode OWAPP15 muncul 0×; heading karangan
  "10x10 Capsule: Cedar & Linen West™ Collab 2026 | Ten Icons Reimagined" muncul 0×; brand
  statement "Established in 2013..." muncul 0× — replika mengikuti storefront live
  Fase 0, bukan rekomendasi audit format lama Tole.
- Yang paling merusak kemiripan: isi katalog nyaris tidak tercatat di kedua sumber
  (nama/harga produk, opsi filter & urutan, isi MEN/WOMEN dan section homepage),
  sehingga sebagian besar grid hanya kartu stand-in dengan penanda — dan ada konflik
  sumber besar (interstitial aplikasi vs storefront) yang belum terpecahkan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, NEW IN, semua section katalog | Grid produk | Foto produk asli + nama + harga IDR (390 item di NEW IN) | Kartu stand-in gradien + motif garis diagonal dengan penanda "[Product details not recorded]" | Observasi ulang tiap section dan salin nama + harga IDR tiap produk verbatim; ganti stand-in dengan foto produk asli berlisensi atau tangkapan observasi | High |
| 2 | Homepage | Hero | Foto campaign asli (isi tidak tercatat rinci) | Stand-in gradien gelap + motif garis diagonal, teks "10X10" / "RAUL LOPEZ" / "SHOP NOW" verbatim | Amati foto hero live dan deskripsikan isinya; ganti stand-in dengan gambar yang sesuai | High |
| 3 | Homepage | — | Interstitial unduh aplikasi sebagai SELURUH home page (hasil fetch teks Tole 09:57 UTC: "The Cedar & Linen West™ world in your hands." / OWAPP15 / "DOWNLOAD THE APP") ATAU storefront penuh (Fase 0 browser 21:20 WIB) | Storefront penuh (mengikuti Fase 0); interstitial TIDAK dibangun | KONFLIK SUMBER: observasi ulang live untuk memastikan kapan interstitial tampil (fetch teks? kondisi tertentu?) dan putuskan apakah replika perlu varian interstitial | High |
| 4 | MEN, WOMEN | Seluruh halaman | Halaman kategori MEN/WOMEN dengan katalog | Kerangka saja (heading + penanda); isi tidak dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 5 | NEW IN | Filter & urutan | Filter & urutan ada (opsi tidak tercatat) | Label "Filter" / "Sort" saja + penanda | Observasi ulang /en-id/new-in/ dan catat opsi filter & urutan persis, lalu bangun kontrolnya | High |
| 6 | 10X10 event | Intro + lokasi | Intro lengkap + kalimat lokasi lengkap | Keduanya TERPOTONG persis seperti tercatat ("...Icons Reimagined — o...", "...10 distinct rooms, eac...") | Observasi ulang /en-id/event/10x10/spaces/ dan salin teks lengkap verbatim, lalu ganti truncation | High |
| 7 | 10X10 event | Peta ruangan | Peta interaktif 10 ruangan dengan nama tiap ruangan; perilaku sesudah klik | 10 zona bernomor netral (ROOM 01–10); klik hanya menampilkan penanda | Observasi ulang peta: catat nama tiap ruangan + apa yang terjadi sesudah klik (halaman ruangan? popup? detail?), lalu bangun | High |
| 8 | Homepage | Newsletter (footer) | Copy newsletter lengkap | Copy TERPOTONG persis seperti tercatat ("...Cedar & Linen West's new arriv..."); field email/tombol memakai penanda | Observasi ulang footer dan salin copy lengkap + catat field/tombol signup persis | Medium |
| 9 | Homepage | ICONS, 10X10 | Isi section ICONS dan 10X10 di homepage | ICONS hanya penanda; 10X10 hanya judul + tautan ke halaman event | Observasi ulang homepage: catat isi kedua section (apakah sepuluh ikon tampil di homepage?) dan samakan penempatannya | Medium |
| 10 | Homepage | BLACK FRIDAY, CATEGORIES | Isi section BLACK FRIDAY (copy promo) dan CATEGORIES (daftar kategori) | Hanya penanda | Observasi ulang homepage dan salin isi kedua section verbatim | Medium |
| 11 | Homepage | Hero — SHOP NOW | Tombol "SHOP NOW" (target tautan tidak tercatat) | Mengarah ke halaman event 10X10 (pendekatan) | Verifikasi target tautan live; ubah bila berbeda | Medium |
| 12 | 10X10 event | Kampanye 10x10 | Copy kampanye + sepuluh ikon + "SIGN UP FOR UPDATES" | Ditampilkan di halaman /spaces/ (sumbernya halaman koleksi 10x10 via search) | Verifikasi apakah copy itu tampil di halaman /spaces/ atau hanya di halaman koleksi; pindahkan bila salah tempat | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hitam/putih/abu-abu literal + Helvetica/Arial bold uppercase — TIDAK ADA hex/font yang dipublikasikan, jadi tidak ada nilai yang diklaim terverifikasi | Tidak ada perbaikan tanpa sumber tepercaya; bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Header | Wordmark "Cedar & Linen West™", label ikon (search/account/wishlist/bag), perilaku saat scroll | Wordmark teks + label teks "Search"/"Account"/"Wishlist"/"Bag"; perilaku scroll tidak dibangun | Observasi ulang header: bentuk/posisi logo, bentuk ikon, perilaku saat scroll | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 2 kolom, kolom footer ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: kesebelas label nav persis Fase 0 (BLACK FRIDAY, NEW IN, "10X10", MEN, WOMEN,
  SNEAKERS, ACCESSORIES, KIDS, BRAND, L/AB, "FOR GIFTING") + search/account/wishlist/bag +
  "Country Indonesia / Language English".
- Hero: "10X10" / "RAUL LOPEZ" / "SHOP NOW" verbatim, TANPA subhead (sesuai Fase 0).
- Urutan section homepage: NEW IN (WOMEN/MEN) → BEST SELLERS → ICONS → KIDS → BLACK FRIDAY →
  10X10 → SNEAKERS → ACCESSORIES → CATEGORIES → footer.
- Footer: kolom HELP (Shipping & Delivery, Returns & Refunds, Contact Us, Order Tracking),
  SERVICES (Customer Care, Store Locator), LEGAL AREA (Terms and Conditions, Privacy Policy,
  Cookie Policy, Sitemap) + newsletter "JOIN THE Cedar & Linen West™ COMMUNITY" + copy 10% off
  (terpotong persis seperti tercatat).
- NEW IN: H1 "NEW ARRIVALS", 390 item, TANPA paragraf intro.
- 10X10 event: "THE IMAGINARY PALACE", intro terpotong, kalimat lokasi terpotong
  ("Via Orobia 13", "10 distinct rooms"), "CLICK ON A ROOM TO ENTER", peta 10 ruangan,
  copy kampanye lengkap, kesepuluh ikon + kreatornya, "SIGN UP FOR UPDATES".
- Tema terang; hitam/putih/abu-abu; huruf kapital tebal deklaratif; tanda kutip sebagai
  perangkat desain ("T-SHIRTS" dst.); motif garis diagonal hitam-putih.
- Yang TIDAK ADA tetap tidak ada: tidak ada subhead hero, tidak ada intro NEW IN, tidak ada
  testimonial/quote, tidak ada video/audio/3D di homepage, tidak ada toggle gelap/terang,
  tidak ada popup/modal/banner cookie yang teramati, tidak ada interstitial aplikasi di
  replika storefront.
- Penyimpangan SADAR dari generation prompt Tole (format lama): interstitial TIDAK dijadikan
  slim banner; hero TIDAK diganti heading kampanye "10x10 Capsule..."; TIDAK ada grid produk
  dengan harga placeholder; TIDAK ada strip L/Ab atau brand statement di homepage; nav dan
  footer karangan Tole TIDAK dipakai. Aturan Moy melarang menambah/mengubah — replika
  mengikuti situs live Fase 0, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki"
  dengan menambah elemen-elemen itu.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16
    (isi katalog + harga IDR, foto hero, konflik interstitial, isi MEN/WOMEN, opsi filter &
    urutan, teks lengkap 10x10, nama ruangan + perilaku klik, copy newsletter lengkap,
    isi section ICONS/10X10/BLACK FRIDAY/CATEGORIES, target SHOP NOW, penempatan copy
    kampanye, detail header, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login (Account): isi tidak teramati, tidak dibangun; hanya tautan "Account"
  di header yang direplikasi.
- Data live: harga/stok adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien + motif
  garis diagonal, dan mencatatnya sebagai perbedaan (item 1, 2).
- TIDAK ADA hex atau nama font yang dipublikasikan — warna dan tipografi hanya dideskripsikan,
  dan dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 15), bukan ditebak.
- Konflik sumber interstitial-vs-storefront belum terpecahkan (item 3) — build mengikuti
  Fase 0 (observasi browser live, paling baru).
