# LAPORAN PERBEDAAN — Replika vs Situs Asli: Maren Lind 90 (marenlind90.example)
# URL: https://marenlind90.example
# JENIS SITUS: Portofolio / situs layanan — tattoo artist (Solana Bay / North Haven / Kaimara)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada hex atau
# nama font yang dipublikasikan situs ini.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~the site folder/) terhadap
# dokumen spesifikasi Fase 2 (the specification file) dan kedua berkas sumber
# (prompt.md Tole + phase-0 batch-2 notes (22 Nov 2026) bagian 9), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 11 (3 gerakan terverifikasi — cincin iridescent reaktif mouse, accordion, carousel drag Selected Work; 9 gerakan/elemen belum teramati — termasuk kedua video yang gagal diputar di sini).

## Ringkasan
- File replika: index.html (homepage), gallery.html, about.html, pre-care.html, aftercare.html, faq.html (kerangka)
- Parse HTML: keenam file bersih (tidak ada tag tak tertutup/stray) — diverifikasi ulang setelah perbaikan duplikasi tag `<html>` pada file hasil generate.
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (H1 "SOLANA BAY / NORTH HAVEN / KAIMARA", subhead "15 projects each quarter" /
  "Each request is reviewed individually.", "BEGIN  A PROJECT", keempat langkah accordion
  dengan copy lengkap, kutipan terpotong "…The result belongs to one…", "REALISM,  INTERRUPTED.",
  "NATURE / STRUCTURE / REFRACTION", "CURATED SELECTION", "SELECTED WORK", "01 / 05"–"05 / 05",
  "ROWAN VALE  NORTHLINE TATTOO TOUR", "ONE OF THE BEST IN THE WORLD.", kelima testimonial
  (Marco, Nadia, Detective, Riley, Bram), "BUILT FOR ONE BODY. NEVER REPEATED.",
  "showreel" + "1:35", "hello@marenlind90.example", "Maren Lind 90 ©2026 ALL RIGHTS RESERVED",
  "SOLANA BAY / UNITED STATES", menu (1)–(6) + APPLY).
- Gallery: H1 "GALLERY (41)" + 41 kartu bernomor 01–41, masing-masing "DOWNLOAD VIDEO" + lightbox.
- About: H1 "ABOUT Maren Lind 90", subhead "CRAFTING IDENTITY" / "CREATIVE PRECISION AND MASTERY",
  paragraf pertama lengkap verbatim.
- Cek negatif lolos: frasa "2027 APPLICATIONS OPEN" muncul 0× (build mengikuti Fase 0, bukan Tole);
  versi kutipan lengkap "one body only" muncul 0× (kutipan ditulis terpotong seperti tampil di Fase 0);
  tidak ada judul karangan untuk proyek Selected Work maupun item galeri.
- Yang paling merusak kemiripan: semua foto/video asli diganti stand-in (video tidak bisa
  diputar/d verifikasi — "Unable to play media"), isi Pre-care/Aftercare/FAQ tidak tercatat
  sehingga hanya kerangka, dan ada tiga konflik Tole-vs-Fase 0 (hero, kutipan, footer).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Showreel | Video showreel asli (1:35), diputar di situs | Placeholder hitam + penanda — bukan video, tidak bisa diputar | Tidak ada perbaikan tanpa file video asli — video berhak cipta tidak bisa disalin mentah; pemutaran juga tidak terverifikasi ("Unable to play media" di browser observasi). Perbaikan terbaik: observasi ulang pemutaran di browser yang bisa memutar video, lalu pakai file video berlisensi | High |
