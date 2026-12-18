# Prompt Replika 1:1 — Folio System Works — https://foliosystemworks.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Folio System Works — https://foliosystemworks.example

Gabungan No. 354 (DPS #154, batch 31, Godly). Diobservasi live 27 Nov 2026 (17:02–17:12 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan header "works" dan tautan work di halaman Works, satu halaman kedua dibuka (Works). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Folio System Works
- URL: https://foliosystemworks.example
- Jenis: independent visual design studio yang berbasis di Turin, Italia (Agency), satu homepage + halaman Works.
- Bahasa: Inggris (dengan pilihan "italiano").
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam, bentuk pink terang dan warna hover pink, blok preview oranye di halaman Works, gambar poster warna-warni (biru tua, kuning, merah, hijau).
- Huruf polos, tebal, tegak dan sangat besar untuk "Folio System Works", teks kecil polos untuk header dan footer.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header tetap (atas): kiri "Folio System Works — works, about, contacts", kanan "italiano".
- Tautan header "Folio System Works", "works", "about", "contacts", "italiano".
- Footer tetap (bawah, tetap di layar di setiap posisi scroll): "© Folio System Works Studio 2020 – all rights reserved" (kiri), "Tommaso Boccheni — 12421540019" "Gabriele Boggio — 12102600017" "Carlo Candido Todesco — 12413450011" (kanan, bertumpuk).
- Tidak ada tombol menu, tidak ada pencarian.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah satu kanvas panjang yang digerakkan scroll: bentuk starburst/blob pink besar dan wordmark raksasa "Folio System Works(Studio)" yang bergerak mengikuti scroll, dengan gambar poster proyek miring yang terbang masuk di tepi-tepi.

## 5. Isi homepage

- Header: "Folio System Works" "—" "works" "," "about" "," "contacts" "italiano".
- Heading utama (di konten halaman, hanya sebagian terlihat di layar sebagai wordmark raksasa): "Folio System Works(Studio)".
- Footer: "© Folio System Works Studio 2020 – all rights reserved" "Tommaso Boccheni — 12421540019" "Gabriele Boggio — 12102600017" "Carlo Candido Todesco — 12413450011".
- Teks yang terlihat di dalam gambar poster proyek, sebagian terpotong di tepi layar: "URBAN J..." "Jazz Win..." "CULTURAL..." "MUSEUM OF URBAN JAZZ" (sebagian terlihat), "A JAZZ..." dan kata-kata poster terpotong serupa — ditulis persis seperti terpotong; ini artwork gambar, bukan teks halaman.
- Load pertama: layar putih hanya dengan header dan footer terlihat; wordmark raksasa dan bentuk pink muncul hanya setelah scroll. Reload (load kedua) TIDAK kembali ke atas — ia memulihkan posisi scroll tengah (bentuk pink mengisi sebagian besar layar, "Folio System Works" sebagian terpotong di tepi kiri).
- Tidak ada gambar yang ter-decode di homepage (0 ter-decode; visual dirender sebagai canvas/CSS, bukan gambar HTML).

## 6. Footer

- Footer tetap di bawah layar di setiap posisi scroll (lihat bagian 3).

## 7. Halaman kedua — Works (https://foliosystemworks.example)

- Latar putih, teks hitam, tiga kolom tautan proyek.
- Semua teks terlihat, verbatim: Header seperti di homepage. "Something we did" / filter "all" "web" "motion" "identity" "art direction" / "Entrance, motion design" / "Motion reel" / "Semrush Enterprise, motion design" / "Accademia Epica, web design + development" / "Camera di Commercio Torino, motion design" / "Quiet Propaganda, web design + development" / "AgroServ, motion design" / "Abarth, motion design" / "Legend23, motion design" / "Luci d'Artista, web design + development" / "Auxiell, motion design" / "Archivi D'affetto, web design + development" / "Hey Mau, web design + development" / "Barista Attitude, motion design" / "Genoa CFC, motion design + brand development" / "Eugenio in Via Di Gioia, web development" / "Ichep 2022, visual identity" / "Mepit, visual identity" / "Times New Yoman, poster design + web design" / "Utah Jazz, design + analog animation" / "The Space that Makes Us Human, design + animation" / "Nestlè Kefir, look development + motion design" / "Allora praticamentw, exhibition" / "Abitaeco, web design + development" / "Cantene, creative coding + web development" / "Blitz&Blank, visual identity + website" / "Melamanda Rino, visual identity" / "Recontemporary, digital identity" / "Chiara Fontanot, web portfolio" / "Sand EP, art direction" / "Rocci Aldo, company website" / "Irene Salvadeo, web portfolio" / "instagram" / "behance" / "say ciao".
- Ejaan situs itu sendiri dipertahankan ("Times New Yoman", "Allora praticamentw", "Melamanda Rino", "Archivi D'affetto", "Nestlè Kefir").
- Gambar thumbnail 24–31 tetap pending (0 ter-decode) dan tidak ada thumbnail yang pernah terlihat di layar.

## 8. Animasi

- GERAKAN YANG DIGERAKKAN SCROLL (SCROLL-LINKED), efek utama: saat halaman di-scroll, bentuk starburst/blob pink besar membesar, bergerak dan berubah posisi, wordmark raksasa "Folio System Works" / "(Studio)" bergerak dan terpotong di tepi yang berbeda, dan gambar-gambar poster proyek yang miring meluncur/miriring masuk dan keluar pandangan pada sudut dan posisi yang berbeda di kedalaman scroll yang berbeda (misalnya, pada satu kedalaman scroll poster-poster duduk datar di tepi kiri dan kanan; lebih dalam, mereka miring dan sebagian tersembunyi di balik bentuk pink). Ini gerakan nyata yang terikat pada scroll; ini bukan animasi berwaktu, jadi tidak ada durasi dalam ms yang berlaku.
- PERUBAHAN WARNA HOVER (instan, TIDAK dihitung sebagai animasi): hover "works" di header mengubahnya menjadi pink; hover tautan work di halaman Works mengubah tautan itu menjadi pink. Tidak ada gerakan yang menyertainya.
- Di halaman Works, hover tautan work membuat blok preview oranye muncul di bagian atas halaman (sebagian besar di luar layar, gambarnya masih pending) — sebuah kemunculan, tanpa slide atau fade yang terlihat bergerak.
- Tidak ada animasi loader, tidak ada loop, dan tidak ada gerakan otomatis yang teramati. Tidak ada pop-up, tidak ada banner cookie.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Gerakan scroll-linked: bentuk starburst/blob pink besar membesar, bergerak dan berubah posisi; wordmark raksasa "Folio System Works" / "(Studio)" bergerak dan terpotong di tepi yang berbeda; gambar poster proyek miring meluncur masuk dan keluar pandangan pada sudut dan posisi yang berbeda | Scroll, homepage | Terverifikasi | tidak tercatat |
| 2 | Hover "works" di header / tautan work di halaman Works berubah menjadi pink | Hover, header dan daftar Works | BELUM TERAMATI (perubahan warna instan, tanpa gerakan) | tidak tercatat |
| 3 | Hover tautan work membuat blok preview oranye muncul di bagian atas halaman Works | Hover, tautan work di halaman Works | BELUM TERAMATI (kemunculan, tanpa slide atau fade yang terlihat bergerak) | tidak tercatat |
| 4 | Load: layar putih hanya dengan header dan footer; wordmark dan bentuk pink muncul hanya setelah scroll | Load, homepage | BELUM TERAMATI (tidak ada gerakan load yang teramati) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: kanvas scroll — bentuk pink dan wordmark bergerak mengikuti scroll, poster miring masuk/keluar di tepi — klik "works" (halaman Works, tiga kolom tautan proyek) — hover tautan work (berubah pink; blok preview oranye muncul di atas halaman) — klik "Folio System Works" (kembali ke homepage). Tautan "about", "contacts", dan "italiano" tidak dibuka di sesi ini.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gerakan scroll-linked dibangun dengan JS scroll listener di build; durasi tidak tercatat karena gerakan terikat pada scroll, bukan berwaktu.
- Nilai CSS scrollVert 7s ease infinite dan spinner poster 3D 6s hanya ada di section INSPEKSI TERMINAL pada prompt.md — keduanya BUKAN gerakan scroll-linked yang teramati, jadi tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Durasi lightbox WordPress hanya ada di section INSPEKSI TERMINAL (library, bukan animasi konten situs) — tidak direplika di build.
- Gambar poster dan thumbnail diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Hover pink dan blok preview oranye di build berubah/muncul seketika, tanpa transisi, sesuai pengamatan (instan).
- Tautan "about", "contacts", dan "italiano" tidak dibuka di sesi observasi — di build, tautan itu data-dead.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS scrollVert (teks vertikal berputar, 7s ease infinite) dan spinner poster 3D (6s linear infinite, rotateY 0deg → 360deg + skew) hanya ada di section INSPEKSI TERMINAL pada prompt.md — keduanya BUKAN gerakan scroll-linked yang teramati di browser.
- Durasi lightbox WordPress (lihat section INSPEKSI TERMINAL pada prompt.md): lightbox-zoom-in/out .4s, turn-on/off-visibility .25s/.35s/.4s, show-content-image .4s, overlay-menu fade-in .1s ease-out.
- Tautan "about", "contacts", dan "italiano" tidak dibuka di sesi observasi.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foliosystemworks.example — dicek terminal 27 Nov 2026, homepage 25.204 byte, CSS 8 file (4 eksternal + 4 blok `<style>` inline), total 196.004 karakter: `main.css` 64.819 byte, `normalize.css` 6.138 byte, `browsersupport.css` 509 byte, `block-library.css` (WordPress) 114.706 byte, inline `<style>` blok 0–3: 86 + 296 + 293 + 9.152 karakter (blok 3 = token preset WordPress `:root --wp--preset--*`).
- Font: **Ciao** (`"Ciao", "Arial", sans-serif`; file `ciao_grotesk.woff2/.woff/.ttf/.otf`, `@font-face` di `main.css`) + **times** (`"times", "times-new-roman", serif`; file `times.woff2/.woff/.ttf/.otf`). Tidak ada file woff2 yang di-preload di HTML.
- Warna token: warna utama situs di `main.css` hanya `#000000`, `#DDD`, `#F7A6E8` (15×, pink), `#ffffff`. Token preset WordPress (blok inline 3): `--wp--preset--color--black: #000000`, `--wp--preset--color--white: #ffffff`, `--wp--preset--color--pale-pink: #f78da7`, `--wp--preset--color--vivid-red: #cf2e2e`, `--wp--preset--color--luminous-vivid-orange: #ff6900`, `--wp--preset--color--luminous-vivid-amber: #fcb900`, `--wp--preset--color--light-green-cyan: #7bdcb5`, `--wp--preset--color--cyan-bluish-gray: #abb8c3`, `--wp--preset--color--pale-cyan-blue: #8ed1fc`. Hex lain di seluruh CSS: `#fff` (54×), `#000` (23×), `#949494` (4×), `#f0f0f0` (4×).
- Elemen utama / inline: tidak ada inline `style` berisi transition. H1: `<h1 class="support">Folio System Works<span>(Studio)</span></h1>` — aturan CSS: `h1 { font-size: 24vw; line-height: .9; color: #000000; width: 98%; mix-blend-mode: color-burn; position: absolute; z-index: 2; pointer-events: none }`, `h1 span { font-family: "times", serif; font-size: 3vw }`; class `.support` sendiri `display: none` di beberapa konteks (dan `color: #FFF !important; mix-blend-mode: normal !important` di varian lain) — H1 ini disembunyikan di sebagian tampilan.
- Durasi & easing (gabungan 8 file; sebagian besar dari `main.css` + `block-library.css`):

| Nilai | Sumber |
|---|---|
| `scrollVert` (teks vertikal berputar, `animation: scrollVert normal 7s ease infinite`) | 7000 ms, infinite, ease, main.css |
| `spinner` (poster 3D, `animation: spinner 6s linear infinite`, keyframes `rotateY(0deg) → 360deg` + skew) | 6000 ms, linear, infinite, main.css |
| Lightbox WordPress: `lightbox-zoom-in .4s`, `lightbox-zoom-out .4s`, `turn-on-visibility .25s/.35s/.4s`, `turn-off-visibility .25s/.35s/.4s`, `show-content-image .4s`, `overlay-menu__fade-in-animation .1s ease-out` | 100 / 250 / 350 / 400 ms (`.1s`=100ms, `.25s`=250ms, `.35s`=350ms, `.4s`=400ms), ease-out / default, block-library.css |
| Transisi situs: `color .2s/.4s/.5s ease`, `filter/-webkit-filter .4s/.5s ease`, `opacity .1s linear`, `opacity .2s/.4s/.45s ease`, `transform .1s ease` | 100 / 200 / 400 / 450 / 500 ms, ease (56×), linear (26×), ease-out (1×), main.css |
| Keyframes | `lightbox-zoom-in`, `lightbox-zoom-out`, `overlay-menu__fade-in-animation`, `scrollVert`, `show-content-image`, `spinbgg`, `spinkpw`, `spinner`, `spintmz`, `turn-off-visibility`, `turn-on-visibility` |
| `transition-duration: .3s` (1×) dan `0s` (1×) di block-library | 300 ms / 0 |

- Layout & mobile: `:root { font-size: 100% }` default; `@media (min-width:1921px)` → 130%; `@media (max-width:1440px)` → 90%; `@media (max-width:980px)` → 80%. Jadi semua ukuran `rem` mengecil di layar kecil. Ukuran teks di `main.css`: 11.3rem (judul hero, Ciao), 8rem, 5.2rem, 3.8rem (line-height 1.1, Ciao), 2.2rem, 1.8rem, 1.6rem, 1.5rem, 1.42rem, 1.4rem, 1.3rem, 1.2rem, 1.1rem, 1rem. H1 = 24vw (bukan rem). Breakpoint: `@media screen and (max-width:980px)` 104×, `(max-width:480px)` 26×, `(max-width:560px)` 11×, `(min-width:600px)` 7×, `(max-width:1440px)` 6×, `(min-width:782px)` 6×, `(min-width:1921px)` 4×, `(max-width:600px)` 2×, `(max-width:781px)` 1×, `(hover:none)` 1×. Radius: 9999px (6×, dari block-library), 1.5em (2×), 2em (1×), 8px (1×), 4px (1×). Container: class `container` di HTML; lebar konten dibatasi per-section `max-width: 1440px` di banyak aturan main.css; tidak ada class `max-w-*` / `grid-cols-*` di HTML mentah. `prefers-reduced-motion: reduce` ADA (5 aturan: 3× `reduce`, 2× `no-preference` — dari block-library).
- Yang BELUM TERAMATI: durasi animasi konten utama selain scrollVert/spinner (transisi hover hanya 100–500 ms generik); `.support` H1 disembunyikan di sebagian konteks sehingga ukuran H1 yang terlihat di layar tidak bisa dipastikan dari CSS saja. scrollVert 7s dan spinner 6s BUKAN gerakan scroll-linked yang teramati di browser — keduanya tidak dipetakan ke baris §8A mana pun.
