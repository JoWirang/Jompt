# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Works
# URL: https://cinderworks.example
# JENIS SITUS: Company profile / landing page (satu halaman + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (14 gerakan terdokumentasi, 3 belum teramati).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/zrk-technology/) terhadap dokumen spesifikasi Fase 2
# (replika-zrk-technology-spesifikasi.md) dan berkas observasi
# (zrk-technology-observasi-fase-0-1.md), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 16). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 41 KB), privacy-policy.html, terms-of-use.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("High vertival speed", "MANPAD", ").M/H).", kalimat lengkap "None of these numbers
  are ours…", "99 000", "PROVEN", "IN COMBAT", "Cinder Works INTERCEPTORS © 2026",
  "CRAFTED BY QREAM", "SUCCESSFUL MISSION TO INTERCEPT A SHAHED", "12K").
  "MANPADS" muncul 0 kali — benar, situs live memakai "MANPAD" (tunggal).
- Yang paling merusak kemiripan: foto asli diganti stand-in SVG/gradien (tidak bisa
  disalin mentah — berhak cipta), dan isi halaman legal tidak terekam verbatim penuh.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Features, Timeline, Effectiveness | Foto asli: drone interceptor (hero + spec), foto dokumenter oranye-duotone (timeline 5 bab), gambar thermal Shahed, foto drone bawah (spec), gambar transisi glitch | Semua foto diganti stand-in SVG/gradien (siluet drone delta-wing, panel gradien oranye, panel thermal) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Privacy Policy | Tabel 1–10 | Tabel № / TITLE / DESCRIPTION dengan isi deskripsi lengkap | Hanya judul section + 3 kutipan teramati yang terisi; 7 dari 10 deskripsi ditandai "[Description not captured verbatim…]" | Observasi ulang halaman Privacy Policy dan salin tiap deskripsi verbatim, lalu isi tabel | High |
