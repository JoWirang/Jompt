# Prompt Replika 1:1 — Cairn Provisions Craft — https://cairnprovisionscraft.example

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

# Spesifikasi Replika 1:1 — Cairn Provisions Craft — https://cairnprovisionscraft.example

Gabungan No. 338 (DPS batch 28, Godly). Diobservasi live 27 Nov 2026 (Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan produk "Radio Chair" dan "Vent Pendant", satu halaman kedua dibuka (Furniture). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi/beli/play yang diklik, tidak ada cookie banner yang diterima. Tidak ada cookie banner atau pop-up yang terlihat.

## 1. Identitas

- Situs: Cairn Provisions Craft — toko e-commerce furnitur dan pencahayaan, berbasis di Selandia Baru.
- URL homepage: https://cairnprovisionscraft.example
- Jenis: e-commerce (Furniture / Lighting), feed campuran editorial dan produk.
- Bahasa aktif: Inggris ("EN" tampil pucat/abu-abu, "DE" gelap).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; teks sans-serif hitam; ruang putih lapang.
- Grid produk halaman Furniture di latar abu-abu pucat.
- Huruf sans-serif tipis/ringan untuk teks; wordmark "Cairn Provisions Craft" hitam sangat besar.
- Tidak ada kode hex warna yang dipublikasikan; tidak ada nama font yang dicatat.

## 3. Header dan navigasi

- Navigasi atas, kiri: "Furniture" "Lighting" "Designers" "Journal" "Resources" "About".
- Navigasi atas, kanan: "Login" "Search" "Cart (0)" "EN" "DE".
- "Login" adalah tautan di header; situs tidak menuntut login dan tidak ada yang dicoba — tidak login-gated di sesi ini.
- Di bawah navigasi: wordmark "Cairn Provisions Craft" hitam sangat besar rata kanan, memenuhi sebagian besar lebar.

## 4. Hero

- Area video besar di bawah wordmark: iframe "Video" dengan tombol melingkar "Play video" di atas grid hitam-putih foto portrait.
- Video tidak diputar; grid portrait itu sendiri adalah gambar diam di tangkapan.
- Heading di bawah area video:
  - "Fifteen Years of Cairn Provisions Craft."
  - "Born in New Zealand, built for the world."

## 5. Isi homepage

- Feed campuran editorial/produk, berurutan seperti teramati:
  - Area video hero (lihat bagian 4).
  - Baris gambar jurnal/proyek dengan caption (teks terpotong dengan "…" seperti tampil di layar; kata-kata yang hilang tidak dilengkapi):
    - "To celebrate a decade and a half of visionary design, we created "The Search" - a short intimate loo…"
    - "New Release. Cairn Provisions Craft is thrilled to introduce the Cadre Chair and Cadre Stool by Copenhagen-based s…"
    - "To mark fifteen years of visionary, contemporary design, Cairn Provisions Craft presented the exhibition In Living…"
    - "Tucked within the lantern-lit streets of Naramachi, Tayura distils boutique hospitality to its most …"
    - "As New Zealand's architectural scene reaches prolific new heights, Waimataruru commands attention as…"
    - "New Release. Cairn Provisions Craft is proud to introduce the Avant Lounge Chair by NOTE (design studio). The Avan…"
  - Grid produk "New product releases" (nama tampil dua kali dalam teks yang terekstrak, lalu desainer, lalu harga bila ada):
    - "Drift Pendant" / "Drift Pendant" / "Michael Young" — tidak ada harga yang tampil untuk Drift Pendant di tampilan yang terekstrak.
    - "Radio Chair" / "Radio Chair" / "Tim Rundle" / "€805"
    - "Vent Pendant" / "Vent Pendant" / "Daniel Schofield" / "€725"
    - "Plane Lounge Chair" / "Plane Lounge Chair" / "Jamie McLellan" / "€8052" (ditampilkan persis sebagai "€8052", tanpa pemisah ribuan)
    - "Offset Coffee Table" / "Offset Coffee Table" / "Philippe Malouin" / "€4026"
    - "Sacha Chair" / "Sacha Chair" / "Philippe Malouin" / "€1952"
    - "Bloom Pendant Large" / "Bloom Pendant Large" / "Tim Rundle" / "€1208"
    - "Phase Table Light" / "Phase Table Light" / "Estudio Persona" — tidak ada harga yang tampil di tampilan yang terekstrak.
    - "Arcade Sofa" / "Arcade Sofa" / "Simon James" — tidak ada harga yang tampil di tampilan yang terekstrak.
  - Baris proyek lagi:
    - "Designed by Renzo Piano Building Workshop, a once-neglected site is transformed into a world-class g…" (terpotong)
    - "Cairn Provisions Craft is thrilled to announce that Note (design studio) will be joining our stable of internation…" (terpotong)
    - "Cairn Provisions Craft Project - OMA" / "Nestled in the heart of London's vibrant Borough Market, OMA is the latest culinary masterpiece from…" (terpotong)
    - "Our products are conceived in New Zealand, then executed through a world of design that extends from…" (terpotong)
    - "The Cloisters" / "The Cloisters is a distinctive London co-working space that blends historic brick buildings with nat…" (terpotong)
  - "Previous" (disabled) / "Next" (kontrol carousel).
  - "The Offset Stool by Philippe Malouin"
  - "Meet the Designers"
  - "Cairn Provisions Craft Project - Black HQ"

## 6. Footer

- Mengulang wordmark "Cairn Provisions Craft" dan blok alamat:
  - "Cairn Provisions Craft"
  - "Cairn Provisions Craft HQ" / "19/3 Oracle Drive" / "Albany" / "Auckland" / "New Zealand" / "+64 21 2079213"
  - "Contact us" / "Accounts" / "Stockists" / "Careers" / "Downloads" / "Assistance" / "Sustainability" / "Subscribe to our emails" / "Instagram" / "Facebook"

## 7. Halaman kedua — Furniture (https://cairnprovisionscraft.example)

- Header/footer sama seperti homepage.
- Filter di tengah atas: "All" (bergaris bawah/aktif), "Seating", "Storage", "Tables".
- Grid produk 4 kolom di latar abu-abu pucat; tiap kartu menampilkan foto produk, nama, desainer, dan harga.
- 24 produk pertama, verbatim (harga ditampilkan persis seperti di layar, tanpa pemisah ribuan):
  - "Cadre Chair — Asca Studio — €2430"
  - "Cadre Stool — Asca Studio — €2660"
  - "Radio Chair — Tim Rundle — €805"
  - "Radio Stool — Tim Rundle — €915"
  - "Avant Lounge Chair — NOTE (design studio) — €6939"
  - "Plane Lounge Chair — Jamie McLellan — €8052"
  - "Little Fellas Side Table — Jamie McLellan — €659"
  - "Little Fella Coat Stand — Jamie McLellan — €1281"
  - "Sacha Armchair — Philippe Malouin — €5124"
  - "Sacha Sofa — Philippe Malouin — €10834"
  - "Jiro Swivel Stool — John Tree — €1017"
  - "Jiro Swivel Stool - Upholstered — John Tree — €1215"
  - "Plane Coffee Table — Jamie McLellan — €2920"
  - "Passenger Chair — Simon James — €2123"
  - "Plane Dining Table Round — Jamie McLellan — €8052"
  - "Sacha Chair — Philippe Malouin — €1952"
  - "Plane Dining Table Rectangle — Jamie McLellan — €9882"
  - "Offset Shelf — Philippe Malouin — €2269"
  - "Offset Bench — Philippe Malouin — €2269"
  - "Pier Chair — Léonard Kadid — €952"
  - "Pier Barstool — Léonard Kadid — €1200"
  - "Jiro Swivel Chair — John Tree — €952"
  - "Jiro Swivel Chair - Upholstered — John Tree — €1215"
  - "Kashmir Chair — Simon James — €2660"

## 8. Animasi

- Tidak ada animasi yang terkonfirmasi teramati di situs ini. Video hero tidak diputar; hover produk tidak menunjukkan swap/fade; scroll tidak menunjukkan fade/slide-in; gambar termuat di tempat saat load.

### 8A. Tabel per-animasi

| No. | Animasi | Pemicu | Status | Durasi | Easing |
| 1 | Video hero diputar (iframe "Video", tombol "Play video" di atas grid portrait hitam-putih) | Load / klik "Play video" (tidak diklik) | BELUM TERAMATI (kontrol video ada, playback tidak teramati; grid portrait adalah gambar diam) | tidak tercatat | tidak tercatat |
| 2 | Hover tautan produk ("Radio Chair", "Vent Pendant") — swap gambar | Hover, tautan produk | BELUM TERAMATI (tidak ada swap, fade, atau gerakan yang benar-benar terlihat; tiap tautan produk berisi dua gambar di struktur halaman, yang konsisten dengan hover image swap, tapi tidak terkonfirmasi) | tidak tercatat | tidak tercatat |
| 3 | Fade/slide-in section saat scroll | Scroll | BELUM TERAMATI (section muncul sebagai blok statis saat scroll; tidak ada fade/slide-in yang terlihat) | tidak tercatat | tidak tercatat |
| 4 | Gambar termuat saat load | Load | BELUM TERAMATI (gambar termuat di tempat; satu gambar gagal saat reload; tidak ada animasi skeleton loading yang teramati) | tidak tercatat | tidak tercatat |

Terdokumentasi: 0 Terverifikasi. Belum teramati: 4.

## 9. Alur

- Tautan nav: Furniture, Lighting, Designers, Journal, Resources, About.
- Tautan "Login"; tautan "Search"; tombol "View Cart" ("Cart (0)"); tombol bahasa "EN" / "DE" (ada dua kali di struktur, header dan footer).
- Tombol "Play video" di atas video hero (iframe "Video" — tidak diputar).
- Tautan jurnal/proyek (beberapa berlabel "None" di struktur, dengan konten hanya gambar); tautan produk, masing-masing dengan dua gambar.
- Tombol carousel "Previous" (disabled) / "Next".
- Tautan "Meet the Designers"; tautan footer seperti tercantum di bagian 6.
- Perubahan keadaan instan (bukan animasi): "Furniture" bergaris bawah di halaman Furniture; "All" bergaris bawah di antara filter; "Previous" disabled.

## 10. Responsif

- Hanya ukuran desktop yang teramati (viewport observasi). Responsif tidak terverifikasi — "not verified".

## 11. Batasan yang jujur

- Saat load kedua (reload), satu gambar dilaporkan tidak tersedia (gambar 444×92 di atas, area wordmark) meski wordmark "Cairn Provisions Craft" tetap ter-render di screenshot; pada tangkapan tampilan teks berikutnya gambar hero besar (1856×1239) juga dilaporkan gagal termuat. Ini dicatat sebagai kegagalan load seperti teramati — build memakai placeholder berlabel, bukan gambar.
- Beberapa paragraf jurnal/proyek terpotong oleh ekstraksi browser dengan "…" — dikutip hanya sampai titik potong, tidak dilengkapi.
- Tidak ada harga yang tampil untuk Drift Pendant, Phase Table Light, dan Arcade Sofa di tampilan yang terekstrak — dicatat seperti teramati, bukan sebagai harga nol atau harga yang dikarang.
- Video hero tidak pernah diputar — tidak ada pengalaman video yang direplika; build memakai placeholder berlabel.
- Tidak ada cookie banner atau pop-up yang terlihat.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Form subscribe dengan checkbox (Instagram, Facebook, Magazine, Word of Mouth, Dealer / Showroom, Interior Designer / Architect, Exhibition, Other) ada di struktur halaman sebelum konten utama; tidak diisi dan field-nya tidak terlihat di screenshot — masuk bagian ini saja, tidak di build.
- Nilai durasi terminal (inspeksi terminal 27 Nov 2026): `@keyframes loading` dipakai spinner loading video `.videoplayer-loading .large-playpause:before` — animation loading .8s infinite linear (rotate 0deg → 1turn; keyframes dari Flickity v2.2.2 yang dibundel di CSS); `.designers-detail.loading` transition-duration .2s (fade loading detail desainer). Keduanya loading state, bukan animasi halaman — tidak dipetakan ke baris §8A mana pun.
- Tidak ada tag `<h1>` di HTML mentah (inspeksi terminal).
- Tidak ada transisi hover / fade scroll / keyframes lain di CSS situs (inspeksi terminal).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cairnprovisionscraft.example — dicek terminal 27 Nov 2026, homepage 78.275 byte, CSS 1 file (`main.de0b9268e510d35063e5.css`, 189.713 byte), total 189.714 karakter; 1 blok `<style>` inline 279 karakter, tanpa transition.
- Font: **MessinaSansWeb** (sans-serif) — @font-face woff2: `MessinaSansWeb-Book`, `MessinaSansWeb-BookItalic`, `MessinaSansWeb-Regular` (masing-masing .woff2 + .woff).
- Warna token: `#fff` 46×, `#000` 35×, `#f1f1f1` 5×, `#979797` 2×, `#f4f4f4` 2×, `#333` 2×, `#ff0` 1×, `#ccc` 1×, `#fafafa` 1×.
- Prompt box / elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML. (Form subscribe dengan checkbox ada di struktur halaman, field-nya tidak terlihat di screenshot browser.)
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| `@keyframes loading`: rotate 0deg → 1turn — dipakai `.video-player:not(.no-style).videoplayer-loading .large-playpause:before`: animation **loading .8s infinite linear** (spinner loading video; keyframes ini dari Flickity v2.2.2 yang dibundel di CSS) | `main.*.css` |
| `.designers-detail.loading{opacity:0}`: transition-duration **.2s** (fade loading detail desainer) | `main.*.css` |
| easing: `linear` 16×, `ease` 2×; cubic-bezier: tidak ada | `main.*.css` |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: bukan Tailwind — 0 class `sm:`/`md:`/`lg:`; tidak ada `display:grid` / `grid-template-columns` di CSS (layout via flex + carousel Flickity). Breakpoint: min-width 768px (114×), 668px (5×); max-width 767px (111×), 667px (5×). Font-size (rem): 2.2rem (18×), 1.33333rem (15×), 1.46667rem (10×), 1rem (9×), 1.26667rem (7×). Border-radius: 50% (10×), 3px (1×), 4px (1×).
- Yang BELUM TERAMATI: H1 — tidak ada tag `<h1>` di HTML mentah; durasi animasi halaman di luar loading state — tidak ada transisi hover / fade scroll / keyframes lain di CSS (hover swap produk tidak terkonfirmasi browser; tidak ada durasi hover di CSS); `prefers-reduced-motion`: tidak ada.
