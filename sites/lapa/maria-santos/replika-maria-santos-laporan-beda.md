# LAPORAN PERBEDAAN — Replika vs Situs Asli: Arjun Mehta House (arjunmehtahouse.example)
# URL: https://arjunmehtahouse.example
# JENIS SITUS: Portofolio (digital creative director)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch HTTP 429) |
# Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live) | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari observasi Fase 0, bukan nilai stylesheet;
# tidak ada nama font yang dipublikasikan situs ini.
# Build mengikuti FASE 0; konflik Tole-vs-Fase 0 dicatat di spesifikasi §12.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/29-maria-santos/maria-santos/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-maria-santos-spesifikasi.md) dan kedua berkas
# sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered text, setelah unescape entitas HTML).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov 2026 (6 gerakan terdokumentasi, 10 belum teramati; jam About beku 12:00:00 AM vs jam homepage berdetak; klik ABOUT navigasi SPA ke /about — lihat §12).

## Ringkasan
- File replika: maria-santos/index.html (satu halaman, ~12 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 42/42 teks kunci terkonfirmasi ada di index.html
  (wordmark "Arjun Mehta House / DIGITAL CREATIVE DIRECTOR", "LOCATION: BARCELONA, ES",
  "STATUS: OPEN TO WORK", "LOCAL TIME: 09:27:41 PM", nav "WORKS"/"ABOUT", copy About lengkap
  termasuk "// I HAVE FUN DEMYSTIFYING…", tombol "KNOW MORE", marquee "✦ MIDJOURNEY ✦ PHOTOSHOP
  ✦ GENERATIVE AI IMAGINARIES", copy Projects "// I'VE CRAFTED INTERACTIVE EXPERIENCES…",
  kedelapan proyek dengan one-liner verbatim termasuk "PAW & LALIGA — THE BEAT CHALLENGE" dan
  "FIFA WC 2022 — LAND OF FOOTBALL — Coming Soon", copy Capabilities lengkap,
  "FEEL FREE TO REACH OUT IF YOU WANT TO COLLABORATE, OR SIMPLY HAVE A CHAT :)",
  "COPY EMAIL", "© 2024 MADE WITH ✨ IN BARCELONA | DESIGN & CODE BY Arjun Mehta House USING
  UNICORNSTUDIO, FIGMA & WEBFLOW", "LINKEDIN | INSTAGRAM",
  "SURPRISE! THIS SITE USES COOKIES ALTHOUGH WE'RE NOT A BAKERY :)", penomoran (01)–(05)).
- Cek negatif lolos: tidak ada elemen dari generation prompt format lama Tole yang masuk ke build
  (0× "WHAT WE DELIVERED", "Anatomy of Our Deliverables", "WHAT WE ACHIEVED", "LEVEL 1",
  "1,500 Attendees", nav "Work, About, Contact"); tidak ada palet terang/pastel; tidak ada
  halaman case-study; tidak ada blok kontak tambahan.
- Yang paling merusak kemiripan: gambar proyek asli (AI-generated) diganti stand-in gradien;
  isi section (02) AI PLAYGROUND (selain marquee), (04) CLIENTS, dan daftar capabilities
  terperinci tidak tercatat di Fase 0 sehingga hanya penanda; konflik tema terang-vs-gelap dan
  arsitektur satu-vs-banyak halaman antara catatan Tole dan Fase 0 belum terselesaikan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | (03) PROJECTS — gambar | Gambar proyek AI-generated asli (Midjourney/Photoshop) per proyek | Blok stand-in gradien berlabel "STAND-IN IMAGE" per proyek | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | (02) AI PLAYGROUND | Marquee + isi section lain (gambar/teks) | Marquee dibangun; isi lain hanya penanda "[AI Playground content beyond the marquee was not recorded…]" | Observasi ulang section AI PLAYGROUND dan salin isinya verbatim, lalu ganti penanda | High |
| 3 | Homepage | (04) CLIENTS | Section Clients dengan daftar/nama klien | Hanya heading + penanda; daftar klien tidak dibangun | Observasi ulang section Clients dan salin nama/logo klien, lalu ganti penanda | High |
| 4 | Homepage | (05) CAPABILITIES | Copy "// I FUSE CREATIVE IDEAS…" + daftar capabilities terperinci (tidak tercatat) | Copy dibangun; daftar terperinci hanya penanda | Observasi ulang section Capabilities dan salin daftarnya verbatim, lalu ganti penanda | High |
| 5 | Homepage | Footer — COPY EMAIL | Tombol "COPY EMAIL" menyalin alamat email asli | Tombol "COPY EMAIL" ada, tetapi inert — alamat email tidak tercatat | Observasi ulang footer, catat alamat email, lalu buat tombol menyalin alamat itu | High |
| 6 | Homepage | Hero — jam live | Jam waktu lokal Barcelona live ("LOCAL TIME: 09:27:41 PM" saat observasi 22 Nov 2026) | Jam live (JS, zona Europe/Madrid) — nilainya berjalan dan akan berbeda dari snapshot observasi | Bukan bug: jam live memang berubah. Bila replika harus menampilkan snapshot observasi, bekukan teks ke "09:27:41 PM" dan catat sebagai snapshot | Low |
| 7 | Homepage | Seluruh halaman — tema | KONFLIK SUMBER: catatan Tole (review galeri Lapa) mendeskripsikan palet terang "soft, muted pastels and warm neutrals"; Fase 0 mengamati live tema GELAP (hitam, tipe putih/pink) | Tema gelap mengikuti Fase 0 | Observasi ulang live dan tentukan apakah situs berubah sejak kurasi galeri (2025-01-02) atau review galeri mendeskripsikan kesan; samakan bila Fase 0 salah | High |
| 8 | Homepage | Arsitektur | KONFLIK SUMBER: catatan Tole menyebut multi-page (home + /work/<project> case-study pages, terindeks search); Fase 0 menemukan SATU halaman, nav hanya "WORKS"/"ABOUT", proyek tanpa tautan | Satu halaman mengikuti Fase 0 | Observasi ulang: cek apakah halaman /work/<project> ada dan tertaut dari mana; bila ada, bangun halaman case-study dengan copy search-verified Tole | High |
| 9 | Homepage | (01) ABOUT — KNOW MORE | Tombol "KNOW MORE" (target/aksi tidak tercatat) | Tombol ada, inert (target tidak tercatat) | Observasi ulang dan catat apa yang terjadi saat tombol diklik; bangun perilakunya bila terverifikasi | Medium |
| 10 | Homepage | Footer — sosial | "LINKEDIN | INSTAGRAM" (URL profil tidak tercatat) | Tautan "#" (placeholder) | Observasi ulang dan catat URL profil LinkedIn/Instagram; ganti placeholder | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (hitam #0a0a0a, putih #ffffff, pink #f2a6c4) adalah PERKIRAAN VISUAL dari Fase 0; tidak ada nama font yang dipakai (system sans) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 13 | Homepage | Hero — gambar | Ada/tidaknya gambar hero tidak tercatat | Tidak ada gambar hero yang dibangun | Observasi ulang hero dan catat ada/tidaknya gambar hero + isinya; tambahkan bila ada | Medium |
| 14 | Homepage | (03) PROJECTS — susunan gambar | Jumlah dan susunan gambar per proyek tidak tercatat | Satu blok stand-in per proyek | Observasi ulang dan samakan jumlah/susunan gambar per proyek | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav menumpuk, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Homepage | Header saat scroll | Perilaku header saat scroll tidak tercatat | Header statis (tidak fixed) | Amati perilaku header saat scroll di live site; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/hero: wordmark "Arjun Mehta House / DIGITAL CREATIVE DIRECTOR", nav "WORKS" dan "ABOUT" (scroll ke section), "LOCATION: BARCELONA, ES", "STATUS: OPEN TO WORK", "LOCAL TIME: 09:27:41 PM" (snapshot), TANPA subhead di hero.
- (01) ABOUT: copy intro lengkap verbatim + "// I HAVE FUN DEMYSTIFYING AND CUTTING THROUGH THE 'WTF' AND 'IDK' OF NEW MEDIA & INNOVATION; BE IT XR, AI, VIRTUAL WORLDS, WEB3 OR PHYGITAL." + tombol "KNOW MORE".
- (02) AI PLAYGROUND: marquee scrolling "✦ MIDJOURNEY ✦ PHOTOSHOP ✦ GENERATIVE AI IMAGINARIES" berulang.
- (03) PROJECTS: copy "// I'VE CRAFTED INTERACTIVE EXPERIENCES, IMMERSIVE WORLDS, AND DIGITAL PRODUCTS FOR BRANDS, MUSEUMS, & ENTERTAINMENT." + kedelapan proyek berurutan dengan one-liner verbatim, termasuk "PAW & LALIGA — THE BEAT CHALLENGE" (tanpa deskripsi, sesuai Fase 0) dan "FIFA WC 2022 — LAND OF FOOTBALL — Coming Soon".
- (04) CLIENTS dan (05) CAPABILITIES: penomoran section dan heading ada; (05) copy "// I FUSE CREATIVE IDEAS WITH TECH TO BUILD EXPERIENCES THAT STAND OUT AND KEEP PEOPLE HOOKED. I'M ALL ABOUT MAKING ON-TREND, COOL STUFF THAT CLICKS WITH PEOPLE." lengkap verbatim.
- Footer: "FEEL FREE TO REACH OUT IF YOU WANT TO COLLABORATE, OR SIMPLY HAVE A CHAT :)", "COPY EMAIL", "© 2024 MADE WITH ✨ IN BARCELONA | DESIGN & CODE BY Arjun Mehta House USING UNICORNSTUDIO, FIGMA & WEBFLOW", "LINKEDIN | INSTAGRAM", "SURPRISE! THIS SITE USES COOKIES ALTHOUGH WE'RE NOT A BAKERY :)".
- Tema gelap; tidak ada testimonial/quote; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, video/audio/peta/3D; tidak ada pengalih bahasa atau toggle gelap/terang.
- Penyimpangan SADAR dari generation prompt Tole (format lama): palet terang pastel, nav "Work/About/Contact", struktur case-study "// WHAT WE DELIVERED" dst., dan blok kontak tambahan SENGAJA tidak diterapkan — aturan Moy: tiru situs live seperti teramati Fase 0, jangan tambah/ubah. Bukan bug; jangan "diperbaiki" dengan menambahkannya.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 7, 8, 9, 10, 13, 14, 15, 16, 17 (isi AI Playground, daftar Clients, daftar Capabilities, alamat email, konflik tema, konflik arsitektur/case-study, aksi KNOW MORE, URL sosial, gambar hero, susunan gambar proyek, layout tablet/mobile, loader, perilaku header saat scroll).

## Batasan yang jujur
- Catatan Fase 1 Tole untuk situs ini berstatus LIVE NOT VERIFIED (fetch kena rate-limit HTTP 429) — semua yang hanya ada di catatan Tole dan tidak dikonfirmasi Fase 0 diperlakukan sebagai belum pasti (spesifikasi §12).
- Data live: jam lokal adalah snapshot observasi 22 Nov 2026 ("09:27:41 PM"); jam di replika berjalan live (JS) dan nilainya akan berbeda dari snapshot — dicatat sebagai perbedaan yang disengaja (item 6).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien berlabel, dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dari observasi Fase 0, bukan nilai stylesheet; tidak ada nama font yang dipublikasikan — dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
