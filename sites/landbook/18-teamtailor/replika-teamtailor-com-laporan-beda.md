# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps East
# URL: https://signalopseast.example
# JENIS SITUS: SaaS / dashboard (applicant tracking system / platform hiring) — landing page
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 15 — marquee logo pelanggan, header menciut jadi floating pill, dan isi dropdown "Product" terverifikasi; 10 gerakan terdokumentasi, 3 belum teramati; tidak ada klaim lama yang dibantah; build perlu diperbaiki: baris logo jadi marquee terus-menerus, header jadi floating pill saat scroll, dan dropdown "Product" diisi panel yang terverifikasi (lihat §8A).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/18-teamtailor/signalops-east/) terhadap dokumen
# spesifikasi Fase 2 (replika-signalops-east-spesifikasi.md) dan berkas observasi
# (landbook-research-2-2026-11-22.md bagian 8 dan landbook-fase-0-batch2-2026-11-22.md
# bagian 8), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), pricing.html (halaman Pricing, quote-only)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("For hiring people.", "SignalOps East is the all-in-one hiring platform that helps you attract, hire and retain the best people — with less effort.",
  "The right hire can change everything.", "Hiring is hard. SignalOps East makes it easy.",
  "Stories from our customers.", "Ready to hire better?", "© 2025 SignalOps East AB",
  "Held to the highest security and privacy standards.",
  "We're on a mission to help companies hire the best people.",
  "4.6/5", "3,000+", "120+ countries", "Lantern Cars", "Glimmerpark", "Transitly",
  "Brightwell Aid", "Grillhouse Co", "Ledgerline", "Northstar Motors", "Softpaw", "Tonewerk", "Maison Lavande", "Oatfield", "Vireon Health",
  "Attract", "Hire", "Retain", "English (US)").
  Di pricing.html: "Let us give you a quote.", "Schedule a call to get your custom quote.",
  "Get a quote", "Trusted by 10,000+ companies", "Book a demo" — semua ada.
  TIDAK ADA harga apa pun di pricing.html — benar, pricing asli quote-only.
- Yang paling merusak kemiripan: foto asli diganti stand-in gradien/siluet (berhak cipta),
  isi deskripsi kartu fitur, isi customer story, dan isi form "Get a quote" tidak tercatat
  dalam observasi sehingga tidak ada di replika, dan halaman Product/Features serta
  Customers tidak dibangun pada pass ini.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Security, Features, Stories | Foto asli: dua orang di seberang meja dengan laptop bercahaya pink/magenta (hero full-bleed); foto telepon di atas meja (security); foto customer-story; mockup tablet/telepon produk | Semua foto diganti stand-in CSS (gradien pink/magenta + siluet dua orang + laptop bercahaya di hero; panel gradien di kartu story; mockup CSS di kartu fitur; siluet telepon di security) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Features — Attract / Hire / Retain | Kartu fitur dengan deskripsi isi (teks tidak tercatat dalam observasi) | Kartu hanya menampilkan judul + mockup; tanpa deskripsi | Observasi ulang homepage dan salin deskripsi tiap kartu verbatim, lalu tambahkan | High |
