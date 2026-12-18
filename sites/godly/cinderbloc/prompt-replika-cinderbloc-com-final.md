# Spesifikasi Replika 1:1 — Klara Holm Nine — https://klaraholmnine.example

Gabungan No. 791 (DPS batch 119, Godly). Diobservasi live 29 Nov 2026 ~10:50–11:09 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua About, reload 1×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie yang diklik. Status: PARTIAL (§8A 2/6).

## 1. Identitas

- Nama situs: Klara Holm Nine
- URL: https://klaraholmnine.example
- Jenis: situs agency branding + desain (portofolio proyek).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie notice yang terlihat.

## 2. Struktur

- Halaman pembuka putih dengan garis persegi konsentris tipis, tanpa teks, lalu halaman abu-abu pucat.
- Daftar vertikal proyek, satu proyek per baris, dengan foto preview di tengah-kanan saat item di-hover/di-scroll.
- Halaman kedua About (internal, dibangun sebagai view kedua).
- Urutan halaman: intro statis — daftar proyek — footer (tidak ada footer terpisah yang terlihat di homepage; footer ada di halaman About).

## 3. Warna

- Halaman pembuka: putih dengan garis persegi abu-abu tipis.
- Halaman utama: abu-abu pucat, teks daftar abu-abu pucat tipis.
- Item yang di-hover/dipilih: putih dengan garis putih tipis di atas dan di bawah.
- Foto preview: berwarna (foto proyek asli).
- Halaman About: putih dengan teks hitam tipis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Daftar proyek: huruf kapital besar, tipis, sans-serif, abu-abu pucat.
- "CINDER BLOC—" kanan atas: putih.
- "ABOUT — CONTACT": huruf kapital kecil hitam.
- Halaman About: sans-serif hitam tipis.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Kanan atas: "CINDER BLOC—".
- Daftar vertikal proyek di kiri/tengah, satu per baris, huruf besar.
- Foto preview muncul di tengah-kanan saat item di-hover/di-scroll.
- Halaman About: kolom teks besar di kiri, kolom kanan daftar awards, lalu tim, kontak, tautan sosial, copyright.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. Komponen

- Daftar proyek (11 baris terlihat): "2 POST ROAD", "10 PRINCE ARTHUR", "36 BIRCH", "KIRKOR", "VALERA", "BOSS.", "SHER CLUB", "ALTER", "FORM", "X-ARCH", "TRIDEL".
- Item yang di-hover/dipilih berubah putih dengan garis putih tipis di atas dan di bawahnya, dan sebuah foto muncul di tengah-kanan.
- Di satu posisi scroll, tepi atas menampilkan "ABOUT — CONTACT" dalam huruf kapital kecil hitam.
- Halaman About: tombol "CONTACT" kiri atas; pernyataan intro; daftar awards; tim; blok kontak; footer sosial + copyright.
- Hover "hello@klaraholmnine.example" menggarisbawahinya; hover tautan sosial tidak menunjukkan perubahan.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kanan atas homepage: "CINDER BLOC—"
- Daftar proyek: "2 POST ROAD", "10 PRINCE ARTHUR", "36 BIRCH", "KIRKOR", "VALERA", "BOSS.", "SHER CLUB", "ALTER", "FORM", "X-ARCH", "TRIDEL" (terpotong di tepi bawah di setiap screenshot)
- Tepi atas di satu posisi scroll: "ABOUT — CONTACT"
- Foto preview yang terlihat saat hover (deskripsi gambar, bukan teks di gambar):
  - "10 PRINCE ARTHUR" — angka "10" menyala warna tembaga/emas mawar pada bangunan dengan pintu oranye
  - "36 BIRCH" — buku/kotak hitam dengan tanda garis "36"
  - "KIRKOR" — balkon kaca biru, diagonal
  - "VALERA" — bangunan saat senja dengan tulisan neon hijau "Valera" dan tanda singa "ADI"
  - "BOSS." — huruf "BOSS." menyala oranye
  - "SHER CLUB" — potret hitam-putih pria berjas merapikan dasi
  - "TRIDEL" — kolam rooftop di malam hari, air biru kehijauan dan kursi santai
  - "ALTER" — pola geometris garis hitam-putih
