# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Press East
# URL: https://cinderpresseast.example
# JENIS SITUS: Portfolio (UI designer & design systems)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 24 — 11 gerakan terverifikasi, 5 belum teramati; klaim lama dibantah: nav bukan anchor satu halaman ("Work 09" ke /work, transisi lambat ~8 detik), heading utama tidak terlihat di hero (hero hanya tanda tangan), urutan warna chapter ke ungu tidak terverifikasi (ch. 02 dusty rose).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/07-cinder-press-east/cinderpresseast-example/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-cinderpresseast-example-spesifikasi.md) dan
# berkas observasi (cssda-research-2026-11-22.md bagian 7 dan
# cssda-fase-0-batch1-2026-11-22.md bagian 07), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 11). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 12 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("A little insight. Your choice.", "No thanks", "CP.", "Story", "Work (09)",
  "CV ↗", "Contact", "00 The beginning +", "CAMPANIA, ITALY — THE BEGINNING",
  "Posters, flyers. And plenty of favors.",
  "Those small projects became my profession. I moved from print to websites, learning PageForge and Flare along the way.",
  "SELECTED WORK 01/09 — NODA.",
  "I designed and built a desktop workspace for visual ideas, websites and native interfaces…",
  "Explore the project ↗").
- Yang paling merusak kemiripan: sebagian besar isi situs asli (chapter Story setelah
  Campania, item Work 02–09, isi CV, isi Contact, footer) tidak terekam dalam
  observasi, sehingga replika hanya membangun yang teramati dan menandai sisanya
  sebagai belum terekam — bukan mengarangnya. Ilustrasi garis asli diganti
  stand-in SVG (tidak bisa disalin mentah).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Story — chapter setelah Campania | Chapter-chapter lanjutan cerita (judul, teks, jumlah chapter) — tidak terekam dalam observasi | Tidak ada — replika hanya membangun chapter "CAMPANIA, ITALY — THE BEGINNING" yang terekam | Observasi ulang: scroll seluruh halaman, catat tiap chapter (marker, judul, teks verbatim), lalu bangun chapter yang hilang | Critical |
