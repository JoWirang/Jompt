# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg 14 (henriksolberg14.example)
# URL: henriksolberg14.example
# JENIS SITUS: Portofolio (studio branding, ilustrasi & sign-painting Riverton)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL untuk build, BUKAN nilai stylesheet —
# tidak ada hex yang dipublikasikan untuk situs ini. Nama font "Trace Grotesk" adalah
# THIRD-PARTY REPORTED (the gallery), bukan dari situs itu sendiri.
# KONFLIK Tole-vs-Fase 0 diselesaikan mengikuti FASE 0 (observasi browser live).
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 10 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 2 (load reveal kolase bertangga + scroll parallax 3 kolom terverifikasi; hover work/nav tanpa gerakan).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/28-scout-graphics/scout-graphics/)
# terhadap dokumen spesifikasi Fase 2 (replika-scout-graphics-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md, bagian 6),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text + atribut).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~15 KB), rates.html (/rates), kaleo.html (/case-studies/kaleo)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (paragraf intro lengkap, manifesto, "Kaleo Café & Glaces" + deskripsi + "READ ABOUT IT",
  awal copy Philosophy / Our process / Who we work with, Services "Branding / Illustration /
  Sign Painting", "Click here to see our rates →", "Have a project in mind? Email us at
  hello@henriksolberg14.example", "We are based in Riverton. We work with clients across North
  America and beyond.", "Phone: +1-000-000-0000", "Business: Henrik Solberg 14 & Sign Co.",
  "© 2026 Henrik Solberg 14", nav "Work / Info / Services / Contact", dialog "Join the mailing list"),
  di rates.html ("Rates & services", "Here's a look at what we charge and how we like to work.",
  "Branding from $6,000", "Illustration from $1,000", "Sign Painting from $2,000",
  "Hourly rate $125/h"), dan di kaleo.html (judul, "Client: Kaleo Café & Glaces",
  "What we did: Visual identity, Illustration, Signage", awal overview).
- Cek negatif lolos: TIDAK ADA <h1> di homepage (sesuai Fase 0); statement hero Tole
  ("Henrik Solberg 14 & Sign Co. is an independent design studio…"), CTA "Ready to bring your
  brand to life?" / "Let's talk", daftar 7 layanan Tole ("Logo design", "Murals & large-scale
  Henrik Solberg 14"), baris case study Tole ("Helping Kaleo Café & Glaces develop a brand that feels
  artisanal and human"), dan "Read about it" huruf kecil muncul 0× — build mengikuti Fase 0.
- Yang paling merusak kemiripan: (1) hero dan seluruh foto adalah stand-in, bukan foto asli;
  (2) tiga konflik sumber (hero, layanan, case study Kaleo) yang hanya bisa diputus final
  dengan observasi ulang live; (3) banyak isi tidak tercatat (foto collage ke-17, kelanjutan
  overview Kaleo, isi 9 case study lain, konten Prancis, layout mobile).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Gambar full-bleed tanda "Henrik Solberg 14" yang dilukis tangan (foto asli) | Stand-in SVG generik bertuliskan "Henrik Solberg 14" (cursive) di atas latar krem dengan bingkai | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — tanda yang dilukis tangan berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Portfolio collage | 17 foto proyek asli (Kaleo, Twin Pines, Reverie, Le Lynx, Feather, Gentlewood, Hostal Sol, Mellow, dll.) dalam collage ekspresif | 17 tile placeholder gradien beige dengan deskripsi subjek hanya di aria-label (tidak terlihat) | Sama seperti item 1 — gunakan mockup atau gambar generated sebagai pengganti foto. Selain itu susunan/posisi/ukuran tiap tile di collage TIDAK tercatat, jadi grid variatif di replika adalah pendekatan; observasi ulang live dan samakan susunan + ganti tile dengan foto asli berlisensi | High |
