# Prompt Replika 1:1 — Monolith Atelier West — https://monolithatelierwest.example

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

# Spesifikasi Replika 1:1 — Monolith Atelier West — https://monolithatelierwest.example

Gabungan No. 496 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 ~02:28–02:35 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/portfolio). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Monolith Atelier West
- URL: https://monolithatelierwest.example
- Jenis: situs firma investasi / venture (portofolio + tim), satu homepage + halaman kedua /portfolio.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hero: latar gradien abu-biru gelap (slate-blue/grey) dengan garis-garis lengkung konsentris tipis di kanan.
- Headline besar huruf sans pucat: "Monolith Atelier West" dan "INEVITABLE" putih, "INVESTS IN THE" biru pucat.
- Wordmark "Monolith Atelier West" kecil huruf serif.
- Tombol "CONTACT US" berupa pil putih.
- Bagian portofolio: latar pucat, tile putih.
- Footer: panel biru terang dengan garis konsentris.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Kiri atas: wordmark kecil "Monolith Atelier West".
- Kanan atas: tombol pil putih "CONTACT US".
- Hanya wordmark "Monolith Atelier West" dan tombol "CONTACT US" yang terlihat di screenshot; menu situs berupa overlay layar penuh yang dibuka dari tombol itu.
- Overlay "CONTACT US" tidak pernah dibuka — isinya tidak teramati (lihat bagian 12).

## 4. Hero

- Latar gradien gelap dengan garis-garis lengkung konsentris tipis di kanan.
- Headline besar: "Monolith Atelier West INVESTS IN THE INEVITABLE" — "Monolith Atelier West" dan "INEVITABLE" putih, "INVESTS IN THE" biru pucat.

## 5. Isi homepage

### 5.1 Pengantar

- "WE PARTNER WITH EXTRAORDINARY FOUNDERS BUILDING CATEGORY-DEFINING COMPANIES"
- "We seek to partner with extraordinary founders building category-defining companies that are best positioned to benefit from the transformative shifts reshaping industries today."

### 5.2 Portofolio

- Bagian portofolio di latar pucat, dengan label "SPOTLIGHT" dan "ALL" serta "SECTOR".
- Tile-tile: "Cognition", "Ramp", "Anthropic", "Physical Intelligence", "Crusoe", "Dandy", "ShopMy", "Databricks", "Bevi", "Inspiren", "Hippocratic AI", "Base Power", "Mytra", "Chai Discovery", "Nominal", "Zepto", "Zetwerk", "Sigma Computing", "Klaviyo", "Drizly", "Malbon", "MERIT", "Mark43" dan "Pax8".
- Tiap tile punya deskripsi singkat huruf kecil kapital, contoh yang terlihat: "AI FOR CODE", "CORPORATE CARD MANAGEMENT", "GENERATIVE AI AGENTS FOR HEALTHCARE" (ketiganya tidak dilekatkan ke satu perusahaan tertentu dalam laporan).

### 5.3 Tim

- "OUR TEAM" dengan baris-baris: "HANNAH BAO", "CINDY KURT", "GABE GREENBAUM", "GUS COLDEBELLA", "JASON MASON", "TURNER NOVAK", "JOHN BOGHOSSIAN", "JEFF HOROWITZ", "MATTHEW WILLIAMS", "ANDREW KANE" dan "MICHAEL REINHARDT", masing-masing dengan panah menunjuk ke kanan.

## 6. Footer

- Panel biru terang dengan garis konsentris.
- "CONTACT US" dan "(C) 2026 Monolith Atelier West MANAGEMENT COMPANY, LLC ("Monolith Atelier West"). ALL RIGHTS RESERVED."
- "NEW YORK — 6:29:29 PM" — jam live (berdetak; angka yang terlihat adalah tangkapan saat observasi).
- "MADE BY NUMBERED"
- Disclaimer huruf kecil yang diawali "PAST PERFORMANCE MAY NOT BE INDICATIVE OF FUTURE RESULTS." — sisanya terlalu kecil untuk dibaca di screenshot dan tidak dikutip (lihat bagian 12).

## 7. Halaman kedua — /portfolio (https://monolithatelierwest.example)

- "OUR PORTFOLIO", headline yang sama dalam gelap dan biru di latar pucat, dengan "SPOTLIGHT", "ALL" dan "SECTOR", dan grid portofolio yang sama, contoh: "Crusoe — INFRASTRUCTURE POWERING NEXT GEN AI", "dandy — DIGITAL DENTAL LAB", "shop my — SHOPMY.US/HOME (EXTERNAL)", "databricks — DATA INTELLIGENCE PLATFORM".

## 8. Animasi

