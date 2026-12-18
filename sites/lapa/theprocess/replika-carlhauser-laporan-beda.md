# LAPORAN PERBEDAAN — Replika vs Situs Asli: Studio Vesper Two (studiovespertwo.example)
# URL: https://studiovespertwo.example
# JENIS SITUS: Personal portfolio — sketchbook / process archive (menurut catatan Tole;
# TIDAK TERVERIFIKASI live di Fase 0)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (data dari text fetch atas crawl 20 Oct 2026;
# fetch 22 Nov 2026 gagal, 429) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser, gagal dimuat)
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex dan TIDAK ADA nama font yang dipublikasikan di sumber mana pun.
# Hex di build adalah pilihan stand-in netral (perkiraan visual), bukan nilai teramati.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/04-studiovespertwo/studiovespertwo/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-studiovespertwo-spesifikasi.md) dan kedua berkas
# sumber (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text) atas daftar indeks lengkap.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — situs aslinya TIDAK BISA DIMUAT (redirect loop), jadi
# perbandingan live memang tidak mungkin dilakukan saat ini. Itu sisa pekerjaan yang
# tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
#
# ⚠️ STATUS KESELURUHAN: TIDAK TERVERIFIKASI (Critical). Situs gagal dimuat di Fase 0
# (ERR_TOO_MANY_REDIRECTS) dan catatan Tole sendiri menyatakan NOT VERIFIED (429).
# Replika ini HANYA dari prompt.md Tole (crawl 20 Oct 2026 + galeri the gallery) dan
# TIDAK BISA dinyatakan final tanpa observasi live ulang.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari inspeksi animasi Fase 2 batch 32 — redirect loop ERR_TOO_MANY_REDIRECTS masih berlanjut (tiga varian URL dicoba, situs tidak termuat, tidak ada animasi yang bisa diamati); §8A kini 1 gerakan terdokumentasi (gagal muat), 5 belum teramati; tidak ada perbaikan build yang dimungkinkan/diperlukan untuk situs ini.

