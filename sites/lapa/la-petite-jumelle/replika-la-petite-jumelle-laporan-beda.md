# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kestrel Works Works (kestrelworksworks.example)
# URL: https://kestrelworksworks.example
# JENIS SITUS: Company profile / portfolio (produsen packaging & stand, Athens, Yunani)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan dari stylesheet. Tidak ada nama font
# yang dipublikasikan di sumber mana pun.
# PERINGATAN KRITIS: situs asli digerakkan Canvas/WebGL dan konten kanvasnya ter-render
# PUTIH KOSONG di browser Fase 0 — hampir semua konten visual TIDAK TERVERIFIKASI.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/06-la-petite-jumelle/la-petite-jumelle/)
# terhadap dokumen spesifikasi Fase 2 (replika-la-petite-jumelle-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 8 (6 Terverifikasi, 2 BELUM TERAMATI, 7 klaim lama tidak terverifikasi). Identitas situs dikoreksi: studio luxury-packaging Yunani, bukan café Paris.

## Ringkasan
- File replika: index.html (homepage), work.html (Work), company.html (Company — kerangka)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (heading "Passion for perfection", gerbang "CLICK TO ENTER", "SKIP", "SCROLL TO EXPLORE",
  subhead terpotong "Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY
  PACKAGING SOLUTIONS & STANDS, ALWA…", keenam layanan Fase 0, kesepuluh nama proyek,
  heading "Clients" + 16 nama klien Fase 0, heading "Awards" + "2025 PACKAGING AWARDS
  PACKAGING COMPANY OF THE YEAR", alamat footer, "+30 210 689 44 70",
  "hello@kestrelworksworks.example", "© 2026 Kestrel Works Works. All rights reserved. Made by
  Big Horror + Neundex. Photos by D. Poupalos", "Ermis Awards Winner", "WE USE COOKIES",
  "Toggle Dark Mode", "GR", "Terms of Use", Instagram/Facebook/LinkedIn, "Get directions",
  "Top"). Work: filter "All Projects" / "Packaging" / "Stand" + 10 proyek + footer/cookie
  terkonfirmasi. Company: penanda "[Company page content — not recorded]" terkonfirmasi.
