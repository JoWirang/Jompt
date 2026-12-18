# LAPORAN PERBEDAAN — Replika vs Situs Asli: Bramble & Oak Collective
# URL: https://brambleoakcollective.example
# JENIS SITUS: E-commerce (penerbit buku / toko buku online, multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (8 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 12 (11 gerakan terdokumentasi, 8 belum teramati; klik rak buku terverifikasi — rak geser kiri + latar berubah; marquee tidak teramati bergerak — konflik di §12 spesifikasi).
#
# OVERLAP NOTE: situs ini juga ada sebagai Godly/Recent batch 2, site 21-bramble-oak
# (~/workspace/replika-website/godly/21-bramble-oak/). Laporan ini dibuat untuk
# replika SiteInspire (folder siteinspire/01-bramble-oak/) dan membandingkan
# replika tersebut dengan spesifikasi SiteInspire
# (replika-bramble-oak-spesifikasi.md di folder ini), bukan dengan replika Godly.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/01-bramble-oak/bramble-oak/) terhadap
# dokumen spesifikasi Fase 2 (replika-bramble-oak-spesifikasi.md di folder yang sama)
# dan berkas observasi (design-prompts/siteinspire-research-2026-11-22.md §1 dan
# replika-website/siteinspire-fase-0-batch1-2026-11-22.md §01), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), 7 halaman buku (book-*.html), faq.html, cart.html
- Parse HTML: kesepuluh file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Bramble & Oak Collective", "Cart (0)", "United States (ID)", "Library", "Theme: Morning /
  Noon / Night", kelima judul buku yang terekam, "Unspoken", "Wanderer Letters",
  "+ Book details", "+ Open book", "OPEN BOOK [+] VIEW DETAILS [+]",
  "Multimedia", "Films" / "Digital" / "Podcasts", "Get Updates",
  "Published by Bramble & Oak Collective", "[ NEW & FEATURED ]", "[ ALL BOOKS ]", "Play").
- Yang paling merusak kemiripan: (1) bookshelf 3D asli diganti representasi rak
  statis/interaktif sederhana — ini perbedaan terbesar secara visual; (2) TIDAK ADA
  harga, deskripsi buku, judul film/podcast, atau isi FAQ yang terekam dalam observasi,
  sehingga halaman-halaman itu memakai penanda "[not captured verbatim]" — replika ini
  secara jujur tidak lengkap isinya, bukan salah meniru.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — bookshelf 3D | Scene 3D interaktif yang bisa dijelajahi: buku miring dan maju ke depan saat dipilih, kamera slow-panning melintasi rak, gradien langit peach-to-pink di dalam scene | Rak statis/interaktif sederhana: 21 spine warna muted dalam satu baris, animasi pan CSS halus, klik spine menampilkan cover besar diagonal | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa membangun ulang scene 3D (mis. Three.js) dari observasi yang lebih detail; rak saat ini adalah pengganti yang paling mirip dari tata letak + marquee | High |
