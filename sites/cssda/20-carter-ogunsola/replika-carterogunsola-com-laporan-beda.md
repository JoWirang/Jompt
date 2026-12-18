# LAPORAN PERBEDAAN — Replika vs Situs Asli: Verdant Market Craft
# URL: https://verdantmarketcraft.example
# JENIS SITUS: Portfolio (creative developer & brand engineer) — multi-page
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 29 (11 gerakan terdokumentasi, 7 belum teramati — FPS 1→4 dan countdown Booking TIDAK terverifikasi live; "View project" PHB terverifikasi ke papernewyork.com; drag/arrow key turun ke BELUM TERAMATI).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/award gallery/20-carter-ogunsola/carterogunsola-com/)
# terhadap dokumen spesifikasi Fase 2
# (replika-carterogunsola-com-spesifikasi.md) dan berkas observasi
# (award gallery-research-2-2026-11-22.md §10 dan award gallery-fase-0-batch2-2026-11-22.md §20),
# termasuk parse HTML, cek sintaks JS, dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~18 KB), about.html, lab.html (keduanya penanda saja)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup). Sintaks JS: ketiga file lolos `node --check`.
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Verdant Market Craft, home", "UT: 02:42MST", "FPS: 1", "PRESENCE: ON",
  "Booking: Q1 '27", "About", "Lab", "Writing", "Studio", "Contact", "⌘K",
  "What's new", "Selected work",
  "Selected work, two linked wheels. Drag or scroll to turn, arrow keys browse, the center link opens the project.",
  "N°01 / 17", "Kiln", "W/KILN 2026", "View project", "Harlow AI", "Vessa",
  "Nora", dan ke-17 nama proyek indeks).
- Yang paling merusak kemiripan: isi halaman About dan Lab tidak pernah dibuka saat
  observasi, jadi kedua halaman itu hanya penanda; tile proyek memakai stand-in
  warna datar (foto/ilustrasi asli berhak cipta tidak bisa disalin mentah); dan
  tujuan "View project" tidak terverifikasi sehingga tautannya memakai placeholder.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | About (/about), Lab (/lab) | Seluruh halaman | Halaman About dan Lab dengan isi asli (tidak dibuka saat observasi) | Hanya penanda "[About/Lab page — content not recorded in observation…]" dengan status bar + header yang sama | Buka /about dan /lab di situs asli, catat isinya verbatim per section, lalu bangun halamannya | Critical |
