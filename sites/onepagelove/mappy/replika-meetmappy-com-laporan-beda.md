# LAPORAN PERBEDAAN — Replika vs Situs Asli: VectorView Systems (vectorviewsystems.example)
# URL: https://vectorviewsystems.example
# JENIS SITUS: Company profile / landing page untuk aplikasi mind-mapping Mac (multi-page: homepage + indeks Guides + artikel guide)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi animasi batch 31 (12 gerakan terdokumentasi, 4 belum teramati; klik kartu fitur tidak menghasilkan perubahan terlihat; halaman termuat langsung di #founder; teks lengkap typewriter founder kini teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/16-mappy/VectorView Systems/) terhadap dokumen spesifikasi
# Fase 2 (replika-meetmappy-com-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2-2026-11-22.md section 6 + onepagelove-fase-0-batch2-2026-11-22.md
# entri 6), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), guides.html (indeks Guides), guide-mind-mapping-on-a-mac.html (satu artikel guide)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Lectures are linear. Understanding isn't.", "The features I obsessed over.",
  "Go on, make a mess.", "Nobody likes subscriptions.", "Things you might be wondering.",
  "US$20", "Study plan", "Lectures", "Revision", "Exam", "#658CFF", "Size 16",
  "Made by Remy for visual learners.", kedelapan jawaban FAQ, keenam judul "Popular guides").
  "Mind mapping on a Mac" terkonfirmasi ada di guides.html dan di halaman artikel.
