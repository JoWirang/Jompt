# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cedar & Linen East (Bécane)
# URL: https://cedarlineneast.example
# JENIS SITUS: TIDAK DITENTUKAN — situs tidak dimuat saat Fase 0
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live di Chrome Jo — 9 gerakan terdokumentasi, 5 belum teramati; klaim strip 11 model dari preview Godly dibantah (live menampilkan 7 model yang ter-render dan beranimasi); durasi/easing tidak tercatat (DevTools tidak terbuka).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website/godly/06-becane-paris/becaneparis-com/
# index.html) terhadap dokumen spesifikasi Fase 2
# (replika-becaneparis-com-spesifikasi.md) dan berkas observasi
# (design-prompts/godly-research-2026-11-22.md bagian 6 dan
# replika-website/godly-fase-0-batch1-2026-11-22.md bagian 06), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — situs live tidak dimuat saat Fase 0 (halaman kosong, error "Application
# error: a client-side exception has occurred"), jadi tidak ada sisi "asli" yang
# bisa dibuka berdampingan. Itu sisa pekerjaan yang tercatat di bawah (item 10).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi
# tertulis, bukan tebakan — dan build ini dibuat dari spesifikasi tertulis saja.

## Ringkasan
- File replika: index.html (homepage, 9.756 byte, self-contained, inline CSS, tanpa JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Cedar & Linen East", "COLLECTION 01 / 01", "COLLECTION", "PRODUCTS 14", "14 PRODUCTS",
  "DISCOVER", "TERMS OF SERVICE", "SHIPPING POLICY", "SIZE GUIDE",
  "hello@cedarlineneast.example", "BORN ON THE ROAD, MADE FOR THE CITY. TECHNICAL,
  PROTECTIVE AND UNAPOLOGETICALLY FEMININE", "HEROINES DROP", "ALL 27",
  "STORIES 04", "CART 00", "COLLECTION 01/01", "INSTAGRAM").
- Yang paling merusak kemiripan: situs live tidak bisa diverifikasi sama sekali
  di pass ini — seluruh replika bersandar pada catatan research (preview
  Godly/Recent + code halaman live yang sempat dibaca), dan model strip
  Three.js/WebGL diganti 11 siluet statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Seluruh halaman | Situs live TIDAK DIMUAT saat Fase 0: halaman kosong dengan error "Application error: a client-side exception has occurred" — jenis situs, peta situs, dan sifat konten TIDAK DITENTUKAN | Replika dibangun dari catatan research saja (satu halaman homepage) — arsitektur satu vs banyak halaman TIDAK TERVERIFIKASI | Kunjungi/perbaiki akses ke situs live, tentukan jenis situs dan peta situs, lalu sesuaikan arsitektur replika (tambah halaman bila situs ternyata multi-page) | Critical |
