# LAPORAN PERBEDAAN — Replika vs Situs Asli: Hearth & Mill House (hearthmillhouse.example)
# URL: https://hearthmillhouse.example
# JENIS SITUS: E-commerce (toko online StoreKit — aksesori kecantikan)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (7 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 4 (10 Terverifikasi, 7 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/10-hearthmill/hearthmill/) terhadap dokumen
# spesifikasi Fase 2 (replika-hearthmill-spesifikasi.md) dan berkas observasi
# (siteinspire-research-2026-11-22.md §10 dan siteinspire-fase-0-batch1-2026-11-22.md
# §10), termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), collections-all.html (Shop /collections/all),
  product-duo-vanity-case.html (satu halaman produk — Duo Vanity Case).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di file replika
  ("Our only sale of the year: 30% off sitewide. Shop now", "Black Friday ends in:",
  "8d 03h 58m 26s", "Coming soon: a new limited edition every day, 27–30 Nov.",
  "Black Friday: 30% off sitewide.", "Shop The Sale", "30% OFF EVERYTHING",
  "COMING SOON", "Drop 01", "Live Fri 27 Nov", "Get on the list", "THE SIGNATURES",
  "Black Friday 30% OFF", "+13 Colours", "+12 Colours", "+11 Colours", "+4 Colours",
  "+1 Colour", "Pre-Order", "A case for beauty.", "Accessories for your beauty routine.",
  "Made for the ritual of getting ready. Cases, kits, and accessories for your routine,
  your kit, your…", "Learn More", "For the in-between things", "Shop Capsule Case",
  "The Brushes Collection", "Shop Now", "Our only sale of the year. 30% off sitewide,
  until 30 Nov.", "Signature Artist Kit", "$129.50", "Noir", "Everyday Artist Kit",
  "For the Makeup Artist", "Shop Hearth & Mill House PRO", "Keep In Touch",
  "Sign up to the HEARTH & MILL newsletter…", "$ AUD", "English",
  "© 2026, Hearth & Mill House. All Rights Reserved", "Previous", "Next", dan semua item footer
  Company/Help/Community). Tiga string dengan "&" ("Aus & Other Regions",
  "United States & Canada", "Shipping & Returns") terkonfirmasi dalam bentuk entity
  HTML "&amp;" — teks yang dirender benar.
- Yang paling merusak kemiripan: foto asli diganti stand-in CSS/gradien (tidak bisa
  disalin mentah — berhak cipta), dan isi halaman Shop, halaman produk, serta tiga
  halaman menu (Pro MUA / Our World / Black Friday) tidak terobservasi detail sehingga
  hanya dibangun dari data yang tercatat atau belum dibangun sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, product grid, editorial, kits | Foto asli: model berleather hitam berbaring di samping tumpukan kotak kardus bertape Hearth & Mill House (hero Black Friday full-bleed), foto produk case hitam, foto editorial | Semua foto diganti stand-in CSS (gradien tan cardboard + hitam, siluet case hitam di atas stone) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Semua halaman | Menu — Pro MUA / Our World / Black Friday | Halaman /pages/hearthmillpro, /pages/about-us, /pages/black-friday dengan isi masing-masing | Halaman-halaman itu TIDAK dibangun; tautan menu di replika adalah href "#" (placeholder) | Observasi isi ketiga halaman itu dan bangun masing-masing sebagai halaman terpisah | High |
