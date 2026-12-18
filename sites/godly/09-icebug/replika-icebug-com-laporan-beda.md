# LAPORAN PERBEDAAN — Replika vs Situs Asli: Verdant Market Digital
# URL: https://verdantmarketdigital.example
# JENIS SITUS: E-commerce (webshop alas kaki)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 10 (carousel "READY FOR WINTER", mega-menu WOMEN, flip tema LIGHT/DARK, dan dialog Welcome/negara + panel cookie terverifikasi; penempatan dua kontrol "Play video" kini diketahui di Shoe Finder dan Our Promise tetapi gerakannya hanya code-only — label tombol berubah jadi "Pause video" tanpa frame bergerak terlihat; hero/scroll reveal tidak terdeteksi di sesi ini; konflik baru di §12: §11 mengklaim tidak ada modal/cookie, padahal keduanya teramati live).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/09-verdantmarketdigital/verdantmarketdigital-example/) terhadap dokumen spesifikasi
# Fase 2 (replika-verdantmarketdigital-example-spesifikasi.md) dan berkas observasi
# (design-prompts/godly-research-2026-11-22.md bagian "9. Verdant Market Digital" dan
# replika-website/godly-fase-0-batch1-2026-11-22.md bagian "09. Verdant Market Digital"), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 13.910 byte), women.html, men.html, product.html, shoe-finder.html
- Parse HTML: kelima file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 15 teks kunci terkonfirmasi ada di file HTML
  ("Soft steps. Solid traction.", "One Shoe for Every Summer Plan", "READY FOR WINTER",
  "EXPLORE BY CATEGORY", "FIND YOUR MATCH", "Great shoes. Fair conditions. Radical transparency.",
  "JOIN OUR COMMUNITY", "SIGN UP NOW", "Sola Women's VGrip", "1,799 SEK",
  "Alda Women's VGrip", "1,999 SEK", "LIGHT", "DARK", "SYSTEM").
  CATATAN JUJUR: "One Shoe for Every Summer Plan" (dan "EVA RX9") hanya ada sebagai
  komentar HTML di index.html — itu headline musim panas dari preview galeri Godly,
  BUKAN headline live. Replika menampilkan headline live musim dingin
  ("Soft steps. Solid traction." + "NEW: MOLA") sebagai teks terlihat.
- Yang paling merusak kemiripan: foto asli diganti stand-in gradien abu (tidak bisa
  disalin mentah — berhak cipta; foto hero bahkan tidak tampil di sesi observasi live),
  dan banyak detail halaman kategori/produk/Shoe Finder tidak tercatat dalam observasi
  sehingga halaman-halaman itu hanya kerangka + penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, carousel, kategori, promo | Foto asli: foto hero tepi laut, foto produk, foto tile kategori dan promo | Semua foto diganti stand-in gradien abu (placeholder abu, sesuai yang terlihat live saat foto hero masih loading) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | READY FOR WINTER — carousel | Carousel produk lengkap dengan banyak produk, harga 1.599–2.599 SEK | Hanya 2 produk yang tercatat (Sola Women's VGrip 1,799 SEK; Alda Women's VGrip 1,999 SEK); produk lain tidak ada | Observasi ulang carousel dan catat tiap nama + harga verbatim, lalu tambah kartunya. Jangan mengarang nama/harga | High |
