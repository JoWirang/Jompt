# LAPORAN PERBEDAAN — Replika vs Situs Asli: Klara Holm 81
# URL: https://klaraholm81.example
# JENIS SITUS: Company profile / portfolio agensi (brand identity, web design)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 — 3 gerakan terverifikasi (marquee kartu proyek otomatis, tumpukan testimoni mengipas saat diklik, load bertahap tanpa preloader), 1 klaim lama TIDAK terverifikasi (work carousel drag/scroll — live adalah marquee otomatis), 6 belum teramati; konflik marquee vs drag/scroll + grid work statis dicatat di §12.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/02-klaraholm81/klaraholm81/) terhadap dokumen
# spesifikasi Fase 2 (replika-klaraholm81-spesifikasi.md) dan berkas sumber
# (siteinspire-research-2026-11-22.md §2 dan siteinspire-fase-0-batch1-2026-11-22.md
# bagian 02), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), work.html, work/forkful.html, about.html, inquire.html
- Parse HTML: kelima file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html setelah
  HTML entity di-decode ("Klara Holm 81 creates compelling visual systems and imaginative digital
  experiences for ambitious brands ready to grow.", "Klara Holm 81 is the design practice of
  Klara Holm, focused on crafting brand systems and bringing them to life on the web.",
  kesepuluh nama proyek, "Coming Soon", keempat nama klien testimoni beserta afiliasinya,
  "Visit Website", "Case Study", "Learn More", "FOLLOW", kelima tautan sosial,
  "© 2026 Klara Holm 81 LLC", "Made with ♥ in Valmarin", "Klara Holm 81", "About / Work / Inquire").
- Yang paling merusak kemiripan: semua gambar proyek asli diganti panel gradien stand-in
  (foto berhak cipta tidak bisa disalin mentah), dan isi kutipan testimoni tidak tercatat
  verbatim sehingga tidak bisa direplikasi — keduanya dicatat sebagai perbedaan, bukan diisi karangan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Work — carousel | Kartu gambar full-bleed foto asli proyek (deep navy, olive green, peach, red-and-white stripes, fotografi floral) | Panel gradien/siluet stand-in (navy, olive, peach, stripes, floral-ish) — warna per proyek TIDAK tercatat, jadi pemetaan warna-ke-proyek di replika adalah tebakan visual, bukan fakta | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: observasi ulang, catat warna/gambar tiap proyek, lalu ganti stand-in dengan pengganti paling mirip yang berlisensi bebas | High |
| 2 | Homepage | Testimonials | Empat kutipan klien lengkap (teks kutipan) | Hanya nama + afiliasi klien; teks kutipan diganti penanda "[Quote text not recorded verbatim in observation…]" | Observasi ulang homepage, salin keempat kutipan verbatim, lalu isi carousel | High |
| 3 | Homepage | Testimonials | Kontrol carousel yang bisa diklik (bentuk kontrol tidak tercatat) | Tombol "← Previous" / "Next →" — bentuk kontrol ini ASUMSI, bukan hasil observasi | Amati kontrol carousel asli (panah/dot/teks) dan samakan; hapus asumsi | Medium |
| 4 | Homepage | Work — carousel | Tautan per kartu: "Visit Website" atau "Case Study" (pemetaan ke proyek tidak tercatat, kecuali Forkful → Case Study) | Semua kartu memakai "Visit Website" kecuali Forkful ("Case Study"); semua tautan "Visit Website" memakai href "#" (placeholder) | Observasi ulang tiap kartu: catat tautan mana yang "Visit Website" vs "Case Study" dan URL tujuannya; ganti placeholder "#" | Medium |
| 5 | Work | Halaman /work | Susunan section, judul halaman, dan teks intro halaman Work | Replika memakai judul "Work" + daftar 10 proyek sebagai baris (layout ini ASUMSI — susunan asli tidak tercatat) | Observasi ulang halaman /work dan bangun susunan persisnya; hapus asumsi layout | Medium |
| 6 | Case study | /work/forkful | Isi case study Forkful (deskripsi, gambar, hasil) | Hanya judul "Forkful" + penanda isi belum terekam | Observasi ulang /work/forkful, salin isi verbatim, lalu bangun halaman case study lengkap | Medium |
| 7 | About | Halaman /about | Isi halaman About | Hanya About line homepage + penanda isi belum terekam | Observasi ulang /about dan bangun isinya | Medium |
| 8 | Inquire | Halaman /inquire | Formulir kontak (field, urutan, placeholder) | Halaman kosong + penanda (tidak ada form yang dibuat — sesuai aturan jangan mengarang) | Observasi ulang /inquire, catat field form verbatim, lalu bangun formnya | Medium |
| 9 | Semua halaman | Header — perilaku scroll | Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat | Replika memakai header sticky (asumsi) | Amati perilaku header asli saat scroll dan samakan | Low |
| 10 | Semua halaman | Footer — tautan sosial & OVERVIEW | URL tujuan tautan sosial dan tautan "OVERVIEW" tidak tercatat | Semua tautan sosial memakai href "#" (placeholder); "Overview" → index.html (asumsi) | Observasi ulang href tiap tautan footer dan samakan | Low |
| 11 | Semua halaman | Tipografi & warna | Sans geometris wide-tracked + serif lembut; ivory/cream + near-black; tidak ada nama font atau hex yang dipublikasikan | Font sistem (generic sans/generic sans + generic serif) dan hex perkiraan (#f5f0e6 / #1b1815) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤700px: padding mengecil, kartu menyempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Klara Holm 81" kiri; menu "About / Work / Inquire" kanan, satu baris.
- Hero: emblem mata hitam (mata bergaya dengan iris memancar) di tengah di atas statement verbatim "Klara Holm 81 creates compelling visual systems and imaginative digital experiences for ambitious brands ready to grow." — serif besar, rata tengah, di atas bidang cream kosong yang besar. Tanpa tombol CTA.
- Work: carousel HORIZONTAL (strip scroll/drag, bleed di kedua tepi) — BUKAN grid vertikal. Kesepuluh proyek dalam urutan tercatat, termasuk The House That Ove Built dua entri (Ecomm dan Blog) dan Shared Days Navigator ("Coming Soon"). Judul + tautan "Visit Website"/"Case Study" muncul saat hover (fade in).
- Testimonials: carousel yang bisa diklik dengan keempat klien dalam urutan tercatat — Kelda Pryor; Dae-Ra Moon (Shopfront Theory); Corin Kessler (Solvane Renewables / Fernsoft); Bram Iverson (Mopetune). Isi kutipan TIDAK dikarang.
- About line: teks verbatim + tautan "Learn More".
- Footer: "FOLLOW" — Instagram, Pinterest, Behance, LinkedIn, Substack; "OVERVIEW / ABOUT / WORK / INQUIRE"; "© 2026 Klara Holm 81 LLC" dan "Made with ♥ in Valmarin".
- Arsitektur: multi-page (Home + Work + satu case study + About + Inquire) dengan navigasi antar-halaman yang berfungsi.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form di homepage, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 (isi kutipan testimoni, kontrol carousel, pemetaan tautan kartu, halaman Work/About/Inquire/case study, perilaku header, href footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang tercatat — konten portfolio statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Hex dan nama font tidak dipublikasikan di sumber mana pun — semua nilai di replika adalah perkiraan visual (item 11), bukan nilai stylesheet.
