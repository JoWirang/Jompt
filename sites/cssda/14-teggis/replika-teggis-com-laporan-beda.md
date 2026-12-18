# LAPORAN PERBEDAAN — Replika vs Situs Asli: PixelDrift Collective
# URL: https://pixeldriftcollective.example
# JENIS SITUS: TIDAK DITENTUKAN (situs live tidak dimuat saat Fase 0 — lihat item 1)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live the test browser (situs dimuat <10 detik; navigasi keyboard W/S + A/D; TIDAK ADA scroll) — 15 gerakan: 9 terverifikasi, 4 belum teramati, 2 klaim lama dibantah (loading macet; scroll/drag). Build HTML tidak diubah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/14-pixeldrift/pixeldrift/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-pixeldrift-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md §4 dan cssda-fase-0-batch2-2026-11-22.md §14),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# situs live TIDAK PERNAH dimuat selama observasi, jadi perbandingan live memang tidak
# mungkin dilakukan (item 1). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: pixeldrift/index.html (7,7 KB, satu halaman, self-contained, inline CSS+JS — tanpa JS yang berjalan; tidak ada perilaku yang perlu di-JS-kan karena tidak ada interaksi yang teramati live).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Loading is taking longer than usual. The bay is on its way — please stay.",
  "PixelDrift Collective", "DIVE INTO OUR WORLDS", "START HERE",
  "SCROLL / DRAG TO SAIL", dan kutipan Design Gallery "About" lengkap).
- Yang paling merusak kemiripan: situs live TIDAK PERNAH dimuat — replika tidak bisa
  disebut terverifikasi terhadap situs asli. Tampilan yang dimaksud (laut malam + galleon)
  hanya diketahui dari Design Gallery capture, dan galleon/laut di replika adalah stand-in
  SVG/gradien, bukan WebGL archipelago asli.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Seluruh situs | Situs live TIDAK DIMUAT saat Fase 0 (macet di loading screen hitam, reload + tunggu ~40 detik) dan TIDAK PERNAH meninggalkan loading screen saat Fase 1 (ditunggu 15+ detik, reload sekali, dicek ulang ~6 menit kemudian — tetap sama). Jenis situs dan peta situs TIDAK DITENTUKAN. | Replika dibangun HANYA dari loading screen yang teramati + tampilan yang dimaksud per Design Gallery capture. Tidak ada verifikasi live atas apa pun di luar loading screen. | Re-check live: buka https://pixeldriftcollective.example di browser normal sampai archipelago WebGL dimuat; tentukan jenis situs dan peta situs; catat semua section, teks verbatim, menu, dan footer; lalu revisi spesifikasi dan replika. Sampai itu dilakukan, replika ini TIDAK BOLEH disebut terverifikasi. | Critical |
