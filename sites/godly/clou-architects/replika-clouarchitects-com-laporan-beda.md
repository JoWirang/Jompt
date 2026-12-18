# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg Craft
# URL: https://henriksolbergcraft.example
# JENIS SITUS: Company profile (studio arsitektur), multi-page
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 20 (8 gerakan terdokumentasi, 4 belum teramati) — strip work scroll-linked melengkung, kursor kustom berubah warna, highlight wipe "Henrik Solberg Craft.", cookie ditutup via "×"; counter tetap 0 (count-up BELUM TERAMATI, bukan dibantah).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/19-clou-architects/clouarchitects-com/) terhadap
# dokumen spesifikasi Fase 2 (replika-clouarchitects-com-spesifikasi.md) dan berkas
# observasi (godly-research-2-2026-11-22.md §8 dan godly-fase-0-batch2-2026-11-22.md
# §19), termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage/Info, 24.553 byte), projects.html (12.442 byte),
  about.html (7.933 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("We do social space.", "Henrik Solberg Craft /klu:/ noun", "Master Planning", "Website by Unseen
  Studio", "We find the Henrik Solberg Craft. We find the Henrik Solberg Craft.", "We do Inside-Outside design. We do
  Inside-Outside design.", "We are Henrik Solberg Craft.", "We are a community of optimists.",
  "Wuhan Ski Resort", "Duhui Peninsula Kunming", "Henrik Solberg Craft | All rights reserved
  ©2026", "(沪ICP备2021037401号-2)", "OK, I accept +", "En / 中文").
  Keempat counter menampilkan "0" — benar, seperti yang teramati live. Angka 70 / 103 /
  63 / 450 TIDAK muncul sebagai nilai counter di mana pun (angka "103" yang muncul hanya
  bagian dari nomor registrasi verbatim "(沪ICP备2021037401号-2)"; "450" hanya koordinat
  path SVG; "63" tidak muncul sama sekali).
- Yang paling merusak kemiripan: foto asli diganti stand-in SVG (tidak bisa disalin
  mentah — berhak cipta), dan 11 paragraf terpotong di tampilan halaman sehingga
  replika hanya memuat fragmennya + penanda "[cut off]".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Our work, Recent awarded projects | Foto asli: interior merah melengkung dengan rak grid merah, palem hijau, atap kaca (hero full-width); foto thumbnail 6 proyek; foto Wuhan Ski Resort dan Duhui Peninsula Kunming | Semua foto diganti stand-in SVG/gradien (bentuk merah melengkung + grid rak + palem hijau untuk hero; blok abu untuk thumbnail dan proyek) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Intro, Our work, Definition, Our approach, Our team | 11 paragraf lengkap (intro 2, Our work 4, Definition 2, Our approach 2, Our team 2) | Hanya fragmen awal tiap paragraf + penanda "[cut off]" / "[cut off in page view]" — ujung paragraf tidak tercatat di observasi | Observasi ulang tiap section dan salin ujung paragraf verbatim, lalu ganti penanda dengan teks lengkap. Jangan melengkapi dengan karangan | High |
| 3 | Homepage | Counters | Keempat counter menampilkan "0" di tampilan halaman; berkas Fase 0 mencatat statistik yang dimaksud: 70 creative minds, 103 awards won, 63 projects built, 450 social spaces — kemungkinan counter menghitung naik saat scroll, tapi animasi itu TIDAK terverifikasi | Counter menampilkan "0" statis, tanpa animasi count-up | Observasi ulang: scroll ke section counter dan amati apakah angka menghitung naik ke 70/103/63/450; bila ya, bangun animasi count-up ke nilai itu dan catat sebagai terverifikasi; bila tidak, "0" sudah benar | High |
| 4 | Homepage | Our team — heading | Catatan section: "We are a community of optimists."; catatan tipografi di berkas yang sama mencatat bentuk render ganda "We are a community of optimists. of optimists." | Replika memakai "We are a community of optimists." (mengikuti catatan section) | Verifikasi ulang di situs asli apakah heading tim digandakan seperti heading lain; samakan bila berbeda | Medium |
| 5 | Homepage | Our offices | Tombol "Shanghai +", "Beijing +", "Hong Kong +" — isi di baliknya (alamat/kontak kantor) tidak tercatat | Tombol tampil tertutup, klik tidak membuka apa pun (perilaku buka tidak terverifikasi, jadi tidak dibangun) | Buka tiap tombol di situs asli, catat isinya verbatim, lalu bangun perilaku buka/tutup yang sebenarnya | Medium |
| 6 | Semua halaman | Header, Footer — tautan | Path URL halaman: Contact, Awards, News, Careers, Privacy Policy, Terms & Conditions, halaman proyek individual; href tautan sosial | Tautan-tautan itu memakai href="#" (placeholder) karena path tidak tampil di tampilan homepage; hanya Projects → projects.html, Info → index.html, About/Team → about.html yang ditautkan antar-halaman replika | Amati href sebenarnya dari menu/footer situs asli dan ganti placeholder "#" dengan path yang benar | Medium |
| 7 | Homepage | Loader | Angka menghitung naik (terlihat pada "49") + bar hitam "We are Henrik Solberg Craft." di atas putih | Loader menghitung naik 0 → 100 dengan increment acak 1–3 per 30 ms, lalu hilang | Samakan ritme hitungan bila teramati lebih detail (durasi total dan angka awal loader tidak tercatat) | Low |
| 8 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query 900 px: grid thumbnail 2 kolom, counter 2 kolom, menu tetap) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Semua halaman | Tipografi | Sans-serif polos, display sangat besar hitam; tidak ada nama font yang dipublikasikan | Font sistem (Helvetica Neue/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Semua halaman | Warna | Hex adalah perkiraan visual dari tampilan halaman | Replika memakai putih #FFFFFF, hitam #000000, dan perkiraan merah/hijau pada stand-in foto | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Homepage | Header — hover, bahasa | Styling hover tautan tidak diisolasi; perilaku pengalih "En / 中文" tidak diuji (tidak diklik) | Replika tidak memberi styling hover khusus; "En / 中文" tampil sebagai teks statis | Amati hover tiap tautan dan perilaku klik pengalih bahasa, lalu samakan | Low |
| 12 | Homepage | Our work — thumbnail strip | Strip 6 thumbnail proyek (alt text tercatat); perilaku strip (scroll horizontal? grid statis?) tidak tercatat | Replika menampilkan strip sebagai grid 3 kolom statis | Verifikasi apakah strip aslinya grid statis, scroll horizontal, atau carousel; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar putih, angka menghitung naik, bar hitam "We are Henrik Solberg Craft.", tanpa progress bar atau elemen lain.
- Header: logo empat bentuk geometris hitam (half-circle, triangle, circle, square); menu "Projects" / "Info" (digarisbawahi = aktif) / "Contact"; "En / 中文" kanan-atas.
- Hero: headline raksasa "We do social space." + foto full-width (stand-in merah/palem/atap kaca).
- Intro: kedua paragraf verbatim dengan penanda terpotong, tidak dilengkapi karangan.
- Our work: heading ganda "We do social space. We do social space." verbatim, keempat paragraf terpotong, "View projects +", strip 6 thumbnail dengan alt text verbatim.
- Definition: "Henrik Solberg Craft /klu:/ noun — Ordinary to extraordinary" + dua paragraf terpotong.
- Our approach: heading ganda "We find the Henrik Solberg Craft. We find the Henrik Solberg Craft." + dua paragraf terpotong.
- Our services: heading ganda "We do Inside-Outside design. We do Inside-Outside design." + kedelapan layanan dengan deskripsi verbatim.
- Our offices: tombol "Shanghai +", "Beijing +", "Hong Kong +" tampil tertutup; tidak ada isi karangan di baliknya.
- Our team: "We are a community of optimists." + paragraf verbatim + "View team +" / "View careers +" + dua paragraf terpotong.
- Our clients: "We work with ambitious clients." + paragraf verbatim.
- Our awards: paragraf verbatim + "View all awards +".
- Counters: keempatnya menampilkan "0" seperti teramati — TIDAK dibangun sebagai 70/103/63/450.
- Recent awarded projects: "Wuhan Ski Resort" dan "Duhui Peninsula Kunming", masing-masing "View project +".
- Footer: "Back to top", Navigation (Projects, About, Team, Awards, News, Careers, Contact), Social (Instagram, WeChat sebagai tombol, LinkedIn, Pinterest, Telegram, Newsletter), "Henrik Solberg Craft | All rights reserved ©2026", "Privacy Policy", "Terms & Conditions", "(沪ICP备2021037401号-2)", "Website by Unseen Studio".
- Dialog cookie: hitam, kanan-bawah, "We use cookies to improve your experience. Learn more" / "OK, I accept +" / "×", tampil saat load (tidak diterima).
- Yang TIDAK ADA tetap tidak ada: TIDAK ADA cincin orbital thumbnail berputar (dideskripsikan Godly tapi tidak muncul live); tidak ada form, popup/modal lain, newsletter form, login, keranjang, video player, toggle gelap/terang, atau tombol CTA di hero.
- Arsitektur halaman: multi-page dipertahankan — homepage/Info + Projects + About/Team sebagai file terpisah, bukan satu halaman panjang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 12 (ujung paragraf terpotong, perilaku counter, heading tim, isi kantor, path URL, perilaku strip thumbnail).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang teramati — semua konten statis; satu-satunya elemen yang berubah adalah angka loader.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
- Godly mendeskripsikan situs ini dengan "spinning orbital ring of project thumbnails" — desain itu TIDAK muncul live pada 22 Nov 2026 dan TIDAK dibangun; kemungkinan dari desain lama atau halaman lain yang tidak dibuka.
