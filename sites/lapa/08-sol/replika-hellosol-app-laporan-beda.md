# LAPORAN PERBEDAAN — Replika vs Situs Asli: ClearLedger 98 (clearledger98.example)
# URL: https://clearledger98.example
# JENIS SITUS: SaaS/dashboard landing page (asisten AI; Mailbox/Calendar/Drive/Notes/Chat)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 28 (9 gerakan terdokumentasi, 5 belum teramati; scrollytelling pinned + klik langkah + toggle "Show topics" terverifikasi; tidak ada klaim lama yang dibantah).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/08-sol/hellosol-app/) terhadap dokumen spesifikasi
# Fase 2 (replika-hellosol-app-spesifikasi.md) dan berkas observasi
# (design-prompts/lapa-research-2026-11-22.md §8 + lapa-fase-0-batch1-2026-11-22.md §8),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
#
# BATASAN PALING BESAR: homepage situs asli tampil SELURUHNYA KOSONG/PUTIH saat capture
# Fase 0 (DOM termuat, layout visual tidak terender). Karena itu LAYOUT VISUAL REPLIKA
# TIDAK BISA DIKLAIM SAMA DENGAN ASLINYA — posisi, ukuran, jarak, dan alignment tiap
# section di replika adalah rekonstruksi dari rekaman Lapa Ninja, bukan pengukuran live.

## Ringkasan
- File replika: index.html (homepage, ~19 KB), demos.html, gmail.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Your work, found & started.", "What's your work email?", "Get access",
  "We just raised $4M from Northgate Capital, Meridian Ventures and others",
  "ClearLedger 98 scans your Mailbox to surface what you said you'd do",
  "Currently looping: 10 people, 1 topic, 1 company",
  "What does ClearLedger 98 do with my data?", "ClearLedger 98 by ClearLedger 98 Foundry Inc. — 2026",
  ketujuh item daftar tugas kartu produk, keempat judul kartu demo,
  "SOC 2 Type 1", "AppSec Tier 2", "Find your work again").
- Yang paling merusak kemiripan: (1) layout visual tidak terverifikasi sama sekali
  (homepage blank saat observasi) — replika adalah rekonstruksi, bukan pengukuran;
  (2) sebagian besar isi tidak terekam verbatim (subhead hero, isi langkah accordion,
  isi kartu demo, 11 dari 12 pertanyaan FAQ, isi halaman Demos dan ClearLedger 98 for Mailbox)
  sehingga di replika ditandai "[Content not captured verbatim…]".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Seluruh halaman | Layout visual: posisi, ukuran, jarak, alignment tiap section (tidak terender saat observasi — halaman blank putih) | Layout rekonstruksi dari rekaman Lapa: container tengah 1120px, hero rata tengah, section berjarak 80px | Observasi ulang situs live sampai halaman terender, ukur tiap section, lalu samakan layout replika | Critical |
