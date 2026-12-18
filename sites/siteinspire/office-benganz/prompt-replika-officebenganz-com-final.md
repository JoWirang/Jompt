# Spesifikasi Replika 1:1 — Elena Vance 73

- **URL:** https://elenavance73.example
- **JENIS SITUS:** Studio desain / creative direction (portofolio proyek: editorial, produk, kampanye, spasial, identitas visual)
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah (tugas browser 13:26–13:58, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs portofolio studio: header putih dengan logo, judul besar, dan tag filter; slideshow hero lebar penuh; lalu grid proyek yang sangat panjang; footer pita biru pucat.
- Foto hero di load 1 berupa placeholder abu-abu terang (0 decoded images); foto baru dimuat di load 2 (lihat §11).
- Slideshow hero berputar dan loop antar screenshot — satu-satunya baris §8A Terverifikasi di batch ini untuk situs ini, dengan fill terminal (lihat §8A r1).
- "WORK" dan "INFO" TIDAK terlihat di atas — keduanya hanya muncul di header compact sticky setelah scroll (lihat §4 dan §11).
- §8A parent: 1/3 — r1 slideshow hero Terverifikasi; r2 sticky header BELUM; r3 hover tag BELUM.

## 2. Struktur

- Banyak halaman (homepage + halaman INFO; halaman proyek individual tidak dibuka satu per satu — perilakunya BELUM TERAMATI).
- Halaman utama: homepage (https://elenavance73.example)
- Halaman kedua: INFO (https://elenavance73.example) — hanya bagian atas yang tertangkap (halaman tidak di-scroll), dibangun sebagai view atas di replika (lihat §9 dan §11).
- Urutan homepage dari atas ke bawah: header (logo + "Images and Objects" + tag filter) → slideshow hero lebar penuh dengan caption kiri bawah → grid proyek yang sangat panjang (baris dua dan tiga kolom) → footer pita biru pucat.

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: putih, hitam, abu-abu terang, biru pucat, dengan foto-foto yang memberi kuning kuat, biru, merah, dan hijau. Tag yang di-hover menjadi biru terang. Header compact sticky memakai pil abu-abu terang (biru terang di screenshot bawah akhir). Halaman INFO memakai hijau limau terang untuk aksen.
- Tipografi: sans polos tebal yang besar untuk judul, nama proyek, dan judul proyek; sans polos kecil abu-abu untuk tag dan caption; sans tebal untuk pil header sticky.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini.

## 4. Header

- Header di paling atas (sebelum scroll) hanya menampilkan: logo lingkaran hitam, judul besar hitam "Images and Objects", dan tag pil abu-abu di bawahnya: "Editorial", "Product", "Campaign", "Spatial", "Creative Direction", "Space", "Strategy", "Visual Identity".
- "WORK" dan "INFO" TIDAK terlihat di atas; keduanya hanya muncul di header compact sticky setelah scroll, sebagai "Elena Vance 73 Ben Ganz" / "WORK" / "INFO" dalam pil abu-abu terang (pil biru terang di screenshot bawah akhir).
- Di replika: header atas dibangun apa adanya (logo + "Images and Objects" + tag) dan header compact sticky dibangun sebagai bar yang muncul setelah scroll (lihat §11).
- Hover pada tag "Editorial" dan "Product", lalu "Editorial" dan "Campaign": pil tag yang di-hover berubah dari abu-abu terang menjadi biru terang; tag lain tetap abu-abu (§8A r3 BELUM — instant swap).
- Hover "WORK" / "INFO" di paling atas tidak dimungkinkan — tautan itu tidak terlihat di sana (percobaan hover pertama melaporkan "not_visible").

## 5. Hero

- Slideshow hero lebar penuh, dengan caption di kiri bawah.
- Foto hero di load 1: placeholder abu-abu terang (0 decoded images). Di load 2 foto dimuat: lemari kuning, troli krom, dan cangkir biru tergeletak miring menumpahkan kopi cokelat di lantai biru pucat, cangkir membawa logo putih.
- Caption slide berganti dan loop antar screenshot (§8A r1 Terverifikasi): "Bergdorf Goodman" / "USM NYC Midtown Edition Launch" (load pertama) → "PIN–UP HOME x De Sede" / "DS-2011 Harlequin by Ben Ganz" (setelah sekitar 15 detik) → "Anna Uddenberg" / "Premium Economy" → "Homer" / "Plus" → kembali ke "Bergdorf Goodman".
- Di replika slideshow dibangun sebagai slideshow JS asli dengan interval 2 detik (fill §8A r1): 4 slide teramati (Bergdorf Goodman, PIN–UP HOME x De Sede, Anna Uddenberg, Homer) — lihat §8A r1 dan §11. Foto tiap slide memakai blok placeholder berlabel.

## 6. Section demi section

### 6.1 Header + tag filter

- Lihat §4. Tag: "Editorial", "Product", "Campaign", "Spatial", "Creative Direction", "Space", "Strategy", "Visual Identity".

### 6.2 Slideshow hero

- Lihat §5. Interval slide 2 detik, crossfade gambar 0,7 detik, caption 0,5 detik (fill §8A r1, terukur terminal).

### 6.3 Grid proyek (sangat panjang)

- Setiap proyek: foto, nama klien tebal, judul proyek, lalu tag kecil abu-abu. Baris dua dan tiga kolom.
- Proyek yang dikutip (lihat §7 untuk daftar lengkap verbatim): "Homer" / "When A Dog Comes To Stay"; "Cooper Hewitt, Smithsonian Design Museum" / "Making Home — Smithsonian Design Triennial"; "Bergdorf Goodman" / "USM NYC Midtown Edition Launch"; "Homer" / "Plus"; "SAF LLC" / "Drift Vase"; "FKA Twigs" / "Eusexua"; "USM Modular Furniture" / "USM NYC By Ben Ganz Midtown Edition"; "PIN–UP" / "Magazine for Architectural Entertainment"; "USM Modular Furniture" / "USM NYC By Ben Ganz" (merpati di Times Square); "Anna Uddenberg" / "Premium Economy"; "Isolarii" / "Bookseries"; "Laguna~B" / "Y Vase"; "SAF LLC" / "Drop Candleholder"; "PIN–UP HOME x De Sede" / "DS-2011 Harlequin"; "Prada" / "Resort 2020"; "Prada" / "Pre-Fall 2020"; "Shayne Oliver" / "Spring Summer 2019"; "Travis Scott" / "UTOPIA"; "John Lobb" / "Bespoke"; "Worldbuilding: Gaming and Art"; "Collecting Fashion"; "ÉCAL" / "Panconesi" / "Serpentine" / "Museum für Gestaltung" / "Grau" / "Aritzia" / "Ladybug Logomark" / "Visual Identity".
- Di replika: semua proyek yang dikutip dibangun sebagai kartu grid dengan blok placeholder berlabel untuk fotonya.

### 6.4 Footer

- Pita biru pucat dengan logo, "Inquiries: hello@elenavance73.example", "Elena Vance 73 Ben Ganz" / "Soho, New York", "instagram.com/@elenavance73".

## 7. Teks Verbatim

- "Images and Objects"
- "Editorial" / "Product" / "Campaign" / "Spatial" / "Creative Direction" / "Space" / "Strategy" / "Visual Identity"
- "Elena Vance 73 Ben Ganz" / "WORK" / "INFO"
- "Bergdorf Goodman" / "USM NYC Midtown Edition Launch"
- "PIN–UP HOME x De Sede" / "DS-2011 Harlequin by Ben Ganz"
- "Anna Uddenberg" / "Premium Economy"
- "Homer" / "Plus"
- "Homer" / "When A Dog Comes To Stay" / "Product, Campaign, Creative Direction"
- "Cooper Hewitt, Smithsonian Design Museum" / "Making Home — Smithsonian Design Triennial" / "Spatial, Product, Space"
- "Bergdorf Goodman" / "USM NYC Midtown Edition Launch" / "Spatial, Product, Creative Direction"
- "Homer" / "Plus" / "Product, Campaign"
- "SAF LLC" / "Drift Vase" / "Product"
- "FKA Twigs" / "Eusexua" / "Visual Identity, Creative Direction, Product"
- "USM Modular Furniture" / "USM NYC By Ben Ganz Midtown Edition" / "Campaign, Product, Creative Direction"
- "PIN–UP" / "Magazine for Architectural Entertainment" / "Creative Direction, Editorial"
- "USM Modular Furniture" / "USM NYC By Ben Ganz"
- "Anna Uddenberg" / "Premium Economy" / "Campaign, Editorial, Product"
- "Isolarii" / "Bookseries" / "Creative Direction, Visual Identity, Editorial"
- "Laguna~B" / "Y Vase" / "Product"
- "SAF LLC" / "Drop Candleholder" / "Product"
- "PIN–UP HOME x De Sede" / "DS-2011 Harlequin" / "Spatial, Product"
- "Prada" / "Resort 2020" / "Campaign, Creative Direction"
- "Prada" / "Pre-Fall 2020"
- "Shayne Oliver" / "Spring Summer 2019"
- "Travis Scott" / "UTOPIA"
- "John Lobb" / "Bespoke"
- "Worldbuilding: Gaming and Art"
- "Collecting Fashion"
- "ÉCAL" / "Panconesi" / "Serpentine" / "Museum für Gestaltung" / "Grau" / "Aritzia" / "Ladybug Logomark" / "Visual Identity"
- "Inquiries: hello@elenavance73.example" / "Elena Vance 73 Ben Ganz" / "Soho, New York" / "instagram.com/@elenavance73"
- Halaman kedua INFO (§9): "Inquiries:" / "hello@elenavance73.example", "Elena Vance 73 Ben Ganz" / "Soho, New York", "instagram.com/@elenavance73", "Elena Vance 73 Ben Ganz specializes in" / "creative direction," / "branding," / "and product design." / "Founded by Swiss-born designer Ben Ganz, the Elena Vance 73 has collaborated on" / "books, exhibitions, and objects" / "with artists such as" / "Hito Steyerl, Anna Uddenberg, / Tunji Adeniyi-Jones," / "and recently created the identity and / signage for the" / "Smithsonian Design Triennial" / "at Cooper Hewitt,", "Team" / "present and past", "Ben Ganz", "Kristin Hrycko", "Mayatu Peabody", "Pablo Genoux", "Sara Maric", "Chase Booker", "Jake Truax", "Celena Wang", "Fabian Fretz", "Simon Cossy", "Laura Foxgrover", "Lois Grimm", "Tove Agelii"

## 8. Animasi & Interaksi

- Slideshow hero: slide berganti tanpa klik, caption ikut berganti, lalu loop kembali ke slide pertama (§8A r1 Terverifikasi — interval 2 detik, crossfade gambar 0,7 detik, caption 0,5 detik, terukur terminal).
- Header compact sticky muncul setelah scroll (§8A r2 BELUM).
- Hover tag filter: pil berubah abu-abu terang menjadi biru terang — instant swap (§8A r3 BELUM).
- Klik "INFO" di header sticky membuka halaman kedua (§9). Perilaku klik kartu proyek individual: BELUM TERAMATI (tidak diklik satu per satu).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Waktu, tanpa klik | Gambar hero dan caption-nya | Slide berganti: Bergdorf Goodman → PIN–UP HOME x De Sede → Anna Uddenberg → Homer → kembali ke Bergdorf Goodman (loop) | Terverifikasi | Slide berganti tiap 2 detik; crossfade gambar 0,7 detik; caption 0,5 detik | FILL terminal TERPETAKAN: `setInterval` 2000 ms, loop 12 slide featured (`nodes/3.CBRpx30v.js`); crossfade `transition-opacity duration-700` = 0,7 detik; caption `duration-500` = 0,5 detik. Batas teramati ~15 detik di observasi diganti nilai terukur 2 detik. Di replika: slideshow JS asli interval 2 detik dengan 4 slide teramati (lihat §11) |
| 2 | Scroll | Header compact sticky ("Elena Vance 73 Ben Ganz" / "WORK" / "INFO") | Header tetap di atas setelah scroll | BELUM | tidak tercatat | Sticky menurut aturan; terminal-only: sticky header `transition-transform duration-500` = 0,5 detik — durasi geser header, tapi baris BELUM sehingga tidak diisi |
| 3 | Hover | Tag filter pil ("Editorial", "Product", "Campaign", dan lain-lain) | Pil berubah abu-abu terang menjadi biru terang | BELUM | tidak tercatat | Instant swap; terminal-only: hover memakai durasi default 0,15 detik; tetap tidak tercatat di §8A |

Terdokumentasi: 1 gerakan Terverifikasi. Belum teramati: 2 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: INFO — https://elenavance73.example — dibuka dari header sticky. Hanya bagian atas yang tertangkap (halaman kedua TIDAK di-scroll) → dibangun sebagai view atas di replika + §11.
- Tampilan atas: pil header "Elena Vance 73 Ben Ganz" / "WORK" / "INFO" (hijau limau terang, dengan "INFO" biru terang di tampilan pertama dan ketiganya hijau limau setelah reload).
- "Inquiries:" (hijau limau) / "hello@elenavance73.example", "Elena Vance 73 Ben Ganz" / "Soho, New York", "instagram.com/@elenavance73".
- Pernyataan besar, baris bergantian hijau limau dan hitam: "Elena Vance 73 Ben Ganz specializes in" / "creative direction," / "branding," / "and product design." / "Founded by Swiss-born designer Ben Ganz, the Elena Vance 73 has collaborated on" / "books, exhibitions, and objects" / "with artists such as" / "Hito Steyerl, Anna Uddenberg, / Tunji Adeniyi-Jones," / "and recently created the identity and / signage for the" / "Smithsonian Design Triennial" / "at Cooper Hewitt,".
- Foto interior kantor yang terang.
- "Team" / "present and past" dan nama-nama "Ben Ganz", "Kristin Hrycko", "Mayatu Peabody", "Pablo Genoux", "Sara Maric", "Chase Booker", "Jake Truax", "Celena Wang", "Fabian Fretz", "Simon Cossy", "Laura Foxgrover", "Lois Grimm", "Tove Agelii" (terpotong di bawah).
- Reload akhir: halaman yang sama, teks yang sama, dengan pil header ketiganya hijau limau.
- Isi halaman INFO di bawah bagian atas (daftar tim setelah "Tove Agelii" dan seterusnya): tidak teramati (tidak di-scroll).

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Foto hero di load 1 berupa placeholder abu-abu (0 decoded images), baru dimuat di load 2 (slow load): di replika foto tiap slide memakai blok placeholder berlabel, bukan foto asli.
- "WORK" / "INFO" TIDAK terlihat di atas (hanya di header compact sticky setelah scroll): di replika header atas dibangun apa adanya (logo + "Images and Objects" + tag) dan header compact sticky dibangun sebagai bar yang muncul setelah scroll; tautan WORK/INFO di bar itu membuka view INFO / kembali ke homepage.
- Halaman kedua INFO hanya bagian atas yang tertangkap (tidak di-scroll): di replika dibangun sebagai view atas saja; isi di bawah bagian atas tidak dibangun dan tidak ditebak.
- Daftar tim terpotong di bawah ("Tove Agelii" terakhir terlihat): daftar tim di replika berakhir di "Tove Agelii", sesuai tangkapan; nama setelahnya tidak ditebak.
- Slideshow hero: situs asli memakai loop 12 slide featured (terminal); yang teramati di screenshot hanya 4 slide (Bergdorf Goodman, PIN–UP HOME x De Sede, Anna Uddenberg, Homer). Di replika slideshow JS asli dibangun dengan 4 slide teramati itu, interval 2 detik, crossfade gambar 0,7 detik, caption 0,5 detik — 8 slide featured lainnya tidak dibangun karena caption-nya tidak teramati.
- Stand-in di replika: foto hero dan foto grid memakai blok placeholder berlabel; slideshow interval 2 detik / crossfade 0,7 detik / caption 0,5 detik adalah nilai terukur (fill §8A r1), bukan stand-in.
- Nilai terminal lain (sticky header 0,5 detik; hover tag 0,15 detik; rotasi prism nav 1 detik; fade grid 0,5 detik; overlay grid 1 detik; slideshow halaman INFO interval default 3 detik) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait semuanya BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A, kecuali §8A r1. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.
- Halaman proyek individual tidak dibuka; isinya BELUM TERAMATI dan tidak dibangun sebagai view.
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie.

## 12. Cookie & Data

- Cookie: tidak ada banner atau modal cookie yang terlihat di situs ini; tidak ada yang diklik.
- Data: tidak ada teks yang dikutip dari page data saja — semua teks di atas terbaca di screenshot. Daftar 12 slide featured slideshow berasal dari data SSR terminal (bukan dari screenshot) dan dicatat hanya di §11 dan section INSPEKSI TERMINAL, bukan sebagai copy teramati.
- Cek silang curl parent (29 Nov ~13:59 Makkah): homepage HTTP 200, 132.687 byte ("Ben Ganz" 3×).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://elenavance73.example — dicek terminal 29 Nov 2026 ~14:01–14:10 Makkah, homepage HTTP 200, 132.687 byte (cocok cek silang parent: 132.687 byte, "Ben Ganz" 3×).
- CSS: 1 file — `_app/immutable/assets/0.BKrsfSFV.css`, HTTP 200, 24.857 karakter.
- JS (SvelteKit; hanya untuk nilai durasi/interval): entry `app.Cqk3jRti.js` (7.510 karakter), node homepage `nodes/3.CBRpx30v.js` (2.874), node grid `nodes/2.C3qdf-ui.js` (6.691), layout `nodes/0.B9dn9D7J.js` (5.040), komponen slideshow halaman INFO `nodes/8.C0fSypDt.js` (4.142), node-7 (10.198), + 11 chunk pendukung (chunk `DX99m_7_` 531.659 karakter adalah pustaka hls.js untuk video — interval di dalamnya tidak relevan). Semua HTTP 200.
- Inline style di HTML: 55 atribut — relevan: `--delay: 0ms / 100ms / 200ms; --height: 26px` (prism nav), `--angle: 0deg; will-change: transform`, `--color-accent: #8ccfff; --color-accent-about: #abdb51`, `aspect-ratio: ...`. Tidak ada inline transition/animation.
- Slideshow hero (JS `nodes/3.CBRpx30v.js` — komponen homepage, `O.data.home` / `featuredProjects`): `setInterval(() => index === (featuredProjects.length - 1) ? 0 : index + 1, 2e3)` — slide berganti tiap 2000 ms (2 detik), loop kembali ke 0. Hero SSR berisi 12 slide featured (Bergdorf Goodman, USM Modular Furniture, PIN–UP, FKA Twigs, Lehni, Cooper Hewitt, Homer, PIN–UP HOME x De Sede, Homer, Nike, Anna Uddenberg, Mattel); 1 slide terlihat (`opacity-100`), sisanya `opacity-0`.
- Crossfade hero: gambar hero `transition-opacity duration-700` = 0,7 detik; caption hero `transition-opacity duration-500` = 0,5 detik (class di SSR: `absolute inset-0 flex items-end text-white transition-opacity duration-500 ... opacity-100` vs `opacity-0`).
- Default transition situs: `--default-transition-duration: .15s` (0,15 detik), `--default-transition-timing-function: var(--ease-out)`; `--ease-out: cubic-bezier(.16, 1, .3, 1)`; `--ease-in-out: cubic-bezier(.87, 0, .13, 1)`. Utilitas durasi: `.duration-500` (0,5 detik), `.duration-700` (0,7 detik), `.duration-1000` (1 detik), `.duration-2000` (2 detik).
- Sticky header: `transition-transform duration-500` = 0,5 detik (class `ease sticky top-margin z-70 h-0 transition-transform duration-500 md:translate-y-[-80px]`).
- Prism nav (logo "Elena Vance 73 Ben Ganz" / WORK / INFO, `nodes/0.B9dn9D7J.js`): `.prism-inner { transition: transform 1s var(--ease-out) var(--delay, 0ms) }` = rotasi 1 detik `cubic-bezier(.16,1,.3,1)`, delay per item 0 / 100 / 200 ms (inline `--delay`); hover pointerleave reset `setTimeout(..., 500)` = 500 ms.
- Grid proyek (JS `nodes/2.C3qdf-ui.js`): efek fade `It` — `duration: 500` (default 400) = 0,5 detik (default 0,4 detik); overlay gambar grid `transition-opacity duration-1000 group-hover:opacity-100` = 1 detik.
- Hover tag (r3): `hover:bg-accent` dengan durasi default 0,15 detik (tidak ada durasi khusus tag).
- Slideshow lain — halaman INFO (JS `nodes/8.C0fSypDt.js`, BUKAN homepage): komponen generik `interval` prop default `3e3` = 3000 ms (3 detik), gambar `transition-opacity duration-700 ease-in-out` = 0,7 detik. Terminal-only; bukan hero homepage.
- Font: `@font-face` `Theinhardt` — `Theinhardt-Medium.woff2` (+ `.woff`). Token `--font-theinhardt`; fallback `ui-sans-serif, system-ui, sans-serif`.
- Warna token: `--color-black: #000`, `--color-white: #fff`, `--color-grey: #00000080`, `--color-offwhite: #e0e0e0`, `--color-offwhite-trans: #e0e0e0dd`, `--color-accent: #8ccfff`, `--color-accent-about: #abdb51` (di HTML homepage `--color-accent-about` tertulis `#abdb51`; di CSS default `#8ccfff`).
- Breakpoint: `48rem / 64rem / 80rem` (Tailwind: 768px / 1024px / 1280px).
- Font-size (token): `--text-xs: 1.1rem` (line-height 1.09, letter-spacing .02em), `--text-sm: 1.6rem` (1.1, -.01em), `--text-md: 2.2rem` (1, -.02em), `--text-lg: 4.8rem` (1, -.05em), `--text-xl: 7.2rem` (1, -.05em); ukuran lain: `10px`, `clamp(7px,.68vw,12px)`, 80%, 75%.
- Border-radius: 0 (dua kali); tidak ada radius lain. Layout: grid proyek 2 kolom (`.col-span-3`, item besar `md:col-span-8`); H1 pertama di hero: `Bergdorf Goodman` (class `font-size-lg`); heading "Images and Objects" juga `<h1>`. Spacing token: `--spacing-xxxs: .2rem`, `--spacing-xxs: .3rem`, `--spacing-xs: .6rem`, `--spacing-sm: 1.2rem`, `--spacing-md: 2.4rem`, `--spacing-lg: 4.8rem`, `--spacing-xl: 6.2rem`, `--spacing-xxl: 14.6rem`, `--spacing-margin: 1.2rem`, `--spacing-page-top: 7rem`, `--spacing-header-h: 8.75vw`.
- Pemetaan ke §8A (parent 1/3): r1 — slideshow hero = Terverifikasi → TERPETAKAN. FILL: slide berganti tiap 2 detik (interval `setInterval` 2000 ms, `nodes/3.CBRpx30v.js`, loop 12 slide featured), crossfade gambar 0,7 detik (`transition-opacity duration-700`), caption 0,5 detik (`duration-500`). Ini cocok dengan observasi (slide berganti antar screenshot, loop kembali ke Bergdorf; batas teramati ~15 detik di observasi kini diganti nilai terukur 2 detik). r2 — sticky header = BELUM. Terminal-only (bukan fill): sticky header `transition-transform duration-500` = 0,5 detik — durasi geser header, tapi barisnya BELUM sehingga tidak diisi. r3 — hover tag abu→biru = BELUM. Terminal-only (bukan fill): hover memakai durasi default 0,15 detik, instant swap; tetap tidak tercatat di §8A.
- Terminal-only lain: prism nav rotasi 1 detik (delay 0/100/200 ms); fade grid 0,5 detik; overlay grid 1 detik; slideshow halaman INFO interval default 3 detik (bukan hero).
