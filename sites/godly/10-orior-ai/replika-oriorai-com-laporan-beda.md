# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stackline One
# URL: https://stacklineone.example
# JENIS SITUS: SaaS / landing page (generator konten karakter/UGC AI)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 19 — 8 gerakan, 5 Terverifikasi (marquee kiri ~2 logo/5 detik, hero pinned scroll-zoom + pill anotasi, section step pinned + progress bar, kartu motion statis/tidak ada video yang main di sini, load tanpa preloader), 3 BELUM TERAMATI (Pause logos, Transitions, scramble/count-up); konflik hero di §12 (sub-copy dan tombol hero live berbeda dari §7.3).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/10-stacklineone-ai/stacklineone-example/) terhadap dokumen
# spesifikasi Fase 2 (replika-stacklineone-example-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/godly-research-2026-11-22.md bagian "10. Stackline One" dan
# ~/workspace/replika-website/godly-fase-0-batch1-2026-11-22.md bagian "10. Stackline One"),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 12 KB), pricing.html, community.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 12 teks kunci terkonfirmasi ada di index.html
  ("The new era of influencing.", "Create a photorealistic character, consistent in
  every photo and video.", "Trusted by teams at", "Pause logos",
  "One character. Endless content.", "01 Create with a prompt",
  "Sitting with legs crossed, hand under chin, near broken bricks.",
  "02 Create with a reference scene", "See them in motion.",
  "Create anywhere. Post everywhere.", "Start creating", "© 2026 Stackline One").
- Yang paling merusak kemiripan: portrait hero asli diganti stand-in siluet/gradien
  cream (foto berhak cipta, tidak bisa disalin mentah — dan foto itu sendiri gagal
  dimuat dalam image check sesi observasi), dan isi halaman Pricing/Community serta
  isi section "See them in motion.", "Any vibe", Showcase, Dance tidak tercatat
  dalam observasi sehingga tidak dibangun (ditandai, bukan dikarang).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Portrait besar asli: wanita berambut bob hitam, anting pearl drop, kalung emas, background cream | Stand-in SVG siluet/gradien cream (bentuk/gaya sesuai deskripsi, bukan foto asli) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Pricing | Seluruh halaman | Halaman Pricing dengan paket/harga/fitur (isi tidak tercatat dalam observasi) | Hanya header + footer + judul "Pricing" + penanda "[Content not captured verbatim in observation — see specification §12.]" | Observasi ulang halaman Pricing live dan salin paket, harga, dan fitur verbatim, lalu bangun sectionnya | High |
| 3 | Community | Seluruh halaman | Halaman Community (isi tidak tercatat dalam observasi) | Hanya header + footer + judul "Community" + penanda "[Content not captured verbatim in observation — see specification §12.]" | Observasi ulang halaman Community live dan salin isinya verbatim, lalu bangun sectionnya | High |
| 4 | Homepage | "See them in motion." / "Any vibe" / Showcase / Dance | Section-section ini berisi contoh gambar/video hasil AI (isi tiap section tidak tercatat) | Hanya judul section + panel stand-in gradien cream tanpa isi; tidak ada contoh gambar/video asli | Observasi ulang tiap section dan catat isi, gambar, dan teks tambahannya verbatim, lalu bangun | High |
| 5 | Homepage | Marquee logo | Logo 12 tim (Codewave, Northpass, Vibely, Fiora, Atomly, Velora, Hydra, Naturo, Meleo, Rideshore, Feedfield, Trabo) dalam bentuk visual aslinya (wordmark/gambar logo) | Nama-nama dirender sebagai teks bold (bentuk visual logo tidak tercatat) | Verifikasi bentuk visual tiap logo dari situs live; ganti teks dengan wordmark/gambar yang sesuai bila berbeda | Medium |
| 6 | Homepage | Marquee logo | Kontrol "Pause logos" — label setelah dijeda tidak tercatat | Label tombol tetap "Pause logos" saat dijeda maupun berjalan | Verifikasi label kontrol setelah dijeda di situs live (apakah berubah menjadi "Play logos"); samakan bila berbeda | Low |
| 7 | Semua halaman | Header | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | Header statis di atas halaman (tidak fixed) | Amati perilaku header saat scroll di situs live, lalu samakan | Medium |
| 8 | Semua halaman | Header/footer — tautan | Href asli tiap tautan menu (MCP, API, Blog), tombol "Start creating", tautan footer (About, Blog, MCP, API, Privacy, Terms, Guidelines, Chirper, App Shelf) | Semua tautan yang href-nya tidak terverifikasi memakai href="#" (tautan mati); hanya Community → community.html dan Pricing → pricing.html yang berfungsi antar-halaman | Verifikasi tiap href dari situs live dan pasang URL aslinya | Medium |
| 9 | Semua halaman | Tipografi | Grotesque sans bold, ketat; tidak ada nama font yang dipublikasikan | Font sistem (Inter/system sans/sans + system-ui) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi (putih, hitam, cream) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Homepage | Hero — gambar | Portrait hero dilaporkan gagal dimuat dalam image check sesi observasi (layout/teks cocok dengan preview) | Stand-in SVG selalu tampil | Bila foto asli berhasil dimuat pada observasi ulang, ganti stand-in dengan deskripsi/pengganti yang lebih dekat dengan foto aslinya | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav merapat, grid jadi satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo asterisk/bunga hitam kiri-atas, menu "Community" / "Pricing" / "MCP" / "API" / "Blog" (versi live yang lengkap), tombol pill "Start creating" hitam (mengikuti situs live, bukan abu seperti preview Godly).
- Hero: headline "The new era of influencing." (bold hitam, rata tengah), subline "Create a photorealistic character, consistent in every photo and video.", portrait besar mengisi hero bawah (sebagai stand-in — lihat item 1).
- Marquee: label "Trusted by teams at", 12 nama logo (Codewave, Northpass, Vibely, Fiora, Atomly, Velora, Hydra, Naturo, Meleo, Rideshore, Feedfield, Trabo), kontrol "Pause logos" yang menghentikan marquee saat diklik.
- "One character. Endless content." dengan langkah "01 Create with a prompt" (contoh prompt verbatim: "Sitting with legs crossed, hand under chin, near broken bricks.") dan "02 Create with a reference scene".
- Section "See them in motion.", "Any vibe", Showcase, Dance — judul dan urutan sesuai spesifikasi (isi yang tidak tercatat tidak dikarang).
- "Create anywhere. Post everywhere." dengan tombol "Download on the App Shelf".
- Footer: tautan About / Blog / MCP / API / Privacy / Terms / Guidelines, tautan Chirper, "Download on the App Shelf", "© 2026 Stackline One".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga live, pengalih bahasa, toggle gelap/terang, loader, pagination, atau tombol "back to top".
- Arsitektur multi-page dipertahankan: homepage + Pricing + Community sebagai halaman terpisah dengan navigasi antar-halaman yang berfungsi (Community/Pricing); tidak dijadikan satu halaman panjang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 12 (isi Pricing, isi Community, isi section video/showcase, bentuk visual logo marquee, label kontrol setelah jeda, perilaku header saat scroll, href tiap tautan, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi kreasi di balik "Start creating" berbasis akun/aplikasi — hanya tampilan luar yang direplikasi; isi di dalam aplikasi tidak teramati dan tidak direplikasi.
- Data live: tidak ada konten dinamis yang tercatat di homepage selain marquee logo; tidak ada snapshot harga/stok/feed.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in siluet/gradien cream dan mencatatnya sebagai perbedaan (item 1, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
