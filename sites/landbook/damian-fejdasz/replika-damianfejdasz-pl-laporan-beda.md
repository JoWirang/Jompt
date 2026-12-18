# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Press 35
# URL: https://cinderpress35.example
# JENIS SITUS: Portofolio (desainer produk AI-native, satu halaman panjang)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live 23 Nov (14 gerakan terdokumentasi, 7 belum teramati, 0 klaim lama dibantah) — scroll-jacked + blur/fade reveal terverifikasi; klik "Stakeholder" → headline "goals" (oranye); tab "VISION" Mission terverifikasi; angka 10+/60+/5x/600k+/14d statis tanpa count-up; tombol "Coming Soon" terkonfirmasi disabled; slider scroll-progress 21/42/30 vs "26%" (22 Nov) dicatat sebagai konflik format di §12 spesifikasi/prompt.
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/19-damian-fejdasz/damianfejdasz-pl/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-damianfejdasz-pl-spesifikasi.md) dan kedua
# berkas observasi (landbook-research-2-2026-11-22.md §9 dan
# landbook-fase-0-batch2-2026-11-22.md §9), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: damianfejdasz-pl/index.html (satu halaman, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("I create designs that guide users.", "Anyone can ship a screen now, so the whole
  job is judgment", "I use AI to move faster, but judgment stays human.",
  "I'm Cinder Press 35, an AI-native product designer based in Poland.",
  "Full time hire? Open to offers", "Freelance availability: Closed",
  "© 2025 Cinder Press 35", "hello@cinderpress35.example", "Ultra Sega",
  "Fastline Conf", "Fintech Dashboard", "66%", "34", "Blueprint view").
- Yang paling merusak kemiripan: konflik sumber tentang nama dan isi section
  (Selected work vs Selected Projects; Skills vs Services; proyek Portager/Outside
  Online/InvoERP vs Ultra Sega/Fastline Conf/Fintech Dashboard) — replika mengikuti
  versi observasi live (versi B) dan mencatat konfliknya; serta gambar proyek asli
  diganti stand-in (berhak cipta) dan copy hero per audiens tidak tercatat sehingga
  toggle audiens tidak menukar copy.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Selected Projects / Selected work | KONFLIK SUMBER: Fase 0 mencatat "02 Selected work" berisi Portager, Outside Online, InvoERP; research live mencatat "Selected Projects" berisi Ultra Sega, Fastline Conf, Fintech Dashboard (66%, 3, 34 gauge), mobile-app screens | Replika memakai daftar versi B (Ultra Sega, Fastline Conf, Fintech Dashboard + tile mobile screens) dan mencatat proyek versi A di laporan ini; Portager/Outside Online/InvoERP tidak tampil sebagai tile | Observasi ulang situs asli: catat judul section yang sebenarnya dan daftar proyek lengkap beserta urutannya; samakan replika dengan hasil observasi ulang | Critical |
