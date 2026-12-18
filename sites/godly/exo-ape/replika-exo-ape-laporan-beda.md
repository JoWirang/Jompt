# LAPORAN PERBEDAAN — Replika vs Situs Asli: Axis Collective House (axiscollectivehouse.example)
# URL: https://axiscollectivehouse.example
# JENIS SITUS: Portfolio / company profile (studio desain digital global, Roermond, Belanda)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari inspeksi animasi pilot 22 Nov (10 gerakan Terverifikasi, 1 TIDAK terverifikasi, 3 BELUM TERAMATI) — preloader, custom cursor berlabel, hero pinned + H1 baris-per-baris, reveal/expand proyek, showreel modal yang terputar, poster video loop, dan menu fullscreen kini teramati; klaim lama yang terbantah dicatat sebagai konflik di §12 spesifikasi. Build belum diperbarui (preloader/cursor/showreel/menu masih penanda).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly — semua hex
# di replika adalah PERKIRAAN VISUAL, dan ukuran headline hero (144–250 px) adalah
# perkiraan ANALISIS PIHAK KETIGA, bukan dari situs.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/16-exo-ape/exo-ape/) terhadap dokumen
# spesifikasi Fase 2 (replika-exo-ape-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md bagian 5), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 19). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), work/index.html, studio/index.html,
  work/columbia-pictures.html, work/ottografie.html, work/amaterasu.html,
  work/cambium.html, news.html (kerangka), contact.html (kerangka) — 9 file, 78 KB.
- Parse HTML: kesembilan file bersih (tidak ada tag tak tertutup/stray).
- Tautan internal: semua mengarah ke file yang ada (0 broken; satu bug path `../../`
  di 4 halaman case ditemukan saat verifikasi dan sudah diperbaiki sebelum selesai).
