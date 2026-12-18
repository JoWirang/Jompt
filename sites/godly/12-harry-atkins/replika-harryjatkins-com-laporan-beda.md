# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Press West
# URL: https://cinderpresswest.example
# JENIS SITUS: Portofolio (portfolio, multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 19 (7 gerakan terverifikasi, 2 belum teramati, 1 TIDAK terverifikasi — hover-reveal KIRUHO; Dark mode terverifikasi instan, Text mode/Monochrome tidak teramati).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/12-harry-atkins/cinderpresswest-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-cinderpresswest-com-spesifikasi.md) dan berkas observasi
# (design-prompts/gallery-research-2-2026-11-22.md Section 1 + gallery-fase-0-batch2-2026-11-22.md
# Section 12), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 10.795 byte), information.html (3.774 byte),
  kiruho.html (4.559 byte), gunnar-vellberg.html (4.150 byte)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (26 nama proyek + tipe + nomor 26→01, "KIRUHO", "Gunnar Vellberg",
  "Galería Morén", "Novelette Film Festival", "SkinSystem", "QR Type",
  "Nils-Ottos Konsthall", "Text mode ( N )", "Dark mode ( N )",
  "Monochrome ( Y )", "1919x998", "Designed by", "© 2026", "Independent",
  "Information", "Projects"). Jumlah kartu di index.html: 26, nomor 26→01 berurutan.
- Yang paling merusak kemiripan: sebagian besar screenshot proyek tidak dimuat saat
  observasi sehingga replika memakai blok warna pengganti, dan halaman Information
  serta isi halaman proyek tidak pernah dibuka sehingga tidak bisa direplikasi isinya.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Main — grid proyek | Screenshot proyek asli di tiap kartu (foto/screenshot karya) | Semua 26 kartu memakai blok warna datar pengganti (abu-biru redup, abu, merah terang, biru teal, bergiliran) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa screenshot asli — foto berhak cipta tidak bisa disalin mentah, dan sebagian besar gambar bahkan tidak dimuat saat observasi. Perbaikan terbaik: observasi ulang saat gambar berhasil dimuat, lalu ganti blok dengan pengganti paling mirip per proyek, dan catat tetap sebagai perbedaan | High |
