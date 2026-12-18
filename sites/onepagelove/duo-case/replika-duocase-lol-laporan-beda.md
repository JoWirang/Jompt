# LAPORAN PERBEDAAN — Replika vs Situs Asli: ChronoBox 54
# URL: https://chronobox54.example
# JENIS SITUS: TIDAK TERVERIFIKASI SAAT FASE 0 — situs live tidak dapat dimuat (DNS gagal).
#   Kategori menurut halaman galeri One Page Love: Landing Page, Physical Product, Startup.
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live Chrome 23 Nov 2026 — 6 gerakan terverifikasi, 1 TIDAK terverifikasi (counter testimonial tidak maju mengikuti kutipan), 5 belum teramati; situs kini termuat (kegagalan DNS sebelumnya sudah hilang).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/19-duo-case/duocase/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-duocase-lol-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md, section "=== 9. ChronoBox 54 ===",
# dan ~/workspace/replika-website/onepagelove-fase-0-batch2-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK DILAKUKAN pada pass ini — DAN TIDAK MUNGKIN dilakukan:
# situs live tidak dapat dimuat saat Fase 0 (DNS gagal, "chronobox54.example's DNS address could not be
# found", sudah di-reload sekali). Verifikasi dilakukan dengan memeriksa file build terhadap
# spesifikasi + research file. Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: duocase/index.html (satu file, self-contained; satu halaman)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Two phones.One fold.", "One hinge.Two iPhones.", "Zero newtechnology.",
  "Double everything.Except your standards.", "Life-changing.For reasons nobody can explain.",
  "The future is expensive.This looks close enough.",
  "Independent parody concept. Not affiliated with or endorsed by Apple Inc.",
  "Two iPhones sold separately. Probably years ago.", "What allegedly happened:",
  "— Marcus T. — Recently promoted", "Our most advanced hinge ever.", "Multitasking",
  "Two apps. Actually two phones.", "INTRODUCING ChronoBox 54", "SCROLL TO OPEN",
  "Designed somewhere near Cupertino by", "Igorev Agency").
- Pengecekan negatif: TIDAK ADA spasi yang "diperbaiki" di mana pun — "Two phones. One fold.",
  "One hinge. Two iPhones.", "Zero new technology", "Double everything. Except",
  "Life-changing. For reasons", "The future is expensive. This" semuanya TIDAK MUNCUL.
- Yang paling merusak kemiripan: (1) situs live TIDAK PERNAH teramati — seluruh replika
  bersandar pada fakta halaman galeri, jadi kemiripan terhadap situs live yang sebenarnya
  tidak bisa dinilai; (2) render produk sinematik diganti bentuk ponsel CSS; (3) testimonial
  2–5 dan body copy "Our most advanced hinge ever." tidak diketahui isinya.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua | Semua | Situs live https://chronobox54.example | Situs live TIDAK DAPAT DIMUAT saat Fase 0 (DNS gagal); replika dibangun HANYA dari fakta halaman galeri One Page Love | TIDAK ADA perbaikan yang mungkin pada pass ini: coba muat ulang domain secara berkala; bila kembali bisa dimuat, lakukan observasi live Fase 0 + Fase 1 penuh dan revisi spesifikasi + replika | Critical |
