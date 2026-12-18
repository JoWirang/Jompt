# Spesifikasi Replika 1:1 — Camber Design Nine — https://camberdesignnine.example

Gabungan No. 955 (DPS batch 151, CSSDA; DPS #755). Diobservasi live 29 Nov 2026 ~16:30–16:40 Makkah, browser cloud Environment 1, desktop. STOPPED di kotak cookie: kotak tidak diklik, tidak ada scroll, hover, halaman kedua, atau reload yang dicoba di situs ini. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Situs ini PARTIAL — grup cookie #35.

## 1. Identitas

- Nama situs: Camber Design Nine
- URL: https://camberdesignnine.example
- Jenis: situs agensi / konsultan kolaborasi (capabilities, methodology, about).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; kotak cookie kuning menutupi sebagian halaman (tidak diklik).

## 2. Struktur

- Header: logo "Camber Design Nine" kiri, nav "CAPABILITIES", "METHODOLOGY", "ABOUT Camber Design Nine", "TODAY'S CHANGEMAKER", garis tipis hitam di bawah header.
- Hero: "Bold ambitions demand collaboration." + "But truly working in sync takes effort."
- Kotak cookie kuning kanan-bawah menutupi sebagian halaman — teksnya §12 saja, TIDAK dibangun.
- Scroll, hover, dan halaman kedua tertunda (observasi di-STOP di kotak cookie) — §11.
- Urutan halaman (yang tertangkap): header — hero.

## 3. Warna

- Latar krem pucat, teks hitam, headline serif tebal sangat besar, subline sans polos kecil abu-abu, garis tipis hitam di bawah header; kotak cookie kuning cerah dengan teks hitam dan tombol pil hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah ini.

## 4. Tipografi

- Headline serif tebal sangat besar; subline sans polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah ini.

## 5. Layout

- Header satu baris di atas, logo kiri, nav kanan, garis tipis hitam di bawahnya.
- Hero: headline sangat besar di kiri atas halaman, subline kecil di bawahnya.

## 6. Komponen

- Header: logo "Camber Design Nine", nav "CAPABILITIES", "METHODOLOGY", "ABOUT Camber Design Nine", "TODAY'S CHANGEMAKER".
- Hero: "Bold ambitions demand collaboration.", "But truly working in sync takes effort."
- Kotak cookie kuning kanan-bawah: teks §12 saja, TIDAK dibangun.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "CAPABILITIES" / "METHODOLOGY" / "ABOUT Camber Design Nine" / "TODAY'S CHANGEMAKER" / "Camber Design Nine"
- Hero: "Bold ambitions demand collaboration." / "But truly working in sync takes effort."

## 8. Animasi

- Kemunculan kotak cookie kuning — tidak ada di screenshot pertama, ada di view berikutnya; tanpa mid-transition tertangkap (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load (tertunda) | Kotak cookie kuning kanan-bawah | Tidak ada di screenshot pertama, muncul di view berikutnya; tanpa mid-transition tertangkap | BELUM | tidak tercatat | KANDIDAT terminal-only: muncul tertunda **3 detik** setelah load (`setTimeout 3e3` ms) lalu meluncur masuk dari kanan dalam **0,65 detik** (`transition: transform .65s var(--slide-transition)`, dari `translateX(calc(100% + 20px))` ke `0`) — tetap BELUM per keputusan parent, JANGAN isi §8A; kotak TIDAK dibangun |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka — observasi di-STOP di kotak cookie (§11).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — grup cookie #35: kotak cookie kuning kanan-bawah menutupi sebagian halaman, muncul tertunda (tidak ada di screenshot pertama), tidak diklik, observasi di-STOP + §11 ini. Yang didraft hanya yang tertangkap: header nav + logo + hero.
- Kotak cookie kuning (§8A r1, BELUM): teksnya §12 saja, TIDAK dibangun (aturan: banner/panel/dialog cookie TIDAK PERNAH dibangun) + §11 ini.
- Kemunculan kotak cookie (§8A r1, BELUM): nilai terminal delay 3 detik + slide-in 0,65 detik adalah KANDIDAT saja — §8A tetap BELUM, durasi tetap "tidak tercatat" + §11 ini. Bukan stand-in (kotak tidak dibangun sama sekali).
- Scroll + hover + halaman kedua tertunda (observasi di-STOP) — tidak teramati, tidak dibangun + §11 ini.
- Animasi intro hero (`slide-up` 1,1 detik, `reveal-up` 1 detik, `grow` 0,65 detik, `hero-scale` 1,5 detik + delay 1,5 detik) hanya nilai terminal, bukan baris §8A — hero dibangun STATIS sesuai screenshot + §11 ini.
- Tidak ada stand-in / simulasi berdurasi di build ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Kotak cookie kuning: "THIS WEBSITE USES COOKIES", "We use cookies to ensure that we give you the best experience on our website. If you continue to use this site we will assume that you are happy with it. You can read more about the cookies we use in our Privacy Policy.", tautan "Privacy Policy", tombol "ACCEPT & CONTINUE ✓" — teks §12 saja, TIDAK dibangun (§11).
- Scroll halaman (isi di bawah hero) — tertunda, tidak teramati, tidak dibangun (§11).
- Hover — tertunda, tidak teramati (§11).
- Halaman kedua — tidak dibuka, tidak teramati (§11).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:49–17:00 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 193.599 byte, 0,96 detik. Stack: WordPress, tema pickdigital (build `index.js`/`index.css`, `home-intro.js`/`home-intro.css`, `client-logo-block`, `list-block`, `heading-block`, `image-accordion`, `post-carousel`). Cek silang curl parent: "Camber Design Nine" 608× — situs hidup.

- CSS: `build/index.css` (183.411 B, 200) + `build/home-intro.css` (12.007 B, 200). Keyframes di index.css: `conceal-up`, `crossfade`, `fade-carousel`, `grow`, `hero-scale`, `max-height`, `pswp-clockwise`, `reveal-down`, `reveal-up`, `scale-up`, `slide-down`, `slide-up`, `spin`, `spin2`.
- Font: `Maison Neue Bold/Book/Medium/Demi, sans-serif`; `Maison Neue Mono, monospace`; `Flecha L Bold, serif` (H1); `Flecha S Medium, sans-serif`; `Uniform Rnd Cond, sans-serif`. H1: `Flecha L Bold, serif; font-size: 60px; font-weight: 700; letter-spacing: -.015em; line-height: 1…` — fluid `calc(37.14286px + 7.14286vw)` hingga `160px` di breakpoint besar.
- Durasi & easing (CSS + JS):
  - Transisi dominan: `.65s` (8× token `65s` — JEBAKAN DESIMAL: semuanya `.65s` = 0,65 detik, bukan 65 detik) dengan `cubic-bezier(.17,.84,.44,1)` atau `var(--slide-transition)`; `.2s ease`; `.3s`; `.1s linear`; `.35s`; `.55s`; `.5s ease` (banner).
  - Variabel easing: `--slide-transition: cubic-bezier(0.65,0.05,0.36,1)`; `--scale-transition: cubic-bezier(0.42,0,0.34,1.01)`.
  - Hero intro (`home-intro.css`): `.home-intro__heading` — `animation: slide-up 1.1s forwards var(--slide-transition)`; `.home-intro__lede` — `reveal-up 1s forwards var(--slide-transition)`; `.home-intro__cta` — `reveal-up 1s forwards var(--slide-transition) .1s`; `.home-intro__image` — `grow .65s forwards var(--slide-transition)`; `.home-intro__image-container` — `animation: 1.5s hero-scale var(--scale-transition) 1.5s forwards` (durasi 1,5 detik + delay 1,5 detik). `transition: transform .3s var(--slide-transition)`; `max-height .65s var(--slide-transition)`.
  - Cookie popup (CSS): `.popup { background-color: var(--yellow); border: 1px solid var(--black); bottom: 20px; right: 20px; position: fixed; transform: translateX(calc(100% + 20px)); transition: transform .65s var(--slide-transition); z-index: 12; }` — `.popup.is-active { transform: translateX(0); pointer-events: all; }`. Jadi kotak kuning meluncur masuk dari kanan dalam **0,65 detik**.
  - Cookie popup (JS `build/index.js`): `popupHandler = () => { localStorage.getItem("nobl-cookie") || setTimeout(() => { this.popup.classList.add("is-active") }, 3e3) }` — **3e3 ms = 3000 ms = 3 detik** delay sebelum class `is-active` ditambah (bila belum ada `localStorage nobl-cookie`). Klik Accept → class dihapus + `localStorage.setItem("nobl-cookie", true)`.
- Warna token: `--yellow: #fff200` (kotak cookie kuning); `--black`; `#f9f0e3` (krem); `#ff0a0b`; `#4f4f4f`; `#fbd2c9`.
- Breakpoint: 320 / 530 / 680 / 769 / 1024 / 1025 / 1280 / 1600 / 1720 px. Radius: 50%, `100%`, `24px`, `8px`, `30px`, `0`.
- Container/grid: `.container { display: grid; grid-template-columns: repeat(6, 1fr); padding: 0 18px; }`; `min-height: calc(100vh - 256px)`.
- Inline style: 33 atribut di homepage (mayoritas `display:none`/poster, pola sama seperti 951).
- CATATAN PEMETAAN §8A:
  - r1 (kemunculan kotak cookie — BELUM): **KANDIDAT (bukan TERPETAKAN; status parent BELUM).** Nilai terikat jelas ke elemen yang sama (`#js-cookie-popup.popup--cookie`): muncul tertunda **3 detik** setelah load (`setTimeout 3e3` ms), lalu meluncur masuk dari kanan dalam **0,65 detik** (`transition: transform .65s var(--slide-transition)`, dari `translateX(calc(100% + 20px))` ke `0`). Ini menjelaskan observasi "kotak tidak ada di screenshot pertama, muncul di view berikutnya". Tetap kandidat karena parent menetapkan baris ini BELUM.
  - Tidak ada baris §8A lain di 955. Nilai terminal-only: animasi intro hero (slide-up 1,1 detik; reveal-up 1 detik + delay 0,1 detik; grow 0,65 detik; hero-scale 1,5 detik + delay 1,5 detik).
