# Final Replica Prompt 1:1 — Monolith Atelier East (Kuryłowicz + Architekci)

- **URL:** https://monolithateliereast.example (https://monolithateliereast.example)
- **SITE TYPE:** Architecture studio site — project portfolio + studio news
- **Observation date:** 28 Nov 2026, ~02:28–02:36 +03 (Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 57 inspection report (laporan-inspeksi-batch-57-dps.md) + replika-apaka-com-pl-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Monolith Atelier East (Kuryłowicz + Architekci) at https://monolithateliereast.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. The cut-off fifth news card ("Światowy Festiwal Archi… 2019") stays uncompleted; "Copyright 2025 Monolith Atelier East" stays as observed.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("+48 22 616 37 98", "03-908 Warszawa", "lipiec 2025", "Copyright 2025 Monolith Atelier East").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie modal — do not add one. The footer line "Strona używa cookies." is footer copy recorded in §12 — do not build it as a banner.
5. DO NOT CHANGE THE INTERACTION MODEL. The hero fades in on load; project images fade in on scroll; hovering a project tile or a news card shows no visible change; the magnifier icon and the "ZOBACZ WIĘCEJ" button were not clicked during observation, so keep them inert.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second "O nas" studio view in the same file. No login flow, no form submission, no purchase. Only the "O nas" page was observed — do not build the other studio sub-pages (Zespół, Nagrody, Nowości, Fundacja, Praca).
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The verified animations are: the hero fade-in on load and the project-image fade-in on scroll. The loading mark is BELUM TERAMATI (a loading indicator, not a §8A animation) — do not animate it.
10. DO NOT REPLACE PHOTOS CARELESSLY. Project photographs and the hero photograph are labelled placeholders, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed or measured in terminal and mapped to the animation; otherwise write "tidak tercatat" — do not invent milliseconds. In this site only the scroll fade-in has a measured duration: 0.8s cubic-bezier(.39,.575,.565,1). The loader's 1s infinite is loading, NOT a §8A duration; the curtain's .51s is a page transition, NOT the hero fade.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The fifth news card stays cut off; the O nas body paragraphs and team/awards sections stay unrecorded; the magnifier and "ZOBACZ WIĘCEJ" click behaviour stays unrecorded.
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.
16. The fifth news card ("Światowy Festiwal Archi… 2019") is recorded in §12 only — do not complete its title and do not build it as a full card.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Monolith Atelier East (Kuryłowicz + Architekci)

- **URL:** https://monolithateliereast.example (https://monolithateliereast.example)
- **JENIS SITUS:** Situs studio arsitektur — portofolio proyek + berita studio
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:36 +03 (Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 57 (laporan-inspeksi-batch-57-dps.md) — bagian Site 4 (No. 484)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Monolith Atelier East (Kuryłowicz + Architekci)
- URL: https://monolithateliereast.example (https://monolithateliereast.example)
- Jenis situs: Situs studio arsitektur — portofolio proyek dan berita studio
- Tanggal observasi: 28 Nov 2026
- Judul tab: tidak tercatat di laporan
- Kedua load berhasil; tidak ada error; tidak ada form yang diisi; tidak ada login yang dicoba.

## 2. PETA SITUS

- Homepage: https://monolithateliereast.example
- Halaman kedua yang dibuka: Studio / O nas — https://monolithateliereast.example (teks kunci dicatat di §7.6)
- Navigasi header: "Kuryłowicz + Architekci" (logo), "Projekty", "Studio", "Kontakt", "English" (abu-abu), ikon kaca pembesar.
- Tidak ada halaman lain yang dibuka saat observasi.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem pucat (pale cream) di seluruh homepage.
- Teks dan header hitam.
- Foto hero: gedung universitas kaca saat senja dengan lantai dasar menyala kuning.
- Tombol "ZOBACZ WIĘCEJ": pil hitam dengan teks putih.
- Footer: hitam dengan teks putih.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero besar, bergaya sans.
- Judul proyek dan judul berita bergaya sans, ukuran sedang.
- Teks isi dan footer lebih kecil, bergaya sans.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header atas: "Kuryłowicz + Architekci" di kiri, navigasi "Projekty / Studio / Kontakt / English" dan ikon kaca pembesar di kanan.
- Hero: foto full-screen gedung universitas saat senja, headline, caption, dan tombol pil hitam "ZOBACZ WIĘCEJ".
- Grid proyek: dua kolom, 6 proyek, masing-masing foto + nama klien / nama proyek / kategori.
- Carousel berita "Nowości": kartu-kartu berita horizontal, masing-masing judul + tanggal.
- Footer hitam dengan empat kolom (PROJEKTY / STUDIO / NOWOŚCI / KONTAKT) dan "Copyright 2025 Monolith Atelier East".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan observasi browser (nilai terukur terminal ada di section INSPEKSI TERMINAL pada prompt.md).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://monolithateliereast.example)
1. Header — "Kuryłowicz + Architekci", "Projekty", "Studio", "Kontakt", "English", ikon kaca pembesar
2. Hero — foto gedung universitas saat senja, "Tworzymy architekturę kontekstów", caption, tombol "ZOBACZ WIĘCEJ"
3. Grid proyek — 6 proyek (dua kolom)
4. Carousel berita "Nowości" — 4 kartu berita teramati penuh
5. Footer hitam — PROJEKTY / STUDIO / NOWOŚCI / KONTAKT, "Copyright 2025 Monolith Atelier East"

### Halaman kedua — Studio / O nas (https://monolithateliereast.example)
- Sub-navigasi "O nas / Zespół / Nagrody / Nowości / Fundacja / Praca", heading "O nas", foto gedung kantor dengan caption "Otwarcie siedziby K&A / 1998", teks pembuka (lihat §7.6).

## 7. PER SECTION

### 7.1 Header
- Logo: "Kuryłowicz + Architekci" di kiri atas.
- Navigasi: "Projekty", "Studio", "Kontakt", "English" (warna abu-abu).
- Ikon kaca pembesar di kanan atas.
- Perilaku klik ikon kaca pembesar tidak teramati (tidak diklik saat observasi).

### 7.2 Hero
- Foto: gedung universitas kaca saat senja dengan lantai dasar menyala kuning.
- Headline: "Tworzymy architekturę kontekstów".
- Caption: "Uniwersytet Warszawski / Wydział Lingwistyki Stosowanej i Neofilologii".
- Tombol pil hitam: "ZOBACZ WIĘCEJ".
- Perilaku klik tombol "ZOBACZ WIĘCEJ" tidak teramati (tidak diklik saat observasi).
- Saat load: layar pucat dengan tanda loading hitam kecil beranimasi di tengah, lalu hero fade-in (lihat §8A).

### 7.3 Grid proyek — 6 proyek
Proyek dalam urutan tampil, masing-masing nama klien / nama proyek / kategori:

| No. | Klien | Proyek | Kategori |
| --- | --- | --- | --- |
| 1 | Echo Investment | Q22 | Biurowe, Wybrane |
| 2 | Miasto Wrocław | Narodowe Forum Muzyki | Konkursowe, Publiczne |
| 3 | BUDLEX | Apartamenty Naturia | Mieszkalne |
| 4 | Komisja Europejska | Project Loi 130 | Biurowe, Konkursowe, Publiczne, Wybrane |
| 5 | Marvipol | Prosta Tower | Biurowe, Wybrane |
| 6 | Wolf Immobilien Polen | Wolf Bracka | Handlowe, Wybrane |

- Setiap proyek memakai foto sebagai gambar utama (foto tidak dideskripsikan satu per satu di laporan).
- Hover pada tile proyek (2×): tidak ada perubahan yang terlihat di screenshot.
- Gambar proyek fade-in saat memasuki viewport ketika di-scroll (lihat §8A).

### 7.4 Carousel berita "Nowości" — 4 kartu teramati penuh
Kartu dalam urutan tampil, masing-masing judul + tanggal:

| No. | Judul | Tanggal |
| --- | --- | --- |
| 1 | Stegny - III nagroda w konkursie | lipiec 2025 |
| 2 | Polski Herkules 20-lecia Polski w Unii Europejskiej! | marzec 2025 |
| 3 | Honorowa Nagroda SARP 2021 | październik 2021 |
| 4 | Mieszkanie Plus w Katowicach z pozwoleniem na budowę | lipiec 2021 |

- Kartu berita kelima terpotong di tepi kanan ("Światowy Festiwal Archi… 2019", grudzień 2019) — tidak teramati penuh, dicatat di §12 saja, jangan dilengkapi.
- Hover pada kartu berita (2×): tidak ada perubahan yang terlihat di screenshot.

### 7.5 Footer (hitam)
- Kolom PROJEKTY: "wybrane", "biurowe", "domy", "edukacja", "handlowe", "hotele", "infrastruktura", "konkursowe", "mieszkalne", "przemysłowe", "publiczne", "sport", "urbanistyka", "wszystkie".
- Kolom STUDIO: "o nas", "zespół", "nagrody", "praca", "fundacja".
- Kolom NOWOŚCI: "publikacje", "aktualności", "facebook", "instagram", "linkedIn".
- Kolom KONTAKT — Warszawa: "hello@monolithateliereast.example", "ul. Berezyńska 25", "03-908 Warszawa", "Tel. +48 22 616 37 98", "Fax +48 22 616 37 99".
- Kolom KONTAKT — Wrocław: "hello@monolithateliereast.example", "ul. Madalińskiego 17/36", "50-443 Wrocław", "Tel. +48 667 232 475".
- "Copyright 2025 Monolith Atelier East".
- Baris "Strona używa cookies." hanya muncul di footer — itu copy halaman, bukan banner; dicatat di §12, bukan dibangun sebagai banner.

### 7.6 Halaman kedua — Studio / O nas
- Sub-navigasi: "O nas", "Zespół", "Nagrody", "Nowości", "Fundacja", "Praca".
- Heading: "O nas".
- Foto gedung kantor dengan caption: "Otwarcie siedziby K&A / 1998".
- Teks pembuka: "Architektura jest dyscypliną angażującą wiedzę, wyobraźnię, fantazję, światopogląd ludzi, którzy ją tworzą."
- Halaman pertama menampilkan hanya header dan loading bar sebelum konten ter-render.
- Paragraf isi dan section tim/penghargaan di bawah fold tidak terbaca di screenshot dan dicatat di §12.

## 8. KOMPONEN & INTERAKSI

- Loading mark: layar pucat dengan tanda loading hitam kecil beranimasi di tengah sebelum hero tampil (juga di halaman Studio: hanya header dan loading bar sebelum render).
- Hero fade-in saat load: foto hero dan headline muncul dari layar pucat.
- Scroll: gambar proyek fade-in saat memasuki viewport.
- Hover tile proyek dan kartu berita (2× masing-masing): tidak ada perubahan yang terlihat.
- Ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ": tidak diklik saat observasi; perilakunya tidak teramati.
- Tidak ada cookie modal dan tidak ada age gate yang teramati.
- Tidak ada form yang diisi; tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Loading mark — bar hitam beranimasi di tengah layar pucat saat load | Page load — tengah layar | BELUM TERAMATI | tidak tercatat |
| 2 | Hero fade-in — foto hero dan headline muncul dari layar pucat saat load | Page load — hero | Terverifikasi | tidak tercatat |
| 3 | Gambar proyek fade-in saat memasuki viewport ketika di-scroll | Scroll — grid proyek | Terverifikasi | 0.8s cubic-bezier(.39,.575,.565,1) |

Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

- Load → layar pucat dengan tanda loading hitam kecil di tengah → hero fade-in ("Tworzymy architekturę kontekstów" + caption + "ZOBACZ WIĘCEJ") → scroll ke bawah: grid 6 proyek (gambar fade-in saat memasuki viewport) → carousel berita "Nowości" (4 kartu) → footer hitam.
- Klik "Studio": halaman O nas (sub-navigasi "O nas / Zespół / Nagrody / Nowości / Fundacja / Praca", heading "O nas", foto "Otwarcie siedziby K&A / 1998", teks pembuka).
- Hover tile proyek dan kartu berita: tidak ada perubahan yang terlihat.
- Ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ": tidak diklik saat observasi.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; ukuran viewport tidak tercatat di laporan; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie modal dan tidak ada age gate yang teramati.
- Tidak ada headline lain di hero selain "Tworzymy architekturę kontekstów".
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Nilai stand-in di build (diungkap di sini dan di laporan-beda; §8A tetap "tidak tercatat" untuk yang bersangkutan): hero fade-in di build memakai durasi placeholder 1s (durasi asli tidak tercatat — terminal tidak punya aturan fade khusus hero; curtain .51s adalah transisi halaman, bukan fade hero). Fade-in scroll di build memakai nilai terukur terminal 0.8s cubic-bezier(.39,.575,.565,1).

## 12. YANG BELUM PASTI

- Kartu berita kelima terpotong di tepi kanan ("Światowy Festiwal Archi… 2019", grudzień 2019) — judul tidak teramati penuh; jangan dilengkapi.
- Baris footer "Strona używa cookies." — copy footer, bukan banner cookie; jangan dibangun sebagai banner.
- Paragraf isi dan section tim/penghargaan halaman O nas di bawah fold — tidak terbaca di screenshot.
- Foto masing-masing proyek tidak dideskripsikan satu per satu di laporan.
- Perilaku klik ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ" — tidak diuji saat observasi; jangan ditebak.
- Durasi / easing hero fade-in: tidak tercatat (tidak ada aturan fade khusus hero di CSS terminal).
- Loading mark (bar hitam 1s infinite di terminal) adalah indikator loading, BUKAN animasi §8A — durasinya tidak diisi ke §8A.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan observasi browser (nilai terukur terminal ada di section INSPEKSI TERMINAL pada prompt.md).
- Kontradiksi internal: tidak ada yang tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://monolithateliereast.example — dicek terminal 28 Nov 2026 ~02:48–02:55 Makkah, homepage HTTP 200, 1.022.754 byte (mayoritas inline JSON data ~1.015.907 byte di dalam `<script>` inline; 0 `<style>`, 0 atribut `style=`).
- CSS: `/dist/assets/css/style.css?v1750948119026` — 84.732 byte. JS utama: `/dist/assets/js/site.js?v1750948119527` — 235.947 byte (plus `modernizr.js`).
- Easing: `cubic-bezier(.165,.84,.44,1)` (utama), `cubic-bezier(.39,.575,.565,1)`, `cubic-bezier(.15,.8,.3,1.2)`, `cubic-bezier(.55,.085,.68,.53)`, `linear`.
- Keyframes: `loader` (scaleX 0 → 1 di 50% → 0), `animation__arrow`, `animation__arrowHead`.
- Loading mark (§8A baris 1, BELUM — indikator loading, BUKAN animasi §8A): `.loader-cover i` — 3 bar hitam `60px × 5px`, `animation: loader; animation-duration: 1s; animation-iteration-count: infinite`; bar ke-2 `animation-delay: -.33s`, bar ke-3 `-.66s`. `.loader-cover .loader`: `transition: transform .4s cubic-bezier(.165,.84,.44,1), width 0s linear`; saat `.loader-cover--showing`: `width: 60px`. JS: class `loader-cover--showing` ditambahkan setelah `setTimeout 50ms`, dihapus setelah `setTimeout 51ms` saat hide. Durasi 1s ini TIDAK diisi ke §8A.
- Curtain (transisi antar halaman, BUKAN fade hero): `.curtain` — `transition: transform .51s cubic-bezier(.55,.085,.68,.53), opacity .9s`; JS menambahkan `curtain--show` setelah `50ms`; elemen curtain dihapus dari DOM setelah `1000ms`.
- Hero fade-in (§8A baris 2, Terverifikasi): tidak ada aturan fade khusus hero di CSS; hero masuk via curtain di atas + transisi opacity umum `.4s`–`.8s` — durasi tidak tercatat.
- Fade-in gambar proyek saat scroll (§8A baris 3, Terverifikasi): `.js-scroll--fade` (opacity 0) → `.is-in-view` / `.is-past-bottom`: `transition: opacity .8s cubic-bezier(.39,.575,.565,1) 0s`. Varian slide: `.js-scroll--slide .js-scroll__animate` (translate3d(0,10px,0), opacity 0) → is-in-view: `transition: transform .8s cubic-bezier(.165,.84,.44,1), opacity 1s cubic-bezier(.39,.575,.565,1) 0s`; delay bertingkat `.1s`–`.5s`.
- Transisi umum lain: `all .4s cubic-bezier(.165,.84,.44,1)`; `all .4s/.6s cubic-bezier(.39,.575,.565,1)`; `opacity .3s/.4s/.5s`; `background .3s/.4s/.6s/.8s`; `border-color .3s/.4s/.6s`; `color .6s`; `height .4s`; `transform .3s cubic-bezier(.15,.8,.3,1.2)`; `opacity .4s, transform 1.4s`.
- Font: `DenimINKWD` + `switzer` — stack utama `'DenimINKWD', 'switzer', 'Helvetica', 'Arial', sans-serif`; 3 `@font-face`.
- Warna token: `#000` (56×), `#fff` (53×), `#bfbfbf` (20× — abu garis/hover), `#f0f0e6` (12× — krem latar), `#424242`, `#333`, `#09f` (1×).
- Breakpoint: `350px`, `700px`/`701px`, `1023px`/`1024px`/`1025px`, `1120px`, `1280px`, `1600px`, `1800px`; plus `@media screen and (max-height:400px) and (max-width:700px)`.
- Border-radius: `0`, `15px`, `50%`, `100%`.
- Ukuran teks: body `16px`; `.page .paragraph h1–h4`: `22px/28px`; `.works__header--filter h1`: `30px/40px` (mobile `22px/26px`); ukuran lain `10px`, `12px`, `13px`, `14px`, `18px`, `24px`, `32px`, `100%`.
- H1 / container / grid: homepage tidak punya `<h1>` di HTML mentah (0 buah) — headline hero "Tworzymy architekturę kontekstów" dirender JS dari JSON inline (`data-view="home"`, `hero.image` 1200×800). Ukuran font headline hero tidak tercatat di CSS (class hero memakai `.claim` untuk posisi, bukan ukuran H1). Container: tidak ada class `.container`; wadah utama adalah `.grid` — `max-width: 1800px; padding: 0 60px; margin: 0 auto` (mobile `padding: 0 40px`, lalu `0`); 12 kolom `.grid__1`–`.grid__12` (`8.33333%`–`100%`), gutter `20px` kiri-kanan (mobile `25px`), padding-bottom `40px` (mobile `37.5px`); `.grid__space--05`–`--12` = padding-top `20px`–`480px` (kelipatan 40px).
- Inline style (homepage): 0 atribut `style=`; data hero/konten ada di JSON inline dalam `<script>`.
- Yang BELUM TERAMATI / tidak tercatat: durasi hero fade-in; loader 1s = loading bukan §8A; curtain .51s = transisi halaman bukan fade hero.
