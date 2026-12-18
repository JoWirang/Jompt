# LAPORAN PERBEDAAN — Replika vs Situs Asli: Grids (signalpresssystems.example)
# URL: https://signalpresssystems.example
# JENIS SITUS: Company profile / landing page (SATU halaman — halaman jualan kursus video berbayar "Grids — Signal Press Systems Season 03")
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 23 (cloud browser Env 1) — 11 baris: 5 Terverifikasi, 1 TIDAK terverifikasi (video trailer Signal Press Systems "Unable to play media"), 5 BELUM TERAMATI; intro load grid piksel menyusut, scroll pinned + demo maju langkah, hover blob foto, klik "More About Season" ke tab DES.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/16-grids/grids03-Signal Press Systems-agency/index.html)
# terhadap dokumen spesifikasi Fase 2
# (replika-grids03-obys-agency-spesifikasi.md) dan berkas observasi
# (research file Awwwards batch 3 bagian 6 + file Fase 0 bagian 6), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di
# bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage tunggal, ~20 KB, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Phychology" 1×, "Psychology" 0× — typo asli TIDAK diperbaiki; ke-19 durasi
  lecture 00–18 hadir; "(Coming…)" dan "~30:00" hadir; "4-Column Grid / 10 PX
  Gutter / 20 PX Margin"; "…but these tools are…"; paragraf About Project lengkap;
  keempat kartu penawaran; kredit footer lengkap; "Studio Lesson Series® × Signal Press Systems"
  dirender dari `Studio Lesson Series<sup>®</sup> × Signal Press Systems`; "GRIDS S03" dan
  "GRIDS ARE JUST TOOLS — POWERFUL" dirender huruf kapital lewat CSS
  text-transform dari teks sumber "Grids S03" / "Grids Are Just Tools — Powerful").
- TIDAK ADA karakter "$" di seluruh file — benar, tidak ada harga yang dikarang.
- Yang paling merusak kemiripan: tampilan loader tidak tercatat di observasi
  (replika tidak membangun loader sama sekali), dan konflik Fase 0 vs Fase 1
  (bio mentor / harga enroll / FAQ disebut Fase 0 tapi tidak tercatat di Fase 1,
  sehingga tidak dibangun).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Loader | ADA loader (elemen "Grids Loading" disorot Awwwards) — tapi tampilannya tidak tercatat di research file (warna, bentuk, animasi, teks, persen semua tidak tercatat) | TIDAK ADA loader — halaman langsung tampil | Observasi ulang situs asli, catat tampilan loader verbatim, lalu bangun loadernya | High |
