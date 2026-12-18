# LAPORAN PERBEDAAN — Replika vs Situs Asli: Threadline Craft
# URL: https://threadlinecraft.example
# JENIS SITUS: Marketplace / direktori (marketplace data) dengan landing bergaya SaaS
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live Chrome (10 gerakan terverifikasi, 1 klaim marquee TIDAK terverifikasi, 5 belum teramati).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/14-threadlinecraft/threadlinecraft-ai/) terhadap dokumen
# spesifikasi Fase 2 (replika-threadlinecraft-ai-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md §4 + lapa-fase-0-batch2-2026-11-22.md §4),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 14 KB), estimator.html (kerangka, 3,7 KB), for-buyers.html (kerangka, 3,7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Monetize your data supply" — sekali di body, "Threadline Craft matches valuable data,
  code, technical expertise…", "Buy data and expertise directly from vendors, at
  transparent prices.", "Sell codebases, tasksets with their RL environments, and
  raw data.", "The new gold rush", ketiga testimoni verbatim, ketujuh pertanyaan FAQ,
  "Apply and list", "Get paid", "Track your earnings", "$5,000,000", "$2,500,000",
  "$220,000", "$110,000", "In demand", "In stock",
  "© 2026 Threadline Craft. All rights reserved."). Label list/sale: TIDAK ADA di replika
  — benar, karena tidak berlabel di capture.
