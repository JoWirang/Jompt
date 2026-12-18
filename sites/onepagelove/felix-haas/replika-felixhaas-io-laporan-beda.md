# LAPORAN PERBEDAAN — Replika vs Situs Asli: Mateo Cruz Craft
# URL: https://mateocruzcraft.example
# JENIS SITUS: Portfolio / profil personal (satu halaman: surat panjang)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live (7 gerakan terverifikasi, 3 belum teramati) — klik portrait membuka modal terverifikasi (Escape menutupnya); dot margin kiri + pill section/progress ring terverifikasi; tautan footer belum dites.
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/18-felix-haas/mateocruzcraft/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-felixhaas-io-spesifikasi.md) dan berkas
# observasi (onepagelove-research-2-2026-11-22.md, section "=== 8. Mateo Cruz Craft ==="),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 8).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~11 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua kalimat kunci yang dikutip verbatim di berkas
  riset terkonfirmasi ada di index.html ("I think my love for design began long
  before I knew what design was.", "We raised around €120,000, built a product,
  and tried to turn an idea into something people would use.", "Snapline didn't become
  the company I once hoped it would. But it gave me something more lasting: the
  confidence to follow a question, even when I couldn't see where it would lead.",
  "The product was featured by Orchard several times and was later acquired by
  StayHopper.", "In 2025, I became a Scout for Cedarline Capital.",
  "In 2025, I joined Kindling.", "I still believe the most exciting technology is
  the kind that gives people more room to be human.", "One is a dream I have
  carried for some time: creating a hotel. A place where architecture, design,
  hospitality, and human connection come together.", "I've come to think of design
  as the composition of a feeling.", "A beautiful typeface can't compensate for an
  experience that doesn't make sense.", "To be continued, Mateo Cruz Craft — London,
  November 2026", "To all of them, thank you. More than you know.").
- Yang paling merusak kemiripan: teks surat lengkap verbatim TIDAK terekam dalam
  observasi — sebagian besar passage di replika adalah rekonstruksi dari ringkasan
  periset, bukan teks asli situs (item 1); daftar credits hanya sebagian terekam
  (item 2); foto portrait asli diganti siluet (item 3).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Surat (semua section) | Teks surat lengkap verbatim | Hanya kalimat yang dikutip di berkas riset yang verbatim; kalimat-kalimat lain di tiap passage adalah rekonstruksi orang pertama dari ringkasan periset (ditandai dengan komentar HTML di file build dan di spesifikasi section 12) | Observasi ulang: buka situs asli dan salin SELURUH teks surat verbatim, passage demi passage, lalu ganti kalimat rekonstruksi dengan teks asli | Critical |
| 2 | Homepage | Credits | Daftar credits lengkap (dimulai "Early life", berlanjut melampaui yang terekam) | Hanya "Early life" + penanda "[credits list continues — not captured in observation]" | Observasi ulang daftar credits sampai habis dan salin tiap item verbatim; hapus penanda | High |
| 3 | Homepage | Portrait | Foto portrait asli: Mateo Cruz Craft, tangan ke dagu, latar hitam, sudut membulat, hitam-putih | Siluet abstrak (kepala + bahu + tangan) di atas latar hitam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti siluet dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Portrait | Klik untuk memperbesar (dicatat di Fase 0; tidak disebut di berkas riset Fase 1) | Klik membuka overlay portrait yang diperbesar; klik lagi menutup | Verifikasi perilaku klik di situs asli (apakah benar memperbesar, dan tampilannya seperti apa) dan samakan | Medium |
| 5 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: ukuran font mengecil di bawah 640 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 6 | Homepage | Tipografi | Sans-serif besar, bersih, polos; kalimat pembuka tiap passage sedikit lebih besar/tebal; heading section kecil; the design gallery lists Typeface: a grotesque sans | Font sistem (a grotesque sans bila tersedia, lalu -apple-system/Helvetica/Arial) sebagai pendekatan; kalimat pembuka diberi ukuran lebih besar dan tebal | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 7 | Homepage | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (hitam ~#000000, abu ~#888888, abu pucat ~#BBBBBB) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Struktur halaman: satu halaman, tanpa header navigasi, tanpa footer dengan tautan — hanya tautan "Skip to content" di atas.
- Portrait di atas halaman (latar hitam, sudut membulat) diikuti surat satu kolom sempit di tengah dengan white space luas.
- Urutan section: Opening (tanpa heading, bullet titik hitam di awal passage pertama) → "The beginning" → "Finding my place in design" → "Building at scale" → "Creating Bloomwork" → "Investing in people" → "A new chapter" → "Following my curiosity" → "Writing, speaking and sharing" → "Personal projects" → "Mateo Cruz Craft Foundation" → "What design means to me" → "To be continued" → "Credits".
- Efek fokus berbasis scroll: passage pada posisi scroll hitam dan tajam, passage berikutnya abu-abu, passage yang lebih jauh blurred/pudar — BUKAN semua teks hitam sekaligus, BUKAN accordion.
- Semua kalimat yang dikutip verbatim di berkas riset tersalin persis, termasuk "To be continued, Mateo Cruz Craft — London, November 2026".
- Tautan "Short Espresso" ditulis sebagai tautan (href "#" — href asli tidak terverifikasi, bukan dikarang).
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi, tombol, form, popup, banner cookie, newsletter, login, keranjang, video, pemutar audio, peta, 3D, embed, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
8. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
9. Observasi ulang untuk menutup item 1, 2, 4, 5 (teks surat lengkap verbatim, daftar credits lengkap, perilaku klik portrait, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen dinamis yang tercatat di situs ini — tidak berlaku.
- Foto portrait berhak cipta tidak disalin mentah — replika memakai siluet dan mencatatnya sebagai perbedaan (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 5), bukan ditebak.
- Teks surat lengkap verbatim tidak terekam dalam observasi ini — kalimat rekonstruksi di replika ditandai dengan komentar HTML di file build dan dicatat sebagai perbedaan Critical (item 1), bukan disajikan sebagai verbatim.
