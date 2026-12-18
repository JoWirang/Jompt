# Prompt Replika 1:1 — Lexicon Press Studio — https://lexiconpressstudio.example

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

# Spesifikasi Replika 1:1 — Lexicon Press Studio — https://lexiconpressstudio.example

Gabungan No. 512 (DPS batch 63, SiteInspire). Diobservasi live 28 Nov 2026 (~03:07–03:18 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada "Library" dan "Sign Up" serta baris tabel library, satu halaman kedua dibuka (/library/). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Lexicon Press Studio
- URL: https://lexiconpressstudio.example
- Jenis: aplikasi web menulis kolaboratif, satu homepage + halaman kedua Library.
- Bahasa: Inggris.
- Tidak ada login gate untuk melihat homepage maupun halaman Library.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang krem pucat; teks hitam; judul hero sangat besar, tebal, membulat; subjudul serif; aksen warna-warni (titik-titik warna, ilustrasi buku dan figur).
- Tombol "Sign Up" berupa pill hitam; pill "Most recent" hijau pucat.
- Nilai terukur nama font dan token warna ada di section INSPEKSI TERMINAL pada prompt final (bukan di bagian ini).

## 3. Header dan navigasi

- Logo "Lexicon Press Studio", "Start a Story", "Subrosa", "Prompts", "Library", "About", "FAQ", pill hitam "Sign Up", "Log in".
- Hover "Library" dan "Sign Up": tidak ada perubahan terlihat di screenshot.

## 4. Hero

- Judul sangat besar: "Lexicon Press Studio"; subjudul serif: "Collaborative Stories for the Collective Imagination"; ilustrasi buku bertumpuk dan figur warna-warni.
- Paragraf intro: "There are countless ways to write a story, but almost all of them happen alone. Lexicon Press Studio is a simple, fast tool that takes the solo out of writing. It lets you and your friend take turns writing chapters of the same story. So it's a story that is truly yours — in every sense of the word."
- Tombol: "Start your own story" dan "Sign up for free".

## 5. Isi homepage

### 5.1 "The process is simple"

- Langkah 1: "Every writer is a color here. Which one will you pick?" dengan titik-titik berwarna dan tombol "Sign Up".
- Langkah 2: "Collaborate with someone you know via custom story settings:" dengan "Chapters per writer", "Chapter word limit", "Chapter time limit".
- Langkah 3: "You write, then your collaborator writes. Pass the story back and forth until it's done."
- "Lexicon Press Studio is made for people who write for fun, not for profit. Use it however you like — and then tell us what you think, so we can make it better." / "How it works".

### 5.2 "A note from the creator"

- "Hi, I'm Esmé. I made Lexicon Press Studio for my friends, my family, and anyone else who loves writing stories with others. It's my first proper app and I would love your feedback as it evolves. If you try it, please let me know what you think."

### 5.3 Library

- "What's in the library?" dan "A few stories from the library" — kartu-kartu terlihat:
  - "Grievances" / "written by ALYSSAH TONN and EMILY CHURCHILL"
  - "Infinity" / "written by ZEN and MIMO."
  - "Haunting from the Shadows" / "written by KAIRY and ZEN"
  - "Temporary Diversion" / "written by INPHOBOS and JULIA GABIE"
  - "Buzz" / "written by STARLING and MACLRDEGENERATION"
  - "Birthday Stuf" / "written by •‿• and KARA MCMULLE" (judul dan penulis terpotong di tepi screenshot — lihat §12)

### 5.4 Monthly prompts

- "Take a little inspo home with you" dan "Every month, we release a set of prompts to spark your next story."

### 5.5 "Our core values"

- "Writing is for everyone" / "No matter your skill, background, or how you learn, there's room for you here."
- "Collaboration over competition" / "There are no rankings, no scores, no bestseller lists — just stories, built together."
- "Stories stay yours" / "Your words, your names, your covers, and your choices belong to you. Always."
- "Safety and kindness" / "Everyone deserves to write in a space that feels safe, kind, and respectful."
- "Joy in the process" / "Good stories are made when you enjoy making them. We're here for the fun, not the finish line."

## 6. Footer

- Kutipan: "We write to taste life twice" dan tautan "Home", "How it works", "Core values", "Start a Story", "Prompts", "Library", "About", "FAQ", "Contact", "S-L", "Collaborative Stories for the Collective Imagination", "Created by Studio Esmé, ©2026", "Terms & Conditions", "Newsletter", "Instagram".
- Tidak ada harga yang terlihat di homepage.

## 7. Halaman kedua — Library (https://lexiconpressstudio.example)

- Heading "Lexicon Press Studio LIBRARY", "Welcome to our public library of the collective imagination." / "Featured stories" dengan panah "←" / "→".
- Kartu featured: "A Case for Dancing" / "written by DRYTENORIO and KIARA"; "cupid's arrow hit us perfect" / "written by •‿• and AVALANCHE"; "Grievances"; "Infinity"; "Haunting from the Shadows"; "Temporary Di" (judul terpotong — lihat §12).
- Kontrol sort: "SORT BY:" / "Most recent" (terpilih, pill hijau pucat) / "Word count".
- Tabel, heading kolom: "Authors", "Title", "Word Count", "Release Date". Baris-baris terlihat (judul / jumlah kata / tanggal):
  - "Between Earth And Mars" / "1157" / "2026-07-12"
  - "Bedtime Story" / "1232" / "2026-07-05"
  - "Under His Spell" / "4997" / "2026-06-24"
  - "Fuschia Aftermath" / "1195" / "2026-06-13"
  - "before he wakes" / "1177" / "2026-06-13"
  - "cupid's arrow hit us perfect" / "1715" / "2026-05-17"
  - "Waffles, Chips & Other Robbery Necessities" / "986" / "2026-05-17"
  - "Moving In" / "567" / "2026-05-17"
  - "Hunger" / "1083" / "2026-05-17"
- Nama penulis pada baris tabel tidak terbaca di screenshot (lihat §12).

## 8. Animasi

- Saat load: baris 8 titik warna di layar krem kosong, lalu teks hero slide/reveal masuk (screenshot tengah animasi hanya menunjukkan "Coll" dan "Lexicon Press Studio" dengan titik putih di atasnya).
- Saat scroll: section dan ilustrasi fade/slide masuk; tautan tengah nav atas tampak blur di screenshot tengah scroll.
- Hover: nav dan "Sign Up" tanpa perubahan; baris tabel "Between Earth And Mars" yang di-hover highlight hijau pucat.
- Carousel: panah "→" / "←" tidak dites klik, tidak ada efek tercatat.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero slide/reveal saat load — huruf judul masuk (setelah rangkaian dot loader) | Page load dan reload, hero | Terverifikasi | ≈0,68 detik (nominal GSAP 1,5 detik, dot timeline timeScale 2,2 — lihat §11), easing power2.out |
| 2 | Scroll reveal — section dan ilustrasi fade/slide masuk | Scroll, homepage | Terverifikasi | 0,3 detik ease |
| 3 | Hover baris tabel library — highlight hijau pucat | Hover, baris tabel halaman Library | BELUM TERAMATI (hover state, durasi tidak tercatat) | tidak tercatat |
| 4 | Carousel featured stories — panah "→" / "←" | Klik panah, halaman Library | BELUM TERAMATI (tidak dites) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: nav — hero — intro — proses — catatan kreator — library — prompts bulanan — core values — footer. "Library" membuka halaman Library (featured + tabel). "Sign Up" / "Log in" tidak dites (tidak ada login yang dicoba).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Rangkaian 8 dot loader: durasi nominal GSAP — dot masuk 1 detik, dot geser 2 detik, blur 0,5 detik, huruf judul 1,5 detik, judul ke posisi 0,8 detik (delay 0,4 detik), ilustrasi 1,4 detik, menu/teks 0,8 detik, tagline 0,6 detik, ilustrasi rose 3,2 detik — dengan dot timeline timeScale 2,2, efektif ≈ nominal ÷ 2,2. Di build, rangkaian dot TIDAK direplika sebagai animasi pra-hero; yang dibangun adalah reveal huruf judul dengan durasi efektif ≈0,68 detik (1,5 ÷ 2,2). Nilai nominal dan timeScale dicatat di sini dan di section terminal; §8A baris 1 hanya memuat nilai efektif.
- Ilustrasi hero dan ilustrasi section diganti placeholder berlabel (bukan ilustrasi asli).
- Panah carousel dibangun statis (tidak dites klik).
- Highlight baris tabel adalah hover state tanpa durasi tercatat; di build berupa perubahan warna latar saat hover tanpa transisi.
- Nama penulis pada baris tabel Library tidak terbaca di screenshot; sel Authors dibiarkan kosong di build (lihat §12).
- Judul hero memakai huruf kapital literal "Lexicon Press Studio" (bukan text-transform).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Kartu "Birthday Stuf" terpotong di tepi screenshot — judul dan penulis "•‿• and KARA MCMULLE" terpotong; dibangun apa adanya tanpa melengkapi (lihat §5.3).
- Kartu featured "Temporary Di" terpotong di tepi screenshot — judul lengkap tidak teramati; dibangun apa adanya tanpa melengkapi (lihat §7).
- Nama penulis pada baris-baris tabel Library tidak terbaca di screenshot; kolom Authors pada tabel di build dibiarkan kosong.
- Tidak ada harga yang terlihat; tidak ada modal cookie di halaman yang diamati.
- Tidak ada kontradiksi internal yang teramati di halaman yang dibuka.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://lexiconpressstudio.example — dicek terminal 28 Nov 2026 ~03:25–03:40 Makkah, homepage 68.278 byte, HTTP 200, 0,80 detik. WordPress.
- CSS: 2 file — `app/themes/switchlit/dist/css/main.css` 91.316 byte (HTTP 200) + `lexiconpressstudio.example` 24.220 byte (HTTP 200). 1 blok `<style>` inline (135 karakter), 56 atribut `style=` inline.
- JS: `app/themes/switchlit/dist/js/main.js` 861.948 byte (GSAP + ScrollTrigger + SplitText; diperiksa untuk intro/scroll-reveal).
- `@keyframes`: tidak ada di CSS (semua animasi gerak lewat GSAP di JS).
- Easing CSS: `ease` 42×, `linear` 3×; tanpa cubic-bezier.
- Durasi CSS (dengan selektor, pilihan yang relevan):

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| `.lazyloaded` | `opacity .5s linear 0s` | `linear` | `main.css` |
| `.fade-enter-active, .fade-leave-active` | `opacity .15s` | `ease` | `main.css` |
| `.c-button--slider-nav` (tombol panah carousel) | `opacity .15s, background-color .15s, border-color .15s` | — | `main.css` |
| `.c-menu__toggle svg` | `.2s`; garis burger `transform .2s` / `transform .2s .2s`, `opacity 0s .2s` | — | `main.css` |
| `.c-menu__menu a`, `.c-menu__log-in`, `.c-footer__menu a`, `.c-story-card__title`, `.c-library-table__title`, `.c-prompt__text` | `font-variation-settings .3s` | `ease` | `main.css` |
| `.c-menu__sign-up .c-button`, `.c-home-header__sign-up .c-button`, `.c-process-step__register-button .c-button` | `transform .15s` | `ease` | `main.css` |
| `tbody .c-library-table__row` — hover/focus `background-color: #f0f3ee` + judul `font-variation-settings: "wght" 700` | `background-color .15s` | `ease` | `main.css` |
| `.l-prompts__bgs [data-prompt-bg]` | `opacity .3s` | `ease` | `main.css` |
| `.c-faq-item:before` | `opacity .3s` | `ease` | `main.css` |
| `.c-faq-item__heading:after` | `left .3s, right .3s, background-color .3s, opacity .15s` | `ease` | `main.css` |
| `.c-library-archive__filter-wrapper`, `.l-single-story__menu-wrapper`, `.l-single-story__authors-wrapper` | `opacity .15s, visibility .15s` | `ease` | `main.css` |
| `.c-story-menu__link:after`, `.c-value-card__indicator:after` | `opacity .3s` | `ease` | `main.css` |
| Start-a-story CSS | hanya `transform .3s` (1×); tanpa keyframes | — | `start-a-story-css` |

- Durasi GSAP di `main.js` (intro hanya jalan pada `min-width: 768px`; di bawah itu `skipIntroAnimation`, langsung tampil): timeline `createDotTimeline` delay **0,5 detik**, `timeScale(2.2)` (semua durasi nominal di bawah dibagi ±2,2 secara efektif). Judul blur `--titleBlur` 3px→0 `power2.out` **0,5 detik**; tiap dot masuk dari `xPercent` ±(posisi/2), `autoAlpha` 0, `power2.out` **1 detik**; dot bergerak ke posisi penuh `power2.inOut` **2 detik** + ganti warna ke array2 (delay 1 detik); blur 3px `power2.in` **0,5 detik** (delay 0,5 detik) lalu blur 0 `power2.out` **0,5 detik** (delay 1 detik); dot kembali `xPercent` 0 `power2.inOut` **2 detik** + warna array3; blur 0→6px `power2.in` **0,5 detik** (delay 0,75 detik); dot ke `xPercent`/2 `power2.in` **1,25 detik**; dot hilang, huruf judul muncul; blur 6px→0 `power2.out` **1 detik**; tiap huruf judul dari `xPercent` posisi awal `power2.out` **1,5 detik**. Lalu `createMoveToPositionTimeline`: judul `y: 0, scale: 1` `power2.inOut` **0,8 detik** (delay 0,4 detik) → `revealElements`: ilustrasi `autoAlpha` 1 `sine.inOut` **1,4 detik**, menu `yPercent` 0 `power2.inOut` **0,8 detik**, teks `autoAlpha` 1 `sine.inOut` **0,8 detik**; tagline dari `yPercent: -100` **0,6 detik** `power2.inOut`; ilustrasi (`revealRose`) dari `yPercent: -120` ke 0 **3,2 detik** `expo.out`. (Nilai di atas adalah durasi kode; efektif ≈ nominal ÷ 2,2 untuk bagian dot timeline karena `timeScale(2.2)`.)
- Scroll: ScrollTrigger `toggleClass: "is-active"` pada `[data-value-card]` (start `top 45%`); `.is-active` memicu transisi CSS **0,3 detik ease** (mis. `.l-prompts__bgs [data-prompt-bg]` opacity 0,3 detik ease; `.c-value-card__indicator:after` opacity 0,3 detik ease). Parallax dot1/dot2: ScrollTrigger `scrub: true`, `ease: none`, `yPercent: -100` — **scroll-driven, tanpa durasi waktu** → tidak tercatat sebagai durasi.
- Font: **ABC Arizona Flare / Arizona Sans / Arizona Mix** (`--font-arizona-flare/sans/mix`), **ABCCamera** (`--font-camera-heavy`, dipakai H1), **CourierSansLLWeb-Regular** (`--font-courier-sans`). Variabel font 23×/16×/9× pemakaian.
- Warna token: `#000` (60×), `#d2ddd2` (32×, hijau pucat — border/pill/latar), `#f9f9f7` (16×, krem latar), `#edf0e9` (8×), `#31e992` (6×), `#bed4fb` (5×), `#edfe5e` (5×), `#fff` (5×), `#10b5ff` (2×). Hover baris tabel = `#f0f3ee` (bukan `#d2ddd2`).
- Breakpoint: 576px, 768px, 992px, 1200px, 1440px (min-width); 575.98/767.98/991.98px (max-width); `@media (hover:hover) and (pointer:fine)` 25×.
- Radius: 12px (13×), 6px (10×), 50% (9×), 100% (7×), 16px, 24px, 21px.
- Ukuran teks: H1 6.76rem / line-height 6.362rem; lain: 1.1–6.4rem, terbanyak 1.5rem (27×), 2rem (12×), 1.1rem (12×); `32.5945241199vw` (2×, judul besar responsif).
- H1: `<h1 class="c-home-header__title" data-home-title>Lexicon Press Studio</h1>` — `font-family: var(--font-camera-heavy)`, `font-size: 6.76rem`, `letter-spacing: -.01rem`, `filter: blur(var(--titleBlur))`, `clip-path: inset(1px 1px 1px 1px)` (versi tersembunyi aksesibilitas).
- Container/grid: `max-width: 1440px` (5×); grid `repeat(24,1fr)` (2×), `repeat(18,1fr)` (2×), `repeat(12,1fr)`, `repeat(8,1fr)` (`.dotwrapper`), `repeat(3,1fr)`.
- Loader 8 titik: dibuat JS (`createDots` — 8 `<span>` dalam `.dotwrapper`, `grid-template-columns: repeat(8,1fr)`, `border-radius: 100%`, `mix-blend-mode: multiply`); warna dot dari 3 array JS: array1 `rgb(129,148,206) / rgb(216,227,215) / rgb(217,86,233) / rgb(82,103,40) / rgb(253,246,199) / rgb(236,107,80) / rgb(129,222,199) / rgb(129,67,57)`, array2 dan array3 senada.
- Yang BELUM TERAMATI / tidak tercatat: durasi carousel (hanya transisi tombol `.c-button--slider-nav` 0,15 detik; bukan durasi gerakan carousel, dan efek klik tidak dites); durasi hover nav/Sign Up (hanya transisi generik `font-variation-settings .3s ease` pada link menu dan `transform .15s ease` pada tombol Sign Up, tanpa perubahan visual yang tercatat); parallax dot1/dot2 scroll-driven tanpa durasi waktu.
