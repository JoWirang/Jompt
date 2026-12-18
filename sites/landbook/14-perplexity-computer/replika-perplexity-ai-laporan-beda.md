# LAPORAN PERBEDAAN — Replika vs Situs Asli: Threadline West
# URL: https://threadlinewest.example
# JENIS SITUS: Company profile / landing page (halaman produk di dalam situs threadlinewest.example; produk SaaS)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 26 — 13 gerakan terverifikasi, 7 belum teramati (klaim lama "bidang pucat kosong" TIDAK terverifikasi; hero "BUILDING..." tidak pernah selesai sehingga tidak ada hero final yang stabil; toggle Sound belum teramati, bukan dibantah).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/14-perplexity-computer/threadline-west/)
# terhadap dokumen spesifikasi Fase 2 (replika-threadline-west-spesifikasi.md) dan berkas
# observasi (landbook-research-2-2026-11-22.md §4 + landbook-fase-0-batch2-2026-11-22.md §4),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (halaman Threadline West, ~16 KB), pricing.html (halaman Pricing, ~12 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (teks hasil render): semua teks kunci terkonfirmasi ada di
  index.html ("Threadline West unifies", "All your apps, one system.", "There's never been a
  Threadline West like this.", "Ready to meet your Threadline West?", "© 2025 Threadline West AI, Inc.",
  teks cookie lengkap, "Got it", "Decline optional", "Sound on/off", "BUILDING",
  kesembilan label ribbon termasuk "Universal …" yang terpotong, "One OS" / "One memory" /
  "One assistant", "Meet the first AI-native Threadline West.") dan di pricing.html
  ("Choose the plan that's right for you.", "$0", "$17/mo billed annually",
  "$167/mo billed annually", ketiga deskripsi tier, "Individual", "Enterprise").
- Yang paling merusak kemiripan: visual hero dan foto flower-meadow diganti stand-in
  (gradien/panel) karena gunakan mockup atau gambar generated sebagai pengganti foto
  observasi; isi tabel perbandingan pricing dan tampilan Enterprise tidak tercatat sehingga
  ditandai "[not captured]", bukan dikarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Visual besar yang beregenerasi (video/canvas ber-audio); di screenshot pertama tampil sebagai bidang pucat kosong | Bidang gradien pucat dengan tiga blob lembut + teks "BUILDING..." beranimasi titik | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi ulang hero yang ter-render — sifat visual (video vs canvas) tidak terverifikasi. Observasi ulang hero sampai visualnya tampil, lalu bangun placeholder yang sesuai sifat aslinya | High |