- Halaman About (https://klaraholmnine.example):
  - Tombol kiri atas: "CONTACT"
  - Pernyataan besar: "Klara Holm Nine is an award-winning branding + design agency based in Toronto. Through integrity, commitment and purpose; we are more than just concepts and ideas — we build strategic brands."
  - Kolom kanan: "AWARDS", "Applied Arts", "Awwwards", "BILD", "Communication Arts", "CSS", "Graphis", "HOW", "IdN", "Mindsparkle", "NUARs", "OHBA", "RGD", "Rockport", "Siteinspire", "uVu"
  - Nama tim (hanya tertangkap di dalam transisi scroll yang tumpang tindih/ghosting, sebagian terpotong di tepi bawah): "Ryan Di Leo", "Founder", "Creative Director", "hello@klaraholmnine.example", "Sandra Di Leo", "Partner", "Creative Director", "hello@klaraholmnine.example"
  - Blok kontak: "T — 1 416 777 BLOC", "hello@klaraholmnine.example", "192 Spadina Ave", "Suite 111", "Toronto ON", "M5T 2C2"
  - Footer: "INSTAGRAM", "FACEBOOK", "TWITTER", "© 2026 — Klara Holm Nine INC"
- Urutan layout halaman About dari atas ke bawah: pernyataan intro, awards, tim, kontak, tautan sosial, copyright.

## 8. Animasi

- Hover judul proyek: judul jadi putih dengan garis di atas/bawah dan foto preview berganti — instant swap tanpa gerak (BELUM, preseden hover reveal).
- Scroll: daftar naik dan foto preview berganti per posisi scroll — Terverifikasi.
- Scroll halaman About: layer teks slide/fade saling tumpang tindih (ghosting) — Terverifikasi.
- Hover email: underline muncul — BELUM.
- Intro persegi konsentris: hanya statis yang tertangkap — BELUM.
- Hover "L'UNITA", "HOME", "ABOUT", "CONTACT": tidak terjangkau — BELUM.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Judul proyek | Judul jadi putih + garis atas/bawah + foto preview swap | BELUM | tidak tercatat | Instant swap tanpa gerak, preseden hover reveal |
| 2 | Scroll | Daftar proyek + foto preview | List naik + foto preview ganti | Terverifikasi | list naik 1,3 detik (delay 0,2 detik); foto preview scale 0,5→1 + fade, 1,1 detik masuk / 0,6 detik keluar | Foto ganti per posisi scroll = state diskret |
| 3 | Scroll | Layer teks About | Layer teks slide/fade overlap ghosting | Terverifikasi | slide/fade 1,5 detik, cubic-bezier(0.430, 0.195, 0.020, 1.000) | Dua layer tumpang tindih memakai transisi yang sama |
| 4 | Hover | Link email hello@klaraholmnine.example | Underline muncul | BELUM | tidak tercatat | Underline terlihat saat hover, geraknya tidak terukur |
| 5 | Load | Intro persegi konsentris | Persegi konsentris muncul | BELUM | tidak tercatat | Hanya statis tertangkap |
| 6 | Hover | "L'UNITA", "HOME", "ABOUT", "CONTACT" | Tidak terjangkau | BELUM | tidak tercatat | Tidak bisa di-hover di posisi scroll yang dicapai |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- About — https://klaraholmnine.example
- Isi: lihat §7 (pernyataan, awards, tim, kontak, footer).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "ABOUT" membuka view About; kembali ke homepage dari view About).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Opening intro (persegi konsentris, layar putih sekitar 10 detik) TIDAK dibangun — hanya statis yang tertangkap.
- Item terakhir "TRIDEL" terpotong di tepi bawah di setiap screenshot dan tidak bisa di-hover (tool hover melaporkan tidak terlihat) — barisnya dibangun apa adanya, preview-nya memakai placeholder berlabel dari deskripsi yang terlihat di laporan.
- Nama tim About hanya tertangkap di transisi ghosting yang terpotong — dikutip hanya seperti terlihat di §7, jangan dilengkapi.
- KOREKSI TERMINAL (wajib): konstanta TRANSITION_DURATION 1.3 di index.js hanya dipakai slide galeri halaman detail proyek, BUKAN preview homepage — jangan dipetakan ke r1/r2. Preview homepage memakai 1,1 detik (masuk) / 0,6 detik (keluar).
- KOREKSI TERMINAL: keyframe homeImageIn hanya definisi, tidak dipakai aturan CSS mana pun.
- §8A 2/6 — fill terminal hanya r2 dan r3. Nilai terminal lain (r1: judul 0,6 detik + garis 1 detik + preview 1,1/0,6 detik; r4: underline scaleXIn 1,6 detik — class 0× di homepage; r5: Lottie 5,04 detik + garis WebGL + grid, total urutan sekitar 9,3 detik) adalah terminal-only, bukan fill, dan TIDAK dipakai sebagai durasi build.
- TIDAK ADA stand-in durasi lain untuk situs ini: semua baris BELUM tetap "tidak tercatat".
- Tidak ada form yang diisi; tidak ada banner cookie yang diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Item page-data-only (bukan teks terlihat di screenshot, TIDAK dibangun, TIDAK dikutip sebagai teks terlihat): "L'UNITA" dan "HOME" — hanya ada di page data, tidak pernah muncul di screenshot mana pun.
- Foto proyek asli tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi foto dari §7.
- Nama tim About selain yang dikutip di §7: tidak terlihat (hanya tertangkap di transisi ghosting terpotong) — jangan dilengkapi.
- Durasi/easing baris BELUM (§8A r1, r4, r5, r6): tidak tercatat.
- Tidak ada banner cookie di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 111.446 B — catatan: cek silang parent mencatat 7.333 B (shell JS tipis); curl kali ini menerima snapshot prerender WordPress headless (`<base href="/wp-content/uploads/prerender/">`, `wp-json/headless/v1`), bukan shell kosong. Keduanya HTTP 200; isi yang dibedah di sini adalah snapshot prerender + `index.js` situs. Stack: WordPress headless + framework JS kustom (custom elements `block-home`, `scroll-object`, `core-multiline`, `app-loader`; sistem tween inline `tween:<properti>,<durasi>,<easing>`). 1 file CSS: `styles.css?v=1791194022082` — 200, 21.299 B. JS utama: `index.js?v=1791194022083` — 200, 363.288 B. Lottie intro: `logo-lottie.json` (CloudFront) — 200, 34.367 B. H1: tidak ada `<h1>` di homepage (`<title>Home - Klara Holm Nine</title>`). Tidak ada cookie banner di markup homepage.

