# LAPORAN PERBEDAAN — Replika vs Situs Asli: Forma Studio Two
# URL: https://formastudiotwo.example
# JENIS SITUS: Portfolio (web developer)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A dibangun ulang dari inspeksi live Fase 2 batch 21 (7 gerakan terverifikasi, 6 belum teramati incl. 1 klaim terbantah — loader tidak lagi macet; zoom scroll portrait-ke-fullscreen + hover preview berganti terverifikasi; nama proyek, hero, dan awards live bertentangan dengan spesifikasi lama, lihat §12).
# OVERLAP: situs ini juga ada di Lapa batch 2 (11-forma-studio-two, sudah selesai format Moy v2) —
# prompt ini dibuat terpisah per galeri dari research file CSSDA.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/04-forma-studio-two/formastudiotwo-example/) terhadap dokumen
# spesifikasi Fase 2 (replika-formastudiotwo-example-spesifikasi.md) dan berkas observasi
# (cssda-research-2026-11-22.md §4, cssda-fase-0-batch1-2026-11-22.md §04), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# situs live macet di loader di sesi observasi, sehingga perbandingan live pun tidak
# mungkin dilakukan tanpa observasi ulang (item 13). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~11 KB), about.html, work/orbis.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Forma Studio Two", "Forma Studio Two (A WEB ENGINEER)", "INDEPENDENTLY IN WEB DEVELOPMENT
  SINCE 2022", "WEB PORTFOLIO 2025", "SELECTED WORKS", "PROJECTS(14)",
  "AVAILABLE (01/2027)", "hello@formastudiotwo.example", "ORBIS AGENCY",
  "Let's create a web experience you can be proud of", "Loading portfolio",
  "WITA, GMT+8", dan ke-14 nama proyek P.01 OVALS s.d. P.14 YUNO).
- Yang paling merusak kemiripan: (1) situs live macet di loader sehingga desain yang
  dimaksud hanya diketahui dari CSSDA capture + teks DOM — posisi, jarak, dan perilaku
  persis tidak terverifikasi; (2) isi halaman About dan halaman detail proyek TIDAK
  terekam sama sekali, jadi kedua halaman itu hanya berisi marker; (3) foto asli
  (siluet T-shirt, foto proyek) diganti stand-in SVG/gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Loader | Layar hitam "Loading portfolio" + garis putih tipis; di sesi ini MACET (tetap hitam setelah ~8 detik) | Loader tampil lalu hilang setelah ~0,9 detik agar konten bisa dijangkau | Ini penyimpangan yang disengaja: replika harus bisa dibuka. Bila observasi ulang membuktikan loader normalnya hilang dalam durasi tertentu, samakan durasi itu; bila situs memang macet, catat sebagai cacat situs asli, bukan replika | High |
