# Spesifikasi Replika 1:1 — Atelier Nord Two — https://ateliernordtwo.example

Gabungan No. 564 (DPS batch 73, OnePageLove; DPS #364). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, klik "MIX IT UP!", reload, satu halaman kedua dibuka (savian.bio, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Strip cookie kecil di bawah tidak menutupi halaman dan tidak diklik.

## 1. Identitas

- Nama situs: Atelier Nord Two
- URL: https://ateliernordtwo.example
- Jenis: situs portofolio web developer, satu homepage panjang + halaman kedua proyek eksternal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Struktur

- Hero, paragraf about, "Projects." dengan screenshot proyek, "Testimonials." (slider), "Skills." dalam kotak ber-outline oranye, "Contact.", dan footer.
- Hero: heading besar dengan blob oranye tidak beraturan di belakang bagian kiri; kanan atas "about me", "testimonials", dan tombol ungu "MIX IT UP!"; kiri atas badge kecil "One Page Love Award".
- Urutan halaman: hero — about — Projects. — Testimonials. — Skills. — Contact. — footer.

## 3. Warna

- Latar arang gelap; heading putih besar dan tebal; blob oranye dan aksen ungu; isi huruf putih tipis yang kecil.
- Kursor berupa lingkaran putih yang mengikuti pointer.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading memakai huruf sans-serif putih yang sangat besar dan tebal; huruf di atas blob tampak ungu, di tempat lain putih.
- Isi memakai huruf sans-serif putih yang tipis dan kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh; hero memenuhi layar.
- Bagian "Projects." menampilkan screenshot proyek; "Skills." dalam kotak ber-outline oranye.
- Tombol "MIX IT UP!" fixed di kanan atas.

## 6. Komponen

- Tombol "MIX IT UP!" (ungu, kanan atas).
- Tautan "about me" dan "testimonials" (kanan atas).
- Badge "One Page Love Award" (kiri atas).
- Kursor lingkaran putih yang mengikuti pointer.
- Daftar proyek dengan screenshot.
- Slider "Testimonials.".
- Kotak "Skills." ber-outline oranye.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "One Page Love Award"
- "about me" / "testimonials" / "MIX IT UP!"
- "GOOD MORNING, I AM Atelier Nord Two"
- "I'm a web developer, living and working in London. I have more than 6 years of experience in buildin"
- "I have worked with various clients in different business areas - corporate, fashion, hospitality, ar"
- "I'm also a Front End teacher at the #1 rated coding bootcamp - Le Wagon and a lead speaker for many of the workshops organised by them."
- "Drop me a line if you are interested in working with me!"
- "hello@ateliernordtwo.example"
- "Projects."
- "saván" / "LUXURY INSPIRED BY NATURE"
- "Preto" / "BRAZILIAN STEAKHOUSE"
- "Testimonials."
- "Atelier Nord Two is a delightful developer to work with. She is a dedicated problem solver who has the rare abi"
- "Skills." — "Front End Development", "HTML, CSS, Javascript, React, Typescript", "Webflow Development", "Wordpress Development", "Web Design"
- "Contact."
- "hello@ateliernordtwo.example"
- "© 2022 | ateliernordtwo.example"

## 8. Animasi

- Load: layar oranye solid dengan monogram putih kecil, lalu hero gelap muncul.
- Scroll reveal: heading "Projects." dan gambar proyek muncul sebagian dulu (blok oranye menutupi sebagian gambar proyek) lalu penuh saat masuk viewport.
- Hover 2× pada "MIX IT UP!" dan "testimonials": kursor lingkaran putih jadi hijau di atas "MIX IT UP!"; tidak ada perubahan lain yang terlihat.
- Klik "MIX IT UP!": ganti tema instan — blob oranye jadi pink pucat, tombol ungu jadi kuning, huruf di atas blob jadi kuning; selesai dalam screenshot berikutnya tanpa gerakan teramati.
- Reload: tema oranye kembali (reset state).
- Custom cursor: lingkaran putih mengikuti pointer sepanjang kunjungan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — layar oranye solid + monogram lalu hero gelap | BELUM TERAMATI | tidak tercatat | Layar loading, bukan gerakan terverifikasi |
| 2 | Scroll reveal — heading "Projects." + gambar proyek | Terverifikasi | 0.7s ease-out lalu 0.7s ease-in (cover scaleY) + 0.6s (gambar opacity) | Muncul sebagian dulu (blok oranye menutupi sebagian) lalu penuh saat masuk viewport; nilai dari ScrollMagic |
| 3 | Hover 2× — kursor jadi hijau di atas "MIX IT UP!" | BELUM TERAMATI | tidak tercatat | Hover state (ganti warna kursor), tanpa gerakan teramati |
| 4 | Klik "MIX IT UP!" — ganti tema instan | BELUM TERAMATI | tidak tercatat | Blob oranye→pink pucat, tombol ungu→kuning, huruf di atas blob jadi kuning; selesai instan |
| 5 | Reload — tema oranye kembali | BELUM TERAMATI | tidak tercatat | Reset state, bukan animasi |
| 6 | Custom cursor — lingkaran putih mengikuti pointer | Terverifikasi | 0.3s | Mengikuti pointer sepanjang kunjungan; nilai dari TweenLite follow |

Terverifikasi: 2 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- savian.bio — EKSTERNAL: https://ateliernordtwo.example ("Savian - Luxury inspired by nature") — didokumentasikan saja, TIDAK dibangun.
- Teks verbatim yang terlihat:
  - "saván"
  - "LUXURY INSPIRED BY NATURE"
  - "(1) OVERVIEW" / "(2) OUR STORY" / "(3) LOOKBOOK" / "(4) CONTACT"
- Halaman kedua berupa foto bulu hitam satu layar penuh dengan "saván" krem serif miring di tengah. Form kontaknya tidak diisi.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- H1 tidak terbaca di screenshot; heading hero yang terlihat "GOOD MORNING, I AM Atelier Nord Two" dibangun sebagai teks. Di HTML mentah situs asli tidak ada H1 (shell React; heading hero = h2).
- Sapaan BERUBAH menurut jam (kode JS: getHours <12 → "morning") — "GOOD MORNING" terlihat pukul 04:45–04:47, konsisten. Di build, sapaan dibangun sebagai teks statis sesuai observasi; varian siang/sore ada di kode tetapi tidak teramati.
- Kontradiksi dua arah — warna loader: observasi menyebut layar loading "oranye" solid, sedangkan CSS terukur `.page-loader` berwarna pink pucat (lihat section INSPEKSI TERMINAL pada prompt final). Keduanya dicatat apa adanya; build tidak memakai layar loading.
- Klik "MIX IT UP!" = ganti tema instan (§8A BELUM, tanpa gerakan). Di build, tema oranye default dipakai dan klik tombol mengganti tema sebagai state instan tanpa durasi: blob jadi pink pucat, tombol jadi kuning, huruf di atas blob jadi kuning.
- Kandidat terminal (tidak dipetakan ke §8A): `.page-loader` delay 1.5s + huruf hero 1s (stagger) = kandidat load BELUM; dekorasi tombol .2s ease-out = hover dekorasi, bukan perubahan warna kursor; ganti tema = state React, tanpa transition warna di CSS.
- Foto-foto proyek di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Akhir paragraf about terpotong di screenshot (lihat §12); teks yang terpotong tidak dilengkapi — dua kalimat about dan satu kutipan testimonial di §7 dikutip sampai huruf terakhir yang terbaca saja.
- Scroll reveal cover (§8A baris 2, Terverifikasi): nilai terukur dua fase — cover scaleY 0.7s ease-out lalu 0.7s ease-in + gambar opacity 0.6s. Di build disederhanakan jadi satu fase tersingkap 0.7s ease-out + opacity gambar 0.6s; penyederhanaan ini diungkap di sini dan di laporan-beda.

## 12. Yang TIDAK direplika / tidak teramati

- Wording H1: tidak terbaca di screenshot — tidak masuk build.
- Akhir paragraf about: terpotong di screenshot — ujung kalimat tidak dilengkapi dan tidak dibangun.
- Ikon sosial footer: tidak terbaca di screenshot — tidak dibangun.
- Halaman kedua savian.bio (eksternal): didokumentasikan saja di §9, TIDAK dibangun.
- Strip cookie kecil di bawah: "This website uses cookies." dengan tombol oranye "I understand" — tidak menutupi halaman, tidak diklik, hanya dicatat di sini, TIDAK dibangun.
- Tidak ada pop-up atau chat widget yang terlihat; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 4.620 byte (shell React). CSS: 1 file — `/static/css/main.c8041263.chunk.css`, HTTP 200, 33.614 byte (366 rule). JS tambahan (hanya untuk pemetaan animasi JS: cursor, scroll reveal, hero): `/static/js/main.935bb7c5.chunk.js`, HTTP 200, 47.143 byte.

- Durasi / easing / keyframes — CSS (dengan selector + konteks):
  - `.project-wrapper .project` dan `.project--image` — `transition: .6s ease-out`
  - `.project-wrapper .project--cta` / `.project--cta-text` / `.arrow` — `transition: .6s`; `.arrow` `transition-delay: .1s`
  - `.project-wrapper:hover .project` — `opacity: .4; transform: scale(.9)`; `:hover .project--image` — `transform: scale(1.2) !important`; `:hover .project--cta` — `opacity: 1`
  - `.project-wrapper .corner-decoration` (≥778px) — `transition: .3s ease-in`
  - `.intro__shape` (blob oranye) — `animation: morph 7s linear infinite`
  - `.contact a` — `transition: color .4s`; `.contact .arrow` — `transition: .4s`
  - `.swiper-button-next, .swiper-button-prev` — `transition: .3s ease-out`
  - `.slide-item-animate` — `transition-duration: .4s; transition-timing-function: ease-out`; `.swiper-slide-active .slide-item-animate` — `opacity: 1; transform: none` (dari `translateX(35px); opacity: 0`)
  - `.swiper-slide-active .testimonial__content__text` `transition-delay: .3s`; `.testimonial__avatar` `.4s`; `.testimonial__author__name` `.5s`; `.testimonial__author__title` `.8s`
  - `.heart-icon` — `animation: heartAnimation 1.5s infinite`
  - `.page-loader` — `animation-delay: 1.5s` (tanpa animation-name/duration di rule ini)
  - `.close-overlay-button` — `transition: .4s ease-in`
  - `.about h4 a .underline`, `.about .about__contact a .underline`, `.nav-link .underline` — `transition: .3s ease-in`
  - `.activate-color-change__decoration` — `transition: .2s ease-out`; `.activate-color-change:hover .activate-color-change__decoration` — `transform: translate(5px, -5px)`
  - `.swiper-pagination` — `transition: opacity .3s`; bullets — `transition: transform .2s, top/left/right .2s`
  - `.swiper-lazy-preloader` — `animation: swiper-preloader-spin 1s linear infinite`
  - `@keyframes`: morph (border-radius blob: 42% 68% 70% 30%/45% 45% 55% 55% → 38% 58% 60% 36%/48% 50% 60% 57% → 41% 62% 65% 32%/46% 47% 57% 56% → kembali), heartAnimation (scale 1→1.2→1.1), animate-triangle-top, animate-triangle-bottom, swiper-preloader-spin
  - Easing: `ease-out` 7×, `ease-in` 5×, `linear` 6× (termasuk morph 7s + preloader-spin 1s); cubic-bezier 0×.
  - Durasi lain dalam properti transition/animation: 0.4s (8×), 0.3s (7×), 0.2s (7×), 0.6s (5×), 1s (2×), 1.5s (2×), 7s (1×).
- Durasi terukur — JS chunk (GSAP + ScrollMagic, di luar CSS):
  - Custom cursor: `document.addEventListener("mousemove", ...)` → `TweenLite.to(cursor, .3, { left: pageX-12.5px, top: pageY-... })` — kursor mengikuti pointer dengan durasi **0.3s**; elemen `div.cursor` (borderColor = warna tema aktif), tidak dirender di mobile.
  - Scroll reveal proyek: `ScrollMagic.Scene({ triggerElement, triggerHook: .7, reverse: false })` — tween: cover `scaleY 0.7s easeOut`, lalu `scaleY 0.7s easeIn`, gambar `from opacity 0 .6s` pada label `"reveal"`.
  - Hero split-text: `setTimeout(..., 1500)` lalu per huruf `from 1s { x: 50, opacity: 0, easeOut, delay: .5 + .025 × index }` (SplitText chars).
  - Parallax: `new Rellax(".rellax", { center: true })` — tanpa durasi (scroll-driven).
  - Tema: state React `mainColor: "orange"`, `subColor: "darkviolet"`; tombol "MIX IT UP!" memanggil `activateColorChange` (ganti state, tanpa transition warna di CSS).
- Font: Poppins, sans-serif (3×); Open Sans (1×); Dancing Script, cursive (1×); swiper-icons (2×).
- Warna token (hex): #fff (19×), #2a2a2a (10×, charcoal), #ffb5b5 (9×, pink pucat — `.page-loader` + `.corner-decoration`), #000 (6×), #ffb961 (3×, oranye), #007aff, #bf3c57. Tema di JS: mainColor "orange", subColor "darkviolet" (nama warna, bukan hex).
- Breakpoint: min-width 340, 480, 778, 1049, 1300px.
- Border-radius: blob morph (nilai % kompleks, lihat `@keyframes morph`); 50% (4×); 10px (2×); `0 50px 0 0` (1×); tombol MIX IT UP `border-top-left-radius: 35%; border-bottom-right-radius: 35%`.
- Ukuran teks: `.intro h2` ("GOOD MORNING, I AM Atelier Nord Two") 43px → 50px (≥340px) → 90px (≥480px) → 120px (≥778px) → 160px (≥1300px); `h3` 110px (≥1300px); `.testimonial__content .quote` 100px (≥778px); `.dot` 100px; body 14px (5×) / 15px (4×) / 16px (3×) / 20px (4×).
- Class H1 / container / grid: TIDAK ADA `<h1>` di HTML mentah (shell React; heading hero = `h2.intro h2`). TIDAK ADA class `.container` / `.grid` di shell. Inline style: tidak ada di shell.
- Inline style relevan / elemen fixed:
  - `.page-loader` — `background-color: #ffb5b5; position: fixed; top: 0; bottom: 0; left: 0; right: 0; z-index: 1000; display: flex; justify-content: center; align-items: center; animation-delay: 1.5s` (layar loading pink pucat penuh — observasi menyebut "layar oranye solid"; warna loader di CSS adalah #ffb5b5, dicatat apa adanya).
  - `.intro__shape` — blob `position: absolute; width: 220px; height: 220px` (40vw ≥778px, 30vw ≥1300px), `border-radius: 39% 60% 72% 30%/48% 48% 56% 54%`, `animation: morph 7s linear infinite`.
  - `.activate-color-change` (tombol MIX IT UP!) — `position: fixed; right: 30px; top: 80px; z-index: 10`.
- CATATAN PEMETAAN §8A: (1) load — kandidat, belum dipetakan: `.page-loader` `animation-delay: 1.5s` + JS `setTimeout 1500ms` lalu huruf hero `from 1s { x: 50, opacity: 0, delay .5 + .025×index }` — delay 1.5s cocok dengan jeda loader→hero, tapi observasi tidak mencatat animasi huruf per karakter, dan warna loader CSS (#ffb5b5 pink) berbeda dari "oranye" yang teramati. (2) scroll reveal — TERPETAKAN: ScrollMagic Scene `triggerHook: .7` + tween cover `scaleY 0.7s easeOut` → `scaleY 0.7s easeIn` + gambar `opacity 0→1 dalam 0.6s` (label "reveal") — cocok dengan "blok menutupi sebagian lalu penuh". (Catatan: blok penutup di observasi disebut oranye; di CSS `.corner-decoration` #ffb5b5 dengan `transition: .3s ease-in` — kandidat tambahan, belum dipetakan.) (3) hover 2× — kandidat, belum dipetakan: `.activate-color-change__decoration` `transition: .2s ease-out` + `:hover transform: translate(5px,-5px)` hanya untuk dekorasi tombol; perubahan warna kursor (borderColor = warna tema) diatur JS state, tanpa durasi CSS. (4) klik "MIX IT UP!" — tidak terpetakan sebagai animasi: ganti tema = pergantian state React (`mainColor`/`subColor`), tanpa transition warna di CSS; satu-satunya durasi terkait tombol adalah `.2s ease-out` pada dekorasi hover. Konsisten dengan status BELUM (instan). (5) reload — sama dengan (1): kandidat, belum dipetakan. (6) custom cursor — TERPETAKAN: JS `mousemove` → `TweenLite.to(cursor, .3, { left, top })` — durasi follow **0.3s**; elemen `div.cursor`, borderColor mengikuti warna tema aktif.
