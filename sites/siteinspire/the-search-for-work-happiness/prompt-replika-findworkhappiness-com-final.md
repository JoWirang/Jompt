# Prompt Replika 1:1 — The Search for Work SynthDrive Digital — https://synthdrivedigital.example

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

# Spesifikasi Replika 1:1 — The Search for Work SynthDrive Digital — https://synthdrivedigital.example

Gabungan No. 514 (DPS batch 63, SiteInspire). Diobservasi live 28 Nov 2026 ~03:07–03:18 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada tombol panah bundar kuning, satu halaman kedua dibuka (/about). Tidak ada form yang diisi, tidak ada login, audio player tidak pernah dimainkan. Tidak ada cookie modal yang terlihat di screenshot.

## 1. Identitas

- Nama situs: SynthDrive Digital
- URL: https://synthdrivedigital.example
- Jenis: situs buku (landing + halaman About the Book), satu homepage + halaman kedua /about.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Loader: latar hijau sage pucat, sampul buku di tengah, kata angka raksasa putih.
- Hero: langit biru pucat, cityscape kartun, kartu putih di tengah, tombol panah bundar kuning.
- Halaman About: huruf raksasa "ABOUT" warna krem di belakang buku 3D.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Atas: tombol pil "CHAPTER SUMMARIES", "ABOUT THE BOOK", "DOWNLOAD".
- "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak dibuka saat observasi; isinya tidak teramati (lihat bagian 12).

## 4. Hero

- Cityscape kartun: langit biru pucat, helikopter di kiri, balon udara di kanan, panah merah menunjuk ke sampul buku.
- Kartu putih di tengah: teks melengkung "THE NEW BOOK" mengelilingi foto penulis, lalu "THE SEARCH FOR WORK SynthDrive Digital" / "Anecdotes to help leaders find work SynthDrive Digital" / "by David Lubofsky" / "David Lubofsky", dan tombol panah bundar kuning.
- Bagian bawah: audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34", dan pil kuning di kanan bawah "ENTER WITHOUT SOUND".
- Scrolling homepage tidak menghasilkan section baru di screenshot — hero yang sama tetap tampil, dengan latar bergeser sedikit (parallax).

## 5. Isi homepage

- Hanya hero di atas yang terlihat; tidak ada section lain yang teramati saat scroll.
- Tidak ada harga yang terlihat; tidak ada footer yang tertangkap di screenshot.

## 6. Footer

- Tidak ada footer yang tertangkap di screenshot homepage maupun halaman About.

## 7. Halaman kedua — About the Book (https://synthdrivedigital.example)

- Hero: huruf raksasa krem "ABOUT" di belakang buku 3D, balon udara di kiri atas, dan tanda tangan "by David".
- Scroll memutar buku 3D ke sampul belakang ("THE SEARCH FOR WORK SynthDrive Digital" / ilustrasi kota / "by David Lubofsky").
- Section teks yang terlihat saat scroll:
  - Heading "I NEVER SET OUT TO BE A LEADER." / "I've worked a lot of jobs for a lot of people, and along the way I noticed the type of people I love" (paragraf di bawahnya terpotong di screenshot — lihat bagian 12).
  - Heading "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" dengan paragraf yang diawali "So I picked up and left home for the promise of a better future, open to wherever that would lead me. I swapped sweltering Louisi" (terpotong di screenshot — lihat bagian 12).
  - Heading "THIS IS NOT AN ALL-OR-" (terpotong di screenshot — lihat bagian 12) dengan paragraf "So that's what this book is: a collection of some of my learnings on how leaders can chill out about productivity and profit—and start treating their employees like the living, breathing humans they are".
- Satu statistik terbaca di tepi screenshot: "16,020" / "words" — statistik lain di strip itu tidak terbaca dan tidak dikutip (lihat bagian 12).
- Strip adegan ilustrasi (pasar, jalan dengan pelampung unicorn, rumah sakit) memisahkan section teks.

