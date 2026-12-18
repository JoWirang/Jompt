# LAPORAN PERBEDAAN — Replika vs Situs Asli: Clearway Lab
# URL: https://clearwaylab.example
# JENIS SITUS: Company profile / landing page (merek tape; BUKAN e-commerce)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual (dua hex #B6FE00 / #0D470C dipublikasikan Awwwards).
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 22 (10 gerakan terverifikasi, 5 belum teramati, 0 tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/04-sweet-tape/sweet-tape-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-sweet-tape-com-spesifikasi.md), research file Fase 1
# (awwwards-research-2026-11-22.md bagian "4. Clearway Lab") dan file Fase 0
# (awwwards-fase-0-batch1-2026-11-22.md bagian "04. Clearway Lab"), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: 8 HTML — index.html (homepage), products.html, contact.html,
  about.html, news.html (kerangka), products/cloth-tape.html,
  products/masking-tape.html, products/opp-tape.html (kerangka).
- Parse HTML: kedelapan file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 36 teks kunci terkonfirmasi ada di index.html
  ("STICK WITH YOU THROUGH THREE GENERATIONS", "STICK BY YOU",
  "WE'RE Clearway Lab HERE TO STICK BY YOU",
  "we built for everyday moment not industrial—just real life.",
  "DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU.",
  keenam nama produk selector, "LABELING / PAINT WORK / BUNDLING",
  "Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama.",
  "TO CREATE / TO FIX / TO PROTECT", "LET'S MAKE IT STICK!",
  "For everything that matters.", "Copyright © 2026. Clearway Adhesives Sdn Bhd").
  "LAST-MINUTES" (bukan "LAST-MINUTE") disalin apa adanya, tidak diperbaiki.
- Tidak ada harga/cart/checkout/newsletter/form/popup yang ditambahkan — benar,
  situs ini BUKAN toko.
- Yang paling merusak kemiripan: lapisan visual live TIDAK pernah terpaint saat
  observasi, jadi posisi persis elemen, ukuran font, jarak, loader, isi menu
  "PULL ME", dan isi halaman Products/Contact/About/News tidak terverifikasi —
  replika memakai pendekatan yang masuk akal dan menandainya di spesifikasi §12.
  Model 3D tape dan semua foto diganti stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section | Lapisan visual live tidak pernah terpaint di browser observasi — viewport tetap bidang acid-lime solid; posisi/ukuran/jarak elemen tidak terverifikasi | Layout didekati dari struktur DOM + thumbnail Awwwards (header fixed, hero full-height, section berurutan) | Observasi ulang di browser yang bisa me-render WebGL situs ini; ukur posisi/ukuran/jarak persis tiap section lalu samakan | High |
