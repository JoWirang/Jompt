# Spesifikasi Replika 1:1 — SyncHarbor Studio — https://syncharborstudio.example

Gabungan No. 613 (DPS batch 83, CSSDA; DPS #413). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2× (termasuk reload), di-scroll penuh atas–bawah, hover 2×, satu halaman kedua dicoba (nav "Work" — ternyata anchor internal, bukan halaman standalone). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner.

## 1. Identitas

- Nama situs: SyncHarbor Studio
- URL: https://syncharborstudio.example
- Jenis: situs company profile / landing page layanan — sales automations untuk law firm, satu homepage panjang (nav berupa anchor internal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner.

## 2. Struktur

- Preloader layar penuh, lalu hero, lalu header mengecil saat scroll.
- Section: The Problem, Solutions, What you actually get back, Process (pinned), What we actually build, CTA akhir, footer.
- Tidak ada halaman kedua standalone — item nav adalah anchor; "Work" scroll ke "What we actually build"; "Book a call" adalah link eksternal HubSpot.
- Urutan halaman: preloader — hero — The Problem — Solutions — What you actually get back — Process — What we actually build — CTA akhir — footer.

## 3. Warna

- Background hitam dan cokelat gelap, helai dan aksen oranye terbakar / merah.
- Teks putih, pink dusty untuk baris kedua beberapa heading, teks pucat pinkish untuk label kecil.
- Kubus abu-abu, titik merah, garis vertikal pucat.
- Section "What you actually get back" di background oranye terbakar / merah solid.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading memakai huruf sans-serif polos ringan dan besar.
- Body, nav, dan label memakai huruf sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh dengan logo kiri atas, nav kanan atas, H1 kiri tengah, teks kecil kiri bawah, email kanan bawah.
- Saat scroll, header mengecil menjadi logo kiri, hamburger tengah, dan "Book a call" kanan.
- Section memakai label kotak kecil di atas heading besar dua baris.
- Process adalah urutan pinned panjang yang maju langkah demi langkah saat scroll.
- Footer cokelat gelap / hitam multi-kolom.

## 6. Komponen

- Preloader: layar penuh hitam di atas memudar ke oranye terbakar / merah di bawah, kubus 3D abu-abu kecil dengan "B" di tengah, garis crosshair tipis pucat dengan panah kecil memancar darinya, persentase di kiri bawah.
- Header hero: logo putih "SyncHarbor Studio®" dengan mark diamond/kubus kecil kiri atas; nav kanan atas "Home*,", "Solutions,", "Process,", "Work," — "Home" putih dan tebal dengan asterisk, lainnya abu-abu pucat — dan paling kanan "Book a call ↗" putih bergaris bawah.
- Header saat scroll: logo kiri, hamburger (dua garis horizontal) tengah, "Book a call" kanan — nav penuh tersembunyi di balik hamburger saat scroll.
- Kursor custom: lingkaran biru pucat / putih besar mengikuti pointer dan menutupi teks di bawahnya.
- Solutions: lima baris, baris yang terlihat highlight (abu-abu lebih terang, teks terang), baris lain redup.
- Process: 5 langkah pinned, muncul satu demi satu saat scroll; garis vertikal pucat naik dari bawah layar seperti bar chart selama urutan ini.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Preloader: persentase di kiri bawah "051%" di load pertama, lalu "092%", dan saat reload "063%", "093%", "098%"; kubus dengan "B".
- Hero label: "Less Admin, More Closing"
- H1: "Sales Automations" / "for busy law firms"
- Hero kiri bawah: "Law firms are converting more clients and / reducing administrative workload with / automations and systems integrations."
- Hero kanan bawah: "hello@syncharborstudio.example"
- Nav: "Home*," / "Solutions," / "Process," / "Work," / "Book a call ↗"
- The Problem: label "The Problem", heading "The gap between an enquiry" / "and a signed client" — "01 / Same input, three systems / Every enquiry is typed into a CRM, a practice management system and AML checks." dengan diagram tiga kubus 3D abu-abu berlabel "CRM", "PMS", "AML", titik merah dan label "No sync", plus ilustrasi form kecil "First&last Name", "Email", "Phone" — "02 / Follow-up depends on memory / If a fee earner is busy, in court or on holiday, the enquiry waits. No chase, no reminder, no conversion." — "03 / Too much admin, not enough law / Fee earners spend their days chasing documents, updating spreadsheets and answering the same questions."
- Solutions: label "Solutions", heading "One system. Doing" / "the selling for you." — node diagram "CRM", "Practice management", "Document management", "Email & calendar" — baris: "01 / Enquiry capture / Every call, form and email becomes a structured enquiry. No retyping, no lost leads." — "02 / Qualification / Enquiries are scored and sorted before anyone touches them. The best ones come first." — "03 / Instant follow-up / Replies, reminders and document requests go out the moment an enquiry lands." — "04 / Client onboarding / AML, documents and engagement letters handled before the first meeting." — "05 / Matter handover / A clean, complete file lands in your practice system. No loose ends."
- What you actually get back: heading "What you" / "actually get back" — "More time / Hours each week go back to fee earners. Less admin, more billable work." — "More matters / Enquiries that would have gone cold become signed clients." — "More control / Every enquiry, follow-up and document tracked in one place." — "More certainty / A repeatable system that works whether someone is in the office or not."
- Process: label "Process", heading "From call to" / "running system" — "01 / Discovery Call / We map how your firm actually works." — "02 / Design / You see exactly what will be built before we build it." — "03 / Build / Your system is built, tested and connected to your tools." — "04 / The Handover / Your team is trained, and the system goes live." — "05 / Ongoing Support / We keep it running, improving and adapting."
- What we actually build: heading "What we" / "actually build" — "Built around you / No generic templates. We map how your firm actually works, then build automations around it not around a template that almost fits." (expanded saat terlihat) — "Your CRM, actually working" — "Sales that converts" — "Yours, forever"
- CTA akhir: "Stop giving enquiries" / "away to competing law firms" dengan "Book a call* ↗" di tengah.
- Footer: logo "SyncHarbor Studio®", "Sales Automations" / "for busy law firms", "Book a call", kolom "Navigation — Home*, Solutions*, Process*, Work*", "Social — Linkedin*, Clutch*, X*", "Legal — Privacy Policy*, Terms & Conditions*, Cookie Policy*", baris bawah "© 2026 SyncHarbor Studio. All Rights Reserved." dengan "Back to top".

## 8. Animasi

- Preloader: persentase menghitung naik; load pertama mencapai homepage setelah sekitar 13 detik; reload sekitar 28 detik dan tampak macet dekat "098%" sebelum hero muncul.
- Scroll: section fade-in saat memasuki tampilan.
- Solutions: baris highlight satu demi satu saat scroll.
- Process: section pinned, maju langkah demi langkah saat halaman di-scroll; garis vertikal pucat naik dari bawah layar seperti bar chart.
- Hover "Solutions": kata menjadi bergaris bawah dan asterisk pindah ke sana, tampil sebagai "Solutions,*" (sebelumnya hanya "Home" yang membawa asterisk).
- Hover "Book a call": lingkaran kursor duduk di atas kata "call", underline tetap, dan asterisk kembali ke "Home".
- Custom cursor: lingkaran mengikuti pointer.
- Header collapse ke hamburger saat scroll.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 2, 3, 5, dan 8 di §8A.

### 8A. Daftar per-animasi

1. Load — homepage — preloader persentase menghitung naik — BELUM — tidak tercatat — Persentase terlihat (051%, 092%, 063%, 093%, 098%), tapi tidak ada durasi terukur untuk hitungannya
2. Scroll — homepage — section fade-in saat memasuki tampilan — Terverifikasi — opacity 0,7 detik cubic-bezier(.22,1,.36,1) — Kartu section `.problem .pcard`: transition opacity .7s cubic-bezier(.22,1,.36,1)
3. Scroll — Solutions — rows highlight satu-satu — Terverifikasi — opacity 0,6 detik cubic-bezier(.22,1,.36,1) — Baris `.srow` opacity .5 → 1 saat `.is-active`, highlight `:before` durasi/easing yang sama
4. Scroll — Process — pinned maju langkah demi langkah — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: `position: sticky` / `pinned` = 0 kemunculan di seluruh CSS; kandidat terdekat adalah akordeon langkah (flex-grow .8s) — tapi itu akordeon klik, bukan pinned-scroll
5. Scroll — Process — garis vertikal naik seperti bar chart — Terverifikasi — top/bottom 1,4 detik cubic-bezier(.65,0,.35,1) — Garis vertikal hero `.hero__axis--v`: transition top 1,4s dan bottom 1,4s cubic-bezier(.65,0,.35,1); catatan: elemennya adalah sumbu vertikal hero, bukan grafik batang literal; tidak ada elemen "bar chart" lain di CSS/HTML
6. Hover — nav — Solutions underline + asterisk pindah — BELUM — tidak tercatat — Underline + asterisk pindah, tanpa durasi
7. Hover — nav — Book a call — BELUM — tidak tercatat — Kursor di atas kata "call", underline tetap, asterisk kembali ke "Home", tanpa durasi
8. Pointer — homepage — custom cursor lingkaran mengikuti pointer — Terverifikasi — transform 0,35 detik cubic-bezier(.22,1,.36,1) — `.cursor__dot` 10px, border-radius 50%, transition transform .35s cubic-bezier(.22,1,.36,1); scale 3.2 saat `.is-link`
9. Scroll — header — header collapse ke hamburger — BELUM — tidak tercatat — Header sticky, nav penuh tersembunyi di balik hamburger saat scroll, tanpa durasi

Terverifikasi: 5 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- TIDAK ada halaman kedua standalone. Item nav utama adalah anchor, bukan halaman terpisah — klik "Work" tidak bernavigasi dan malah scroll dalam halaman yang sama ke section "What we actually build".
- Link "Book a call" eksternal dan tidak dibuka isinya; URL-nya https://syncharborstudio.example (dicatat saja, lihat §11).
- Satu-satunya halaman internal lain adalah halaman legal footer, yang tidak dibuka.
- Di build, nav "Home", "Solutions", "Process", "Work" adalah anchor ke section di halaman yang sama; "Book a call" adalah tautan eksternal yang didokumentasikan saja.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Preloader lambat: load pertama mencapai homepage setelah sekitar 13 detik; reload memakan total sekitar 28 detik dan tampak macet dekat "098%" sebelum hero muncul. Preloader di build menampilkan persentase awal yang teramati "051%" dan hilang saat halaman siap; waktu tunggu asli 13 detik / ~28 detik TIDAK direplika sebagai waktu tunggu di build.
- TIDAK ada halaman kedua standalone (nav = anchor; "Book a call" eksternal HubSpot — dokumentasi saja, lihat §9).
- Custom cursor lingkaran dibangun di build sebagai efek kursor yang mengikuti pointer.
- Process pinned 5 langkah — dibangun sebagai section pinned yang maju langkah demi langkah saat scroll.
- Solutions rows highlight satu-satu — dibangun dengan baris aktif yang berganti saat scroll.
- Footer asterisk verbatim: Home*, Solutions*, Process*, Work*, Linkedin*, Clutch*, X*, Privacy Policy*, Terms & Conditions*, Cookie Policy*.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Isi link "Book a call" eksternal (HubSpot) — tidak dibuka dan tidak dibangun, hanya URL-nya dicatat di §9/§11.
- Halaman legal footer (Privacy Policy, Terms & Conditions, Cookie Policy) — tidak dibuka, hanya nama link-nya di footer.
- Indikator scroll kanan hero hanya sebagian terlihat — dibangun sebagai indikator kecil di tepi kanan, tanpa teks tambahan.
- Body kartu dan baris terpotong di tepi viewport saat scroll — bagian yang terpotong tidak dilengkapi.
- Baris bawah footer di bawah fold sampai scroll terakhir — dibangun di footer, tanpa tambahan.
- Tidak ada cookie banner — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 87.558 byte. Judul: "SyncHarbor Studio — Sales Automations for busy law firms".

- CSS (1 file, total 55.368 karakter): `/bundle/PageTex.Cxa4B1DC.css` 55.368 byte. Inline `<style>`: 2 blok.
- Durasi / easing terukur (CSS, 41 aturan unik):
  - `.problem .pcard` — `transition: opacity .7s cubic-bezier(.22,1,.36,1)`; `.is-dim` opacity .35
  - `.srow` — `transition: opacity .6s cubic-bezier(.22,1,.36,1)` (opacity dasar .5); `.srow:before` (highlight gradient SVG) — `transition: opacity .6s cubic-bezier(.22,1,.36,1)`; `.srow.is-active` opacity 1 + `:before`/`.pcard__corner` opacity 1; `.srow .pcard__corner` — `transition: opacity .4s ease`; `.srow__cta` — `opacity .4s ease` / `.6s cubic-bezier(.22,1,.36,1)`
  - `.hero__axis--v` (garis vertikal) — `transition: top 1.4s cubic-bezier(.65,0,.35,1), bottom 1.4s cubic-bezier(.65,0,.35,1)` — didefinisikan di dalam `@media (max-width:1023.98px)`; state akhir `html.axis-full .hero__axis--v{top:74px;bottom:0}`. Garis: `width:1px`, `background: var(--fg-primary)`, `transform-origin: 50% calc(50% + 10px)`.
  - `.cursor` — `transition: opacity .3s ease`; `.cursor__dot` — `width:10px;height:10px;border-radius:50%;background:#fff;transition: transform .35s cubic-bezier(.22,1,.36,1)`; `.cursor.is-link .cursor__dot{transform: scale(3.2)}`; `.has-cursor, .has-cursor *{cursor:none!important}`; `mix-blend-mode: difference`
  - Menu/nav: `.menu` `transform .7s cubic-bezier(.22,1,.36,1)`; `.menu.is-open>:nth-child(n)` delay stagger `.12s/.17s/.22s/.27s/.32s`; `.nav__item:after` `transform .45s cubic-bezier(.65,0,.35,1)`; `.site-header` `border-color .5s ease`
  - Akordeon build: `.bacc__item` — `transition: flex-grow .8s cubic-bezier(.65,0,.35,1)`; `.is-open{flex-grow:1}`; `.bacc__text` — `transition: opacity .7s ease .35s, transform .7s cubic-bezier(.22,1,.36,1) .35s`
  - Kubus/demo: `.pd__cube img, .sd__cube img, .bill__cube svg, .a2-ai>img, .a3-client-red, #decoration__cube .cube-inner` — `transition: scale .5s cubic-bezier(.34,1.56,.64,1)`; filter `.35s ease`
  - Keyframes: **TIDAK ADA** (`@keyframes` = 0). Semua animasi via transition + JS.
- Font: Inter Variable (`Inter-Variable.C2S99t-D.woff2`, weight 100–900) sebagai `--font: "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`; aksen `"IBM Plex Sans",var(--font)` (`IBMPlexSans-Medium.BFLYOLbL.woff2`).
- Warna token: `--bg-base: #1a0805`, `--fg-primary: #f2e3e0`, `--fg-warm: #ecc0b7`, `--fg-secondary: #eee`; aksen `#f33809`, `#ff1400`, `#ff3c00` (+ varian alpha `#ff3c0013`, `#ff3c0065`); gelap `#0c0302`, `#0d0d0d`, `#090301`, `#1a0805`, `#140e0d`; `#bf8276` ×4.
- Breakpoint: 720px ×18, 1023px ×6, 1023.98px ×4, 1199px ×4, 1100px ×1, 999px ×1. Radius: `50%` ×3, `9.305px` ×1. Font-size: 16px ×12, 14px ×9, 12px ×5, 46px ×5, 40px ×4, 32px ×4, 50px ×4, 24px ×4, 86px ×1, 76px ×2, 56px ×2, 54px ×2.
- HTML: H1 `class="hero__title"`, teks "Sales Automations for busy law firms". Container: `build__container`, `cta__container`, `problem__container`, `results__container`, `solutions__container` (bukan max-w/grid-cols Tailwind). Inline style transition: tidak ada. `data-*`: `data-hero`, `data-i`, `data-s`.
- CATATAN PEMETAAN §8A:
  - r2 (scroll section fade-in) — TERPETAKAN. `.problem .pcard` — `transition: opacity .7s cubic-bezier(.22,1,.36,1)` (fade-in kartu section saat scroll; `.is-dim` opacity .35).
  - r3 (Solutions rows highlight satu-satu) — TERPETAKAN. `.srow` (baris Solutions, `<article class="srow is-active">` di `.sol__rows`) — opacity .5 → 1 saat `.is-active`, `transition: opacity .6s cubic-bezier(.22,1,.36,1)`; highlight `:before` (gradient SVG) opacity 0 → 1 dengan durasi/easing yang sama **.6s cubic-bezier(.22,1,.36,1)**; sudut `.pcard__corner` `.4s ease`.
  - r4 (Process pinned maju langkah demi langkah) — KANDIDAT (bukan TERPETAKAN). `position: sticky` / `pinned` = **0 kemunculan** di seluruh CSS; tidak ada section "process" (nav `#process` mengarah ke `<section class="results" id="process">`). Kandidat terdekat adalah akordeon langkah `.bacc` (section Build): `.bacc__item` `flex-grow .8s cubic-bezier(.65,0,.35,1)` + `.bacc__text` `.7s ease/.7s cubic-bezier(.22,1,.36,1)` dengan delay `.35s` — tapi ini akordeon klik, bukan pinned-scroll.
  - r5 (garis vertikal naik seperti bar chart) — TERPETAKAN (dengan catatan elemen). `.hero__axis--v` — garis vertikal 1px di hero yang memanjang: `transition: top 1.4s cubic-bezier(.65,0,.35,1), bottom 1.4s cubic-bezier(.65,0,.35,1)`. Catatan: elemennya adalah sumbu vertikal hero (bukan grafik batang literal); tidak ada elemen "bar chart" lain di CSS/HTML.
  - r8 (custom cursor lingkaran mengikuti pointer) — TERPETAKAN. `.cursor__dot` 10px, `border-radius: 50%`, `background: #fff`, `mix-blend-mode: difference`, `transition: transform .35s cubic-bezier(.22,1,.36,1)`; scale 3.2 saat `.is-link`; `.cursor` opacity `.3s ease`; `cursor:none!important` pada `.has-cursor`.
