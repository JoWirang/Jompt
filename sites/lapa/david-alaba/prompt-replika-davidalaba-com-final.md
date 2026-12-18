# Spesifikasi Replika 1:1 — Tessa Mercer East — https://tessamercereast.example

Gabungan No. 847 (DPS batch 130, Lapa; DPS #647). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh atas-bawah-kembali, hover 2×, halaman kedua /journey. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. PENUH. Tidak ada modal cookie yang terlihat.

## 1. Identitas

- Nama situs: Tessa Mercer East
- URL: https://tessamercereast.example
- Jenis: situs personal / portofolio pesepakbola Tessa Mercer East (profil, journey, galeri, yayasan, press, kontak).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Preloader hitam dengan "Tessa Mercer East" sangat besar — TIDAK dibangun (lihat §11).
- Header di setiap tampilan: "HOME" / "JOURNEY" / "ABOUT" / "THE Tessa Mercer East FOUNDATION" / "GALLERY" / "PRESS" / "CONTACT", dengan mark kecil "da" di tengah di bawah header.
- Hero putih: "The life" / "of" / "Tessa Mercer East" — huruf-hurufnya diisi video yang bergerak — dan di kanan bawah: "Sound – On" (terpotong di tepi kanan pada satu tampilan — lihat §11).
- Panel horizontal saat scroll: "MASTER" / "OF HIS" / "CRAFT" / "OFF" (terpotong) / "THE FIELD" / "See Tessa Mercer East's Accomplishments".
- Grid galeri foto (tanpa heading yang terlihat — lihat §11).
- Section newsletter: "Join the newsletter" / "for all things Tessa Mercer East." / "Subscribe".
- Footer hitam: "Get in touch" / "Send us a message" / "Tessa Mercer East" sangat besar / "2025© ALL RIGHTS RESERVED" / tautan sosial dan legal.
- Halaman kedua /journey (internal, dibangun sebagai view kedua).
- Urutan halaman: preloader (tidak dibangun) — header — hero video — panel horizontal — "See Tessa Mercer East's Accomplishments" — grid galeri — newsletter — footer.

## 3. Warna

- Sebagian besar hitam dan putih, dengan foto berwarna; video hero berwarna di dalam huruf pucat/putih; satu panel horizontal berupa foto hitam-putih; panel lain dengan blok biru-ungu di belakang tahun.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Hero dan angka tahun sangat besar, tebal, sans condensed; navigasi dan footer sans polos kapital kecil.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris dengan navigasi tersebar, mark "da" kecil di tengah di bawah header.
- Hero satu layar penuh dengan huruf raksasa berisi video.
- Panel horizontal yang bergeser menyamping mengikuti scroll vertikal (scroll-linked, bukan animasi ber-timer).
- Grid galeri multi-foto tanpa heading.
- Panel newsletter.
- Footer hitam dengan "Tessa Mercer East" raksasa.

## 6. Komponen

- Preloader / state pertama: "Tessa Mercer East" dengan huruf sangat besar berwarna pucat di atas hitam — TIDAK dibangun.
- Header: "HOME" / "JOURNEY" / "ABOUT" / "THE Tessa Mercer East FOUNDATION" / "GALLERY" / "PRESS" / "CONTACT" — dengan mark kecil "da" di tengah di bawah header.
- Hero: "The life" / "of" / "Tessa Mercer East" — huruf diisi video yang bergerak — dan di kanan bawah: "Sound – On" [terpotong di tepi kanan pada satu tampilan sebagai "Sound – O"].
- Panel horizontal: "MASTER" / "OF HIS" / "CRAFT" / "OFF" [terpotong] / "THE FIELD" / "See Tessa Mercer East's Accomplishments".
- Galeri: tidak ada teks heading yang terlihat di screenshot grid foto itu sendiri; hanya header dan mark "da" yang terlihat di atas grid.
- Newsletter: "Join the newsletter" / "for all things Tessa Mercer East." / "Subscribe" — kolom email tidak diisi.
- Footer: "Get in touch" / "Send us a message" / "Tessa Mercer East" dengan huruf sangat besar / "2025© ALL RIGHTS RESERVED" / "INSTAGRAM" / "TWITTER" / "TIKTOK" / "FACEBOOK" / "TERMS AND CONDITIONS" / "PRIVACY POLICY".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Preloader: "Tessa Mercer East" (tidak dibangun — lihat §11).
- Header: "HOME" / "JOURNEY" / "ABOUT" / "THE Tessa Mercer East FOUNDATION" / "GALLERY" / "PRESS" / "CONTACT" / "da".
- Hero: "The life" / "of" / "Tessa Mercer East" / "Sound – On" [terpotong di tepi kanan pada satu tampilan sebagai "Sound – O"].
- Panel horizontal: "MASTER" / "OF HIS" / "CRAFT" / "OFF" [terpotong] / "THE FIELD" / "See Tessa Mercer East's Accomplishments".
- Galeri: tidak ada teks heading yang terlihat.
- Newsletter: "Join the newsletter" / "for all things Tessa Mercer East." / "Subscribe".
- Footer: "Get in touch" / "Send us a message" / "Tessa Mercer East" / "2025© ALL RIGHTS RESERVED" / "INSTAGRAM" / "TWITTER" / "TIKTOK" / "FACEBOOK" / "TERMS AND CONDITIONS" / "PRIVACY POLICY".
- Catatan: di beberapa posisi scroll menengah, screenshot hanya menunjukkan halaman putih kosong dengan header dan mark "da", tanpa hero, heading, atau teks gambar. Itu state rendering/scroll yang teramati, bukan teks yang dikutip.

## 8. Animasi

- Video hero di dalam huruf: dua frame video berbeda tertangkap (Terverifikasi) — durasi tidak tercatat; gerak scroll-linked, bukan ber-timer.
- Panel horizontal: bergeser menyamping terkait scroll vertikal — perubahan kontinu ditentukan posisi scroll, DEMOTE parent T→BELUM (BELUM).
- Preloader hitam "Tessa Mercer East": loader/preloader, excluded, tidak dibangun.
- Hover navigasi: underline muncul di bawah "GALLERY"/"CONTACT", tanpa gerak tertangkap (BELUM).
- Blok biru-ungu di foto Journey: perubahan antar load, load-state (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / idle | Video hero di dalam huruf "The life of Tessa Mercer East" | Video playback; gambar di dalam huruf berubah | Terverifikasi | tidak tercatat | Dua frame video berbeda tertangkap; TERPETAKAN terminal tanpa durasi tetap: video di-scale mengikuti scroll (scroll-linked), ease linear — gerak scroll-linked, bukan ber-timer; DITOLAK sebagai fill durasi |
| 2 | Scroll | Panel horizontal "MASTER OF HIS CRAFT" / "OFF THE FIELD" | Geser horizontal terkait scroll vertikal | BELUM | tidak tercatat | DEMOTE parent T→BELUM — perubahan kontinu ditentukan posisi scroll, preseden 812 r2 + 788 r2; TERPETAKAN terminal: tidak ada tween horizontal berdurasi, semua gerak scroll-linked |
| 3 | Load | Preloader hitam "Tessa Mercer East" | Intro / preloader | Bukan animasi — loader/preloader, excluded | tidak tercatat | Tidak dibangun; nilai terminal hanya di section INSPEKSI TERMINAL pada prompt |
| 4 | Hover, 2× | "HOME", "JOURNEY", "ABOUT", "GALLERY", "CONTACT" | Underline reveal | BELUM | tidak tercatat | Underline muncul tanpa gerak tertangkap; TERPETAKAN terminal: hover underline hanya opacity 0,2 detik, tanpa transform — tetap "tidak tercatat" |
| 5 | Reload | Foto Journey di bawah "2002" | Blok biru-ungu menutupi sebagian foto | BELUM | tidak tercatat | Perubahan antar load, load-state; kandidat terminal hanya warna token, tanpa durasi — tetap "tidak tercatat" |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- /journey — https://tessamercereast.example
- Daftar tahun di kiri: "2002" hitam, lalu "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024" abu pucat; "2002" raksasa di tengah; "JANUARY" / "Tessa Mercer East joins the youth setup of FK Austria Wien aged 10. The beginning of his illustrious football journey."
- Pada reload akhir, blok biru-ungu menutupi tengah foto di bawah "2002" — itu perubahan antar load, bukan animasi terverifikasi — lihat §11.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "JOURNEY" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Preloader (§8A baris 3, excluded): preloader hitam "Tessa Mercer East" TIDAK dibangun (preseden loader). Tidak ada stand-in.
- Video hero (§8A baris 1, Terverifikasi): dibangun sebagai video (placeholder berlabel bila video tidak bisa diputar) di dalam huruf "The life of Tessa Mercer East"; skala video mengikuti scroll (scroll-linked), durasi "tidak tercatat". Tidak ada stand-in durasi.
- Panel horizontal (§8A baris 2, BELUM): dibangun scroll-linked (strip horizontal yang bisa di-scroll), bukan animasi ber-timer. Tidak ada stand-in.
- "Sound – On" (§7): terpotong di tepi kanan pada satu tampilan sebagai "Sound – O" — ditampilkan sebagai "Sound – On" apa adanya, JANGAN dilengkapi dengan teks lain.
- "OFF" (§7): terpotong — ditampilkan apa adanya, JANGAN dilengkapi.
- Blank putih (§7): di beberapa posisi scroll, halaman putih kosong dengan header dan mark "da" saja — rendering state, bukan animasi — didokumentasikan di sini, tidak dibangun sebagai animasi.
- Grid galeri (§6): tanpa heading yang terlihat — dibangun sebagai grid foto placeholder berlabel tanpa heading.
- Blok biru-ungu (§8A baris 5, BELUM): load-state pada reload, menutupi foto di bawah "2002" — TIDAK dibangun sebagai elemen; didokumentasikan di sini.
- Hover underline (§8A baris 4, BELUM): underline muncul saat hover, tanpa gerak — build dengan underline saat hover; nilai terminal 0,2 detik hanya masuk section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Preloader hitam "Tessa Mercer East" — tidak dibangun (loader/preloader, excluded).
- Kelanjutan "OFF" — terpotong — tidak dilengkapi; ditampilkan apa adanya.
- "Sound – On" — terpotong di tepi kanan pada satu tampilan — ditampilkan apa adanya.
- Heading galeri — tidak ada heading yang terlihat di screenshot grid — tidak dibangun; grid dibangun tanpa heading.
- Blok biru-ungu di foto Journey — load-state antar load — tidak dibangun.
- Isi foto galeri dan foto panel horizontal — tidak ada deskripsi isi foto yang tertangkap sebagai teks — dibangun sebagai placeholder berlabel.
- Tidak ada modal cookie di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~13:09–13:25 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). HTTP awal 301 → URL final https://tessamercereast.example HTTP akhir 200, 83.507 B, 1,35 detik. Ukuran cocok dengan cek silang curl parent.

- **Stack:** Webflow + GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.10 + Barba.js + SplitText + Flip + Draggable + InertiaPlugin + CustomEase. CSS utama: `david-alaba-holographik.webflow.shared.fa1bf7b02.min.css` (76.403 B, 200). JS custom: `src/hello@tessamercereast.example` (20.244 B, 200) — sumber utama durasi GSAP.
- **Transition (file CSS):** `.cta-arrow` / `.cta-shape__bg` / `.cta-shape-svg` `transform .65s cubic-bezier(.65,.01,.05,1)`; `.img-wrap__inner` / `.home-img__grid-link` `transform .65s cubic-bezier(.65,.01,.05,.99)`; `.nav-bg` `transform .65s cubic-bezier(.65,.01,.05,.99)`; `.nav-inner__line` `transform .8s cubic-bezier(.65,.01,.05,.99)`; `.nav-inner` `height .4s + padding .4s cubic-bezier(.645,.045,.355,1)`; `.button.h-xsmall.underline-link` / `.timeline-button.text-link` / `.article-main a` `opacity .2s`; `.w-slider-dot` `background-color .1s, color .1s`; `.w-lightbox-control` `all .3s`.
- **Keyframes:** hanya `spin` — `.w-lightbox-spinner` `animation: .8s linear infinite spin` (default Webflow, spinner lightbox).
- **Font:** TWK Lausanne (+ sans-serif fallback). Ukuran teks: 35.2rem / 30rem / 12rem / 9.9rem / 6.2rem / 4.5rem / 2.8rem / 2.4rem / 2rem / 1.6rem / 1.5rem, body 14px / 18px.
- **Warna token (terukur, `:root`):** `--color--dark #0a0a0c`, hijau `#458b64`, merah `#d41d1f`, biru-ungu `#6d6fbf` (ini blok biru-ungu di Journey, §8A r5), `#fff`, `#fafafa`, `#d9d9d9`, `#5d6c7b`.
- **Breakpoint:** max-width 991px / 767px / 479px. Radius: 50% / 100% / 100rem / 3px / .15625rem.
- **Nilai JS terukur (custom GSAP, satuan detik — GSAP memakai detik):** Lenis smooth scroll `duration: 1.25`, easing `Math.min(1, 1.001 - Math.pow(2, -10*e))`; reveal huruf/kata saat scroll — karakter `duration: .8`, `delay: .1`, `stagger: .015`, keluar `duration: .1`, baris kata `duration: 1.5`, `delay: .03`, `stagger: .015`; image wipe — cover `scaleY 1 → 0 duration: 1.2, delay: .2`, gambar `scale 1.2 → 1 duration: 1.4, delay: .2`; parallax — SEMUA `scrub: true` (terikat scroll, tanpa durasi tetap), `ease: "none"`; hero — video `.cover` `scale 1.25 → 1, ease: "linear", scrollTrigger scrub: true` (terikat scroll, tanpa durasi tetap), kontrol bg `autoAlpha` timeline `defaults duration: 1` (scrub) + `duration: .3` / `.7`; footer reveal — logo path `yPercent duration: .8, ease: "main", stagger: .025`, keluar `duration: .1`; page load — timeline `defaults duration: .8`, kata `yPercent: 120` stagger .06, fade `duration: 1`; home loader (preloader — EXCLUDED, tidak dibangun) — timeline `defaults duration: .75`, clipPath `duration: .75`, progress bar `scaleX duration: 4`, gambar `scale 1.15 duration: .75`, huruf keluar `xPercent: ±415 duration: .8`, Flip logo `duration: 1.2`, penutup `scaleY: 0 duration: 1`, `clipPath duration: .8`; Journey — pin timeline `.journey-timeline` (`pin: true`, tanpa durasi — terikat scroll), karakter tahun `duration: .8, stagger: .05`, klik tahun `lenis.scrollTo duration: 1.2`, info item masuk `x: "-1rem", autoAlpha: 0` (ScrollTrigger, tanpa durasi tetap); galeri — timeline `defaults duration: 1`, `clipPath inset(3%) duration: .25, stagger: .02`, teks `yPercent: 150 duration: .6`, `clipPath inset(0%) duration: .45`, filter `scaleY duration: .5` (×2, delay .5001); About (bukan homepage) — judul rotasi `timeline repeat: -1, defaults duration: 1.2, delay: .75`, Flip `duration: 1.25, delay: .25`; global — `CustomEase "main" = "0.65, 0.01, 0.05, 0.99"`, `gsap.defaults({ease: "main", duration: .65})`, drag `quickTo x/y duration: 1, ease: "power3"`, transisi halaman Barba keluar `opacity: 0 duration: .5`, masuk `opacity: 1 duration: 1, ease: "load"`, scroll-to-contact `duration: 1.5`. **Tidak ada satu pun string "horizontal" di custom JS** — tidak ada kode horizontal-scroll (pin + x) untuk panel homepage di file ini.

**Pemetaan §8A:**
- r1 video hero di dalam huruf (Terverifikasi) — TERPETAKAN (tanpa durasi tetap): video `.cover` di-scale `1.25 → 1` dengan `scrub: true` (terikat scroll, ease linear) + playback video itu sendiri. Tidak ada durasi detik yang bisa diisi — geraknya scroll-linked, bukan ber-timer. DITOLAK sebagai fill.
- r2 panel horizontal (parent DEMOTE T→BELUM) — TERPETAKAN (mendukung demote): tidak ada tween horizontal berdurasi di kode; semua gerak scroll-linked memakai `scrub: true` tanpa durasi (parallax y, hero scale). Satu-satunya yang mendekati adalah wipe gambar 1,2/1,4 detik — itu elemen lain (cover wipe), BUKAN panel horizontal. Jadi tidak ada fill durasi untuk r2 — konsisten dengan keputusan parent (scroll-linked, bukan animasi ber-timer).
- r3 preloader — terukur tapi EXCLUDED (tidak dibangun, tidak diisi): timeline loader 0,75 detik (default), progress bar 4 detik, Flip logo 1,2 detik, penutup 1 detik. Dicatat di sini saja.
- r4 hover underline — TERPETAKAN: hover underline/link hanya `opacity .2s` (CSS `.button.h-xsmall.underline-link`, `.timeline-button.text-link`) — tanpa transform/gerak. Konsisten dengan BELUM. Nilai ini TIDAK masuk kolom Durasi §8A.
- r5 blok biru-ungu antar load — kandidat (warna saja): token `#6d6fbf` terukur sebagai warna blok; tidak ada durasi — load-state, bukan animasi.