- Keyframes di `styles.css`: `fadein`, `fadeout` (opacity 0↔1), `scaleXIn`/`scaleXOut` (scaleX 0↔1), `letter_enter` (opacity 0→1→0→1), `spinLoader`, `logoIn`/`logoTextIn`/`logoOut`, `homeImageIn` (opacity 0→1 — hanya definisi, tidak dipakai aturan CSS mana pun di file ini), `scrollLine`/`scrollLineX`/`scrollLineXFast`/`scrollLineXFastInv`, `lds-ring`.
- Pemakaian keyframe di aturan CSS: `.is-active .fadeIn { animation: 2s cubic-bezier(0.430, 0.195, 0.020, 1.000) forwards fadein }`; `.is-active .anim--underline:before/after { animation: 1.6s cubic-bezier(0.430, 0.195, 0.020, 1.000) 0s/0.1s forwards scaleXIn }` (default `scaleXOut` 0s); `.preloader div { animation: lds-ring 1.3s cubic-bezier(0.43, 0.195, 0.02, 1) infinite }` (delay -0.45s pada child pertama); `.anim\:scrollLine,2.5s,0s,infinite { animation: scrollLine 2.5s 0s infinite }`; `.anim\:3s,easeOut2,1s,forwards,logoTextIn { animation: 3s var(--alias-easeOut2) 1s forwards logoTextIn }`.
- Transisi di `styles.css` (pilihan): `opacity 0.6s cubic-bezier(0.430, 0.195, 0.020, 1.000)!important`, `transform 0.6s var(--alias-easeOut)`, `opacity 1.3s cubic-bezier(0.43, 0.195, 0.02, 1)`, `opacity 1.1s 0.6s var(--alias-easeOut)`, `all 0.6s/0.5s/0.4s/1.3s var(--alias-easeOut)`, `all 1.3s 0.2s var(--alias-easeOut)`, `transform 1s var(--alias-easeOut)`, `background 0.6s var(--alias-easeOut)`, `color 0.6s var(--alias-easeOut)`, `all 1.8s 1s var(--alias-easeOut)`. Easing: `--alias-easeOut: cubic-bezier(0.430, 0.195, 0.020, 1.000)`.
- Judul proyek (prerender homepage): tiap judul memakai `tween:all,1.3s,0.2s,easeOut` + `shift-y:100% o:0` → `(.is-visible &):o:1 (.is-visible &):shift-y:0` (reveal naik saat masuk viewport, 1,3 detik + delay 0,2 detik). Garis bawah judul: `tween:transform,1s,easeOut` + `(.hover &):scale-x:1` (scaleX 0→1, 1 detik) dengan isi garis `tween:background,0.6s,easeOut`. Link judul: `tween:opacity,0.6s,easeOut` + `(.hover &):c:#fff` (warna ke putih, 0,6 detik).
- Foto preview proyek — template JS live (`index.js`, `block-home`): tidak aktif `scale:0.5 z:1 o:0 tween:all,0.6s,easeOut`; aktif `scale:1 z:2 o:1 tween:transform,1.1s,easeOutQuint`; `<img>` aktif `scale:1 tween:transform,1.1s,easeOutQuint`, tidak aktif `scale:1.2 tween:all,0.6s,easeOut`; `<video>` aktif `scale:1 tween:transform,1.1s,easeOutQuint` (varian menu/tablet memakai `0.9s,easeOutQuint`). Jadi swap masuk 1,1 detik (transform, easeOutQuint — nama easing di sistem tween situs; nilai bezier tidak tertulis di file yang diperiksa), swap keluar 0,6 detik. Perhatian: konstanta `TRANSITION_DURATION = 1.3` di `index.js` hanya dipakai slide galeri halaman detail proyek (`tween:opacity,1.3s,easeOut` pada `[data-project-slide]`), BUKAN preview homepage — jangan dipetakan ke r1/r2.
- Intro (persegi konsentris): Lottie `logo-lottie.json`: `fr` 29,97, `ip` 0, `op` 151 → durasi 5,04 detik (151 frame @ 29,97 fps), `speed="1"`, autoplay. Setelah Lottie selesai (`onLottieComplete` → `hasPlayedIntro`), animasi garis WebGL `playAutoLineAnimation` berjalan 4 langkah: 1200 + 900 + 1000 + 1200 = 4300 ms (easing `[0.455, 0.030, 0.515, 0.955]`), lalu grid `moveOneStep` 21 langkah × `setTimeout 100` = 2,1 detik. Loader: `app-loader` `tween:all,1.3s,easeOut`; kontainer Lottie `tween:opacity,1s,easeOut`. Total urutan intro ≈ 5,04 + 4,3 detik ≈ 9,3 detik — konsisten dengan observasi "layar putih ~10 detik". (`setTimeout(..., 5000)` untuk intro hanya ada sebagai kode yang dikomentari — bukan nilai aktif.)
- About scroll ghosting — `core-multiline` (`index.js`, dipakai `block-about`): `.line { opacity:0; transform:translateY(100%) }`; `.is-active core-multiline.is-ready .line { opacity:1; transform:translateY(0%); transition:1.5s cubic-bezier(0.430, 0.195, 0.020, 1.000) }`; `.is-leaving.to-top .line { opacity:0; transform:translateY(-100%); transition:1.5s … }`; `.is-leaving.to-bottom .line { opacity:0; transform:translateY(100%); transition:1.5s … }` — masuk/keluar 1,5 detik, geser vertikal penuh + fade; dua layer yang tumpang tindih memakai transisi yang sama sehingga ghosting.
- Font: `AkkuratLLWeb` (`@font-face` woff2/woff, bobot 400/500/600/700/800 — hanya nama ini di CSS; ukuran teks fluid `calc(N * var(--unit-fx))`, mis. judul `calc(62 * var(--unit-fx))`, body `calc(15 * var(--unit-fx))`, `9px` (loader).
- Warna: `#fff` (19×), `#000` (11×), `#595959` (4×), `#171717`, `#eeeded`, `#bcbec0`, `#939598` (2×), `#062e37`, `#f5d452`, `#131313`.
- Breakpoint: `428px`, `600px`, `850px`, `1024px`.
- Radius: `100px` (2×), `50%` (1×).
- CATATAN PEMETAAN §8A: r1 hover judul → putih + garis + foto preview swap (BELUM) — terminal-only, bukan kandidat fill. TERPETAKAN ke tiga nilai yang sama-sama ada: judul `tween:opacity,0.6s,easeOut` + `c:#fff` saat hover; garis bawah `tween:transform,1s,easeOut` scaleX 0→1; foto preview swap masuk `tween:transform,1.1s,easeOutQuint` / keluar `tween:all,0.6s,easeOut`. Tetap terminal-only karena baris BELUM. r2 scroll → list naik + foto preview ganti (TERVERIFIKASI) — KANDIDAT FILL. TERPETAKAN penuh: list naik = `tween:all,1.3s,0.2s,easeOut` (`shift-y:100%` → 0, `o:0` → 1, delay 0,2 detik); foto ganti = mask `scale:0.5` → 1 + `o:0` → 1, `tween:transform,1.1s,easeOutQuint` (masuk) / `tween:all,0.6s,easeOut` (keluar), gambar `scale:1.2` → 1. r3 About scroll → layer teks slide/fade overlap ghosting (TERVERIFIKASI) — KANDIDAT FILL. TERPETAKAN penuh ke `core-multiline`: garis teks `opacity 0 + translateY(100%)` → `opacity 1 + translateY(0)`, `transition: 1.5s cubic-bezier(0.430, 0.195, 0.020, 1.000)`; keluar ke atas `translateY(-100%)` / ke bawah `translateY(100%)`, 1,5 detik. r4 hover email underline (BELUM) — terminal-only, bukan kandidat fill. Aturan `.anim--underline` (`scaleXIn 1.6s`, delay 0/0.1s) dan `.ulink:hover:before { transform:scaleX(1) }` ada di `styles.css`, tetapi class keduanya 0× di markup homepage (link email ada di halaman About, bukan homepage) — nilai 1,6 detik tidak terpetakan ke elemen homepage. r5 intro rectangle (BELUM) — terminal-only, bukan kandidat fill. Nilai terukur: Lottie 5,04 detik (151 frame @ 29,97 fps, speed 1) + langkah garis WebGL 1200+900+1000+1200 ms + grid 21×100 ms + loader fade 1,3 detik; total urutan ≈ 9,3 detik, konsisten dengan observasi ~10 detik. Tetap terminal-only karena baris BELUM. r6 hover tidak terjangkau (BELUM) — terminal-only, bukan kandidat fill. Tidak ada nilai.
