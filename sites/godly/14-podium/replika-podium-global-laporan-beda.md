# LAPORAN PERBEDAAN — Replika vs Situs Asli: Rule & Space Two
# URL: https://rulespacetwo.example
# JENIS SITUS: Company profile / creative studio (sports creative studio)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 20 (23 Nov 2026) — 7 gerakan terverifikasi, 6 belum teramati/dibantah; loader ternyata mencapai 100% (~56 detik), membantah klaim lama 'tidak pernah 100%'.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/14-rulespacetwo/rulespacetwo-global/) terhadap dokumen
# spesifikasi Fase 2 (replika-rulespacetwo-global-spesifikasi.md) dan berkas observasi
# (gallery-research-2-2026-11-22.md Section 3 + gallery-fase-0-batch2-2026-11-22.md
# Section 14), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), work.html (daftar case study, 5 KB), about.html (3 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("NOT THE FINISH LINE", "Rule & Space Two GLOBAL 2025", "WEBSITE BY SANTA RIVA",
  "WE HELP SPORTS BRANDS TELL STORIES THROUGH FIELDWORK, NARRATIVE, AND CREATIVE RESEARCH, WITH DEEP PRODUCTION EXPERTISE.",
  "AVAILABLE WORLDWIDE", "BEHIND THE SCENES", "ATHLETES WE'VE WORKED WITH",
  "LIFE EDITION (LE)", "NOT QUITE GONE", "IT'S STEP ONE.", "©Rule & Space Two 2026",
  "LET'S BUILD YOUR VISION", "WORK WITH US", "SCROLL DOWN",
  "WE OFFER CREATIVE DIRECTION"). Kedelapan baris work list terkonfirmasi
  ("DEVIATE 2025 KOVA", "80 WINTERS 2025 AUBRIEL", "MILIMANI 2025 SALVERN",
  "NOT QUITE GONE 2026 LE PIGNON CYCLING CLUB", "WESTERN STATES 2025 SALVERN",
  "LIFE EDITION (LE) 2025 CIRRO", "SUMMER NIGHTS 2025 CIRRO",
  "JULES DU MARAIS 2026 JULES DU MARAIS") — judul/tahun/klien tampil sebagai elemen
  terpisah di tiap baris, dan bentuk gabungannya juga ada sebagai aria-label baris.
- Yang paling merusak kemiripan: semua foto/video stills asli diganti stand-in
  blok warna/gradien (tidak bisa disalin mentah — berhak cipta), dan isi halaman
  About tidak terekam dalam observasi sehingga about.html hanya berisi penanda jujur.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, stone section, work list, BEHIND THE SCENES | Foto asli full-colour: fragmen foto di dalam blob (termasuk kaus "SALVERN" dan lapangan), video stills di collage batu, still tiap baris work, strip BEHIND THE SCENES (kru kamera di dinding grafiti, monitor pepohonan, pelari di gua berlumut, tanah merah dan kamera) | Semua foto diganti stand-in blok warna/gradien (hijau lapangan, tanah merah, biru langit, abu-abu batu) dengan deskripsi isi foto sebagai aria-label/caption | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | About | Seluruh halaman | Isi halaman About (tidak terekam — tombol ABOUT tidak diklik saat observasi) | Hanya judul "ABOUT" + penanda "[About page content not captured verbatim in the 22 Nov 2026 observation — see spec section 12]" | Observasi ulang halaman About dan salin isinya verbatim, lalu isi halaman | High |
