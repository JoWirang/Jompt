# LAPORAN PERBEDAAN — Replika vs Situs Asli: Axis Collective Nine
# URL: https://axiscollectivenine.example
# JENIS SITUS: Company profile / landing page (studio kreatif; index satu halaman + halaman terpisah)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 24 — 11 gerakan terverifikasi, 10 belum teramati (klaim loader persen "( 0 % )" TIDAK terverifikasi; homepage hitam ~10 detik saat load; sekuens foto digerakkan scroll dengan smear vertikal; tautan proyek tidak pernah terlihat di layar).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/06-axiscollectivenine/axis-collective-nine/) terhadap dokumen
# spesifikasi Fase 2 (replika-axis-collective-nine-spesifikasi.md) dan berkas observasi
# (cssda-research-2026-11-22.md bagian 6 dan cssda-fase-0-batch1-2026-11-22.md
# bagian 06), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
#
# CATATAN KONTEKS YANG PALING PENTING: situs live TIDAK PERNAH melewati loader dalam
# sesi observasi (hanya 1% setelah ~10 detik). Karena itu sebagian besar isi situs
# diketahui hanya dari tangkapan CSSDA dan struktur DOM, bukan dari pengamatan visual
# langsung halaman yang termuat penuh. Banyak item di bawah ini adalah kekosongan
# catatan, bukan kesalahan build — replika tidak mengarang untuk menutupinya.

## Ringkasan
- File replika: index.html (homepage, 12.736 byte), contact.html (2.972 byte), episode/aurin.html (2.911 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Behold, all things new.", "( Axis Collective Nine ) Wahr, Gut, Schön", "Index", "Contact",
  "Axis Collective Nine", "Intro", "Episode", "TDM", "TDM Corporate", "Scene", "Close",
  "Introduction", ketujuh nama scene termasuk "Forest (Day) Day",
  "Forest (Night) Night", "Rain Rainy Day", "Sound On", "Epilogue", ke-17 nama
  episode termasuk "B&C Casa" — tertulis "B&amp;C Casa" di source HTML dan
  ter-render sebagai "B&C Casa" — "Vitsø", "Akio Fujimara", "Ryota Wanabe",
  "Masaki Yamano", "© 2025 Axis Collective Nine").
- Yang paling merusak kemiripan: pengalaman WebGL (kanvas 3D + foto melayang +
  scene waktu-hari + suara) tidak bisa direplikasi 1:1 dari catatan tertulis;
  replika memakai panel gradien statis sebagai pengganti. Diikuti oleh isi
  halaman Contact dan episode Aurin yang tidak terekam sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Kanvas utama | Pengalaman WebGL: kanvas nyaris-hitam dengan foto-foto kecil melayang dan objek 3D putih besar membawa tipografi "Axis Collective Nine" | Objek "Axis Collective Nine" diganti huruf putih besar statis dengan bayangan tipis; foto melayang diganti dua blok gradien (siluet rumah hutan, meja beton) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset WebGL/foto asli — pengalaman WebGL tidak bisa direplikasi 1:1 dari catatan tertulis. Perbaikan terbaik: bangun ulang dari observasi live situs yang termuat penuh, dengan aset pengganti berlisensi bebas | Critical |