| 3 | Homepage | Stories — Lantern Cars / Glimmerpark / Transitly (+ 10 story lain) | Kartu case-study dengan isi story (kutipan/angka/detail; tidak tercatat dalam observasi) | Kartu hanya menampilkan nama story; isi diganti penanda "[content not captured verbatim]" | Observasi ulang tiap halaman customer-story dan salin isinya verbatim, lalu isi kartu | High |
| 4 | Pricing | Get a quote — form | Kartu "Get a quote" dengan area form (field tidak terender di observasi) | Area form ditandai "Form area — not verified" (kotak dashed, tanpa field) | Observasi ulang halaman Pricing sampai form terender, catat field/placeholder/tombol verbatim, lalu bangun formnya | High |
| 5 | Semua halaman | Product / Features, Customers | Halaman Product/Features dan Customers ada di situs asli (menu header + footer) | TIDAK dibangun — hanya tautan "#" di navigasi | Observasi halaman Product/Features dan Customers, tulis spesifikasinya, lalu bangun kedua halaman itu | High |
| 6 | Homepage | Header — navigasi | "Product" (dropdown), "Customers", "Pricing", "Resources", "About", "Log in", "Book a demo", "Try for free" — dengan URL tujuan masing-masing | "Pricing" menaut ke pricing.html (dibangun); Product/Customers/Resources/About/Log in/Book a demo/Try for free memakai href "#" (tujuan tidak tercatat) | Verifikasi URL tujuan tiap tautan dari situs asli, lalu ganti "#" dengan tautan yang benar | Medium |
| 7 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | Header dibuat sticky (asumsi fallback) | Amati situs asli saat scroll, lalu samakan perilaku headernya | Medium |
| 8 | Homepage | Testimonial — highlight | Frasa "us the structure, efficiency" di-highlight pink/green di tampilan live | Frasa yang sama di-highlight: "us the structure," pink dan "efficiency" hijau — pembagian warna antar kata adalah tafsir dari catatan "pink/green", bukan pengukuran per kata | Verifikasi warna highlight per kata di situs asli dan samakan | Medium |
| 9 | Homepage | Logo row | Baris logo (9 logo di observasi live); Fase 0 mencatat juga "Redgate FC", "Wildlands Trust", "Vantera", "Strider" sebagai logo pelanggan | Baris logo memakai 9 logo observasi live; 4 nama tambahan dari Fase 0 tidak dimasukkan (tidak digabung, sesuai spesifikasi) | Verifikasi apakah "Redgate FC", "Wildlands Trust", "Vantera", "Strider" ada di baris logo yang sama atau di bagian lain halaman, lalu samakan | Medium |
| 10 | Semua halaman | Tipografi & layout | Sans Serif ramah (nama font tidak dipublikasikan); lebar container, padding sisi, jarak antar-section tidak tercatat | Font sistem (neutral sans/neutral sans) sebagai pendekatan; container 1280 px + padding 32 px adalah asumsi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; ukur container/padding asli bila terverifikasi | Low |
| 11 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (menu disembunyikan di ≤900 px, kartu menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Pricing | Trusted by | "Trusted by 10,000+ companies" dengan logo (daftar logo tidak tercatat) | Teks "Trusted by 10,000+ companies" ada; daftar logo TIDAK ditampilkan (ditandai belum terverifikasi) | Observasi ulang halaman Pricing dan catat logo-logonya, lalu tambahkan | Low |
| 13 | Homepage | Stories — video Glimmerpark | Tombol Play di story Glimmerpark (video customer-story) | Tombol Play ada, tetapi klik tidak memutar apa pun (video tidak terobservasi) | Verifikasi video Glimmerpark dan bangun pemutarnya sesuai perilaku asli | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "SignalOps East", menu "Product" / "Customers" / "Pricing" / "Resources" / "About", "Log in", tombol "Book a demo" (hitam) dan "Try for free".
- Hero: headline "For hiring people." kiri bawah, copy "SignalOps East is the all-in-one hiring platform that helps you attract, hire and retain the best people — with less effort." kanan bawah, tombol "Book a demo" dan "Try for free".
- Logo row: "Brightwell Aid", "Grillhouse Co", "Ledgerline", "Northstar Motors", "Softpaw", "Tonewerk", "Maison Lavande", "Oatfield", "Vireon Health".
- Fitur: heading "The right hire can change everything.", sub-teks "Hiring is hard. SignalOps East makes it easy.", kartu "Attract", "Hire", "Retain" dengan mockup tablet/telepon.
- Stories: heading "Stories from our customers.", kartu "Lantern Cars", "Glimmerpark", "Transitly" plus 10 story lain dari Fase 0, dalam row SCROLL MENYAMPING (bukan carousel klik) — model interaksi dipertahankan.
- Stats: "4.6/5" (rating), "3,000+ hires per year", "120+ countries".
- Testimonial: "SignalOps East gives us the structure, efficiency and candidate experience we need to hire at scale." — "Head of Talent, global retailer", dengan highlight pink/green.
- Security: "Held to the highest security and privacy standards." + foto telepon di atas meja (stand-in).
- About us: "We're on a mission to help companies hire the best people."
- CTA: "Ready to hire better?" + "Book a demo" / "Try for free".
- Footer pink: big-type "For hiring people.", kolom Product / Customers / Resources / Company / Legal dengan isi kolom yang tercatat, pemilih bahasa "English (US)", "© 2025 SignalOps East AB".
- Pricing: quote-only — "Let us give you a quote.", "Schedule a call to get your custom quote.", kartu "Get a quote", tombol "Book a demo", "Trusted by 10,000+ companies". TIDAK ADA harga yang dikarang.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga publik, loader, popup, banner cookie, newsletter, filter/sort/search, pagination, peta, 3D, toggle gelap/terang, atau widget chat.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 12 (deskripsi fitur, isi customer story, form Get a quote, halaman Product/Customers, tujuan tautan, perilaku header, highlight testimoni per kata, logo tambahan, logo Pricing).

## Batasan yang jujur
- Isi di balik login: dashboard ATS (Log in) tidak dibangun — hanya tampilan luarnya yang dicatat.
- Data live: tidak ada harga live/stok/feed yang tercatat; angka stats adalah snapshot saat observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Halaman Product/Features dan Customers tidak dibangun pada pass ini karena isi verbatim-nya tidak cukup tercatat — dicatat sebagai batasan (item 5), bukan sebagai selesai.
