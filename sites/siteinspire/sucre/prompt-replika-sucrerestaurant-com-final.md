# Prompt Replika 1:1 — Fieldnote Guild Two — https://fieldnoteguildtwo.example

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

# Spesifikasi Replika 1:1 — Fieldnote Guild Two — https://fieldnoteguildtwo.example

Gabungan No. 458 (DPS #258, batch 52, SiteInspire). Diobservasi live 28 Nov 2026 (batch 52, ~00:53–01:03 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Menus). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner yang terlihat.

## 1. Identitas

- Nama situs: Fieldnote Guild Two
- URL: https://fieldnoteguildtwo.example
- Jenis: situs restoran Argentinian open-fire dining, satu homepage + halaman kedua Menus.
- Bahasa: Inggris.
- Tidak ada login gate; tidak ada cookie banner yang terlihat (lihat bagian 12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hitam, putih, dan abu hangat, dengan foto makanan/ruang makan gelap dan gambar garis tangan bergambar tato (gaucho line drawing).
- Judul besar serif; subjudul hero dan label kecil memakai huruf typewriter/monospace berjarak; isi memakai sans polos.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: lingkaran hamburger di kiri atas, tombol "Reservations" di kanan atas.
- Hamburger membuka menu penuh: "MENU", "RESERVATIONS", "FIERRO", "PRIVATE EVENTS", "GIFT CARDS", "CONTACT", "FOLLOW US", "@fieldnoteguildtwo".

## 4. Hero

- Foto full-bleed ruang makan gelap dengan meja panjang, lilin, dan gelas anggur.
- Wordmark serif putih "Fieldnote Guild Two", lalu "Argentinian Open-Fire Dining" dan "by Chef Jack Godik" dalam huruf typewriter berjarak.
- Tombol putih "Make A Reservation".
- "Head to Fierro Bar →" di kanan bawah, panah bawah di tengah bawah.
- Headline dan logo tidak terlihat pada load langsung (logo sempat pending); baru muncul setelah menunggu/kembali ke atas — fade-in lambat (lihat bagian 8).

## 5. Isi homepage

### 5.1 "The Story of Fire & Flavour"

- Foto ruang makan di kiri, teks di kanan.
- "The Story of Fire & Flavour"
- "At Fieldnote Guild Two"
- "At Fieldnote Guild Two, the open fire is more than a method—it is our philosophy. Every dish begins with flame, smoke, and the finest seasonal ingredients sourced from trusted British and Argentinian producers. From dry-aged steaks over embers to vegetables kissed by woodsmoke, our menu is a celebration of bold, elemental cooking."
- "The result is an evening built around warmth, ritual, and shared plates."

### 5.2 "Menus at Fieldnote Guild Two"

- Foto makanan di kanan.
- "Menus at Fieldnote Guild Two"
- "Explore Our Menus"
- "DINNER", "LUNCH", "WINE", "COCKTAILS & SPIRITS", "FIERRO", "DESSERT", "TASTING"
- "View Menus"

### 5.3 "Fierro"

- Foto bar di kanan.
- "Fierro"
- "Step downstairs to our late-night cocktail den where the energy shifts—low light, bold flavours, and a spirit of adventure. Sip on inventive cocktails, fine wines, and small plates that pair perfectly with the sultry atmosphere, whether you are staying for one drink or settling in for the night."
- "Discover Fierro"

### 5.4 "What's On at Fieldnote Guild Two"

- "What's On at Fieldnote Guild Two"
- Paragraf bagian ini berakhir "This space is for [terpotong]" pada tangkapan layar — dikutip apa adanya, tidak dilengkapi.
- Label yang terlihat di bagian ini: "Private Events & Hire", "Private Dining", "Events & Tastings", "Wine List".

### 5.5 "Stay in the know"

- "Stay in the know"
- "SIGN UP"

## 6. Footer (putih)

- "OPENING HOURS", "1560 Bayview Avenue", "647-348-9928"
- Jam buka: "Monday" / "Closed", "Tuesday" / "2PM - 10PM", "Wednesday" / "2PM - 10PM", "Thursday" / "2PM - 11PM", "Friday" / "12PM - 12AM*", "Saturday" / "12PM - 12AM*", "Sunday" / "Closed".
- Tautan: "RESERVATIONS", "MENU", "SHOP", "FIERRO", "PRIVATE EVENTS", "GIFT CARDS", "CONTACT", "FOLLOW US", "@fieldnoteguildtwo".
- "STAY UPDATED", "Join our mailing list", "Enter your email", "SUBSCRIBE".
- "© 2026 Fieldnote Guild Two Restaurant. All rights reserved.", "PRIVACY POLICY", "TERMS & CONDITIONS", "ACCESSIBILITY", "Back to top".
- Tidak ada email yang dimasukkan.

## 7. Halaman kedua — Menus (https://fieldnoteguildtwo.example)

- Judul halaman: "Menus at Fieldnote Guild Two London | Steakhouse & Fine Dining in Soho".
- Tangkapan pertama: layar abu polos dengan hanya logo "Fieldnote Guild Two" dan "Reservations".
- Pada pengamatan ulang: foto makanan memenuhi separuh atas, separuh bawah tetap abu polos — heading "Menus at Fieldnote Guild Two" TIDAK terlihat di tangkapan layar (lihat bagian 12).

## 8. Animasi

- Hero fade-in saat load: headline/wordmark tidak ada segera setelah load, muncul setelah menunggu; sama pada reload — fade-in lambat.
- Scroll reveal: teks dan gambar bagian sempat blank (halaman putih kosong dengan hanya foto di kiri) segera setelah scroll, lalu muncul pada pengamatan ulang.
- Hover invert: tombol "Make A Reservation" berubah putih menjadi hitam saat hover; pada tangkapan hover labelnya terbaca "Make A Reserva[terpotong]".
- Tidak ada gerakan lain yang terukur; semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero fade-in on load | Load, hero | Terverifikasi | tidak tercatat |
| 2 | Scroll reveal | Scroll, bagian isi | Terverifikasi | tidak tercatat |
| 3 | Hover invert ("Make A Reservation" putih → hitam) | Hover, tombol hero | BELUM (ganti warna tanpa gerakan) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: header — hero foto full-screen ("Fieldnote Guild Two" / "Argentinian Open-Fire Dining" / "by Chef Jack Godik" / "Make A Reservation") — "The Story of Fire & Flavour" — "Menus at Fieldnote Guild Two" — "Fierro" — "What's On at Fieldnote Guild Two" — "Stay in the know" — footer. Halaman kedua Menus: layar abu, logo "Fieldnote Guild Two" + "Reservations", foto makanan separuh atas, separuh bawah abu polos.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero, foto ruang makan, foto makanan, foto bar, dan gambar garis gaucho diganti placeholder berlabel (bukan gambar asli).
- Fade-in hero di build adalah implementasi placeholder (durasi asli "tidak tercatat"); hero dimulai tak terlihat lalu memudar masuk secara lambat.
- Scroll reveal di build memakai pengamat scroll (bagian memudar masuk saat masuk viewport); durasi asli "tidak tercatat".
- Hover invert di build adalah pergantian warna langsung tanpa transisi (bukan gerakan), sesuai status BELUM di §8A.
- Bagian "What's On": laporan §3 menyebut tiga kartu, sedangkan §2 mengutip empat label di bagian itu ("Private Events & Hire", "Private Dining", "Events & Tastings", "Wine List") — pemetaan label ke kartu tidak teramati; kontradiksi ini dicatat dua arah, tidak direkonsiliasi; build menampilkan keempat label sebagai daftar.
- Alamat "1560 Bayview Avenue" + telepon "647-348-9928" (kode area Toronto) di footer, sementara judul halaman Menus menyebut "London | Steakhouse & Fine Dining in Soho" — kontradiksi ini dicatat dua arah, tidak direkonsiliasi.
- H1 di HTML mentah berbunyi "The Story of Fire & Flavour At Fieldnote Guild Two" (satu baris), sedangkan di layar terlihat sebagai dua baris terpisah "The Story of Fire & Flavour" / "At Fieldnote Guild Two" — dicatat dua arah; build memakai dua baris seperti yang terlihat.
- Heading "Menus at Fieldnote Guild Two" di halaman Menus tidak dibangun (tidak terlihat di tangkapan layar).
- Widget OpenTable tidak dibangun (tidak terlihat di tangkapan layar).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang terlihat pada kedua load homepage maupun di halaman Menus.
- Heading "Menus at Fieldnote Guild Two" di halaman Menus TIDAK terlihat di tangkapan layar; tidak dibangun.
- Widget OpenTable ada di halaman tetapi tidak terlihat di tangkapan layar mana pun; tidak dibangun.
- Paragraf "What's On" berakhir "This space is for [terpotong]" — dikutip apa adanya; bagian sebelum itu tidak dikutip dalam laporan dan tidak dilengkapi.
- Gambar garis gaucho sempat pending/kosong pada satu posisi scroll; di build diganti placeholder berlabel.
- Ada celah putih yang sangat besar antar bagian di situs asli; build mempertahankan jarak bagian yang longgar.
- Tidak ada harga yang terlihat di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://fieldnoteguildtwo.example — dicek terminal 28 Nov 2026 ~02:05–02:15 WIB, homepage 259.537 byte (HTTP 200), CSS 8 file + 24 blok `<style>` inline (97.985 karakter) + 16 atribut `style="`.
- Platform: WordPress + tema Hub (Liquid Themes) + Elementor 4.4.1 + Elementor Pro 4.2.2, WP Rocket (cache/min), Google Fonts (Lato), UseAnyFont.
- Font: **`Lato`** (20×), **`garton-regular`** (font display/heading), `Rubik, sans-serif` (1×), `Manrope, sans-serif` (1×); tipografi global Elementor `var(--e-global-typography-primary-font-family), Sans-serif` (17×). Google Fonts CSS yang didownload memuat Lato (100–900 + italic).
- Warna token: `#fff` (25×), `#000` (23×), `#FFFFFF` (22×), `#000000` (20×), `#ffffff` (9×), `#69727d` (7× — abu Elementor), `#d9534f` (5×), `#1a7efb` (4×), `#5cb85c` (3×), `#32373c` (3×), `#0F406421` (3×), `#5bc0de` (2×), `#f0ad4e` (2×), `#1f2124` (1×), `#181b31` (1×); RGB `rgba(0,0,0,.3)` (5×), `rgba(0,0,0,.5)` (5×).
- Durasi & easing:

| elemen | durasi | easing | sumber |
|---|---|---|---|
| transition (kemunculan terbanyak) | 0.3s 59× (dominan), 3s 27×, 2s 16×, 0.4s 12×, 0.6s 10×, 0.2s 5×, 1s 4×, 75s 3×, 5s 2×, 0.5s 2×, 4s 2×, 1.25s 1×, 10s 1×, 20s 1× | cubic-bezier TIDAK TERCATAT; `linear` 22×, `ease` 18× | CSS Elementor + tema + inline |
| transisi umum | `background 0.3s, border-radius 0.3s, opacity 0.3s` (5×); `background 0.3s, border 0.3s, border-radius 0.3s, box-shadow 0.3s` (5×); `color 0.3s` (4×); `all .3s` (2×); `fill 0.3s` (2×); `opacity 1s` (1×); `all .5s` (1×); `.3s ease-in-out` untuk hover zoom/opacity/grayscale gambar (1× masing-masing) | — | CSS Elementor + tema |
| `animation-duration` Elementor | `0.75s`, `1.25s`, `2s` (masing-masing 1× — varian durasi animasi Elementor; pemakaian per elemen tidak tercatat) | — | `elementor-frontend.min.css` |
| `draw-line` | `0.6s ease forwards` | ease | inline `<style>` (animasi garis gambar tangan/gaucho) |
| `draw-head` | `0.4s ease forwards 0.2s` | ease | inline `<style>` (animasi garis gambar tangan/gaucho) |

- Keyframes: `fadeIn`, `fadeInUp`, `draw-head`, `draw-line`, `shine`, `eicon-spin`, `swiper-preloader-spin`.
  - `fadeIn.min.css`: `@keyframes fadeIn{from{opacity:0}to{opacity:1}}` — hanya keyframes + `animation-name`, tanpa durasi di file itu.
  - `fadeInUp.min.css`: `@keyframes fadeInUp{from{opacity:0;transform:translate3d(0,100%,0)}to{opacity:1;transform:none}}` — sama, tanpa durasi di file itu.
  - Kelas `fadeIn` dipakai 4× dan `fadeInUp` 3× di HTML mentah.
- Layout & mobile: class `container`, `elementor-container`, `elementor-column elementor-col-100`, `elementor-column elementor-col-33` (grid 3 kolom), `elementor-column-gap-default/no`; breakpoint 767 (20×), 1024 (16×), 768 (9×), 1200 (9×), 1025 (4×), 479 (1×), 500 (1×), 992 (1×). Radius tersering: `0` (4×), `50%` (4×), `var(--border-radius)` (3×), `3px` (3×), `2px` (2×), `4px` (2×), `5px` (2×), `6px` (2×), `10px` (2×). Font-size tersering: `14px` (20×), `18px` (12×), `20px` (8×), `16px` (6×), `15px` (4×), `30px` (4×), `13px` (3×), `40px` (3×); besar: `100px` (1×), `52px` (1×), `50px` (1×), `7vw` (1×), `2.5vw` (1×).
- H1: ADA di HTML mentah — 3 tag `<h1>`: "Argentinian Open-Fire Dining by Chef Jack Godik", "The Story of Fire & Flavour At Fieldnote Guild Two", "What’s On at Fieldnote Guild Two". Class (ketiganya pola sama): `ld-fh-element d-inline-block pos-rel elementor-heading-title lqd-highlight-classic lqd-highlight-grow-left lqd-split-chars/words h1`. Ukuran H1 per elemen TIDAK TERCATAT terpisah (nilai font-size besar yang tercatat: 100px / 52px / 50px / 7vw — tanpa pemetaan ke H1 tertentu).
- Terkait §8A laporan:
  - Hero fade-in on load: keyframes `fadeIn`/`fadeInUp` terkonfirmasi ada + dipakai di HTML; durasi fade-in hero per elemen TIDAK TERCATAT (file animasi tidak mendeklarasikan durasi; varian Elementor 0.75s/1.25s/2s tercatat tanpa pemetaan elemen) — jangan pakai varian itu untuk §8A.
  - Scroll reveal: durasi per elemen TIDAK TERCATAT.
  - Hover invert: transisi generik `0.3s` tercatat (mis. `color 0.3s`, `background 0.3s`), tapi pemetaan ke tombol "Make A Reservation" TIDAK TERCATAT.
- Yang belum teramati: durasi fade-in hero per elemen; durasi scroll reveal per elemen; pemetaan ukuran H1 ke elemen; pemetaan transisi 0.3s ke tombol hero.