| 2 | Homepage | Bio mentor / pricing-enroll / FAQ | Fase 0 menyebut urutan "bio mentor → preview 'Learn for Free' → pricing/enroll (harga ditampilkan di section enroll) → FAQ" | TIDAK DIBANGUN — research file Fase 1 tidak mencatat isi bio mentor, harga, atau isi FAQ apa pun, jadi ketiganya sengaja tidak dibuat (jangan dikarang) | Observasi ulang: pastikan apakah section-section itu memang ada di halaman live dan salin isinya verbatim, lalu tambahkan ke spesifikasi dan build | High |
| 3 | Homepage | Hero — pola blok | Pola blok geometris hitam-putih (WebGL/GSAP menurut Awwwards); perilaku animasi persisnya tidak tercatat | Pola blok hitam-putih statis yang dibuat JS (seeded, 12 kolom × 6 baris, beberapa blok span 2 kolom) — susunan bloknya adalah pendekatan, bukan salinan pola asli | Amati susunan dan animasi pola asli; samakan bila teramati (pola ini bukan foto berhak cipta, jadi bisa ditiru lebih dekat) | Medium |
| 4 | Homepage | Demo grid interaktif | Tiga kontrol (kolom / gutter / margin), nilai default "4-COLUMN GRID / 10 PX GUTTER / 20 PX MARGIN"; model kontrol persis (slider/tombol/klik angka) dan rentang nilai TIDAK tercatat | Kontrol berupa tombol pilihan: kolom 2/3/4/6/12, gutter 0/10/20/40 PX, margin 0/20/40 PX; readout berubah mengikuti pilihan; grid preview hitam-putih berubah sesuai nilai | Verifikasi model kontrol dan rentang nilai asli, lalu samakan (rentang tombol saat ini adalah asumsi) | Medium |
| 5 | Homepage | Lecture — tombol play | Baris lecture punya tombol play video (preview video di-host di platform Signal Press Systems eksternal) menurut Fase 0; perilaku dan tujuan tautan TIDAK terverifikasi | Tombol play "▶" per baris, menaut ke https://signalpresssystems.example (asumsi — tujuan tautan play tidak tercatat eksplisit) | Verifikasi tujuan tautan play asli (apakah ke halaman Signal Press Systems, modal video, atau player embed); ganti href bila berbeda | Medium |
| 6 | Homepage | Lecture — hover | Daftar lecture adalah indeks interaktif utama; hover per elemen ("Grids Hover" — Awwwards); efek hover persis TIDAK tercatat | Hover membalik baris jadi latar hitam + teks putih (pendekatan) | Amati efek hover asli dan samakan | Medium |
| 7 | Homepage | Pernyataan demo | "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" — kalimat TEREKAM TERPOTONG di research file | Ditulis persis seperti terekam (heading "GRIDS ARE JUST TOOLS — POWERFUL" + paragraf "…but these tools are…") | Observasi ulang dan lengkapi kalimat dari situs asli; jangan karang kelanjutannya | Medium |
| 8 | Homepage | CTA keluar | Semua CTA mengarah keluar ke https://signalpresssystems.example (dan #cta di sana); pembagian mana yang ke /grids/ dan mana yang ke /grids/#cta TIDAK dibedakan per tombol | Semua CTA (4 kartu + 19 tombol play) menaut ke https://signalpresssystems.example | Verifikasi href tiap tombol di situs asli; bila ada yang ke #cta, samakan | Low |
| 9 | Homepage | Hero — lettering vertikal "GRIDS" | Lettering vertikal "GRIDS" teramati; posisi persis tidak tercatat | Lettering vertikal di kanan hero (writing-mode vertical-rl), disembunyikan di layar ≤900 px | Verifikasi posisi asli; samakan bila berbeda | Low |
| 10 | Homepage | Tipografi | Display sans-serif sangat besar/tebal + sans kecil polos; situs sendiri mengkredit "OTF Signal Press Systems NG by Signal Press Systems" | Font sistem (Helvetica Neue/Helvetica/Arial, weight 900 untuk display) sebagai pendekatan — font Signal Press Systems NG tidak tersedia bebas | Bila font Signal Press Systems NG tersedia lewat sumber tepercaya, ganti; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Homepage | Warna | Hitam #000000 dan putih #ffffff (palet Awwwards) + latar off-white/abu pucat di section bawah (hex pasti tidak tercatat) | #000000 / #ffffff + off-white ~#F4F4F2 (perkiraan visual) untuk section demo dan About | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (media query: kartu 2 kolom ≤900 px, 1 kolom ≤560 px; lettering vertikal disembunyikan ≤900 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Homepage | Judul halaman | Title tag tidak tercatat di research file | Title memakai "Grids — Signal Press Systems Season 03" (asumsi dari teks hero) | Verifikasi title tag asli dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: "Studio Lesson Series® × Signal Press Systems" (kiri).
- Hero: teks "Grids — Signal Press Systems Season 03. 17 lectures. 4+ hours on grids and composition.", "Scroll to Explore" (kiri bawah), wordmark raksasa "GRIDS S03" yang tumpang tindih dengan daftar lecture, lettering vertikal "GRIDS".
- Lecture index: ke-19 baris 00–18 tampil sekaligus (bukan accordion) dengan nomor, judul, dan durasi verbatim — termasuk typo "Phychology" (tidak diperbaiki), "(Coming…)" dan "~30:00" pada lecture 18, dan "…" di akhir tiap judul.
- Demo grid: label "Set Up Columns / Choose Gutter / Add Margin" dan nilai default "4-COLUMN GRID / 10 PX GUTTER / 20 PX MARGIN"; demo interaktif mengubah grid sesuai pilihan.
- Pernyataan "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…" ditulis persis seperti terekam (terpotong, tidak dilengkapi karangan).
- About Project: paragraf lengkap verbatim, termasuk "2021" dan "more than 600,000 designers".
- Empat kartu penawaran 01–04 dengan teks verbatim lengkap dan CTA "More About Season" / "Enroll Now" / "Learn for Free" / "Enroll Now" yang menaut keluar ke signalpresssystems.example.
- Footer: kredit lengkap "Idea: Olena Orlenko / Design: Vadim Orlenko / Typography: OTF Signal Press Systems NG by Signal Press Systems / All rights reserved. ©2026 Signal Press Systems" + tautan Instagram (signalpresssystems.example/instagram) dan signalpresssystems.example.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga di mana pun (tidak ada "$" di file), tidak ada form, popup, banner cookie, newsletter, login, keranjang, checkout, pagination, pengalih bahasa, atau toggle gelap/terang. Bio mentor, FAQ, dan harga enroll tidak dibuat karena tidak tercatat di research file Fase 1.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 12, 13 (tampilan loader; keberadaan + isi bio mentor / harga enroll / FAQ; susunan dan animasi pola hero; model dan rentang kontrol demo; tujuan tautan play; efek hover lecture; kelanjutan kalimat demo; pembagian href CTA; layout tablet/mobile; title tag).

## Batasan yang jujur
- Isi di balik login/paywall: kursus berbayar berbasis akun ada di signalpresssystems.example — hanya tampilan luar halaman ini yang direplikasi; isi kursus dan alur enroll tidak bisa direplikasi dari halaman ini.
- Data live: tidak ada (konten statis; tanpa harga/feed live).
- Foto/gambar berhak cipta: hero memakai pola blok geometris (bukan foto) — pola ini dibangun ulang dengan CSS/JS sebagai pendekatan, bukan disalin; tidak ada foto lain yang tercatat di halaman ini.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