- Yang paling merusak kemiripan: slide hero pertama tidak terobservasi (halaman terbuka di
  #founder), isi slide Why selain headline tidak terekam, dan isi artikel guide + 47 dari
  53 judul guide tidak terekam — semuanya ditandai jujur di replika, bukan dikarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Slide pertama/hero | Ada slide sebelum founder atau tidak — tidak terobservasi terpisah; halaman terbuka langsung di #founder | Homepage dimulai di slide founder (oranye) | Observasi ulang: buka https://vectorviewsystems.example tanpa anchor dan catat apakah ada slide sebelum founder beserta isinya; tambahkan slide bila ada | High |
| 2 | Homepage | Think in connections (#why) | Hanya headline "Lectures are linear. Understanding isn't." yang terlihat; ruang kuning kosong di bawahnya — konten lebih lanjut tidak terekam | Hanya headline yang ditampilkan | Observasi ulang slide Why sampai bawah dan catat konten tambahannya (bila ada), lalu tambahkan | High |
| 3 | Guides | Indeks Guides | 53 guides dalam 6 topik, dengan pencarian dan filter topik; nama keenam topik terekam di situs asli | Hanya 6 judul yang terekam yang dicantumkan; 47 judul lain ditandai "[daftar 47 guide lainnya tidak terekam verbatim saat observasi]"; filter topik hanya punya tombol "All" karena nama topik tidak terekam | Observasi ulang indeks Guides: catat nama keenam topik dan ke-53 judul guide verbatim, lalu lengkapi daftar dan filter | High |
| 4 | Artikel guide | "Mind mapping on a Mac" | Artikel lengkap dengan isi | Hanya judul + penanda "[isi artikel tidak terekam verbatim saat observasi]" | Observasi ulang artikel dan salin isinya verbatim, lalu isi halaman | High |
| 5 | Homepage | Founder — foto | Kartu foto founder (sebagian besar kosong/putih saat observasi karena loading) | Blok gradien pengganti bertuliskan "[founder photograph — not rendered during observation]" | Observasi ulang sampai foto ter-render, deskripsikan isinya, dan ganti stand-in dengan pengganti paling mirip | Medium |
| 6 | Homepage | Founder — typewriter | Baris "I built" tertangkap di tengah pengetikan; teks lengkap setelahnya tidak terekam | Typewriter mengetik "I built" lalu berhenti | Observasi ulang baris typewriter sampai selesai dan catat teks lengkapnya; lengkapi animasi | Medium |
| 7 | Homepage | FAQ — jumlah kartu | Research file menulis "seven tilted white answer cards" tetapi mencantumkan delapan jawaban | Kedelapan jawaban ditampilkan (mengikuti isi yang tercantum, bukan angka "seven") | Cek ulang di situs asli: hitung kartu FAQ yang benar (7 atau 8) dan samakan | Medium |
| 8 | Homepage | Try it — mini editor | Demo editor live; perilaku edit, tombol "Auto layout", dan kontrol colour picker/size tidak diuji | Demo tampil statis; tombol "Auto layout" tidak punya perilaku (tidak diuji di observasi) | Uji interaksi editor di situs asli (edit node, Auto layout, ganti warna/ukuran) dan samakan perilakunya | Medium |
| 9 | Homepage | Video | Fase 0 menyebut video autoplay tanpa suara di homepage; isi dan posisi tidak dideskripsikan di research file | Tidak ada video di replika | Observasi ulang homepage: cari video autoplay, catat isi/posisinya, dan bangun setara | Medium |
| 10 | Semua halaman | Tipografi | Sans-serif sangat besar/heavy/tight untuk headline; One Page Love lists the Apple system font | Font sistem (Helvetica Neue/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot; label "#658CFF" adalah label swatch di demo, bukan palet situs | Replika memakai hex perkiraan yang sama dari spesifikasi; "#658CFF" hanya dipakai sebagai label swatch di demo | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak terverifikasi | Replika punya fallback responsif dasar (media query: sidebar jadi baris atas) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Legal & kontak | Halaman About the app, Support, Privacy, Terms ada (Fase 0); slug, URL App Store, dan alamat email "Email me" tidak terekam | Tautan-tautan itu memakai href="#" (tautan mati) dan tidak ada halaman legal yang dibangun | Observasi ulang footer/sidebar: catat slug dan alamat email, lalu bangun halaman legal dan perbaiki href | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: putih membulat persisten kiri atas, logo "VectorView Systems", tautan "Who made this?" / "Think in connections" / "Features" / "Try it" / "Pay once" / "Questions" / "Privacy & terms", tombol hitam "Get VectorView Systems".
- Transisi sidebar: klik tautan memicu pill raksasa berwarna berisi nama section berikutnya yang mengembang memenuhi layar, lalu slide tujuan tampil (sesuai observasi).
- Slide founder (oranye): typewriter "I built", "A map's a living thing, and every idea deserves a proper home.", "Hi, I'm Remy — a student who got tired of linear notes. So I built VectorView Systems, a mind-mapping app that thinks the way I do."
- Slide Why (kuning mustard): headline raksasa putih "Lectures are linear. Understanding isn't." — dan tidak ada konten tambahan yang dikarang di bawahnya.
- Slide Features (merah koral): "The features I obsessed over." / "Made by Remy for visual learners." + kelima kartu putih miring dengan teks verbatim lengkap, muncul satu per satu saat scroll.
- Slide Try it (pink salmon): "Go on, make a mess." / "This is a tiny slice of the real editor — the desktop app is the full thing." + demo mini editor: kanvas putih bertitik, "Study plan" (biru, selected) bercabang ke "Lectures" (kuning), "Revision" (oranye), "Exam" (pink), tombol "Auto layout", panel "#658CFF" dan "Size 16".
- Slide Pay once (biru): "Nobody likes subscriptions." + kartu harga "US$20 — One-time purchase", "No subscription. No hidden fees. Just VectorView Systems, forever.", "Built for macOS", "Every feature included", "Your maps stay yours", "Get VectorView Systems" dan "Download on the Mac App Store".
- Slide Questions (kuning keemasan): "Things you might be wondering." + kedelapan kartu jawaban putih miring dengan teks verbatim lengkap (bukan tujuh — mengikuti isi yang tercantum).
- Footer (bawah slide FAQ): "Made by Remy for visual learners.", "Popular guides" (keenam judul), "Legal and contact" (Guides, Email me, Support, Privacy policy, Terms of use).
- Indeks Guides: total "53 guides in 6 topics" tercatat sebagai fakta; pencarian berfungsi menyaring judul yang terekam; tidak ada judul karangan.
- Artikel guide: judul "Mind mapping on a Mac" + penanda jujur, tanpa isi karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, pengalih bahasa, toggle gelap/terang, atau tombol "back to top".
- Label swatch "#658CFF" TIDAK dipakai sebagai warna palet situs — hanya sebagai label swatch di demo, sesuai catatan observasi.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13 (slide pertama, isi slide Why, daftar guide lengkap + nama topik, isi artikel, foto founder, teks typewriter lengkap, jumlah kartu FAQ, perilaku editor, video autoplay, layout tablet/mobile, slug legal + email + URL App Store).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live/stok/feed di situs ini; demo editor adalah demo statis di dalam halaman.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (blok gradien) dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Konten yang tidak terekam (47 judul guide, nama topik, isi artikel, isi slide Why, teks typewriter lengkap) TIDAK dikarang — ditandai dengan penanda jujur di replika dan dicatat di sini.
