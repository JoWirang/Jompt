# LAPORAN PERBEDAAN — Replika vs Situs Asli: Oakhaven Studio One
# URL: https://oakhavenstudioone.example
# JENIS SITUS: Lain-lain — yayasan / arsip seniman & situs museum (dengan toko buku kecil)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 10 (carousel News dan Exhibitions terverifikasi live bergeser ~1 kartu per klik Next; overlay Menu fullscreen putih terverifikasi dengan daftar nav + artwork besar; scroll reveal, hover artwork, dan animasi load tidak tertangkap — masih BELUM TERAMATI; 10 gerakan terdokumentasi, 8 belum teramati).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/06-oakhaven-foundation/oakhavenstudioone/)
# terhadap dokumen spesifikasi Fase 2
# (replika-oakhavenstudioone-spesifikasi.md) dan berkas observasi
# (siteinspire-research-2026-11-22.md §6 dan siteinspire-fase-0-batch1-2026-11-22.md §06),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), art/highlights.html, oakhavens/biography.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("We exist to open eyes.", keempat caption karya hero, "View works of art by Jonas & Annika Oakhaven",
  kedua fragmen biografi yang terpotong, 6 dari 7 judul berita yang tercatat, ketiga pameran
  beserta tanggalnya, keenam buku, kesembilan kolaborator, ketiga residensi, "Follow/",
  "© 2026 The Jonas and Annika Oakhaven Foundation. All rights reserved.").
- Yang paling merusak kemiripan: karya seni asli diganti stand-in SVG bidang warna/geometri
  (tidak bisa disalin mentah — berhak cipta), dan sebagian besar isi situs tidak terekam
  verbatim dalam observasi (7 dari 14 cerita News, teks biografi lengkap, isi overlay
  Menu/Search, dan hampir semua sub-halaman di luar Highlights/Biography).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Art | Karya asli: Study for Tribute to the Square: Lone Light, 1962 (kotak kuning); Red Wander I, 1969; Wallhanging, 1925; Structural Cluster F-32 Perion, 1954 | Keempat karya diganti stand-in SVG (kotak kuning bersarang; garis meander merah; strip tenun kuning/hijau/abu; konstruksi garis geometris abu) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa karya asli — karya berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan reproduksi berlisensi bila tersedia, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | News — carousel | Carousel 14 cerita, Agustus 2026 kembali ke Mei 2022 | 7 slide berisi judul/tanggal yang tercatat; 7 slide berisi penanda "[Story N of 14 — title not recorded in observation]" (bukan judul) | Observasi ulang halaman News (/news) dan salin ke-14 judul + tanggal verbatim, lalu ganti penanda. Jangan mengarang judul | High |