- Saat load: headline hero dan garis konsentris muncul (fade-in) setelah halaman awalnya berupa gradien gelap kosong.
- Saat scroll: tile portofolio dan baris tim muncul saat masuk viewport (reveal).
- Hover tile portofolio (diamati 2×, pada "Hippocratic AI" dan pada "shop my"): tile berubah dari putih menjadi navy/slate gelap dengan logonya putih — perubahan warna, tanpa gerakan teramati.
- Hover baris tim (2×, "HANNAH BAO" lalu "CINDY KURT"): panah kanan baris berubah dari gelap menjadi biru pucat; tidak ada foto atau biografi yang terbuka di screenshot — perubahan warna, tanpa gerakan teramati.
- Reload kedua menampilkan halaman yang sama, mempertahankan posisi scroll tim.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade-in hero headline + concentric lines | Load, hero | Terverifikasi | tidak tercatat |
| 2 | Scroll reveal portfolio tiles + team rows | Scroll, homepage | Terverifikasi | tidak tercatat |
| 3 | Hover portfolio tile (white → dark navy, logo white) | Hover, portfolio tile | BELUM TERAMATI (perubahan warna hover; tanpa gerakan teramati) | tidak tercatat |
| 4 | Hover team row (arrow dark → pale blue) | Hover, team row | BELUM TERAMATI (perubahan warna hover; tanpa gerakan teramati) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header "Monolith Atelier West" + tombol "CONTACT US" — hero "Monolith Atelier West INVESTS IN THE INEVITABLE" — pengantar "WE PARTNER WITH EXTRAORDINARY FOUNDERS BUILDING CATEGORY-DEFINING COMPANIES" — bagian portofolio ("SPOTLIGHT" / "ALL" / "SECTOR", tile-tile perusahaan) — "OUR TEAM" (baris-baris nama + panah) — footer panel biru ("CONTACT US", hak cipta, jam New York, "MADE BY NUMBERED", disclaimer). Halaman kedua /portfolio: "OUR PORTFOLIO" — "SPOTLIGHT" / "ALL" / "SECTOR" — grid portofolio yang sama.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto tim tidak ada yang teramati (hover baris tim tidak membuka foto atau biografi); baris tim dibangun sebagai teks nama + panah saja.
- Logo perusahaan di tile portofolio diganti teks nama perusahaan (bukan logo asli).
- Garis lengkung konsentris hero dan footer digambar sebagai garis dekoratif (bukan aset asli).
- Jam footer "NEW YORK — 6:29:29 PM" adalah jam live: build memakai jam JavaScript sungguhan zona New York, jadi angka yang tampil mengikuti waktu saat ini, bukan beku di "6:29:29 PM".
- Durasi fade-in saat load dan reveal saat scroll di build adalah nilai stand-in implementasi (load 1s, reveal 0.6s); durasi asli "tidak tercatat" dan tidak diklaim sebagai nilai situs. Nilai GSAP dari inspeksi terminal (intro logo 1.2s/0.6s/1s, scramble teks 0.6s, canvas garis 1.5s/2.5s) tidak dipetakan ke baris §8A karena baris yang teramati menggabungkan headline + garis dan nilai-nilai itu milik komponen logo/scramble/canvas yang tidak teramati terpisah.
- Nilai transisi hover dari terminal (tile .5s/.4s/.2s, panah tim .3s/.6s) tidak dipakai sebagai durasi §8A karena gerakannya tidak teramati di browser; hover di build berupa ganti warna instan tanpa transisi.
- Deskripsi singkat tile portofolio di homepage (contoh "AI FOR CODE", "CORPORATE CARD MANAGEMENT", "GENERATIVE AI AGENTS FOR HEALTHCARE") tidak dilekatkan ke perusahaan tertentu; hanya deskripsi di halaman /portfolio yang dilekatkan (lihat bagian 7).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks lengkap disclaimer footer tidak teramati (terlalu kecil di screenshot); hanya awalnya yang dikutip: "PAST PERFORMANCE MAY NOT BE INDICATIVE OF FUTURE RESULTS."
- Isi overlay "CONTACT US" tidak teramati (tidak pernah dibuka); tombol "CONTACT US" di build tidak membuka overlay.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://monolithatelierwest.example — dicek terminal 28 Nov 2026 ~02:50 Makkah, homepage HTTP 200, 124.674 byte, Next.js (JS-rendered; headline tidak ada di HTML mentah sebagai teks biasa — H1 ada di HTML: `<h1 class="hd-160 hero_title__pk41I">`).
- File CSS (2 file, keduanya di `_next/static/css/`): `b1a8c2d16680a2bf.css` — 22.161 byte; `c859876c1cb0c849.css` — 15.906 byte. Inline `<style>` di homepage: tidak ada (0 byte).
- Bundle JS utama yang dibedah: `chunks/pages/index-96b98f7e706c6a8b.js` — 372 byte (stub webpack); `chunks/601-7ba110e99f2c70a4.js` — 23.723 byte (chunk halaman utama, GSAP); `chunks/662-f33d65f04f6ba2d5.js` — 84.045 byte; `chunks/779-1073a7e1e868ecc9.js` — 50.672 byte; `chunks/pages/_app-cc0dc31e2f5cd722.js` — 187.554 byte (GSAP + ScrollTrigger).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| `@keyframes portfolio_blink__C0DGB` — `animation: portfolio_blink__C0DGB .1s linear infinite` (kedip logo/aksen portfolio; opacity .5 ↔ 1) | `.1s` | linear, infinite | CSS |
| `@keyframes footer_blink__1hEX9` — `animation: footer_blink__1hEX9 .1s linear infinite` (kedip footer; opacity .5 ↔ .6) | `.1s` | linear, infinite | CSS |
| `@keyframes footer_blinkLight__rHNHa` — `animation: footer_blinkLight__rHNHa .1s linear infinite` (kedip footer terang; opacity .8 ↔ 1) | `.1s` | linear, infinite | CSS |
| `.portfolio_company__K3_LN .portfolio_link__LVMp8` — transform (hover tile: link geser masuk; awal `translateX(-1rem)`, hover `translateX(0)`, durasi 0s saat keluar) | `.5s` | cubic-bezier(.16,1.08,.38,.98) | CSS |
| `.portfolio_company__K3_LN .portfolio_square__BdMOG` — transform (hover tile: square `scaleX(10) translateX(-400%)` → `scaleX(1) translateX(0)`) | `.4s` | cubic-bezier(.16,1.08,.38,.98) | CSS |
| `.portfolio_company__K3_LN` — transition background (hover tile: putih → gelap); logo hover `filter: brightness(1.5)` | `.2s` | cubic-bezier(.16,1.08,.38,.98) | CSS |
| `.team_member__p5kk9 .team_arrowWrapper__5AaaN` — transform (hover team row: panah) | `.3s` | cubic-bezier(.4,.8,.74,1) | CSS |
| `.team_arrowUp__py6En` — opacity | `.3s` | cubic-bezier(.4,.8,.74,1) | CSS |
| `.team_member__p5kk9:hover .team_square__ZZ2r` — background (underline/background-size) | `.6s` | cubic-bezier(.77,0,.175,1) | CSS |
| `.header_header__3o0p0` — transform (header geser) | `1s` | cubic-bezier(.16,1.08,.38,.98) | CSS |
| `.header_anchorLink__jbzPD` underline — transform | `.3s` | cubic-bezier(.87,0,.13,1) | CSS |
| `.header_btn__e_cVI` — transition (transform, opacity); hover `.2s ease-out` / `.01s ease-out` | `.3s` | cubic-bezier(.48,.04,.52,.96) | CSS |
| `.btn` — transition (background, color); hover `.01s ease-out` | `.2s` | ease-out | CSS |
| `.customSelect_*` (dropdown SECTOR portfolio) — opacity `.3s`, transform `.3s` cubic-bezier(.4,.8,.74,1), transition-delay `.2s` / `0s` | `.3s` | cubic-bezier(.4,.8,.74,1) | CSS |
| `.slider_slideshow__kyZAj .flickity-slider .is-selected` — opacity `.3s`; dot pagination opacity `.4s` ease-out, width `.4s` ease-out | `.3s` / `.4s` | ease-out | CSS |
| `.inputs_input__jUbzP` — color `.4s`, border `.4s` cubic-bezier(.4,.8,.74,1); label `transition: all .5s` cubic-bezier(.16,1.08,.38,.98) | `.4s` / `.5s` | cubic-bezier(.4,.8,.74,1) / cubic-bezier(.16,1.08,.38,.98) | CSS |
| `.a--underlined:after` — transform | `.6s` | cubic-bezier(.77,0,.175,1) | CSS |
| GSAP intro logo: `fromTo(logo, {scale: .7}, {scale: 1, duration: 1.2, ease: "expo.out"})` | `1.2s` | expo.out | chunk 601 |
| GSAP intro logo: `fromTo(logo, {y: "12rem"}, {y: 0, duration: .6, ease: "expo.out"})` | `.6s` | expo.out | chunk 601 |
| GSAP intro logo: `scale: .7, duration: 1, delay: -.15, ease: "expo.inOut"` | `1s` | expo.inOut | chunk 601 |
| Efek scramble teks (headline/deskripsi): `duration: ".6"`, `randomCharsLength: "15"` | `.6s` | — | chunk 601 |
| Overlay/menu open/close: `timeline({defaults: {duration: .5, ease: "power4.inOut"}})` (height auto ↔ 0) | `.5s` | power4.inOut | chunk 601 |
| Canvas garis konsentris hero: `opacity 1, duration: 1.5, ease: "power4.inOut"` | `1.5s` | power4.inOut | chunk 601 |
| Canvas garis konsentris hero: `circles count, duration: 2.5, ease: "power4.inOut"` (delay .5); `start.x duration: 2.5`, `start.rx/ry duration: 2.375`, `end.x duration: 2.45`, semua `ease: "expo.inOut"` (delay .5) | `2.5s` / `2.375s` / `2.45s` | expo.inOut | chunk 601 |