| 2 | Homepage | Hero — model strip | Line-up horizontal 11 model cut-out full-body, elemen Three.js/WebGL (terlihat di preview Godly; TIDAK ter-render di sesi live — hero tetap kosong putih setelah scroll) | 11 siluet statis (SVG garis abu-abu) sebagai placeholder — bukan foto model, bukan WebGL, tidak bergerak | Bila situs live kembali normal, amati strip aslinya (pose, pakaian, urutan, perilaku scroll/hover) dan bangun ulang sebagai WebGL atau pengganti foto paling mirip; catat tetap sebagai perbedaan bila foto berhak cipta | High |
| 3 | Homepage | Hero — tagline | Tagline tercatat di code halaman live: "BORN ON THE ROAD, MADE FOR THE CITY. TECHNICAL, PROTECTIVE AND UNAPOLOGETICALLY FEMININE…" — penempatan visualnya TIDAK TERCATAT | Tagline hanya ada di code replika (meta description), BUKAN sebagai teks tampil | Amati situs live: di mana tagline tampil (hero? footer? section lain?) dan pindahkan ke posisi itu dengan styling yang teramati | High |
| 4 | Homepage | Header kanan-atas — "HEROINES DROP" | Tombol "HEROINES DROP" muncul kanan-atas di live; posisi persis relatif terhadap pill "COLLECTION 01/01" dan tombol menu TIDAK TERCATAT | Ditampilkan sebagai pill putih di antara pill "COLLECTION 01/01" dan tombol menu persegi | Verifikasi posisi persis dan styling tombol di situs live, lalu sesuaikan | High |
| 5 | Homepage | Header — tombol menu | Tombol menu persegi ber-outline; isi/ikon di dalamnya dan perilaku kliknya TIDAK TERCATAT | Tombol persegi ber-outline kosong (tanpa ikon, tanpa handler) | Amati isi tombol dan apa yang terjadi saat diklik (menu terbuka? isinya apa?) lalu bangun sesuai observasi | Medium |
| 6 | Homepage | Header — ALL 27 / STORIES 04 / CART 00 | Teks tercatat; href/tujuan dan makna angkanya TIDAK TERCATAT | Ditampilkan sebagai tautan "#" (placeholder mati) | Verifikasi tujuan tiap tautan dan makna angka (27 produk? 4 stories? keranjang 0?) di situs live; ganti "#" dengan href asli | Medium |
| 7 | Homepage | Footer bar | Teks TERMS OF SERVICE / SHIPPING POLICY / SIZE GUIDE / hello@cedarlineneast.example / INSTAGRAM tercatat; href/tujuan TIDAK TERCATAT | Ditampilkan sebagai tautan "#" (email memakai mailto:hello@cedarlineneast.example — href ini ASUMSI, bukan terverifikasi) | Verifikasi href tiap item di situs live; hapus mailto: bila ternyata bukan tautan email | Medium |
| 8 | Homepage | Responsif | Layout desktop/tablet/mobile TIDAK TERCATAT — tidak ada viewport yang terobservasi | Replika punya fallback responsif dasar (media query ≤700px: "HEROINES DROP" disembunyikan, footer menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Semua halaman | Tipografi & warna | Wide/extended black sans untuk COLLECTION, tiny uppercase sans untuk label, logo italic wide black "Cedar & Linen East"; tidak ada nama font dan tidak ada hex yang dipublikasikan | Font sistem (Helvetica/Arial, weight 900 + scaleX) sebagai pendekatan; hex perkiraan ~#F5F5F3 / ~#FFFFFF / ~#000000–#111111 | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 10 | — | Verifikasi live | Perbandingan berdampingan LIVE belum dilakukan | — | Buka replika dan situs asli berdampingan (setelah situs live bisa dimuat), scroll section demi section, dan perbarui laporan ini | — |

## Yang SUDAH SAMA (tidak ada perbedaan, sejauh catatan tertulis memungkinkan)
- Latar abu sangat muda/off-white, hampir kosong.
- Header: dua pill putih mengambang — kiri-atas logo italic wide black "Cedar & Linen East" + "ALL 27" / "STORIES 04" / "CART 00"; kanan-atas pill "COLLECTION 01/01" + tombol menu persegi ber-outline + tombol "HEROINES DROP".
- Hero: label kecil "COLLECTION 01 / 01" (dengan spasi), headline raksasa hitam ultra-wide/extended bold "COLLECTION", "PRODUCTS 14" di bawahnya.
- Pill mengambang kiri-bawah: "14 PRODUCTS / DISCOVER".
- Bar footer bawah: "TERMS OF SERVICE" / "SHIPPING POLICY" / "SIZE GUIDE" (kiri) dan "hello@cedarlineneast.example" / "INSTAGRAM" (kanan).
- Semua teks disalin verbatim dari catatan — tidak ada typo yang "diperbaiki", tidak ada angka yang diubah ("01/01" tanpa spasi di pill vs "01 / 01" dengan spasi di label hero, sesuai catatan), tidak ada section/teks/tombol/form/popup tambahan.
- Yang TIDAK TERCATAT tetap tidak dibuat: tidak ada harga produk, nama produk, deskripsi produk, form, newsletter, banner cookie, pagination, filter/sort/search, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini — situs live tidak dimuat saat Fase 0. Lakukan setelah situs live bisa diakses.
12. Observasi ulang untuk menutup item 1–8 (arsitektur/peta situs, model strip, penempatan tagline, posisi "HEROINES DROP", isi tombol menu, href navigasi/footer, layout tablet/mobile).

## Batasan yang jujur
- Situs live tidak dimuat saat Fase 0 — build ini dibuat dari spesifikasi tertulis saja (catatan research), bukan dari verifikasi live. Seluruh kemiripan di atas adalah kemiripan terhadap catatan, bukan terhadap situs live yang terverifikasi.
- Isi di balik login/paywall: TIDAK DITENTUKAN — tidak bisa diverifikasi karena situs tidak dimuat.
- Data live: tidak ada data live (harga, stok, feed) yang tercatat — tidak ada snapshot yang bisa dibuat.
- Foto/gambar berhak cipta: 11 model cut-out tidak disalin mentah — replika memakai siluet placeholder dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