| 3 | Women/Men | Grid produk | Grid produk kategori lengkap | Women: hanya 2 produk tercatat + penanda; Men: tanpa produk sama sekali + penanda (tidak ada nama produk pria yang tercatat) | Observasi ulang halaman kategori Women dan Men, catat produknya, lalu isi grid | High |
| 4 | Product | Halaman produk | Halaman produk lengkap (deskripsi, varian, stok, review, produk terkait) | Hanya nama "Sola Women's VGrip" + harga "1,799 SEK" + penanda; tanpa deskripsi/varian/stok/review | Observasi ulang halaman produk Sola Women's VGrip dan salin tiap detail verbatim, lalu isi halaman | High |
| 5 | Shoe Finder | Halaman Shoe Finder | Alur finder dengan langkah/pertanyaan/opsi | Hanya heading "FIND YOUR MATCH" + penanda; tanpa langkah/pertanyaan | Observasi ulang Shoe Finder dan catat tiap langkah verbatim, lalu bangun alurnya | High |
| 6 | Semua halaman | Header — dropdown IMPACT | Dropdown IMPACT dengan isi | Tautan "IMPACT" tanpa isi dropdown (href "#") | Observasi ulang isi dropdown IMPACT, lalu bangun | Medium |
| 7 | Semua halaman | Header — dialog LOGIN | Dialog login dengan field | Dialog hanya berisi penanda "[Login dialog content not captured verbatim…]" | Observasi ulang dialog login dan catat field/labelnya verbatim, lalu bangun | Medium |
| 8 | Homepage | Play video | Dua kontrol "Play video" di homepage (penempatan tidak tercatat) | Satu di hero, satu di blok promo ALDA VGRIP — penempatan ini ASUMSI, bukan hasil observasi | Amati penempatan persis kedua kontrol di situs asli, lalu pindahkan bila salah | Medium |
| 9 | Homepage | Promo ALDA VGRIP / WINTER BOOTS / MIRA VGRIP | Blok promo lengkap (gambar, sub-teks, tombol) | Hanya judul promo di atas gradien; tanpa sub-teks/tombol | Observasi ulang tiap blok promo dan catat isinya verbatim | Medium |
| 10 | Homepage | "WE'RE IN IT FOR THE LONG RUN…" | Section lengkap | Hanya teks judul; isi lain tidak ada | Observasi ulang section ini dan catat isinya | Medium |
| 11 | Homepage | Newsletter | Blok signup lengkap (field + pesan setelah submit) | Judul "JOIN OUR COMMUNITY" + input email kosong (tanpa placeholder tercatat) + tombol "SIGN UP NOW" | Observasi ulang field/placeholder dan perilaku submit newsletter | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: grid 2 kolom / 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Grotesque sans bold untuk headline; palet fotografi abu-hijau/biru-abu muted | Font sistem (system sans/sans) sebagai pendekatan; hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: menu WOMEN / MEN / IMPACT / SHOE FINDER kiri, logo Verdant Market Digital tengah, SEARCH / HELP / EN/SEK / LOGIN / CART 0 kanan.
- Hero: foto full-bleed (stand-in gradien abu — foto live tidak tampil di sesi observasi), label "NEW: MOLA", headline "Soft steps. Solid traction.", tombol outline persegi panjang "READ MORE" / "SHOP NOW" (bukan pill terisi).
- READY FOR WINTER: judul section + 2 produk tercatat dengan harga verbatim ("Sola Women's VGrip" 1,799 SEK; "Alda Women's VGrip" 1,999 SEK) — harga adalah snapshot 22 Nov 2026.
- EXPLORE BY CATEGORY: judul + 10 nama kategori verbatim (Walking Shoes, Winter Boots, Winter Running Shoes, Studded Winter Boots, Sneakers, Hiking Shoes, Waterproof Shoes, Trail Running Shoes, New Arrivals, Outlet).
- Promo: tiga judul verbatim "ALDA VGRIP" / "WINTER BOOTS" / "MIRA VGRIP".
- SHOE FINDER: teks "FIND YOUR MATCH".
- OUR PROMISE: "Great shoes. Fair conditions. Radical transparency."
- "WE'RE IN IT FOR THE LONG RUN…" — teks judul verbatim.
- Newsletter: "JOIN OUR COMMUNITY" / "SIGN UP NOW".
- Footer: kolom INFO (9 tautan), SOCIAL MEDIA (5 tautan), Verdant Market Digital (10 tautan) — semua verbatim dan berurutan; toggle tema "LIGHT" / "DARK" / "SYSTEM" dengan SYSTEM dipilih; "© Verdant Market Digital 2026" dengan mark "Planet Pledge", "FairMade", "Good Business Certified".
- Arsitektur multi-page dipertahankan: homepage + women.html + men.html + product.html + shoe-finder.html, dengan navigasi antar-halaman yang berfungsi.
- Yang TIDAK ADA tetap tidak ada: tidak ada audio, peta, 3D, popup, banner cookie, komentar, atau widget chat yang ditambahkan.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (isi carousel, grid kategori, halaman produk, Shoe Finder, dropdown IMPACT, dialog login, penempatan Play video, promo, section Long Run, newsletter, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: keranjang dan checkout hanya bisa ditiru tampilan luarnya (CART 0, dialog LOGIN) — isi di dalamnya tidak bisa direplikasi.
- Data live: harga SEK di homepage adalah snapshot 22 Nov 2026, bukan live — harga bisa sudah berubah.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien abu dan mencatatnya sebagai perbedaan (item 1). Foto hero live bahkan tidak tampil di sesi observasi (hanya placeholder abu-abu), jadi stand-in abu justru mendekati yang teramati.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Headline musim panas "One Shoe for Every Summer Plan" hanya tercatat di komentar HTML (sumber: preview galeri Godly), bukan sebagai teks terlihat — replika menampilkan headline live musim dingin.
