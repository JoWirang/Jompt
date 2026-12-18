# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sightline 19 (sightline19.example)
# URL: https://sightline19.example
# JENIS SITUS: Company profile / landing page — landing page acara/festival (Sightline 19 2027)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 4 (8 Terverifikasi, 6 BELUM TERAMATI, 2 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/04-sightline19/sightline19/) terhadap
# dokumen spesifikasi Fase 2 (replika-sightline19-spesifikasi.md) dan berkas
# observasi (siteinspire-research-2026-11-22.md §4 dan
# siteinspire-fase-0-batch1-2026-11-22.md bagian 04), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 15). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~20 KB), gallery.html, tours.html, about.html, open-call.html (masing-masing ~4 KB, halaman kerangka dengan header/footer yang sama).
- Parse HTML: kelima file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 41/41 teks kunci terkonfirmasi ada di index.html (headline hero, standfirst, intro, judul City Pass + 6 deskripsi kartu yang tercatat, judul line-up + 18 nama artis termasuk "Aimò", "Iniiiron", "Ön (ӨН)", judul partners + 12 nama, 4 pertanyaan FAQ + "NO ANSWER? TEXT US ON TELEGRAM", closing, kontak, kantor, "© 2026, All rights reserved", "By sightline19.example", "GET CITY PASS", "S◇GHTLINE 19", tautan tiket eksternal).
- Yang paling merusak kemiripan: semua foto asli diganti stand-in gradien/siluet (tidak bisa disalin mentah — berhak cipta), dan isi halaman Gallery/Tours/About/Open Call tidak terobservasi sama sekali sehingga hanya berupa kerangka.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Intro | Foto asli: dinding mural grafiti, lanskap ngarai, performer dengan headdress matahari saat senja, fashion show setelan perak di dekat geodesic dome saat matahari terbenam | Semua foto diganti stand-in gradien CSS (mural = gradien merah/biru grafiti; ngarai = gradien langit senja + siluet ngarai; intro = gradien dusk + siluet) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Gallery, Tours, About, Open Call | Seluruh halaman | Halaman penuh dengan isi masing-masing (galeri foto, tur, tentang, open call) | Hanya kerangka: judul halaman + penanda "[Content not captured verbatim in observation…]" + header/footer yang sama dengan homepage | Observasi ulang keempat halaman live dan bangun isinya verbatim | High |
| 3 | Homepage | FAQ — "What is included in the ticket price?" | Jawaban ada di situs asli | Jawaban ditandai "[Answer not captured verbatim in observation — to be verified on the live site.]" | Observasi ulang FAQ dan salin jawaban verbatim | High |
| 4 | Homepage | FAQ — 3 jawaban lain | Kalimat jawaban lengkap (verbatim) | Hanya fakta-fakta jawaban yang tercatat, dirangkai sebagai baris fakta (kantor Altaven/Lakeside Row 12/jam, telepon, email; tanggal 16, 17 and 18 July 2027, 301 km, about 3–4 hours; transfers by bus and minibus) | Observasi ulang dan salin tiap kalimat jawaban verbatim | Medium |
| 5 | Homepage | Hero | Foto bergilir (mural → ngarai); model pergantian dan interval tidak tercatat; Fase 0 mencatat "tampaknya sekuens video/foto" | Slideshow 2 panel gradien dengan crossfade 6 detik (interval 6 detik adalah ASUMSI replika) | Verifikasi sifat hero (video vs slideshow), model dan interval pergantian dari situs live; samakan | Medium |
| 6 | Homepage | Line-up | Baris bernomor yang bisa diklik — perilaku/tujuan klik tidak tercatat | Baris tampil sebagai tautan dengan hover, tanpa navigasi (klik tidak ke mana-mana) | Verifikasi perilaku klik tiap baris (detail artis? audio? navigasi?) dan bangun sesuai aslinya | Medium |
| 7 | Homepage | Line-up | Catatan bahwa full Sightline 19 2027 line-up akan diungkap nanti (kalimat persis tidak terekam) | Ditampilkan sebagai penanda bracket "[Note recorded in observation: … — exact wording not captured verbatim.]" | Observasi ulang dan salin kalimat persisnya | Medium |
| 8 | Homepage | City Pass benefits | Deskripsi kartu "Music stages" dan "Gallery" + bentuk ikon kedelapan kartu | Kedua kartu tanpa deskripsi; semua ikon diganti lingkaran generik | Observasi ulang deskripsi kedua kartu dan bentuk ikon tiap kartu; ganti ikon generik | Medium |
| 9 | Homepage | Partners | Logo asli ke-12 partner (gambar logo) | Nama partner sebagai teks tebal (bukan gambar logo) | Observasi ulang tampilan logo; ganti teks dengan logo/gambar pengganti yang sesuai | Medium |
| 10 | Homepage | Loader | Layar abu-abu + counter "08"; posisi/ukuran counter, apakah menghitung naik, durasi — tidak tercatat | Overlay abu-abu dengan "08" besar di tengah, hilang setelah load (600 ms / fallback 2,5 detik) | Observasi ulang loader (reload 2x, tangkap frame pertama) dan samakan | Low |
| 11 | Semua halaman | Header | Perilaku saat scroll (fixed/menyusut/hilang) tidak tercatat | Header position absolute di atas hero (tidak fixed) — pilihan replika, bukan hasil observasi | Amati header saat scroll di situs live; samakan perilakunya | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (media query ≤900px: menu merapat, grid 2 kolom, foto intro 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Homepage | FAQ accordion | Accordion mengembang/mengempis; apakah satu panel saja atau bisa beberapa sekaligus tidak tercatat | Toggle per panel (beberapa panel bisa terbuka sekaligus) — pilihan replika | Verifikasi perilaku buka/tutup (satu vs banyak panel) dan samakan | Low |
| 14 | Semua halaman | Cookie banner | Banner putih, tombol "ACCEPT" dark-blue + "DECLINE"; teks banner, posisi, dan perilaku klik tidak tercatat | Banner fixed di bawah dengan dua tombol saja (tanpa kalimat — kalimat tidak dikarang); klik salah satu tombol menutup banner (perilaku tutup adalah asumsi) | Observasi ulang teks banner, posisi, dan perilaku ACCEPT/DECLINE; samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: menu "GALLERY / TOURS / ABOUT / OPEN CALL" kiri, wordmark "S◇GHTLINE 19" tengah, tombol "GET CITY PASS" kanan (tautan eksternal https://sightline19.example).
- Hero: foto full-bleed bergilir (dua panel), headline "The city of nomadic future", standfirst verbatim di kanan bawah, tombol "GET CITY PASS" kedua.
- Intro: teks verbatim + dua foto (stand-in).
- City Pass benefits: judul verbatim + grid 8 kartu dengan nama dan 6 deskripsi yang tercatat (2 kartu tanpa deskripsi, sesuai observasi — tidak dikarang).
- Line-up: judul "Line up Sightline 19 2026" + 18 baris bernomor dengan nama dan peran verbatim, termasuk ejaan "Aimò", "Iniiiron", "Ön (ӨН)".
- Partners: judul verbatim + 12 nama partner.
- FAQ: judul verbatim + accordion (bukan semua jawaban tampil sekaligus) + 4 pertanyaan verbatim + "NO ANSWER? TEXT US ON TELEGRAM".
- Closing/footer: "See you in the city by the lake from 16 to 18 July", CONTACTS (+00 555 010 470, hello@sightline19.example), OFFICE (Altaven, Lakeside Row 12, Mon–Fri 10:00–18:00), "© 2026, All rights reserved", "Privacy", "By sightline19.example", FOLLOW (Instagram, Facebook, YouTube).
- Tahun festival 2027 dan copyright "© 2026" dibiarkan berbeda seperti aslinya — tidak disamakan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, harga tiket, popup/modal, newsletter, login, keranjang, checkout, pagination, filter/sort/search, video player, audio, peta, pengalih bahasa, toggle gelap/terang, atau tombol "back to top".

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14 (isi keempat halaman saudara, jawaban FAQ lengkap, sifat hero bergerak, perilaku klik line-up, ikon benefit, logo partner, loader, perilaku header, perilaku accordion, teks banner cookie) dan layout tablet/mobile (item 12).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku. Ticketing bersifat eksternal (https://sightline19.example) dan bukan bagian dari replika ini.
- Data live: tidak ada data live yang perlu di-snapshot (tanggal 16, 17 and 18 July 2027 adalah tanggal acara).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Isi halaman Gallery/Tours/About/Open Call dan jawaban FAQ lengkap tidak terobservasi — ditandai eksplisit di replika dan spesifikasi, bukan dikarang.
