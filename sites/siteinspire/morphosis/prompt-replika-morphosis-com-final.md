# Prompt Replika 1:1 — Forma Studio Group (formastudiogroup.example)

Replika situs Forma Studio Group (gabungan No. 491, DPS-500 #291) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi).

---
# Spesifikasi Replika 1:1 — Forma Studio Group (formastudiogroup.example)

- Nomor gabungan: 491 (DPS-500 #291)
- Sumber: SiteInspire
- Jenis: Portofolio Arsitektur
- URL: https://formastudiogroup.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:32 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll, hover 2× pada "News", halaman Architecture dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Forma Studio Group
- Deskripsi: situs studio arsitektur Forma Studio Group; homepage berupa foto layar penuh dengan menu kiri.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://formastudiogroup.example
- Halaman kedua yang dibuka: Architecture — https://formastudiogroup.example
- Navigasi menu kiri: "Forma Studio Group", "Architecture", "Planning", "Tangents", "Research", "News".

## 3. Header & Navigasi

- Menu kiri tetap (fixed) di sisi kiri halaman, huruf besar putih polos.
- "News" berwarna kuning, item menu lainnya putih.
- Ikon kecil bergaya kamera berwarna abu-abu di kanan atas.
- Pada load kedua, teks menu putih dengan latar abu-abu gelap di belakangnya.
- Tidak ada headline, body copy, foto, atau pemberitahuan cookie yang terlihat pada screenshot pertama.

## 4. Hero / Cover

- Load pertama: halaman hitam polos layar penuh dengan menu kiri saja.
- Load kedua: foto senja layar penuh sebuah gedung modern berwarna abu-abu pucat dengan fasad melengkung, siluet pohon gelap, dan langit abu-abu biru.
- Tidak ada headline atau body copy di homepage.
- Scroll ke bawah tidak menghasilkan konten homepage lebih lanjut di screenshot.

## 5. Bagian Homepage

- Homepage hanya terdiri dari foto layar penuh dan menu kiri.
- Tidak ada section lain yang teramati di bawah foto.

## 6. Hover News — Panel Preview

- Hover pada "News" memunculkan panel preview persegi panjang putih.
- Panel berisi teks miring kuning: "Performance Hall and Music Building takes shape at UT Dallas".
- Tidak ada foto yang terlihat di dalam panel.
- Panel muncul tanpa gerakan yang teramati di observasi browser.

## 7. Footer

- Tidak ada footer yang teramati di homepage.

## 8. Animasi & Interaksi

- Load: layar hitam memudar (fade-in) ke foto layar penuh.
- Hover "News": panel preview muncul; tidak ada gerakan yang teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Fade-in layar hitam ke foto layar penuh saat load | Load halaman | Terverifikasi | 50ms, ease |
| 2 | Panel preview putih muncul saat hover "News" | Hover "News", menu kiri | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 1. Belum teramati: 1 (No. 2).

## 9. Warna & Tipografi

- Latar: hitam (load pertama), lalu foto senja; teks menu: putih; "News": kuning; ikon kamera: abu-abu; latar di belakang teks menu (load kedua): abu-abu gelap.
- Menu huruf besar polos (sans-serif); teks panel preview miring (slanted) kuning.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — Architecture

- URL: https://formastudiogroup.example
- Halaman putih dengan menu kiri yang sama (huruf putih dengan latar abu-abu).
- Filter: "A-Z, Year, Type".
- Tidak ada foto proyek atau daftar proyek yang terlihat di screenshot halaman ini.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Foto hero direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Build memakai fade load 50ms ease — nilai terukur dari inspeksi terminal (`.mobile-video` fadeIn 50ms ease) untuk gerakan load yang terverifikasi browser di §8A No. 1.
- Panel preview hover News di build muncul seketika tanpa animasi, sesuai observasi browser (panel muncul tanpa gerakan teramati); nilai terminal `.news-box` fadeIn 1s ease + delay 1s TIDAK dipakai di build maupun di §8A karena gerakannya tidak terverifikasi browser — nilai itu hanya tercatat di section INSPEKSI TERMINAL prompt.md.
- Kedua kali muat: load pertama layar hitam, load kedua foto; tidak ada pesan error saat pemuatan.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada headline atau body copy homepage yang teramati.
- Tidak ada konten proyek apa pun yang terlihat di halaman Architecture (hanya filter "A-Z, Year, Type"); daftar/foto proyek tidak dilengkapi.
- Tidak ada banner cookie/consent yang terlihat di homepage maupun halaman Architecture.
- Nilai terminal `.news-box` — panel preview hover News: `animation: fadeIn 1s ease; animation-delay: 1s; animation-fill-mode: forwards` — terminal-only; gerakan fade panel tidak teramati di browser, jadi §8A No. 2 tetap BELUM TERAMATI dan "tidak tercatat".
- Nilai terminal lain yang tidak dipetakan ke §8A karena gerakannya tidak diamati browser: `.menu-directive-wrapper` `transition: opacity 1s ease`; `.show-morph-team` `transition: all 1s ease`; `.search input` `transition: background .5s ease-in-out`; `.menu-about-text form input` `transition: border .3s`.
- Aturan durasi dari pustaka Leaflet/baguetteBox yang ikut ter-bundle di CSS (mis. overlay/slider `.5s`/`.4s`, `bounce 2s infinite`, `ballPulseDouble 2s infinite`, zoom Leaflet `.25s cubic-bezier(0,0,.25,1)`) bukan animasi halaman Forma Studio Group dan tidak dipetakan ke §8A.
- Isi menu "Planning", "Tangents", dan "Research" tidak dibuka/diamati; tidak dilengkapi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://formastudiogroup.example — dicek terminal 28 Nov 2026, homepage 1.464 byte, HTTP 200, shell AngularJS murni (`ng-app=morphopedia`, `<div ui-view=root>`), tanpa konten di HTML. CSS 1 file: `angular-sprout.css` (42.519 byte, HTTP 200). Bundle JS utama: `angular-sprout.js` (577.251 byte, HTTP 200 — AngularJS + Leaflet + baguetteBox; sebagian besar aturan durasi di bawah berasal dari pustaka Leaflet/baguetteBox yang ikut ter-bundle, bukan dari kode Forma Studio Group sendiri). Google Maps API `maps/api/js?v=3.13` (325.010 byte) tidak dibedah (peta, bukan animasi halaman).
- Font: satu-satunya font-family di CSS: `Executive` (5×) + `Executive-Italic` (1×). Tidak ada `@font-face` di file ini (font dimuat dari luar bundle / sistem).
- Warna (hex terbanyak di CSS): `#fff` (25×), `#000` (20×), `#ddd` (4×), `#fdf955` (4× — kuning, warna "News" di menu + background `.leaflet-popup-content .project-title`), `#777` (3×), `#ccc` (2×), `#f4f4f4` (2×), `#333` (2×), `#999` (2×), lalu 1× tiap: `#b5e28c`, `#6ecc39`, `#f1d357`, `#f0c20c`, `#fd9c73`, `#f18017`, `#222`, `#323232`, `#38f`, `#0078a8`, `#bbb`, `#c3c3c3`, `#666`, `#e6e6e6`. Warna-warna 1× sebagian besar token Leaflet/baguetteBox, bukan palet Forma Studio Group.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Load fade-in: `.mobile-video` `animation: fadeIn 50ms ease` (width 100vw, height 100vh) | 50ms | ease | `angular-sprout.css` |
| Panel preview hover News: `.news-box` `animation: fadeIn 1s ease; animation-delay: 1s; animation-fill-mode: forwards` (opacity 0 → 1; tinggi 200px, `margin-top: 1rem`, `font-size: 1.6rem`) | 1s + delay 1s | ease | `angular-sprout.css` |
| Menu kiri: `.menu-directive-wrapper` `transition: opacity 1s ease` (fixed, lebar 300px) | 1s | ease | `angular-sprout.css` |
| `.show-morph-team` `transition: all 1s ease` | 1s | ease | `angular-sprout.css` |
| `.search input` `transition: background .5s ease-in-out` | .5s | ease-in-out | `angular-sprout.css` |
| `.menu-about-text form input` `transition: border .3s` | .3s | — | `angular-sprout.css` |
| Pustaka Leaflet/baguetteBox: `#baguetteBox-overlay` opacity `.5s ease`; `#baguetteBox-slider` left/transform `.4s ease`; `.baguetteBox-button` background-color `.4s ease`; `.baguetteBox-double-bounce1/2` `bounce 2s infinite ease-in-out`; slider bounce-from-right/left `.4s ease-out`; `.leaflet-fade-anim .leaflet-popup, .leaflet-tile` opacity `.2s linear`; `.leaflet-zoom-anim .leaflet-zoom-animated` transform `.25s cubic-bezier(0,0,.25,1)`; `.leaflet-cluster-anim` transform/opacity `.3s ease-out, .3s ease-in`; `.throbber-wrapper .ball-pulse-double .ball-1/.ball-2` `ballPulseDouble 2s ease-in-out infinite` | .2s–2s | beragam | `angular-sprout.css` (pustaka) |

- Keyframes: `fadeIn` (`from{opacity:0} to{opacity:1}`), `bounce` (scale 0→1→0), `bounceFromLeft` / `bounceFromRight` (margin-left ±30px), `ballPulseDouble` (scale 0→1→0).
- Easing: `ease` (35×), `linear` (4×), satu-satunya cubic-bezier: `cubic-bezier(0,0,.25,1)` (zoom Leaflet, `.25s`).
- Layout: tidak ada class `.container` generik (hanya `.leaflet-container` peta); layout menu `.menu-directive-wrapper` fixed, lebar 300px desktop / 100vw mobile. Grid: tidak ada `display:grid` / `grid-template` di file ini (layout flex/absolute).
- Breakpoint (media query): 450px (31×), 768px (11×), 935px (1×), 1200px (1×), plus 4× `@media screen and (-ms-high-contrast:...)` (IE). Tidak ada breakpoint 1024px.
- Radius: `none` (7×), `50%` (5×), `15%` (2×), `20px` (1×), `15px` (1×), `4px` (1×), `5px` (1×), `0` (1×), `initial` (1×). Sebagian besar dari baguetteBox/Leaflet.
- Ukuran teks: menu utama `menu-directive` font-size 3.5rem (desktop; 2.5rem pada breakpoint kecil), `.menu-directive-wrapper` mobile `font-size: scale(3.5rem,50%)` (nilai mentah apa adanya), body/teks umum 1.6rem (8×), 1rem (5×), .9rem (4×), .7rem (2×), 11px (2×), 20/22/24px (1× tiap), 2.5rem (2×), 3.5rem (2×). Root `html{font-size}` tidak tercatat di file ini (tidak ada aturan `:root`/html font-size) — nilai rem tidak bisa dikonversi ke px dari CSS ini.
- H1: aturan `h1,h2,h3,h4,h5,h6 { margin:0; font-weight:400 }`; `.image-gallery-section-wrapper h1 { font-size:1rem; font-style:italic; margin-bottom:20px }`; `.component .project-description-body h1` hanya `display:block`. Tidak ada H1 di homepage (shell kosong, konten dirender AngularJS) — ukuran H1 homepage tidak tercatat.
- Durasi JS (`angular-sprout.js`): tidak ada durasi animasi halaman yang terukur dari JS — `setTimeout` yang terlacak (450, 400, 400, 0 ms) dan `setInterval` (30, 16 ms) berasal dari Leaflet/Angular internal; `transitionTo` yang muncul adalah router ui-router, bukan durasi visual.
- Inline style yang relevan: tidak ada `<style>` inline; satu `<script>` inline 411 karakter hanya Google Analytics.
- Cross-check string: "Forma Studio Group" — KETEMU, 1× di bundle `angular-sprout.js`; string preview UT Dallas 0× (itu hover panel, bukan copy utama).
- Yang BELUM TERAMATI dari terminal: durasi `.news-box` 1s + delay 1s adalah nilai CSS mentah; observasi browser TIDAK memverifikasi gerakan fade panel preview (panel muncul tanpa gerakan teramati) — karena itu §8A No. 2 tetap BELUM TERAMATI dan "tidak tercatat", dan nilai itu TIDAK dipakai di build. Durasi load 50ms dipakai di §8A No. 1 karena gerakan fade-in load terverifikasi browser dan nilai terminal jelas milik animasi itu.
