# Prompt Replika 1:1 — Monolith Atelier 68 — https://monolithatelier68.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun — build hanya homepage.

# Spesifikasi Replika 1:1 — Monolith Atelier 68 — https://monolithatelier68.example

Gabungan No. 566 (DPS #366, batch 74, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada judul proyek, satu halaman kedua dibuka (kruut.de, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Monolith Atelier 68
- URL: https://monolithatelier68.example
- Jenis: situs portofolio desainer & developer web, satu homepage panjang + halaman kedua eksternal (kruut.de).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Header tipis: nama "Monolith Atelier 68" di kiri, "AVAILABLE FROM DEC'26" di kanan.
- Hero raksasa tiga baris: "SED WEB" / "DESIGNER" / "DEVELOPER" (baris pertama terpotong di tepi kiri screenshot).
- Intro: "HI, EARLY BIRD!" + paragraf perkenalan.
- Paragraf 14 tahun pengalaman + mengajar di LISAA Strasbourg.
- Daftar proyek judul serif raksasa, satu judul per baris.
- Daftar awards.
- Marquee "GET IN TOUCH" berulang selebar halaman.
- Tautan kontak + footer (jam live, "LEGALS", "LAST UPDATED: DEC 2025", "© 2025").
- Ikon matahari kecil di kanan bawah.
- Counter tahun ("©" + tahun) di kiri bawah saat load.
- Urutan halaman: header — hero — intro — paragraf 14 tahun — daftar proyek — awards — marquee "GET IN TOUCH" — kontak — footer.

## 3. Warna

- Latar krem pucat hangat; teks hitam.
- Judul hero dan judul proyek serif tipis elegan sangat besar, hitam.
- Label dan isi huruf sans-serif polos kecil kapital, hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Hero dan judul proyek memakai huruf serif tipis elegan sangat besar.
- Label dan paragraf memakai huruf sans-serif polos kecil kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero rata kiri, sangat besar, memenuhi viewport.
- Daftar proyek: satu judul besar per baris, memenuhi lebar.
- Awards: daftar baris kecil.
- Marquee "GET IN TOUCH" selebar halaman.
- Footer: tautan kontak, jam live, "LEGALS", "LAST UPDATED: DEC 2025", "© 2025".

## 6. Komponen

- Header: nama + ketersediaan.
- Counter tahun kiri bawah ("©" + tahun) saat load.
- Daftar proyek (11 judul).
- Daftar awards (6 baris).
- Marquee "GET IN TOUCH".
- Tautan kontak: email + LinkedIn + Unsplash + Instagram.
- Jam footer live + "RESTING UP".
- Tautan "LEGALS" (panel legals, isi tidak teramati).
- Ikon matahari kecil kanan bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Monolith Atelier 68" / "AVAILABLE FROM DEC'26"
- Hero: "SED WEB" / "DESIGNER" / "DEVELOPER"
- "HI, EARLY BIRD!"
- "I'M Monolith Atelier 68, A FRENCH WEB DESIGNER & DEVELOPER CURRENTLY BASED IN BERLIN, GERMANY. FROM CONCEPT TO PRODUCTION, I CREATE SIMPLE AND USER-FRIENDLY SOLUTIONS, PAYING ATTENTION TO CLEAN DESIGN AND MAINTAINABLE CODE."
- "DURING THE PAST 14 YEARS, I'VE GAINED A WEALTH OF KNOWLEDGE AND EXPERTISE BY WORKING ON A WIDE VARIETY OF PROJECTS FOR COMPANIES, AGENCIES AND INDIVIDUALS FROM ALL PARTS OF THE WORLD. BESIDES, I TEACH UX/UI DESIGN AT LISAA STRASBOURG."
- Daftar proyek: "DANCE" / "CANY" / "CORNELSEN CV DIDA" / "KRUUT" / "FOR CRU BRAND CONSULTANCY" / "MEINCOMING OUT" / "OLIVER SCHWARZWALD" / "CRU" / "JOHN WOLF" / "TORII LABS" / "SLANG INTERNATIONAL" / "ATTERWASCH"
- Awards: "MELBOURNE DOC FEST – BEST INTERACTIVE DOC" / "LOVIE AWARDS – GOLD – BEST DOCUMENTARY" / "LEAD AWARDS – GOLD – WEBFEATURE DES JAHRES" / "AWWWARDS – SITE OF THE DAY" / "AWWWARDS – MOBILE SITE OF THE WEEK" / "CSSDA – SITE OF THE DAY (2)"
- Marquee: "GET IN TOUCH"
- Kontak: "hello@monolithatelier68.example" / "LINKEDIN" / "UNSPLASH" / "INSTAGRAM"
- Footer: "02:38: RESTING UP" / "LEGALS" / "LAST UPDATED: DEC 2025" / "© 2025"

## 8. Animasi

- Load: viewport pertama hampir kosong (hanya "©" + tahun kiri bawah); hero muncul hanya setelah scroll/Home; tahun terbaca beda-beda antar capture (1982 / 2007 / 2025 / 1988) — itu nilai counter (lihat §11).
- Scroll: hero + judul proyek bergeser/miring saat lewat.
- Hover 2× pada judul proyek: preview foto proyek muncul di samping kursor, menumpuk judul (untuk KRUUT: tangan menuang botol berlabel "bitter" ke gelas).
- Marquee "GET IN TOUCH": teks berulang, offset bergeser antar capture.
- Jam footer live: 02:38 → 02:39, per menit, tanpa detik.
- Judul tab browser berubah "Welcome back! 😊" setelah kunjungan pertama — chrome browser, bukan konten halaman.
- Tidak ada durasi animasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Load — counter tahun 1980→2025 (nilai counter tertangkap beda antar capture: 1982 / 2007 / 2025 / 1988) | Terverifikasi | 100ms/tick (total ~4,5 detik) |
| 2 | Scroll — hero + judul proyek bergeser/miring saat lewat | Terverifikasi | tidak tercatat |
| 3 | Hover — judul proyek, preview foto proyek muncul di samping kursor | BELUM TERAMATI | tidak tercatat |
| 4 | Marquee "GET IN TOUCH" — offset teks bergeser antar capture | Terverifikasi | tidak tercatat |
| 5 | Jam footer live per menit (02:38→02:39, tanpa detik) | Terverifikasi | tidak tercatat |
| 6 | Judul tab browser "Welcome back!" | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 4 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- KRUUT — EKSTERNAL: https://monolithatelier68.example (situs klien, dibuka dari judul proyek "KRUUT").
- Teks verbatim yang terlihat di halaman kedua:
  - Hero: "GESCHENKE AUS DER NATUR" / "SHOP NOW →"
  - Bilah atas: "1 – 3 TAGE LIEFERZEIT" / "JETZT BLACK FRIDAY DEALS ENTDECKEN ♥" / "MIT BIOLOG:INNEN ENTWICKELT"
  - Nav: "SHOP" / "MISSION" / "MAGAZIN" / "kruut" / "LOGIN" / "CART 0"
  - Pill: "100% BIO-WILDKRÄUTER" / "HERBAL WELLBEING"
  - Strip bawah: "ÜBER 500.000 KUND*INNEN" / "BEKANNT AUS" / "NR. 1 OXYMEL IN DEUTSCHLAND"
  - Foto statis dua orang memegang botol cokelat kecil, tidak ada video yang memutar.
- Halaman kedua ini EKSTERNAL — didokumentasikan saja, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Counter tahun: nilai counter 1980→2025, 100ms/tick (terukur dari inline script, lihat INSPEKSI TERMINAL pada prompt final) — menjelaskan tahun berbeda antar capture (1982/2007/2025/1988): itu nilai counter saat screenshot diambil, bukan empat tahun berbeda. Nilai akhir counter 2025. Dua arah: observasi awal mencatat variasi tahun sebagai "tidak teramati" maknanya; inspeksi terminal membuktikan counter sengaja — keputusan §8A baris 1 dikoreksi menjadi Terverifikasi (28 Nov ~05:15 Makkah).
- Bagian load-blank (viewport kosong → hero muncul) tetap tanpa durasi terukur: kandidat reveal hero (1.2s/1.7s/1.4s/1.5s) tidak dipetakan ke load vs scroll — hanya di section INSPEKSI TERMINAL, tidak dipakai di §8A.
- Marquee homepage "GET IN TOUCH" digerakkan Locomotive Scroll (data-scroll-speed -2/+2), bukan animasi CSS marquee; nilai `marquee 9s` hanya berlaku untuk halaman 404 (`.error404 .h1`) — tidak dipakai.
- Jam footer digerakkan JS (app.min.js); di build memakai jam nyata perangkat, tick per menit, format jam:menit + ": RESTING UP" — nilai yang tampil mengikuti jam perangkat saat dibuka, bukan "02:38" tetap.
- Hover preview foto proyek digerakkan JS (app.min.js); tidak ada aturan `:hover` untuk judul proyek di CSS — tidak dibangun (status BELUM TERAMATI).
- Judul tab "Welcome back! 😊" adalah chrome browser, bukan konten halaman — tidak dibangun.
- Ikon matahari kecil kanan bawah hanya teramati sebagai ikon; perilaku toggle tidak teramati — di build tampil sebagai ikon statis.
- Foto-foto preview proyek memakai placeholder berlabel "[Foto] ..." — bukan foto asli; karena hover tidak dibangun, tidak ada placeholder preview di build.
- "gET IN TOUCH" tertulis begitu di HTML mentah; teks terlihat di screenshot adalah "GET IN TOUCH" — yang dibangun adalah teks terlihat.

## 12. Yang TIDAK direplika / tidak teramati

- Baris pertama hero terpotong di tepi kiri ("SED WEB") — kata lengkap baris pertama tidak teramati dan tidak dilengkapi; di build tampil apa adanya seperti terlihat ("SED WEB").
- Isi panel legals ("LEGALS") tidak teramati — tidak dibangun.
- Judul tab browser "Welcome back! 😊" — chrome browser, bukan konten halaman — tidak dibangun.
- Halaman kedua kruut.de eksternal — didokumentasikan di §9, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00–05:10 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 19.026 byte, waktu curl 1,05 detik. CSS: 1 file — `/css/style.css?v=1629990512` (37.646 byte, 37.563 karakter). Inline `<style>`: 0. Inline `style="..."`: 0. `<script>` inline: 1 (counter + dynamic loader); script eksternal dimuat dinamis oleh inline script (`vendors.min.js`, `app.min.js` — TIDAK diunduh, di luar cakupan terminal).

- Counter tahun (TERPETAKAN ke §8A baris 1): inline `<script>` verbatim — `var t=1980, e=setInterval((function(){t<2025?document.getElementById("counter").innerHTML=++t:clearInterval(e)}),100)` → counter `#counter` naik +1 tiap **100ms**, dari 1980 ke 2025 (total ~4,5 detik). Elemen: `<span id="counter">1980</span>`.
- Keyframes (6): `bg-reveal`, `emoji-enter`, `emoji-exit`, `inner-rotate`, `marquee`, `rotate`. `@keyframes marquee`: 0% `translateX(0%)` → 100% `translateX(-50%)`. Dipakai HANYA oleh `.error404 .h1` → `marquee 9s infinite linear` (halaman 404, BUKAN homepage) — JANGAN dipakai untuk marquee homepage "GET IN TOUCH".
- Marquee homepage: teks "GET IN TOUCH" memakai `data-scroll data-scroll-direction="horizontal" data-scroll-position="bottom" data-scroll-speed="-2"` dan `data-scroll-speed="2"` (Locomotive Scroll parallax horizontal, BUKAN animasi CSS `marquee`). Nilai `data-scroll-speed` lain di halaman: `.4`, `0.1`, `0.2`, `0.3`.
- Jam footer: elemen `<span id="now">Working Hard!</span>`; jam "02:38" TIDAK ada di HTML mentah — digerakkan `app.min.js` (tidak diunduh). Tidak ada nilai CSS untuk jam.
- Kandidat reveal hero (BELUM DIPETAKAN — load vs scroll): `header h1` — `transform 1.2s cubic-bezier(.83,.01,.29,1)`; `header h1 span, header .availability span` — `transform 1.7s cubic-bezier(.83,.01,.29,1)`; state `.is-loading` delay 2s. `.line .clip` — `transform 1.7s cubic-bezier(.83,.01,.29,1)`; `.clip_mask` — `transform 1.4s cubic-bezier(.83,.01,.29,1)`; `.line` — `transform 1.4s cubic-bezier(.83,.01,.29,1)`; `.d-animate span > span, .project-name, .email a > span, .connect li > a, footer .f-animate span` — `transform 1.5s cubic-bezier(0.19, 1, 0.22, 1) .15s` (reveal saat `.is-inview`). `.preload *` — `transition: none !important` (semua transisi dimatikan saat preload — menjelaskan viewport kosong saat load).
- Durasi lain (tidak dipetakan ke §8A): `.underline::after` — `width 0.6s cubic-bezier(0.25, 1, 0.5, 1)`; `.copyright, .copyright > div` — `opacity .35s cubic-bezier(.83,.01,.29,1), visibility .35s`; `.spreadbubble` — `transform .75s cubic-bezier(.25,.1,.25,1)`; `.day-night, .dn-wrap` — `opacity 1.7s cubic-bezier(.83,.01,.29,1)`; `.emoji` — `emoji-enter 0.1s ease-in backwards, emoji-exit 300ms linear` (lifetime default 3000ms); `.emoji .inner` — `inner-rotate .6s linear infinite`; `.c-scrollbar` — `opacity 0.3s, transform 0.3s`; `.imprint` — `transform 1.75s cubic-bezier(.83,.01,.29,1)`; `.close` — `transform 1s cubic-bezier(.83,.01,.29,1), opacity 1s`; `body.is-loaded.dm-dark` — `background-color .2s cubic-bezier(.83,.01,.29,1)`, `color .2s ease-in-out`. Mobile (`@media max-width: 767px`): `rotate 14s linear infinite`.
- TIDAK ADA aturan `:hover` untuk `.project-name` / `.project` di CSS (preview foto hover digerakkan JS `app.min.js`, bukan CSS). Custom cursor: `.c-cursor` 30px × 30px, `position: fixed`.
- Font: `'aeonik pro'` (+ fallback `'Helvetica Neue', Helvetica, sans-serif`); `'ampersand', serif` (nama proyek `.project-name`).
- Warna token (hex, hitungan terbanyak): `#121211` (11×, teks nyaris-hitam), `#e1dbd7` (6×), `#efebe8` (6×, bg krem), `#252525` (4×), `#fff` (3×), `#494949` (2×), `#262626` (2×), `#181818`, `#333`.
- Breakpoint: `@media (max-width: 767px)`; `@media (hover: hover) and (pointer: fine)`; `@media (prefers-color-scheme: dark)` / `(light)`; iPad `min-device-width: 768px` – `max-device-width: 1024px` (portrait/landscape).
- Border-radius: `10px` (1×), `100%` (6×), `50%` (2×), `150vw` (2×), `.25em` (2×).
- Ukuran teks: `.project-name` `8.53vw` (mobile `12.25vw !important`, line-height .75em/.9em); baris hero `15.5vw` / `15.45vw` / `17vw` / `20vw`; `clamp(.875em, 1.25vw, 1.75em)`; `clamp(1.5em, 3vw, 5em)`; `2.25vw`, `3.12vw`, `4.25vw`, `3.65vw`, `5vmin`, `6.24vw`, `12vw`; body `.75em` (3×), `.875em`, `12px` (2×).
- H1: `<h1 data-link><span>Monolith Atelier 68</span></h1>` (header, tanpa class). Container/grid: class `container`, `container copytext`, `container grid`, `container__details`, `container__img`.
- CATATAN PEMETAAN §8A: (1) load counter — TERPETAKAN (100ms/tick, 1980→2025); bagian load-blank tetap tanpa durasi terukur — kandidat reveal hero di atas belum dipetakan. (2) scroll — kandidat, belum dipetakan (reveal 1.5s + `data-scroll-speed`, tanpa nilai tilt/skew). (3) hover preview — tidak ada kandidat CSS. (4) marquee — kandidat, belum dipetakan (`marquee 9s` HANYA 404; homepage = Locomotive speed -2/+2, tanpa durasi). (5) jam — tidak ada kandidat CSS (JS). (6) judul tab — tidak ada kandidat (chrome browser).
