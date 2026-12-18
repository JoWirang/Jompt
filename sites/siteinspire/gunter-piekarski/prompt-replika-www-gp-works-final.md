# Spesifikasi Replika 1:1 — Klara Holm One — https://klaraholmone.example

Gabungan No. 1108 (DPS batch 182, SiteInspire; 200-Tambahan-2 #108). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x (foto proyek tengah, nama proyek "L'Enclume") + halaman kedua (situs eksternal L'Enclume, tab baru) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada teks cookie/privacy di klaraholmone.example sendiri di screenshot mana pun.

## 1. Identitas

- Nama situs: Klara Holm One
- URL: https://klaraholmone.example
- Jenis: situs portofolio fotografer/desainer (galeri proyek, tautan proyek eksternal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner di klaraholmone.example sendiri.

## 2. Struktur

- Intro: layar hitam dengan logo brush-script, lalu tirai hitam terangkat perlahan memperlihatkan homepage putih (preloader, lihat §8A r1).
- Homepage: latar putih dengan tiga foto; tidak ada teks halaman yang terbaca sampai scroll.
- Setelah scroll: counter "17" (tengah atas) dan nama proyek "L'Enclume" (tengah bawah).
- Tautan proyek bersifat EKSTERNAL: klik "L'Enclume" membuka https://klaraholmone.example di tab baru, bukan halaman proyek klaraholmone.example.
- Urutan halaman: intro tirai hitam — galeri foto — (klik proyek) situs eksternal L'Enclume di tab baru.

## 3. Warna

- Layar intro hitam dengan logo brush-script putih yang dilukis tangan.
- Latar galeri putih; counter dan nama proyek hitam kecil.
- Nama proyek berubah menjadi emas/oker saat hover.
- Foto berwarna natural (adegan jalan, amplop abu-abu dengan segel lilin tembaga dan batu abu-abu).
- Di halaman kedua eksternal: wordmark serif hitam besar di atas foto full-bleed berwarna, navigasi sans-serif hitam kecil, bilah samping vertikal hijau sage dan abu-abu gelap dengan teks vertikal putih.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Logo intro berupa brush-script yang dilukis tangan.
- Counter dan nama proyek sans-serif hitam kecil.
- Di halaman kedua eksternal: wordmark serif besar, navigasi sans-serif kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Intro: layar hitam atas dan putih bawah dengan logo brush melintasi batas; batas naik perlahan.
- Galeri: tiga foto di atas latar putih.
- Counter "17" di tengah atas dan nama proyek "L'Enclume" di tengah bawah setelah scroll.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Logo intro brush-script: "GP" di atas "Works".
- Galeri tiga foto (adegan jalan; amplop abu-abu dengan segel lilin tembaga dan batu abu-abu; satu foto lain yang tidak dideskripsikan di observasi).
- Counter: "17" (tengah atas).
- Nama proyek: "L'Enclume" (tengah bawah; hitam, menjadi emas/oker saat hover).
- Halaman kedua eksternal L'Enclume: "L'Enclume" (sangat besar, serif hitam); navigasi "DINE", "STAY", "FAQS", "SHOP", "OUR FARM", "CONTACT"; teks vertikal "SIMON ROGAN" (tepi kiri) dan "RESERVATION" (tepi kanan); bilah bawah "SIGN UP TO OUR NEWSLETTER".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Intro: logo brush-script terbaca sebagai "GP" di atas "Works"; tidak ada teks lain.
- Homepage setelah intro: latar putih dengan tiga foto; tidak ada teks halaman yang terbaca.
- Setelah scroll: "17" (tengah atas), "L'Enclume" (tengah bawah).
- Halaman kedua eksternal (i37–i38): "L'Enclume"; navigasi "DINE", "STAY", "FAQS", "SHOP", "OUR FARM", "CONTACT"; vertikal "SIMON ROGAN" (tepi kiri) dan "RESERVATION" (tepi kanan); bilah bawah "SIGN UP TO OUR NEWSLETTER".
- Nama proyek lain di homepage tidak pernah muncul di screenshot mana pun; hanya proyek "17 / L'Enclume" yang legibel.

## 8. Animasi

- Tirai intro hitam terangkat perlahan memperlihatkan homepage putih; logo membalik di seberang batas yang bergerak (BELUM, r1 — tirai intro/preloader yang keluar, yang dikecualikan aturan; sangat lambat, sekitar satu menit dari hitam penuh sampai terungkap penuh di load 1).
- Galeri proyek: foto bergeser dengan parallax dan counter/nama proyek berganti saat scroll maju melalui proyek (BELUM, r2 — scroll-linked).
- Hover foto proyek tengah: tidak ada perubahan yang terlihat (BELUM, r3 — no change).
- Hover nama proyek "L'Enclume": warna berubah dari hitam menjadi emas/oker (BELUM, r4 — warna baru tampil utuh dalam satu frame tanpa frame antara yang tertangkap, sehingga tidak bisa dibedakan dari instant swap).
- Video hero halaman kedua (L'Enclume, eksternal): frame video berbeda antar load (BELUM, r5 — hanya berbeda antar load; tidak ada perubahan yang tertangkap dalam satu load).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Panel intro hitam dan logo brush | Panel hitam perlahan terangkat, memperlihatkan homepage putih; logo membalik di seberang batas yang bergerak | BELUM | tidak tercatat | i25 (hitam penuh) → i26 (batas sekitar dua perlima ke bawah) → i27/i28 (batas merayap naik) → i30 (terungkap penuh), semua dalam load 1; perubahan progresif, tetapi ini tirai intro/preloader yang keluar, yang dikecualikan aturan |
| 2 | Scroll | Galeri proyek | Foto bergeser dengan parallax dan counter/nama proyek berganti saat scroll maju melalui proyek | BELUM | tidak tercatat | i32 → i33 → i34: gambar bergeser dan tampilan berubah menjadi "17" / "L'Enclume"; scroll-linked |
| 3 | Hover | Foto proyek tengah | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | i34 → i35 identik |
| 4 | Hover | Nama proyek "L'Enclume" | Warna berubah dari hitam menjadi emas/oker | BELUM | tidak tercatat | i35 (hitam) → i36 (emas/oker) dalam satu load; warna baru tampil utuh dalam satu frame tanpa frame antara yang tertangkap, sehingga tidak bisa dibedakan dari instant swap |
| 5 | Load (halaman kedua) | Video hero L'Enclume | Frame video berbeda pada load yang berbeda | BELUM | tidak tercatat | i37 (sekelompok chef) vs i38 (close-up chef) hanya berbeda antar load; tidak ada perubahan yang tertangkap dalam satu load |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Situs eksternal — https://klaraholmone.example (L'Enclume), dibuka di tab baru saat "L'Enclume" diklik; BUKAN halaman proyek klaraholmone.example.
- Teks yang teramati (i37): "L'Enclume" (sangat besar, serif hitam); navigasi "DINE", "STAY", "FAQS", "SHOP", "OUR FARM", "CONTACT"; vertikal "SIMON ROGAN" (tepi kiri) dan "RESERVATION" (tepi kanan); bilah bawah "SIGN UP TO OUR NEWSLETTER".
- Reload akhir (i38): teks yang sama seperti i37; foto hero menampilkan frame berbeda (close-up chef) dibanding i37 (sekelompok chef).
- Halaman kedua ini TIDAK dibangun sebagai view internal di build — hanya didokumentasikan di sini (§9 dan §11). Build hanya berisi homepage klaraholmone.example; "L'Enclume" di build adalah tautan eksternal ke https://klaraholmone.example (membuka tab baru, seperti situs asli).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Tirai intro SANGAT lambat (sekitar satu menit dari hitam penuh sampai terungkap penuh di load 1) — ini preloader (r1, BELUM); build TIDAK membangun tirai intro sebagai animasi; build menampilkan langsung homepage dalam keadaan settle (latar putih, tiga foto, "17" / "L'Enclume") + §11 ini.
- Homepage tidak menampilkan nama proyek yang terbaca kecuali yang sedang tampil ("17", "L'Enclume"); nama proyek lain tidak pernah muncul di screenshot. Build hanya menampilkan proyek "17 / L'Enclume"; nama proyek lain tidak dikarang + §11 ini.
- Tautan proyek bersifat EKSTERNAL (klaraholmone.example, tab baru) — didokumentasikan di §9; TIDAK dibangun sebagai view internal; di build "L'Enclume" adalah tautan eksternal + §11 ini.
- Video hero L'Enclume menampilkan frame berbeda hanya antar load (r5, BELUM) — video tidak dibangun; halaman kedua eksternal hanya didokumentasikan + §11 ini.
- Hover foto proyek tengah (r3, BELUM): tidak ada perubahan — build tidak memberi efek hover apa pun pada foto + §11 ini.
- Hover nama proyek "L'Enclume" (r4, BELUM): build menampilkan perubahan warna hitam menjadi emas/oker saat hover sebagai instant swap, tanpa gerak + §11 ini.
- Foto ketiga galeri tidak dideskripsikan di observasi (hanya adegan jalan dan amplop abu-abu dengan segel lilin tembaga dan batu abu-abu yang dideskripsikan) — dibangun sebagai placeholder foto tanpa deskripsi tambahan + §11 ini.
- Tidak ada stand-in berangka di build ini: semua animasi BELUM dan dibangun sebagai state akhir/statis, §8A tetap "tidak tercatat" di semua baris.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tirai intro hitam (r1, BELUM): preloader ~1 menit — TIDAK dibangun sebagai animasi; build langsung menampilkan homepage settle.
- Halaman kedua eksternal L'Enclume (https://klaraholmone.example): situs domain lain — TIDAK dibangun sebagai view internal; hanya didokumentasikan di §9.
- Video hero L'Enclume (r5, BELUM): frame berbeda antar load — tidak dibangun.
- Panel cookie di situs EKSTERNAL L'Enclume (kecil, kiri bawah, tidak menutupi halaman; tidak ada yang diklik di dalamnya): TIDAK PERNAH dibangun — teksnya hanya dicatat di sini: "We use cookies" / "We use essential cookies to make this site work. With your permission, we'd also like to use cookies to understand how the site is used. You can change your choice at any time from "Cookie settings" at the bottom of every page." / "Accept all" / "Reject all" / "Manage preferences" / "Privacy notice". Panel yang sama masih ada setelah reload akhir.
- Nama proyek lain di homepage — tidak pernah teramati, tidak dibangun.
- Tidak ada banner cookie/privacy di klaraholmone.example sendiri di screenshot mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 30 Nov 2026 ~06:12 Makkah (cara Moy: curl homepage SEKALI dengan browser User-Agent Chrome 120 + unduh CSS situs + bedah python3). Homepage HTTP 200, `text/html; charset=UTF-8`, 47.726 B (sesuai cross-check parent).

- Tidak ada file CSS eksternal — semua CSS ada di satu `<style>` inline di HTML (7.502 B). JS aplikasi ada di satu `<script>` inline (9.636 B; sisanya hanya lazysizes 4.0.0-rc1 + gtag + JSON-LD).
- Font: `Moderat` (`@font-face` woff/woff2), `20px/24px` (mobile) → `22px/40px` di `@media (min-width: 591px)`. Warna: teks `#1d1d1d`, emas hover `#bea05a`, hitam `#000`, putih `#fff`. Tidak ada breakpoint selain 591 px (+ aturan landscape ponsel 320–736 px).

- CATATAN PEMETAAN §8A: §8A parent 0/5, semua BELUM. **Tidak ada fill.** Semua nilai di bawah ini terminal-only; bukan fill §8A, dan status parent tidak diubah:
  - r1 — Load, tirai intro hitam naik perlahan ~1 menit (BELUM, preloader): terminal-only, JANGAN dipetakan. Mekanisme persis dari CSS + JS inline: `.header__blind` (panel hitam penutup logo) `transition: height .5s cubic-bezier(.25, .250, .185, .99)`; JS `incrementCounter()` — tiap gambar stack selesai load, `counter++`, dan bila `counter > 4` maka `blind.style.height = 100 - progress + '%'` (progress = `Math.round(counter/stackHeight*100)`); bila semua gambar load (`counter === stackHeight`), `header.classList.add('rollup')` lalu `setTimeout(showStacks, 1000)`; `showStacks()` memunculkan tiap `.stacks__item` berurutan dengan `setTimeout(..., 150)` per item (`.stacks__item { transition: opacity .15s ease, z-index 0s ease .15s }`, `.visible { opacity: 1 }`); ada juga `setTimeout(..., 2000)` minimum di `logoLoaded()` sebelum `stacksReady = true`. Jadi tirai bukan animasi berdurasi tetap: tiap langkah naik hanya 0,5 detik, tapi keseluruhan ~1 menit itu load-bound — kecepatan gambar-gambar stack selesai diunduh yang menentukan. Nilai 0,5 detik per langkah dan jeda 1000 ms / 150 ms / 2000 ms dicatat apa adanya; tidak ada satu angka pun yang sama dengan "~1 menit" observasi. Elemen lain: `#header { transition: opacity .5s ease .5s }`, `.loading` (bar emas 5 px) `transition: height .1s ease, opacity .3s ease .3s`.
  - r2 — Scroll, galeri parallax + counter/nama proyek berganti (BELUM): terminal-only. Tidak ada `scroll` handler dan tidak ada aturan parallax di CSS/JS yang dibedah — galeri maju lewat klik (`attachEvents(i)` pada `click`/`touchend` tiap `.stacks__img`), bukan scroll. Yang ada soal counter/nama: `.stacked .stacks__counter, .stacked .stacks__title { transition: opacity .3s ease-out; opacity: 0 }` → `.stacked .hovering .stacks__counter, .stacked .hovering .stacks__title { opacity: 1 }` — fade 0,3 detik itu dipicu class `.hovering` (mouseover/mouseleave di JS), bukan scroll. Nilai 0,3 detik dicatat terminal-only; jangan dipetakan ke r2 karena pemicunya bukan scroll.
  - r3 — Hover foto proyek tengah, no change (BELUM): terminal-only. Foto sendiri (`.stacks__img`) hanya punya `transition: filter .15s ease`, dan `filter: blur(5px)` hanya aktif saat `.overlaid` (overlay terbuka), bukan saat hover. Hover pada gambar hanya menambah class `.hovering` → counter/judul memudar masuk (0,3 detik, lihat r2), fotonya sendiri tidak berubah — konsisten dengan observasi. Tidak ada nilai hover untuk foto itu sendiri.
  - r4 — Hover nama proyek "L'Enclume", hitam → emas (BELUM): terminal-only. CSS jelas: `a:link, a:visited { transition: color .15s ease }` dan di `@media (min-width: 591px)` `a:hover, a:active { color: #bea05a }` (emas; `.footer__header:hover` juga `#bea05a`). Jadi perubahan warna itu 0,15 detik, ease — sangat cepat sehingga wajar bila dalam satu frame screenshot tampak seperti instant swap, sesuai penilaian parent BELUM. Dicatat terminal-only karena status BELUM; bukan fill.
  - r5 — Load halaman kedua (L'Enclume, eksternal), frame video hero beda antar load (BELUM): tidak terinspeksi. Situs kedua (`klaraholmone.example`) adalah domain eksternal, bukan bagian dari `klaraholmone.example` — tidak di-curl/dibedah dalam tugas ini. Tidak ada nilai terminal untuk r5.
  - Di luar §8A (terminal-only): `#footer { transition: background-color 2s ease, color 2s ease }` (`.invert` = hitam/putih; `.reverting` = 0,5 detik), footer invert dipicu `setTimeout(..., 3000)` di `attachEvents(0)` dan dibatalkan/dikembalikan oleh klik `.footer__header` (`setTimeout(..., 500)`). Overlay: `.overlay { transition: opacity .15s ease }`, buka overlay memakai `setTimeout(..., 10)` + `setTimeout(..., 150)` (JS). Semua ini elemen yang tidak teramati sebagai animasi di screenshot; terminal-only.