## 8. Animasi

- Loading counter: kata angka raksasa berganti (screenshot menangkap "FOURTEEN", "ONE HUNDRED" dan "EIGHTY SIX") sementara sampul buku tetap di tengah dan "Loading Chapters" di kiri bawah; total load lebih dari 30 detik (load pertama masih loading setelah sekitar 24 detik; homepage baru muncul setelah sekitar 40 detik menunggu pada load kedua). Loader ini §12 saja, TIDAK dibangun sebagai animasi (preseden 410).
- Hover tombol panah bundar kuning: wajah smiley kuning raksasa (dua mata dan senyum) muncul menutupi kartu, menutupi judul.
- Scroll homepage: latar kartun bergeser pelan (parallax) — cityscape, helikopter dan balon bergeser; tidak ada section baru yang muncul.
- Scroll halaman About: buku 3D berputar dari sampul depan ke sampul belakang, lalu section teks slide masuk.
- Audio: player tidak pernah dimainkan; tidak ada efek yang tercatat.
- Durasi animasi yang terukur dari inspeksi terminal hanya untuk baris 3 dan 4 §8A (lihat bawah); sisanya "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Loading counter: kata angka raksasa berganti + "Loading Chapters" (total load 30+ detik) | Load, homepage | BELUM TERAMATI (interval pergantian kata tidak terpetakan; loader §12 saja, tidak dibangun sebagai animasi) | tidak tercatat |
| 2 | Hover tombol panah bundar kuning: wajah smiley kuning raksasa muncul menutupi kartu | Hover, kartu judul | BELUM TERAMATI (state hover dibangun di build; lihat §11) | tidak tercatat |
| 3 | Scroll homepage: parallax latar kartun (cityscape, helikopter, balon) | Scroll, homepage | Terverifikasi | 1 detik cubic-bezier(.19,1,.22,1) |
| 4 | Scroll halaman About: buku 3D berputar dari cover depan ke cover belakang, section teks slide masuk | Scroll, halaman About | Terverifikasi | 0,5 detik cubic-bezier(.34,1.56,.64,1) |
| 5 | Audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34" | Tidak dites, homepage | BELUM TERAMATI (tidak pernah dimainkan) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: pil "CHAPTER SUMMARIES", "ABOUT THE BOOK", "DOWNLOAD" — hero cityscape kartun + kartu putih "THE SEARCH FOR WORK SynthDrive Digital" / "Anecdotes to help leaders find work SynthDrive Digital" / "by David Lubofsky" + tombol panah bundar kuning — audio player "CH. BOOK SYNOPSIS" / "0:00 — 3:34" + pil "ENTER WITHOUT SOUND". Halaman kedua /about: huruf raksasa "ABOUT" + buku 3D — section "I NEVER SET OUT TO BE A LEADER." — section "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" — section "THIS IS NOT AN ALL-OR-" — strip statistik ("16,020" / "words") — strip adegan ilustrasi.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Loader kata-angka §12 saja dan tidak dibangun sebagai animasi; build langsung menampilkan homepage. Load 30–40 detik dicatat sebagai observasi browser, bukan durasi animasi.
- Parallax baris 3 §8A: durasi 1 detik adalah `.home-mask` (transform 1 detik cubic-bezier(.19,1,.22,1), delay 0,1/0,2/0,3 detik per mask); `.home__head` 0,75 detik easing sama (delay 0,25 detik) dan `.home__fade` opacity 0,5 detik ease-out (delay 0,25 detik) dicatat di sini. Build memakai transisi 1 detik easing sama untuk lapisan latar.
- Buku baris 4 §8A: `.bb__content` 0,3 detik ease-out (delay 0,5 detik) dicatat di sini; build memakai transisi 0,5 detik cubic-bezier(.34,1.56,.64,1) untuk putaran buku dan 0,3 detik ease-out (delay 0,5 detik) untuk konten teks.
- KONTRADIKSI — dicatat dua arah, tidak direkonsiliasi: (a) Hover smiley teramati di browser (wajah smiley kuning raksasa muncul saat hover tombol panah bundar kuning) dan state hover-nya dibangun di build — namun baris 2 §8A dicatat BELUM TERAMATI sesuai keputusan drafting. (b) Nilai terminal hover smiley terukur di CSS (clip-path 0,65 detik masuk / 0,75 detik dasar, panah 0,5 detik, teks melingkar spin 5 detik linear infinite) — namun nilai itu tetap terminal-only di section INSPEKSI TERMINAL, tidak masuk §8A, dan tidak dipakai sebagai durasi build; hover smiley di build tampil instan tanpa transisi.
- Audio player dibangun statis (teks "CH. BOOK SYNOPSIS" / "0:00 — 3:34" apa adanya), tanpa elemen audio dan tanpa pemutaran.
- Pil "ENTER WITHOUT SOUND" dibangun apa adanya sebagai pil kuning.
- Statistik: hanya "16,020" / "words" yang terbaca; statistik lain di strip itu tidak dibangun.
- Paragraf yang terpotong dikutip apa adanya dan tidak dilengkapi.
- "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak dibuka saat observasi; pilnya statis di build.
- Cityscape, helikopter, balon udara dan adegan ilustrasi digambar ulang sederhana (bukan aset asli); foto penulis diganti placeholder berlabel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Loader: sampul buku "THE SEARCH FOR WORK SynthDrive Digital" / "Helping leaders keep themselves and their people happy and mentally healthy." / "by David Lubofsky"; kata angka raksasa "FOURTEEN", "ONE HUNDRED", "EIGHTY SIX"; "Loading Chapters" di kiri bawah. Daftar kata loader di situs (terminal) memakai ejaan "fourty" apa adanya.
- Statistik lain di strip halaman About tidak terbaca di screenshot dan tidak dikutip.
- Paragraf di bawah "I NEVER SET OUT TO BE A LEADER." terpotong di screenshot; paragraf "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE" terpotong di "I swapped sweltering Louisi"; heading "THIS IS NOT AN ALL-OR-" terpotong di screenshot.
- Isi halaman "CHAPTER SUMMARIES" dan "DOWNLOAD" tidak teramati (tidak dibuka saat observasi).
- Tidak ada cookie modal yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://synthdrivedigital.example — dicek terminal 28 Nov 2026 ~03:25–03:40 Makkah, homepage HTTP 200, 207.951 byte, 1,24 detik. Nuxt (Tailwind).
- File CSS: **0 file eksternal** — 1 blok `<style>` inline 30.240 byte (seluruh CSS situs). 12 atribut `style=` inline.
- JS yang diperiksa: `_nuxt/static/1758021745/state.js` 4.647 byte (data chapter 0–11 + flags `locked/menu/sound/loaded/fonts/smile`), `_nuxt/ac5b933.js` 20.174 byte (komponen homepage + timeline GSAP), `_nuxt/9543265.js` 2.453 byte (bukan logika intro — hanya loader chunk + `setTimeout` 120 detik).
- `@keyframes`: 2 — `spin-34bc0716` (`0% { transform: rotate(0) } to { transform: rotate(1turn) }`) dan `pulse-158e6d46` (opacity `.1 → 1 → .1 → 1 → .1`).
- Easing: `cubic-bezier(.19,1,.22,1)` (23×, easing utama situs); `cubic-bezier(.77,0,.175,1)` (2×); `cubic-bezier(.23,1,.32,1)` (1×); `cubic-bezier(.34,1.56,.64,1)` (1×, overshoot/back); `ease-out` 3×; `linear` 1×.
- Durasi CSS (dengan selektor):
  - `.eb` (tombol panah bundar) — `transition: clip-path .75s cubic-bezier(.19,1,.22,1)`; `.eb:hover` `clip-path: circle(50%)`, `transition-duration: .65s`; `.eb__circle` `transition: clip-path .65s cubic-bezier(.19,1,.22,1)`, hover `transition-delay: .25s`; `.eb__arrow` `transition: transform .5s cubic-bezier(.77,0,.175,1), opacity .5s cubic-bezier(.77,0,.175,1)`; `.eb__text` `animation: spin-34bc0716 5s linear infinite`.
  - `.home__head` — `transition: transform .75s cubic-bezier(.19,1,.22,1)`, `transition-delay: .25s`; `.home__fade` — `transition: opacity .5s ease-out`, `transition-delay: .25s`.
  - `.home-mask` / `.home-mask-wrap` — `transition: transform 1s cubic-bezier(.19,1,.22,1)`; delay `.1s` / `.2s` / `.3s` (`--1`/`--2`/`--3`); status awal `translate3d(0,100%,0) translateY(50vh) rotate(±10deg/15deg)`.
  - `.bb__book` (buku kecil header) — `transition: transform .5s cubic-bezier(.34,1.56,.64,1)`; `.bb__content` — `transition: all .3s ease-out`, `transition-delay: .5s` (`.is-explore` delay 0s).
  - `.sh-btn` — `transition: transform .75s cubic-bezier(.19,1,.22,1)`; `.--1/.--2/.--3` delay `.2s/.3s/.4s`.
  - `.uline:after` — `transform: scaleX(0)`, `transition: transform .75s cubic-bezier(.19,1,.22,1)`.
  - `.menu-toggle__active` — `transition: clip-path 1s cubic-bezier(.19,1,.22,1)`; `.fade-enter-active, .fade-leave-active` — `transition: opacity .2s ease-out`, `transition-delay: .2s`; `.transition` — `transition-duration: .15s` (properti umum Tailwind).
  - `.pulse` (intro) — `animation: pulse-158e6d46 5s infinite`.
  - GSAP di `ac5b933.js`: timeline transisi halaman `defaults: { duration: .75, ease: "snappy" }`; varian `defaults: { duration: 1, ease: "snappy" }`; intro head `duration: .5, ease: "back.in"`; fade `alpha: 0, duration: .25/.35, ease: "power1"`.