| 2 | Homepage | Hero, Product family, Why We Exist | Model 3D tape (WebGL) sebagai centrepiece; foto tape-pack lime; foto enam roll dipegang di lengan | Semua diganti stand-in: SVG tape-pack, lingkaran roll CSS, enam panel roll CSS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — foto/3D berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Products | Seluruh halaman | Isi halaman Products tidak tercatat di observasi (hanya nama + URL produk) | Daftar enam kartu produk dari nama selector (verbatim), tautan hanya ke 3 sub-halaman yang URL-nya tercatat; deskripsi/foto tidak ada, ditandai | Observasi ulang halaman /products; salin deskripsi, harga (bila ada — situs ini bukan toko, jadi kemungkinan tetap tanpa harga), dan foto tiap produk verbatim | High |
| 4 | Contact | Seluruh halaman | Isi halaman Contact tidak tercatat sama sekali | Kerangka + penanda "[Contact page content was not recorded…]"; tanpa form (tidak ada form yang tercatat) | Observasi ulang halaman /contact; salin email/telepon/alamat/form verbatim bila ada | High |
| 5 | About, News | Seluruh halaman | Isi halaman About dan News tidak tercatat sama sekali | Kerangka + penanda | Observasi ulang halaman /about dan /news; bangun isinya dari catatan verbatim | High |
| 6 | Homepage | Header — "PULL ME" | Tombol pull-down menu, keadaan collapsed; isi menu saat terbuka tidak tercatat | Pull-down berisi tautan nav yang sama (ABOUT, OUR FAMILY, NEWS, CONTACT) — ini pendekatan | Observasi ulang: klik "PULL ME", catat isi + perilaku menu terbuka, lalu samakan | Medium |
| 7 | Homepage | Header — Sound toggle | Kontrol sound on/off ada; audio yang dikontrol dan label persis tidak tercatat | Toggle state saja ("Sound: Off/On"), tanpa file audio | Observasi ulang: catat label persis dan apakah ada audio; bila ada audio, samakan perilakunya | Medium |
| 8 | Homepage | Hero | Sub-headline "WE'RE Clearway Lab HERE TO STICK BY YOU" berasal dari thumbnail Awwwards; penempatan persis di hero tidak terverifikasi penuh. Penempatan sub-headline medium "DIY FAIL…" juga tidak tercatat | Keduanya ditaruh di hero (sub-headline lalu sub-headline medium) | Observasi ulang hero; pindahkan tiap baris ke posisi aslinya bila berbeda | Medium |
| 9 | Homepage | Product family | Selector menukar model 3D + deskripsi; hanya SATU deskripsi yang tercatat, pemilik produknya tidak tercatat | Deskripsi tercatat tampil untuk "Masking tape" (default, pill pertama); produk lain menampilkan penanda "[Product description not recorded…]" | Observasi ulang: pilih tiap pill, catat deskripsi + label use-case per produk, lalu isi | Medium |
| 10 | Homepage | Loader | Tidak ada informasi loader sama sekali di observasi | Tidak ada loader di replika (tidak dikarang) | Observasi ulang dengan reload 2x; bila ada loader, catat dan bangun sesuai Fase 1.1 | Medium |
| 11 | Homepage | Header — logo | Bentuk/teks/posisi logo tidak tercatat | Tidak ada logo di header replika (tidak dikarang) | Observasi ulang logo header; tambahkan sesuai aslinya | Medium |
| 12 | Homepage | Responsif | Layout desktop/tablet/mobile belum terverifikasi (viewport observasi tidak tercatat) | Fallback responsif dasar (media query ≤820px: menu disembunyikan, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport desktop/tablet/mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi | Display grotesque condensed SANGAT BERAT + script tulisan tangan + sans kecil; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/Impact + Segoe Print/Comic Sans MS + Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | — | — | Perbandingan berdampingan LIVE belum dilakukan | Buka replika dan situs asli berdampingan di browser, scroll section demi section, perbarui laporan ini | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Palet: hanya dua warna, #B6FE00 (acid lime, dominan) dan #0D470C (hijau gelap, teks/aksen), dipakai verbatim.
- Header: menu ABOUT / OUR FAMILY / NEWS / CONTACT, tombol "PULL ME", toggle Sound, badge Awwwards SOTD (tautan ke halaman Awwwards situs ini).
- Hero: eyebrow "STICK WITH YOU THROUGH THREE GENERATIONS", H1 "STICK BY YOU" letter-split (tiap huruf elemen terpisah, reveal berstagger), sub-headline, catatan tulisan tangan "we built for everyday moment not industrial—just real life.", badge bundar "OPP", tanpa tombol CTA.
- Product family: label "THE CREATIVE", heading "MEET THE ONE WHO STICKS", keenam tombol pill selector verbatim ("Masking tape", "Double-sided tissue tape", "Stationery tape", "Cloth tape", "OPP tape", "OPP tape low noise"), label use-case "LABELING / PAINT WORK / BUNDLING", deskripsi tercatat verbatim, tautan "EXPLORE".
- Why We Exist: label "WHY WE EXIST", heading "WE'RE HERE FOR THE EVERYDAY MOMENTS.", tiga baris "TO CREATE / TO FIX / TO PROTECT".
- CTA: "LET'S MAKE IT STICK!" + "For everything that matters.", tanpa tombol tambahan.
- Footer: nav "OUR FAMILY / ABOUT / NEWS / CONTACT" (urutan footer, berbeda dari header), wordmark raksasa "STICK BY YOU", TikTok / Facebook / Instagram, "Copyright © 2026. Clearway Adhesives Sdn Bhd".
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, keranjang, checkout, form, popup, banner cookie, newsletter, login, video player, peta, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Typo asli tidak diperbaiki: "LAST-MINUTES FIXES" tetap "LAST-MINUTES", "we built for everyday moment not industrial" tetap tanpa "the" dan tanpa "s" di "moment".

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 (layout visual, isi Products/Contact/About/News, isi menu PULL ME, audio Sound, penempatan sub-headline, deskripsi per produk, loader, logo header).

## Batasan yang jujur
- Lapisan visual live tidak pernah terpaint di browser observasi — ini batasan terbesar pass ini; semua posisi/ukuran/jarak adalah pendekatan (item 1) dan dicatat di spesifikasi §12.
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang tercatat (konten statis).
- Foto/gambar 3D berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
