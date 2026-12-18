# LAPORAN PERBEDAAN — Replika vs Situs Asli: Tomasz Novak Press
# URL: https://tomasznovakpress.example
# JENIS SITUS: Portofolio — SATU URL, dua tampilan (WORK / INFO)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 6 (6 Terverifikasi, 6 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/12-jungle/yanndo/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-yanndo-com-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md, section "=== 2. Tomasz Novak Press ===",
# dan ~/workspace/replika-website/onepagelove-fase-0-batch2-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: yanndo/index.html (satu file, self-contained; tampilan WORK + panel INFO dalam satu halaman)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("I help bold brands stay bold.", "FILTER PROJECTS", "Fig 01", "Vibration, 2026",
  "Chanel, 2026", "Le Parc, 2023", "ALL (31)", "STUDIO Tomasz Novak Press DO IS AN
  INDEPENDENT BRANDING AND GRAPHIC DESIGN STUDIO", "We cut the noise and keep the Tomasz Novak Press alive.",
  "Branding (12)", "Tomasz Novak Press D — Founder & Art Director", "Zürich Z", "hello@tomasznovakpress.example",
  "+41 78 725 44 05", "Falaises 14, 2000 Neuchâtel", "10:30 — CLOSED", "—:— —",
  "Jury d'école, 2025", "Goutte d'Or, 2024").
- Yang paling merusak kemiripan: sebagian besar thumbnail proyek adalah placeholder abu-abu
  di situs asli maupun replika (bukan perbedaan), tetapi beberapa gambar proyek yang sempat
  tampil di situs asli diganti blok warna di replika, dan pemetaan gambar ke nomor Fig tidak
  terverifikasi; perilaku klik filter dan kontrol top bar (CALL/MAIL/SOUND ON/NIGHT/More +)
  tidak terverifikasi sehingga tidak diimplementasikan penuh.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | WORK | Conveyor rail — thumbnail proyek | Hanya beberapa gambar yang sempat tampil (poster hitam-putih, blok pink/ungu/teal, poster Chanel, foto botol pink); sisanya placeholder abu-abu | Fig 01–06 memakai blok warna/gradien stand-in (poster B&W, pink, ungu, teal, botol pink); Fig 07–31 placeholder abu-abu | Pemetaan gambar ke nomor Fig tidak terekam di observasi — tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi ulang: amati tiap Fig, catat gambarnya, lalu ganti stand-in dengan pengganti yang sesuai | High |