| 2 | Information | Seluruh halaman | Halaman Information dengan isi (the gallery menyebut "an understated personal introduction") | Hanya header/footer yang sama + penanda "[Information page content not captured verbatim…]" — tidak ada isi | Buka halaman /information di situs asli dan salin seluruh isinya verbatim, lalu bangun ulang halaman ini | Critical |
| 3 | Proyek individual | Seluruh halaman (24 dari 26) | 26 halaman proyek; hanya KIRUHO dan Gunnar Vellberg yang dibangun di replika | 24 halaman proyek (TwoBench s.d. Novelette Film Festival) tidak dibangun; kartunya di homepage bukan tautan | Observasi tiap halaman proyek, salin isinya verbatim, lalu bangun 24 halaman sisanya | High |
| 4 | Proyek individual | KIRUHO, Gunnar Vellberg | Halaman proyek lengkap (deskripsi, gambar, hasil — tidak teramati) | Hanya nama, tipe, nomor + blok gambar pengganti + penanda isi belum teramati | Observasi halaman /projects/kiruho dan halaman Gunnar Vellberg, salin isinya verbatim, lalu lengkapi kedua halaman | High |
| 5 | Homepage | Header — toggle Text mode / Dark mode | Tombol "Text mode ( N )" dan "Dark mode ( N )" dengan perilaku klik yang tidak diketahui | Kedua tombol tampil tetapi inert (klik tidak mengubah apa pun) | Uji kedua toggle di situs asli (apa yang berubah saat diklik) lalu implementasikan perilaku yang teramati | Medium |
| 6 | Homepage | Header — toggle Monochrome | Mengklik "Monochrome" mengubah toggle menjadi "( Y )" dan preview menjadi greyscale; arti huruf dalam kurung (shortcut vs status) tidak diisolasi; keadaan default saat pertama dimuat tidak diisolasi | Replika memakai default Monochrome ( Y ) aktif sesuai daftar header, klik mengubah ke "( N )" dan mengembalikan warna | Verifikasi di situs asli: keadaan default saat pertama dimuat, dan apakah "( Y )" berarti shortcut tombol Y atau status aktif; samakan dengan hasil verifikasi | Medium |
| 7 | Homepage | Grid proyek — warna blok | Blok preview berwarna abu-biru redup, abu, merah terang, biru teal (palet umum; warna per proyek tidak dicatat) | Warna tiap kartu ditetapkan bergiliran dari palet itu — penetapan per kartu ini ASUMSI, bukan hasil observasi | Amati warna blok tiap kartu di situs asli (saat gambar belum dimuat) dan samakan penetapannya | Medium |
| 8 | Homepage | Grid proyek — hover | Hover kartu KIRUHO menampilkan screenshot asli (foto gelap dengan seseorang) | Hover KIRUHO menampilkan siluet SVG orang di atas latar gelap (pengganti, bukan foto asli) | Ganti siluet dengan foto pengganti paling mirip yang berlisensi bebas; catat tetap sebagai perbedaan karena gunakan mockup atau gambar generated sebagai pengganti foto
| 9 | Homepage | Grid proyek — hover kartu lain | Hover pada 25 kartu lain tidak diuji | Hanya kartu KIRUHO yang punya efek hover-reveal; kartu lain tidak punya efek hover | Uji hover tiap kartu di situs asli; bila semuanya menampilkan screenshot saat hover, tambahkan efek yang sama (dengan stand-in) | Low |
| 10 | Semua halaman | Tipografi | Sans-serif polos sangat besar (monogram + nama proyek) dan kecil abu muda (tipe + nomor); tidak ada nama font yang dipublikasikan | Font sistem (neutral grotesque/system sans + sans-serif) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Semua halaman | Footer — tautan "Designed by / QX—B" | Tautan "Designed by / QX—B" (href tidak terverifikasi) | Tautan memakai href "#" (placeholder) | Verifikasi href tautan di situs asli, lalu samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: monogram raksasa "H" (kiri) / "A" (kanan), "Cinder Press West" + "Independent" / "Developer" bertumpuk di kiri, tautan tengah "Information" dan "Projects", toggle "Text mode ( N )", "Dark mode ( N )", "Monochrome ( Y )" di kanan, readout viewport/OS live (mis. "1919x998 / Linux").
- Grid proyek: 4 kolom, 26 kartu, nama + tipe + nomor dua digit di bawah tiap gambar, urutan terbalik 26→01 persis seperti observasi, termasuk "Galería Morén" (dengan aksen) dan "Nils-Ottos Konsthall".
- Toggle Monochrome: klik mengubah toggle menjadi "( Y )" dan preview menjadi greyscale (abu/hitam/putih); klik lagi mengembalikan warna.
- Hover KIRUHO: mengarahkan kursor menampilkan gambar gelap dengan seseorang di dalam blok warna (sebagai stand-in siluet).
- Footer: garis hairline, "© 2026" di kiri, "Designed by / QX—B" di tengah.
- Arsitektur multi-page dipertahankan: homepage + Information + 2 halaman proyek (bukan satu halaman panjang).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, tombol CTA, popup, banner cookie, newsletter, login, keranjang, filter/sort/search, pagination, video player, pengalih bahasa, atau jam live.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 12 (isi Information, isi 26 halaman proyek, perilaku Text/Dark mode, keadaan default Monochrome, warna blok per kartu, hover kartu lain, href footer).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: readout viewport/OS adalah live di situs asli; di replika dibangun sebagai readout live juga (nilai contoh saat observasi: "1919x998 / Linux").
- Foto/screenshot proyek berhak cipta tidak disalin mentah — replika memakai stand-in (blok warna/siluet) dan mencatatnya sebagai perbedaan (item 1, 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat di sini, bukan ditebak; replika hanya punya fallback responsif dasar (grid 2 kolom ≤900 px, 1 kolom ≤520 px) yang merupakan asumsi, bukan hasil observasi.
