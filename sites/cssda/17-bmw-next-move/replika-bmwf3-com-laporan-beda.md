# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northbound 43
# URL: https://northbound43.example
# JENIS SITUS: Company profile / landing page — pitch/proposal satu halaman (Northbound 43 Proposal oleh Northbound 43 untuk BMW)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 29 — 13 gerakan terverifikasi, 9 belum teramati/terbantah (1 klaim terbantah: timer "00:00 / 00:00" → live "00:00/02:12"); build HTML tidak diubah.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/17-bmw-next-move/bmwf3-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-bmwf3-com-spesifikasi.md) dan berkas
# observasi (cssda-research-2-2026-11-22.md bagian 7 + cssda-fase-0-batch2-2026-11-22.md
# bagian 17), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu halaman, self-contained, ~21 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua 22 teks kunci terkonfirmasi ada di index.html
  ("NEXT Northbound 43", "START ENGINE", "REVERSE RESPONSE FOR INVITATION", "Northbound 43",
  "SCHEDULE A CALL", "WATCH SHOWREEL", "CRAFTED BY PASSION / DRIVEN BY INNOVATION",
  "SCROLL TO DISCOVER", "THE SHOWROOM IS BROKEN", "Meet Next Northbound 43 — the intelligent Showroom",
  "The Window knows.", "The Plinth understands.", "The Wall remembers.",
  "The Table advises.", "The Screen personalises.", "Your questions, answered",
  "MAKE THE NEXT Northbound 43", "hello@northbound43.example",
  "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON...",
  "The Showroom is BMW's highest stakes moment", "Today, they don't.",
  "Tell us where to start. We'll take it from there.").
- Yang paling merusak kemiripan: (1) isi Q&A "06 — QUESTIONS" tidak tercatat dalam
  observasi sehingga tidak ada di replika selain heading + penanda; (2) video showreel
  dan gambar mobil/showroom tidak tampil live dan diganti stand-in; (3) section "05"
  tidak tercatat dalam observasi (penomoran melompat 04 → 06).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | 06 — QUESTIONS | Q&A ada "dalam teks halaman" (pasangan tanya-jawab) | Hanya heading "Your questions, answered" + penanda "[Questions and answers not captured verbatim in observation…]" — TIDAK ADA satu pun Q&A | Observasi ulang section Questions, salin tiap pasangan tanya-jawab verbatim, lalu bangun Q&A-nya. Jangan mengarang Q&A | Critical |
