# LAPORAN PERBEDAAN — Replika vs Situs Asli: Strata Treasury
# URL: https://stratatreasury.example
# JENIS SITUS: Company profile / landing page (multi-page, fintech Pay by Bank B2B)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (12 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 25 (23 Nov 2026) — 15 gerakan terverifikasi, 7 belum teramati (5 BELUM TERAMATI + 2 TIDAK terverifikasi: video hero frame hitam meski timecode maju, menu Products blur tanpa isi panel); stats live "$39b"/"13k+" vs snapshot 22 Nov.
# Catatan: hex yang dipublikasikan Pagefolio adalah VERBATIM dari halaman detail
# Pagefolio; hex lain adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/01-stratatreasury/stratatreasury/) terhadap dokumen
# spesifikasi Fase 2 (replika-stratatreasury-spesifikasi.md) dan kedua berkas observasi
# (pagefolio-research-2026-11-22.md bagian Strata Treasury; pagefolio-fase-0-batch1-2026-11-22.md
# bagian 01. Strata Treasury), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 25 KB), payment.html, travel.html,
  articles.html (masing-masing ~13 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci yang terekam terkonfirmasi ada di
  index.html ("Smarter Payments with Strata Treasury", "Across 33 markets",
  "We serve over 9,000 merchants", "Select your bank", "Authorise", "Confirm",
  "Done", "Data protection", "Compliance", "Incident management", "Testing",
  "1/7", "© 2026 Strata Treasury Group AB", "9,000 merchants", "33 markets").
- Yang paling merusak kemiripan: sebagian besar isi halaman (teks section fitur,
  isi carousel, isi accordion, judul artikel, isi halaman Payment/Travel/Articles)
  TIDAK terekam verbatim dalam observasi research + Fase 0, sehingga replika
  memakai penanda "[not captured]" yang jujur di tempat-tempat itu — bukan teks
  karangan. Foto/video asli diganti stand-in gradien/siluet.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Features, Articles | Foto asli: tangan dengan laptop, skyline kota, foto di bawah kartu frosted, gambar artikel; video "We are Strata Treasury" | Semua foto/video diganti stand-in gradien (tile biru/navy, thumb gradien) dan tombol play tanpa video | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto/video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Payment, Travel, Articles | Seluruh isi halaman | Halaman produk Payment, vertikal Travel, dan daftar artikel /blog dengan section-sectionnya | Hanya header/footer yang sama + judul halaman + penanda "[not captured]" — isi section kosong | Observasi ulang ketiga halaman live dan salin tiap section verbatim (judul, teks, angka, gambar), lalu isi halaman | High |
| 3 | Homepage | Features (hijau pucat) | Section hijau pucat dengan kartu abu frosted di atas foto, berisi judul + teks | Tiga kartu berisi penanda "[Feature card — title not captured]" | Observasi ulang section fitur dan salin judul + isi tiap kartu verbatim | High |
| 4 | Homepage | Carousel case study | Carousel case study dengan slide-slide berisi studi kasus | Satu slide penanda "[Case study — title not captured]"; jumlah slide tidak diketahui | Observasi ulang carousel case study: catat jumlah slide, judul, dan isi tiap slide | High |
| 5 | Homepage | Security accordion | "Data protection" expanded dengan isi teks; "Compliance", "Incident management", "Testing" collapsed dengan isi teks | Model accordion benar (Data protection terbuka, tiga lainnya tertutup) tapi isi keempat item berupa penanda "[not captured]" | Observasi ulang: buka tiap item accordion dan salin isi teksnya verbatim | High |
| 6 | Homepage | Latest articles | Tiga kartu artikel dengan judul, tanggal, gambar, ringkasan | Tiga kartu dengan penanda "[Article title not captured]" dan thumb gradien | Observasi ulang: salin judul, tanggal, dan ringkasan ketiga artikel terbaru | High |
| 7 | Homepage | Hero — kartu gelap | Kartu gelap berisi "Across 33 markets", "We serve over 9,000 merchants", "Join leading companies…" (kalimat lengkap) | Dua teks pertama verbatim; kalimat ketiga tampil terpotong "Join leading companies…" seperti di catatan | Observasi ulang kartu hero dan salin kalimat lengkap "Join leading companies…" | Medium |
| 8 | Homepage | Statement | Kalimat lengkap "We are the Pay by Bank leader…" dengan scroll-linked colour reveal kata demi kata | Kalimat tampil terpotong seperti di catatan; efek reveal kata demi kata hitam → abu sudah dibangun | Observasi ulang statement dan salin kalimat lengkapnya | Medium |
| 9 | Homepage | CTA gelap | "Raise conversion today…" (kalimat lengkap) + tombol (tidak terekam) | Kalimat tampil terpotong; tombol "Get started" ditambahkan sebagai pendekatan (tombol CTA di section ini TIDAK terekam) | Observasi ulang CTA: salin kalimat lengkap dan tombol yang sebenarnya; hapus tombol "Get started" bila aslinya tidak ada di section ini | Medium |
| 10 | Homepage | Carousel industri | 7 slide solusi industri dengan judul/isi tiap slide; counter "1/7"; Previous/Next | Model carousel benar (7 slide, Previous/Next, counter "1/7"); label slide memakai 7 nama industri dari footer — pemetaan ini BELUM TERVERIFIKASI | Observasi ulang tiap slide carousel dan salin judul + isinya; ganti label bila berbeda dari nama industri footer | Medium |
| 11 | Homepage | Logo marquee | Marquee 30 logo merchant (nama + gambar logo) | 30 slot abu bertuliskan "Merchant logo N — not captured" (gambar masih loading/blank saat observasi) | Observasi ulang marquee setelah logo termuat dan catat nama merchant | Medium |
| 12 | Homepage | How it works | 4 langkah dengan penjelasan tiap langkah + mockup layar ponsel berisi konten | 4 langkah verbatim + selector menukar judul mockup; penjelasan langkah dan isi mockup berupa penanda "[not captured]" | Observasi ulang tiap langkah: salin penjelasannya dan isi mockup ponsel | Medium |
| 13 | Homepage | Stats | Angka count-up + label persis tiap angka; hubungan "93 $bn" dengan "annual payments in $ billions" | Count-up 93 dan 275 dibangun (snapshot 22 Nov 2026, dicatat); keenam statistik tampil; label "transactions" di samping 275m adalah pendekatan — label persisnya tidak terekam lengkap | Observasi ulang section stats: salin label persis tiap angka dan konfirmasi apakah "93 $bn" = "annual payments" | Medium |
| 14 | Semua halaman | Responsif, dropdown, hover | Layout tablet/mobile; isi dropdown nav; state hover/aktif; state aktif toggle Business/Personal | Fallback responsif dasar (media query, menu disembunyikan di bawah 900 px) — layout ini ASUMSI, bukan hasil observasi; dropdown nav tidak dibangun (isinya tidak terekam) | Amati situs asli di viewport tablet/mobile, buka tiap dropdown nav, dan catat state aktif toggle; bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Homepage | Header — logo | Logo Strata Treasury (bentuk persis) | Logo teks "Strata Treasury." (huruf tebal + titik biru) sebagai pendekatan — bentuk logo persis tidak dideskripsikan di catatan | Amati logo asli (bentuk, warna, apakah ada simbol) dan samakan | Low |
| 16 | Semua halaman | Tipografi | Sans Serif (klasifikasi Pagefolio); tidak ada nama font yang dipublikasikan | Font sistem (Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 17 | Semua halaman | Warna | Palet Pagefolio verbatim (#18191A, #767677, #525252, #313134, #2A374B, #3A5269, #9CC0DA, #6AA2D3, #81A8C9, #0D1726) | Replika memakai palet Pagefolio verbatim untuk warna-warna yang dipakai; mint hijau pucat dan abu frosted adalah perkiraan visual dari deskripsi research | Tidak ada perbaikan — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: sticky putih, logo kiri, menu Products / Industries / Company / Resources / Help berurutan, toggle Business/Personal (pill hijau pucat), "Contact sales", tombol pill hitam "Get started", pemilih bahasa bendera UK.
- Hero: headline verbatim "Smarter Payments with Strata Treasury", collage tile sudut membulat, kartu gelap "Across 33 markets" dan "We serve over 9,000 merchants", tombol play video "We are Strata Treasury" (pemutar native, bukan Vidtube).
- Animasi hero: heading terurai huruf demi huruf; statement berubah warna kata demi kata hitam → abu saat scroll (scroll-linked reveal).
- Logo marquee: 30 item di halaman.
- "How it works": 4 langkah verbatim berurutan (Select your bank / Authorise / Confirm / Done), selector menukar mockup layar ponsel.
- Stats: latar hitam dengan peta dunia bertitik, angka count-up, statistik "1-in-4 online consumers in Europe", "90M consumers", "+45% purchase frequency", "2× average order value", "+14 pts conversion", counter "93 $bn" dan "275m transactions" sebagai snapshot 22 Nov 2026.
- Carousel industri: 7 slide, tombol Previous/Next, counter "1/7".
- Security accordion: model accordion benar — "Data protection" expanded, "Compliance", "Incident management", "Testing" collapsed.
- Tiga kartu artikel terbaru (jumlah dan posisinya benar; isinya belum terekam).
- CTA gelap: "Raise conversion today…".
- Footer: 7 kolom (Products, Industries, Company, Resources, Help, Legal, Personal) dengan isi tautan verbatim, "© 2026 Strata Treasury Group AB".
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing (CTA "Get started" / "Contact sales"); tidak ada toggle gelap/terang; tidak ada popup, banner cookie, newsletter, keranjang, atau checkout yang ditambahkan.
- Halaman di balik login (Strata Treasury Merchant Portal) TIDAK dibangun — dicatat sebagai batasan, bukan diisi karangan.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2–13 (isi halaman Payment/Travel/Articles, fitur, case study, accordion, artikel, kalimat hero/statement/CTA yang terpotong, slide carousel, marquee, mockup ponsel, label stats).

## Batasan yang jujur
- Isi di balik login: Strata Treasury Merchant Portal tidak bisa direplikasi — hanya dicatat keberadaannya.
- Data live: counter 93 $bn dan 275m transactions serta feed blog/berita adalah snapshot 22 Nov 2026, bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