| 2 | Homepage | Tampilan yang dimaksud | WebGL archipelago asli: laut malam, pulau, galleon yang dikemudikan (scroll/drag) — tidak pernah tampil di browser ini, jadi bentuk persisnya tidak diketahui | Laut malam + galleon diganti stand-in SVG/gradien statis (siluet pulau, galleon dengan layar putih, garis gelombang), dengan label jelas "INTENDED VIEW — PER Design Gallery CAPTURE, NOT LIVE OBSERVATION" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi live (item 1). Setelah situs berhasil dimuat, bangun ulang tampilan ini dari observasi live — termasuk apakah itu WebGL interaktif atau bukan | Critical |
| 3 | Homepage | Tampilan yang dimaksud — interaksi | Model interaksi yang dimaksud (per Design Gallery "About"): "steer a galleon across a WebGL archipelago" — scroll/drag untuk berlayar | Replika: tampilan yang dimaksud statis; scroll hanya berpindah dari loading screen ke tampilan yang dimaksud (bukan mengemudikan galleon). Tidak ada interaksi galleon. | Observasi live (item 1): catat perilaku scroll/drag yang sebenarnya — arah, kecepatan, transisi antar pulau, isi tiap pulau — lalu bangun model interaksi persisnya. Jangan menebak perilaku ini. | High |
| 4 | Homepage | Tampilan yang dimaksud — teks & posisi | Posisi, ukuran, dan susunan persis "PixelDrift Collective" (kiri atas), "DIVE INTO OUR WORLDS" (hero), "START HERE" dan "SCROLL / DRAG TO SAIL" tidak terverifikasi live — hanya diketahui dari Design Gallery capture | Replika menempatkan: judul kiri atas, hero kiri bawah, "START HERE" kanan bawah, "SCROLL / DRAG TO SAIL" tengah bawah — susunan ini mengikuti deskripsi Design Gallery capture, tetapi posisi/ukuran persisnya adalah interpretasi, bukan fakta live | Observasi live (item 1): ukur posisi dan ukuran tiap teks dari tampilan yang sudah dimuat, lalu samakan | High |
| 5 | Homepage | Tampilan yang dimaksud — warna & tipografi | Warna dan tipografi yang dimaksud hanya diketahui dari deskripsi Design Gallery capture (laut malam teal/biru-hijau gelap, pulau gelap, layar putih, tipe putih hangat/kuning; sans besar bold agak condensed; label mono-style kecil) | Replika memakai hex perkiraan dari spesifikasi (laut ~#0B2E33–#0E3A40, pulau ~#06181C, tipe ~#F5EFE0; sans bold condensed + mono) | Observasi live (item 1): ambil hex dan nama/berat font dari tampilan yang sudah dimuat, lalu samakan | Medium |
| 6 | Homepage | Loading screen — perilaku garis progress | Garis progress terisi penuh dan tetap di sana; tidak ada scene, navigasi, atau interaksi yang mungkin | Replika: garis progress putih penuh (lebar 100%) yang statis, tidak beranimasi, tidak bertransisi ke scene — sesuai observasi live | Sudah sesuai — tidak ada perbaikan. (Catatan: kecepatan pengisian garis saat load tidak tercatat di observasi, jadi replika menampilkannya sudah penuh, seperti keadaan akhir yang teramati.) | — |
| 7 | Homepage | Loading screen — pesan | Pesan loading kecil abu-abu sans polos: "Loading is taking longer than usual. The bay is on its way — please stay." | Pesan yang sama, verbatim, abu-abu ~#8A8A8A, sans 13px, di bawah garis progress | Sudah sesuai — tidak ada perbaikan | — |
| 8 | Homepage | Responsif | Layout tablet/mobile BELUM TERVERIFIKASI — situs tidak pernah dimuat di ukuran apa pun | Replika punya fallback responsif dasar (media query ≤640px: judul/hero/prompt digeser ke padding 20px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile setelah berhasil dimuat, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Homepage | Tipografi | Tidak ada nama font yang dipublikasikan; pesan loading hanya "sans polos" | Font sistem (Archivo/neo-grotesque sans/sans-serif + ui-monospace) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya setelah situs dimuat, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Homepage | Warna | Hex adalah perkiraan visual | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Homepage | Halaman lain / konten proyek | TIDAK DIKETAHUI — tidak ada section, proyek, copy, menu, atau footer yang terverifikasi live | Replika TIDAK membangun halaman proyek/navigasi apa pun — sesuai aturan keras (jangan mengarang peta situs, menu, atau konten proyek) | Observasi live (item 1): tentukan peta situs, lalu bangun halaman-halaman yang terverifikasi | High |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loading screen: layar hitam penuh, garis progress putih tipis melintang di tengah (terisi penuh dan tetap), pesan "Loading is taking longer than usual. The bay is on its way — please stay." kecil abu-abu sans polos di bawah garis. Tanpa navigasi, hero, logo yang terbaca, tombol, persen angka, spinner, atau teks lain.
- Tampilan yang dimaksud: keempat string teks verbatim ada ("PixelDrift Collective", "DIVE INTO OUR WORLDS", "START HERE", "SCROLL / DRAG TO SAIL"), laut malam teal gelap, pulau gelap bersiluet, galleon dengan layar putih di tengah, dan label jelas bahwa bagian ini berasal dari Design Gallery capture — bukan observasi live.
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman proyek, menu, form, popup, banner cookie, newsletter, login, keranjang, harga, atau tombol tambahan yang dikarang.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini — dan TIDAK BISA dilakukan sampai situs live berhasil dimuat (item 1). Lakukan sebelum menyatakan replika final.
13. Observasi ulang live untuk menutup item 1, 2, 3, 4, 5, 8, 11 (muat situs, tentukan jenis/peta situs, catat section + teks verbatim + interaksi galleon + warna/font + layout tablet/mobile).

## Batasan yang jujur
- Situs live tidak dimuat sehingga replika tidak bisa disebut terverifikasi; perlu re-check live sebelum bisa disebut terverifikasi (item 1, Critical).
- Isi di balik login/paywall: tidak diketahui — tidak ada yang bisa dinyatakan; bukan "tidak ada".
- Data live: tidak ada yang teramati; tidak ada snapshot yang bisa dicatat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG/gradien dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
- Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan sebagai produk lain.
