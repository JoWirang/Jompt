# Spesifikasi Replika 1:1 — Meridian Studio 225

- **URL:** https://meridianstudio225.example
- **JENIS SITUS:** Fotografi pernikahan / photography collective (galeri)
- **Tanggal observasi:** 29 Nov 2026 ~22:18 Makkah (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-183-dps-siteinspire (laporan-inspeksi-batch-183-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Meridian Studio 225 (AUŠRINE)
- URL: https://meridianstudio225.example
- Jenis situs: Fotografi pernikahan / photography collective
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan (Gallery, https://meridianstudio225.example).

## 2. PETA SITUS

- Halaman utama: homepage (https://meridianstudio225.example)
- Halaman kedua: Gallery (https://meridianstudio225.example) — dicapai pertama dengan scroll, lalu dengan klik "GALLERY".
- Tautan "INQUIRE": BELUM TERAMATI (tidak ada teks form kontak yang terlihat di screenshot mana pun; tidak diklik sampai form terbuka).
- Tautan "— HOME": kembali ke homepage.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar homepage: awan gelap hampir hitam.
- Teks: putih dan abu-abu pucat.
- Satu foto galeri yang termuat: cahaya lilin hangat warna amber.
- Layar interstitial galeri: hitam polos.
- Teks countdown dan counter: putih di atas hitam.

## 4. TIPOGRAFI

(described, no font names published)

- "AUŠRINE": besar, miring, berjarak lebar.
- "GALLERY" dan "INQUIRE": kecil, huruf kapital berjarak.
- Kalimat perkenalan galeri: besar, ringan, tegak.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage: latar awan gelap, "GALLERY" kiri, "AUŠRINE" tengah, "INQUIRE" kanan di atas.
- Gallery: "— HOME" kiri, "INQUIRE —" kanan di atas; kalimat perkenalan besar di tengah; counter slide "1 — 30" di kiri bawah.
- Saat galeri auto-advance berjalan, layar menjadi hitam (interstitial) dengan "CONTINUING IN: 3" di tengah bawah dan counter di kiri bawah.
- Badge reCAPTCHA kecil di kanan bawah (tanpa teks terbaca).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://meridianstudio225.example)
1. Navigasi atas — "GALLERY" (kiri), "AUŠRINE" (tengah), "INQUIRE" (kanan), di atas latar awan gelap
2. Latar awan gelap (tidak ada teks lain)

### Gallery (https://meridianstudio225.example)
1. Navigasi atas — "— HOME", "INQUIRE —"
2. Kalimat perkenalan — "Meridian Studio 225 is an exclusive" / "photography collective, serving" / "those"
3. Counter slide — "1 — 30" di kiri bawah
4. Interstitial hitam — "CONTINUING IN: 3" / "CONTINUING IN: 1" di tengah bawah, counter naik "7 — 30", "10 — 30", "14 — 30", "16 — 30"
5. Foto galeri — satu foto pernikahan berlilin (slide 1, setelah klik "GALLERY")

## 7. PER SECTION

### 7.1 Homepage (load 1 dan load 2)
- i16 (load 1): "GALLERY" (left), "AUŠRINE" (centre), "INQUIRE" (right), over dark clouds.
- i17: same three words; no discernible change in the clouds.
- i27 (load 2): "GALLERY", "AUŠRINE", "INQUIRE" over dark clouds.
- i29 (return to homepage): "GALLERY", "AUŠRINE", "INQUIRE".
- i30 (final reload): "GALLERY", "AUŠRINE", "INQUIRE"; a small reCAPTCHA badge icon at bottom right with no readable text.

### 7.2 Gallery — kalimat perkenalan
- i18 (scroll; navigated to /gallery): "— HOME", "INQUIRE —", "Meridian Studio 225 is an exclusive" / "photography collective, serving" / "those" (the word "those" was fainter than the lines above it), "1 — 30".

### 7.3 Gallery — interstitial hitam, countdown, dan counter
- i19: black screen, "CONTINUING IN: 3" at bottom centre; no other text visible.
- i20: black screen, "CONTINUING IN: 1".
- i21: black screen, "CONTINUING IN: 1", faint "7 — 30" bottom left.
- i22: black screen, "CONTINUING IN: 1", "10 — 30".
- i23 (after scroll): black screen, "14 — 30"; no "CONTINUING IN" text visible.
- i24 (hover 1, INQUIRE): black screen, "16 — 30".
- i25 (hover 2, HOME): no text visible; the screenshot was entirely black.
- i26: no text visible; entirely black except a thin white strip at the very bottom centre.

### 7.4 Gallery — foto termuat
- i28 (second page, Gallery clicked): a candlelit wedding photograph, "— HOME", "INQUIRE —", "1 — 30".

## 8. KOMPONEN & INTERAKSI

- Load: latar awan gelap, tidak ada gerakan awan yang terlihat.
- Scroll ke Gallery: kalimat perkenalan muncul dengan kata terakhir "those" lebih redup, seperti di tengah fade.
- Otomatis: countdown "CONTINUING IN:" berubah 3 → 1; slide counter naik 1 → 7 → 10 → 14 → 16 → 19 sementara layar tetap hitam.
- Hover "INQUIRE": tidak ada perubahan tampak.
- Hover "HOME": navigasi dan counter hilang; layar menjadi hitam seluruhnya.
- Scroll/klik: slide galeri berganti ke interstitial hitam, lalu ke foto.
- Klik "GALLERY": slide 1 termuat normal (foto pernikahan berlilin, "1 — 30").

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Latar awan (tidak ada gerakan terlihat) | Load — homepage | BELUM | tidak tercatat |
| 2 | Kalimat perkenalan galeri, kata "those" lebih redup, seperti di tengah fade | Scroll — Gallery | BELUM | tidak tercatat |
| 3 | Countdown "CONTINUING IN:" berubah 3 → 1 | Otomatis, timed — interstitial galeri | Terverifikasi | tick 1 detik (setInterval 1e3, mulai $i=3); indikator slide-up 1 detik cubic-bezier(1,0,0,1) |
| 4 | Slide counter naik 1 → 7 → 10 → 14 → 16 → 19 | Otomatis, timed — kiri bawah galeri | Terverifikasi | cycle-after tulis #current tiap ganti slide; transisi slide scrollVert 2 detik easeInOutExpo; interval antar slide tidak tercatat |
| 5 | Navigasi atas (tidak ada perubahan tampak) | Hover, INQUIRE — navigasi atas | BELUM | tidak tercatat |
| 6 | Navigasi dan counter hilang; layar menjadi hitam seluruhnya | Hover, HOME — navigasi atas | BELUM | tidak tercatat |
| 7 | Slide galeri berganti ke interstitial hitam, lalu ke foto | Scroll/klik — Gallery | BELUM | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Load homepage → "GALLERY", "AUŠRINE", "INQUIRE" di atas awan gelap.
2. Scroll → masuk Gallery (/gallery): "— HOME", "INQUIRE —", kalimat perkenalan "Meridian Studio 225 is an exclusive" / "photography collective, serving" / "those", counter "1 — 30".
3. Galeri auto-advance → layar hitam (interstitial), "CONTINUING IN: 3" lalu "CONTINUING IN: 1", counter naik "7 — 30", "10 — 30", "14 — 30", "16 — 30".
4. Hover "INQUIRE" → tidak ada perubahan tampak.
5. Hover "HOME" → navigasi dan counter hilang, layar hitam seluruhnya.
6. Klik "GALLERY" → slide 1 termuat normal: foto pernikahan berlilin, "— HOME", "INQUIRE —", "1 — 30".
7. Alur "INQUIRE" (klik sampai form): BELUM TERAMATI (tidak ada teks form kontak di screenshot mana pun).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di halaman yang dikunjungi (tidak ada teks cookie/privacy yang terlihat di screenshot mana pun; tidak ada tombol Accept/Reject yang diklik).
- Tidak ada teks form kontak di screenshot mana pun (jangan dikutip).
- Badge reCAPTCHA kecil kanan-bawah tanpa teks terbaca.
- STAND-IN — interval auto-advance 4 detik/slide: nilai ini adalah default library Cycle2 (timeout 4e3), BUKAN nilai terukur situs — data-timeout galeri tidak terbaca dari homepage (markup galeri dimuat via AJAX). Build memakai 4 detik/slide sebagai stand-in dan menandainya di sini, di prompt, dan di laporan-beda; §8A r4 tetap "interval antar slide tidak tercatat".
- STAND-IN — countdown mentok di "1": countdown berjalan 3 → 2 → 1 lalu MENTOK di "1" (guard JS $i>0 — interval terus jalan tapi tidak menulis apa-apa setelah $i mencapai 0). Build HARUS mereproduksi perilaku ini — countdown berhenti di "1" dan JANGAN reset ke 3.
- ANOMALI (teramati, §11): galeri auto-advance macet di interstitial hitam sekitar 15 detik, countdown mentok di "CONTINUING IN: 1" sementara slide counter terus naik, dan tidak ada foto yang muncul; di i25–i26 bahkan navigasi dan counter lenyap dari screenshot. Klik "GALLERY" kemudian memuat slide 1 normal.

## 12. YANG BELUM PASTI

- Kalimat perkenalan galeri setelah kata "those" (apakah fade selesai): BELUM — hanya satu screenshot, tidak tertangkap selesai.
- Penyebab navigasi dan counter hilang saat hover "HOME" (i24→i25): BELUM — tidak ada frame slide/fade yang tertangkap, penyebab tidak dapat dipastikan dari screenshot.
- Interval antar slide galeri yang sebenarnya: BELUM — data-timeout tidak terbaca; default library 4 detik BUKAN nilai terukur situs (lihat stand-in §11).
- Isi foto-foto galeri selain satu foto pernikahan berlilin (slide 1): BELUM TERAMATI.
- Tujuan klik "INQUIRE" dan isi form kontak: BELUM TERAMATI.
- Durasi / easing baris §8A selain r3 dan r4: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Meridian Studio 225 — https://meridianstudio225.example

- Sumber: dicek terminal 30 Nov 2026 ~06:10–06:30 WIB; homepage HTTP 200, 37.680 B. CSS tema `/wp-content/themes/Meridian Studio 225/assets/css/style.css` (200, 91.329 B). JS tema `base.min.js` (200, 14.468 B) + `libs.js` (200, 175.543 B, berisi jQuery Cycle2) dibedah penuh — mekanisme countdown + counter ADA di sini.
- Catatan penting: markup `#gallery` TIDAK ADA di HTML homepage (dimuat via router/AJAX sebagai halaman terpisah), jadi nilai `data-timeout` galeri tidak bisa dibaca dari homepage; default library Cycle2 `timeout: 4e3` (= 4 detik, di `libs.js`). Teks indikator di HTML: `Continuing in: <span>4</span>` (nilai awal markup 4; JS menimpa jadi 3).
- Token: font `"Austin", serif`; warna hanya `#000`/`#fff`; easing dominan `cubic-bezier(1,0,0,1)` (nav/indikator/counter) dan `cubic-bezier(0.28,0,0.18,1)` (intro galeri); breakpoint 767/1024/1280/1600 px; radius 0/5px/100%; ukuran teks 12–22 px. Tidak ada `@keyframes` di CSS tema.

Mekanisme JS (base.min.js, fungsi `setupGallery` + `setupHome`) — persis:
- Slideshow: `$("#gallery").cycle({slides:".slide", fx:"scrollVert", timeout:parseInt($("#gallery").attr("data-timeout")), speed:2e3, swipe:true, allowWrap:false, easing:"easeInOutExpo"})` — transisi antar slide 2 detik, geser vertikal, easing easeInOutExpo; resume 1.500 ms setelah setup (`$startCycle`), galeri tampil 200 ms (`$showGallery`).
- Counter: handler `cycle-after` → `$("#gallery #counter #current").html($(".slide.cycle-slide-active").attr("data-count"))` — nilai counter ditulis langsung (instant text swap) tiap ganti slide; `#counter` sendiri hanya punya transisi opacity 1s (fade-in wadahnya, bukan angkanya).
- Countdown (jalur galeri, `cycle-before` saat slide berikutnya = slide terakhir, bukan portfolio, tidak protected): gallery di-`pause`, `$indicatorStart = setTimeout(..., 6e3)` → tampilkan `#auto-loading-indicator`, `$i = 3`, `$indicatorRun = setInterval(function(){ $i>0 && html($i--) }, 1e3)` — tick 1 detik; `$galleryEnd = setTimeout(..., 1e4)` → 10 detik: `body.loading`, indikator tampil, galeri `.hide`, klik Contact.
- Countdown (jalur home, `setupHome`, hanya lebar >1024 px, bukan protected/portfolios): `$indicatorStart` 11e3 (11 detik), `$homeEnd` 15e3 (15 detik) → auto-klik `nav span.left.gallery`.
- Indikator CSS: `#auto-loading-indicator` `opacity 0 + translateY(100%) → opacity 1 + translateY(0%)`, `transition: 1s cubic-bezier(1,0,0,1)`, `.show` bottom 30px (60px di satu media query).
- Intro galeri: `hgroup h1 span` opacity 0 → 1 saat `.ready .cycle-slide-active`, `transition: opacity 2s cubic-bezier(0.28,0,0.18,1)` dengan delay per huruf `.2s × n` (child 1: .2s … child 100: 20s; 100 aturan `nth-child`). Foto aktif: `figure .anystretch` `transform: scale(1.05) → scale(1)`, `transition: transform 4s cubic-bezier(0.28,0,0.18,1) 0s`.

Anomali observasi — penjelasan JS:
- Countdown mentok di "1": guard `$i > 0 && html($i--)` — sekali `$i` mencapai 0, interval 1 detik itu TERUS jalan tapi tidak menulis apa-apa, tampilan membeku di angka terakhir yang tertulis ("1"). Dijelaskan penuh oleh JS.
- Counter terus naik sementara layar hitam: `cycle-after` menulis `#current` dari `data-count` slide aktif pada SETIAP pergantian slide, terlepas dari apakah gambar slide itu berhasil tampil — jadi counter naik walau slide hitam (gambar tidak termuat). `pause` + `$galleryEnd` hanya dipasang di cabang `cycle-before` non-portfolio; cabang mana yang berlaku tidak bisa dipastikan dari file homepage saja (markup `#gallery` dimuat via AJAX), jadi ini penjelasan parsial, bukan kepastian penuh.
- Interstitial hitam ~15 detik: konsisten dengan rangkaian timer 6 detik (indikator) → 10 detik (`$galleryEnd`: loading + klik Contact) di jalur galeri, atau 11 detik → 15 detik (auto-klik GALLERY) di jalur home.

Pemetaan §8A (r1–r7):
- r1 (Load, awan — BELUM, no change): TIDAK ADA pemetaan. Tidak ada animasi/keyframe untuk background awan home di CSS/JS.
- r2 (Scroll, kalimat intro "those" lebih redup, mid-fade — BELUM): TERPETAKAN. Stagger opacity huruf intro persis seperti di atas: `opacity 2s cubic-bezier(0.28,0,0.18,1)`, delay `.2s` per span (child 1: .2s … 100: 20s). "Those" redup = huruf di tengah urutan stagger yang belum selesai fade-in saat screenshot diambil.
- r3 (Countdown "CONTINUING IN: 3" → "1" — Terverifikasi): TERPETAKAN. Tick `setInterval` 1 detik (`1e3`), mulai `$i=3`; indikator sendiri slide-up `1s cubic-bezier(1,0,0,1)`. Angka berubah tiap 1 detik (bukan sekali tulis).
- r4 (Slide counter 1 → 7 → 10 → 14 → 16 → 19 — Terverifikasi): TERPETAKAN. `cycle-after` menulis `#current` dari `data-count` tiap pergantian slide; transisi antar slide `scrollVert`, `speed: 2e3` (2 detik), easing `easeInOutExpo`. Interval antar slide = `data-timeout` (tidak terbaca di homepage; default library 4 detik).
- r5 (Hover INQUIRE — BELUM, no change): terminal-only. Nav memakai transisi generik `color/background 1s cubic-bezier(1,0,0,1)`; tidak ada nilai hover spesifik yang teramati.
- r6 (Hover HOME, nav + counter hilang — BELUM): TIDAK ADA pemetaan. Tidak ada nilai terminal yang menjelaskan hilangnya nav/counter.
- r7 (Scroll/klik, ganti slide galeri — BELUM): TERPETAKAN. Pergantian slide = Cycle2 `scrollVert`, `speed: 2e3` (2 detik), `easeInOutExpo`; foto aktif settle `scale(1.05) → scale(1)` selama `4s cubic-bezier(0.28,0,0.18,1)`. (Di screenshot tidak tertangkap frame antara — tapi mekanisme 2 detiknya terukur di JS.)

Catatan: nilai terminal untuk baris BELUM (r2, r7) tetap terminal-only dan TIDAK masuk §8A. §8A situs ini 2/7: hanya r3 dan r4 yang Terverifikasi dengan durasi terisi; r1, r2, r5, r6, r7 tetap BELUM dengan durasi "tidak tercatat". Interval antar slide (r4) tetap "tidak tercatat" — default library 4 detik BUKAN nilai terukur situs.
