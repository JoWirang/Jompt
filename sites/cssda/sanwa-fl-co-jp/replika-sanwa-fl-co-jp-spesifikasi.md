# Spesifikasi Replika 1:1 — Margin Journal Nine — https://marginjournalnine.example

Gabungan No. 952 (DPS batch 151, CSSDA; DPS #752). PARTIAL — grup cookie #34. Diobservasi live 29 Nov 2026 ~16:30–16:40 Makkah, browser cloud Environment 1, desktop. Observasi di-STOP di dialog cookie, sesuai aturan: dialog tidak diklik, dan tidak ada scroll, hover, halaman kedua, atau reload yang dicoba di situs ini. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Margin Journal Nine
- URL: https://marginjournalnine.example
- Jenis: situs perusahaan Margin Journal Nine / lab (arsitektur, desainer, seniman).
- Bahasa: Inggris (halaman /en/).
- PARTIAL: observasi berhenti di dialog cookie (grup cookie #34).

## 2. Struktur

- Header: "MENU", "CONTACT" (blok merah kanan atas), "EN".
- Hero: foto full-bleed struktur lattice baja-kaca biru; tagline "Soaring together on the wings of creativity with architects, designers and artists"; nama perusahaan "Margin Journal Nine".
- Dialog cookie putih tengah-bawah menutupi sebagian hero — teks §12 saja, TIDAK dibangun.
- Urutan halaman: header — hero (foto + tagline + nama perusahaan).

## 3. Warna

- Foto full-bleed struktur lattice baja-kaca biru; judul putih sans-serif besar tebal di atas foto; tagline putih kapital kecil berjarak lebar; blok "CONTACT" merah solid kanan atas; kartu cookie putih dengan teks gelap dan tautan biru.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir spesifikasi ini.

## 4. Tipografi

- Judul putih sans-serif besar tebal di atas foto; tagline putih kapital kecil berjarak lebar.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir spesifikasi ini.

## 5. Layout

- Header satu baris di atas, "MENU" kiri, "CONTACT" dan "EN" kanan.
- Hero foto full-bleed memenuhi layar, tagline dan nama perusahaan di atas foto.

## 6. Komponen

- Header: "MENU", "CONTACT", "EN".
- Hero: tagline "Soaring together on the wings of creativity with architects, designers and artists", nama perusahaan "Margin Journal Nine", foto struktur lattice baja-kaca biru.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "MENU" / "CONTACT" / "EN"
- Hero: "Soaring together on the wings of creativity with architects, designers and artists" / "Margin Journal Nine"
- Tidak ada teks homepage lain yang terlihat di screenshot (screenshot pertama hanya menunjukkan halaman putih dengan blok "CONTACT" merah; foto hero terlukis di view berikutnya).

## 8. Animasi

- Kemunculan kartu cookie — hanya tepi atas kartu yang terlihat di screenshot pertama; tanpa mid-transition tertangkap (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load (tertunda) | Kartu cookie putih tengah-bawah | Kartu muncul di antara view pertama dan kedua — hanya tepi atasnya terlihat di screenshot pertama; tanpa mid-transition tertangkap | BELUM | tidak tercatat | KANDIDAT terminal (bukan TERPETAKAN; status parent BELUM): dialog muncul tertunda 5 detik setelah load (`setTimeout 5000` ms di homepage), lalu muncul instan tanpa transisi (tidak ada transition di `.cookies__wraper`) — menjelaskan "hanya tepi atas kartu terlihat di screenshot pertama" (kartu belum muncul saat screenshot awal). Tetap kandidat karena parent menetapkan baris ini BELUM |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka — observasi di-STOP di dialog cookie (grup cookie #34).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL, grup cookie #34: dialog cookie putih tengah-bawah menutupi sebagian hero, tidak diklik, observasi di-STOP + §11 ini. Dialog cookie TIDAK dibangun — teksnya §12 saja + §11 ini.
- Hero ter-render terlambat (putih dulu, foto kemudian) + §11 ini.
- Hover, halaman kedua, dan scroll bawah TERTUNDA (tidak pernah dicoba karena observasi di-STOP) + §11 ini.
- Badge reCAPTCHA kecil terlihat di kanan bawah — TIDAK dibangun + §11 ini (teks §12 saja).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie: "Personal Information Protection and Use of Cookies", "We use cookies on this website to enhance convenience for our users. Please consent to the use of cookies when browsing our website. By continuing to browse our site you consent to our use of cookies. It is possible to disable cookies by modifying the settings in your browser.", tautan "Privacy Policy", tombol "Agree" — teks §12 saja, TIDAK dibangun.
- Badge reCAPTCHA kecil di kanan bawah — TIDAK dibangun.
- Hover, halaman kedua, dan scroll bawah — tidak teramati (observasi di-STOP di dialog cookie).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:49–17:00 Makkah (cara tim: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 42.867 byte, 1,64 detik. Stack: WordPress + Three.js (`three.min.138.js`, `gl.js`, `glmain.min.js`) + GSAP 3.10.4 + Slick 1.9.0 + mouse-follower. Cek silang curl parent: "Margin Journal Nine" 126× — situs hidup.

- CSS utama: `main.css?v=20250505` (192.702 B, 200) + `gl.css` (158.248 B, 200) + Slick CSS CDN + mouse-follower CSS.
- Durasi terukur:
  - Dominan: `transition: all 0.3s ease` (36× `.3s`); `.2s linear`; `.5s`; `.6s`; `.4s linear`; `opacity 1.5s ease-in-out`; `transition: 1.5s cubic-bezier(0.19,1,0.22,1)`.
  - Header/menu: `transition-duration: .65s; transition-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1)` pada `.header__top a span`, `.header__bottom a span`, `.header__language a`, `.header__copy span`, `.header__portfolio__head span/a`, `.header__portfolio__content` (translateY 200% → 0). JEBAKAN DESIMAL: token `65s` ternyata `.65s` (0,65 detik), bukan 65 detik.
  - Loading bar hero: `.first-view::before` — `animation-name: loading; animation-duration: 1.5s` (keyframes: width 0 → 100% di 90%, lalu `translateY(-100%)` di 100%); `.first-view` sendiri `transition: all 1.5s ease`.
  - `.page__bg`: `transition: all 3s ease` (gambar latar fixed, 100lvh).
  - `.top-animation`: `.page__bg transform: scale(1.5)`; `.common__companyname__top` opacity 0 + `transition-delay: 2s`; header opacity 0 (awal animasi intro).
  - `gl.css`: transisi dominan `0.5s cubic-bezier(0.165,0.84,0.44,1)` (background-color/color/transform/opacity); keyframes `anim-loop` (translate3d 71px → −7px) dan `loader-spin` (rotate 0 → 360°).
  - Slick hero (JS `main.js`): `kv_slick` — `autoplay: false` awal, `autoplaySpeed: 10000` (= 10 detik), `fade: true`, `infinite: true`; autoplay baru `true` saat `.top__slider` masuk viewport (scroll/load). Slider lain: relatecontent `autoplay: true, autoplaySpeed: 10000`; portfolio visual `autoplay: false, autoplaySpeed: 10000`; card list `autoplay: true, autoplaySpeed: 3000` (= 3 detik); recruit gallery `autoplay: true, autoplaySpeed: 1000` (= 1 detik).
- Font: `"SansFace", "SansFace JP", sans-serif`; `"SerifFace JP", serif`. H1 generik `font-size: 2em`.
- Warna token: biru `#2143bf` (52×) / `#2143BF` / `#1302BF` / `#1634a2`; merah `#fa051c` (blok CONTACT) / `#F04580`; `#fff` / `#000`; `#CCCCCC` / `#ccc`; `#F4F4F4`; `#05f` / `#004dff` / `#0000ff` (gl.css).
- Breakpoint: 767 / 768 / 1079 / 1139 / 1140 / 1440 px (main.css); 500 / 900 / 1280 / 1800 px (gl.css). Radius: 0.8rem / 1.2rem / 1.5rem / 1.6rem / 2rem / 2.6rem / 5.1rem / 6.9rem.
- Container/grid: `.container { max-width: 1200px; margin: 0 auto; }`. Inline style: 0 atribut di homepage.
- Cookie (HTML): `.cookies__wraper` sudah ada di HTML (bukan dibuat JS). JS `requirecookies`: `time = 1000` ms, tapi **5000 ms bila `#top` ada** (homepage) → `setTimeout(start, 5000)`; `start()` menambah class `.cookies__wraper--requirecookies` (`display: flex; transform: translate(0)`) bila belum ada cookie `checkcookies`. Klik Agree → `fadeOut()` (jQuery) + cookie `max-age = 30 × 86400` detik. CSS `.cookies__wraper` **tidak punya transition/animation apa pun** — kemunculan instan saat class ditambah.
- CATATAN PEMETAAN §8A:
  - r1 (kemunculan kartu cookie — BELUM): **KANDIDAT (bukan TERPETAKAN; status parent BELUM).** Nilai terikat jelas ke elemen yang sama: dialog muncul tertunda **5 detik** setelah load (`setTimeout 5000` ms di homepage), lalu muncul **instan tanpa transisi** (tidak ada transition di `.cookies__wraper`). Ini menjelaskan observasi "hanya tepi atas kartu terlihat di screenshot pertama" (kartu belum muncul saat screenshot awal). Tetap kandidat karena parent menetapkan baris ini BELUM — durasi §8A tetap "tidak tercatat".
  - Nilai terminal-only lain: loading bar hero 1,5 detik; intro top-animation delay 2 detik; header span 0,65 detik; hero slider Slick 10 detik/slide (fade).
