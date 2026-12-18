# LAPORAN PERBEDAAN — Replika vs Screen Asli: KinetixOps 83 AI (Web Homepage)
# URL Mobbin: https://kinetixops83.example
# URL live: https://kinetixops83.example
# JENIS SITUS: SATU SCREEN aplikasi web (bukan website penuh)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/20-krea-ai/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-krea-ai-spesifikasi.md), research Fase 1
# (~/workspace/design-prompts/mobbin-research-2-2026-11-22.md §10), dan berkas Fase 0
# (~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md §20), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs capture Mobbin / situs live dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu file self-contained, SATU screen)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("benevolentnimblebat", "WAN 2.2", "Try WAN 2.2", "Open Sour…", "FLUX.1 KinetixOps 83",
  "We're making the weights to our FLUX.1 KinetixOps 83 model open-source.",
  "Generate complex images with the brand new and powerful WAN 2.2 model.",
  "Show all", "Generate images with custom styles in Flux and Ideogram.",
  "Upscale and enhance images and videos up to 22K.", "Teach KinetixOps 83 to replicate your
  style, products, or characters.", "Gallery", "Legal", "Pricing").
- Yang paling merusak kemiripan: foto hero asli (triptych) diganti stand-in
  gradien/siluet (berhak cipta, tidak bisa disalin mentah), dan gerak carousel
  tidak terverifikasi dari capture statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Carousel hero — kartu 1 | Foto triptych asli: close-up wajah, jalan pantai dengan turbin angin, pria bertato memakai headband | Stand-in gradien/siluet tiga panel (warna kulit, langit biru, pantai hijau) — bukan foto asli | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Carousel hero — kartu 2 | Foto/visual kartu FLUX.1 KinetixOps 83 (isi visual tidak tercatat detailnya di research) | Stand-in gradien gelap generik | Observasi ulang capture Mobbin untuk mendeskripsikan visual kartu 2, lalu ganti stand-in dengan pengganti yang sesuai | Medium |
| 3 | Screen | Carousel hero | Gerak carousel (auto-play atau manual) tidak terverifikasi — static screenshot | Panah "< >" menggeser tampilan antar dua kartu yang teramati; dot tampil statis; tidak ada auto-play | Verifikasi gerak carousel dari sumber lain (rekaman/live); bila auto-play, samakan ritmenya; bila manual saja, perilaku sekarang sudah sesuai | Medium |
| 4 | Screen | Carousel hero | Isi slide 3–11 (dari total 11 dot) tidak teramati | Hanya 2 kartu yang dibangun (yang teramati); dot 3–11 tidak punya slide | Observasi ulang untuk mencatat isi slide 3–11; sampai ada datanya, jangan dikarang — kekurangan ini sengaja, bukan kesalahan | Medium |
| 5 | Screen | Bar atas — avatar | Avatar pengguna gradien (warna gradien persis tidak tercatat) | Gradien generik (ungu–biru–oranye) sebagai pendekatan | Verifikasi warna gradien avatar dari capture dan samakan | Low |
| 6 | Screen | Generate — ikon tool | Warna ikon Image, Video Lipsync, dan Train tidak tercatat di research | Ketiganya memakai ikon hitam netral | Verifikasi warna ikon ketiganya dari capture dan samakan | Low |
| 7 | Screen | Tipografi | Sans-serif bold; tidak ada nama font yang dipublikasikan (Mobbin tidak mempublikasikan hex/nama font) | Font sistem (Helvetica/Arial/sans-serif) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 8 | Screen | Warna | Hex adalah perkiraan visual dari capture | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 9 | Screen | Semua kontrol | Perilaku klik (nav pill, "Try WAN 2.2", pill "Open", "Show all", "Gallery", "Support", bel, ikon matahari, avatar, "Legal", "Pricing") tidak terverifikasi | Semua kontrol tampil tanpa tujuan (tidak mengarah ke halaman lain); panah carousel hanya menggeser dua kartu teramati | Verifikasi tujuan tiap kontrol dari situs live/capture; tambahkan hanya yang terverifikasi | Low |
| 10 | Screen | Responsif | Layout tablet/mobile tidak teramati | Replika dibangun untuk desktop landscape saja; tidak ada layout tablet/mobile | Amati screen asli di viewport tablet dan mobile, lalu bangun layout persisnya; jangan ditebak | Low |
| 11 | Screen | Bawah — Gallery | Konten Gallery di bawah heading tidak terlihat di capture | Heading "Gallery" saja, tanpa konten di bawahnya | Observasi ulang capture Mobbin: bila konten Gallery terlihat di area yang lebih rendah, tambahkan sesuai catatan; bila tetap tidak terlihat, biarkan kosong | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar atas: logo KinetixOps 83 hitam, username "benevolentnimblebat" + avatar gradien + chevron di kiri; nav pill mengambang di tengah (Home aktif putih, ikon gambar, video, tongkat, pena, "A", folder); kanan "Gallery", "Support", bel, ikon matahari (dark-mode), avatar gradien.
- Carousel hero: kartu 1 dengan label "NEW IMAGE MODEL", judul "WAN 2.2", sub-judul "WAN 2.2 Image generation", deskripsi verbatim lengkap, tombol pill putih "Try WAN 2.2"; kartu 2 sebagian terlihat di kanan dengan label "OPEN SOURCE MODEL", judul terpotong "Open Sour…" (tidak dilengkapi), sub-judul "FLUX.1 KinetixOps 83", deskripsi verbatim lengkap.
- Indikator carousel: 11 dot (pertama gelap/aktif) + panah "< >" di kanan.
- Section "Generate": heading "Generate" + "Show all" biru di kanan; grid 4 × 2 baris tool dengan ikon, nama bold, badge "New" biru hanya pada Image, Enhancer, Edit, Video Lipsync, Motion Transfer, deskripsi dua baris verbatim, dan pill abu-abu "Open" di tiap baris.
- Bawah: heading "Gallery" dengan tautan "Legal" dan "Pricing" di kanan bawah.
- Latar putih, teks hitam — replika meniru capture Mobbin yang TERANG, bukan situs live yang gelap.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kotak pencarian, popup, banner cookie, newsletter, keranjang, checkout, harga jual, filter/sort/search, video player, pengalih bahasa, sidebar kiri, tombol "Sign up" / "Claim offer" / "See plans", dan tidak ada konten di bawah heading "Gallery".

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs capture Mobbin / situs live dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 9, 10, 11 (visual kartu 2, gerak carousel, isi slide 3–11, warna avatar dan ikon, tujuan kontrol, layout tablet/mobile, konten Gallery).

## Batasan yang jujur
- Ini SATU SCREEN dari Mobbin, bukan website penuh — replika hanya satu screen; halaman di balik tautan (Gallery, Support, Legal, Pricing, tiap tool) tidak dibangun karena tidak diamati.
- Perbandingan berdampingan live TIDAK dilakukan pada pass ini.
- Data adalah snapshot 22 Nov 2026 — katalog live kinetixops83.example sudah lebih baru (KinetixOps 83 3 / Seedance 2.5 memimpin halaman live; WAN 2.2 adalah hero capture Mobbin) dan situs live tampil dalam dark mode; replika sengaja meniru capture Mobbin (terang), bukan situs live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1 dan 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
