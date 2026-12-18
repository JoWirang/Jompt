# LAPORAN PERBEDAAN — Replika vs Situs Asli: Monograph Studio (MSL®)
# URL: https://monographstudio.example
# JENIS SITUS: Marketplace / direktori — direktori referensi kreatif terkurasi
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Chrome Jo (inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md) — 16 gerakan terdokumentasi, 12 Terverifikasi, 1 klaim lama TIDAK terverifikasi (list-to-carousel morph), 3 belum teramati; klaim lama "tombol muncul setelah klik/scroll" digantikan pengungkapan hero ~15 detik + pill muncul saat scroll; panel detail Orson Vale teramati berjudul "Place The Long Title Here" (konflik dengan §7.8, lihat §12). Build HTML tidak diubah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/08-creative-reference-library/crl-2026-webflow-io/)
# terhadap dokumen spesifikasi Fase 2 (replika-crl-2026-webflow-io-spesifikasi.md) dan
# berkas observasi (awwwards-research-2-2026-11-22.md bagian 3;
# awwwards-fase-0-batch1-2026-11-22.md bagian 08), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), library.html, about.html — masing-masing self-contained (inline CSS+JS).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di file yang benar
  ("MSL® is a curated library of creative references, built from work that has proven
  its value through time.", "MSL® / V.01 / (2026)", tally "(2) Books / (2) Albums /
  (9) Videos / (3) Playlist / (2) Films & documentaries", "The library spans a range
  of formats, including interviews, films, books, and music. From long-form…", "M/S",
  "Enter Library →", "Library²⁰", filter "ALL / BOOKS / ALBUMS / VIDEOS / PLAYLIST /
  FILMS & DOCS", "RANDOMISE", "INDEX", "SORT BY [RANDOM]", detail item 01
  "Orson Vale: 'Everything I Do References Something Greater than Myself'",
  "IN COLLECTION: 01", "COLOUR: Black", "FORMAT: Video", "YEAR: 2017",
  "DURATION: 1hr 10m", "Watch", "CLOSE").
- Yang paling merusak kemiripan: situs live hanya sebagian ter-render saat observasi —
  tipografi intro raksasa dan wheel gallery tidak pernah terpaint secara visual, isi
  halaman About tidak tercatat, dan 19 dari 20 referensi tidak tercatat detailnya.
  Replika memakai placeholder jujur untuk semua itu, bukan karangan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Intro / lockup raksasa | Tipografi intro raksasa "MSL® / V.01 / (2026)" — ukuran, posisi, dan perilaku rakit hurufnya tidak pernah terpaint secara visual saat observasi (homepage tetap bidang grey-green kosong) | Lockup raksasa dengan animasi huruf merakit (staggered fade/slide) sebagai pendekatan; ukuran memakai clamp(120px, 24vw, 340px) — angka ini ASUMSI, bukan hasil observasi | Observasi ulang homepage di browser yang me-render WebGL/GSAP dengan benar; ukur ukuran/posisi lockup dan ritme animasi rakit, lalu samakan | High |
