# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kern & Measure Lab
# URL: https://kernmeasurelab.example
# JENIS SITUS: Company profile / landing page (agensi kreatif, multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 17 (5 gerakan terdokumentasi, 6 belum teramati) — video hero tidak terputar di sesi ini, hero sangat pinned/tahan scroll, jam DXB 04:55 terverifikasi; grid WORK dan footer tidak tercapai.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/15-the-kernmeasurelab/kernmeasurelab-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-kernmeasurelab-com-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md ## 5. Kern & Measure Lab dan lapa-fase-0-batch2-2026-11-22.md
# ## 5. Kern & Measure Lab), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 14 KB), work.html (Work, 9 KB),
  about.html (About, 7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("BYE BYE BORING PR... HELLO Kern & Measure Lab", "131,271 PR agencies",
  "CREATIVE PR FOR FAME HUNGRY BRANDS", "© 2026 Kern & Measure Lab",
  "Part of The Mother Family", "Sign up to our newsletter", "GLOBAL CAMPAIGNS",
  "Play full video", "Scroll down", "We'd love to hear from you",
  "VIEW ALL WORK", "GET IN TOUCH", dan keenam judul case Work).
  Angka "131,271" muncul persis — tidak dibulatkan, tidak diubah formatnya.
- Yang paling merusak kemiripan: foto/gambar case dan video hero asli tidak
  terverifikasi isinya dan diganti placeholder; isi halaman Work/About di luar
  konten homepage tidak terobservasi; isi dialog "Offices" tidak pernah dibuka.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Video hero ("Play full video") — isinya tidak terverifikasi (video tidak diputar saat observasi); hero tampil sebagai bidang hitam statis di capture | Tombol "Play full video" membuka dialog berisi area video placeholder berlabel | Observasi ulang: putar video hero, catat isinya (durasi, adegan, teks di dalam video), lalu bangun area video yang sesuai | High |
| 2 | Homepage | Work — 6 kartu case | Foto case asli tiap kartu (isi foto tidak terverifikasi di observasi) | Tiap kartu memakai panel gradien abu berlabel nama case (placeholder) | Observasi ulang tiap gambar kartu, deskripsikan isinya, ganti placeholder dengan gambar pengganti paling mirip | High |
| 3 | Work | Halaman Work | Isi halaman Work di luar kartu case tidak terobservasi (slug URL persis juga tidak terverifikasi) | Halaman Work replika hanya memuat 6 kartu case + newsletter + footer, dengan nama file lokal work.html | Observasi ulang halaman Work asli (slug, heading, teks, filter/kategori bila ada) lalu lengkapi halaman | High |
| 4 | About | Halaman About | Isi halaman About di luar heading + paragraf homepage tidak terobservasi (slug URL persis juga tidak terverifikasi) | Halaman About replika hanya memuat heading + paragraf About + newsletter + footer, dengan nama file lokal about.html | Observasi ulang halaman About asli (slug, section tambahan, foto tim/kantor bila ada) lalu lengkapi halaman | High |
| 5 | Semua halaman | Header — dialog "Offices" | Dialog "Offices" tidak dibuka saat observasi — isinya tidak diketahui | Dialog replika hanya memuat daftar lima nama kantor dari footer (Amsterdam, Berlin, Dubai, London, New York) | Observasi ulang: buka dialog Offices, catat isinya verbatim (alamat? jam? tautan per kantor?), lalu samakan | High |
| 6 | Homepage | Footer — jam live Dubai | Jam live kantor Dubai terlihat "16:07" saat capture; letak persis jam di halaman tidak tercatat | Jam live (Asia/Dubai, berdetak tiap detik) ditempatkan di samping entri "Dubai" di daftar kantor footer | Verifikasi letak jam yang sebenarnya di situs asli (header? footer? halaman Offices?) dan pindahkan bila salah | Medium |
| 7 | Homepage | Footer — sosial media | Sosial LinkedIn, Instagram, YouTube, WhatsApp (href persis tidak terverifikasi) | Tautan sosial memakai href "#" (tautan mati) | Verifikasi href tiap sosial dari situs asli, lalu isi tautan | Medium |
| 8 | Homepage | Header — urutan menu | Berkas research mencatat "WORK, ABOUT, SPECIALISMS, JOIN US, CONTACT US, LATEST"; berkas Fase 0 mencatat "Work, About, Latest, Join Us, Contact" | Replika memakai urutan berkas research | Verifikasi urutan menu yang sebenarnya di situs live dan samakan bila berbeda | Medium |
| 9 | Homepage | Get in touch | Tombol "GET IN TOUCH" — tujuannya tidak terverifikasi (tidak ada halaman Contact yang terobservasi isinya) | Tombol tidak menavigasi ke mana pun | Verifikasi tujuan tombol (halaman Contact? mailto? anchor?) lalu sambungkan | Medium |
| 10 | Homepage | Specialisms | Model interaksi daftar (tautan ke halaman masing-masing? filter? teks statis?) tidak terverifikasi | Daftar tampil sebagai teks statis | Verifikasi apakah tiap specialism bisa diklik dan ke mana, lalu samakan | Medium |
| 11 | Semua halaman | Tipografi | Typeface menurut Gallery: condensed grotesque; headline bold condensed uppercase | Font sistem (Arial Narrow/Helvetica Condensed/Arial) sebagai pendekatan — condensed grotesque bukan font sistem dan tidak dibundel | Bila condensed grotesque tersedia dari sumber berlisensi, pakai font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (menu menumpuk, grid kartu satu kolom di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "Kern & Measure Lab", menu WORK / ABOUT / SPECIALISMS / JOIN US / CONTACT US / LATEST, tombol dialog "Offices".
- Hero: bidang hitam, teks verbatim "BYE BYE BORING PR... HELLO Kern & Measure Lab", tombol dialog "Play full video", indikator "Scroll down", tanpa tombol lain.
- Specialisms: label "SPECIALISMS" + ketujuh item berurutan (GLOBAL, CONSUMER, CORPORATE, SPORTS, SOCIAL, STUDIO, TECH).
- "THIS IS WHY": heading + "There are approximately 131,271 PR agencies in the world. So why choose us?" — angka persis.
- "ABOUT US": "CREATIVE PR FOR FAME HUNGRY BRANDS" + paragraf verbatim lengkap + tombol "Find out more" (→ halaman About).
- "WORK": "GLOBAL CAMPAIGNS" + keenam kartu case verbatim (Larkmart — Trolley Bag; Velocar — Black Mambas; Biscora — Cake Wing; Crema Nova — Vertuo World — Lena Starr; Brouwer — First F1 Season Ticket; Riverside Athletic — Kern & Measure Lab FC — Pride Playbook) + tombol "VIEW ALL WORK" (→ halaman Work).
- "GET IN TOUCH": "WORK WITH US" + teks verbatim + tombol "GET IN TOUCH".
- Newsletter: "Sign up to our newsletter" + email textbox + tombol "Subscribe", tanpa fungsi submit nyata (form tidak disubmit saat observasi).
- Footer: sosial LinkedIn / Instagram / YouTube / WhatsApp; kantor Amsterdam / Berlin / Dubai / London / New York; "© 2026 Kern & Measure Lab. All rights reserved."; "Part of The Mother Family".
- Jam live Dubai dibangun sebagai jam live (Asia/Dubai, berdetak tiap detik), bukan snapshot statis.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, form kontak, kotak pencarian, login, keranjang, checkout, popup, banner cookie, pagination, filter/sort/search, peta, 3D, pengalih bahasa, toggle gelap/terang, atau tombol "back to top".

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1–10 (video hero, gambar kartu, isi halaman Work/About, isi dialog Offices, letak jam Dubai, href sosial, urutan menu, tujuan tombol GET IN TOUCH, interaksi Specialisms, layout tablet/mobile).
15. Halaman Consumer, Join Us, Latest, Contact, dan Specialisms tidak dibangun di replika ini karena isinya tidak terobservasi sama sekali — perlu observasi tersendiri bila halaman-halaman itu harus direplikasi.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam kantor Dubai adalah live di situs asli; di replika dibangun sebagai jam live juga (Asia/Dubai) — nilai "16:07" adalah snapshot saat capture observasi.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai placeholder berlabel dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Halaman Consumer, Join Us, Latest, Contact, Specialisms tidak direplikasi karena tidak ada observasi isinya — bukan karena tidak ada di situs asli.
