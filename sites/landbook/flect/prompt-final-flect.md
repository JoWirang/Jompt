Bangun ulang website EchoShift 60 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — EchoShift 60

- URL: https://echoshift60.example (termbuat sebagai https://echoshift60.example)
- JENIS SITUS: Landing / QR casting app (satu viewport)
- Tanggal observasi: 27 Nov 2026 (09:56–10:01 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: EchoShift 60
- URL: https://echoshift60.example — termuat sebagai https://echoshift60.example ("www." ditambahkan, trailing slash)
- Judul tab homepage: "EchoShift 60"
- Bahasa: Inggris seluruhnya; tidak ada pemilih bahasa.
- Jenis: landing / QR casting app — satu viewport, tidak bisa discroll.

## §2. PETA SITUS

- Banyak halaman (semua hitam kosong).
- / (homepage) — termuat (satu viewport).
- /pricing — halaman hitam kosong (URL tetap, tab "EchoShift 60", TIDAK ADA teks/H1/404/header/footer).
- /about — halaman hitam kosong (sama).
- /blog — halaman hitam kosong (sama).
- /contact — halaman hitam kosong (sama).
- /careers — halaman hitam kosong (sama).
- TIDAK ADA header, menu, atau footer di halaman mana pun.

## §3. DESAIN GLOBAL

- Latar homepage: kemungkinan besar putih / terang di bagian atas (area H1 dan instruksi) dan hitam di bagian bawah (area QR) — atau seluruhnya hitam dengan panel putih di tengah; pembacaan visual dari screenshot: H1 dan instruksi di area terang, QR di kotak putih membulat di atas latar gelap. Palet dibangun sesuai kesan ini dan dicatat di §12.
- Teks: hitam di area terang; putih di area gelap.
- Font: sans-serif modern.
- Layout: satu viewport, konten terpusat.
- Radius sudut: kotak QR membulat.

## §4. HEADER / NAVIGASI

- TIDAK ADA header, menu, navigasi, atau footer di homepage maupun kelima path.
- TIDAK ADA loader, cookie dialog, atau pop-up.

## §5. HOMEPAGE — HERO

- Logo: wordmark merah "EchoShift 60" dengan ikon casting (segitiga / layar dengan gelombang) di sampingnya.
- H1 persis: "Scan the code below to start casting".
- Di bawah H1 ada dua pill instruksi: "STEP 1 Open the EchoShift 60 app on your phone" dan "STEP 2 Scan the QR code".
- Di bawahnya ada QR code hitam-putih di dalam kotak putih membulat.
- QR code TIDAK discan — isinya TIDAK diketahui dan TIDAK dikarang; di build diganti panel QR berlabel.

## §6. HOMEPAGE — URUTAN SECTION

1. Satu-satunya section: hero QR casting (lihat §5).
2. TIDAK ADA section lain — halaman tidak bisa discroll; screenshot identik antar tampilan / scroll.

## §7. HOMEPAGE — DETAIL SECTION

- TIDAK ADA harga, statistik, tombol, tautan, form, atau teks lain di homepage.
- TIDAK ADA deskripsi "happiness app" atau deskripsi produk apa pun di situs — JANGAN klaim.
- TIDAK ADA footer, copyright, email, telepon, atau alamat.

## §8. SUBPAGE

### /pricing, /about, /blog, /contact, /careers — halaman hitam kosong

- URL: https://echoshift60.example /about, /blog, /contact, /careers — URL tetap, tanpa redirect. Judul tab: "EchoShift 60".
- Halaman hitam kosong: TIDAK ADA teks, H1, 404, header, atau footer. Text view menampilkan "no text content".
- BUKAN redirect dan BUKAN halaman 404 — dibangun sebagai halaman kosong hitam berlabel dengan anotasi bahwa tidak bisa dibedakan apakah halaman memang kosong, routing fault, atau gagal render (lihat §12).
- Di build, kelima path memakai blank.html yang sama (satu halaman kosong bersama).

## §9. FOOTER

- TIDAK ADA footer di halaman mana pun.

## §10. KOMPONEN & INTERAKSI

- QR code: tampil, isi TIDAK diketahui (tidak discan).
- Scroll: halaman tidak bisa discroll (screenshot identik).
- TIDAK ADA tombol, tautan, menu, atau interaksi lain.
- Loader: TIDAK ADA. Dialog cookie: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | QR code tampil | Load | QR code hitam-putih tampil di kotak putih membulat di tengah bawah viewport (sudah terlihat di tampilan pertama) | Tidak ditiming | Terverifikasi |
| 2 | Teks STEP 1 dan STEP 2 tampil | Load | Teks "STEP 1 Open the EchoShift 60 app on your phone" dan "STEP 2 Scan the QR code" tampil sebagai pills di bawah H1 | Tidak ditiming | Terverifikasi |
| 3 | Halaman tidak bisa discroll | Scroll | Screenshot identik antar tampilan / scroll — halaman satu viewport, tidak bisa discroll | Tidak ditiming | Terverifikasi |
| 4 | QR code: isi / tujuan | Scan | QR TIDAK discan — isinya TIDAK diketahui | Tidak ditiming | BELUM terverifikasi |
| 5 | Tautan / tombol / menu | Klik | Tidak ada tombol, tautan, atau menu yang terlihat; TIDAK ada interaksi untuk diklik | Tidak ditiming | BELUM terverifikasi |
| 6 | Loader / splash screen | Load | Tidak ada loader, splash screen, atau pop-up di tampilan pertama maupun setelah reload | Tidak ada | TIDAK ada |
| 7 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, consent banner, atau pop-up di tampilan mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://echoshift60.example — dicek terminal 27 Nov 2026, homepage 539 byte (app shell React, hanya <div id="root">), CSS 1 file, total 119.952 karakter (main.95c01d38.css — bundle aplikasi, bukan CSS landing page).
- Font: Inter (font-family:Inter); Twemoji Mozilla dkk (emoji).
- Warna token: theme-color #000000; Stream Video SDK: #005fff, #00e2a1, #ffd646, #dc433b, #b38af8, #0c0d0e.
- Prompt box / elemen utama: tidak ada — homepage hanya shell; seluruh konten (logo, H1, STEP 1/2, QR code) di-render JS (main.ca0813dc.js); tidak ada class .qr / .EchoShift 60 / .logo / .hero / .step di CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Spinner loading video (.str-video__loading-indicator__icon.spinner) | 1s | linear infinite (rotation) | main.95c01d38.css — milik Stream Video SDK, BUKAN landing page |
  | Indikator suara (speech-indicator bar) | 0,4–1s | ease-in-out (silence/quiet/loud) | main.95c01d38.css — milik Stream Video SDK |
  | Tombol call controls | 0,2s | ease-out (opacity / background-color) | main.95c01d38.css — milik Stream Video SDK |
- Layout & mobile: breakpoint min-width 600px (2 aturan); radius 4px (3×), 2px, 8px, 10px; font-size tersering 13px (5×), 12px (4×).
- Yang BELUM TERAMATI: SEMUA — homepage mentah hanya shell 539 byte; tidak ada nilai CSS yang bisa dipetakan ke gerakan landing page (QR, STEP, scroll); semua durasi di CSS milik Stream Video SDK (video-call di dalam aplikasi), bukan halaman arahan; H1 tidak ada di HTML mentah (JS-rendered); 0 <video> di HTML mentah.

## §11. ALUR

- TIDAK ADA alur form / transaksi / sign-in.

## §12. YANG BELUM PASTI

- Isi QR code TIDAK diketahui (tidak discan) — panel QR di build adalah placeholder berlabel, bukan QR yang berfungsi.
- Kelima path hitam kosong: tidak bisa dibedakan apakah halaman memang kosong, routing fault, atau gagal render — dicatat di build, spec, dan laporan beda.
- Palet persis homepage (pembagian area terang / gelap) adalah kesan visual dari screenshot; tidak ada pengukuran warna.
- TIDAK ADA deskripsi produk, harga, statistik, kontak, atau footer di apa yang terlihat; ketiadaan ini dilaporkan sebagai hasil observasi, bukan bukti tidak ada di tempat lain di situs.
- Tampilan mobile / tablet TIDAK terverifikasi.