- Yang paling merusak kemiripan: situs live TIDAK me-render CSS-nya saat observasi,
  sehingga desain hitam yang dimaksud (warna, tipografi, spacing, layout, gambar
  hero) tidak bisa diverifikasi live sama sekali — seluruh tampilan replika adalah
  pendekatan dari catatan tertulis + klasifikasi Gallery ("Black").

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section — desain visual | Desain hitam yang dimaksud (klasifikasi Gallery: Black; typeface neutral grotesque sans) — TAPI tidak ter-render saat observasi: halaman tampil sebagai dokumen putih polos, teks serif-fallback, link biru | Replika memakai desain hitam (latar ~#0A0A0A, panel ~#111111, teks putih, abu ~#8A8A8A, sans-serif sistem pendekatan neutral grotesque sans) berdasarkan klasifikasi Gallery + catatan tertulis | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi ulang dengan CSS ter-render. Amati ulang situs live sampai styling-nya termuat, lalu samakan warna, font, spacing, dan layout persisnya | Critical |
| 2 | Homepage | Hero — gambar | Dua gambar hero (isi tidak terverifikasi — pertama pending lalu gagal/tidak tersedia) | Dua panel pengganti gelap bertuliskan "[Hero image — not rendered during observation]" | Observasi ulang sampai gambar hero termuat; ganti panel dengan gambar pengganti paling mirip dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | FAQ — jawaban | 7 pertanyaan (collapsed); jawaban ada di situs asli tapi TIDAK DIBUKA saat observasi | Pertanyaan tampil sebagai accordion; jawaban berisi penanda "[Answer not captured — FAQ answers were not opened during observation.]" | Observasi ulang: buka ketujuh jawaban FAQ dan salin verbatim, lalu isi accordion | High |
| 4 | Estimator tools | Seluruh halaman | Halaman Estimator tools ada (tercantum di gallery tabs Gallery + nav/footer) — isinya TIDAK DIBUKA saat observasi | Hanya kerangka: header + footer + penanda "[Page content not observed…]" — TIDAK ADA isi estimator | Observasi ulang halaman Estimator tools dan bangun isinya dari catatan verbatim | High |
| 5 | For buyers | Seluruh halaman | Halaman For buyers ada (Fase 0) — isinya TIDAK DIBUKA saat observasi | Hanya kerangka: header + footer + penanda "[Page content not observed…]" — TIDAK ADA isi halaman | Observasi ulang halaman For buyers dan bangun isinya dari catatan verbatim | High |
| 6 | Homepage | Nav | KONFLIK CATATAN: Fase 1 mencatat "Product, Buy data, Estimator, Blog, Sign in, Start selling"; Fase 0 mencatat "Resources (dropdown), Estimator tools (dropdown), For buyers, Docs, Sign in, Sign up" | Replika mengikuti Fase 1 (nav sederhana, tanpa dropdown) | Verifikasi nav live (apakah ada dropdown Resources / Estimator tools, dan apakah "For buyers"/"Docs" ada di nav) lalu samakan | High |
| 7 | Homepage | Footer | KONFLIK CATATAN: Fase 1 mencatat kolom Product (Buy data, Estimator, Blog) / Company (About, Contact, Careers) / Legal (Privacy Policy, Terms of Service); Fase 0 mencatat kolom Estimator tools (Codebases, Company data) / Resources (For buyers, Docs, Blog, Contact, Careers) / Legal (Privacy, Terms, Trust) | Replika mengikuti Fase 1 | Verifikasi footer live lalu samakan kolom dan tautannya | High |
| 8 | Homepage | Daftar aset — harga | 10 aset, masing-masing dua angka (mis. "$5,000,000" / "$2,500,000"); mana list vs sale TIDAK BERLABEL di capture. Fase 0 mencatat kisaran "$68,000–$220,000 tampil" — angka $68,000 tidak ada di daftar Fase 1 | Kedua angka tampil apa adanya tanpa label; tidak ada angka $68,000 | Verifikasi label kedua angka (list/sale?) dan asal angka $68,000 di situs live; bila ada label, tambahkan persis seperti di situs | Medium |
| 9 | Homepage | Hero — headline | "Monetize your data supply" muncul DUA KALI di capture (artefak render tanpa CSS) | Headline ditulis SATU kali di body (kemunculan kedua hanya di <title> sebagai metadata halaman) | Sudah sesuai — duplikasi adalah artefak, bukan isi. Bila observasi ulang dengan CSS ter-render menunjukkan headline memang dua kali, baru ditulis dua kali | — |
| 10 | Semua halaman | Tipografi | Typeface neutral grotesque sans (menurut panel Gallery); berat font TIDAK TERVERIFIKASI (capture tanpa CSS memakai serif fallback) | Font sistem (Inter/Helvetica/Arial + sans-serif) sebagai pendekatan neutral grotesque sans; headline semibold/bold sedang | Bila nama/berat font teridentifikasi dari sumber tepercaya (stylesheet live), ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari klasifikasi Gallery, BUKAN dari stylesheet | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu menumpuk, nav disembunyikan di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Nav: tautan "Product", "Buy data", "Estimator", "Blog", "Sign in", "Start selling" (mengikuti Fase 1).
- Hero: headline "Monetize your data supply" SATU kali di body, subcopy verbatim, tombol "Start selling" dan "Buy data".
- "Buy": judul + teks "Buy data and expertise directly from vendors, at transparent prices." + tombol "Buy data".
- Daftar aset: kesepuluh aset dengan nama dan kedua angka persis, masing-masing bertag "In demand" dan "In stock", tanpa label list/sale yang dikarang.
- "How it works": tiga langkah verbatim ("Apply and list", "Get paid", "Track your earnings") + tombol "Start selling" dan "Buy data".
- "Sell": teks "Sell codebases, tasksets with their RL environments, and raw data." + tombol "Start selling".
- "The new gold rush": teks verbatim + tombol "Start selling".
- Testimoni: ketiga kutipan verbatim (Arlo $2M, Sena $500K, Jonah $1M+).
- FAQ: ketujuh pertanyaan verbatim, model accordion (collapsed), jawaban tidak dikarang.
- Footer: kolom Product / Company / Legal + socials X, LinkedIn, GitHub + "© 2026 Threadline Craft. All rights reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada subscription pricing, form, popup, banner cookie, newsletter, video, pengalih bahasa, toggle gelap/terang, filter/sort, atau pagination.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — PENTING di situs ini karena CSS tidak ter-render saat observasi pertama.
14. Observasi ulang dengan CSS ter-render untuk menutup item 1, 2, 6, 7, 8, 12 (desain hitam asli, gambar hero, nav, footer, label harga, layout tablet/mobile).
15. Observasi ulang halaman Estimator tools, For buyers, dan jawaban FAQ untuk menutup item 3, 4, 5.

## Batasan yang jujur
- Isi di balik login/paywall: Sign in / Sign up (akun marketplace) tidak dibangun isinya — hanya tautan/nav luarnya. Dicatat di spesifikasi §12.
- Data live: harga aset adalah snapshot observasi 22 Nov 2026, bukan harga live.
- Foto/gambar berhak cipta: gambar hero asli tidak bisa disalin — replika memakai panel pengganti dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Desain hitam replika adalah pendekatan dari klasifikasi Gallery, bukan hasil verifikasi visual live — batasan ini dicatat sebagai item Critical (item 1), bukan disembunyikan.