| 2 | Homepage | Hero — judul buku | 21 buku di listbox; judul ke-6 sampai ke-21 terekam di situs asli tapi TIDAK terekam dalam observasi ini | Hanya 7 judul yang tampil (yang terekam verbatim); 14 spine lainnya kosong tanpa judul | Observasi ulang bookshelf dan catat ke-14 judul sisanya verbatim, lalu isi spine | High |
| 3 | Semua halaman buku | Isi halaman buku | Halaman /book/<slug> dengan deskripsi dan harga buku | Hanya judul + cover pengganti gradien; deskripsi dan harga ditandai "[description and price not captured verbatim]" | Observasi ulang tiap halaman buku dan salin deskripsi + harga verbatim, lalu isi halaman | High |
| 4 | Homepage | Multimedia | Grid kartu film dokumenter, item digital, dan podcast dengan judul dan gambar | Tab Films/Digital/Podcasts berfungsi, tapi tiap kartu hanya penanda "[title not captured verbatim]" di atas panel gradien; jumlah kartu per tab (3) adalah asumsi replika, bukan hasil observasi | Observasi ulang section Multimedia dan catat judul + jumlah kartu tiap tab verbatim | High |
| 5 | Homepage | Featured detail | Buku "Unspoken" dengan deskripsinya | Judul "Unspoken" + cover pengganti; deskripsi ditandai "[description not captured verbatim]" | Observasi ulang blok featured dan salin deskripsi "Unspoken" verbatim | High |
| 6 | Homepage | Library overlay | Katalog fullscreen berisi daftar buku, film, dan podcast (judul-judulnya ada di situs asli) | Katalog berisi 7 judul buku yang terekam + satu entri "[title not captured verbatim]" untuk Films dan Podcasts | Observasi ulang Library overlay dan catat seluruh isi katalog verbatim | Medium |
| 7 | Homepage | Header — theme switcher | "Theme: Morning / Noon / Night"; tampilan Noon dan Night mengubah lighting/sky scene (tampilan persisnya tidak terekam) | Morning/Noon/Night berfungsi; Noon (langit lebih terang) dan Night (gelap) adalah PERKIRAAN replika, bukan hasil observasi | Amati tema Noon dan Night di situs asli dan samakan paletnya | Medium |
| 8 | Homepage | Footer — tautan About / Press / Contact | Tautan About / Press / Contact tampil di footer (URL pastinya tidak terverifikasi dari homepage) | Tautan tampil dengan href="#" (placeholder) | Verifikasi URL tujuan tiap tautan dari situs asli dan isi href-nya | Medium |
| 9 | Homepage | Library overlay — tombol tutup | Cara menutup overlay tidak terekam | Tombol "Close" (teks ini adalah TAMBAHAN replika, bukan teks teramati) | Amati kontrol tutup overlay yang sebenarnya dan ganti "Close" dengan teks/ikon aslinya | Medium |
| 10 | Homepage | Footer — "Get Updates" | Field email "Get Updates" (teks tombol submit — kalau ada — tidak terekam) | Hanya field email, tanpa tombol | Amati apakah ada tombol submit dan teksnya; tambahkan bila ada | Low |
| 11 | Homepage | Hero — render lambat | Bookshelf 3D tidak render di first paint (gradien kosong pucat, hanya marquee terlihat); muncul setelah scroll | Scene dimulai redup (opacity .25, rak tersembunyi) lalu muncul saat scroll ke viewport — ini pendekatan atas perilaku yang teramati, bukan replikasi render 3D yang sebenarnya | Tidak ada perbaikan — perilaku ini memang pendekatan; catat tetap sebagai perbedaan | Low |
| 12 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed? menyusut? hilang?) tidak terekam | Header statis di atas halaman (tidak fixed) — ini ASUMSI, bukan hasil observasi | Amati perilaku header saat scroll di situs asli dan samakan | Low |
| 13 | Semua halaman | Tipografi & warna | Serif elegan + label monospace; hex adalah perkiraan visual | Font sistem (generic serif + generic monospace) dan hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: header wrap, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Keputusan cakupan (dicatat, bukan perbedaan)
- Fase 0 mensyaratkan "Home + 2–3 halaman buku + /faq". Replika ini membangun 7 halaman buku (satu per judul yang terekam verbatim), bukan 3 — supaya setiap judul yang tampil di bookshelf punya tautan "+ Book details" yang berfungsi dan tidak ada tautan mati. Keempat halaman tambahan itu memakai template yang sama persis dengan penanda "[description and price not captured verbatim]". Bila parent menginginkan ketat 2–3 halaman, hapus 4 halaman buku tambahan dan putuskan tautan detail keempat judul itu.
- Halaman cart.html dibangun minimal (judul "Cart (0)" + penanda isi tidak teramati) supaya tautan "Cart (0)" di header berfungsi; isi keranjang/checkout tidak diamati. Halaman /faq ada tapi tidak ditautkan dari mana pun di replika — tidak ada lokasi tautan FAQ yang terekam dalam observasi.
- Microsite /boom tidak dibangun (hanya tercatat sebagai tautan, sesuai Fase 0).

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: tiga zona — kiri "Bramble & Oak Collective" + "Cart (0)", tengah "United States (ID)", kanan "Library" + "Theme: Morning / Noon / Night" (Morning terpilih).
- Hero: marquee judul buku berjalan di atas scene (tidak dibekukan); strip bawah "OPEN BOOK [+] VIEW DETAILS [+]"; tombol pill "+ Book details" dan "+ Open book"; cover buku terpilih tampil besar dan diagonal; buku terpilih default "The Craft of Patient Invention" (buku depan di capture SiteInspire).
- Multimedia: judul "Multimedia", tab "Films" / "Digital" / "Podcasts" yang mengubah isi grid.
- Featured: label "[ NEW & FEATURED ]", buku "Unspoken".
- Library overlay: fullscreen, dibuka dari header "Library", berisi buku/film/podcast masing-masing dengan kontrol play; entri audiobook membawa tombol "Play".
- Footer: field email "Get Updates", tautan "Library", catatan "Published by Bramble & Oak Collective".
- Keyboard shortcuts: "B" → bookshelf, "M" → multimedia, "Esc" → home (dan menutup overlay bila terbuka).
- Theme switcher mengubah lighting/sky scene (Morning default).
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, headline hero berupa kalimat, form kontak, kotak pencarian, form login, popup, banner cookie, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Tidak ada teks yang diparafrase, tidak ada harga yang dikarang (tidak ada harga sama sekali di replika — sesuai observasi), tidak ada judul buku yang dikarang.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 (judul buku 6–21, isi halaman buku, kartu Multimedia, deskripsi "Unspoken", isi katalog Library, tampilan Noon/Night, URL footer, tombol tutup overlay, tombol "Get Updates", perilaku header saat scroll, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: harga dan cart adalah satu-satunya elemen dinamis menurut Fase 0; di replika "Cart (0)" adalah snapshot 22 Nov 2026 dan TIDAK ADA harga yang terekam — bukan live.
- Foto/gambar berhak cipta (cover buku, gambar film) tidak disalin mentah — replika memakai pengganti gradien/siluet dan mencatatnya sebagai perbedaan (item 1, 3, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Perbandingan berdampingan live tidak dilakukan pada pass ini (item 15).
