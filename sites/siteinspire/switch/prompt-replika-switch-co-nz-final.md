# Prompt Replika 1:1 — Commonplace 95 — https://commonplace95.example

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

# Spesifikasi Replika 1:1 — Commonplace 95 — https://commonplace95.example

Gabungan No. 478 (DPS #278, batch 56, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About, sebagai panel overlay, URL sama). Tidak ada form yang diisi, tidak ada login. Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui.

## 1. Identitas

- Nama situs: Commonplace 95
- URL: https://commonplace95.example
- Jenis: situs studio desain dan branding, homepage berupa daftar proyek + panel overlay About.
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar homepage: kontradiksi dua arah — pada load pertama latar abu-abu cokelat taupe yang redup dengan teks hitam; pada load kedua latar krem pucat dengan teks abu-abu cokelat taupe yang redup. Kedua versi dicatat apa adanya; penyebab perbedaan tidak diketahui.
- Judul daftar proyek sangat besar dan tebal, sans polos.
- Panel About: latar taupe dengan teks krem, tombol tutup "X".
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Tidak ada header atas; navigasi adalah sidebar vertikal di kiri dan daftar proyek itu sendiri.
- Sidebar vertikal kiri: "Commonplace 95", "18/13 Coles Ave Mt Eden, Auckland.", "ph 09-632-1158", "hello@commonplace95.example", "Instagram", "LinkedIn".
- "About" adalah item pertama daftar proyek dan membuka panel overlay (bukan halaman baru).

## 4. Homepage — daftar proyek

- Homepage ADALAH daftar proyek itu sendiri; tidak ada hero image.
- Daftar besar, tiap item dengan angka kecil di sampingnya:
  - "About"
  - "Bodyworx 12"
  - "Barkers 50th 12"
  - "Woodwrights 11"
  - "Superlife Premium 8"
  - "Barkers 14"
  - "Bensan 9"
  - "Superlife 8"
  - "Max 13"
  - "Barkers Denim 10"
  - "Solect 11"
  - "Nike 26"
  - "Best Design Awards 10"
  - "Ecoya Limited Edition 8"
  - "PrimePanels 11"
  - "MedCan 8"
  - "Argenta 13"
  - "Mondiale 9"
  - "NZIA 6"
  - "Ecoya Christmas 8"
  - "Lumo 8"
- Pada hover atas item daftar, item berubah warna (krem pada latar taupe; hitam pada latar krem) dan sebuah thumbnail preview kecil muncul di sampingnya (teramati untuk Argenta, Nike, Best Design Awards, dan Superlife Premium).

## 5. Halaman kedua — About (panel overlay, URL sama)

- Panel overlay dua kolom, latar taupe, teks krem, tombol tutup "X".
- "Hello. We are Commonplace 95 — a creative design and branding studio working with brands you know and love. We build strategic clarity to create and develop brands that resonate and connect through a carefully considered and crafted design approach."
- "Who we are" — "We are as passionate as you. We believe that design is not an insular process but an on-going partnership built through an open and collaborative relationship. We're an agile group of experienced humans extending from creative dreamers to people who get it done. We share your passion for your business, product or service and translate this to connect and build loyalty with your customers."
- "What we do" — "Brand clarity, considered design. We build brand clarity for brands and businesses, guiding and unifying organisations by creating a clear vision with a unique voice and identity. Whether it be bringing a brand to life through a facet of consumer experiences or touchpoints, an identity refresh for a long established brand or brand generation for a start up, we put the brand's purpose at the heart of the challenge and seek out the most effective design solution."
- "Capabilities" — "Identity — Brand definition, naming, identity, brand systems and brand guidelines. Expression — Brand communication, product communication, art direction, photography, illustration, motion, UX/UI & web design, content development and copywriting. Experience — Design for retail, packaging, environmental, signage & wayfinding and experiential. Production."
- "Awards" — "We measure success by our own standards but now and then a little recognition from others reaffirms how we and our clients feel about the work." — diikuti entri Best Awards termasuk "Best Awards 2018 Bronze, Colour Award Ecoya" dan "Best Awards 2014 Gold Pin, Exhibitions & Temporary Spaces Nike Lab".
- "Newsletter" — "From time to time we share projects we have been working on so if you would like to join the mailing list please fill in the form below." (Formulir tidak diisi.)

## 6. Footer

- Tidak teramati footer terpisah; daftar proyek berjalan sampai akhir halaman.

## 7. Halaman kedua

- Lihat bagian 5: About dibuka sebagai panel overlay, bukan halaman baru.

## 8. Animasi

- Pada load/reload, daftar memudar masuk (fade-in) — tangkapan load kedua menunjukkan teks yang redup/memudar.
- Pada hover atas item daftar, item berubah warna dan thumbnail preview kecil muncul di sampingnya; gerakan tidak teramati.
- Latar berbeda antar load (taupe-abu-abu pertama, krem pucat kedua); perubahannya sendiri tidak teramati berlangsung.
- Tidak ada durasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade-in — project list fades in on load/reload | Load/reload, homepage project list | Terverifikasi | 850 ms, easing tidak tercatat |
| 2 | Hover — list item changes colour and a small preview thumbnail appears beside it | Hover, project list item | BELUM TERAMATI (ganti warna + thumbnail muncul tanpa gerakan teramati) | tidak tercatat |
| 3 | Background differs between loads — taupe-grey on first load, pale cream on second load | Load, homepage background | BELUM TERAMATI (perubahan tidak teramati berlangsung) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: sidebar vertikal kiri ("Commonplace 95", alamat, telepon, email, "Instagram", "LinkedIn") — daftar proyek besar ("About", "Bodyworx 12", "Barkers 50th 12", ... "Lumo 8"). Klik "About" membuka panel overlay dua kolom (Hello / "Who we are" / "What we do" / "Capabilities" / "Awards" / "Newsletter") dengan tombol tutup "X".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Latar homepage KONTRADIKSI dua arah: load pertama latar abu-abu cokelat taupe yang redup dengan teks hitam; load kedua latar krem pucat dengan teks abu-abu cokelat taupe yang redup. Kedua versi dicatat apa adanya, tidak dipilih satu; penyebab perbedaan tidak diketahui. Di build, latar dipakai seperti load pertama (taupe, teks hitam); varian krem dicatat di sini dan di laporan-beda.
- Inspeksi terminal menemukan 6 skema warna di CSS (`.scheme-one` sampai `.scheme-six`, termasuk latar krem `#e5e2d8` dan latar taupe `#90827f`); mekanisme pemilihan skema per load (acak atau berurutan) tidak tercatat di CSS — konsisten dengan latar yang berbeda antar load.
- Hover thumbnail dibangun sebagai state hover (thumbnail muncul, tanpa gerakan) — gerakan tidak teramati di browser. Nilai terminal untuk thumbnail adalah 450 ms `cubic-bezier(0.19, 1, 0.22, 1)`; karena gerakannya tidak terverifikasi browser, durasi di §8A tetap "tidak tercatat".
- Tidak ada footer terpisah yang teramati; daftar berjalan sampai akhir halaman.
- Gambar proyek hanya terlihat sebagai thumbnail preview kecil saat hover; di build diganti placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui pada situs ini.
- Formulir newsletter di panel About tidak diisi.
- Enam skema warna terminal (lihat bagian 11): `.scheme-one` latar putih teks hitam; `.scheme-two` latar putih teks taupe; `.scheme-three` latar mint aksen cyan; `.scheme-four` latar krem/taupe; `.scheme-five` latar taupe; `.scheme-six` latar putih aksen cyan. Overlay About memakai warna skema masing-masing.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://commonplace95.example — dicek terminal 28 Nov 2026 ~02:48–03:00 Makkah, HTTP 200, homepage 81.459 byte. WordPress (tema SwitchPortfolio). Body class: `home wp-singular page-template page-template-index …` (tidak ada class `scheme-*` di `<body>` HTML — skema diterapkan di wrapper lewat CSS/JS). CSS 1 file: `master.css` — 151.273 byte (HTTP 200).
- Durasi: `.main-header`, `.about-overlay`, `.about-overlay-desktop`, `.about-overlay-close`, `.about-desktop-close` — `transition: opacity 850ms` → fade-in header & overlay About 850 ms (ini yang menopang §8A "load fade-in", 850 ms). `.all-projects-grid` — `transition: opacity 400ms`. `.home-page .project-images` / `.visible` — `transition: all 450ms cubic-bezier(0.19, 1, 0.22, 1)` → thumbnail preview hover 450 ms (posisi `top: 50%; right: -120px; width: 100px; height: 66px`, `opacity: 0` → `1`). `.main-header .col .email-wrap a .email-hover` — `opacity 450ms cubic-bezier(0.19, 1, 0.22, 1)`. `.home-page .projects-holder h1 .count` — `transition: all 450ms`. Stagger daftar proyek: `transition-delay` 0–630 ms kelipatan 20 ms (0, 125, 150, 170, 190, … 630 ms).
- Easing: hanya `cubic-bezier(0.19, 1, 0.22, 1)`.
- Keyframes: tidak tercatat (tidak ada `@keyframes` di master.css).
- Font: `PxGroteskRegular`, `TheinhardtMedium` — `@font-face` self-hosted (`.eot` + woff di `../fonts/`).
- Warna token — 6 skema (ini menjelaskan latar yang berbeda antar load): `.scheme-one`: background `#fff`, teks `#000`, aksen `#90827f`; overlay About `#000`. `.scheme-two`: background `#fff`, teks `#90827f`, hover `#000`; overlay About `#90827f`. `.scheme-three`: background `#e1fff7` (mint), aksen `#44c9d4` (cyan); overlay About `#44c9d4`. `.scheme-four`: background `#e5e2d8` (krem/taupe); overlay About `#90827f`. `.scheme-five`: background `#90827f` (taupe); overlay About `#90827f`. `.scheme-six`: background `#fff`, aksen `#44c9d4`. Hitungan hex keseluruhan: `#000` 97×, `#90827f` 84×, `#e5e2d8` 36×, `#44c9d4` 30×, `#fff` 24×, `#e1fff7` 15×, `#ff0` 1×, `#c0c0c0` 1×. Mekanisme pemilihan skema per load (acak atau berurutan) tidak tercatat di CSS — hanya ada 6 skemanya. Warna hover judul proyek: scheme-one `#000` → hover `#90827f`; scheme-two `#90827f` → hover `#000`; scheme-three `#44c9d4` → hover `#000`; scheme-four `#90827f` → hover `#000`; scheme-five `#000` → hover `#e5e2d8`; scheme-six `#44c9d4` → hover `#000`.
- Breakpoint: `@media only screen and (max-width: 1440px)`, `(max-width: 1024px)`, `(max-width: 767px)`, `(max-width: 767px) and (orientation: landscape)`.
- Radius: `0` (2×) — praktis tanpa radius.
- Ukuran teks: `.home-page h1` / `.about-overlay-desktop h1`: **9.5rem** (line-height 8.5rem) → 7.5rem → 5rem → 2.5rem di breakpoint. `.count` di h1: 1.15rem. Body: 1.25rem (7×), 1.5rem (5×), 2.5rem, 2em, 75%.
- H1: `.home-page h1`: `font-family: 'TheinhardtMedium', sans-serif; font-size: 9.5rem; line-height: 8.5rem`; `.home-page .projects-holder h1`: `position: relative; z-index: 10; display: inline-block`.
- Container / grid: `.all-projects-grid`: flex; `.item` `width: 19%` (5 kolom, `margin: 0 1.25% 1.25% 0`) → `32.33333%` di ≤1024 px (3 kolom); `img` memakai `filter: grayscale(100%)`.
- Kaitan dengan §8A (Tole 1/3): Load fade-in T → opacity 850 ms. Hover ganti warna + thumbnail BELUM → CSS memberi `all 450ms cubic-bezier(0.19,1,0.22,1)` untuk thumbnail dan perubahan warna judul antar skema di atas; gerakan tidak teramati di browser tapi durasi terukur 450 ms. Background beda antar load BELUM → dijelaskan 6 skema (`.scheme-one` s.d. `.scheme-six`); pemicu pergantian skema tidak tercatat di CSS.
