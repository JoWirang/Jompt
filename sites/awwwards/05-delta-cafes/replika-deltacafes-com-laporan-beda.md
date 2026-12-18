# LAPORAN PERBEDAAN — Replika vs Situs Asli: Folio Essays
# URL: https://folioessays.example
# JENIS SITUS: Company profile / landing page (merek kopi — brand / storytelling site, multi-page besar)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (8 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov 2026 (batch 22) — hero ternyata carousel gambar diam auto-advance (4 video "Unable to play media", tidak memutar), tidak ada preloader, nav sticky + hover/klik PRODUCTS terverifikasi, gerakan marquee origin/portrait/origin-image dan F DE FOLIO belum terkonfirmasi (hanya duplikasi DOM), Quiz/timeline/musik belum teramati; 9 terverifikasi, 9 belum/tidak terverifikasi dari 18 gerakan.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/05-Folio-cafes/deltacafes-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-deltacafes-com-spesifikasi.md) dan berkas observasi
# (awwwards-research-2026-11-22.md bagian "5. Folio Essays" + awwwards-fase-0-batch1-2026-11-22.md
# bagian "05. Folio Essays"), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~27 KB), products.html, about.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 74 string kunci diperiksa di index.html — semuanya terkonfirmasi
  ada (72 cocok mentah di source HTML; 2 sisanya — "THE JOURNEY OF COFFEE" dan
  "THE IMPOSSIBLE COFFEE" — terkonfirmasi pada teks hasil render, karena di source keduanya
  terpecah oleh span skala campuran / ditulis dalam huruf judul sebelum dikapitalkan oleh CSS).
  Termasuk: "Folio, coffee with heart.", "The first Northmerian coffee.",
  "There is a lot of Northmere in Folio.", "SINCE 1961, COFFEE THAT AWAKENS STORIES",
  "Coffee begins at the origin, finds its soul in the roast, its balance in the blend, and its fullest [expression in tasting]",
  "Folio Quiz — What is your coffee profile?", "Start Quiz", ketiga judul + tanggal artikel Journal,
  ke-10 origin marquee dalam urutan persis, ke-11 item timeline History, kontak
  hello@folioessays.example / 000 20 06 44 / 000 20 41 10, "2026 © Folio Essays", "MADE BY ATELIÊ".
- Yang paling merusak kemiripan: (1) video hero asli diganti stand-in gradien (video tidak bisa
  diputar saat observasi); (2) semua foto asli diganti stand-in gradien; (3) halaman Products
  dan About hanya kerangka — isinya tidak tercatat di observasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Video carousel fullscreen 3 slide (robotic arm / Azure Isles cliffs / woman by the sea) | Stand-in gradien cokelat gelap + teks slide; tidak ada video | Tidak ada perbaikan tanpa video asli — video "Unable to play media" saat observasi dan berhak cipta. Perbaikan terbaik: ganti stand-in dengan video pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Semua section foto | Foto asli full-colour: arsip sepia, lanskap Azure Isles, 12 portrait, grid F DE FOLIO, kartu Culture, gambar Journal, portrait Sustainability, burlap/beans | Semua foto diganti stand-in gradien/siluet (dengan label deskripsi isi gambar) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas | High |