| 3 | Homepage | Hero | KONFLIK SUMBER: Tole (text fetch) mencatat hero berisi statement "Henrik Solberg 14 & Sign Co. is an independent design studio creating hand-crafted visuals for brands in hospitality, wellness and boutique retail." + CTA "Ready to bring your brand to life?" / "↳ Let's talk" + ilustrasi garis shopfront. Observasi live Fase 2 (23 Nov 2026) mencatat hero penuh menampilkan kolase tiga kolom + masthead "Henrik Solberg 14" + subhead "RIVERTON-BASED DESIGN STUDIO" + tombol "Let's chat" (Fase 0 mencatat gambar full-bleed tanpa teks — kemungkinan state load berbeda) | Hero gambar saja, tanpa teks, tanpa CTA (mengikuti Fase 0) | Perbaiki build hero: tambah masthead "Henrik Solberg 14", subhead "RIVERTON-BASED DESIGN STUDIO", dan tombol "Let's chat" sesuai observasi live 23 Nov 2026 | High |
| 4 | Homepage | Services | KONFLIK SUMBER: Tole mencatat 7 layanan ("Logo design", "Visual identity design", "Illustration", "Hand lettering", "Custom signage", "Window & sign painting", "Murals & large-scale signs"); Fase 0 mencatat layanan tercantum: Branding, Illustration, Sign Painting | Daftar 3 nama per Fase 0 | Observasi ulang section Services live dan tentukan apakah 7 item adalah rincian di bawah 3 kategori atau daftar yang berbeda; samakan daftarnya | High |
| 5 | Homepage | Case study Kaleo | KONFLIK SUMBER: Tole mencatat baris "Case study — Helping Kaleo Café & Glaces develop a brand that feels artisanal and human." + tautan "↳ Read about it"; Fase 0 mencatat judul + deskripsi "A playful visual identity and a full hand-painted storefront for a new Riverton café and ice cream shop." + tautan "READ ABOUT IT" | Deskripsi + "READ ABOUT IT" per Fase 0; baris Tole tidak dibangun | Observasi ulang blok case study live: apakah baris Tole ada sebagai label section di atas deskripsi Fase 0; tambahkan bila ada | High |
| 6 | Semua halaman anak | Case studies lain | Sembilan case study ada di situs asli: grand-lodge, invest-north, wildflower-shop, sunset-bowl, community-aid, sport-hub, mont-alpin, hardware-co, harbour-myth | TIDAK dibangun (hanya nama tercatat, isi tidak tercatat) | Observasi tiap halaman case study dan salin isinya verbatim, lalu bangun halamannya | High |
| 7 | Kaleo | Overview | Overview lengkap di halaman case study | Hanya awal paragraf yang tercatat yang dibangun ("The most memorable brands communicate their values… …into their very modern space.") — kelanjutannya tidak ada | Observasi ulang halaman Kaleo dan salin sisa overview + section lain + gambar-gambarnya verbatim, lalu lengkapi halaman | Medium |
| 8 | Homepage | Portfolio collage | 17 foto; subjek ke-17 diketahui situs aslinya | Subjek foto ke-17 TIDAK bernama di catatan Tole — tile ke-17 memakai aria-label penanda "[subject not recorded]" | Observasi ulang collage dan identifikasi subjek foto ke-17; ganti penanda | Medium |
| 9 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#f6f1e6, #1a1a18, #ddd2b8, dst.) adalah PERKIRAAN VISUAL untuk build, bukan nilai stylesheet; "Trace Grotesk" adalah THIRD-PARTY REPORTED (the gallery), bukan dari situs itu sendiri | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Homepage | Get in touch / kontak | Blok kontak live (komposisi/urutan persisnya) | Sintesis dua sumber: heading "Get in touch" + "Tell us about your project." + "Have a project in mind? Email us at hello@henriksolberg14.example" + "Or say hello" + "Business: Henrik Solberg 14 & Sign Co." + "Phone: +1-000-000-0000" + "We are based in Riverton. We work with clients across North America and beyond." | Verifikasi komposisi dan urutan persis blok kontak di live site; samakan bila berbeda | Medium |
| 11 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: collage 2 kolom, font mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Homepage | Dialog newsletter | Dialog "Join the mailing list" bisa muncul menutupi homepage (pemicu, isi, dan field tidak tercatat) | Dialog disertakan TERTUTUP (keadaan setelah Fase 0 menutupnya), hanya judul + tombol Close; tidak ada field, tidak ada pengiriman | Amati pemicu munculnya dialog, isi, dan field-nya di live site; bangun sesuai observasi (tetap tanpa mengirim apa pun) | Medium |
| 13 | Semua halaman | EN/FR toggle | Toggle EN/FR di header; konten Prancis ada di situs asli | Toggle ditampilkan (EN aktif); klik FR tidak mengganti konten apa pun karena teks Prancis TIDAK tercatat | Observasi versi FR situs dan salin teks Prancisnya; bangun perilaku toggle bila terverifikasi | Medium |
| 14 | Homepage | Kontak — formulir | Galeri the gallery mencantumkan "Contact Form" sebagai fitur; fetch Tole tidak menemukan field-nya; Fase 0 tidak menyebutkannya | TIDAK ADA formulir kontak yang dibangun | Verifikasi di live site apakah formulir kontak ada; bila ada, catat field-nya dan bangun; bila tidak ada, tetap tidak dibangun | Medium |
| 15 | Semua halaman | Header & nav bawah | Posisi toggle EN/FR, perilaku header saat scroll, penempatan nav bawah (fixed vs statis), pemetaan anchor Work/Info/Services/Contact | Header hanya toggle (rata kanan); nav bawah dibuat FIXED di bawah viewport; pemetaan anchor: Work → #work (collage), Info → #info (intro), Services → #services, Contact → #contact — semuanya PENDEKATAN, bukan hasil observasi | Amati posisi/perilaku header dan nav bawah + target anchor persis di live site; samakan | Low |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero TANPA H1 teks dan TANPA tombol CTA (sesuai Fase 0, bukan generation prompt Tole).
- Paragraf intro verbatim lengkap; manifesto verbatim lengkap.
- Case study Kaleo: judul, deskripsi, dan "READ ABOUT IT" (huruf kapital, per Fase 0).
- Philosophy, Our process, Who we work with: heading + copy lengkap verbatim (per Tole).
- Services: "Branding", "Illustration", "Sign Painting" + "Click here to see our rates →" (per Fase 0 + Tole).
- Kontak: email hello@henriksolberg14.example (terkonfirmasi Fase 0 — menyelesaikan masalah email termasked di fetch Tole), telepon +1-000-000-0000, "Business: Henrik Solberg 14 & Sign Co.", "We are based in Riverton. We work with clients across North America and beyond.", "© 2026 Henrik Solberg 14".
- Rates: H1 "Rates & services", subhead, keempat harga (Branding from $6,000; Illustration from $1,000; Sign Painting from $2,000; Hourly rate $125/h).
- Kaleo: judul, Client, What we did (Visual identity, Illustration, Signage), awal overview.
- Nav bawah: Work, Info, Services, Contact sebagai anchor in-page; toggle EN/FR di header; tanpa nav atas; tanpa kolom footer; tanpa testimonial/quote; tanpa video/audio/peta/3D; tanpa toggle gelap/terang; tanpa login/paywall.
- Dialog newsletter "Join the mailing list" dicatat sebagai elemen; TIDAK ADA pengiriman apa pun dari dialog itu.
- Animasi generation prompt Tole (collage fade/slide-in + stagger, tilt on hover, shopfront draw-in, manifesto reveal word-by-word, ilustrasi "drift") SENGAJA tidak dibangun — itu invensi format audit lama, bukan hasil observasi. Aturan Moy: tiru yang teramati, jangan tambah animasi.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16 (hero, layanan, case study Kaleo, 9 case study lain, kelanjutan overview Kaleo, foto collage ke-17, blok kontak, layout tablet/mobile, dialog newsletter, konten Prancis, header/nav bawah, formulir kontak, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall di situs ini.
- Data live: tidak ada live data yang teramati; harga Rates adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (tanda "Henrik Solberg 14" generik, blok placeholder collage, ilustrasi garis sederhana) dan mencatatnya sebagai perbedaan (item 1, 2).
- Hex adalah perkiraan visual untuk build dan nama font "Trace Grotesk" adalah third-party reported (the gallery) — bukan nilai dari situs itu sendiri, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Konten Prancis (toggle FR) tidak tercatat dan tidak dibangun (item 13).
- Sembilan case study lain tidak dibangun karena isinya tidak tercatat (item 6).