- Font: **font-1 = Founders Grotesk** (Regular 400, Bold 700, Regular Italic — woff2) dan **font-2 = Founders Grotesk X-Condensed Bold** (woff2). Nama `font-1`/`font-2` adalah alias `@font-face` situs.
- Warna token: `#222324` (7×, teks), `#fff` (4×), `#a1a1aa`, `#f9f8f3` (krem), `#f4f3eb`, `#ffeb35` (1×, kuning), `#a5bab3` / `#9ab5ac` (sage), `#f5f2f0`, `#b9b8b1`.
- Breakpoint: 650px (`min-width: 650px` 8×, `max-width: 649px` 1×, prefix `s:`); `@media (hover:hover) and (pointer:fine)` 9×.
- Radius: 9999px (pill), `.3em`, 0; `.sound` `--radius: calc(var(--height)*0.5)` (tinggi 5rem); `.intro-fig-book` `rounded-r-[6rem]` → `s:rounded-r-[12rem]`.
- Ukuran teks: H1 `text-18 s:text-24` (1,8rem → 2,4rem); angka loader raksasa `text-105 s:text-[21rem]` (10,5rem → 21rem, baris 7rem → 14rem); lain 1,5/1,8/2/2,4/2,8/3/3,5/4,5/5/5,5/9,8/10/10,5/15/30rem.
- H1: `<h1 class="text-18 s:text-24 text-center leading-none tracking-[-0.01em] font-bold mt-10 s:mt-16 px-15 s:px-0">Anecdotes to help leaders keep themselves and their people happy and mentally healthy.</h1>`.
- Container/grid: `max-width: 60rem` (2×), `48.5rem`, `50rem`, `32.5rem` (book `max-w-[32.5rem] s:max-w-[74rem]`); grid `repeat(2, minmax(0,1fr))` dan `repeat(4, minmax(0,1fr))`.
- Loader: markup `.intro` berisi dua `.intro__list` (daftar kata angka: `one, eight, four, twenty, fourty, fifty, seventy, eighty, ninety, One…` — ejaan `fourty` apa adanya dari situs) yang digeser `transform: translate3d(0, calc(var(--list)*-1), 0)`; **`.intro__list` tidak punya `transition` di CSS**. Teks `Loading Chapters` 0× di home.html. Penggerak `--list` (interval langkah counter) tidak ada di `ac5b933.js` maupun `9543265.js` yang diperiksa — chunk logika intro ada di chunk Nuxt lain yang tidak diunduh (di luar cakupan satu-percobaan-per-URL ini).

