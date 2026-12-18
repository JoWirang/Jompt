# LAPORAN PERBEDAAN — Replika vs Situs Asli: Ledgerly Two
# URL: https://ledgerlytwo.example
# JENIS SITUS: SaaS/dashboard (layanan yang menyimpan artikel dan mencetaknya sebagai digest kertas)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 10 (strip artikel scroll-linked + FAQ accordion terverifikasi live; carousel testimoni belum terkonfirmasi — klik slide 2 tidak mengubah quote; hero load/scroll reveal tidak terdeteksi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/19-ledgerly/ledgerly-press/) terhadap dokumen
# spesifikasi Fase 2 (replika-ledgerly-press-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/lapa-research-2-2026-11-22.md §9 dan
# ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md §9), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 19 KB), on-paper.html (3,6 KB), how-it-works.html (3,6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("For the reading you've been meaning to do.", "First one's on us — no sign-up, 3 minutes.",
  "The web is built for discovery, not deep reading.", "Made to mark up", "Curated by you",
  "Reads like a book", ""The single most useful addition to my daily workflow."",
  "Laurel Franco, AI Safety @ Pinboard Co", "Designed to be read, then re-read",
  "Add anything using the Ledgerly Two extension", "Queue", "Ship whenever you're ready", "Read",
  "The Next Evolution of the Reading List", "Hi, my name is Pranav.", "Pranav Sethi, Founder, Ledgerly Two",
  "What is Ledgerly Two?", jawaban FAQ pertama, kedelapan pertanyaan FAQ,
  "© 2026. Eastern Cell Labs Inc. All Rights Reserved.").
  Intro FAQ terkonfirmasi verbatim pada teks hasil render ("Everything you might want to know
  before your first issue. Can't find the answer you're looking for? Contact us").
- "$9" muncul 0 kali di build — benar, harga $9 TIDAK terverifikasi live dan tidak disajikan sebagai harga.
- Tidak ada warna oranye yang dipakai sebagai aksen — benar, oranye tidak terverifikasi live di hero.
- Yang paling merusak kemiripan: gambar asli (logo, foto issue, foto founder, logo institusi)
  diganti placeholder berlabel karena masih pending/blank saat capture, dan isi halaman
  On paper / How it works tidak terekam verbatim sehingga hanya dibangun header/footer-nya
  dengan penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Trusted by, section 3 istilah, Steps, Founder | Gambar asli: logo "Ledgerly Two", "A Ledgerly Two issue tucked into its envelope", logo NIT/Pinboard Co/Bayview University/University of Northgate/SouthMark Equity Partners/Attic Orbital, "A Ledgerly Two issue open on a desk, marked up by hand", gambar extension + contents page, tanda tangan + potret Pranav Sethi | Semua gambar diganti placeholder berlabel (kotak krem + deskripsi gambar + ikon garis sederhana) karena gambar masih pending/blank saat capture | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah, dan gambar aslinya sendiri belum pernah terlihat utuh di capture. Perbaikan terbaik: observasi ulang sampai gambar termuat, lalu ganti placeholder dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | On paper | Seluruh isi halaman | Isi halaman "On paper" yang sebenarnya (teks, gambar, layout) | Hanya header + footer + heading "On paper" + penanda "[Page content not captured verbatim…]" | Observasi ulang halaman On paper dan salin seluruh isinya verbatim, lalu bangun halamannya | High |
| 3 | How it works | Seluruh isi halaman | Isi halaman "How it works" yang sebenarnya (teks, gambar, layout) | Hanya header + footer + heading "How it works" + penanda "[Page content not captured verbatim…]" | Observasi ulang halaman How it works dan salin seluruh isinya verbatim, lalu bangun halamannya | High |
| 4 | Homepage | FAQ — jawaban no. 2–8 | Jawaban dari 7 pertanyaan yang collapsed ("How is it different than printing articles?", "Which browsers does it work on?", "How much does it cost?", "When am I charged?", "What can I save?", "What does it actually look like?", "How many articles can I include?") | Hanya pertanyaannya; jawaban ditandai "[Answer not captured verbatim…]" | Observasi ulang: klik tiap pertanyaan FAQ dan salin jawabannya verbatim, lalu isi accordion. Prioritas tertinggi untuk "How much does it cost?" karena menentukan apakah $9 dari ringkasan Lapa benar | High |
| 5 | Homepage | Carousel (section 3 istilah) | Carousel 3 slide; isi slide 2 dan 3 tidak terekam | Slide 1 memakai gambar yang dideskripsikan ("A Ledgerly Two issue open on a desk, marked up by hand"); slide 2 dan 3 memakai placeholder "[Slide 2/3 — image not captured verbatim]" | Observasi ulang carousel dan catat isi slide 2 dan 3, lalu ganti placeholder | Medium |
| 6 | Semua halaman | Header — "Add to Browser" | Tautan eksternal ke halaman ekstensi Ledgerly Two di Browser Extension Store (URL persis tidak terverifikasi) | Tautan ke halaman depan Browser Extension Store (https://ledgerlytwo.example) | Verifikasi URL persis halaman ekstensi dan ganti href-nya | Medium |
| 7 | Semua halaman | Header/footer — tautan | Href "About", "Contact", "Support", "Privacy Policy", "Terms of Use" (tidak terverifikasi); halaman About tidak dibangun dalam pass ini | Href "#" untuk semuanya; halaman About tidak ada | Verifikasi href tiap tautan; bangun halaman About bila isinya terekam verbatim | Medium |
| 8 | Homepage | Hero + Founder — "Build your first Ledgerly Two" | Tujuan tautan tidak terverifikasi (signup? ekstensi? anchor?) | href "#" | Verifikasi tujuan tautan dan samakan | Medium |
| 9 | Homepage | Founder story | Kalimat-kalimat terpotong ("…") di data halaman — teks lengkapnya tidak terekam | Kalimat terpotong disalin apa adanya dengan "…" (sesuai aturan: jangan dilengkapi) | Observasi ulang founder story sampai kalimat lengkap terekam, lalu ganti "…" dengan teks lengkap | Medium |
| 10 | Homepage | Section 3 istilah + Steps | Paragraf pembuka terpotong ("…The same articles…" dan "…ready to read…") | Disalin apa adanya dengan "…" | Observasi ulang dan lengkapi dari teks asli (bukan karangan) | Low |
| 11 | Semua halaman | Tipografi | Headline serif besar + body sans regular; Lapa mencantumkan Generic Sans; nama font serif tidak teramati | Serif Georgia/Times + sans "Generic Sans" dengan fallback sistem | Bila nama font serif teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna & layout | Hex adalah perkiraan visual dari screenshot; lebar container dan jarak section tidak tercatat | Replika memakai hex perkiraan yang sama dari spesifikasi; lebar container (1080 px) dan jarak section adalah pendekatan | Tidak ada perbaikan tanpa data stylesheet — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Ukur lebar/jarak dari capture bila tersedia | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav disembunyikan, grid jadi 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Homepage | FAQ — perilaku klik | Klik item FAQ selain yang pertama tidak terverifikasi penuh (klik "How much does it cost?" di sesi observasi menggulir ke FAQ dan item tetap collapsed) | Replika memakai accordion klasik: klik membuka item itu dan menutup yang lain | Verifikasi perilaku klik yang sebenarnya (apakah satu item terbuka sekaligus atau beberapa bisa terbuka) dan samakan | Low |
| 15 | Homepage | Steps 1 & 3 | Langkah 1 "Add anything using the Ledgerly Two extension" (hanya gambar, tanpa deskripsi teks) dan langkah 3 "Ship whenever you're ready" (tanpa deskripsi teks atau gambar yang terekam) | Dibangun persis seperti catatan: langkah 1 judul + gambar placeholder; langkah 3 judul saja | Sudah sesuai — tidak ada perbaikan; bila observasi ulang menemukan deskripsi/gambar, tambahkan | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "Ledgerly Two", menu "On paper" / "How it works" / "About" / "FAQs", tombol pill gelap "Add to Browser", satu baris.
- Hero: headline "For the reading you've been meaning to do.", subcopy "Ledgerly Two turns your open tabs into a beautifully typeset digest — ready to enjoy at leisure", tombol pill "Build your first Ledgerly Two", catatan "First one's on us — no sign-up, 3 minutes.", gambar hero sebagai placeholder berlabel.
- "Trusted by learners at" dengan keenam nama institusi/perusahaan.
- Section niat: heading + kedua kalimat verbatim.
- Tiga istilah "Made to mark up" / "Curated by you" / "Reads like a book" dengan deskripsi verbatim + tombol "Add to Browser" + carousel 3 slide dengan tombol "Go to slide 1 / 2 / 3".
- Testimoni: kutipan, atribusi "Laurel Franco, AI Safety @ Pinboard Co", "Trusted by engineers, researchers, and self-learners", tombol "Add to Browser".
- Empat langkah "Add anything using the Ledgerly Two extension" / "Queue" / "Ship whenever you're ready" / "Read" dengan deskripsi verbatim yang terekam (langkah 2 dan 4), tanpa deskripsi karangan untuk langkah 1 dan 3.
- Founder story: semua kalimat disalin apa adanya termasuk yang terpotong ("…"), tanpa dilengkapi; atribusi "Pranav Sethi, Founder, Ledgerly Two"; tombol "Build your first Ledgerly Two".
- FAQ: heading + intro verbatim, 8 pertanyaan berurutan, item pertama expanded dengan jawaban verbatim, sisanya collapsed ("+").
- Footer: logo "Ledgerly Two", "Contact" / "Support" / "Privacy Policy" / "Terms of Use", "© 2026. Eastern Cell Labs Inc. All Rights Reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada tabel harga (dan $9 tidak disajikan sebagai harga terverifikasi), tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top". Tidak ada aksen oranye.
- Model interaksi dipertahankan: FAQ tetap accordion (bukan semua tampil), carousel tetap carousel yang diklik.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9 (isi On paper/How it works/About, jawaban FAQ — terutama harga — isi slide carousel 2–3, URL ekstensi, tujuan tautan, kalimat founder lengkap).

## Batasan yang jujur
- Isi di balik login/paywall: layanan baca/cetak itu sendiri (akun / ekstensi Browser) tidak dibangun isinya — hanya tampilan luar (tombol "Add to Browser" sebagai tautan eksternal).
- Data live: tidak ada data live di homepage; harga $9 dari ringkasan Lapa TIDAK terverifikasi live dan tidak disajikan sebagai harga di build maupun laporan ini.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai placeholder berlabel dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Isi halaman On paper dan How it works tidak terekam verbatim — dibangun sebagai header/footer + penanda, mengikuti preseden halaman legal pilot ZIRKA.
