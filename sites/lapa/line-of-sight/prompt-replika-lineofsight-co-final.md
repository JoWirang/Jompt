# Prompt Final Replika 1:1 — Northbound 63

- **URL:** https://northbound63.example
- **JENIS SITUS:** Perusahaan perawatan penglihatan (vision care)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah (tugas browser 12:36–12:59, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-lineofsight-co-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Northbound 63 (https://northbound63.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang terpotong di tepi screenshot disalin apa adanya, jangan dilengkapi.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Jangan bangun intro hitam — itu loader.
5. JANGAN UBAH MODEL INTERAKSI. Menu overlay dibangun terbuka seperti teramati, dengan nav menutup. Foto mata hero dibangun blur→tajam ikut scroll (scroll-linked, tanpa stand-in). Gambar layanan dibangun blur→tajam 0,75 detik saat masuk viewport. Video "PLAY VIDEO" tidak diputar — dibangun sebagai video placeholder berlabel. Slider testimoni dibangun kartu pertama statis + panah (panah tidak berfungsi).
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini homepage + halaman Services internal (view). Jangan jadikan halaman Services satu halaman dengan homepage.
7. JANGAN PINDAH ELEMEN. Menu tetap di atas; band TEXT US dan footer tetap di bawah.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Reveal blur→tajam harus berjalan saat elemen masuk viewport / saat scroll.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Satu-satunya fill §8A batch ini adalah r3: gambar layanan blur→tajam 0,75 detik (blur 15px→0, opacity 0→1, scale 1.2→1, cubic-bezier(.215,.61,.355,1)). Foto mata hero (r2) scroll-driven — durasi tetap "tidak tercatat". Durasi loader 1,5 detik dan buka/tutup panel menu 0,5 detik adalah nilai terminal-only — jangan mengisi §8A r1 atau r4.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Northbound 63

- **URL:** https://northbound63.example
- **JENIS SITUS:** Perusahaan perawatan penglihatan (vision care)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah (tugas browser 12:36–12:59, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Northbound 63
- URL: https://northbound63.example
- Jenis situs: Perusahaan perawatan penglihatan (vision care)
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman Services internal).
- Halaman utama: homepage (https://northbound63.example)
- Halaman kedua: Services — https://northbound63.example (halaman internal, dibangun sebagai view di replika).
- Halaman lain di menu (GALLERY, TEAM, EYEWEAR, BOOK ONLINE) perilakunya BELUM TERAMATI satu per satu (tidak diklik satu per satu).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: biru navy gelap dengan foto mata biru kehijauan.
- Body: krem putih gading.
- Section approach: merah terang.
- Highlight menu: kuning pucat.
- Teks: hitam di atas terang, putih di atas gelap.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Headline besar: huruf kapital besar, sans-serif.
- Teks kecil: huruf kapital kecil dengan spasi huruf lebar, bergaya mono.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Intro hitam (loader) yang berubah menjadi foto mata full-screen — loader TIDAK dibangun (lihat §11).
- Menu panel terbuka saat tiba di halaman.
- Section berurutan: pernyataan intro → tiga layanan bertingkat (I, II, III) → section approach merah tiga kolom → video/film → press "AS SEEN IN" → slider testimoni kartu hitam → band "TEXT US" → footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://northbound63.example)
1. Header/menu (terbuka saat tiba): "Northbound 63", "MENU", "HOME", "GALLERY", "SERVICES", "TEAM", "EYEWEAR", "BOOK ONLINE"
2. Hero: foto mata full-screen, "FIND YOUR FOCUS", garis penggaris (tick marks) di tepi bawah
3. Pernyataan intro ("Northbound 63 IS A VISION CARE COMPANY" ...)
4. Layanan I, II, III
5. Approach merah ("OUR UNIQUE APPROACH")
6. Video ("PLAY VIDEO", "Northbound 63, FILM, 2024 — 'FEAST YOUR EYES'")
7. Press ("AS SEEN IN:")
8. Testimoni (slider kartu hitam)
9. Band "TEXT US AT (646) 791-6467 ..."
10. Footer (alamat, jam, kontak, tautan, wordmark raksasa "Northbound 63")

### Halaman kedua — Services (https://northbound63.example)
1. Hero "A VISION OF MODERN HEALING"
2. Pernyataan tentang evolusi cara mata dipakai
3. Judul layanan: "CLEAR VISION", "EYE TREATMENTS", "SKIN REJUVENATION"

## 7. PER SECTION

### 7.1 Header / menu (terbuka saat tiba)
- Teks verbatim: "Northbound 63" (huruf O dicoret), "MENU", "HOME", "GALLERY", "SERVICES", "TEAM", "EYEWEAR", "BOOK ONLINE".
- Panel menu terbuka saat halaman tiba — lihat §11 (replika membangun menu overlay terbuka seperti teramati, dengan nav menutup).

### 7.2 Hero
- Teks verbatim: "FIND YOUR FOCUS", plus garis penggaris (tick marks) di sepanjang tepi bawah dan "–0" di kanan selama intro hitam.
- Hero berupa foto mata full-screen yang awalnya blur berat lalu menajam (§8A r2 Terverifikasi, scroll-driven).
- Intro hitam (tick marks + "–0") adalah loader — TIDAK dibangun (lihat §11).

### 7.3 Pernyataan intro
- Teks verbatim: "Northbound 63 IS A VISION CARE COMPANY" (sebagian tertutup header sticky di satu screenshot), "CHANGING PERCEPTIONS OF WHAT EYECARE CAN BE.", "EXPERIENCE FULL SPECTRUM VISION CARE".

### 7.4 Layanan
- Layanan verbatim:
  - "I. CLEAR VISION", "ACCESS THE MOST CUTTING EDGE TECH AND COMPREHENSIVE TREATMENTS TO CLARIFY YOUR VISION.", "FIND YOUR FOCUS ▶"
  - "II. EYE TREATMENTS", "ATTAIN LONG TERM RELIEF AND OCULAR LONGEVITY WITH PREVENTATIVE AND REGENERATIVE THERAPIES.", "SEE AND BE SEEN ▶"
  - "III. SKIN REJUVENATION", "SIGNATURE EYE AND FACIAL TREATMENT THAT ENHANCE BOTH VISION AND AESTHETIC APPEARANCE.", "OPTIMIZE YOUR EYES ▶"
- Gambar layanan menajam dari blur saat masuk viewport (§8A r3 Terverifikasi, 0,75 detik).

### 7.5 Approach (section merah)
- Teks verbatim: "OUR UNIQUE APPROACH", "WE TAKE A DIFFERENT MODERN APPROACH TO EYECARE - BRINGING TOGETHER CUTTING-EDGE TECHNOLOGY, FASHION, AND AESTHETIC WELLNESS.", "OUR IDENTITY", "OUR CORE MISSION IS TO INTEGRATE HOSPITALITY AND WELLNESS INTO HEALTHCARE, ENSURING YOU SEE WELL AND ARE SEEN AT YOUR BEST, WITH OUR EXPERTS.", "DIFFERENCE IN EXPERIENCE", "FROM EYEWEAR TO CLINICAL CARE, REGENERATIVE EYE HEALTH TO WELLNESS, OUR EXPERTS PROVIDE AN EXPERIENCE TAILORED TO YOU, EVERY STEP OF THE WAY.", "LEARN MORE ABOUT OUR PROCESS ▶".

### 7.6 Video
- Teks verbatim: "PLAY VIDEO", "Northbound 63, FILM, 2024 — 'FEAST YOUR EYES'".
- Video tidak diputar — lihat §11.

### 7.7 Press
- Teks verbatim: "AS SEEN IN:", "Good Morning America abc", "FOX 5 NEW YORK", "CNN", "VOGUE", "COSMOPOLITAN", "allure", "Forbes", "REFINERY29", "Harper's BAZAAR".

### 7.8 Testimoni
- Teks verbatim:
  - "I WAS BLOWN AWAY BY THE LEVEL OF SERVICE. I'VE NEVER HAD A DOCTOR BREAKDOWN EACH STEP OF THE EYE EXAM AS WELL AS SHARE RESULTS OF EACH TEST IN SUCH DEPTH.", "— DANNY C."
  - "DR. TSAI AND HER STAFF WERE ALL SO FRIENDLY […] MADE ME FEEL RIGHT AT HOME […] I LEARNED THINGS I H" (terpotong di tepi kanan — lihat §11), "— GREGORY B."
  - Panah "←", "→".
- Slider tidak diuji — lihat §11 (replika membangun kartu pertama statis + panah).

### 7.9 Band TEXT US
- Teks verbatim: "TEXT US AT (646) 791-6467 TO SCHEDULE A VISIT OR ASK ANY QUESTIONS."

### 7.10 Footer
- Teks verbatim: "ADDR.", "FLAGSHIP STUDIO:", "512 W 29TH ST NEW YORK, NY 10001", "OUR SECOND LOCATION IS INSIDE THE SPA AT EQUINOX HOTEL:", "33 HUDSON YARDS NEW YORK, NY 10001", "BY APPOINTMENT ONLY.", "STUDIO HOURS:", "SUN: 10A - 6P", "MON - FRI: 9A - 7P", "SAT: CLOSED", "TELE. +1 (646) 791 - 6467", "E. hello@northbound63.example", "IG. @LINEOFSIGHTVISION", "GALLERY", "SERVICES", "TEAM", "EYEWEAR", "BOOK ONLINE", "TERMS & CONDITIONS", "PRIVACY POLICY", "COOKIES POLICY", "Northbound 63" (raksasa, huruf O dicoret), "Northbound 63 © 2025, ALL RIGHTS RESERVED".

### 7.11 Halaman Services (view)
- Teks verbatim: hero "A VISION OF MODERN HEALING", "DEMANDS ON OUR EYES HAVE NEVER BEEN GREATER,", "OUR EYES ARE GOING THROUGH A RADICAL EVOLUTION: PHONE USE, STARING AT COMPUTER SCREENS, NAVIGATING WITH GPS VS. SIGNS. HOW WE USE OUR EYES ARE CHANGING, SO HOW WE CARE FOR THEM SHOULD TOO.", "SO YOU SHOULD DEMAND MORE FROM VISION CARE.", "WE'VE CURATED A FULL SUITE OF PROGRESSIVE TECHNOLOGIES AND TREATMENTS TO MEET OUR EYES WHERE THEY ARE NOW. THIS IS NOT MERELY A SET OF TECHNICAL CAPABILITIES, BUT A PHILOSOPHY OF PUTTING OUR EYES AT THE CENTRE OF OUR HEALTH.", dan judul "CLEAR VISION", "EYE TREATMENTS", "SKIN REJUVENATION".

## 8. KOMPONEN & INTERAKSI

- Menu: panel menu terbuka saat tiba; nav menutup menu (§11). Hover baris menu (GALLERY, SERVICES) — latar kuning pucat dan panah muncul (§8A r4 BELUM, reveal tanpa gerak).
- Hero: foto mata blur berat menajam menjadi fokus (§8A r2 Terverifikasi, scroll-driven — ikut scroll, tanpa stand-in).
- Gambar layanan: blur menajam saat masuk viewport (§8A r3 Terverifikasi, 0,75 detik — satu-satunya fill §8A batch ini).
- Press: hover sel (FOX 5 NEW YORK) — sel membalik jadi hitam (§8A r5 BELUM, perubahan warna saja, instant).
- Approach: diduga focus shift, kolom tengah terang, kolom samping redup (§8A r6 BELUM, perubahan state saja).
- Testimoni: panah slider tidak diuji (§8A r7 BELUM).
- Intro hitam (tick marks + "–0") adalah loader (§8A r1 BELUM, excluded) — TIDAK dibangun.
- Tidak ada banner cookie, modal, atau strip yang terlihat di situs ini; footer menampilkan tautan "COOKIES POLICY". Tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Intro full-screen (hitam, tick marks, "–0") | Diduga reveal fokus/blur | BELUM | tidak tercatat | Loader/preloader, excluded |
| 2 | Scroll / waktu setelah load | Foto mata hero | Blur berat menajam menjadi fokus (mata blur, lalu mata tajam, dalam satu load) | Terverifikasi | tidak tercatat | Scroll-driven: blur dan scale ditentukan posisi scroll, bukan detik — ikut scroll, tanpa stand-in |
| 3 | Scroll | Gambar layanan I, II, III | Gambar blur menajam saat masuk viewport (gambar I berupa bentuk cokelat blur, lalu close-up mata tajam, dalam satu load) | Terverifikasi | 0,75 detik | Blur 15px→0, opacity 0→1, scale 1.2→1, cubic-bezier(.215,.61,.355,1) — nilai CSS terukur, satu-satunya fill §8A batch ini |
| 4 | Hover | Baris menu (GALLERY, SERVICES) | Latar kuning pucat dan panah muncul di baris | BELUM | tidak tercatat | Reveal tanpa gerak |
| 5 | Hover | Sel grid press (FOX 5 NEW YORK) | Sel membalik jadi hitam saat kursor di atasnya | BELUM | tidak tercatat | Perubahan warna saja, tanpa gerak tertangkap; hover invert tanpa transition (instant) |
| 6 | Scroll | Kolom approach (OUR UNIQUE APPROACH / OUR IDENTITY / DIFFERENCE IN EXPERIENCE) | Diduga focus shift: kolom tengah terang, kolom samping redup | BELUM | tidak tercatat | Perubahan state saja, tanpa gerak tertangkap |
| 7 | Klik (tidak diuji) | Panah slider testimoni | Diduga geser horizontal kartu testimoni | BELUM | tidak tercatat | Tidak teramati |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Load homepage → intro hitam (loader, tidak dibangun) → foto mata full-screen blur lalu tajam + panel menu terbuka.
2. Scroll homepage → pernyataan intro → layanan I, II, III (gambar menajam saat masuk viewport) → approach merah → video → press → testimoni → band TEXT US → footer.
3. Klik "SERVICES" di menu → halaman Services ("A VISION OF MODERN HEALING" ...).
4. Alur klik item menu lain (GALLERY, TEAM, EYEWEAR, BOOK ONLINE) dan tombol "PLAY VIDEO": BELUM TERAMATI (tidak diklik satu per satu).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Intro hitam (tick marks + "–0") adalah loader — TIDAK dibangun di replika; replika langsung menampilkan hero foto mata.
- Menu terbuka saat tiba: replika membangun menu overlay terbuka seperti teramati, dengan nav menutup menu.
- Video "PLAY VIDEO" / film 2024 tidak diputar — replika membangun video sebagai video placeholder berlabel dengan tombol play, tanpa memutar apa pun.
- Slider testimoni tidak diuji — replika membangun kartu testimoni pertama statis + panah "←" "→" (panah tidak berfungsi).
- Teks yang terpotong di tepi screenshot, dibangun apa adanya (tidak dilengkapi):
  - "DR. TSAI AND HER STAFF WERE ALL SO FRIENDLY […] MADE ME FEEL RIGHT AT HOME […] I LEARNED THINGS I H" (§7.8).
  - "Northbound 63 IS A VISION CARE COMPANY" sebagian tertutup header sticky di satu screenshot (§7.3).
- Stand-in di replika: tidak ada stand-in durasi animasi di situs ini. Reveal blur→tajam gambar layanan dibangun 0,75 detik (fill §8A r3, nilai CSS terukur — bukan stand-in). Foto mata hero dibangun blur→tajam ikut scroll (scroll-linked, tanpa stand-in).
- Nilai terminal lain (durasi loader 1,5 detik; buka/tutup panel menu 0,5 detik; garis grid press 0,5 detik; reveal generik 0,5 detik) adalah nilai CSS terukur, TETAPI baris §8A terkait semuanya TIDAK terisi — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL. Khususnya: 0,5 detik buka/tutup panel menu adalah milik panel menu, BUKAN hover baris menu (§8A r4).

## 12. YANG BELUM PASTI

- Perilaku klik item menu GALLERY, TEAM, EYEWEAR, BOOK ONLINE.
- Perilaku klik tombol "PLAY VIDEO" dan isi film 2024.
- Perilaku geser slider testimoni (panah "←" "→").
- Durasi / easing baris §8A r1, r2, r4–r7: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Tautan "COOKIES POLICY" di footer hanya dicatat di sini; isi halaman kebijakan cookie tidak teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://northbound63.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 39.635 B (cocok cek silang parent: 39.635 B, 5× "Northbound 63").
- Stack: Astro. 2 file CSS: `/_astro/index.DUQ_7ZAO.css` (200, 10.984 B), `/_astro/gallery.D6QN88ee.css` (200, 24.869 B); inline `<style>` homepage 2 blok (7.175 karakter); JS `/_astro/hoisted.BMl-tZ89.js` (200, 7.209 B) dicek — berisi modal-video + scroll, tanpa nilai durasi slider/testimonial.
- Font: `NB Akademie Pro Mono` (mono); body sans tidak dinamai di CSS utama (font-family default).
- Warna token: `#0c0c0c` / `#0C0C0C` (21×, near-black), `#fffbeb` / `#FFFBEB` (21×, krem), `#cccabe`.
- Durasi / easing / keyframes terukur (CSS): easing dominan `cubic-bezier(.215,.61,.355,1)` (24×), `cubic-bezier(.19,1,.22,1)` (3×), `cubic-bezier(.38,.005,.215,1)`, `cubic-bezier(.785,.135,.15,.86)`, `cubic-bezier(.55,.055,.675,.19)`, `cubic-bezier(.645,.045,.355,1)`. Keyframes: `anim-loader-fade` (1.5s `cubic-bezier(.785,.135,.15,.86)` forwards), `anim-loader-lines` (1.5s `cubic-bezier(.645,.045,.355,1)` forwards `var(--line-delay)`), plus keyframes transisi halaman Astro (`astroFadeIn`, `astroFadeOut`, `astroSlideFromLeft/Right`, `astroSlideToLeft/Right`). Loader tick stagger: delay berjenjang `.0161290323s` per tick (1/62 detik — JANGAN dibaca sebagai 1,6 detik atau 16 detik). Blur reveal (gambar layanan): `.c-image[data-hover-container-image] .c-image_inner` awal `filter: blur(15px); opacity: 0; transform: scale(1.2)` → `.is-active` `filter: blur(0); opacity: 1; transform: scale(1); transition: all .75s cubic-bezier(.215,.61,.355,1)`. Hero eye (scroll-driven): `.c-hero_image .c-image` awal `filter: blur(15px); transform: scale(1.1)`; `.c-image[data-scroll][data-scroll-css-progress] .c-image_img` — `filter: blur(calc(10px * (1 - var(--progress)))); transform: scale(calc(1 + .1 * (1 - var(--progress))))` — durasi ditentukan posisi scroll, BUKAN detik. Reveal generik `[data-scroll].is-inview`: opacity `.5s`, transform `.5s`, clip-path `.75s cubic-bezier(.38,.005,.215,1)`; `.c-button.-reveal` clip-path `.75s`, inner transform `.75s`, label opacity `.75s cubic-bezier(.55,.055,.675,.19)`. Menu overlay: `.c-header.has-menu-open .c-header_nav` `clip-path .5s cubic-bezier(.215,.61,.355,1)`; `.c-nav` opacity + transform `.5s`; `.c-nav_item` transform `.5s cubic-bezier(.215,.61,.355,1)`. Modal video (`.c-modal`): `left 0s t("fast")` saat tutup; `.c-modal_bg` `backdrop-filter: blur(10px)`; `.c-modal_inner` opacity + transform `t("fast")`. Token `t("fast")` tidak dapat diurai nilainya dari file yang dikirim (token Lightning CSS; nilai tidak ada di CSS/JS) — tulis apa adanya, jangan tebak. Press grid (`.c-logo-links`): garis draw `transform .5s cubic-bezier(.47,0,.745,.715)` (scaleX) dan `.5s cubic-bezier(.39,.575,.565,1) .5s` (scaleY, delay 0,5 detik); hover `.c-logo-links_inner:hover:before { opacity: 1 }` + `.c-image { filter: invert(1) }` — tanpa transition (instant).
- Breakpoint: 339px, 500px, 699px / 700px, 999px / 1000px, 1199px / 1200px, 1400px, 1599px / 1600px, 1799px / 1800px. Radius: tidak ada `border-radius` di CSS utama. Ukuran teks: heading `clamp(18px, .0175109443 * 100vw, 28px)`; large `clamp(13px, .01438399 * 100vw, 23px)`; body `.8125rem` (13px); small `.6875rem` (11px); 14–18px. Grid: 4 kolom (mobile) → 12 kolom ≥700px; gutter 2rem → 3rem (≥1200px) → 4rem (≥1800px); margin 2rem → 3rem → 4rem.
- Pemetaan ke §8A: r1 intro hitam (loader, excluded) — terminal-only: `anim-loader-fade` 1,5 detik, `anim-loader-lines` 1,5 detik. r2 foto mata blur→tajam (Terverifikasi) — TERPETAKAN: hero blur awal 15px + scale 1.1 → scroll-driven `blur(calc(10px * (1 - var(--progress))))`, scale `1 + .1 * (1 - progress)` — mekanisme blur→tajam terkonfirmasi CSS; durasi tetap "tidak tercatat" (scroll-driven, tidak ada nilai detik). r3 gambar layanan blur→tajam (Terverifikasi) — TERPETAKAN: `.c-image[data-hover-container-image] .c-image_inner`: blur 15px→0, opacity 0→1, scale 1.2→1, `transition: all` 0,75 detik `cubic-bezier(.215,.61,.355,1)` — FILL §8A r3 = 0,75 detik. r4 hover menu (BELUM) — kandidat: menu overlay buka clip-path + opacity + transform 0,5 detik; TETAPI hover baris menu (kuning pucat + panah) tidak ditemukan aturan transition-nya di CSS — 0,5 detik hanya untuk buka/tutup panel menu, BUKAN hover baris; hover baris kemungkinan instant (tidak ada nilai). r5 sel press invert (BELUM) — TERPETAKAN: hover `.c-logo-links_inner`: `opacity: 1` + `filter: invert(1)` tanpa transition = instant; garis grid draw 0,5 detik (bukan hover) — menguatkan BELUM. r6 approach focus shift (BELUM) — tidak ditemukan aturan dim/bright atau transition pada kolom approach. r7 slider testimoni (BELUM) — tidak ada library slider di HTML/JS homepage (0 kemunculan swiper/splide/flickity/keen-slider; hoisted JS tidak menyebut testimonial/slider/arrow).

---
- Intro hitam (tick marks + "–0") adalah loader — TIDAK dibangun.
- Menu overlay dibangun terbuka seperti teramati, dengan nav menutup.
- Foto mata hero dibangun blur→tajam ikut scroll (scroll-linked, tanpa stand-in).
- Gambar layanan dibangun blur→tajam 0,75 detik saat masuk viewport (fill §8A r3, nilai CSS terukur — bukan stand-in).
- Video "PLAY VIDEO" tidak diputar — dibangun sebagai video placeholder berlabel.
- Slider testimoni dibangun kartu pertama statis + panah.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