| 2 | Homepage, Gallery | Semua foto/video | Fotografi tattoo asli (studio, Maren Lind 90 bekerja, artwork realism, 5 karya, 41 item galeri) | Stand-in gradien gelap + penanda | Tidak ada perbaikan tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Pakai foto berlisensi/tangkapan observasi bila tersedia, dan catat tetap sebagai perbedaan | High |
| 3 | Pre-care, Aftercare, FAQ | Seluruh halaman | Halaman-halaman tersebut ada di situs asli dengan isi | Hanya kerangka (header + judul + penanda); isi tidak dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 4 | Homepage | Hero | Baris hero live | H1 "SOLANA BAY / NORTH HAVEN / KAIMARA" + subhead per Fase 0 | KONFLIK SUMBER: catatan Tole mencatat "SOLANA BAY NORTH HAVEN KAIMARA  2027 APPLICATIONS OPEN · 15 PROJECTS EACH QUARTER". Observasi ulang hero dan tentukan apakah "2027 APPLICATIONS OPEN" ada di live site | High |
| 5 | Homepage, About | Artist quote | Kutipan live | Kutipan terpotong "…The result belongs to one…" per Fase 0 | KONFLIK SUMBER: catatan Tole mencatat kutipan lengkap "…The result belongs to one body only." Observasi ulang: apakah kutipan memang terpotong di tampilan, atau versi lengkap tampil di tempat lain (mis. About penuh) | High |
| 6 | Homepage | Footer | Footer live | Kolom footer per Fase 0 (SOCIALS, NEWSLETTER, CONTACT, DISCOVER, LEGALS + baris copyright) | KONFLIK SUMBER: catatan Tole menyatakan footer tidak ada di fetched text (tanpa email/sosial). Observasi ulang footer untuk memastikan kolom dan tautan (termasuk halaman DESIGNS dan halaman legal) | Medium |
| 7 | Homepage | Testimonial | 5 testimonial live | 5 kutipan verbatim sebagai satu blok setelah editorial, sebelum closing | Penempatan section persis dan heading section tidak tercatat — observasi ulang posisi dan heading testimonial di homepage; pindahkan bila salah tempat | Medium |
| 8 | Semua halaman | Header / menu | Menu fullscreen bernomor (1)–(6) + APPLY | Menu fullscreen berfungsi dengan nomor dan tautan yang sama | Label pemicu menu (tombol pembuka) dan label tombol tutup TIDAK tercatat — replika memakai ikon hamburger tanpa label teks dan "×". Observasi ulang label pemicu/tutup; samakan bila ada teks | Medium |
| 9 | Homepage | Realism — drag | Artwork dengan label/interaksi "drag" | Label "drag" ditampilkan; interaksi drag TIDAK dibangun | Interaksi drag tidak terverifikasi dari text fetch — amati perilaku drag di live site (before/after? setara keyboard?) lalu replikasi bila terverifikasi | Medium |
| 10 | Homepage | APPLY (form) | Form booking | Tampilan statis + penanda; tombol submit nonaktif, tidak mengirim | Field, urutan, placeholder, dan perilaku setelah kirim TIDAK tercatat — observasi form APPLY dan salin field-nya verbatim, lalu bangun (tetap tanpa pengiriman sungguhan) | Medium |
| 11 | Homepage | Selected work | 5 proyek bernomor "01 / 05"–"05 / 05" | 5 kartu bernomor dengan deskripsi subjek (butterfly-eye, moth, shell, cactus, kelima tidak tercatat) | Judul proyek TIDAK tercatat — observasi ulang dan tambahkan judul HANYA bila tercatat di live site; jangan dikarang. Subjek karya kelima juga belum tercatat | Medium |
| 12 | Gallery | 41 item | 41 item video dengan "DOWNLOAD VIDEO" + lightbox | 41 kartu bernomor + lightbox placeholder | Judul/isi tiap video TIDAK tercatat — observasi ulang tiap item; isi video tidak bisa diverifikasi pemutarannya | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#000000–#0a0a0a, #ffffff, abu) dan font sans sistem generik | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan situs ini; jangan klaim sebagai nilai stylesheet | Medium |
| 14 | Homepage | Footer — newsletter | Field email newsletter | Field statis, tidak mengirim | Perilaku pengiriman tidak tercatat — amati apa yang terjadi setelah submit di live site (tanpa mengirim sungguhan bila berisiko); catat | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 1–2 kolom, menu tetap fullscreen) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: label "USA" kiri atas; menu fullscreen (1) HOME, (2) GALLERY, (3) ABOUT, (4) PRE-CARE, (5) AFTERCARE, (6) FAQ, plus "APPLY".
- Hero: wordmark "Maren Lind 90", H1 "SOLANA BAY / NORTH HAVEN / KAIMARA", subhead "15 projects each quarter" / "Each request is reviewed individually."
- Showreel: blok berlabel "showreel" dengan durasi "1:35" dan ikon play (sebagai placeholder — lihat item 1).
- Begin a project: "BEGIN  A PROJECT", sub-line kota, tombol "APPLY", copy pendukung.
- How a project moves: heading + accordion 4 langkah (01 terbuka default dengan "−", 02–04 tertutup dengan "+") + tautan "VIEW THE PROCESS ↗".
- Artist quote: kutipan terpotong apa adanya dengan elipsis + tautan "BEHIND THE WORK ↗".
- Realism: "REALISM,  INTERRUPTED.", kedua kalimat copy, tag "NATURE / STRUCTURE / REFRACTION", label "drag".
- Selected work: label "CURATED SELECTION", "SELECTED WORK", nomor "01 / 05"–"05 / 05" — TANPA judul karangan (sesuai aturan Moy, bukan rekomendasi audit Tole).
- Editorial: "EDITORIAL FEATURE", "ROWAN VALE  NORTHLINE TATTOO TOUR", "ONE OF THE BEST IN THE WORLD.", "WATCH ON NORTHLINE ↗".
- Testimonial: kelima kutipan + nama (Marco, Nadia, Detective, Riley, Bram) verbatim.
- Closing: "BUILT FOR ONE BODY. NEVER REPEATED."
- Gallery: "GALLERY (41)", 41 kartu, "DOWNLOAD VIDEO" + lightbox per item.
- About: "ABOUT Maren Lind 90", "CRAFTING IDENTITY" / "CREATIVE PRECISION AND MASTERY", paragraf pertama lengkap.
- Footer: SOCIALS (Instagram, Telegram), NEWSLETTER ("Subscribe to the newsletter" + field email), CONTACT (hello@marenlind90.example), DISCOVER (FAQ, DESIGNS, GALLERY, PRE-CARE, ABOUT, AFTERCARE), LEGALS (Privacy Policy, Cookie Policy, Terms of Use), "Maren Lind 90 ©2026 ALL RIGHTS RESERVED", "SOLANA BAY / UNITED STATES".
- Tema gelap; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, alamat studio, nomor telepon, kolom pencarian, keranjang, checkout, popup, atau banner cookie.
- Perbaikan audit format lama Tole (beri judul + konteks per proyek, "tambah" footer) SENGAJA tidak diterapkan sebagai karangan — aturan Moy: tiru situs apa adanya, jangan tambah/karang. Footer yang dibangun adalah footer yang TERVERIFIKASI di Fase 0.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16 (isi Pre-care/Aftercare/FAQ, hero, kutipan, footer, testimonial, menu, drag, form APPLY, judul proyek, item galeri, newsletter, layout tablet/mobile, loader).
20. Halaman DESIGNS (tautan footer DISCOVER) dan halaman legal (Privacy Policy, Cookie Policy, Terms of Use) belum diobservasi dan belum dibangun.

## Batasan yang jujur
- Video tidak bisa diverifikasi pemutarannya — showreel (1:35) dan 41 item galeri menampilkan "Unable to play media" di browser observasi Fase 0; isi video tidak tercatat dan tidak dikarang.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1, 2).
- Hex dan nama font: perkiraan visual / generik — tidak ada hex atau nama font yang dipublikasikan situs ini, dan dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
