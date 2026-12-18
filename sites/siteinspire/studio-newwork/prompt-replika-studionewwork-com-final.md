# Prompt Replika 1:1 — Studio Cinder Press 41 — https://cinderpress41.example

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

---

# Spesifikasi Replika 1:1 — Studio Cinder Press 41 — https://cinderpress41.example

Gabungan No. 473 (DPS #273, batch 55, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:02 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, klik slide 1×, overlay Info dibuka. Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Cinder Press 41
- URL: https://cinderpress41.example
- Jenis: situs portofolio studio kreatif, satu homepage berupa slideshow layar penuh + overlay Info pada URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih, teks hitam.
- Area slide berupa persegi panjang abu pucat saat gambarnya gagal dimuat.
- Jenis huruf sans polos dan kecil untuk wordmark, caption, counter, dan tombol "Info"; pernyataan Info berhuruf sans polos yang lebih besar, hitam, rata tengah.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Wordmark "STUDIO Cinder Press 41" rata tengah di atas halaman.
- Tidak ada menu navigasi lain di homepage.
- Bar bawah: caption di kiri bawah, counter di tengah bawah, tombol "Info" di kanan bawah.

## 4. Hero / slideshow

- Tidak ada headline. Homepage adalah satu slideshow layar penuh berisi 27 slide.
- Slide pertama: caption "EVEREST ISLES, Store Design", counter "1/27".
- Setelah gambar diklik satu kali: caption "Blackstock & Weber, Gloverall Collaboration Logo, Label Design", counter "2/27".
- Mengklik gambar slide memajukan slide. Scrolling tidak memajukan slideshow.

## 5. Isi homepage

- Hanya slideshow: area slide besar, caption kiri bawah, counter tengah bawah, tombol "Info" kanan bawah.
- Tidak ada bagian isi lain di homepage.

## 6. Footer

- Tidak ada footer konvensional — hanya bar caption / counter / "Info" di bawah.

## 7. Halaman kedua — Info (overlay pada URL yang sama)

- "Info" membuka overlay teks rata tengah pada URL yang sama.
- Pernyataan studio: "We're a forward-thinking creative studio located in New York City, rooted in Japanese design practices and enduring aesthetics."
- Tautan di overlay: "Contact", "Instagram".

## 8. Animasi

- Load: halaman pertama kali muncul sepenuhnya kosong (hanya "STUDIO Cinder Press 41" dan "Info") dan area slideshow baru muncul setelah menunggu lama.
- Klik: slide maju 1/27 ke 2/27 dan caption berubah.
- Klik "Info": pernyataan rata tengah muncul sebagai overlay.
- Hover 2× (pada judul dan pada "Info"): tidak ada perubahan yang terlihat pada tangkapan layar.
- Tidak ada durasi animasi lain yang terukur — semua durasi lain "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load — slideshow area appears only after a long wait | Page load | BELUM TERAMATI (area muncul setelah menunggu lama; durasi tidak tercatat) | tidak tercatat |
| 2 | Click — slide advances 1/27 to 2/27, caption changes | Click on slide image | Terverifikasi | 300ms (Swiper speed: 300, sumber: INSPEKSI TERMINAL) |
| 3 | Click "Info" — centred statement overlay appears | Click "Info" | BELUM TERAMATI (overlay muncul; gerakan tidak teramati) | tidak tercatat |
| 4 | Hover (title, "Info") | Hover | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: wordmark "STUDIO Cinder Press 41" — area slideshow (caption "EVEREST ISLES, Store Design", counter "1/27") — klik gambar → slide 2 ("Blackstock & Weber, Gloverall Collaboration Logo, Label Design", "2/27") — klik "Info" → overlay pernyataan studio ("Contact", "Instagram").

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gambar slide TIDAK PERNAH render di browser observasi — tiap slide menampilkan ikon broken-image di kiri atas persegi panjang abu pucat, dan browser melaporkan gambar gagal dimuat, pada slide 1/27 maupun 2/27. Di build, area slide diganti kotak abu pucat + indikator broken-image, bukan gambar asli.
- Hanya 2 caption yang terlihat ("EVEREST ISLES, Store Design" dan "Blackstock & Weber, Gloverall Collaboration Logo, Label Design"). 25 caption lain ada di halaman tetapi tidak terlihat di tangkapan layar — tidak dibangun, hanya dicatat di bagian 12.
- Durasi transisi slide di build adalah 300ms (Swiper speed: 300, terukur dari app.js via inspeksi terminal).
- Load yang lambat (halaman awal kosong, area slide muncul setelah menunggu lama) tidak direplika sebagai efek; area slide ditampilkan langsung.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- 25 caption slide lain ada di halaman tetapi tidak terlihat di tangkapan layar, sehingga tidak dikutip di sini dan tidak dibangun.
- Tautan "Visit" tercantum di halaman untuk sebagian proyek tetapi tidak terlihat di tangkapan layar, sehingga tidak dikutip di sini dan tidak dibangun.
- Caption slide ("EVEREST ISLES", "Blackstock & Weber", "1/27") tidak ada di HTML mentah — slide dimuat via JS (lihat INSPEKSI TERMINAL di prompt); ini konsisten dengan laporan browser, bukan bukti fabrikasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cinderpress41.example — dicek terminal 28 Nov 2026, HTTP 200, homepage 2.730 byte (sangat kecil: konten slide dimuat via JS). CSS 1 file: `assets/css/style.css` (34.506 byte, HTTP 200). 0 blok `<style>` inline. JS utama `assets/js/app.js?20240105` (164.567 byte, HTTP 200) juga diunduh untuk cross-check — isinya bundle webpack (jQuery + Swiper) + kode situs.
- Durasi: 1s; 2s; 3s; 4s; 5s; `5000s` (nilai `transition: background-color 5000s` — trik anti-autofill browser, BUKAN durasi animasi); Swiper `speed: 300` (ms, dari konfigurasi di app.js: `initialSlide:0,speed:300`).
- Easing: `cubic-bezier(.215,.61,.355,1)` (hover link/button); `ease-out` (Swiper); `linear` (6×, preloader/ticker).
- Keyframes: `fade-in` (opacity 0→1, dengan display none→block), `fade-out` (kebalikan), `indicator` (height 0→40px, top 0→40px), `ticker` (translate3d 0→-50%), `swiper-preloader-spin`.
- Animasi / transisi (dengan konteks):
  - Preloader Swiper: `animation: swiper-preloader-spin 1s linear infinite`
  - Link/button hover: `transition: opacity .4s cubic-bezier(.215,.61,.355,1)`; saat hover `opacity: .6`
  - Swiper: `transition: opacity .3s` (pagination), `transition: transform .2s, top .2s` (tombol nav)
  - `fade-in` / `fade-out` / `indicator` / `ticker`: keyframes TERDEFINISI di CSS, tetapi pemakaian (selector `animation:` yang merujuknya) tidak terlacak di file CSS — pemakaian kemungkinan via class yang ditambah JS; durasi pemakaiannya tidak tercatat
- Font: `Diatype-Regular` (2× `@font-face`; stack `Diatype-Regular, Yu Gothic Medium, Hiragino Kaku Gothic ProN, YuGothic`); `Squada One, sans-serif` (variabel `--font-b`); `swiper-icons` (ikon Swiper).
- Warna (hex terbanyak): `#000` (11×), `#fff` (6×), `#1a4192` (5×), `#9b9b9a` (4×), `#d4d4d4` (2×), `#007aff` (1×, `--swiper-theme-color`), `#ff9` (1×), `#ccc` (1×), `#f7f7f7` (1×), `#c7c8cb` (1×), `#fb0000` (1×), `#f4f4f4` (1×, `.bgc--light-gray`), `#f7f6f3` (1×, `.bgc--cream`); rgba: `rgba(0,0,0,.15)`, `rgba(0,0,0,.25)`, `rgba(0,0,0,.47)`, `rgba(0,0,0,.5)`.
- Breakpoint (media query): `max-width: 600px`, `max-width: 900px`, `@media(hover:hover)`.
- Radius: `0`, `4px`, `8px`, `50px`, `100px`, `50%`.
- Ukuran teks: `10px`, `11px`, `12px`, `13px`, `14px`, `16px`, `30px`, `62.5%` (root), `100%` (reset).
- Inline style: tidak tercatat (0 atribut `style="..."` yang relevan di HTML mentah; 0 blok `<style>`).
- H1: reset `h1,h2,h3,h4,h5,h6{font-weight:400;letter-spacing:.03em;line-height:1.4em}` dan `font-size:100%` (reset) — ukuran H1 khusus tidak tercatat; H1 di HTML berisi `<img src="assets/img/logo.svg" alt="STUDIO Cinder Press 41">`.
- Container / grid: sistem kolom `.col-1` … `.col-12` + `.col-md-*`, `.col--auto`, `.col--right`; `display:flex` 5×, `display:grid` 0×; `grid-template` tidak tercatat.
- Cross-check string: "STUDIO Cinder Press 41" — KETEMU, 5× di HTML homepage (title, meta og:title/site_name, alt logo H1).
- Catatan: caption slide ("EVEREST ISLES", "Blackstock & Weber", "1/27") TIDAK ADA di HTML mentah (grep 0×) — `#projects` (`.swiper-wrapper`) kosong di HTML; slide dimuat JS dari field WordPress (`projects_project_image`, `projects_project_description`, `projects_project_video` di app.js bundle). Endpoint data tidak terungkap plain-text di bundle (webpack, module 266).
- Yang BELUM TERAMATI: durasi pemakaian keyframes `fade-in`/`fade-out`/`indicator`/`ticker` (hanya definisi yang ketemu); nilai `5000s` bukan durasi animasi.