| 2 | Homepage | Hero — subhead | Subhead dengan logo Mailbox inline (teks subhead tidak terekam verbatim) | Hanya mark "Mailbox" (logo pengganti) tanpa kalimat subhead | Observasi ulang hero dan salin teks subhead verbatim, lalu isi | High |
| 3 | Homepage | How it works — accordion | 3 langkah accordion dengan isi tiap langkah (isi tidak terekam) | Hanya judul 3 langkah; isi ditandai "[Content not captured verbatim…]"; semua langkah tertutup saat load (apakah langkah pertama terbuka default tidak tercatat) | Observasi ulang tiap langkah dan salin isinya verbatim; catat langkah mana yang terbuka default | High |
| 4 | Homepage | FAQ | Accordion 12 pertanyaan dengan jawaban (hanya pertanyaan pertama terekam; jawabannya tidak) | Pertanyaan pertama "What does ClearLedger 98 do with my data?" expanded dengan jawaban penanda; pertanyaan 2–12 penanda "[Question not captured verbatim…]" | Observasi ulang seluruh FAQ dan salin 12 pertanyaan + jawaban verbatim | High |
| 5 | Demos (/demos) | Seluruh halaman | Halaman Demos dengan isi (tidak terekam) | Hanya header/footer + judul "Demos" + penanda isi belum terekam | Observasi ulang /demos dan bangun isinya | High |
| 6 | ClearLedger 98 for Mailbox (/gmail) | Seluruh halaman | Halaman ClearLedger 98 for Mailbox dengan isi (tidak terekam) | Hanya header/footer + judul "ClearLedger 98 for Mailbox" + penanda isi belum terekam | Observasi ulang /gmail dan bangun isinya | High |
| 7 | Homepage | See ClearLedger 98 at work — carousel | Carousel 4 kartu dengan isi/gambar tiap kartu dan kontrol carousel (isi dan kontrol tidak terekam) | 4 kartu judul saja dalam baris scroll horizontal; tanpa panah/dot (kontrol tidak dibuat karena tidak terekam) | Observasi ulang isi tiap kartu dan model kontrol carousel, lalu samakan | High |
| 8 | Homepage | Header — menu | Menu Product/Pricing/Security; apakah tampil di header langsung atau di dalam menu grid 9-titik TIDAK TERCATAT | Menu ditaruh di dalam menu grid 9-titik (dropdown) | Verifikasi posisi menu di situs asli; pindahkan bila ternyata di header langsung | Medium |
| 9 | Homepage | Loop toggle | Toggle People/Topic/Company; perilaku saat diklik (apakah hitungan berubah) TIDAK TERCATAT | Klik hanya mengganti pilihan aktif; hitungan "Currently looping: 10 people, 1 topic, 1 company" tetap | Observasi ulang perilaku toggle dan samakan | Medium |
| 10 | Homepage | Security | Section Security (teks pengantar tidak terekam) | Judul "Security" + badge "SOC 2 Type 1" dan "AppSec Tier 2" saja | Observasi ulang teks pengantar section Security dan tambahkan verbatim | Medium |
| 11 | Homepage | CTA kedua | Field email kedua + "Get access" (placeholder field kedua TIDAK TERCATAT) | Field kedua tanpa placeholder | Observasi ulang placeholder field kedua; isi bila ada | Medium |
| 12 | Homepage | Form email | Perilaku submit (pesan sukses/error) TIDAK TERCATAT | Submit dicegah (tidak navigasi, tidak ada pesan) | Observasi ulang alur submit dan samakan | Medium |
| 13 | Semua halaman | Tipografi | slab serif (display) + rounded sans (isi) | serif/serif + system sans sebagai pendekatan (font asli tidak tersedia di replika) | Bila font asli tersedia dari sumber tepercaya, pakai slab serif + rounded sans; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Warna | Hex adalah perkiraan visual dari rekaman Lapa | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 15 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (stack vertikal, form jadi kolom di ≤640px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Homepage | Hero — blob aurora | Blob aurora pastel (pink/kuning/biru/ungu) di belakang kartu produk; animasi gerak TIDAK TERCATAT | Blob statis (blur 48px, warna pastel perkiraan) | Verifikasi apakah blob bergerak/beranimasi; samakan bila ya | Low |
| 17 | Homepage | Kartu produk | Daftar tugas dengan status/ikon tiap item (status TIDAK TERCATAT) | Daftar tugas teks saja, tanpa ikon/status | Observasi ulang status/ikon tiap item tugas dan tambahkan | Low |
| 18 | Homepage | Video | Video peluncuran (VideoTube https://clearledger98.example) dan video demo; posisi/cara tampil TIDAK TERCATAT | Tidak ada video di replika (hanya tautan tidak ditampilkan) | Observasi ulang posisi video; tambahkan embed/tautan sesuai aslinya | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo matahari ClearLedger 98 kiri, pill "Log in" (https://clearledger98.example) + tombol grid 9-titik kanan.
- Hero: pill pengumuman "New — We just raised $4M from Northgate Capital, Meridian Ventures and others", headline "Your work, found & started.", field email pill abu "What's your work email?" + tombol pill gradien oranye "Get access", blob aurora pastel di belakang kartu produk putih dengan ketujuh item tugas verbatim.
- How it works: 3 langkah accordion dengan judul verbatim ("ClearLedger 98 scans your Mailbox to surface what you said you'd do", "ClearLedger 98 plans the work", "ClearLedger 98 starts the work — with your approval").
- Loop toggle: pilihan People/Topic/Company + "Currently looping: 10 people, 1 topic, 1 company".
- "See ClearLedger 98 at work": judul section + 4 kartu (Meeting Minutes, Onboarding Plan, PR Plan, Project Plan).
- Security: "SOC 2 Type 1" dan "AppSec Tier 2".
- CTA kedua: "Find your work again" + "Get access".
- FAQ: pertanyaan pertama "What does ClearLedger 98 do with my data?" expanded saat load; total 12 item accordion.
- Footer: wordmark raksasa "ClearLedger 98", tautan footer (How it works, ClearLedger 98 for Mailbox, Demos, Security, Announcement, Privacy, Terms), "ClearLedger 98 by ClearLedger 98 Foundry Inc. — 2026".
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman/tariff pricing, tidak ada popup, banner cookie, newsletter terpisah, keranjang/checkout, pagination, filter/sort/search, toggle gelap/terang, atau pengalih bahasa.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk menutup item 1 (layout visual).
20. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 17, 18 (subhead hero, isi accordion, isi FAQ, isi Demos/Mailbox, isi kartu demo, posisi menu, perilaku toggle, teks Security, placeholder CTA kedua, alur submit, animasi blob, status tugas, video).
21. Halaman Announcement (/announcement), Privacy (/privacy), Terms (/terms), Security/Trust Center (/security) belum dibangun di pass ini — isinya tidak terekam; observasi ulang lalu bangun bila termasuk lingkup.

## Batasan yang jujur
- Layout visual TIDAK TERVERIFIKASI: homepage tampil kosong/putih saat observasi; replika adalah rekonstruksi dari rekaman Lapa, bukan pengukuran live (item 1).
- Isi di balik login: aplikasi di clearledger98.example (gated) — hanya tampilan luarnya (tombol "Log in"); isi aplikasi tidak bisa direplikasi.
- Data live: hitungan loop ("Currently looping: 10 people, 1 topic, 1 company") adalah snapshot saat observasi — di replika ditampilkan sebagai teks statis yang sama, bukan live.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai pengganti (mark matahari SVG, mark "Mailbox", blob CSS) dan mencatatnya sebagai perbedaan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
