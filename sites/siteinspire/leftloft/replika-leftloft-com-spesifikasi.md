# Spesifikasi Replika 1:1 — Civic Academy Collective — https://civicacademycollective.example

Gabungan No. 474 (DPS #274, batch 55, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:02 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada kartu proyek, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login. Dialog cookie dibiarkan apa adanya (tidak diklik).

## 1. Identitas

- Nama situs: Civic Academy Collective
- URL: https://civicacademycollective.example
- Jenis: situs studio branding dan komunikasi, homepage + halaman kedua About (/about/).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Teks hitam di atas putih; kartu proyek berupa persegi panjang abu pucat / putih polos berisi teks hitam; teks kartu yang di-hover berubah menjadi merah.
- Bar kontak/footer bawah berwarna hitam dengan teks putih.
- Jenis huruf sans ringan dan besar untuk headline; teks isi sans polos dan kecil.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: logo "Civic Academy Collective" dan tautan "About", "Work", "Contact", "EN".

## 4. Hero

- "We help companies resonate with people, designing visual identity, products and communication since 1997" dengan tombol pil "ABOUT US".

## 5. Isi homepage

### 5.1 Kartu proyek (grid, teks saja)

- "Inspiring Cities"
- "TORINO 2025 FISU WORLD UNIVERSITY GAMES WINTER"
- "Miart 2024"
- "INSPIRING PEOPLE / 02"
- "EVENT DE[terpotong]" (tertutup dialog cookie pada tangkapan layar)
- "Fondazione Prada"
- "FONDAZIONE PRADA"
- "WE CREATE BRANDS THAT INSPIRE THE WORLD"
- "DISCOVER OUR WORK"

### 5.2 Bagian bawah homepage

- "Have a project?"
- "Contact us"
- Tautan sosial: "Instagram", "Facebook", "Twitter", "Linkedin".

## 6. Footer

- Bar hitam: "Have a project?", "Contact us", tautan sosial "Instagram", "Facebook", "Twitter", "Linkedin", dan "©2025 Civic Academy Collective SPA — CAPITALE SOCIALE 50.000 € I.V. — P.IVA/C.F. 12156130150 — REA 1531805 — VIA ROVETTA, 20 20127 MILANO" serta "PRIVACY POLICY".

## 7. Halaman kedua — About (https://civicacademycollective.example)

- "Civic Academy Collective is an independent branding and communication design studio based in Milan, Italy. It helps"
- "CREATIVITY MATTERS"
- "We believe that the fusion of beauty, culture and thought is the key to creating bold projects."
- "PLAY VIDEO"
- "Explore", "Visualise", "Shape"
- "In 2015 Civic Academy Collective created Luft, a research platform dedicated to creative thinking and co-design producing workshops, events, conferences, multidisciplinary experiments and content."
- "HOW WE DO IT"
- "Civic Academy Collective works with its clients, combining a general vision and attention to detail with a multidisciplinary approach to create meaningful and effective projects."
- "Co-design"
- "Clients and designers work together in workshops to speed up decisions and create the strategy for projects."
- "Design network"
- "Professionals, creatives and high-level suppliers selected for over 1000 projects guarantee quality and diverse outcomes."
- "Design driven"
- "Design tools"

## 8. Animasi

- Hover pada kartu proyek: teks kartu berubah menjadi merah di atas latar abu pucat — perubahan warna, tanpa gerakan.
- Hover kedua (pada kartu lain): perubahan warna merah yang sama.
- Scroll: bagian-bagian muncul di tempatnya tanpa fade atau gerakan yang teramati antar tangkapan layar.
- Tidak ada durasi animasi yang terukur untuk gerakan apa pun — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hover on a project card — its text turns red on a pale grey background | Hover, project card | BELUM TERAMATI (ganti warna, bukan gerakan) | tidak tercatat |
| 2 | Hover (second, on another card) — same red colour change | Hover, project card | BELUM TERAMATI (ganti warna, bukan gerakan) | tidak tercatat |
| 3 | Scroll — sections appear in place with no fade or movement observed | Scroll, homepage | BELUM TERAMATI (tidak ada fade atau gerakan yang terlihat) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: header "Civic Academy Collective" — hero "We help companies resonate with people, designing visual identity, products and communication since 1997" + tombol "ABOUT US" — grid kartu proyek teks saja — pita pernyataan "WE CREATE BRANDS THAT INSPIRE THE WORLD" + "DISCOVER OUR WORK" — bar kontak/footer hitam "Have a project?" / "Contact us". Halaman kedua About: headline "Civic Academy Collective is an independent branding and communication design studio based in Milan, Italy. It helps" — "CREATIVITY MATTERS" — "PLAY VIDEO" — "Explore" / "Visualise" / "Shape" — "In 2015 Civic Academy Collective created Luft, …" — "HOW WE DO IT" — blok metode ("Co-design", "Design network", "Design driven").

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- TIDAK ADA gambar di homepage — kartu proyek hanya teks di kotak pucat; hover kartu tidak memunculkan gambar. Di build, kartu proyek adalah kotak pucat berisi teks saja.
- Hover kartu membuat teks menjadi merah — ini perubahan warna (state :hover), bukan gerakan; tidak ada durasi yang diisi untuk hover ini.
- Kalimat pembuka halaman About ("Civic Academy Collective is an independent branding and communication design studio based in Milan, Italy. It helps") dikutip apa adanya seperti yang terlihat; kelanjutannya tidak teramati.
- Daftar blok metode di halaman About berakhir pada "Design tools" seperti yang terlihat; kelanjutannya tidak teramati.
- Kartu "EVENT DE[terpotong]" tertutup dialog cookie pada tangkapan layar; dikutip apa adanya dengan penanda terpotong.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Dialog cookie: "We use cookies!", "We only use functional and analytical cookies to ensure our website functions optimally", "read more", "These cookies do not use any personal data.", dengan tombol "ACCEPT" dan "REJECT" — tidak ada yang diklik. Dialog ini menutupi sebagian grid proyek dan teks isi. Dialog cookie TIDAK PERNAH direplika di build.
- Satu gambar di halaman About masih pending saat pertama dilihat.
- Kelanjutan kalimat pembuka About setelah "It helps" tidak teramati.
- Kelanjutan daftar metode About setelah "Design tools" tidak teramati.