| 2 | WORK | Baris filter | Tombol filter ada; perilaku klik tidak diuji, pemetaan tiap Fig ke kategori tidak terekam | Klik filter hanya mengubah state aktif visual; rail tidak berubah | Observasi ulang: klik tiap filter dan catat Fig mana yang tampil per kategori; lalu implementasikan filter sesuai pemetaan itu. Jangan mengarang pemetaan | High |
| 3 | WORK | Top bar — CALL / MAIL / SOUND ON / NIGHT / More + | Kontrol ada; perilaku klik tidak diuji (NIGHT menurut Fase 0 adalah dark mode) | NIGHT mengganti tema gelap/terang (sesuai Fase 0, belum terverifikasi lewat klik); CALL, MAIL, SOUND ON, More + adalah tombol tanpa aksi | Verifikasi perilaku tiap kontrol di situs asli (apakah CALL membuka tel:, MAIL membuka mailto:, SOUND ON memutar suara, More + membuka apa) lalu samakan | Medium |
| 4 | WORK | Top bar — jam live | Jam tampil "—:— —" saat observasi (snapshot); Fase 0 menyebut jam live | Jam tampil statis "—:— —" persis seperti snapshot observasi | Amati jam di situs asli sampai terbaca (format jam + zona waktu), lalu bangun sebagai jam live dengan format yang sama; status OPEN/CLOSED ikut live | Medium |
| 5 | INFO | Panel — status | Status "10:30 — CLOSED" saat observasi (snapshot) | Status tampil statis "10:30 — CLOSED" persis seperti snapshot | Sama seperti item 4: verifikasi apakah status berubah mengikuti jam buka; bila ya, bangun logika OPEN/CLOSED dari jam studio | Medium |
| 6 | INFO | Panel — posisi kontrol CLOSE | Saat panel terbuka, top bar menampilkan kontrol "CLOSE" (posisi persis tidak terekam) | "CLOSE" diletakkan di ujung kanan top bar, tampil hanya saat panel INFO terbuka | Verifikasi posisi persis CLOSE di top bar situs asli dan samakan | Low |
| 7 | INFO | Panel — susunan visual | Urutan konten 01 Studio → 05 Contact teramati; susunan kolom/lebar tidak terekam | Panel satu kolom, lebar maks 900 px, section dipisah garis | Amati susunan visual panel (satu kolom vs multi-kolom, lebar, jarak) dan samakan | Low |
| 8 | INFO | Panel — letak kapabilitas | Daftar kapabilitas beserta jumlah terekam isinya; letak persis di dalam panel tidak terekam | Kapabilitas diletakkan di bawah langkah Process (02) | Verifikasi letak persis daftar kapabilitas di panel asli dan pindahkan bila berbeda | Low |
| 9 | WORK | Rail — gerakan conveyor | Gerakan "tumbling" berkelanjutan dideskripsikan galeri, tetapi TIDAK teramati jelas saat kunjungan | Rail statis, hanya bisa di-scroll horizontal; tanpa animasi gerak kontinu | Amati rail lebih lama di situs asli: bila ada gerakan kontinu, bangun animasinya; bila tidak, keadaan sekarang sudah benar | Low |
| 10 | Semua | Tipografi | Sans-serif medium, polos; galeri menyebut Styrene | Font sistem (Helvetica Neue/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua | Warna | Hex adalah perkiraan visual dari observasi (off-white, hitam, abu-abu placeholder) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | WORK | Judul halaman | Judul saat loading "Loading — Studio Tomasz Novak Press Do"; judul setelah load selesai tidak terekam | Judul "Loading — Studio Tomasz Novak Press Do" dipakai apa adanya | Amati judul tab setelah halaman selesai dimuat dan ganti bila berbeda | Low |
| 13 | WORK | Loader | Halaman termuat lambat; rail muncul setelah ~10 detik; tampilan visual loader tidak terekam | Tidak ada loader visual; rail langsung tampil | Bila tampilan loader teramati (warna/bentuk/teks), bangun loader sesuai pengamatan; jangan mengarang tampilannya | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: "More +" kiri; "WORK" (pressed/active) dan "INFO" tengah; kanan "—:— —", "CALL", "MAIL", "SOUND ON", "NIGHT" — urutan dan teks sama.
- Baris filter: tombol grup hitam "FILTER PROJECTS" + deretan "ALL (31)", "SELECTED", "BRAND IDENTITY", "EDITORIAL", "WEB", "TYPE", "POSTER", "TYPEFACE", "PRINT", "MOTION", "IDENTITY", "LOGO", "MORE +", "INFO" — urutan dan teks sama.
- Conveyor rail: 31 slot "Fig 01"–"Fig 31" dengan judul dan tahun verbatim lengkap, termasuk "Vibration, 2026", "Jury d'école, 2025", "Velo Neuchatel, 2025", "Goutte d'Or, 2024", "Le Parc, 2023" — tidak ada yang diparafrase atau diperbaiki.
- Toggle WORK/INFO: mengganti tampilan dalam halaman yang sama (URL tetap); panel INFO overlay penuh; top bar menampilkan kontrol "CLOSE" saat panel terbuka; klik "CLOSE"/"WORK" kembali ke tampilan WORK.
- Panel INFO: "I help bold brands stay bold.", deskripsi studio kapital semua, "We cut the noise and keep the Tomasz Novak Press alive. …", deskripsi "Founded by Tomasz Novak Press Do, …", Process empat langkah (Meet, Listen, Cut the noise, Make), kapabilitas beserta jumlah, tim empat anggota, indeks klien A–Z lengkap (26 nama), kontak + "10:30 — CLOSED" — semua verbatim.
- Yang TIDAK ADA tetap tidak ada: tidak ada wordmark raksasa "Tomasz Novak Press" (hanya ada di screenshot galeri, tidak di live), tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, peta, pengalih bahasa, komentar, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13 (pemetaan gambar per Fig, perilaku filter, perilaku kontrol top bar, format jam live + logika OPEN/CLOSED, posisi CLOSE, susunan panel, letak kapabilitas, gerakan conveyor, judul tab final, tampilan loader).
16. Konflik catatan yang perlu dicek ulang di situs asli: Fase 0 menyebut contoh entri "Du Rhône" dan "Platéosaure" yang tidak muncul dalam daftar verbatim Fig 01–31 di research file Fase 1 — verifikasi apakah kedua judul itu ada di situs (misalnya di halaman proyek individual atau di bawah filter tertentu) atau merupakan kesalahan catatan Fase 0.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam top bar ("—:— —") dan status "10:30 — CLOSED" adalah snapshot saat observasi — di replika ditampilkan sebagai snapshot statis persis itu, bukan nilai live, dan dicatat sebagai perbedaan (item 4, 5).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (blok warna/persegi abu-abu) dan mencatatnya sebagai perbedaan (item 1).
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi; replika memakai fallback responsif dasar (rail tetap bisa di-scroll horizontal di layar sempit) — fallback ini asumsi, bukan hasil observasi.
- URL detail tiap proyek (Fig) tidak terverifikasi dari homepage — replika tidak membuat halaman proyek individual.