- Cek negatif lolos: subhead hero yang terpotong TIDAK dilengkapi (0× "always based on its
  customer's needs", 0× "creativiness" di ketiga file HTML); nomor Tole "+30 210 2475500"
  muncul 0×; daftar klien 50 nama Tole (APIVITA, ESTEE LAUDER, PANIK RECORDS) muncul 0×;
  label layanan Tole ("Packaging innovation", "Industrial design", "Sustainable & eco-friendly")
  muncul 0×; tidak ada "Request a quote" atau form enquiry; tidak ada visual kanvas karangan
  (semua area kanvas memakai penanda eksplisit).
- Yang paling merusak kemiripan: konten kanvas situs asli TIDAK TERVERIFIKASI (render putih
  kosong di Fase 0) — hero video, foto proyek, isi halaman Work dan Company tidak bisa
  dibandingkan; dan tiga konflik sumber (nomor telepon, daftar klien, daftar layanan)
  yang hanya bisa diselesaikan dengan observasi ulang live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Kanvas / visual | Situs digerakkan Canvas/WebGL: gerbang "CLICK TO ENTER", intro logo, hero video, fotografi full-screen proyek | Struktur teramati (gerbang, intro, nav, footer) + penanda "[Canvas area — hero visual not verified]" dan stand-in netral; TIDAK ADA visual kanvas yang direplikasi | Observasi ulang di browser yang mendukung WebGL/kanvas situs ini, scroll penuh, screenshot tiap section; bangun visual kanvas sesuai hasil observasi dan ganti penanda | Critical |
| 2 | Homepage | Hero — subhead | Subhead dimulai "Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS & STANDS, ALWA…" (terpotong di ekstraksi Fase 0); Tole mencatat paragraf intro lengkap dengan kata-kata awal yang sama | Subhead tampil TERPOTONG persis seperti Fase 0; paragraf lengkap Tole HANYA dicatat di spesifikasi §7.5/§12, TIDAK dirender di build | Observasi ulang live: salin subhead hero sampai habis dan pastikan apakah subhead dan paragraf intro adalah blok yang sama atau dua blok berbeda; baru lengkapi bila terverifikasi sebagai blok terpisah | Critical |
| 3 | Homepage | Clients | Daftar klien live | Daftar Fase 0 (16 nama: Coca-Cola, JDE, Nestlé, Heineken, Unilever, Mondelez, Pernod Ricard, AB InBev, L'Oréal, Danone, Nestlé Health Science, AB Vassilopoulos, Sklavenitis, Masoutis, Metro, Lidl) | KONFLIK SUMBER: Tole mencatat 50 nama (APIVITA, ESTEE LAUDER, KORRES, … PANIK RECORDS) yang hampir tanpa irisan. Observasi ulang live dan salin daftar klien lengkap; tentukan apakah ada dua daftar berbeda atau salah satu kedaluwarsa | Critical |
| 4 | Homepage | Footer — telepon | Nomor telepon live | "+30 210 689 44 70" (Fase 0) | KONFLIK SUMBER: Tole mencatat "+30 210 2475500". Observasi ulang live; kemungkinan salah satu kedaluwarsa atau keduanya dipakai di tempat berbeda (header vs footer) | High |
| 5 | Homepage | Layanan | Daftar layanan live | Daftar Fase 0 (Packaging, Stand, Promotional Items, Print & Decoration, Logistics, 3D Rendering) | PERBEDAAN SUMBER: Tole mencatat enam label berbeda ("Packaging innovation", "Industrial design", "Packaging & Rigid boxes", "Stands & displays", "Sustainable & eco-friendly", "packaging solutions"). Observasi ulang live; tentukan apakah dua kelompok berbeda atau observasi berbeda | High |
| 6 | Work | Halaman Work | 32 halaman proyek dengan filter All Projects / Packaging / Stand + kotak pencarian; heading dan isi grid live | Filter + kotak pencarian + 10 proyek tercatat (dari grid homepage Tole) + penanda; heading/paragraf pengantar TIDAK dibangun (tidak tercatat — kanvas kosong) | Observasi ulang /work/ di browser yang mendukung kanvas: salin heading, paragraf pengantar, dan ke-32 nama proyek + URL-nya; bangun grid lengkap | High |
| 7 | Work | Filter kategori | Filter Packaging / Stand mengubah isi halaman | Tombol filter mengubah status aktif + menampilkan penanda "[Filter category — not verified]"; daftar tetap menampilkan proyek tercatat | Pemetaan tiap proyek ke Packaging vs Stand TIDAK tercatat di sumber mana pun — observasi ulang dan catat kategori tiap proyek, baru bangun perilaku filter yang sebenarnya | High |
| 8 | Company | Halaman Company | Isi halaman /company/ live | Hanya kerangka (header/footer + penanda "[Company page content — not recorded]"); TIDAK ADA copy perusahaan yang dibangun | Observasi ulang /company/ di browser yang mendukung kanvas: salin heading + semua paragraf verbatim, lalu bangun halamannya | High |
| 9 | Homepage | Hero — video | Dua kata ("Passion", "perfection") masing-masing didukung video (La-Petite-Jumelle-1-1.mp4, lpj_3_1.mp4 — nama file menurut Tole) | Kata-kata sebagai teks besar di atas latar netral + penanda area kanvas (nama file video disebut di penanda); TIDAK ADA video yang diputar | Amati isi kedua video, perilaku autoplay, dan suara di live site; pakai video asli berlisensi atau stand-in yang paling mirip dan catat tetap sebagai perbedaan | High |
| 10 | Homepage, Work | Project grid | Foto proyek asli (full-screen photography) | Stand-in netral (gradien + label "[Project image — not observed…]") | Tidak ada perbaikan tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 11 | Homepage | Header / nav | Label nav live | Tautan memakai nama halaman Fase 0 (Work, Company, Awards, Blog, Sustainability, Contact); Awards/Blog/Sustainability/Contact memakai href "#" (tidak dibangun) | Label nav TIDAK terverifikasi di kedua sumber — observasi ulang header dan catat label + urutan persisnya; bangun halaman Awards, Blog, Sustainability, Contact bila isinya tercatat | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#f7f5f2, #1a1a18, #8a7a5c, dst.) dan stack serif sistem (Georgia) sebagai pendekatan; palet mode gelap = inversi netral (pendekatan) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex atau nama font yang dipublikasikan di sumber mana pun; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Gerbang + intro | Gerbang "CLICK TO ENTER", intro logo ("SKIP", "SCROLL TO EXPLORE") | Gerbang + intro dibangun sebagai overlay dengan teks tercatat; bentuk visual logo dan warna latar gerbang/intro TIDAK tercatat sehingga memakai latar netral polos | Amati gerbang dan intro dari frame pertama (reload 2×): catat warna latar, bentuk logo, dan elemen lain; samakan | Medium |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile (gambar mobile Home-Mobile.jpg, Mob-Home-Fullscreen-2.jpg disebut Tole), lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Toggle bahasa "GR" | Toggle bahasa GR (Yunani/Inggris) | Tombol "GR" ada; klik hanya mengganti atribut lang (tidak ada teks Yunani yang tercatat, jadi tidak ada terjemahan) | Amati perilaku toggle di live site dan salin teks Yunani yang tampil; baru bangun pergantian bahasanya | Low |
| 16 | Semua halaman | Toggle Dark Mode | Tombol "Toggle Dark Mode"; mode gelap tersedia | Toggle berfungsi dengan palet inversi netral (nilai gelap tidak tercatat) | Amati palet mode gelap live (latar, teks, aksen) dan samakan nilainya | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Gerbang "CLICK TO ENTER" → intro logo ("SKIP", "SCROLL TO EXPLORE") → konten (model alur teramati).
- Hero: heading "Passion for perfection"; subhead TERPOTONG persis seperti Fase 0 (tidak dilengkapi); cue "Scroll".
- Layanan homepage: keenam layanan Fase 0 (Packaging, Stand, Promotional Items, Print & Decoration, Logistics, 3D Rendering).
- Project grid: kesepuluh nama proyek verbatim (Tole).
- Clients: heading "Clients" + 16 nama Fase 0.
- Awards: heading "Awards" + "2025 PACKAGING AWARDS PACKAGING COMPANY OF THE YEAR".
- Footer: satu blok tanpa heading kolom — "Kestrel Works Works", "30 Amfitritis Str, 15232, Athens, Greece", "+30 210 689 44 70", "hello@kestrelworksworks.example", Instagram/Facebook/LinkedIn, "Terms of Use", "© 2026 Kestrel Works Works. All rights reserved. Made by Big Horror + Neundex. Photos by D. Poupalos", "Ermis Awards Winner", "Get directions", "Top".
- Banner cookie: "WE USE COOKIES — YES / NO".
- Work: filter "All Projects" / "Packaging" / "Stand" + kotak pencarian (perilaku pencarian memfilter nama proyek tercatat).
- Tema terang default + tombol "Toggle Dark Mode" + toggle bahasa "GR".
- Yang TIDAK ADA tetap tidak ada: tidak ada quote/enquiry form, configurator, spesifikasi/material/MOQ, testimonial/quote, harga, kolom pencarian di header, keranjang, checkout, popup selain banner cookie, atau newsletter.
- Perbaikan audit format lama Tole SENGAJA tidak diterapkan: TIDAK ada "Request a quote"/enquiry form, TIDAK ada capabilities strip, ejaan "creativiness" TIDAK diperbaiki (paragraf lengkapnya bahkan tidak dirender di build — lihat item 2), klien TIDAK dikelompokkan per sektor, dan situs tetap MULTI-PAGE (Home, Work, Company) — bukan satu halaman seperti generation prompt Tole. Aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser yang mendukung WebGL/kanvas, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1–9 dan 11–16 (konten kanvas, subhead hero, daftar klien, nomor telepon, daftar layanan, isi Work/Company, video hero, foto proyek, label nav, gerbang/intro, layout mobile, toggle GR, palet mode gelap).

## Batasan yang jujur
- Konten kanvas TIDAK TERVERIFIKASI: situs digerakkan Canvas/WebGL dan ter-render putih kosong di browser Fase 0 — hero video, foto proyek, isi Work dan Company tidak bisa dibandingkan pada pass ini; replika memakai penanda eksplisit, bukan visual karangan.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in netral dan penanda, dicatat sebagai perbedaan (item 9, 10).
- Hex dan nama font: tidak ada yang dipublikasikan — semua hex adalah perkiraan visual dan font adalah pendekatan, dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Halaman Awards, Blog, Sustainability, Contact dan 22 dari 32 halaman proyek tidak dibangun — isinya tidak tercatat.