| 2 | Library | Wheel gallery | WebGL wheel gallery (menurut Awwwards) dengan transisi list-to-carousel — tidak terpaint saat observasi (halaman Library tetap void hitam) | Daftar vertikal 20 baris (list) + mode carousel yang bisa di-toggle lewat kontrol "INDEX" — wheel WebGL TIDAK ditiru | Observasi ulang halaman /library di browser yang me-render WebGL; bangun wheel sesuai perilaku aslinya (bentuk, rotasi, transisi list-to-carousel) | High |
| 3 | Library | Daftar referensi | 20 referensi dengan judul/format/tahun masing-masing | Hanya item 01 yang tercatat lengkap; item 02–20 tampil sebagai slot bernomor dengan teks "[Reference not recorded in observation — see specification §12]" | Observasi ulang Library; catat judul, format, tahun, durasi, warna tiap referensi 02–20 verbatim, lalu isi daftar | High |
| 4 | About | Seluruh halaman | Halaman /about ada (URL terverifikasi) dengan isi yang tidak tercatat | Hanya header + pernyataan (1) + placeholder "[About page content not recorded in observation — see specification §12]" | Observasi ulang halaman /about; salin semua teks dan section verbatim, lalu bangun halamannya | High |
| 5 | Semua halaman | Footer | Footer ada dengan elemen "Footer letter Playground" (huruf merespons permainan); isi footer (teks, tautan, copyright) tidak tercatat | Footer minimal: playground huruf "MSL®" (huruf merespons hover) + mark "MSL®" — tidak ada teks/tautan footer lain | Observasi ulang footer; catat semua teks dan tautan verbatim, lalu bangun | Medium |
| 6 | Homepage | Pernyataan (2) | Kalimat kedua berlanjut setelah "From long-form…" | Kalimat dipotong di "From long-form…" persis seperti catatan observasi | Observasi ulang homepage; salin kelanjutan kalimat verbatim | Medium |
| 7 | Library | Detail item — tombol Watch | "Watch" menaut ke media eksternal (kemungkinan embed YouTube/Spotify atau tautan keluar — tidak terkonfirmasi) | Tombol "Watch" tampil tapi tidak bernavigasi (href="#" dicegah) — tujuannya tidak dikarang | Verifikasi tujuan tautan "Watch" (embed vs tautan keluar, URL-nya) lalu pasang tautan yang benar | Medium |
| 8 | Homepage | Warna bidang | Bidang homepage sage grey-green dengan teks dark-grey (teramati live, tanpa hex yang dipublikasikan) | Replika memakai sage grey-green perkiraan (#93a08a) dan teks dark-grey perkiraan (#2b2b2b) | Tidak ada perbaikan tanpa nilai stylesheet — nada ini memang batasnya; jangan klaim sebagai nilai asli | Low |
| 9 | Semua halaman | Tipografi | Wordmark/heading grotesque condensed berat yang saling mengunci; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow / HelveticaNeue-CondensedBold / Impact + Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Homepage | Intro loader | Loader bertahap: huruf raksasa merakit sebelum tombol "Enter Library" muncul; teramati tombol baru muncul setelah klik/scroll | Huruf merakit (staggered 0.15–0.75 dtk), tombol muncul setelah 1.6 dtk ATAU klik/scroll pertama | Verifikasi ritme/durasi rakit huruf yang sebenarnya dan samakan bila berbeda | Low |
| 11 | Library | Filter/sort | Filtering/randomising/sorting mengurutkan ulang wheel; perilaku persis tiap kontrol tidak teramati visual | Filter memfilter item yang formatnya tercatat (hanya item 01 untuk VIDEOS); RANDOMISE dan SORT BY [RANDOM] mengacak urutan; INDEX men-toggle list/carousel | Observasi ulang perilaku tiap kontrol di wheel yang ter-render, lalu samakan | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: padding mengecil, meta disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo MSL interlocked + "Monograph Studio®" dua baris (kiri), "Index" (digarisbawahi saat aktif) / "Library²⁰" (20 superscript) / "About" (kanan), kecil dan tenang, identik di ketiga halaman.
- Homepage: pernyataan "(1)" verbatim, lockup "MSL® / V.01 / (2026)", tally "(2) Books / (2) Albums / (9) Videos / (3) Playlist / (2) Films & documentaries" (total 20), pernyataan "(2)" sejauh tercatat ("…From long-form…"), inisial "M/S", tombol pill putih "Enter Library →" di tengah bidang (satu-satunya CTA).
- Library: filter bar "ALL / BOOKS / ALBUMS / VIDEOS / PLAYLIST / FILMS & DOCS" + kontrol "RANDOMISE", "INDEX", "SORT BY [RANDOM]" di kanan; bidang hitam dengan teks putih.
- Detail item 01: judul, "IN COLLECTION: 01", "COLOUR: Black", "FORMAT: Video", "YEAR: 2017", "DURATION: 1hr 10m", tombol "Watch", kontrol "CLOSE", penanda "01" dan mark "MSL®" — semua verbatim.
- Arsitektur: tiga halaman (Home, Library, About) + overlay detail per referensi tanpa URL terpisah — tidak diubah menjadi satu halaman.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, checkout, harga jual, pengalih bahasa, toggle gelap/terang, komentar, widget chat, atau tombol "back to top".
- Tidak ada teks yang diparafrase, typo yang "diperbaiki", atau angka yang diubah; 19 referensi yang tidak tercatat TIDAK dikarang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk lockup raksasa, wheel gallery, dan footer.
14. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 12 (tampilan visual lockup/wheel, 19 referensi, isi About, isi footer, kelanjutan kalimat (2), tujuan "Watch", layout tablet/mobile).

## Batasan yang jujur
- Rendering parsial saat observasi (22 Nov 2026): tipografi intro raksasa dan daftar Library tidak pernah terpaint secara visual; homepage tetap bidang grey-green kosong dan halaman Library tetap void hitam. Replika memakai pendekatan berdasarkan catatan teks + elemen Awwwards (Intro Loader, WebGL Wheel Gallery, List to carousel Transition, Footer letter Playground) — semuanya diberi label sebagai demikian di spesifikasi §12.
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang teramati — koleksi 20 referensi adalah statis/terkurasi; replika adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta (sampul buku, album, still film): tidak disalin mentah — replika memakai slot/placeholder teks dan mencatatnya sebagai perbedaan (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