| 3 | Terms of Use | Tabel 1–11 | Tabel № / TITLE / DESCRIPTION dengan isi deskripsi lengkap | Hanya judul + 6 kutipan teramati yang terisi; 5 dari 11 deskripsi ditandai "[Description not captured verbatim…]" | Observasi ulang halaman Terms of Use dan salin tiap deskripsi verbatim, lalu isi tabel | High |
| 4 | Homepage | Threat — counter slide 01 | Slide "Middle East" dengan angka (tidak teramati di observasi ini) | Slide 01 menampilkan label "Middle East" dengan angka "— — —" (placeholder, bukan angka) | Observasi ulang: scroll ke slide 01 dan catat angkanya; ganti placeholder dengan angka asli. Jangan mengarang angka | High |
| 5 | Homepage | Timeline — bab 3 dan 4 | Teks isi lengkap (terurai dari scramble) | Bab 3 berisi penanda "[AIRBORNE …]", bab 4 berisi "[…]" pada fragmen yang tidak terurai di capture | Observasi ulang bab 3 dan 4 sampai teks terurai penuh, lalu ganti penanda dengan teks asli | Medium |
| 6 | Homepage | Transisi hero → Threat | Gambar glitch full-screen (menampilkan "…: 72%"), sifatnya (video scrubbed vs gambar) tidak terverifikasi | Teks "…: 72%" di atas latar hitam + kata "security"/"threat" | Verifikasi sifat gambar transisi dari struktur halaman; bila video, bangun sebagai video scrubbed; bila gambar, pakai gambar pengganti | Medium |
| 7 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu disembunyikan, gambar di-redup-kan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 8 | Homepage | Header — menu aktif | Item menu section yang tampil berwarna putih, lainnya abu — aturan persisnya tidak konsisten antar posisi scroll di observasi | Replika memakai aturan sederhana: section yang sedang tampil = aktif | Verifikasi aturan aktif yang sebenarnya (apakah berdasarkan posisi scroll tertentu) dan samakan | Medium |
| 9 | Homepage | Loader | Persen menghitung naik dari angka rendah ke 100% (12% dan 49% tertangkap visual) | Loader menghitung naik dengan increment acak 1–4 per 28 ms | Samakan ritme hitungan bila teramati lebih detail (durasi total loader tidak tercatat) | Low |
| 10 | Semua halaman | Tipografi | Display grotesque expanded medium + mono regular; tidak ada nama font yang dipublikasikan | Font sistem (Archivo/Helvetica/Arial + ui-monospace/Consolas/Courier) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Homepage | Header — hover | Styling hover tautan tidak diisolasi/di-verifikasi sistematis | Replika tidak memberi styling hover khusus (selain border CONTACT US) | Amati hover tiap tautan dan samakan bila berbeda dari default | Low |
| 13 | Homepage | Footer — telepon | Nomor tampil "+380 63 526 0043" (href tel: tidak terverifikasi) | Nomor tampil sebagai teks biasa, TANPA tautan tel: | Benar sesuai spesifikasi (href tidak diverifikasi = jangan dibuat). Bila href tel: terverifikasi, tambahkan tautan | Low |
| 14 | Homepage | Features — gambar kartu A/B | Gambar kartu A tidak tercapture; area gambar kartu B tampak hitam | Kedua kartu memakai SVG drone generik yang sama | Observasi ulang gambar kartu A dan B; ganti stand-in dengan deskripsi/pengganti yang sesuai | Low |
| 15 | Homepage | System | Baris bisa diklik tapi klik tidak mengubah apa pun | Baris di replika tidak punya handler klik (tidak ada perubahan saat diklik) | Sudah sesuai — tidak ada perbaikan | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar charcoal, logo asterisk + "Cinder Works" atas tengah, baris "LOADING | kotak oranye kecil | cinderworks.example" tengah, "( n% )" kecil bawah tengah, bracket sudut 4 penjuru, tanpa progress bar.
- Header: logo, menu THREAT/FEATURES/EFFECTIVENESS/SYSTEM, jam live KYIV, tombol CONTACT US, strip barcode scroll-progress, satu baris, fixed.
- HUD tetap: koordinat mouse X/Y kiri-bawah, "Cinder Works INTERCEPTOR" kanan-bawah, kursor crosshair oranye, bracket sudut viewport.
- Hero: semua teks verbatim ("AIR DEFENSE INTERCEPTOR", "Cinder Works" outline / "INTERCEPTOR" solid, "AIR DEFENSE INTERCEPTOR // UAV-SYSTEM", "1ST GENERATION", "PROTOTYPE IN SERVICE", "SCROLL ↓"), tanpa tombol CTA.
- Spec hero: odometer scroll-driven 224→340 km/h, 14→20 mins, 22→30 km, 5500–6300/6000 m, panel Target tracking dengan TGT-01/02/03.
- Threat: heading, info box, counter slide 02 "Ukraine / 99 000".
- Features: kelima kartu dengan teks verbatim lengkap, termasuk typo "vertival" dan glitch ").M/H)." — tidak diperbaiki.
- Timeline: 5 bab scroll-pinned (bukan carousel), caption verbatim, HUD tanggal/jam live, overlay grid "+", animasi scramble yang berakhir jadi teks bisa dibaca (bukan teks acak yang dibekukan).
- Effectiveness: heading, dua kolom teks, perbandingan harga "$5K / MANPAD $100K / $500K / $1M+" dengan bar barcode, chip "SUCCESSFUL MISSION TO INTERCEPT A SHAHED", "Target cost $50K", dua chip "PROVEN" + "IN COMBAT" (bukan stempel), heading "The specification for this system was written by the threat itself", kalimat lengkap "None of these numbers are ours. They are the conditions that Cinder Works had to be designed against, every night." (di atas angka 948/12K, BUKAN di footer), angka 948 dan 12K di gradien hitam-oranye.
- System: keenam baris tampil sekaligus (bukan accordion), teks lengkap, klik tidak mengubah apa pun.
- Final CTA: heading + paragraf, tanpa tombol/tautan/form.
- Footer: layout [ CONTACT ] / [ MENU ] / [ SOCIAL ], "Cinder Works INTERCEPTORS © 2026", "PRIVACY POLICY" / "TERMS & CONDITIONS" (dua tautan terpisah di homepage, satu tautan gabungan di halaman legal), "CRAFTED BY QREAM" (href "#", tautan mati seperti aslinya).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7 (isi legal, angka slide 01, fragmen bab 3–4, sifat gambar transisi, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam Kyiv dan stempel tanggal/jam timeline adalah live di situs asli; di replika dibangun sebagai jam live juga (tanggal = hari saat dibuka, seperti aslinya) — bukan snapshot statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 7), bukan ditebak.