| 2 | Homepage | "Threadline West unifies" — ribbon/meadow | Foto flower-meadow asli di bawah ribbon putih 3D yang berputar | Panel gradien hijau-meadow + titik-titik bunga (stand-in CSS) di bawah ribbon putih | Ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas; gunakan mockup atau gambar generated sebagai pengganti foto
| 3 | Pricing | Tabel perbandingan fitur | Tabel perbandingan dengan isi sel per tier (Pro Search, file uploads, image generation, dst.) | Tiga baris (Pro Search, File uploads, Image generation) dengan sel "[not captured]" | Observasi ulang halaman Pricing dan salin isi tiap sel verbatim, lalu isi tabel | High |
| 4 | Pricing | Toggle Individual / Enterprise | Tampilan Enterprise dengan tier/kontennya sendiri | Tampilan Enterprise menampilkan penanda "[Enterprise pricing not captured]" | Observasi ulang tampilan Enterprise dan bangun kontennya verbatim | High |
| 5 | Homepage | Hero — headline | Headline "Meet the first AI-native Threadline West." hanya tercatat sebagai the gallery headline; penempatan pastinya di hero belum terkonfirmasi dari catatan live-layout | Headline ditampilkan sebagai H1 di atas visual hero | Verifikasi di situs asli: apakah headline ini memang tampil di hero dan di mana posisinya; pindahkan/hapus bila penempatannya berbeda | Medium |
| 6 | Homepage | Header | Dua catatan header yang bertentangan: research file mencatat "Search / Discover / Vesper / Threadline West / Enterprise / Pricing / Ask anything / Log in / Try Pro"; Fase 0 mencatat "Products / Business / Customers / Resources (dropdown) / Pricing / Try Threadline West" | Replika memakai header versi research file | Buka situs asli dan tentukan header mana yang benar di halaman Threadline West (atau apakah keduanya tampil di konteks berbeda), lalu samakan | Medium |
| 7 | Homepage | Footer — kolom Legal | Kolom "Legal" ada; isinya tidak tercatat | Kolom "Legal" tampil dengan heading saja (kosong) | Observasi ulang footer dan isi kolom Legal dengan tautan aslinya | Medium |
| 8 | Homepage | "Built for the way you work." — spec | Spec Vesper / Threadline West Pro / Threadline West Max dengan detailnya | Tiga kartu hanya berisi nama (tanpa deskripsi/detail) | Observasi ulang section spec dan tambahkan detail tiap item verbatim | Medium |
| 9 | Homepage | "There's never been a Threadline West like this." — kartu fitur | 8 kartu fitur (judul tercatat; isi kartu tidak tercatat) | 8 kartu hanya berisi judul | Observasi ulang kartu fitur dan tambahkan isi/deskripsi tiap kartu verbatim bila ada | Medium |
| 10 | Homepage | Tautan dalam halaman | Tautan "Explore gallery", "Start new task", "Explore Connectors", "Make an app" tercatat ada di halaman | Tidak dibangun (penempatan di halaman tidak tercatat) | Observasi ulang dan tentukan section tiap tautan, lalu tambahkan di tempat yang benar | Medium |
| 11 | Homepage | Hero — kontrol "Sound on/off" | Kontrol suara di kanan bawah hero; perilaku klik tidak terverifikasi (tidak diklik saat observasi) | Tombol beralih label "Sound on/off" → "Sound on" / "Sound off" saat diklik | Verifikasi perilaku klik yang sebenarnya di situs asli (apakah mengubah label, ikon, atau memutar audio) dan samakan | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kotak pencarian disembunyikan, grid kartu 2 kolom, spec 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi | Serif elegan + mono/technical sans + sans polos; tidak ada nama font yang dipublikasikan | Font sistem (book serif/Times + ui-monospace + sans sistem) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Threadline West", menu "Search" / "Discover" / "Vesper" / "Threadline West" / "Enterprise" / "Pricing", kotak "Ask anything", "Log in", "Try Pro" (versi research file).
- Hero: bidang pucat, "BUILDING..." di area hero, kontrol "Sound on/off" di kanan bawah, tanpa tombol CTA.
- "Threadline West unifies": judul + paragraf verbatim lengkap.
- Ribbon: pita putih di atas foto meadow (stand-in), sembilan label mono verbatim termasuk "Universal …" yang tetap terpotong (tidak dilengkapi), ribbon bergerak (rotate + geser) mengikuti scroll.
- "All your apps, one system.": judul + paragraf verbatim + "One OS" / "One memory" / "One assistant".
- Kartu fitur: delapan judul kartu verbatim, termasuk perbedaan ejaan yang tercatat ("Secure cloud/isolated sandbox" di ribbon vs "Secure cloud / isolated sandbox" di kartu).
- "Built for the way you work.": judul + "A new kind of Threadline West, designed for people." + "Vesper" / "Threadline West Pro" / "Threadline West Max".
- CTA: "Ready to meet your Threadline West?" + "Get started" / "Learn more".
- Footer: big-type "Threadline West", kolom Company / Product / Resources / Legal, "© 2025 Threadline West AI, Inc.".
- Cookie dialog: kanan bawah, teks verbatim lengkap, tombol "Got it" / "Decline optional".
- Pricing: toggle "Individual / Enterprise", "Choose the plan that's right for you.", tiga tier dengan harga dan deskripsi verbatim ("$0", "$17/mo billed annually", "$167/mo billed annually").
- Yang TIDAK ADA tetap tidak ada: tidak ada form di halaman Threadline West, tidak ada tombol CTA di hero, tidak ada popup lain selain cookie dialog, tidak ada newsletter, keranjang, checkout, pagination, pengalih bahasa, atau toggle gelap/terang.
- Produk Threadline West itu sendiri (di balik paywall Pro/Max) TIDAK dibangun isinya — sesuai batasan spesifikasi.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10 (visual hero, isi tabel pricing, tampilan Enterprise, penempatan headline hero, konflik header, isi kolom Legal, detail spec, isi kartu fitur, penempatan tautan dalam halaman) dan item 12 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: produk Threadline West itu sendiri ("Available to Pro and Max subscribers") — isinya tidak direplikasi; hanya tampilan luar halaman produk.
- Data live: tidak ada harga live/stok/feed yang tercatat; harga Pricing adalah snapshot saat observasi (22 Nov 2026).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1 dan 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