| 3 | Homepage | News — cerita Avenue Atelier | Cerita kolaborasi silkscreen Avenue Atelier (May 2026) dengan judul persisnya | Slide memakai deskripsi "Avenue Atelier silkscreen collaboration" + penanda bahwa judul persis tidak tercatat | Observasi ulang dan ganti dengan judul persis | High |
| 4 | The Oakhavens/Biography | Biography | Teks biografi lengkap Oakhaven Studio One dan Oakhaven Studio One | Hanya fragmen pembuka yang terpotong ("widely considered to be the foremost textile designer of the 20th century…", "one of the foremost art teachers of the…") + penanda bahwa teks lengkap tidak tercatat | Observasi ulang halaman Biography dan salin teks lengkap verbatim | High |
| 5 | Art/Highlights | Highlights | Daftar karya highlight individual (isi tidak tercatat di observasi) | Hanya "View works of art by Jonas & Annika Oakhaven" + 11 tautan kategori + penanda bahwa karya individual tidak tercatat | Observasi ulang halaman Highlights dan catat karya-karyanya verbatim | High |
| 6 | Semua halaman | Menu overlay | Overlay Menu berisi 6 grup + sub-halaman + indeks Narratives (urutan dan URL persis tidak tercatat) | Overlay berisi grup/sub-halaman sesuai Fase 0; hanya Biography, Highlights, dan Bookstore yang bertautan ke halaman nyata — sisanya tautan "#" (placeholder) | Observasi ulang overlay Menu, catat urutan persis dan URL tiap item, lalu perbaiki tautan | Medium |
| 7 | Semua halaman | Search overlay | Search membuka sebagai overlay (isi tidak tercatat) | Overlay dengan satu field search tanpa placeholder dan tanpa hasil | Observasi ulang overlay search (placeholder, perilaku hasil) dan samakan | Medium |
| 8 | Semua halaman | Sub-halaman lain | Sub-halaman Bibliography, Chronology, Teaching, Public Collections, Exhibitions, Workshops, Archives, Catalogues Raisonnés, For Collectors, Rights, Residencies, Contact, Videos, Press, Narratives, News | Tidak dibangun — hanya tercantum sebagai item menu/footer bertautan "#" | Observasi tiap sub-halaman dan bangun halaman yang isinya tercatat; jangan membangun halaman dari karangan | Medium |
| 9 | Homepage | Bookstore | Carousel 6 buku; harga dan tautan beli tidak tercatat | Carousel 6 buku dengan judul + nama penulis yang tercatat; tanpa harga dan tanpa tautan beli | Observasi ulang Bookstore (https://oakhavenstudioone.example) untuk harga/tautan beli dan alur pembelian | Medium |
| 10 | Homepage | Exhibitions, Bookstore, Oakhaven Studio One by Design, Residencies — kontrol carousel | News terkonfirmasi punya kontrol Previous / Next slide; kontrol carousel lain tidak terinci secara eksplisit di research (daftar komponen menyebut carousel-carousel itu punya kontrol Previous/Next) | Semua carousel memakai tombol "Previous" / "Next slide" (satu slide per tampilan, wrap-around) | Verifikasi kontrol persis tiap carousel di situs asli (teks tombol, jumlah slide per tampilan) dan samakan | Medium |
| 11 | Homepage | Newsletter | Dua form (section + footer): field email + Submit; label/placeholder dan pesan setelah submit tidak tercatat | Dua form dengan field email tanpa placeholder + Submit; submit dicegah (tidak mengirim ke mana-mana) | Observasi label/placeholder dan perilaku setelah submit, lalu samakan | Low |
| 12 | Semua halaman | Tipografi & warna | Serif halus + sans kecil polos; ground putih, teks near-black, warna dari karya; TIDAK ADA hex atau nama font yang dipublikasikan | Serif generic serif + sans generic sans/generic sans sistem; warna memakai deskripsi kata-kata dari research (kuning Oakhaven Studio One ~#f2c200 hanya dipakai di stand-in SVG, bukan diklaim sebagai nilai stylesheet) | Bila nama font/hex teridentifikasi dari sumber tepercaya, ganti dengan yang benar; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: padding mengecil, hero mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark serif "Oakhaven Studio One" kiri; tombol search bundar dan tombol "Menu" bundar kanan; tanpa navigasi atas yang terlihat; navigasi dan search membuka sebagai overlay.
- Hero: "We exist to open eyes." + "→ Learn more", galeri horizontal empat karya dengan caption verbatim (nama seniman, judul, tahun), bisa di-scroll horizontal.
- Art: "View works of art by Jonas & Annika Oakhaven" + 11 tautan kategori dalam urutan yang tercatat (Textiles, Architecture, Design, Drawings, Leaf Studies, Glass, Jewelry, Photographs, Wallhangings, Weavings, Paintings).
- The Oakhavens: dua biografi dengan fragmen pembuka yang terpotong — dibiarkan terpotong, tidak dilengkapi ("widely considered to be the foremost textile designer of the 20th century…", "one of the foremost art teachers of the…"), masing-masing dengan "Learn more".
- News: carousel dengan kontrol "Previous" / "Next slide", 14 slide (7 tercatat + 7 penanda jujur), "View all stories".
- Newsletter: "Sign up for our newsletter for updates on events, exhibitions and more", field email + Submit, tautan Facebook dan Instagram.
- Exhibitions: tiga pameran dengan nama, tempat, dan tanggal verbatim (9 Apr 2026–10 Jan 2027; 18 Jul 2026–31 Jan 2027; 10 Sep 2026–8 Jan 2027), "View all".
- Bookstore: "There are numerous books by and about Jonas and Annika Oakhaven." + carousel enam buku dengan judul dan penulis yang tercatat.
- Who we are: kedua kalimat terpotong dibiarkan terpotong ("…we serve as a…", "…we house art, archives, and a l…") + "Learn more".
- Oakhaven Studio One by Design: "Our licensed collaborators include some of the world's most innovative brands." + carousel sembilan kolaborator dengan detail yang tercatat (ceramic tiles "Tribute to the Square", four silkscreen prints, eight posters, six limited-edition scarves, upholstery and wallpaper).
- Learning: "We adhere to the Oakhavens' belief that artistic creation should be a matter of search rather than re-search." + Workshops (short educational videos on colour, weaving and more) + Residencies (Bellbrook, Eastmere; Carrick Moor, Westisle; Thread, Sinara, Sahelia).
- Our Mission: Authentication (fragmen terpotong dibiarkan terpotong), Archives, Bookstore — masing-masing dengan "Learn more".
- Footer: field email newsletter kedua + Submit, "Follow/" (Fb, Ig, Tw), tautan (The Oakhavens, Works of Art, Foundation, Contact, Bookstore, Rights), "© 2026 The Jonas and Annika Oakhaven Foundation. All rights reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada navigasi atas yang terlihat, tidak ada popup, banner cookie, login/paywall, harga di homepage, pengalih bahasa, toggle gelap/terang, video player di homepage, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 10, 11, 13 (isi News lengkap, teks biografi lengkap, karya Highlights, isi overlay Menu/Search, Bookstore, kontrol carousel, newsletter, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tanggal pameran dan tanggal berita adalah snapshot saat observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG bidang warna/geometri dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Sub-halaman di luar Highlights dan Biography tidak dibangun karena isinya sama sekali tidak tercatat — tautannya adalah placeholder "#" di overlay Menu, bukan halaman karangan.