- Font: `ABCDiatype Medium` (sans, dipakai `.hm-70`: line-height .9, letter-spacing -.06em, uppercase); `NeueHaasGroteskDisplay Reg` (body/paragraf: `.p, .pd-14, .pd-20, .pm-*`); `SpaceMono Regular` (monospace — jam footer / label teknis). Fallback: helvetica, arial, sans-serif, monospace.
- Warna token (hex, dari CSS): `#0d2033` (19× — dark-blue utama / teks gelap), `#5b90bc` (19× — steel-blue / aksen biru muda), `#fff` (25×), `#f2f4f8` (6× — light-grey background), `#38546d`, `#334551`, `#182b3e`, `#172a3d`, `#0b1b2b` (nuansa slate/navy gradient hero), `#2567f5` (2× — blue link), `#f13030` (4× — red), `#ccc`, `#828282`, `#9fa0a2`, `#416b8c`, `#406a8b`. Kelas warna bernama: `.black #000`, `.anthracite #333`, `.white #fff`, `.grey dimgray`, `.grey2 #ccc`, `.light-grey #f2f4f8`, `.dark-grey #828282`, `.blue #2567f5`, `.dark-blue #0d2033`, `.steel-blue #5b90bc`, `.contact-blue #416b8c`, `.slate-blue #406a8b`, `.red #f13030`. Gradient hero: `radial-gradient(... #182b3e 0, #334551 44.23%, #38546d 77.88%), #0d2033`.
- Breakpoint media query: `600px` (52×) / `601px` (15×) — batas mobile/desktop utama; `1023px` (1×).
- Border-radius: `2.5rem` (2× — pill/button), `50%` (1×), `.2rem` (1×).
- Ukuran teks: root `html { font-size: .6944444444vw }` (desktop; = 10px pada viewport 1440px, jadi 1rem = 10px); mobile `html { font-size: 2.6666666667vw }` (≤600px). Skala display: `.hd-160 { font-size: 16rem }` (160px @1440; mobile 5.2rem), `.hd-140 { 14rem }`, `.hd-60 { 6rem }` (mobile 3.2rem), `.hd-30 { 3rem }`, `.hm-70 { 7rem }`, `.hm-50 { 5rem }`, `.hm-36 { 3.6rem }`, `.hm-24 { 2.4rem }`. Body: `.pd-20` clamp(16.2px, 1.8rem, 21.6px), `.pd-14` clamp(12.6px, 1.4rem, 16.8px), `.pm-16` clamp(14.4px, 1.6rem, 19.2px), `.pm-14` 1.4rem, `.pm-12` 1.2rem, 1.5rem / 1.1rem / 1rem.
- H1 / container / grid: H1 hero `<h1 class="hd-160 hero_title__pk41I">` — 16rem desktop / 5.2rem mobile; `.hero_title__pk41I { margin: 6rem; width: 132rem; display: flex; flex-wrap: wrap }` (mobile: `margin: 4.1666666667vw; width: 91.6666666667vw; flex-direction: column`). H1 lain: `.hd-60` (portfolio, team, contact). `.container { max-width: 9999px; margin-right: auto; margin-left: auto; width: 100% }`. Grid: tidak ada class grid bernama khusus di CSS yang diunduh (layout portfolio/team memakai flex + width vw/rem); tidak tercatat.
- Inline style relevan: tidak ada.
- Yang BELUM TERAMATI: durasi load fade-in & scroll reveal di CSS tidak ada sebagai nilai CSS — keduanya dijalankan GSAP (chunk 601): intro logo 1.2s/0.6s/1s, scramble teks .6s, canvas 1.5s/2.5s. Durasi lain yang TIDAK bisa dipetakan ke animasi §8A (nilai generik di library GSAP `_app.js`): tidak dicatat sebagai durasi situs.