| 3 | Products | Seluruh halaman | Halaman /en/products dengan isi produk (tidak tercatat) | Hanya kerangka: header + footer + penanda "[Products page content not captured…]" | Observasi ulang halaman /en/products dan salin daftar produk, teks, dan gambar verbatim, lalu isi halaman | High |
| 4 | About | Seluruh halaman | Halaman About (URL mengikuti pola /en/about, tidak diverifikasi) | Hanya kerangka: header + footer + penanda "[About page content not captured…]" | Observasi ulang halaman About (verifikasi dulu URL-nya) dan salin isinya verbatim, lalu isi halaman | High |
| 5 | Homepage | Quiz | Kuis interaktif ("Start Quiz" → pertanyaan, pilihan, hasil) | Tombol "Start Quiz" ada tetapi tidak membuka alur apa pun (klik dicegah) | Observasi ulang alur kuis: catat tiap pertanyaan, pilihan jawaban, dan tampilan hasil, lalu bangun | High |
| 6 | Homepage | History — timeline | 11 archive item yang bisa diklik; tiap klik membuka detail | Klik hanya menandai item aktif (highlight); tidak ada konten detail | Observasi ulang: klik tiap item, catat isi detail yang terbuka, lalu bangun | Medium |
| 7 | Homepage | History | Teks "Folio Essays was born in Vila Serena from a family's dream…" (terpotong di catatan) | Teks yang sama, terpotong dengan "…" seperti tercatat | Observasi ulang dan salin kelanjutan kalimat verbatim | Medium |
| 8 | Homepage | Journey | Baris "…and its fullest [expression in tasting]" — akhir kalimat direkonstruksi dari catatan | Baris yang sama dengan tanda kurung siku seperti di spesifikasi | Observasi ulang dan konfirmasi kata-kata akhir kalimat verbatim | Medium |
| 9 | Homepage | Header/footer | Toggle musik latar ("≈" dan "Mute background music"); apakah musik benar-benar berbunyi tidak tercatat | Tombol ada; klik hanya mengubah aria-pressed, tanpa audio | Verifikasi perilaku audio di situs asli; bila ada musik, bangun kontrol yang setara | Medium |
| 10 | Homepage | Header | Dropdown Folio Essays / COFFEE CULTURE (isinya tidak tercatat) | Label dropdown tampil sebagai teks/tautan tanpa isi dropdown | Observasi ulang isi tiap dropdown dan bangun menunya | Medium |
| 11 | Homepage | F DE FOLIO | Grid 12 gambar; deskripsi gambar ke-12 tidak terpisah dalam catatan | Tile ke-12 berlabel generik "Folio magazine image" | Observasi ulang grid dan catat deskripsi gambar ke-12 | Low |
| 12 | Semua halaman | Tipografi | Condensed bold display sans + serif/italic "The house of coffee"; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/Impact + Georgia italic) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot; hanya #35221A yang dipublikasikan Awwwards | Replika memakai #35221A + hex perkiraan yang sama dari spesifikasi (cream ~#F2E8D5, merah ~#E30613, sage ~#A9BC9B) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: sticky pill bar rounded-full cokelat gelap; kiri toggle "≈" + Folio Essays / COFFEE CULTURE / PRODUCTS; tengah logo segitiga merah Folio Essays; kanan BUSINESS SOLUTIONS / SUSTAINABILITY / JOURNAL + pill EN.
- Hero: 3 slide dengan teks verbatim ("Folio, coffee with heart." / "The first Northmerian coffee." / "There is a lot of Northmere in Folio."), penomoran 01/02/03, baris "The house of coffee", tanpa CTA di hero.
- Origins marquee: 10 origin dalam urutan persis (LOTE CHÁVENA, ROAST NORTHMERE, COLOMBIA, TIMOR, CUBA, VIETNAM, BRAZIL, ANGOLA, ETHIOPIA, BIO), diduplikasi untuk loop mulus.
- History: headline skala campuran "SINCE 1961, COFFEE THAT AWAKENS STORIES", teks Vila Serena (terpotong apa adanya), CTA "History of Folio →", 11 item timeline dalam urutan persis.
- Journey: heading skala campuran, 4 chapter (Origins / Roast / Blend / Tasting), baris verbatim, link "The Coffee Cycle", diagram garis sage-green bergelombang + node + dashed arc.
- Portraits marquee: strip 12 portrait, diduplikasi.
- F DE FOLIO: grid 12 gambar dengan deskripsi isi yang tercatat (termasuk "SLOW COFFEE" dan "Ganha Northmere" sebagai teks di dalam gambar).
- Culture of Coffee: dua kartu (Coffee Science Centre, Barista Academy), masing-masing dengan link "Explore".
- Origin image marquee: Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia — diulang 6×, urutan seperti tercatat (berbeda dari marquee origins, tidak disamakan).
- Quiz: judul, sub-teks, CTA "Start Quiz", gambar burlap-sack/beans, "THE IMPOSSIBLE COFFEE".
- Journal: judul + sub-teks, 3 kartu artikel dengan judul dan tanggal verbatim (2026-01-13, 2025-05-06, 2025-02-13), link "Explore".
- Sustainability: portrait monokrom tiga perempuan, heading "SUSTAINABILITY / POSITIVE IMPACT FROM THE ORIGIN TO THE CUP", link "Sustainability".
- Giant headings: "THE AZURE ISLES COFFEE / THE FIRST NORTHMERIAN COFFEE" (marquee-style).
- Footer: 8 kolom dalam urutan persis, kontak EMAIL hello@folioessays.example / CUSTOMER SUPPORT 000 20 06 44 / TECHNICAL SUPPORT 000 20 41 10, socials Facebook/Instagram/YouTube/LinkedIn, Online Store Folio House / Recruitment / Press Centre, "2026 © Folio Essays", 5 link legal, "MADE BY ATELIÊ", tombol "Mute background music", switcher EN.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga/keranjang/checkout, form, popup, banner cookie, newsletter, login, pagination, filter/search, peta, atau toggle gelap/terang.
- Loader: tidak tercatat di observasi — tidak dibuat di replika (bukan dihilangkan, melainkan tidak dikarang).

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8, 9, 10, 11 (isi Products/About, alur kuis, detail timeline, kelanjutan teks History, akhir kalimat Journey, perilaku audio, isi dropdown, gambar ke-12 F DE FOLIO).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga/stok live yang tercatat; tidak berlaku.
- Foto dan video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai asumsi (replica memakai fallback responsif dasar: grid mengecil, nav label disembunyikan di bawah 900 px) — bukan hasil observasi.
- Bahasa PT/ES/FR tidak dibangun — hanya /en yang terobservasi.