### Pemetaan §8A — 514

1. **Load: loading counter — kata angka raksasa berganti (FOURTEEN → ONE HUNDRED → EIGHTY SIX), "Loading Chapters", total load 30+ detik** — TIDAK TERCATAT (langkah counter): mekanisme = daftar kata digeser via variabel `--list` tanpa transisi CSS; interval pergantian kata tidak ditemukan di file yang diperiksa. Yang terukur dan terkait intro: `.pulse` opacity **5 detik infinite** (balon intro), dan timeline GSAP transisi halaman default **0,75 detik** ease `"snappy"` (varian 1 detik). Total load 30+ detik adalah observasi browser, bukan durasi CSS — jangan tulis sebagai durasi animasi. Sesuai catatan laporan: loader ini §12 saja, tidak dibangun sebagai animasi.
2. **Hover tombol panah bundar kuning: wajah smiley kuning raksasa muncul menutupi kartu** — TERPETAKAN: `.eb:hover` clip-path circle(30%→50%) selama **0,65 detik** cubic-bezier(.19,1,.22,1); `.eb__circle` clip-path **0,65 detik** easing sama, delay **0,25 detik** saat hover; `.eb__arrow` transform + opacity **0,5 detik** cubic-bezier(.77,0,.175,1); teks melingkar `.eb__text` berputar `spin` **5 detik linear infinite**. (Nilai dasar `.eb` 0,75 detik adalah durasi keluar/kembali; 0,65 detik adalah durasi hover-masuk.) — Nilai ini TETAP TERMINAL-ONLY: baris 2 §8A dicatat BELUM TERAMATI sesuai keputusan drafting (lihat §11 spec), dan tidak dipakai sebagai durasi build.
3. **Scroll homepage: latar kartun parallax pelan** — TERPETAKAN: `.home-mask` transform **1 detik** cubic-bezier(.19,1,.22,1) (delay 0,1/0,2/0,3 detik per mask); `.home__head` transform **0,75 detik** easing sama (delay 0,25 detik); `.home__fade` opacity **0,5 detik** ease-out (delay 0,25 detik). Timeline GSAP terkait: default **0,75 detik** ease `"snappy"`.
4. **Scroll halaman About: buku 3D berputar dari cover depan ke cover belakang, section teks slide masuk** — TERPETAKAN: `.bb__book` transform **0,5 detik** cubic-bezier(.34,1.56,.64,1) (overshoot); `.bb__content` all **0,3 detik** ease-out, delay **0,5 detik** (0 detik saat `.is-explore`); `.sh-btn` transform **0,75 detik** cubic-bezier(.19,1,.22,1) dengan delay **0,2/0,3/0,4 detik**; `.uline:after` scaleX **0,75 detik** easing sama.
5. **Audio player tidak dites** — TIDAK TERCATAT: tidak ada durasi animasi player di CSS (hanya `.transition` umum 0,15 detik); progres audio dihitung dari `currentTime` di JS, bukan animasi.