| 2 | About (/about) | Seluruh halaman | Isi halaman About (bio, foto, dsb.) | Hanya heading "About" + marker "[About page content not captured…]" — tidak ada teks isi | Observasi ulang https://formastudiotwo.example dan salin seluruh isi verbatim, lalu isi halaman | High |
| 3 | Proyek (/work/orbis) | Seluruh halaman | Isi halaman detail proyek OVALS (studi kasus, gambar, dsb.) | Hanya "P.01" + "OVALS" + marker — tidak ada teks isi | Observasi ulang https://formastudiotwo.example dan salin seluruh isi verbatim, lalu isi halaman | High |
| 4 | Homepage | Hero | Siluet T-shirt hitam di latar abu-abu muda bertekstur grain (CSSDA capture) | Siluet T-shirt SVG generik + latar abu-abu dengan grain CSS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Index proyek | Tiap baris punya gambar proyek (foto) yang di-overlap display type raksasa | Tiap baris memakai panel gradien abu-abu generik yang sama | Observasi ulang gambar tiap proyek; ganti stand-in dengan deskripsi/pengganti yang sesuai per proyek | High |
| 6 | Homepage | Index proyek | Hanya /work/orbis yang URL-nya terverifikasi; 13 halaman detail lain di bawah /work/<slug> | Hanya baris P.01 OVALS yang ditautkan (ke work/orbis.html); 13 baris lain tidak ditautkan (tidak ada href) | Observasi ulang slug tiap proyek dan bangun halaman detailnya; tautkan tiap baris ke halaman detailnya | High |
| 7 | Homepage | Awards tally | Tally mencantumkan CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE, dst. — hitungan tampil sebagai "0?" di teks DOM yang terlihat | Lima nama penghargaan ditampilkan, masing-masing dengan hitungan "0" seperti yang terlihat di DOM | Observasi ulang saat tally ter-render penuh; perbaiki hitungan per penghargaan dan lengkapi daftar penghargaan bila ada yang kurang. Jangan mengarang angka | High |
| 8 | Semua halaman | Layout/posisi | Posisi persis header, hero, persegi hitam, index, dan footer; jarak/padding antar-section | Layout adalah pendekatan dari deskripsi (header atas, hero tengah, index di bawah) — posisi piksel TIDAK terverifikasi | Amati situs asli saat loader tidak macet (atau dari capture beresolusi penuh) dan samakan posisi/jarak persisnya | Medium |
| 9 | Homepage | Hero | Bentuk yang tampil di capture: "P.01 OA", "P.02 V", dst. (nama terpotong oleh overlap gambar) | Baris index menampilkan nama lengkap (OVALS, VERDEL, …) dari DOM | Periksa di situs asli apakah nama memang terpotong secara visual oleh gambar (efek overlap) atau tampil penuh; bila terpotong, tiru pemotongan itu | Medium |
| 10 | Homepage | Interaksi | Tag CSSDA: Animated, Parallax, WebGL — perilaku parallax/scroll persisnya tidak tercatat | Tidak ada efek parallax/WebGL; halaman statis dengan scroll biasa | Amati perilaku scroll/parallax di situs asli dan bangun efek yang sama bila terverifikasi | Medium |
| 11 | Semua halaman | Header | Perilaku header saat scroll (fixed/menyusut/hilang) tidak terverifikasi; href persis tautan sosial tidak terverifikasi satu per satu | Header statis di atas halaman; tautan sosial memakai href "#" (placeholder) | Verifikasi perilaku header dan href sosial (Instagram/LinkedIn/GitHub/X) dari situs asli, lalu samakan | Medium |
| 12 | Semua halaman | Tipografi | Display condensed extra-bold + microcopy mono/grotesque kecil; tidak ada nama font yang dipublikasikan | Font sistem (grotesque Narrow/Arial Narrow + ui-monospace/Consolas) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Jam live | Waktu lokal live (WITA, GMT+8); format persis jam tidak terekam | Jam live Asia/Makassar (HH:MM:SS) + label "WITA, GMT+8" | Verifikasi format persis jam di situs asli (HH:MM:SS atau HH:MM, ada label zona atau tidak) dan samakan | Low |
| 14 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot/capture | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: header membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar hitam, teks "Loading portfolio", garis putih tipis di tengah — tanpa persen, progress bar, atau spinner.
- Header: logo "FS", menu HOME / PROJECTS(14) / ABOUT, sosial INSTAGRAM / LINKEDIN / GITHUB / X, email hello@formastudiotwo.example, status "AVAILABLE (01/2027)", jam live WITA.
- Hero: persegi hitam berisi "Forma Studio Two" putih raksasa condensed, logo kecil "FS", microcopy verbatim "Forma Studio Two (A WEB ENGINEER)… INDEPENDENTLY IN WEB DEVELOPMENT SINCE 2022" (termasuk elipsis), latar abu-abu muda bertekstur grain.
- Index proyek: penanda "WEB PORTFOLIO 2025" dan "SELECTED WORKS", ke-14 proyek dengan nomor dan nama lengkap verbatim (P.01 OVALS s.d. P.14 YUNO), display type abu-abu raksasa yang overlap gambar, anchor #ho-wo untuk "Projects".
- Awards tally: nama CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE — tanpa angka karangan (hitungan "0" sesuai teks DOM yang terlihat, dengan ketidakpastian dicatat di item 7).
- Kontak: CTA verbatim "Let's create a web experience you can be proud of", email hello@formastudiotwo.example, kredit "ORBIS AGENCY", status "AVAILABLE (01/2027)".
- Arsitektur: multi-page (Home + About + halaman detail proyek di bawah /work/<slug>), bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Halaman yang isinya tidak terekam (About, /work/orbis) berisi marker saja — tidak ada teks karangan.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini — dan tidak mungkin dilakukan selama situs live macet di loader. Lakukan setelah situs bisa dimuat normal.
17. Observasi ulang untuk menutup item 2, 3, 6, 7, 8, 9, 10, 11, 13, 15 (isi About, isi detail proyek + slug, hitungan awards, posisi/layout, pemotongan nama proyek, parallax, href sosial, format jam, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam lokal WITA adalah live di situs asli; di replika dibangun sebagai jam live juga (zona Asia/Makassar, GMT+8).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 4, 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Desain yang dimaksud hanya diketahui dari CSSDA capture + teks DOM karena situs live macet di loader di sesi observasi 22 Nov 2026 — fakta ini dicatat di spesifikasi §12 dan laporan ini (item 1).
