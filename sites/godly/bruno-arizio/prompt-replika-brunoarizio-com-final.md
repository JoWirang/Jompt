# Prompt Replika 1:1 — Studio—BA / Julian Weber 47 — https://julianweber47.example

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

# Spesifikasi Replika 1:1 — Studio—BA / Julian Weber 47 — https://julianweber47.example

Gabungan No. 355 (DPS #155, batch 31, Godly). Diobservasi live 27 Nov 2026 (17:02–17:12 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada thumbnail, satu halaman kedua dibuka (General Info). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Julian Weber 47 (Studio—BA).
- URL: https://julianweber47.example
- Jenis: designer and creative director (Agency), satu homepage + halaman General Info.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar abu-abu sangat pucat/putih, teks dan header hitam, teks intro abu-abu sedang, label thumbnail abu-abu sangat pucat, persegi panjang hitam besar, thumbnail bernuansa gelap, hijau, dan hitam.
- Huruf polos, kecil, tegak dan ringan untuk intro dan label, dan polos kecil hitam untuk header.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header tetap: kiri "Julian Weber 47", tengah "Selected Works" dan "General Info", kanan sebuah titik plus jam live, mis. "CET 04:11 PM".
- Tautan header "Julian Weber 47", "Selected Works", "General Info"; tautan email "hello@julianweber47.example"; setiap thumbnail adalah tombol/tautan untuk sebuah proyek.
- Tidak ada tombol menu, tidak ada pencarian.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah header tetap, paragraf intro di kanan atas, rel kiri sempit berisi thumbnail proyek kecil yang ditumpuk vertikal, dan persegi panjang hitam besar (area media/preview) yang mengisi tengah-kanan.

## 5. Isi homepage

- Header: "Julian Weber 47" "Selected Works" "General Info" "● CET 04:11 PM" (waktu maju ke 04:12 PM selama kunjungan).
- Intro: "Julian Weber 47 is a globally recognized designer and creative director based in the Netherlands, working at the intersection of design, art and photography. His body of work is permeated by a strong emphasis on visual rhythm, space and tension in attempt to create for the senses beyond the immediate perception." "For inquiries:" "hello@julianweber47.example".
- Label-label rel kiri (sebagian besar abu-abu sangat pucat, nyaris tidak terbaca di layar): "Getty Research Institute | Sculpting Harmony", "Van Moof S5 and A5 Launch", "Érika Moreira | Book '23", "Valmont Industries", "Joby Aviation", "Zentry", "Navigate", "Apeel", "Good Meat", "Adobe x Bowie 75", "Discover Lexus", "Garoa Skincare", "Impermanence", "Keepers", "Studio Maertens". Hanya "Van Moof / S5 and A5 Launch" yang jelas terbaca dalam warna hitam pada satu posisi scroll; label-label lain samar.
- Persegi panjang hitam besar di tengah tetap hitam sepanjang waktu (video/preview-nya tidak pernah diputar atau muncul di browser ini).
- Di bawah lipatan rel berlanjut dengan lebih banyak thumbnail.
- Tidak ada footer terpisah di homepage.

## 6. Footer

- Tidak ada footer terpisah di homepage.

## 7. Halaman kedua — General Info (https://julianweber47.example)

- Semua teks, verbatim (dari konten halaman; paragraf bio di atas ada di konten halaman tetapi tidak terbaca jelas di layar saat load, sementara daftar lima kolom di bawah menjadi hitam dan terbaca setelah scroll): "Julian Weber 47" "is" "a" "globally" "recognized" "designer" "and" "creative" "director" "based" "in" "the" "Netherlands," "working" "at" "the" "intersection" "of" "design," "art" "and" "photography." "His" "body" "of" "work" "is" "permeated" "by" "a" "strong" "emphasis" "on" "visual" "rhythm," "space" "and" "tension" "in" "attempt" "to" "create" "for" "the" "senses" "beyond" "the" "immediate" "perception." "As" "an" "educator," "Julian Weber 47" "advocates" "using" "design" "as" "a" "tool" "for" "dialoguing" "with" "society," "training" "designers" "to" "understand" "the" "power" "of" "their" "voices." "Preparing" "them" "to" "examine" "the" "medium" "with" "a" "critical" "eye" "while" "producing" "work" "with" "intention." — dengan kata lain, secara penuh: "Julian Weber 47 is a globally recognized designer and creative director based in the Netherlands, working at the intersection of design, art and photography. His body of work is permeated by a strong emphasis on visual rhythm, space and tension in attempt to create for the senses beyond the immediate perception. As an educator, Julian Weber 47 advocates using design as a tool for dialoguing with society, training designers to understand the power of their voices. Preparing them to examine the medium with a critical eye while producing work with intention." / "Talks, Interviews, & Publications" / "It's Nice That | Sculpting Harmony" / "The Brand Identity | Sculpting Harmony" / "Awwwards Amsterdam 2022 Talk" / "Lover's Magazine Interview" / "Communication Arts | Impermanence" / "British Interactive Media Association Panel" / "Under Consideration | Toptal" / "Top Interactive Agencies Interview" / "Awwwards Workshop | Amsterdam" / "FWA Spotlight" / "PAGE Magazine" / "Recent Work" / "Joby Aviation" / "Getty | Sculpting Harmony" / "Navigate" / "Zentry" / "Erika Moreira | Book '23" / "Valmont Industries" / "Keepers" / "Van Moof S5 & A5" / "Discover Lexus" / "Apeel" / "Good Meat" / "Adobe x Bowie 75" / "Garoa Skincare" / "Impermanence" / "Studio Maertens" / "Fields of Practice" / "Creative Direction" / "Art Direction" / "Digital Design" / "Editorial Design" / "Photography" / "Branding" / "Interactive Storytelling" / "Graphic Design" / "Brand Systems" / "Motion Design" / "Brand Strategy" / "User Experience" / "Awards & Recognition" / "5x Clio Awards" / "6x Webby Awards" / "1x ADG Laus" / "12x Awwwards Site of the Day" / "8x The FWA" / "1x Eurobest Grand Prix" / "1x Cannes Lions" / "1x Art Directors Club Cube" / "2x Awwwards Site of the Month" / "1x Awwwards Site of the Year" / "1x One Club" / "2x FWAWWWARDS" / "Further Information" / "Lecturer in the Master's in Graphic and Digital Design, alongside Stuart Tolley, at LABASAD Barcelona in affiliation with the University of Lleida." / "Board member of the jury at the International Academy of Digital Arts & Sciences (IADAS)." / "For inquiries:" "hello@julianweber47.example" / "© 2024 Julian Weber 47" / "E-mail" "," "Instagram" "," "X" "," "Linkedin" "," "Are.na" "," "Savee" "," "Behance" / "Development by" "Jason Bradley". "2x FWAWWWARDS" adalah ejaan situs itu sendiri.
- Logo dua lingkaran hitam besar berada di kiri bawah di atas footer.
- Animasi di halaman Info: tidak ada yang teramati bergerak; teks yang menjadi terbaca setelah scroll dicatat hanya sebagai kemunculan saat scroll, durasi tidak tercatat.

## 8. Animasi

- LOADER: halaman kosong, lalu munculnya logo tengah, lalu konten homepage muncul setelah logo diklik — konten muncul antara klik dan screenshot berikutnya; tidak ada slide, fade, atau gerakan yang terlihat bergerak.
- Jam di header diperbarui per menit ("CET 04:11 PM" ke "CET 04:12 PM") — angka statis yang berubah, bukan animasi.
- Hover thumbnail dua kali tidak menghasilkan perubahan terlihat: persegi panjang hitam besar tetap hitam dan tidak ada label yang berubah menjadi hitam di screenshot berikutnya (satu percobaan hover dilaporkan tertutup elemen lain). Tidak ada gerakan hover yang teramati.
- Di halaman Info, paragraf bio dipecah menjadi elemen kata terpisah di konten halaman tetapi tidak terbaca jelas saat load; section-section bawah menjadi teks hitam yang terbaca hanya setelah scroll ke bawah — kemunculan saat scroll, tanpa fade atau slide yang terlihat bergerak.
- Tidak ada loop, tidak ada gerakan otomatis, dan tidak ada gerakan loader yang teramati. Tidak ada pop-up, tidak ada banner cookie, tidak ada gerbang login.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Loader/logo muncul: halaman kosong, lalu logo tengah muncul, lalu konten homepage muncul setelah logo diklik | Load lalu klik logo, homepage | BELUM TERAMATI (konten muncul antara klik dan screenshot berikutnya; tidak ada slide, fade, atau gerakan yang terlihat bergerak) | tidak tercatat |
| 2 | Jam live di header diperbarui per menit ("CET 04:11 PM" ke "CET 04:12 PM") | Otomatis per menit, header kanan | BELUM TERAMATI (angka statis yang berubah, bukan animasi) | tidak tercatat |
| 3 | Hover thumbnail: persegi panjang hitam besar tetap hitam, tidak ada label yang berubah menjadi hitam | Hover, thumbnail rel kiri | BELUM TERAMATI (tidak ada gerakan hover yang teramati) | tidak tercatat |
| 4 | Teks Info muncul saat scroll: section-section bawah menjadi teks hitam yang terbaca hanya setelah scroll ke bawah | Scroll, halaman General Info | BELUM TERAMATI (kemunculan saat scroll, tanpa fade atau slide yang terlihat bergerak) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: layar loader kosong — logo tengah muncul — klik logo (konten homepage muncul: header, intro, thumbnail, persegi panjang hitam) — scroll (lebih banyak thumbnail) — klik "General Info" (halaman Info, lima kolom daftar) — klik "Julian Weber 47" / "Selected Works" (kembali ke homepage).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS reveal/clip-path 1000ms hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan reveal apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Jam header di build ditulis sebagai teks statis "● CET 04:11 PM" seperti teramati — JANGAN bangun jam berdetak.
- Thumbnail dan persegi panjang hitam diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun; persegi panjang hitam besar tetap hitam.
- Label-label rel kiri sebagian besar abu-abu sangat pucat dan nyaris tidak terbaca — di build, label ditampilkan dengan warna abu-abu sangat pucat kecuali "Van Moof S5 and A5 Launch" yang tampil hitam.
- Teks halaman Info di build tampil statis seluruhnya — tidak ada reveal saat scroll.
- Logo loader di build muncul seketika dan konten homepage muncul seketika setelah logo diklik, tanpa slide atau fade.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS reveal/hover utama (lihat section INSPEKSI TERMINAL pada prompt.md): `transition: opacity 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99), transform 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99)` dan `transition: clip-path 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99)`. Browser tidak melihat gerakan reveal — nilai ini tidak direplika sebagai animasi di build.
- Situs memakai Lenis smooth-scroll (`html.lenis` di CSS) — durasi Lenis tidak ada di CSS yang terambil.
- CSS lengkap situs tidak terambil dari homepage (hanya blok `<style>` kritis + Typekit) — nilai di luar blok itu tidak tercatat.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://julianweber47.example — dicek terminal 27 Nov 2026, homepage 257.511 byte, CSS 2 file, total 18.035 karakter: `typekit.css` (Adobe Fonts, 1.928 byte — hanya `@font-face`, tanpa nilai layout/animasi) + **1 blok `<style>` inline 16.107 karakter** (CSS kritis Nuxt, ini sumber utama nilai). Tidak ada file CSS `_nuxt` eksternal yang ter-link dari homepage.
- Font: **HelveticaNowText** (Medium 500, `/_nuxt/fonts/HelveticaNowText-Medium.1ab22ee.woff2` + .woff, `font-display:swap`; dipakai sebagai font dasar `html{font-family:"HelveticaNowText"}`) + **eb-garamond** (Adobe Typekit, serif, normal 400 + italic 400, file `use.typekit.net/af/…` woff2/woff/opentype).
- Warna token: `body{background:#fff}`; `--color: #000` / `#a6a6a6`; hex di CSS: `#fff` (9×), `#a6a6a6` (4×), `#000` (3×). Tidak ada token warna lain yang terukur.
- Elemen utama / inline: tidak ada inline `style` berisi transition. **Tidak ada `<h1>` di HTML mentah** — konten di-render Nuxt/JS. Angka besar overlay thumbnail: `.thumbnails button span` `font-size: 32rem; color: #fff; mix-blend-mode: difference; position: absolute; top: 50%; left: 50%; transform: translate3d(-50%,-50%,0)`.
- Durasi & easing (semua dari blok `<style>` inline):

| Nilai | Sumber |
|---|---|
| Reveal/hover utama: `transition: opacity 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99), transform 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99)` | 1000 ms, `cubic-bezier(0.22, -0.01, 0.13, 0.99)` (3×, easing tersering), inline `<style>` |
| `transition: clip-path 1000ms cubic-bezier(0.22, -0.01, 0.13, 0.99)` | 1000 ms, cubic-bezier(0.22, -0.01, 0.13, 0.99), inline `<style>` |
| `transition: transform .3s, background 333ms ease` | 300 ms / 333 ms, ease, inline `<style>` |
| `transition: width 0.1s, opacity 0.4s` | 100 ms / 400 ms, default, inline `<style>` |
| `transition: none` (1×) | 0 |
| Keyframes | **tidak ada** `@keyframes` di CSS yang terambil |

- Layout & mobile: tipografi fluid: `html{font-size: calc(clamp(var(--context-min), 100vw, var(--context-max)) / var(--context))}` dengan `--context-min: 375px`, `--context-max: 1920px`, `--context: 1600` (desktop) / `990` / `390` (mobile). Skala teks: `--l: 15rem` (mobile) / `28rem` / `39rem` (desktop); `--p-m: 9rem / 10rem` (dan `11px` di satu konteks); `--p-xs: 9rem / 10rem` (dan `10px` di satu konteks); `--l-letter_spacing: -0.01em`, `--l-line_height: 1.04878em / 1.15em`, `--p-m-line_height: 1.3em`. Breakpoint: `@media only screen and (max-width:479px)` 8×, `@media only screen and (min-width:480px)` 6×, `@media(hover:hover)` 3×, `@media only screen and (min-width:480px) and (max-width:999px)` 1×, `@media only screen and (min-width:1824px)` 1×. Radius: 1000px (1×), 100% (1×). Grid: `--columns: 5`; `--gutter: 10rem / 20rem`; `--margin: 10rem / 20rem`; `--max-width: 1920px`; container class `.container{width:100%;height:100%}` + `.asset__container{width:100%;padding-top:var(--ratio)}`; tidak ada class `max-w-*` / `grid-cols-*` di HTML mentah.
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah; tidak ada `@keyframes` (semua gerakan dari transisi 1000 ms di atas); CSS lengkap situs tidak terambil dari homepage (hanya blok `<style>` kritis + Typekit) — nilai di luar blok itu tidak tercatat; `prefers-reduced-motion` tidak ada (0 aturan). Situs memakai Lenis smooth-scroll (`html.lenis` di CSS) — durasi Lenis tidak ada di CSS yang terambil. Browser TIDAK melihat gerakan reveal — reveal/clip-path 1000ms tidak dipetakan ke baris §8A mana pun.