| 3 | Shop | /collections/all | Isi dan layout halaman Shop yang sebenarnya (filter/sort, jumlah kolom, teks pengantar, daftar produk lengkap) | Hanya 6 produk dengan data yang terobservasi di homepage; tanpa filter/sort dan tanpa teks pengantar (tidak dikarang) | Observasi halaman /collections/all dan bangun isi/layout persisnya; tambah produk yang belum tercatat | High |
| 4 | Halaman produk | Duo Vanity Case | Galeri foto, varian, stok, deskripsi, review, produk terkait, dan label tombol beli yang sebenarnya | Hanya nama, harga $84 (was $120), warna Black, +13 Colours, flag sale, dan tombol "Add to Cart" | Observasi halaman produk asli dan lengkapi galeri/deskripsi/varian; ganti label tombol bila berbeda dari "Add to Cart" | High |
| 5 | Homepage | Hero — dialog "Get on the list" | Tombol "Get on the list" membuka dialog (isi dialog tidak tercatat) | Dialog hanya menampilkan teks kartu yang terobservasi ("COMING SOON", "Drop 01", "Live Fri 27 Nov", "Get on the list") + tombol "Close" | Observasi isi dialog asli dan samakan (field, teks, tombol) | Medium |
| 6 | Homepage | Footer — newsletter | Signup newsletter "Keep In Touch — Sign up to the HEARTH & MILL newsletter…" (field, placeholder, label tombol, pesan sukses/error tidak tercatat) | Field email + tombol "Sign up"; form dicegah submit (tidak ada pengiriman) | Observasi form newsletter asli (placeholder, label tombol, perilaku submit) dan samakan | Medium |
| 7 | Semua halaman | Header — Search & Cart | Search dan Cart ada di header; perilaku pencarian dan isi keranjang tidak terobservasi | "Search" berupa tombol tanpa fungsi; "Cart" berupa tautan "#" | Observasi perilaku Search (overlay/halaman hasil?) dan Cart (drawer/halaman?) lalu bangun | Medium |
| 8 | Semua halaman | Header — mega-menu Shop | Mega-menu berisi Vanity Cases, Brushes, Hearth & Mill House PRO, Capsule Case dengan colour swatch (warna/nama swatch tidak tercatat) | Mega-menu berisi 4 grup + 4 swatch generik (hitam, tan, abu hangat, putih) sebagai placeholder | Observasi warna dan nama tiap swatch di mega-menu asli dan samakan | Medium |
| 9 | Homepage | Editorial | Foto editorial untuk "A case for beauty.", "For the in-between things", "The Brushes Collection" (tidak didetailkan di observasi) | Blok editorial memakai latar stone polos tanpa foto | Observasi foto tiap blok editorial dan ganti latar polos dengan pengganti yang sesuai | Medium |
| 10 | Semua halaman | Tipografi | Serif Didone high-contrast + sans kecil polos; tidak ada nama font yang dipublikasikan | Serif sistem (generic Didone-style serif) + generic sans sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi warna | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤900px: grid 2 kolom, menu disembunyikan, hero cards menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Footer — tautan | Tautan footer (About Us, Account, Contact, E-Gift Card, Reviews, Shipping & Returns, dst.) mengarah ke halaman masing-masing; href tidak terverifikasi | Semua tautan footer adalah href "#" kecuali yang mengarah ke halaman yang dibangun | Verifikasi href tiap tautan footer dan sambungkan ke halaman yang dibangun | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Announcement bar: tiga segmen verbatim, countdown berdetak live dari nilai snapshot "8d 03h 58m 26s" (22 Nov 2026).
- Header: wordmark serif "HEARTH & MILL" kiri; menu "Shop / Pro MUA / Our World / Black Friday" tengah; pemilih region "Aus & Other Regions" dengan 4 opsi; "Search" dan "Cart" kanan.
- Mega-menu Shop: terbuka dari menu "Shop", berisi "Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case" dengan colour swatch.
- Hero: headline "Black Friday: 30% off sitewide.", tombol "Shop The Sale", dua kartu mengambang kanan bawah ("30% OFF EVERYTHING — Duo Vanity Case, $120 $84, Shop All" dan "COMING SOON — Drop 01, Live Fri 27 Nov, Get on the list").
- "THE SIGNATURES": 4 produk dengan flag "Black Friday 30% OFF", harga coret, warna, jumlah warna, dan label "Pre-Order" pada Mini Vanity Case; kontrol carousel "Previous"/"Next" yang menggulir baris.
- Editorial: "A case for beauty." / "Accessories for your beauty routine." dengan teks terpotong "…your kit, your…" yang DIBIARKAN terpotong; "For the in-between things" (Shop Capsule Case); "The Brushes Collection" (Shop Now).
- Sale banner and kits: "Our only sale of the year. 30% off sitewide, until 30 Nov."; Signature Artist Kit $129.50 (was $185), Noir, +4 Colours; Everyday Artist Kit $140 (was $200), Black, Pre-Order, +1 Colour; "For the Makeup Artist" (Shop Hearth & Mill House PRO).
- Footer: accordion Company / Help / Community dengan SEMUA item tautan verbatim; "Keep In Touch — Sign up to the HEARTH & MILL newsletter…" (terpotong, dibiarkan terpotong); Currency "$ AUD"; Language "English"; "© 2026, Hearth & Mill House. All Rights Reserved"; "Privacy Policy", "Terms & Conditions".
- Versi capture SiteInspire ("Get out of town") TIDAK digabung ke build — build mengikuti situs LIVE, sesuai spesifikasi; konflik didokumentasikan di §12 spesifikasi.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, popup, banner cookie, video, audio, peta, 3D, toggle gelap/terang, testimoni/rating, pagination/load more, atau form kontak.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8 (isi halaman Pro MUA / Our World / Black Friday, isi halaman Shop, isi halaman produk, isi dialog "Get on the list", form newsletter, perilaku Search/Cart, detail swatch mega-menu).

## Batasan yang jujur
- Isi di balik login/paywall: akun/cart di balik sign-in/checkout hanya dalam pengertian toko biasa — tidak ada akun yang dibuat dan tidak ada pembelian saat observasi; alur checkout tidak direplikasi isinya.
- Data live: harga, tanggal, dan countdown adalah snapshot 22 Nov 2026; countdown di replika berjalan dari nilai snapshot "8d 03h 58m 26s" — nilai live saat ini akan berbeda karena kampanye Black Friday sudah lewat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Teks yang terpotong di research ("…your kit, your…" dan "…newsletter…") dibiarkan terpotong di replika, tidak dilengkapi.