## Ringkasan
- File replika: studiovespertwo/index.html (satu halaman, 14 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("Hello 👋", intro lengkap, "東京 JST", "Ohhh that's the end 🥺",
  "Just come back, I will always add more! Till then ..", "© 2026", "All rights
  reserved", "Made with love in", "Tokyo, JP", kedelapan label nav atas, keempat
  tautan bawah dalam urutan persis).
- Pengecekan indeks otomatis: 88 baris di build, URUTAN PERSIS SAMA dengan daftar
  Tole (termasuk ID 065 duplikat dengan dua tanggal berbeda, dan 14 lompatan urutan
  naik); 87 ID unik 001–087, semuanya ada, tidak ada yang hilang.
- Cek negatif lolos: tidak ada thumbnail, sticky year heading, filter/pencarian,
  fade-in, click-to-enlarge, hero, form, newsletter, banner cookie, atau teks karangan
  tentang Studio Vesper Two di build (0× untuk semua string tersebut).
- Yang paling merusak kemiripan: (1) situs TIDAK TERVERIFIKASI live — seluruh replika
  bersandar pada crawl 20 Oct 2026; (2) gambar sketch — konten utama sebuah sketchbook —
  TIDAK ADA satu pun yang terekam, sehingga build hanya menampilkan daftar teks;
  (3) URL tujuan navigasi dan arsitektur halaman (satu vs banyak halaman) tidak tercatat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Semua | Situs live https://studiovespertwo.example (dan https://studiovespertwo.example) | TIDAK BISA DIBUKA di Fase 0: "studiovespertwo.example redirected you too many times" (ERR_TOO_MANY_REDIRECTS), 22 Nov 2026, 21:20–21:30 WIB; fetch Tole 22 Nov 2026 kena 429 | Cek ulang situs live setelah redirect loop teratasi; lakukan observasi Fase 0 + Fase 1 penuh dan perbandingan berdampingan live sebelum menyatakan replika final | Critical |
| 2 | Homepage | Sketch index — gambar | Sketchbook: gambar sketch hampir pasti adalah konten utama tiap entri (situs ini adalah arsip sketsa harian) | TIDAK ADA gambar sama sekali — hanya daftar teks ID + tanggal + penanda "[Sketch images: not recorded in the observation]" | Observasi live: catat apakah tiap entri menampilkan gambar, ukurannya, layoutnya, dan judulnya (bila ada); tambahkan gambar pengganti paling mirip atau gambar observasi, dan catat sebagai perbedaan | Critical |
| 3 | Semua halaman | Peta situs / arsitektur | TIDAK DIKETAHUI (situs gagal dimuat) — tidak bisa dipastikan satu halaman atau banyak halaman | Dibangun sebagai SATU halaman (homepage saja), mengikuti satu-satunya konten yang terekam di catatan Tole | Observasi live: tentukan arsitektur; bila banyak halaman, bangun halaman "The Project" / "The Sound" / "The Files" / "The Human" sesuai peta situs | Critical |
| 4 | Homepage | Header / navigasi | Tautan "The Practice", "The Project", "The Sound", "The Files", "The Human", "Photos", "Posts", "Canvas" | Label sama persis, tetapi SEMUA tautan href="#" (tidak mengarah ke mana pun) — URL tujuan TIDAK tercatat di kedua sumber | Observasi live: catat URL tujuan tiap item nav; ganti href="#" dengan URL yang benar | High |
| 5 | Homepage | Sketch index — data | Indeks live saat observasi (entri terbaru mungkin setelah 2025/06/29) | Snapshot crawl 20 Oct 2026: entri terbaru ID 087 tertanggal 2025/06/29; 88 baris | Observasi live ulang: perbarui indeks bila ada entri baru setelah 2025/06/29 | High |
| 6 | Homepage | Sketch index — duplikat & urutan | TIDAK DIKETAHUI apakah duplikat ID 065 (2023/03/23 dan 2023/03/08) dan 14 lompatan urutan naik adalah cerminan situs asli atau artefak crawl | Dipertahankan persis seperti tercatat (88 baris, ID 065 dua kali, urutan melompat) — sesuai aturan Moy (jangan "perbaiki") | Verifikasi di live site: bila situs asli ternyata berurutan rapi tanpa duplikat, sesuaikan dan catat bahwa daftar Tole adalah artefak crawl | High |
| 7 | Homepage | Live clock | "東京 JST" + waktu Tokyo saat ini (contoh fetch: "10:12:29 PM") | "東京 JST" + jam live Asia/Tokyo via JS, tick tiap detik, format 12-jam "10:12:29 PM" sesuai contoh | Verifikasi di live site: format jam (12-jam vs 24-jam), apakah berdetak tiap detik, dan posisi persisnya | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Latar #faf9f6, teks #1c1c1a, sekunder #55524d — PILIHAN STAND-IN NETRAL builder (perkiraan visual); sans-serif sistem — TIDAK ADA hex/nama font yang dipublikasikan atau teramati | Tidak ada perbaikan tanpa sumber tepercaya — bila hex/font teridentifikasi dari observasi live atau stylesheet, ganti dan hapus label perkiraan | Medium |
| 9 | Homepage | Layout | Layout live (lebar kolom, padding, jarak, alignment, posisi nav terhadap greeting) | Kolom max-width 640px, padding 20px, greeting di atas nav, rata kiri — PENDEKATAN builder; fetch teks tidak memberi layout | Observasi visual live: ukur lebar kolom, padding, jarak antar-section, dan susunan header; samakan | Medium |
| 10 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (kolom tunggal, padding mengecil ≤480px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini — dan TIDAK MUNGKIN dilakukan saat ini karena situs tidak bisa dimuat | Lakukan setelah item 1 teratasi (situs bisa dimuat lagi): buka replika dan situs asli berdampingan, scroll section demi section | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/greeting: "Hello 👋" + delapan label nav dalam urutan persis ("The Practice", "The Project", "The Sound", "The Files", "The Human", "Photos", "Posts", "Canvas").
- Intro: paragraf lengkap verbatim, tanpa perubahan satu kata pun.
- Live clock: label "東京 JST" + waktu Tokyo, tick tiap detik.
- Sketch index: 88 baris, urutan persis daftar Tole, termasuk duplikat ID 065 dan urutan yang melompat — TIDAK "diperbaiki".
- End of archive: "Ohhh that's the end 🥺" dan "Just come back, I will always add more! Till then .." (dua titik dipertahankan), diikuti tautan bawah "The Sound", "The Project", "The Files", "The Human" dalam urutan persis itu (tanpa "The Practice" — sesuai catatan).
- Footer: "© 2026", "All rights reserved", "Made with love in", "Tokyo, JP".
- Tema terang polos, teks gelap, tanpa warna aksen, tanpa gradien, tanpa panel berwarna — sesuai deskripsi Tole.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero image, tombol CTA, form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, video/audio/peta/3D, pengalih bahasa, toggle gelap/terang.
- Perbaikan audit format lama Tole (tambah thumbnail + click-to-enlarge, kelompokkan indeks per tahun dengan sticky headings, lazy-loading, fade-in saat scroll, hover-highlight) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Gambar dan interaksi itu TIDAK teramati di fetch.

## Sisa pekerjaan verifikasi
13. Observasi live ulang penuh setelah situs bisa dimuat (item 1, 2, 3, 4, 5, 6, 7, 9, 10, 11) — ini prasyarat sebelum replika bisa dinyatakan final.
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) — belum dilakukan dan saat ini tidak mungkin dilakukan.

## Batasan yang jujur
- Situs TIDAK TERVERIFIKASI live: Fase 0 gagal memuat (ERR_TOO_MANY_REDIRECTS); fetch Tole 22 Nov 2026 kena 429. Seluruh replika bersandar pada text fetch atas crawl 20 Oct 2026 + halaman galeri the gallery.
- Data indeks adalah snapshot crawl 20 Oct 2026, bukan live 22 Nov 2026.
- Gambar sketch berhak cipta tidak terekam dan tidak disalin — replika tidak memakai gambar apa pun, dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font adalah pilihan stand-in netral builder (perkiraan visual) — bukan nilai dari situs atau stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- URL tujuan navigasi tidak tercatat — tautan di build adalah href="#" dan dicatat sebagai keterbatasan (item 4), bukan tujuan yang ditebak.