| 2 | Hero, Scroll to open, Multitasking | Render produk | Render sinematik hitam dua smartphone + engsel; render case terlipat (tampak belakang); render dua layar ponsel biru | Bentuk ponsel CSS (persegi membulat, layar biru gelap, engsel batang) — bukan render sinematik | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — render berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan render/foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Testimonial | Carousel | Carousel 5 testimonial (1/5–5/5) dengan tombol Previous/Next | Hanya testimonial 1 yang berisi teks asli; posisi 2–5 menampilkan penanda "[Testimonial N — not captured in observation]" | Observasi ulang situs live dan salin testimonial 2–5 verbatim, lalu isi carousel. Jangan mengarang isinya | High |
| 4 | Hinge | "Our most advanced hinge ever." | Heading + body copy (body copy tidak terekam) | Heading + penanda "[Body copy not captured in observation …]" | Observasi ulang section ini dan salin body copy verbatim, lalu ganti penanda | High |
| 5 | Scroll to open | Sekuens lipatan | Case terlipat terbuka mengikuti scroll, progress pill kecil di bawah; detail animasi (sudut buka, durasi, frame) tidak terekam | Dua panel case berputar dari rotateY 72° (terlipat) ke 0° (terbuka) mengikuti progres scroll; progress pill terisi 0–100% | Amati sekuens lipatan di situs live (bila kembali termuat) dan samakan sudut/durasi/rasa gerakannya | Medium |
| 6 | Navigasi | Hamburger | Pill putih + hamburger ("Toggle navigation", collapsed); isi menu tidak terekam; hamburger tidak diklik | Hamburger tampil tapi tidak membuka apa pun (isi menu tidak diketahui — tidak dikarang) | Observasi ulang: klik hamburger, catat isi menu + perilakunya, lalu implementasikan | Medium |
| 7 | Hero | Tombol | "Order now" (putih) dan "See how it unfolds" (dark outline); tujuan keduanya tidak diverifikasi (tidak diklik; tidak ada harga) | "See how it unfolds" melakukan scroll ke sekuens lipatan (ASUMSI dari labelnya — tujuan persis tidak terverifikasi); "Order now" tanpa aksi | Verifikasi tujuan kedua tombol di situs live dan samakan; bila "Order now" membuka alur pemesanan, catat alurnya | Medium |
| 8 | Footer | Kredit | "Designed somewhere near Cupertino by" + "Igorev Agency" (tautan; href tidak terekam) | "Igorev Agency" memakai href "#" (tautan mati, seperti pola pilot untuk href yang tidak terverifikasi) | Verifikasi href tautan dan ganti "#" dengan URL aslinya | Low |
| 9 | Semua | Tipografi | Sans-serif heavy, sangat besar, rapat; galeri menyebut San Francisco | Font sistem (-apple-system/SF Pro Display/Helvetica/Arial) sebagai pendekatan, weight 800 untuk headline | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Semua | Warna | Hex adalah perkiraan visual dari deskripsi galeri (hitam, putih, abu-abu, biru gelap) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Semua | Responsif | Layout desktop/tablet/mobile TIDAK TERVERIFIKASI sama sekali (situs tidak dimuat) | Replika punya fallback responsif dasar (ponsel mengecil di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport desktop, tablet, dan mobile (bila kembali termuat), lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan — terhadap fakta galeri yang tercatat)
- Navigasi pill mengambang tengah atas: "ChronoBox 54" + ikon buku/engsel + hamburger ("Toggle navigation", collapsed).
- Hero: label "INTRODUCING ChronoBox 54", headline "Two phones.One fold." (spasi hilang dipertahankan), sub-teks "Turn two old iPhones into one new conversation starter. No trade-in. No upgrade. Just a very confident hinge.", tombol "Order now" (putih) + "See how it unfolds" (dark outline), footnote "Two iPhones sold separately. Probably years ago." — semua verbatim.
- "Scroll to open": label "SCROLL TO OPEN", case terlipat (tampak belakang) yang terbuka mengikuti scroll, progress pill kecil di bawah — model interaksi scroll-controlled dipertahankan (bukan autoplay, bukan carousel klik).
- Blok headline: "One hinge.Two iPhones.", "Zero newtechnology.", "Built different. From parts you already own.", "Double everything.Except your standards." — semua verbatim, spasi hilang dipertahankan.
- Kartu Multitasking: "Multitasking" / "Two apps. Actually two phones." + render dua layar biru berdampingan.
- Heading "Our most advanced hinge ever." — verbatim (body copy ditandai tidak terekam, bukan dikarang).
- Testimonial: "Life-changing.For reasons nobody can explain.", tombol "Previous testimonial" / "Next testimonial", indikator "1/5", "What allegedly happened:", kutipan Marcus T. lengkap + "— Marcus T. — Recently promoted" — verbatim; carousel BUKAN autoplay.
- Closing: "The future is expensive.This looks close enough." + "Independent parody concept. Not affiliated with or endorsed by Apple Inc." — verbatim.
- Footer: wordmark raksasa "ChronoBox 54" + "Designed somewhere near Cupertino by" + "Igorev Agency" — verbatim.
- Yang TIDAK ADA tetap tidak ada (menurut fakta galeri): tidak ada harga di halaman, tidak ada form, popup, banner cookie, newsletter, login, video player, peta, pagination, atau autoplay.

## Sisa pekerjaan verifikasi
12. VERIFIKASI LIVE MUSTAHIL pada pass ini — situs live tidak dapat dimuat (DNS gagal saat Fase 0). Sebelum menyatakan replika final: (a) coba muat ulang https://chronobox54.example (b) bila berhasil, lakukan perbandingan berdampingan LIVE (replika vs situs asli, scroll section demi section) dan observasi Fase 0 + Fase 1 penuh; (c) revisi spesifikasi dan replika dari hasil observasi live.
13. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8, 11 (testimonial 2–5, body copy hinge, detail animasi lipatan, isi menu hamburger, tujuan tombol, href Igorev Agency, layout responsif) — semuanya bergantung pada situs live yang kembali bisa dimuat.

## Batasan yang jujur
- Verifikasi live MUSTAHIL karena DNS gagal saat Fase 0 — ini adalah batasan terbesar replika ini. Replika ini adalah replika dari FAKTA GALERI, bukan replika terverifikasi dari situs live. Jangan klaim replika ini 1:1 terhadap situs live sebelum observasi live dilakukan.
- Isi di balik login/paywall: tidak dapat ditentukan — situs tidak dimuat.
- Data live: tidak ada data live yang terverifikasi (tidak ada harga di halaman; konsep parodi, bukan produk nyata).
- Foto/render berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