| 3 | Homepage + Work | Work list — tautan baris | Apakah tiap baris menaut ke halaman detail case study tidak terverifikasi; halaman detail case study tidak terekam | Baris di homepage dan work.html tampil sebagai teks + still, tanpa tautan ke halaman detail; halaman detail case study tidak dibangun | Observasi ulang: klik tiap baris, catat URL tujuan dan isi halaman detail, lalu bangun halaman detailnya | High |
| 4 | Semua halaman | Loader | Persentase naik dan TIDAK PERNAH terlihat mencapai 100% (Fase 1: 14% → 90% → 97%; Fase 0: 8% → 79%, masih loader setelah ~1 menit); hero baru bisa dipakai setelah scroll; cara loader akhirnya hilang tidak terverifikasi | Counter naik ke 97% lalu berhenti (tidak pernah 100%); overlay hilang saat pengguna scroll — sesuai "hero only became usable after scrolling" | Verifikasi cara loader asli akhirnya hilang (apakah memang hilang saat scroll, atau setelah timeout); samakan bila berbeda | Medium |
| 5 | Homepage | Hero blob / stone 3D | Batu 3D berubah sudut/posisi saat scroll; apakah blob/batu bisa di-drag atau reaktif terhadap pointer TIDAK DIUJI | Batu berubah sudut/posisi mengikuti scroll (scroll-driven); TIDAK ADA interaksi drag — sengaja tidak dikarang | Uji di situs asli apakah blob/batu draggable atau pointer-reactive; bila ya, tambahkan interaksi itu; bila tidak, sudah sesuai | Medium |
| 6 | Semua halaman | Header — perilaku scroll; nav paths | Path URL WORK/ABOUT/CONTACT tidak tampil di tampilan homepage; perilaku header saat scroll tidak terverifikasi | Header absolute di atas hero; WORK → work.html, ABOUT → about.html, CONTACT → anchor footer (#contact) — struktur sesuai arahan Fase 0, bukan path terverifikasi | Verifikasi path asli tiap tombol nav dan perilaku header saat scroll; samakan | Medium |
| 7 | Homepage | Footer — tombol COPIED | Tombol "COPIED" (email copy); alamat emailnya TIDAK tercatat dalam observasi | Tombol berlabel "COPIED" tampil di footer; TIDAK menyalin alamat apa pun (tidak ada alamat yang dikarang) | Cari alamat email asli (mis. dari halaman Contact atau struktur halaman) dan sambungkan fungsi salinnya; jangan mengarang alamat | Medium |
| 8 | Homepage | Video | Video adalah karya inti studio; halaman case diperkirakan dipimpin video (Fase 0). Tidak ada video player yang terverifikasi tampil di homepage — hanya "video stills" / "still image" yang teramati | TIDAK ADA pemutaran video yang dikarang — case-study pages adalah stand-in foto/teks | Observasi ulang halaman case study: catat apakah ada video, player seperti apa, dan durasi; bangun sesuai hasil observasi | Medium |
| 9 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar (media query ≤760 px: wordmark mengecil, baris work menumpuk, still jadi lebar penuh) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Semua halaman | Tipografi | Wordmark extra-bold distressed; display very heavy condensed all-caps; label kecil plain uppercase; tidak ada nama font yang dipublikasikan | Font sistem (system sans Narrow / neutral grotesque + system sans) dengan weight 900 dan scaleY — pendekatan, bukan font asli | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot (putih, hitam, abu-abu batu, abu-abu muda kontur) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Homepage | Footer — WORK WITH US | Tautan "WORK WITH US" (tujuan klik tidak terverifikasi) | Tautan menunjuk ke #contact (footer itu sendiri) sebagai anchor — bukan URL terverifikasi | Verifikasi tujuan tautan asli dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar putih, dot hitam kecil di tengah, "LOADING" + persentase di bawahnya, naik ke 97% dan berhenti — TIDAK PERNAH 100%, overlay hilang saat scroll.
- Header: wordmark "Rule & Space Two" kiri-atas (extra-bold, distressed), tombol "WORK" / "ABOUT" / "CONTACT" kanan-atas, satu baris.
- Hero: blob/batu organik tengah dengan fragmen foto warna di dalam (termasuk kaus "SALVERN"), "WE OFFER CREATIVE DIRECTION / & PRODUCTION FOR ATHLETICISM." kiri-bawah, "SCROLL DOWN" kanan-bawah, tanpa tombol CTA.
- Section hitam: batu 3D abu-abu dengan "Rule & Space Two" terukir, collage video stills, "Rule & Space Two GLOBAL 2025", batu berubah sudut/posisi saat scroll (scroll-driven, bukan draggable, bukan carousel).
- Work list: kedelapan baris lengkap dengan judul + tahun + klien verbatim dan satu still per baris, dalam urutan asli.
- "AVAILABLE WORLDWIDE" setelah work list, sebelum manifesto.
- Manifesto: latar putih dengan garis kontur topografi abu-abu samar, teks lengkap verbatim dalam huge black condensed type.
- "BEHIND THE SCENES": strip foto horizontal dengan keempat isi yang tercatat.
- "WE'VE WORKED WITH SPORTS BRANDS AND ATHLETES WORLDWIDE." + "SERVICES" (5 layanan) + "CLIENTS" (12 klien) + "ATHLETES WE'VE WORKED WITH" (7 atlet, koma-separated) — semua verbatim, dalam urutan asli.
- Footer: "NOT THE FINISH LINE." / "LET'S BUILD YOUR VISION" + "WORK WITH US" / "IT'S STEP ONE." / "©Rule & Space Two 2026" / tombol "COPIED" / "WEBSITE BY SANTA RIVA".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, pengalih bahasa, toggle gelap/terang, pagination, atau video player yang dikarang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9 (isi About, tautan baris work + halaman detail case study, cara loader hilang, draggability blob/batu, path nav + perilaku header, alamat email COPIED, video di halaman case, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live (harga, stok, feed) yang tercatat di situs ini — tidak berlaku.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Video tidak dikarang: tidak ada pemutaran video di replika karena tidak ada video yang teramati/diputar saat observasi (item 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