- Pengecekan verbatim otomatis (rendered text): 67/67 teks kunci terkonfirmasi ada —
  headline "Digital Design Experience", kedua baris sub/intro hero, copy Work,
  "Work in motion" + "Play Reel" + copy headphone, "In the media" + "Spread the News" +
  copy, footer lengkap (alamat, hello@axiscollectivehouse.example, +31 772 086 200), "Fluid Glass —
  Bespoke Glass Systems" (01/14), intro Studio terpotong "…enhance peopl…", seluruh
  copy Partners/How we work (prinsip 01 lengkap)/What we believe ("Data Informs, —
  Emotion Converts")/The Apes + footnote/Recognition (3 award + x50/x10/x8/x26),
  dan seluruh isi tercatat keempat halaman case.
- Cek negatif lolos: tidak ada "Sign up", "Get in touch", "Subscribe", "newsletter",
  atau "cookie" di rendered text; tidak ada caption/ringkasan reel, scrim, atau
  custom cursor yang ditambahkan; label nav (Work, Studio, News, Contact, Menu)
  hadir di kesembilan halaman.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (judul
  case homepage, proyek Work 02/14–14/14, daftar "Spread the News", isi News/Contact,
  teks kutipan klien, foto/film asli) sehingga bagian itu hanya penanda atau
  stand-in gradien — plus dua konflik sumber (footer dan urutan homepage) yang
  diselesaikan mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, Work, semua halaman case | Foto & film | Foto full-bleed asli (hero "Venice at blue hour" per analisis pihak ketiga; fotografi Otto van den Toorn; film heritage Columbia; visual Amaterasu/Cambium) dan video showreel Vimeo | Stand-in gradien gelap di semua blok foto/video; showreel hanya blok penanda dengan tombol "Play Reel" yang menampilkan catatan | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto/film berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Hero — headline | Headline hero live | "Digital Design Experience" (mengikuti Fase 0, browser live) | KONFLIK SUMBER: text fetch Tole TIDAK mengembalikan teks headline hero. Observasi ulang live dan konfirmasi teks + pemenggalan barisnya | High |
| 3 | Homepage | Work — grid case | Grid case homepage dengan judul-judul live | Penanda — judul case homepage tidak dibangun | Observasi ulang homepage dan salin judul + sub-judul tiap kartu grid verbatim, lalu ganti penanda | High |
| 4 | Work | Grid 14 proyek | 14 proyek (01/14–14/14) | Hanya 01/14 "Fluid Glass — Bespoke Glass Systems"; 02/14–14/14 penanda | Observasi ulang /work/ dan salin judul + sub-judul proyek 02–14 verbatim, lalu ganti penanda | High |
| 5 | News, Contact | Halaman anak | Halaman News dan Contact ada di situs asli | Hanya kerangka (header/footer + heading + penanda); isi tidak dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 6 | Homepage | Footer | Footer live | Satu daftar + sosial + alamat + email + telepon (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole §9 menyatakan footer hanya email + telepon, tanpa alamat/sosial. Observasi ulang live dan tentukan isi footer yang benar (kemungkinan text fetch Tole tidak menangkap footer lengkap karena JS-heavy) | High |
| 7 | Homepage | Urutan section | Urutan section live | Hero → Work → Work in motion → In the media → Footer (mengikuti audit Tole §3) | KONFLIK SUMBER: generation prompt lama Tole menempatkan "Work in motion" langsung setelah hero (sebelum Work). Verifikasi urutan relatif Work vs Work in motion di live site; pindahkan bila berbeda | Medium |
| 8 | Homepage | Work in motion — showreel | Video showreel Vimeo yang bisa diputar (dengan audio — "put on your headphones") | Blok penanda; "Play Reel" hanya menampilkan catatan bahwa video tidak terputar saat Fase 0 | Amati showreel sampai terputar di live site; catat isi/durasi dan bangun pemutarnya (atau embed Vimeo yang sama bila berlisensi) | Medium |
| 9 | Studio | How we work — prinsip | Prinsip bernomor lengkap (judul + teks tiap prinsip) | Hanya "01 Elevating sophistication across all senses" lengkap; prinsip lain hanya fragmen kata yang tercatat + penanda | Observasi ulang /studio/ dan salin nomor, judul, dan teks lengkap tiap prinsip verbatim | Medium |
| 10 | Case: Ottografie, Amaterasu | Kutipan klien | Blok kutipan klien berisi teks kutipan | Penanda — hanya nama + peran quoter (Otto van den Toorn, Photographer; David Gundisch, Founder — Amaterasu) | Observasi ulang halaman case dan salin teks kutipan verbatim | Medium |
| 11 | Case: Columbia | Kutipan klien | Blok kutipan klien (bila ada) | Penanda — tidak ada kutipan yang tercatat sama sekali untuk case ini | Observasi ulang halaman case; salin kutipan bila ada, atau konfirmasi tidak ada | Medium |
| 12 | Homepage | In the media | Daftar platform "Spread the News" | Penanda — daftar platform tidak dibangun | Observasi ulang dan salin nama platform + tautannya | Medium |
| 13 | Work | Grid — posisi case | Keempat case tercatat (Columbia, Ottografie, Amaterasu, Cambium) ada di grid 14 proyek pada posisi tertentu | Halaman case dibangun sebagai file, tetapi TIDAK ditautkan dari slot grid (posisi/nomor grid tidak tercatat) | Observasi ulang /work/ dan catat nomor grid tiap case; tautkan kartu grid ke halaman case yang benar | Medium |
| 14 | Semua halaman | Menu overlay | Tombol/teks "Menu" di nav membuka sesuatu (isi/perilaku tidak tercatat) | Overlay sederhana berisi keempat tautan nav + kontak footer | Amati overlay Menu live (isi, urutan, perilaku buka/tutup); samakan bila berbeda | Medium |
| 15 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0d0d0f, #f5f5f2, dst.) adalah PERKIRAAN VISUAL; nama font tidak diklaim (system grotesque stack); ukuran hero mengikuti perkiraan pihak ketiga (144–250 px) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 16 | Studio | Intro | Kalimat intro lengkap | "We explore and push the boundaries of digital for brands and businesses that strive to enhance peopl…" — TERPOTONG seperti ditampilkan | Observasi ulang /studio/ dan salin kelanjutan kalimat verbatim; lengkapi hanya bila terverifikasi | Medium |
| 17 | Case: Amaterasu | Kata kerja | Bentuk kata kerja persis di situs | "unravels the complexities of Aleph…" (catatan Tole menulis "unravel[s]") | Verifikasi bentuk persis di live site ("unravel" vs "unravels") | Low |
| 18 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: headline mengecil, grid menumpuk, nav menyederhanakan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 20 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "Axis Collective House", empat tautan (Work, Studio, News, Contact) + "Menu", di kesembilan halaman; tautan nav berfungsi antar-halaman.
- Hero: headline "Digital Design Experience" + kedua baris sub/intro verbatim; TANPA tombol CTA di hero.
- Work (homepage): heading "Work", copy lengkap, text link "Browse all work".
- Work in motion: heading, "Play Reel", copy headphone lengkap verbatim.
- In the media: heading "In the media", sub-heading "Spread the News", copy lengkap, text link "Browse all news".
- Footer: satu daftar (bukan kolom) + sosial Behance/Dribbble/LinkedIn/Instagram + alamat Roermond + email + telepon — mengikuti Fase 0.
- Work (/work/): heading "Work", proyek 01/14 "Fluid Glass — Bespoke Glass Systems".
- Studio: intro terpotong apa adanya (tidak dilengkapi); Partners + 3 sektor; How we work + prinsip 01 lengkap verbatim; "Data Informs, — Emotion Converts" + kedua paragraf; The Apes + footnote "*We believe in a fluid team approach…"; Recognition 3 award + Awwwards x50 / FWA x10 / CSSDA x8 / Behance x26.
- Case Columbia: judul, sub-judul, Objective lengkap, Solution kuis (8 questions, "favorite three titles").
- Case Ottografie: judul, sub-judul, "Less interface, more photography", "Dynamic UI" + teks lengkap + zoom tool.
- Case Amaterasu: judul, sub-judul, "A story in every pixel", Aleph/quantum + audio landscape, "Performance in every frame" + teks WebGL lengkap dengan elipsis seperti tercatat.
- Case Cambium: judul + sub-judul "Pioneering Sustainable Solutions".
- Tema gelap; tanpa warna aksen; tanpa tombol berisi; tanpa toggle terang/gelap; tanpa pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, testimonial di homepage, atau baris copyright yang dikarang.
- Penyimpangan SADAR dari generation prompt format lama Tole (bukan bug — jangan "diperbaiki"):
  (1) prompt lama memerintahkan situs SATU HALAMAN yang menggabungkan konten Studio ke homepage — replika ini MULTI-PAGE sesuai situs live;
  (2) prompt lama memerintahkan menambah caption + ringkasan satu kalimat di samping "Play Reel" — TIDAK dibangun (rekomendasi audit, bukan elemen situs);
  (3) prompt lama memerintahkan scrim gradien + custom cursor + animasi entrance huruf-per-huruf — TIDAK dibangun (tidak teramati);
  (4) prompt lama memerintahkan footer lokasi/sosial sebagai "tambahan" — keduanya justru teramati live di Fase 0 dan dibangun sebagai isi footer, bukan tambahan.

## Sisa pekerjaan verifikasi
21. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
22. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 20 (headline hero, grid homepage, proyek Work 02–14, isi News/Contact, footer, urutan section, showreel, prinsip Studio, kutipan case, daftar media, posisi grid case, overlay Menu, intro Studio, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/film berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dan nama font tidak diklaim — dicatat sebagai perbedaan (item 15), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 18), bukan ditebak.
- Showreel tidak terputar saat Fase 0 — isinya tidak tercatat dan tidak dikarang (item 8).
- Detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly kini redirect ke recent.design) — tidak ada skor/deskripsi Godly yang diklaim.