| 2 | Homepage | Work — item 02–09 | 8 item kerja lainnya (judul, deskripsi, tautan) — tidak terekam; hanya 01/09 NODA yang terekam | Tidak ada — replika hanya membangun item 01/09 NODA | Observasi ulang section Work, catat item 02–09 verbatim, lalu bangun | Critical |
| 3 | Homepage | CV | Isi section CV — tidak terekam | Section "CV" dengan penanda "[CV content not captured verbatim…]" | Observasi ulang section CV, salin isinya verbatim, ganti penanda dengan isi asli | High |
| 4 | Homepage | Contact | Isi section Contact (email/tautan sosial) — tidak terekam | Section "Contact" dengan penanda "[Contact content not captured verbatim…]" | Observasi ulang section Contact, salin isinya verbatim, ganti penanda dengan isi asli | High |
| 5 | Homepage | Footer | Isi footer (copyright, tautan legal, kredit) — tidak terekam | Footer hanya berisi penanda "[Footer content not captured verbatim…]" | Observasi ulang footer, salin isinya verbatim, ganti penanda dengan isi asli | High |
| 6 | Homepage | Pembuka, Story, Work | Ilustrasi garis asli: tangan raksasa memegang pensil (pembuka), gambar garis putih tangan dan figur kecil (chapter biru), ilustrasi garis di chapter lain | Stand-in SVG (tangan + pensil, tangan + figur kecil, garis bergelombang) yang digambar mengikuti deskripsi observasi | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar garis berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar garis pengganti yang paling mirip | High |
| 7 | Homepage | Kartu consent analytics | Kartu "A little insight. Your choice." dengan pilihan (teks tombol setuju tidak terekam) | Kartu dengan teks yang sama + tombol "No thanks" saja (tombol lain tidak dibuat karena teksnya tidak terekam) | Observasi ulang kartu consent, catat teks semua pilihan verbatim, tambahkan tombol yang hilang | Medium |
| 8 | Homepage | Header / badge | Badge penghargaan statis (mis. CSSDA WOTD) di homepage — posisi dan teks persisnya tidak terekam | Badge "CSSDA — Website of the Day" di kanan-bawah hero (posisi dan wording adalah pendekatan) | Observasi ulang badge: catat teks persis dan posisinya, lalu samakan | Medium |
| 9 | Homepage | Header | Apakah header fixed atau ikut scroll — tidak terverifikasi | Header dibuat fixed | Verifikasi perilaku header saat scroll di situs asli, lalu samakan | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: padding mengecil, kolom menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Semua | — | — | Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan, scroll section demi section) belum dilakukan pada pass ini | Medium |
| 12 | Homepage | Work — tautan | Tujuan tautan "Explore the project ↗" (halaman detail atau eksternal) — tidak terverifikasi | Tautan memakai href "#" (placeholder) | Verifikasi tujuan tautan dan samakan href-nya | Low |
| 13 | Homepage | Tipografi | Sans bersih, judul medium (teramati); tidak ada nama font yang dipublikasikan | Font sistem (grotesque Neue/grotesque/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Homepage | Warna | Hex adalah perkiraan visual dari capture/deskripsi (putih, biru-slate, ungu vivid) | Replika memakai hex perkiraan yang sama dari spesifikasi (#FFFFFF, #5F7089, #7C3AED) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 15 | Homepage | Chapter marker | Marker chapter untuk chapter selain "00 The beginning +" — tidak terekam | Marker "00 The beginning +" hanya tampil di hero, disembunyikan di section lain (bukan menampilkan marker yang salah) | Observasi ulang tiap marker chapter, lalu tampilkan marker yang benar per section | Low |
| 16 | Homepage | Judul halaman | Judul halaman (title tag) dan apakah "STILL DRAWING" adalah teks yang tampil di situs — tidak terverifikasi | Title tag "Cinder Press East — Still Drawing" (dari judul riset) | Verifikasi title tag / teks hero di situs asli | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Kartu consent analytics: teks "A little insight. Your choice." verbatim, motif garis bergelombang di tepi atas, pilihan "No thanks" menutup kartu dan halaman dimulai sebagai putih polos.
- Header: logo "CP." kiri; "Story" / "Work (09)" / "CV ↗" / "Contact" kanan, sans kecil.
- Pembuka: putih polos; line-art tangan raksasa tipis hitam memegang pensil masuk dari kiri-bawah, menggambar garis diagonal — animasi stroke SVG scroll-driven (bukan autoplay, bukan carousel).
- Marker chapter kiri-bawah: "00 The beginning +".
- Chapter Story: latar biru-slate penuh, gambar garis putih (tangan dan figur kecil), teks verbatim "CAMPANIA, ITALY — THE BEGINNING" / "Posters, flyers. And plenty of favors." / "Those small projects became my profession. I moved from print to websites, learning PageForge and Flare along the way."
- Selected Work: latar ungu vivid penuh, teks verbatim "SELECTED WORK 01/09 — NODA." / "I designed and built a desktop workspace for visual ideas, websites and native interfaces…" (elipsis dipertahankan, kalimat tidak "dilengkapi") / "Explore the project ↗".
- Arsitektur: SATU halaman panjang; nav adalah anchor ke section dalam halaman (href relatif "work"/"cv" diperlakukan sebagai section homepage, sesuai Fase 0).
- Yang TIDAK ADA tetap tidak ada: tidak ada loader/preloader, form, banner cookie generik, newsletter, login, video player, audio, peta, 3D, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top". Tidak ada teks karangan yang ditambahkan di luar penanda "[…not captured…]" yang secara eksplisit menandai kekosongan observasi.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 1–5, 7, 8, 9, 12, 15, 16 (chapter Story lanjutan, item Work 02–09, isi CV/Contact/footer, pilihan consent, badge, perilaku header, tujuan tautan, marker chapter, title tag).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen dinamis (jam live, harga live) yang teramati di situs ini — tidak berlaku.
- Ilustrasi garis berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 6).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Bagian situs yang tidak terekam dalam observasi (chapter lanjutan, Work 02–09, CV, Contact, footer) TIDAK dikarang — ditandai eksplisit sebagai belum terekam (item 1–5).