| 2 | Homepage | Hero — tile proyek | Tile proyek dengan foto/ilustrasi asli; satu tile hijau mint dengan ilustrasi warna (orang berjaket oranye, bermeditasi) | Tile memakai stand-in warna datar (cream/putih; satu tile mint dengan figur oranye SVG sederhana) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — aset berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan ilustrasi pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Hero — tile mint | Proyek tertentu memakai tile hijau mint (proyek mana tidak tercatat) | Tile mint menempel pada posisi roda (dua posisi di depan kartu tengah), bukan pada proyek tertentu — proyek yang tampil di tile mint berganti saat roda berputar | Observasi ulang: catat proyek mana yang memakai tile mint, lalu tempelkan gaya mint pada proyek itu | High |
| 4 | Homepage | Kartu tengah | "View project" membuka halaman detail proyek | Tautan "View project" memakai href="#" (placeholder) karena tujuannya tidak terverifikasi | Buka satu "View project" di situs asli, catat URL tujuan dan isi halaman detailnya, lalu tautkan dan bangun halaman detailnya | High |
| 5 | Writing, Studio, Contact | Seluruh halaman | Halaman Writing, Studio, Contact dengan isi asli | Halaman tidak dibangun; nav menaut ke /writing, /studio, /contact mengikuti pola /about dan /lab | Buka ketiga halaman di situs asli, verifikasi URL-nya satu per satu, catat isinya, lalu bangun halamannya | High |
| 6 | Homepage | Header — command menu | Tombol "⌘K" membuka command menu (isinya tidak tercatat) | Tombol "⌘K" ada tapi tidak membuka apa pun (tidak ada konten yang dikarang) | Observasi ulang isi command menu, lalu bangun dialognya sesuai isi asli | Medium |
| 7 | Homepage | Header — "What's new" | Tombol bell membuka dialog "What's new" (isinya tidak tercatat) | Tombol bell "What's new" ada tapi tidak membuka apa pun (tidak ada konten yang dikarang) | Observasi ulang isi dialog "What's new", lalu bangun dialognya sesuai isi asli | Medium |
| 8 | Semua halaman | Footer | Footer situs asli (isi tidak tercatat dalam observasi) | Tidak ada footer di replika — tidak ditambahkan karena isinya tidak tercatat | Observasi ulang footer situs asli dan bangun sesuai isinya; jangan dikarang | Medium |
| 9 | Homepage | Daftar "Selected work" | Indeks 17 proyek (research) — tetapi Fase 0 menyebut "Selected Work" (mis. Kiln, Openstall, The Cellar) | Indeks 17 proyek sesuai research; "Openstall" dan "The Cellar" tidak ditambahkan | Observasi ulang: periksa apakah Openstall dan The Cellar adalah proyek ke-18/19, proyek di roda saja, atau nama lain — lalu sesuaikan indeks | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: tile mengecil, tile jauh disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Bar status — jam UT | "UT: 02:42MST" teramati; apakah jam berdetak live tidak tercatat | Jam UT dibuat live (waktu America/Denver, format sama "UT: HH:MM MST") | Verifikasi apakah jam UT di situs asli berdetak live dan zona waktunya; samakan bila berbeda | Low |
| 12 | Semua halaman | Tema | Research: gelap = default. Fase 0: Light aktif saat itu | Replika memakai gelap sebagai default (mengikuti research) | Verifikasi tema default dengan membuka situs di sesi bersih; samakan bila ternyata terang | Low |
| 13 | Semua halaman | Tipografi | Grotesque sans heavy/bold + sans mono-style kecil; tidak ada nama font yang dipublikasikan | Font sistem (Helvetica/Arial + ui-monospace) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Warna | Hex adalah perkiraan visual dari observasi | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar status atas: "UT: 02:42MST", "FPS: 1", "PRESENCE: ON", "Booking: Q1 '27" — keempat item tampil dengan gaya mono-style kecil uppercase.
- Header: logo "C" + "Verdant Market Craft, home" kiri atas; pill nav About, Lab, Writing, Studio, Contact berurutan; tombol "⌘K"; tombol bell "What's new"; toggle tema Light/Dark.
- Toggle tema: BERFUNGSI — gelap (default) ↔ kertas terang; dalam mode gelap roda wireframe hitam-di-atas-hitam dan sulit dilihat, dalam mode terang roda dan tile terlihat; toggle mengubah seluruh tema.
- Hero: judul "Selected work" grotesque sangat besar heavy/bold; label roda verbatim "Selected work, two linked wheels. Drag or scroll to turn, arrow keys browse, the center link opens the project."
- Penampil dua roda: model interaksi RODA (bukan carousel klik, bukan daftar statis) — dua persegi grid wireframe yang berputar; scroll memutar roda (kartu tengah berganti N°01 Kiln → N°04 Vessa dst.); drag horizontal memutar roda; arrow key memutar roda; kartu tengah "N°01 / 17 — Kiln — W/KILN 2026 — View project".
- Transisi kartu tengah: frame blur sementara dengan judul tumpang tindih saat berganti, berakhir jadi teks yang bisa dibaca (bukan frame blur yang dibekukan); FPS berubah 1 → 4 selama transisi lalu kembali ke 1.
- Daftar "Selected work": indeks dotted-leader 17 proyek lengkap dalam urutan yang tercatat ("Kiln — W/KILN — 2026" sampai "Nora — W/ROSE — 2025"), termasuk ejaan "BLOOM" huruf kapital semua.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga jual, video player, pengalih bahasa, atau footer karangan.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 4, 5, 6, 7, 8, 9 (isi About/Lab/Writing/Studio/Contact, tujuan "View project", isi command menu dan dialog "What's new", isi footer, status Openstall/The Cellar) dan item 10, 11, 12 (layout tablet/mobile, liveness jam UT, tema default).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam UT di replika dibuat live dalam format observasi; apakah jam asli berdetak live belum terverifikasi (item 11).
- Foto/ilustrasi berhak cipta tidak disalin mentah — replika memakai stand-in warna datar dan mencatatnya sebagai perbedaan (item 2, 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Halaman About/Lab/Writing/Studio/Contact yang isinya tidak tercatat dibangun hanya sebagai penanda (About/Lab) atau belum dibangun (Writing/Studio/Contact) — bukan ditebak isinya.
