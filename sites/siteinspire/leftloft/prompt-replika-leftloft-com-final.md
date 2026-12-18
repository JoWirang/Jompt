# Prompt Replika 1:1 — Civic Academy Collective — https://civicacademycollective.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://civicacademycollective.example — dicek terminal 28 Nov 2026, HTTP 200, homepage 15.206 byte. CSS 2 file: `workspace/new_static/frontend/css/main.css` (85.118 byte, HTTP 200) dan `workspace/new_static/frontend/css/cookie.css` (24.011 byte, HTTP 200, pustaka cookie-consent). 1 blok `<style>` inline di HTML.
- Durasi (main.css): 50ms; 0.05s; 0.0s; 0.2s; 0.25s; 0.3s; 1s; 2s; 200ms. Durasi (cookie.css): 0.15s; 0.25s; 0.4s.
- Easing: `cubic-bezier(0.23, 1, 0.32, 1)` (standar situs, dipakai hampir semua transisi main.css); `ease` (11× main.css, 13× cookie.css); `linear` (4× main.css, 2× cookie.css).
- Keyframes: `blink` (opacity 1→…, di main.css; 1× `@keyframes blink`).
- Animasi / transisi (dengan konteks):
  - Standar situs: hampir semua transisi `0.25s cubic-bezier(0.23, 1, 0.32, 1)` (opacity, color, top, height, border)
  - Kartu proyek (hover merah): `.home__projects_item{transition: background 0.25s cubic-bezier(0.23,1,0.32,1), opacity 0.25s cubic-bezier(0.23,1,0.32,1)}`; `.home__projects_item:hover{background-color:#F5F5F5;color:var(--color,#FF4142) !important}`; `a:hover{color:var(--color,#FF4142)}`
  - Loader/overlay: `transition: opacity 0.25s cubic-bezier(0.23,1,0.32,1) 1s` (delay 1 detik)
  - Elemen geser: `transition: top 2s cubic-bezier(0.23,1,0.32,1)` (satu elemen, top -150px)
  - Cookie dialog (cookie.css): transisi 0.15s / 0.25s / 0.4s, `ease`
- Font: `lft-etica, sans-serif` (font situs; 0× `@font-face` di main.css — font dimuat dari luar file ini / tidak tercatat di CSS yang diunduh); cookie.css: `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, ...` dan `var(--cc-font-family)`.
- Warna (main.css, hex terbanyak): `#FFF` (43×), `#FF4142` (43×, warna aksen merah — dipakai sebagai `var(--color, #FF4142)`), `#000` (22×), `#6B6B6B` (7×), `#F5F5F5` (4×, latar kartu hover), `#757575` (3×), `#333` (2×), `#fafafa` (1×), `#eee` (1×); rgba: `rgba(0,0,0,0.2)`, `rgba(0,0,0,0.5)`, `rgba(0,0,0,0.7)`, `rgba(255,255,255,0.6)`. Cookie.css: `#2d4156` (14×), `#fff` (6×), `#e9edf2` (6×), `#000000` (5×), `#FFFFFF` (4×).
- Breakpoint (media query, main.css): max-width 380px / 420px / 480px / 560px / 820px / 980px / 1024px / 1170px / 1200px / 1270px; min-width 1440px. Cookie.css: max-width 688px / min-width 688px; `prefers-reduced-motion`.
- Radius: main.css `10px`, `50%`, `50px`; cookie.css `0`, `0.375rem`, `0.45rem`, `1em`, `4em`, `50px`, `100%`, `100em`.
- Ukuran teks (main.css): `12px`, `17px`, `0.8rem`, `0.9rem`, `1rem`, `1.1rem`, `1.2rem`, `1.3rem`, `1.4rem`, `1.5rem`, `1.6rem`, `1.7rem`, `1.8rem`, `2rem`, `2.4rem`, `2.5rem`, `3rem`, `4rem`, `150px`, `250px`, `100%`, `120%`, `1em`, `2em`; H1: `h1{font-size:2rem;line-height:1.2em}` (plus reset `h1{font-size:2em;margin:0.67em 0}`); heading lain `h1,h2,h3,h4,h5,h6{font-weight:200;margin:0;border:0}`.
- Inline style: 1 blok `<style>` inline di HTML (isi tidak dibedah terpisah — nilai di atas dari 2 file CSS); jumlah atribut `style="..."` tidak dihitung terpisah (tidak tercatat).
- H1: `2rem`, `line-height: 1.2em`, `font-weight: 200`.
- Container / grid: class `.contacts__contact__container`, `.contacts__intro__container`, `.contacts__topics__container`, `.video_container`, `.footer__col`, `.collection*`, `.project__collection*`; `display:flex` 35×, `display:grid` 0×; `grid-template` tidak tercatat.
- Cross-check string: "We help companies resonate" — KETEMU, 1× di HTML homepage.
- Yang BELUM TERAMATI: durasi 0.25s di atas adalah nilai transisi CSS generik situs — hover merah adalah ganti warna, bukan gerakan, sehingga durasi 0.25s TIDAK diisi ke §8A (status hover tetap BELUM TERAMATI).