| 2 | Homepage | Loader | Loader hitam, "( 0 % )" kanan-bawah, hanya mencapai 1% setelah ~10 detik; penyelesaian ke 100% tidak teramati dalam sesi | Loader menghitung 0→100% dalam ~12 detik lalu halaman tampil | Perilaku loader asli tidak pernah selesai teramati — replika memilih menyelesaikan hitungan agar halaman bisa dipakai. Observasi ulang dengan waktu muat cukup untuk mencatat durasi dan perilaku loader sampai selesai; samakan ritme bila teramati | High |
| 3 | Contact | Seluruh halaman | Halaman /contact/ ada (URL terverifikasi), isinya tidak terekam | Hanya top bar, bottom bar, heading "Contact", dan marker "[Contact page content not captured verbatim…]" | Observasi ulang halaman /contact/ dan salin seluruh isi verbatim (teks, form, alamat, email, telepon), lalu bangun ulang halamannya. Jangan mengarang | High |
| 4 | Episode Aurin | Seluruh halaman | Halaman /episode/aurin/ ada (URL terverifikasi), isinya tidak terekam | Hanya top bar, bottom bar, heading "Aurin", dan marker "[Episode content not captured verbatim…]" | Observasi ulang halaman /episode/aurin/ dan salin seluruh isi verbatim (teks, gambar, deskripsi), lalu bangun ulang halamannya. Jangan mengarang | High |
| 5 | Homepage | Introduction — scene carousel | Scene carousel WebGL dengan 7 scene sebagai state waktu/hari/pencahayaan; kontrol carousel persisnya tidak terekam | Carousel klik-sederhana: satu panel gradien per scene + daftar 7 nama scene yang bisa diklik; gradien adalah tebakan visual atas state siang/malam/senja/hujan, bukan render WebGL asli | Observasi ulang kontrol carousel asli (panah/dot/klik nama) dan tampilan tiap scene; samakan model interaksi dan ganti gradien dengan render yang paling mirip | High |
| 6 | Homepage | Introduction — suara | Toggle "Sound On" dengan audio (isi audio tidak terekam) | Tombol toggle label saja ("Sound On" ↔ "Sound Off"); tidak ada audio yang diputar | Tidak ada perbaikan tanpa aset audio asli. Catat: tidak ada audio di replika karena tidak ada audio yang terekam | Medium |
| 7 | Homepage | Epilogue | Section "Epilogue" ada; isi teksnya tidak terekam | Hanya heading "Epilogue" + marker | Observasi ulang section Epilogue dan salin isi verbatim, lalu isi sectionnya | Medium |
| 8 | Homepage | Episode — 16 episode selain Aurin | 17 episode tercantum; halaman detail di bawah /episode/<slug>/ | Hanya Aurin yang punya halaman (episode/aurin.html); 16 episode lain tampil sebagai teks tanpa tautan | Bangun halaman detail 16 episode lain setelah isinya terekam verbatim; sampai saat itu jangan buat halaman berisi karangan | Medium |
| 9 | Homepage | Credits | Section "Credits" dengan Akio Fujimara, Ryota Wanabe, Masaki Yamano, dst. (nama lain + peran tidak terekam) | Ketiga nama tampil; sisanya marker "[Other credits not captured verbatim…]" | Observasi ulang Credits: salin semua nama + peran verbatim, lalu lengkapi | Medium |
| 10 | Semua halaman | Footer — tautan legal | Tautan legal ada; label dan URL-nya tidak terekam | Hanya "© 2025 Axis Collective Nine" + marker "[Legal links — labels not captured verbatim…]" | Observasi ulang footer: salin label + URL tautan legal verbatim, lalu tambahkan | Medium |
| 11 | Homepage | Bottom bar | Item: Intro / Episode / TDM / TDM Corporate / Scene / Close / Contact; arti dan tujuan "TDM", "TDM Corporate", "Scene", "Close" tidak terekam | "Intro" dan "Episode" menaut ke section, "Contact" ke contact.html; "TDM", "TDM Corporate", "Scene", "Close" tampil sebagai teks tanpa tautan | Observasi ulang fungsi tiap item bottom bar; beri tautan/perilaku sesuai aslinya | Medium |
| 12 | Homepage | Top bar — "Index" | "Index" di tengah top bar; tujuannya tidak terekam | "Index" tampil sebagai teks tanpa tautan | Observasi ulang tujuan "Index"; beri tautan sesuai aslinya | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: foto melayang diperkecil, bottom bar merapat, scene stage diperpendek) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Tipografi & warna | Serif kecil untuk motto/kutipan, grotesque kecil untuk navigasi; hitam nyaris pekat; tidak ada nama font atau hex yang dipublikasikan | Font sistem (Georgia serif + grotesque/Arial grotesque); hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar hitam, "Behold, all things new." serif kecil kiri-bawah, "( n % )" kecil kanan-bawah dengan spasi di dalam kurung, tanpa progress bar/logo/teks lain.
- Top bar: "( Axis Collective Nine ) Wahr, Gut, Schön" kiri, "Index" tengah, "Contact" kanan (menaut ke /contact/).
- Kanvas: latar nyaris-hitam, tipografi "Axis Collective Nine" putih besar, foto kecil melayang (pengganti gradien untuk rumah hutan dan meja beton).
- Bottom bar: ketujuh item berurutan persis — Intro / Episode / TDM / TDM Corporate / Scene / Close / Contact.
- Introduction: ketujuh nama scene verbatim, termasuk pengulangan kata persis seperti tercatat ("Forest (Day) Day", "Forest (Night) Night", "Rain Rainy Day") — tidak diperbaiki; toggle "Sound On".
- Episode: ke-17 nama episode verbatim dan berurutan (Aurin, Otto Archer, B&C Casa, Brann, Dillan Scoff, Donal Jude, Jean Provin, Konrad Grell, Mujo, Richard Neuman, Richard Sapp, Shiro Kurahana, The Desk Group, Tom Sacks, UMS, Vitro, Vitsø); Aurin menaut ke episode/aurin.html.
- Credits: ketiga nama yang terekam verbatim (Akio Fujimara, Ryota Wanabe, Masaki Yamano).
- Footer: "© 2025 Axis Collective Nine".
- Bahasa: seluruh teks dalam Bahasa Jerman, tidak diterjemahkan; tema gelap (hitam) saja.
- Yang TIDAK ADA tetap tidak ada: tidak ada pengalih bahasa, toggle gelap/terang, form, popup, banner cookie, newsletter, login, video, peta, atau teks karangan.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini — dan tidak bisa dilakukan sebelum situs asli berhasil dimuat melewati loader. Lakukan setelah observasi ulang berhasil.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13 (perilaku loader sampai selesai, isi Contact, isi episode Aurin, kontrol + tampilan scene carousel, isi Epilogue, 16 halaman episode lain, Credits lengkap, tautan legal, fungsi bottom bar, tujuan "Index", layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live yang terkonfirmasi di situs ini (tidak ada harga, stok, jam live, atau feed).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 1).
- Pengalaman WebGL adalah inti situs ini dan TIDAK bisa direplikasi 1:1 dari catatan tertulis — replika meniru struktur, teks, dan carousel scene dari catatan; panel gradien scene adalah representasi statis paling mirip, bukan WebGL asli (item 1, 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Skor award CSSDA (UI 8.35, UX 8.20, Innovation 8.38, judge 8.31, WOTD 16 Nov 2026) adalah data CSSDA, bukan teks di situs — tidak ditampilkan sebagai isi situs di replika.