| 2 | Homepage | Skills / Services | KONFLIK SUMBER: research mencatat "Skills" (Product Design, Design Systems, Prototyping, AI-assisted workflows, User Research); Fase 0 mencatat "04 Services" (Product Design, Websites, Brand identity) | Replika memakai daftar "Skills" versi B; "Websites" dan "Brand identity" dari versi A tidak tampil | Observasi ulang: catat judul section yang sebenarnya dan daftar lengkapnya; samakan replika | Critical |
| 3 | Homepage | Mission (accordion) | Section 01 "Mission" berupa accordion (Fase 0); bottom pill nav menyebut "Mission" (research). Isi accordion TIDAK tercatat di sumber mana pun | Replika membangun accordion Mission dengan judul section dan item accordion berlabel "[Mission content not recorded — see specification §12]"; tidak ada isi karangan | Observasi ulang: buka tiap item accordion, salin isi verbatim, lalu isi accordion replika | High |
| 4 | Homepage | Hero — toggle audiens | Toggle User / Developer / Stakeholder menukar copy hero; copy per audiens TIDAK tercatat di research | Toggle dibangun (tiga label bisa diklik, label aktif ditandai) tetapi TIDAK menukar copy — copy hero tetap copy default yang tercatat; tidak ada copy karangan per audiens | Observasi ulang: klik tiap label audiens, salin copy hero tiap audiens verbatim, lalu pasang ke toggle replika | High |
| 5 | Homepage | Hero, Selected Projects, Me | Gambar proyek asli (Ultra Sega, Fastline Conf, Fintech Dashboard, mobile screens), portrait Cinder Press 35; satu video walkthrough marketing-site InvoERP | Semua gambar diganti stand-in CSS/SVG (panel warna + label + gauge 66%/3/34); video diganti panel stand-in berlabel | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — aset berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 6 | Homepage | Header — Blueprint view | Toggle "Blueprint view" + mode gelap blueprint setelah scroll (latar gelap, garis grid, kubus logo oranye isometrik). Hubungan persis toggle vs pemicu scroll TIDAK tercatat; Fase 0 menulis "tanpa toggle" | Replika: toggle mengaktifkan mode blueprint secara manual; scroll melewati hero juga mengaktifkan mode blueprint (sesuai "setelah scroll"); toggle bisa mematikannya kembali | Observasi ulang: tentukan apakah scroll memicu mode blueprint otomatis atau hanya toggle yang mengendalikannya; samakan perilaku replika | Medium |
| 7 | Homepage | Footer — tautan | Tautan Privacy Policy di footer; social links LinkedIn, X, Dribbble, Behance; tautan booking Cal.com (tab baru) | Footer memakai tautan placeholder ("#") untuk Privacy Policy dan tiap akun sosial karena URL persis tidak tercatat; Cal.com memakai tautan umum cal.com (tab baru) karena URL persis tidak tercatat; email memakai mailto:hello@cinderpress35.example (tercatat) | Observasi ulang: salin URL persis Privacy Policy, tiap akun sosial, dan tautan Cal.com; ganti placeholder | Medium |
| 8 | Homepage | Selected Projects | Tiga tombol "Coming Soon" dalam keadaan DISABLED | Replika menampilkan tiga tombol "Coming Soon" disabled di bawah grid proyek; tidak bisa diklik, tidak mengarah ke mana-mana | Sudah sesuai — tidak ada perbaikan, kecuali observasi ulang menunjukkan posisi/jumlah tombol berbeda | — |
| 9 | Homepage | How I work | "1 Discover / 2 Define / 3 Design / 4 Deliver" + copy "I use AI to move faster, but judgment stays human."; deskripsi tiap langkah TIDAK tercatat | Replika menampilkan keempat langkah + copy verbatim; tidak ada deskripsi karangan per langkah | Observasi ulang: salin deskripsi tiap langkah bila ada; tambahkan bila terverifikasi | Medium |
| 10 | Homepage | Me | Bio: "I'm Cinder Press 35, an AI-native product designer based in Poland." + availability "Full time hire? Open to offers" / "Freelance availability: Closed"; teks bio lengkap TIDAK tercatat | Replika menampilkan kalimat bio + kedua baris availability verbatim; tidak ada teks bio tambahan | Observasi ulang: salin teks bio lengkap bila ada lebih dari satu kalimat | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: grid menumpuk, menu disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi & warna | Sans Serif saja (Land-book); tidak ada nama font yang dipublikasikan; hex adalah perkiraan visual dari screenshot | Font sistem (Inter/Helvetica/Arial + ui-monospace) sebagai pendekatan; hex memakai palet verbatim Land-book (#F8F6F6, #121212, #313030, #787775, #D4C9A5, #133260, #051944, #ED8663, #B7724A, #D05A36) | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Satu halaman panjang, tanpa halaman tambahan (tidak ada halaman case-study — sesuai tiga tombol "Coming Soon" yang disabled).
- Header: wordmark "Cinder Press 35", menu "Projects" / "How I work" / "Skills" / "Me", tombol "Get in Touch" hitam, toggle "Blueprint view", sound toggle.
- Hero: "I create designs that guide users." (DENGAN titik, mengikuti live — bukan tanpa titik seperti preview Land-book), copy "Anyone can ship a screen now, so the whole job is judgment: what to keep, what to cut, what good actually looks like.", tombol "Get in Touch" hitam, label "User" / "Developer" / "Stakeholder", tanda "+" oranye.
- Selected Projects: tile "Ultra Sega" (green, flag), "Fastline Conf", "Fintech Dashboard" (gauge 66%, 3, 34) + mobile-app screens.
- How I work: "1 Discover / 2 Define / 3 Design / 4 Deliver" + "I use AI to move faster, but judgment stays human."
- Skills: "Product Design", "Design Systems", "Prototyping", "AI-assisted workflows", "User Research".
- Me: "I'm Cinder Press 35, an AI-native product designer based in Poland.", "Full time hire? Open to offers", "Freelance availability: Closed".
- Get in Touch: email hello@cinderpress35.example + social links LinkedIn, X, Dribbble, Behance; contact keluar situs (Cal.com tab baru + email), bukan halaman booking.
- Footer: gelap, big-type "Cinder Press 35", "© 2025 Cinder Press 35", jam lokal live Polandia/CET (teramati 12:50 saat observasi).
- Bottom pill nav: sticky saat scroll, item "Hey" / "Mission" (ikon oranye) / "Projects" / "How I work" / "Skills" / "Me" / "Get in Touch" + scroll-progress persen (teramati "26%").
- Mode blueprint: latar gelap, garis grid, kubus logo oranye isometrik.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, tidak ada form, popup, banner cookie, newsletter, login, keranjang, pagination, filter/sort/search, peta, 3D, embed sosial, pengalih bahasa.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 9, 10 (judul + isi section yang sebenarnya, isi accordion Mission, copy hero per audiens, perilaku Blueprint view vs scroll, URL Privacy Policy/sosial/Cal.com, deskripsi langkah How I work, bio lengkap, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam lokal footer Polandia/CET adalah live di situs asli; di replika dibangun sebagai jam live juga (zona Europe/Warsaw) — bukan snapshot statis. Nilai "12:50" adalah yang teramati saat observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 5).
- Video walkthrough InvoERP tidak disalin — replika memakai panel stand-in dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Konflik antara Fase 0 dan research live tentang nama/isi section TIDAK diselesaikan dengan mengarang — keduanya dicatat dan diserahkan ke observasi ulang (item 1, 2).
