# Spesifikasi Replika 1:1 — Lumen Craft 229

- **URL:** https://lumencraft229.example
- **JENIS SITUS:** Institut / program pendidikan seni dan ekologi (program, seminar, residensi, pameran)
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah (tugas browser 13:26–13:58, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs institut dengan header oranye sticky, hero foto, lalu grid kartu program / pameran yang sangat tinggi, dan footer berpita oranye, merah-oranye, dan hitam.
- Temuan utama: gambar memuat sangat lambat — hero berupa bidang oranye polos tanpa gambar di load 1 (setelah menunggu sekitar 15 detik) dan di load 2 (0 decoded images); foto baru muncul jauh kemudian, setelah reload lanjutan dan beberapa menit (hero lalu menampilkan foto aerial dataran garam / tambang berwarna putih, biru kehijauan, dan cokelat).
- Klik kartu dua kali berturut-turut mula-mula membuat homepage putih polos di bawah header (alamat tidak berubah, "page did not navigate"); navigasi baru selesai setelah reload.
- Tebakan alamat pendek mengembalikan halaman 404 — halaman 404 TIDAK dibangun (lihat §11).
- §8A parent: 0/3 — ketiga baris animasi BELUM.

## 2. Struktur

- Banyak halaman (homepage + halaman program di bawah /academy/ + halaman lain yang tidak dibuka).
- Halaman utama: homepage (https://lumencraft229.example)
- Halaman kedua: Lumen Craft 229 GARDENING (https://lumencraft229.example) — hanya bagian atas yang tertangkap (halaman tidak di-scroll), dibangun sebagai view atas di replika (lihat §9 dan §11).
- Urutan homepage dari atas ke bawah: header oranye sticky (judul + "+" + strip audio) → hero foto lebar penuh → grid kartu program / pameran → footer berpita.

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: oranye kuat (header, hero awal, kartu), merah, merah muda pucat (strip audio), cokelat, abu-abu, hijau, hitam, dan putih.
- Tipografi: sans condensed tebal yang sangat besar untuk judul kartu; sans polos kecil untuk header, footer, dan label.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini.

## 4. Header

- Header sticky: tetap di atas di setiap screenshot yang di-scroll.
- Bar oranye dengan "Lumen Craft 229" (hitam, tebal, di kiri), "+" di tengah, dan strip audio merah muda pucat di kanan.
- Strip audio adalah playlist berputar per load — track berbeda tiap load (lihat §5 dan §11); teks strip terpotong di tepi kiri screenshot.
- Hover pada judul situs dan tombol "+": tidak ada perubahan terlihat.

## 5. Hero

- Hero lebar penuh: di load 1 dan load 2 berupa bidang oranye polos tanpa gambar (setelah menunggu sekitar 15 detik; 0 decoded images).
- Setelah reload lanjutan dan beberapa menit, hero menampilkan foto aerial dataran garam / tambang berwarna putih, biru kehijauan, dan cokelat.
- Di replika: hero dibangun sebagai blok placeholder berlabel (lihat §11).
- Strip audio (di header, bukan di hero): contoh track yang teramati — "PANGEA EROTICA BY ELENA FALOMO, FABIANA MAPEL, JOY PEPE, INÊS BARROS, SABRINA BASILIO, COURTNEY MACKEDANZ" / "00:00 / 44:49", dan di load lain "REST AS RETURN BY JULIAN RIEKEN, VIKA PRIVALOVA, YOOJIN LEE" / "00:00 / 65:53".
- Di replika strip audio dibangun dengan satu track teramati ("PANGEA EROTICA …" / "00:00 / 44:49") sebagai teks statis — tanpa elemen audio (lihat §11).

## 6. Section demi section

### 6.1 Header sticky + strip audio

- Lihat §4 dan §5. Strip audio: playlist berputar per load, bukan animasi berwaktu.

### 6.2 Hero

- Lihat §5. Foto muncul setelah delay panjang + reload + beberapa menit (slow image loading).

### 6.3 Grid kartu program / pameran

- Setiap kartu adalah blok warna yang sangat tinggi dengan judul besar di atas dan kategori di bawah; pada screenshot awal yang lambat memuat, foto belum muncul dan blok berupa oranye polos, merah, cokelat, abu-abu, atau hijau.
- Kartu-kartu yang tertangkap (judul dan label, lihat §7): "Lumen Craft 229 INDEPENDENT PROGRAM 2027", "Lumen Craft 229 GARDENING", "SOUND ECOLOGIES VOL. II", "ONLINE SEMINARS", "LED BY GABRIEL ALONSO", "LED BY YURI TUMA", "QUEER ECOLOGIES: THE UNNATURAL", "RESIDENCIA INTERNACIONAL INDEPENDIENTE", "MID-TERM PROGRAMS", "ALTERNATIVE ECOLOGIES: ART, DESIGN AND MORE-THAN-HUMAN WORLDS", "ON-GOING PROGRAM", "FROM FLESH TO DATA", "WORKSHOP", "FOODSCAPES: EATING THE MORE-THAN-HUMAN", "CRIPSIS", "PEYŌNI", "EXHIBITION", "MADRID, 2024".
- Hover pada kartu program (2 ronde): tidak ada perubahan terlihat di screenshot — tidak ada menu terbuka, tidak ada gambar terungkap, tidak ada perubahan warna.
- Di replika: setiap kartu dibangun sebagai blok warna dengan judul dan label + blok placeholder berlabel untuk fotonya.

### 6.4 Footer

- Footer berpita oranye, merah-oranye, dan hitam.
- Tautan dan teks: "ABOUT" / "CONTACT" / "CTHULHU BOOKS ↗" / "INSTAGRAM ↗" / "SUBSCRIBE ↗" / "FAQS" / "TERMS & CONDITIONS" / "PRIVACY POLICY" / "© 2026 IPS. All rights reserved."

## 7. Teks Verbatim

- "Lumen Craft 229"
- "PANGEA EROTICA BY ELENA FALOMO, FABIANA MAPEL, JOY PEPE, INÊS BARROS, SABRINA BASILIO, COURTNEY MACKEDANZ" / "00:00 / 44:49"
- "REST AS RETURN BY JULIAN RIEKEN, VIKA PRIVALOVA, YOOJIN LEE" / "00:00 / 65:53"
- "Lumen Craft 229 INDEPENDENT PROGRAM 2027" / "Lumen Craft 229 GARDENING" / "SOUND ECOLOGIES VOL. II" / "ONLINE SEMINARS" / "LED BY GABRIEL ALONSO" / "LED BY YURI TUMA" / "QUEER ECOLOGIES: THE UNNATURAL" / "RESIDENCIA INTERNACIONAL INDEPENDIENTE" / "MID-TERM PROGRAMS" / "ALTERNATIVE ECOLOGIES: ART, DESIGN AND MORE-THAN-HUMAN WORLDS" / "ON-GOING PROGRAM" / "FROM FLESH TO DATA" / "WORKSHOP" / "FOODSCAPES: EATING THE MORE-THAN-HUMAN" / "CRIPSIS" / "PEYŌNI" / "EXHIBITION" / "MADRID, 2024"
- "ABOUT" / "CONTACT" / "CTHULHU BOOKS ↗" / "INSTAGRAM ↗" / "SUBSCRIBE ↗" / "FAQS" / "TERMS & CONDITIONS" / "PRIVACY POLICY" / "© 2026 IPS. All rights reserved."
- Halaman kedua Gardening (§9): "Lumen Craft 229 GARDENING", "GENERAL INFO", "LED BY" / "Gabriel Alonso", "DATES" / "Tuesdays, from November 3 to 24, 2026", "TIME" / "6:00 – 8:00 PM (CET)", "FORMAT" / "4 online sessions via Zoom", "LANGUAGE" / "English", "FULL TUITION" / "€ 250", "DISCOUNT" / "20% for students & IPS alumni", "How can vegetal life help us rethink coexistence in a Lumen Craft 229 world? What stories do plants tell beyond the frameworks of botany and horticulture? What if gardens were not spaces where humans control nature, but sites of negotiation between species, technologies, desires…", "REGISTRATIONS CLOSED"

## 8. Animasi & Interaksi

- Gambar hero dan kartu muncul hanya setelah delay panjang / reload — loading delay, bukan animasi terverifikasi (§8A r1 BELUM).
- Header dan strip audio sticky saat scroll (§8A r2 BELUM).
- Halaman kedua setelah reload akhir tampil sangat pucat, kontras rendah, washed-out — diduga fade-in yang sedang berjalan, tetapi tidak ada gerak kontinu yang diamati (§8A r3 BELUM).
- Teks strip audio tidak bergerak terukur antar screenshot berurutan.
- Hover kartu program dan tombol "+": tidak ada perubahan terlihat.
- Klik kartu membuat homepage putih polos di bawah header; navigasi selesai hanya setelah reload (lihat §11).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load / waktu | Gambar hero dan kartu | Gambar muncul hanya setelah delay panjang / reload | BELUM | tidak tercatat | Loading delay, bukan animasi terverifikasi; terminal-only: fade-in lazy 300 ms setelah gambar selesai dimuat — delay panjang yang teramati adalah waktu muat, bukan durasi animasi; tidak dipetakan |
| 2 | Scroll | Header dan strip audio | Tetap menempel di atas (sticky) | BELUM | tidak tercatat | Sticky menurut aturan; tidak ada durasi gerak untuk sticky |
| 3 | Load | Halaman kedua setelah reload akhir | Seluruh halaman tampil sangat pucat, kontras rendah, washed-out saat tertangkap, dengan foto merah muda pucat samar — diduga fade-in sedang berjalan | BELUM | tidak tercatat | Tidak ada gerak kontinu yang diamati; terminal-only: transisi fade halaman 300 ms (kandidat mekanisme, bukan fill) |

Terdokumentasi: 0 gerakan Terverifikasi. Belum teramati: 3 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: Lumen Craft 229 GARDENING — https://lumencraft229.example — dicapai lewat klik kartu. Hanya bagian atas yang tertangkap (halaman kedua TIDAK di-scroll) → dibangun sebagai view atas di replika + §11.
- Tampilan atas (dalam tangkapan reload akhir yang pucat, washed-out): "Lumen Craft 229 GARDENING" (sangat besar, abu-abu pucat), "GENERAL INFO", "LED BY" / "Gabriel Alonso", "DATES" / "Tuesdays, from November 3 to 24, 2026", "TIME" / "6:00 – 8:00 PM (CET)", "FORMAT" / "4 online sessions via Zoom", "LANGUAGE" / "English", "FULL TUITION" / "€ 250", "DISCOUNT" / "20% for students & IPS alumni".
- Pertanyaan pembuka: "How can vegetal life help us rethink coexistence in a Lumen Craft 229 world? What stories do plants tell beyond the frameworks of botany and horticulture? What if gardens were not spaces where humans control nature, but sites of negotiation between species, technologies, desires…" (terpotong di bawah screenshot).
- "REGISTRATIONS CLOSED" pada strip hijau terang.
- Reload akhir: halaman yang sama, dalam keadaan pucat washed-out seperti di §8A r3.
- Isi halaman Gardening di bawah bagian atas: tidak teramati (tidak di-scroll).

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Slow image loading: gambar butuh lebih dari 15 detik + reload + beberapa menit baru muncul (hero oranye polos, 0 decoded images). Hero akhirnya muncul foto aerial dataran garam — di replika hero dibangun sebagai blok placeholder berlabel "[GAMBAR] Foto aerial dataran garam — foto baru muncul setelah delay panjang dan reload", bukan foto asli.
- Kartu program di replika memakai blok placeholder berlabel untuk fotonya (foto belum muncul pada screenshot awal).
- Klik kartu membuat homepage putih polos di bawah header, navigasi selesai hanya setelah reload: anomali navigasi yang terdokumentasi — di replika klik kartu "Lumen Craft 229 GARDENING" langsung membuka view atas halaman Gardening (tanpa halaman putih perantara).
- Tebakan alamat pendek mengembalikan halaman 404 ("404 / The page doesn't exist. Please, return to the homepage."): halaman 404 TIDAK dibangun di replika; alamat yang benar adalah /academy/ di atas.
- Halaman kedua Gardening hanya bagian atas yang tertangkap (tidak di-scroll): di replika dibangun sebagai view atas saja; isi di bawah bagian atas tidak dibangun dan tidak ditebak.
- Audio strip adalah playlist berputar per load (track berbeda tiap load: "PANGEA EROTICA … 00:00 / 44:49", "REST AS RETURN … 00:00 / 65:53") — bukan animasi berwaktu. Di replika strip dibangun dengan satu track teramati ("PANGEA EROTICA …" / "00:00 / 44:49") sebagai teks statis; track kedua dicatat di sini dan di §7, bukan sebagai track kedua yang berputar.
- Stand-in di replika: hero dan foto kartu memakai blok placeholder berlabel; tidak ada stand-in berwaktu.
- Nilai terminal (fade-in lazy gambar 300 ms linear; fade halaman 300 ms; marquee panjang teks × 0,25 detik; loader 600 ms + 600 ms; scroll hero 450 ms; menu/accordion 300 ms) adalah nilai CSS/JS terukur, TETAPI semua baris §8A BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.
- Kartu program selain "Lumen Craft 229 GARDENING" tidak diklik; halaman tujuannya BELUM TERAMATI dan tidak dibangun sebagai view.
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie.

## 12. Cookie & Data

- Cookie: tidak ada banner atau modal cookie yang terlihat di situs ini; tidak ada yang diklik.
- Data: tidak ada teks yang dikutip dari page data saja — semua teks di atas terbaca di screenshot. Teks halaman 404 ("404 / The page doesn't exist. Please, return to the homepage.") dikutip di §11 hanya sebagai catatan anomali, bukan sebagai halaman yang dibangun.
- Cek silang curl parent (29 Nov ~13:59 Makkah): homepage HTTP 200, 73.686 byte ("Lumen Craft 229" 150×).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://lumencraft229.example — dicek terminal 29 Nov 2026 ~14:01–14:10 Makkah, homepage HTTP 200, 72.586 byte (cek silang parent: 73.686 byte, "Lumen Craft 229" 150× — selisih byte dari unduhan ulang; isi sama).
- CSS: 1 file — `assets/css/style.min.css`, HTTP 200, 67.305 karakter.
- JS (hanya untuk nilai durasi/interval): `assets/js/global.js` (2.454 karakter), `assets/js/modules/hero.js` (360), `carousel.js` (935), `accordion.js` (756), `assets/js/widgets/widget-marquee.js` (1.033), `widget-playlist.js` (135), `widget-playlist-track.js` (7.226), `widget-playlist-cta.js` (2.014), `assets/js/theme/menu.js` (1.903), `assets/js/ajax/links.js` (1.726). Semua HTTP 200.
- Inline style di HTML: 54 atribut, isinya hanya `display: none;` dan override `--color-brand: #ff591c;` — tidak ada transition/animation inline.
- Konstanta waktu global (JS `global.js`): `const timing = 300;` (ms — dipakai sebagai argumen durasi jQuery, satuannya ms) dan `const easing = $.bez([0.80, 0, 0.20, 1]);`. Di CSS nilainya sama persis: `--timing: 300ms`, `--easing: cubic-bezier(0.8,0,0.2,1)`, `--unit: 10px`.
- Durasi CSS: transition 21 deklarasi — semuanya memakai `var(--timing)` (300ms) kecuali satu `transform 200ms var(--easing)`. Rinci: `opacity var(--timing) linear` (`.lazyloaded` — gambar/video lazy fade-in 300ms linear); `opacity + transform var(--timing) var(--easing)` (`#site-content-page`, `#site-footer` — fade+geser halaman 300ms); `transform var(--timing) var(--easing)`; `color/background-color/stroke var(--timing) ease` (hover link dsb.). Tidak ada deklarasi `animation:` di CSS sama sekali (0).
- Keyframes: `@keyframes marquee` — `from { transform: translateX(0) }` → `to { transform: translateX(-50%) }`. Durasinya tidak ada di CSS; dihitung JS (`widget-marquee.js`): `duration = block.textContent.trim().length * 0.25` detik, lalu `track.style.animation = 'marquee ${duration}s linear infinite'` — jadi durasi marquee = panjang teks × 0,25 detik (dinamis per blok, bukan angka tetap).
- Loader (JS `global.js`): `setTimeout(() => { $('#loader').fadeOut(timing * 2, ...) }, timing * 2)` — delay 600 ms, lalu fadeOut 600 ms.
- Hero scroll (JS `hero.js`): `$('html, body').animate({ scrollTop: ... }, timing * 1.5, easing, ...)` — 450 ms.
- Menu (JS `menu.js`): `.slideUp/.slideToggle(window.innerWidth < 1180 ? 0 : timing, easing)` — 300 ms bila lebar ≥ 1180px, 0 bila < 1180px; `setTimeout(..., timing)` = 300 ms.
- Accordion (JS `accordion.js`): `target.slideToggle(timing, easing, ...)` — 300 ms.
- Navigasi AJAX (JS `links.js`): scroll-ke-atas `animate(..., timing * 1.5, ...)` = 450 ms; `setTimeout(..., timing)` = 300 ms.
- Playlist audio (JS `widget-playlist-track.js`): progress audio per frame; durasi track dari metadata audio (contoh di observasi 44:49 / 65:53) — bukan animasi visual, tidak dipetakan.
- Font: `@font-face` 3 buah, semua `.woff2` lokal: `PPNeueMontreal-Medium.woff2` (`'sans'`), `PPNeueMontreal-Bold.woff2` (`'sans bold'`), `PPNeueMontrealMono-Medium.woff2` (`'mono'`). Token: `--font-sans`, `--font-sans-bold`, `--font-mono`.
- Warna token: `--color-brand: #FF591C`, `--color-brand-academy: #FF591C`, `--color-brand-program: #D92D22`, `--color-brand-link: #CC9966`, `--color-brand-projects: #837870`, `--color-brand-radio: #FFCCFF`, `--color-brand-shop: lawngreen`, `--color-brand-pages: #000`, `--color-background: hsl(0,0%,100%)`, `--color-text: hsl(0,0%,0%)`, `--color-line: hsl(0,0%,0%)`, `--color-figure: hsl(0,0%,90%)`.
- Breakpoint: 360px / 480px / 600px / 601px / 840px / 841px / 1180px / 1181px.
- Font-size (token, desktop): `--font-mono-size: 12px`, `--font-sans-medium-size: 18px`, `--font-sans-large-size: 32px`, `--font-sans-xlarge-size: 48px`, `--font-sans-extra-medium-size: 96px`, `--font-sans-extra-large-size: 128px` (nilai mengecil di breakpoint 1180px / 840px / 600px — mis. extra-large jadi 96px lalu 64px).
- Border-radius: tidak ada. Layout: `--height-pill: calc(var(--unit) * 3)` = 30px, `--height-header: var(--height-pill)`; `#site-footer` grid `repeat(3, 1fr)`; `.marquee-track` grid `grid-auto-flow: column`. H1: tidak ada `<h1>` di homepage.
- Pemetaan ke §8A (parent 0/3, SEMUA BELUM → TIDAK ADA FILL): r1 — gambar muncul setelah delay panjang/reload = BELUM. Terminal-only (bukan fill): gambar lazy memakai `.lazyloaded { opacity: 1; transition: opacity var(--timing) linear }` = fade-in 300 ms linear setelah gambar selesai dimuat — tapi delay panjang yang teramati adalah waktu muat, bukan durasi animasi; tidak dipetakan. r2 — header + audio strip sticky = BELUM. Tidak ada durasi gerak untuk sticky; transisi warna header 300ms ease ada tapi bukan gerak sticky. Tetap tidak tercatat. r3 — halaman kedua pucat washed-out setelah final reload = BELUM. Terminal-only (bukan fill): `#site-content-page { transition: opacity var(--timing) var(--easing), transform var(--timing) var(--easing) }` = fade halaman 300 ms `cubic-bezier(0.8,0,0.2,1)` — kandidat mekanisme fade-nya, tapi barisnya BELUM sehingga tidak diisi.
- Terminal-only lain: marquee panjang teks × 0,25 detik linear infinite (elemen marquee tidak teramati di screenshot); loader 600 ms + 600 ms; accordion/menu 300 ms; scroll hero 450 ms.
