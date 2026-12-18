# LAPORAN PERBEDAAN — Replika vs Situs Asli: Rivulet Ceramics Digital (rivuletceramicsdigital.example)
# URL: https://rivuletceramicsdigital.example
# JENIS SITUS: Portfolio / landing page (desainer web & brand), multi-page
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — live site TIDAK TERVERIFIKASI (fetch
# kena rate-limit HTTP 429) | Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live)
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini. Semua hex di
# replika adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/26-daniel-sun/daniel-sun/) terhadap
# dokumen spesifikasi Fase 2 (replika-daniel-sun-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 35 (6 gerakan terverifikasi, 7 belum teramati — hero statis, nav pinned, klik Story → /about; hover kartu Clerk inconclusive/off-screen, marquee logo belum terverifikasi; KONFLIK HERO BARU: hero live 23 Nov "Web & brand designer for SaaS and Web3 founders" berbeda dari hero Fase 0).

## Ringkasan
- File replika: index.html (Home, 10 KB), about.html (Story, 5 KB), clerk.html (Clerk, 7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "Hey! I'm Rivulet Ceramics Digital, a designer who brings trusted clarity into your web and
  brand experiences", tombol "Start a project with me", subhead "6+ years designing for
  tech founders. Seed to Series C, across fintech, dev tools, and Web3.", heading
  Services "Everything your product needs to be taken seriously", kedua deskripsi
  layanan yang terpotong ("…then comes shape structure, nav…" dan "…that make a site
  feel…"), "Companies I helped:" + Clerk/Moss/Caldera/Dibsy, ketujuh nama proyek
  (Clerk, Stimulate, Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby), footer
  "Currently open to collaborations" + "hello@rivuletceramicsdigital.example" + "Connect on socials"
  + keenam sosial, heading Story lengkap, awal paragraf Story
  ("Growing up in Ukraine, my design journey started with drawing =) As a teen, art
  and graffiti sparked…"), keempat section Story + kelima item "Life beyond design",
  judul halaman Clerk, heading "Clerk", subhead Clerk, dan kesembilan section Clerk
  termasuk "3.5k → 42k unique visitors a month" dan ketiga item "The work".
- Cek negatif lolos: hero lama Tole ("Create a brand or product website you'll be
  finally proud of", "Trusted by Y-Combinator") muncul 0× di ketiga file (build
  mengikuti Fase 0); tidak ada teks karangan (deskripsi layanan yang terpotong
  dibiarkan terpotong dengan penanda; isi section yang tidak tercatat diganti penanda).
- Yang paling merusak kemiripan: sebagian besar isi halaman tidak tercatat di kedua
  sumber (isi section Story, isi section Clerk, deskripsi layanan Brand identity /
  Illustration, deskripsi proyek), sehingga bagian itu hanya penanda — dan catatan
  Tole vs Fase 0 bertentangan soal hero dan arsitektur halaman.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Home | Hero | Gambar portrait/karakter desainer (dilaporkan galeri pihak ketiga) di atas gradien kuning | Stand-in gradien kuning dengan label "Portrait / character imagery — stand-in" | gunakan mockup atau gambar generated sebagai pengganti foto
| 2 | Home | Selected Work | Kartu proyek dengan gambar asli tiap proyek (Clerk, Stimulate, Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby) | Area gambar stand-in gradien + nama proyek saja; deskripsi/tag/tahun tidak dibangun | Observasi ulang daftar Work dan salin deskripsi, tag, dan tahun tiap proyek verbatim; ganti stand-in dengan gambar berlisensi | High |
| 3 | Home | Services | Deskripsi lengkap Web design dan Development | Deskripsi dibiarkan terpotong seperti tercatat di Fase 0 ("…then comes shape structure, nav…" / "…that make a site feel…") + penanda | Observasi ulang section Services dan salin kedua deskripsi lengkap verbatim, lalu ganti penanda | High |
| 4 | Home | Services | Deskripsi Brand identity dan Illustration | Penanda "[Description not recorded…]" — teks tidak dibangun | Observasi ulang dan salin kedua deskripsi verbatim, lalu ganti penanda | High |
| 5 | Story | Semua section | Isi "My approach", "What you get working with me", "What I believe", "Life beyond design" (selain 5 nama item) | Hanya nama section + 5 item (Gaming, Movies, Cooking, Plants, Music); isi berupa penanda | Observasi ulang /about dan salin isi tiap section verbatim, lalu ganti penanda | High |
| 6 | Clerk | Semua section | Isi "The problem", "The approach", "The result" (selain angka), "The work" (selain 3 item), "A website that had to sell trust", "Design system", "Pricing", "Customers" + gambar studi kasus | Hanya nama section + angka "3.5k → 42k unique visitors a month" + 3 item "The work"; isi berupa penanda; gambar berupa stand-in | Observasi ulang /clerk dan salin isi tiap section verbatim + ganti stand-in dengan gambar berlisensi, lalu ganti penanda | High |
| 7 | Semua | Halaman proyek lain | Halaman proyek Stimulate, Artem Astakhov, Reward Point, Dibsy, Caldera, Ruby ada di situs asli | TIDAK dibangun; tautan memakai href "#" dengan komentar penjelas | Observasi tiap halaman proyek dan salin isinya verbatim, lalu bangun halamannya | High |
| 8 | Home | Hero | Hero live (Fase 0): "Hey! I'm Rivulet Ceramics Digital…" + "Start a project with me" + subhead "6+ years…" | SAMA dengan Fase 0 | KONFLIK SUMBER: catatan Tole (gallery page Lapa) mengutip hero BERBEDA ("Create a brand or product website you'll be finally proud of." + "Trusted by Y-Combinator founders in fintech, e-commerce, and Web3."). Observasi ulang live dan tentukan apakah gallery page mengutip versi lama atau hero berubah | High |
| 9 | Home | Hero — trust line | TIDAK ADA trust line Y-Combinator di hero live (menurut Fase 0) | TIDAK ADA trust line di hero — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole mengutip trust line itu dari gallery page dan menyuruh menampilkannya. Aturan Moy: build mengikuti observasi live (Fase 0), bukan gallery page. Bukan bug; jangan "diperbaiki" dengan menambah trust line tanpa verifikasi live | — |
| 10 | Semua | Arsitektur | Multi-page (Works, Story /about, slug proyek) | Multi-page: index.html + about.html + clerk.html — SAMA | PENYIMPANGAN SADAR dari generation prompt Tole (format lama) yang merekomendasikan rebuild SATU halaman. Aturan Moy: jangan ubah arsitektur halaman. Bukan bug | — |
| 11 | Semua | Header / pill nav | Pill nav sticky dengan ikon matahari/bulan; fungsi ikon tidak terkonfirmasi | Pill nav sticky + ikon matahari/bulan STATIS (tanpa perilaku klik) — BUKAN toggle tema | Verifikasi fungsi ikon matahari/bulan di live site; bila ternyata toggle tema yang berfungsi, bangun perilakunya; bila bukan, biarkan statis | Medium |
| 12 | Semua | Warna & tipografi | Palet dan font situs asli | Hex (#FFD400, #FBF9F3, #111111, dst.) adalah PERKIRAAN VISUAL; nama font tidak diklaim (sans-serif sistem) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/font yang dipublikasikan situs; jangan klaim perkiraan sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Home | Strip klien | "Companies I helped:" — Clerk, Moss, Caldera, Dibsy | Label + keempat nama sebagai teks tebal (bentuk logo vs teks tidak tercatat) | Verifikasi bentuk strip (logo vs teks) di live site; samakan bila berupa logo | Medium |
| 14 | Semua | Footer / tautan sosial | Tautan sosial X, Instagram, LinkedIn, Threads, Pinterest, Dribbble dengan URL masing-masing | Label sosial benar; URL memakai href "#" (URL tidak tercatat) | Observasi ulang footer dan catat URL tiap tautan sosial; ganti href "#" | Medium |
| 15 | Semua | Tautan "Let's chat" / "Start a project with me" | Tujuan tautan tidak tercatat | Keduanya memakai mailto:hello@rivuletceramicsdigital.example (email terverifikasi di footer) sebagai pendekatan | Verifikasi tujuan tautan di live site; ganti bila berbeda (mis. halaman kontak / formulir) | Medium |
| 16 | Semua | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav merapat, grid menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 18 | Semua | Loader / perilaku load | Halaman ter-render putih kosong saat pertama load, konten muncul setelah sesaat (Fase 0) | Tidak ada layar loader; konten langsung tampil | Amati perilaku load (reload 2×, dari frame pertama) — bila ada loader yang didesain, bangun sesuai observasi; bila hanya artefak framework, biarkan seperti ini | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur multi-page: Home + Story (/about) + halaman proyek Clerk — mengikuti Fase 0, bukan rekomendasi satu halaman Tole.
- Header/pill nav: wordmark "Rivulet Ceramics Digital", tautan Works / Story, CTA "Let's chat", ikon matahari/bulan statis (bukan toggle).
- Hero: headline verbatim Fase 0, tombol "Start a project with me", subhead "6+ years designing for tech founders. Seed to Series C, across fintech, dev tools, and Web3."; TANPA trust line Y-Combinator (sesuai live site, bukan gallery page).
- Services: heading verbatim + empat nama layanan + kedua deskripsi yang terpotong dibiarkan terpotong apa adanya.
- Strip klien: label "Companies I helped:" + Clerk, Moss, Caldera, Dibsy.
- Daftar Work: ketujuh nama proyek dalam urutan tercantum Fase 0.
- Footer: "Currently open to collaborations", "hello@rivuletceramicsdigital.example", "Connect on socials" + X, Instagram, LinkedIn, Threads, Pinterest, Dribbble.
- Story: heading lengkap verbatim, awal paragraf verbatim (terpotong apa adanya), keempat nama section, kelima item "Life beyond design".
- Clerk: judul halaman, heading "Clerk", subhead lengkap, kesembilan nama section, angka "3.5k → 42k unique visitors a month", ketiga item "The work".
- Tema terang (putih/off-white, tipe hitam, aksen kuning); tidak ada toggle tema yang terkonfirmasi; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa; tidak ada login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, testimonial/quote.
- Perbaikan audit format lama Tole (rebuild satu halaman, tambah CTA "Start a project", judul proyek placeholder yang dikarang, "perbaiki" kontras kuning) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
20. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 11, 13, 14, 15, 16, 18 (deskripsi layanan, isi Story, isi Clerk, halaman proyek lain, konflik hero, fungsi ikon matahari/bulan, bentuk strip klien, URL sosial, tujuan tautan CTA, layout tablet/mobile, perilaku load).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien untuk portrait desainer, gambar proyek, dan gambar studi kasus Clerk, dan mencatatnya sebagai perbedaan (item 1, 2, 6).
- Hex adalah perkiraan visual, bukan nilai stylesheet; nama font tidak dipublikasikan situs — dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
- Catatan Fase 1 Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED (fetch kena rate-limit 429) — Fase 0 adalah sumber utama; konflik Tole-vs-Fase 0 dicatat di spesifikasi §12 dan laporan ini (item 8, 9, 10).