| 2 | Homepage | Hero, Showreel | Visual: BMW M3 merah di showroom gelap (CSSDA capture); video showreel yang bisa diputar | Hero memakai stand-in gradien gelap + glow merah samar (tanpa gambar mobil); player showreel berupa kotak hitam dengan glow biru/merah samar dan "00:00 / 00:00" (tanpa video) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — foto/video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto/video pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Penomoran section | Section bernomor 01, 02, 03, 04, 06 — isi section "05" tidak tercatat | Replika mengikuti penomoran yang tercatat (01, 02, 03, 04, 06) tanpa section 05 | Observasi ulang: tentukan apa section 05 (judul + teks) dan sisipkan di urutan yang benar | High |
| 4 | Homepage | Showreel | Video showreel (dengan fullscreen); isi dan durasi video tidak terverifikasi | Player statis "00:00 / 00:00" + tombol FULLSCREEN (yang benar-benar mem-fullscreen-kan kotak player) | Observasi ulang di browser yang bisa memutar video: catat isi, durasi, dan poster video; ganti player statis dengan video pengganti | High |
| 5 | Homepage | Header / nav | Toggle suara on/off (Fase 0) — posisi persis tidak tercatat | Toggle "SOUND OFF/SOUND ON" ditempatkan di header kanan, di samping "SCHEDULE A CALL" — penempatan ini ASUMSI | Verifikasi posisi toggle suara yang sebenarnya di situs asli dan pindahkan bila berbeda | Medium |
| 6 | Homepage | Nav pill | Nav pill sticky di bawah (STATEMENT / OPPORTUNITY / SOLUTION / QUESTIONS / SCHEDULE A CALL); hanya href STATEMENT /#statement yang terverifikasi | Anchor memakai pola #statement / #opportunity / #solution / #questions / #contact; "SCHEDULE A CALL" mengarah ke footer kontak (#contact) — tujuan anchor ini belum terverifikasi | Verifikasi href tiap item nav dan tujuan "SCHEDULE A CALL" satu per satu di situs asli | Medium |
| 7 | Homepage | 02 — CUSTOMERS, 03 — DEALERSHIPS | Fase 0 mencatat carousel kutipan dan tab nilai Customer/Dealer — jumlah kutipan, isi tambahan, label dan perilaku tab tidak tercatat | Section 02 dan 03 tampil sebagai section statis berurutan (sesuai layout di catatan research); tanpa carousel dan tanpa tab | Observasi ulang carousel kutipan dan tab Customer/Dealer (jumlah item, kontrol, perilaku klik) lalu samakan model interaksinya | Medium |
| 8 | Homepage | Opportunity | Heading "THE OPPORTUNITY" tercatat sebagai heading section; posisi persis relatif terhadap 02/03 tidak tercatat terpisah | Heading "THE OPPORTUNITY" ditampilkan sebagai heading grup di atas 02–03 — penempatan ini interpretasi dari catatan | Verifikasi posisi persis heading "THE OPPORTUNITY" di situs asli dan pindahkan bila berbeda | Medium |
| 9 | Homepage | Footer | Tautan tim (Dan, Adam, Jack, Kieran, Adam R, Joe, Rob, Aimee, Ash, Dan S, Matt W), tautan London/Liverpool, LinkedIn, northbound43.example — URL tujuan tidak tercatat | Semua tautan tim/London/Liverpool/LinkedIn memakai href "#" (placeholder); northbound43.example mengarah ke https://northbound43.example (bentuk URL tidak terverifikasi verbatim) | Verifikasi URL tujuan tiap tautan footer dan ganti placeholder dengan href asli | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: prompt scroll dan toggle suara disembunyikan di layar kecil, kartu surface satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Tipografi | Grotesque sans besar/berat/tightly tracked + sans uppercase kecil + serif italic ringan ("intelligence", "feels") + mono-style; tidak ada nama font yang dipublikasikan | Font sistem (Helvetica/Arial + Georgia serif italic + ui-monospace) sebagai pendekatan; kata "intelligence" di paragraf Statement memakai serif italic | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Homepage | Warna | Hex adalah perkiraan visual dari catatan observasi | Replika memakai hex perkiraan yang sama dari spesifikasi (hitam #000000, putih, merah ~#E10600, abu ~#8A8A8A) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Entry gate: layar hitam, "NEXT [pill merah START ENGINE] Northbound 43" tipe putih raksasa, "[REVERSE RESPONSE FOR INVITATION]" di bawah; klik START ENGINE memudarkan gerbang dan memunculkan hero/nav setelah transisi singkat.
- Hero: "Northbound 43" kiri atas, tombol outline "SCHEDULE A CALL" kanan atas, "NEXT Northbound 43" raksasa, paragraf intro verbatim + tombol putih "WATCH SHOWREEL", "SCROLL TO DISCOVER →" vertikal di tepi kanan, "CRAFTED BY PASSION / DRIVEN BY INNOVATION" mono-style dengan ikon bendera kotak-kotak.
- Showreel: baris "WHAT IF THE FUTURE OF BMW'S UPGRADING WAS BUILT ON..." MENGETIK SENDIRI dengan blok kursor berkedip (bukan teks statis), player "00:00 / 00:00" di atas latar hitam dengan glow biru/merah samar + tombol fullscreen.
- 01 — STATEMENT: "THE SHOWROOM IS BROKEN" + paragraf verbatim lengkap, kata "intelligence" dalam serif italic.
- 02 — CUSTOMERS: paragraf verbatim lengkap ("Customers arrive informed, impatient and expectant… Today, they don't.").
- 03 — DEALERSHIPS: paragraf verbatim lengkap ("And the cost of guessing is everywhere…").
- 04 — THE SOLUTION: "Meet Next Northbound 43 — the intelligent Showroom" + paragraf verbatim + kelima surface dengan teks verbatim lengkap (WINDOW / PLINTH / WALL / TABLE / SCREEN).
- Nav pill sticky: STATEMENT / OPPORTUNITY / SOLUTION / QUESTIONS / SCHEDULE A CALL, sticky di bawah setelah scroll masuk ke Statement.
- Titik merah kecil mengikuti kursor; toggle suara on/off; footer "MAKE THE NEXT Northbound 43" / "Tell us where to start. We'll take it from there." / "hello@northbound43.example" + tautan tim (Dan, Adam, Jack, Kieran, Adam R, Joe, Rob, Aimee, Ash, Dan S, Matt W) + "Northbound 43" (London / Liverpool) + "northbound43.example" + LinkedIn + "Back to top".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, pengalih bahasa, toggle gelap/terang, pagination, atau filter/sort/search.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10 (isi Q&A, section 05, isi video showreel, posisi toggle suara, href nav, carousel kutipan + tab Customer/Dealer, posisi heading "THE OPPORTUNITY", URL tautan footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live, stok, atau feed yang tercatat di situs ini; showreel adalah satu-satunya elemen media dan tidak ter-render saat observasi.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien gelap dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Isi Q&A dan section 05 sengaja TIDAK dikarang — keduanya ditandai sebagai hilang dan menunggu observasi ulang.
