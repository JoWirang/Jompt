# Spesifikasi Replika 1:1 — Vectora Craft (824)

- **URL:** https://vectoracraft.example
- **JENIS SITUS:** Studio lanskap & jasa berkebun (landscape studio & gardening services)
- **Tanggal observasi:** 29 Nov 2026 ~11:54 Makkah (tugas browser 11:32–11:54, cloud Env 1)
- **Sumber:** laporan inspeksi DPS batch-125-dps-lapa (laporan-inspeksi-batch-125-dps.md)
- **Status observasi:** PARTIAL cookie #29 (0/1)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: Vectora Craft
- URL: https://vectoracraft.example
- Jenis situs: Studio lanskap & jasa berkebun
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman (nav: HOME, SERVICES, PROJECTS, CONTACT).
- Halaman utama: homepage (https://vectoracraft.example)
- Halaman kedua: tidak teramati — halaman kedua tertunda (butuh keputusan Jo, lihat §11).
- Tautan SERVICES, PROJECTS, CONTACT dan pemilih bahasa CA / EN / ES: tujuan tidak tercatat di laporan (tidak diklik / tidak di-hover dua kali).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar hijau gelap pekat.
- Huruf raksasa "Vectora Craft": putih pudar (off-white), huruf kapital bergaya serif.
- Leaf line-art: hijau terang, garis tipis, di kiri atas dan kanan bawah.
- Bar navigasi: kecil, terang.
- Kotak dialog cookie: putih, tombol hijau gelap.
- Ikon WhatsApp: terlihat di kanan bawah (tanpa teks).

## 4. TIPOGRAFI

(described, no font names published)

- Judul raksasa "Vectora Craft": sangat besar, huruf kapital bergaya serif.
- Navigasi: kecil, huruf kapital, sans polos.
- Teks marquee bawah: huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Bar navigasi kecil dan terang di atas: "HOME", "SERVICES", "PROJECTS", "CONTACT", "CA", "EN", "ES" ("EN" digarisbawahi; "HOME" tampil di atas panel terang).
- Hero: kata raksasa "Vectora Craft" memenuhi layar; huruf "R" pertama sebagian tertutup leaf line-art di kiri atas.
- Leaf line-art juga terlihat di kanan bawah.
- Strip marquee di bawah halaman, teksnya terpotong di kedua tepi.
- Dialog cookie menutupi kiri bawah halaman.
- Ikon WhatsApp di kanan bawah.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://vectoracraft.example)
1. Bar navigasi — "HOME", "SERVICES", "PROJECTS", "CONTACT", "CA", "EN", "ES"
2. Hero — giant "Vectora Craft" dengan leaf line-art
3. Strip marquee bawah — fragmen "…dscape Studio & Gardening Services" dan "Landscape Stud…"
4. Dialog cookie (kiri bawah) — teks Spanyol, tombol "ACEPTAR", "DENEGAR", "PREFERENCIAS"
5. Ikon WhatsApp (kanan bawah)

### Halaman kedua
- Tidak teramati (tertunda, butuh keputusan Jo).

## 7. PER SECTION

### 7.1 Bar navigasi
- Verbatim: "HOME", "SERVICES", "PROJECTS", "CONTACT", "CA", "EN", "ES" ("EN" digarisbawahi; "HOME" ditampilkan di atas panel terang).

### 7.2 Hero
- Verbatim: giant "Vectora Craft" (huruf "R" pertama sebagian tertutup leaf line-art di kiri atas).

### 7.3 Marquee bawah
- Verbatim, terpotong di kedua tepi: "…dscape Studio & Gardening Services" (di tengah) dan "Landscape Stud…" (di kanan) [terpotong di screenshot, tidak dilengkapi].

### 7.4 Ikon WhatsApp
- Ikon WhatsApp terlihat di kanan bawah (tanpa teks).

## 8. KOMPONEN & INTERAKSI

- Load: hanya load pertama yang teramati. Dialog cookie menutupi kiri bawah homepage; sesuai aturan cookie, tidak ada tombol dialog yang diklik dan situs di-skip setelah load pertama.
- Scroll: tidak teramati (tertunda).
- Hover: tidak teramati (tertunda).
- Halaman kedua: tidak teramati (tertunda).
- Marquee bawah: hanya satu frame yang terlihat, jadi geraknya tidak terverifikasi dari observasi browser.
- Tidak ada banner cookie yang diklik; dialog cookie TIDAK dibangun di replika.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Seluruh homepage | Tidak ada gerak yang teramati | BELUM | tidak tercatat | Situs di-skip setelah load pertama per aturan cookie; tidak ada gerak yang tertangkap dalam dua state |

Terverifikasi: 0 dari 1 baris (r1). BELUM: 1 baris (r1).

## 9. ALUR

1. Load halaman → homepage tampil dengan nav, giant "Vectora Craft", marquee bawah, dialog cookie di kiri bawah, ikon WhatsApp di kanan bawah.
2. Scroll, hover, dan halaman kedua: tidak teramati (tertunda, butuh keputusan Jo).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (screenshot 1919 × 998).
- Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA / STAND-IN / KOREKSI

- PARTIAL cookie #29: hanya load pertama yang teramati. Scroll, hover, dan halaman kedua tertunda (butuh keputusan Jo).
- Dialog cookie TIDAK dibangun di replika (teks dialog hanya di §12).
- Marquee bawah — KOREKSI: marquee adalah loop waktu GSAP 50 px/detik (bukan scroll-driven); ScrollTrigger hanya play/pause saat marquee masuk/keluar viewport. Koreksi ini dari inspeksi terminal (lihat section Inspeksi Terminal); r1 tetap BELUM karena hanya satu frame yang terlihat di browser. Marquee dibangun sebagai strip statis dengan dua fragmen yang tertangkap; geraknya tidak dibangun.
- Tidak ada stand-in durasi untuk situs ini (§8A 0/1, semua durasi "tidak tercatat").
- Ikon WhatsApp dibangun sebagai ikon tanpa teks, sesuai observasi.
- Tidak ada footer yang teramati di laporan.

## 12. YANG BELUM PASTI

- Teks lengkap marquee selain dua fragmen yang terlihat ("…dscape Studio & Gardening Services" dan "Landscape Stud…"): tidak tercatat di laporan — jangan dilengkapi.
- Isi halaman SERVICES, PROJECTS, CONTACT: tidak tercatat di laporan.
- Efek scroll dan hover: tidak tercatat di laporan.
- Durasi r1: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Teks dialog cookie (Spanyol, §12 saja, TIDAK dibangun di replika): "Para ofrecer las mejores experiencias, utilizamos tecnologías como las cookies para almacenar y/o acceder a la información del dispositivo. El consentimiento de estas tecnologías nos permitirá procesar datos como el comportamiento de navegación o las identificaciones únicas en este sitio. No consentir o retirar el consentimiento, puede afectar negativamente a ciertas características y funciones." Tombol: "ACEPTAR", "DENEGAR", "PREFERENCIAS".
- Tidak ada teks page-data-only / raw-HTML-only / API-only yang dicatat di laporan untuk situs ini.
- Tidak ada newsletter pop-up atau chat widget yang dicatat di laporan untuk situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Metode: curl homepage 1× dengan browser user-agent, 29 Nov 2026. Homepage HTTP 200, 258.185 B. CSS: 7 file, semua 200 (`reset.css` 1.590 B, `fonts.css` 2.850 B, `transitions.css` 2.498 B, `main-styles.css` 41.031 B, `home.css` 32.331 B, `related-projects.css` 3.239 B, `swiper-bundle.min.css` 18.432 B — library Swiper; satu-satunya `animation` di dalamnya adalah `swiper-preloader-spin 1s infinite linear`, generik, meragukan sebagai nilai situs, bukan nilai situs). JS modul yang dibedah: `index.js` (7.212 B), `modules/layout.js` (8.751 B), `home.js` (2.660 B), `scroll.js` (2.969 B), `events.js` (20.978 B).
- Marquee bawah (terkait r1) — koreksi terhadap dugaan observasi: di `modules/layout.js`, `initMarquee()` memilih `.marquee-inner-alt`, `horizontalLoop(marqueeItems,{repeat:-1,paddingRight:0,speed:0.5,paused:true})`, dengan `pixelsPerSecond=(config.speed||1)*100` = **50 px/detik**, `duration: distanceToLoop/pixelsPerSecond` (per item, tergantung lebar item — tidak ada durasi detik tetap), `ease:"none"`; `ScrollTrigger` hanya play/pause saat marquee masuk/keluar viewport (`start:"top bottom"`, `end:"bottom top"`). Jadi marquee itu **loop waktu GSAP 50 px/detik (bukan posisi scroll-driven)**. Nilai ini terminal-only (r1 BELUM, homepage tidak teramati penuh) — jangan dijadikan fill.
- Durasi / easing terukur: tidak ada `@keyframes` di CSS situs. `.transition{transition:all .4s ease}` (default, 43× `.4s` di semua file); `.slowTransition{transition:all .8s cubic-bezier(.645,.045,.355,1)}`; overlay transisi halaman: `transform .65s ease-in-out` (masuk), `.6s ease-in-out` (refresh-step-02), SVG `opacity .1s ease-in .5s` / `.1s ease-in-out .05s`; `transition-overlay-v2{transition:transform .9s ease-in-out}`, img `left .9s ease-in`; `.transition-main{opacity .8s ease-in-out}`; reveal: `opacity .5s ease-out, transform 1s cubic-bezier(.05,.1,.3,1)` dan `transform .55s cubic-bezier(.05,.1,.3,1), opacity .4s cubic-bezier(.03,.1,.3,1)`; menu: `transform .5s cubic-bezier(.65,.16,.3,1) .1s, opacity .4s cubic-bezier(.65,.16,.3,1)`; hover marquee swap `opacity .3s cubic-bezier(.05,.1,.3,1) 0s`; huruf logo home `transform .9s cubic-bezier(.25,.1,.3,1) .35s`; ikon WA hover `scale(1.1)`, `transform .6s ease-in-out`. Easing utama `cubic-bezier(.05,.1,.3,1)` (36×).
- Lainnya (terminal-only): `home.js` images-panel `scale 1.5→0.3, left -52vw, scrub:true` (scroll-determined); slide-text `translate(-11vw,0)→(-48vw,0), scrub:true`; `scroll.js` ScrollSmoother `smooth:1.5, smoothTouch:0.1`; `ScrollTrigger.refresh` via `setTimeout(...,410)`; `index.js` `setTimeout(...,600)` (lepas class single-project).
- Font persis: `PPAcma-Semibold` (600, display) + `BT_grotesk-regular_mono` (400, mono). Skala: `.p1 380px/21.75em` (23.75em ≤1920px, 24em ≤1024px, 20em ≤550px), `.p2 280px`, `.p3 150px`, `.p4 128px`, `.p5 48px lh .9`, `.p6 36px`, `.p7 24px`, `.p8 20px`, `.p9 16px`, `.p10 14px`, `.p11 68px`; `html{font-size:.8333vw}`; `--row:2.86vw`; `--headerHeight:100px` (6.20vw ≤1440px, 5.20vw ≤1920px).
- Warna token (`:root` di main-styles.css): `--softGreen:#00C487`, `--green:#247345`, `--darkGreen:#124026`, `--yellow:#ffc900`, `--red:#FF7D94`, `--blue:#61ABFF`, `--softGrey:#D9D9D9`, `--darkWhite:#F5F5F5`, `--grey:#D9D9D9`.
- Breakpoint: 400/550/740/768/1024/1100/1280/1440/1680/1920px.
- Radius: tidak tercatat di file terminal batch 125 untuk situs ini.
