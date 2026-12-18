# Spesifikasi Replika 1:1 — Halftone Studio Nine — https://halftonestudionine.example

Gabungan No. 1106 (DPS batch 182, SiteInspire; 200-Tambahan-2 #106). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh (scroll 1, 2, 5 halaman, End, lalu 10 halaman lagi) + hover 2x (teks poster tengah "RADICAL IMAGINATION", teks "halftonestudionine.example") + halaman kedua (tidak ada yang bisa dibuka) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Halftone Studio Nine
- URL: https://halftonestudionine.example
- Jenis: situs konferensi art & design — satu halaman poster berulang, tanpa navigasi.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Tidak ada header, navigasi, menu, tautan, atau footer yang terlihat di screenshot mana pun.
- Seluruh halaman adalah tile poster yang berulang memenuhi layar.
- Scroll (10+ halaman dan tombol End) tidak pernah mencapai footer atau bagian lain; poster yang sama terus berulang.
- Tidak ada halaman kedua yang bisa dibuka.
- Urutan halaman: poster berulang — hanya itu.

## 3. Warna

- Tile poster diagonal berwarna pink panas dan hitam memenuhi seluruh layar.
- Teks hitam di atas pink dan pink di atas hitam.
- Tekstur kasar seperti hasil fotokopi di seluruh poster.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Huruf kapital sangat besar, berat, dan condensed, dipasang miring dengan kemiringan curam.
- "deSINGEL" dalam huruf campuran (mixed case).
- "halftonestudionine.example" dalam huruf kecil tebal miring (bold italic lower case).
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Tile poster diagonal memenuhi seluruh layar; tile tetangga menampilkan teks yang sama terpotong di tepi layar.
- Pola poster bergeser posisinya saat halaman di-scroll.
- Tidak ada elemen lain di luar poster.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Tile poster lengkap: "RADICAL" / "IMAGINATION" / "Halftone Studio Nine 2019" / "BIENNIAL" / "INTERNATIONAL" / "ART & DESIGN" / "CONFERENCE" / "5-6-7" / "NOVEMBER" / "deSINGEL" / "ANTWERP" / "BELGIUM" / "halftonestudionine.example".
- Tile tetangga yang terpotong di tepi layar, menampilkan fragmen teks yang sama.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks terpotong di tepi screenshot dibiarkan terpotong, tidak dilengkapi):

- Tile lengkap: "RADICAL" / "IMAGINATION" / "Halftone Studio Nine 2019" / "BIENNIAL" / "INTERNATIONAL" / "ART & DESIGN" / "CONFERENCE" / "5-6-7" / "NOVEMBER" / "deSINGEL" / "ANTWERP" / "BELGIUM" / "halftonestudionine.example"
- Fragmen tepi pada tile tetangga: "019", "ONAL", "IGN", "ENCE", "MBER", "NGEL", "TWERP", "ELGIUM", "ntegratedconf.org"
- Layar awal load 1 (i1): layar pink solid; tidak ada teks yang terlihat.

## 8. Animasi

- Layar pink solid berubah menjadi poster saat load (BELUM, r1 — pelukisan gambar / loading state, yaitu preloader, bukan animasi terverifikasi).
- Pola poster bergeser posisinya saat halaman di-scroll (BELUM, r2 — scroll-linked).
- Hover pada teks poster tengah "RADICAL IMAGINATION": tidak ada perubahan yang terlihat (BELUM, r3 — no change).
- Hover pada teks "halftonestudionine.example": tidak ada perubahan yang terlihat (BELUM, r4 — no change).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Seluruh halaman | Layar pink solid berubah menjadi poster | BELUM | tidak tercatat | i1 (pink solid) → i2 (poster) dalam load 1; ini pelukisan gambar / loading state, yaitu preloader, bukan animasi terverifikasi |
| 2 | Scroll | Pola poster | Pola bergeser posisi saat halaman di-scroll | BELUM | tidak tercatat | i2 → i4 → i5 → i6 → i7 → i10 menampilkan tile yang sama pada offset berbeda; scroll-linked |
| 3 | Hover | Teks poster tengah "RADICAL IMAGINATION" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | i7 → i8 identik kecuali kursor |
| 4 | Hover | Teks "halftonestudionine.example" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | i8 → i9 identik kecuali kursor |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang bisa dibuka — tidak ada navigasi, tautan, atau menu yang terlihat di screenshot mana pun, dan scroll (termasuk 10+ halaman dan tombol End) tidak pernah mencapai footer atau bagian lain; poster hanya berulang.
- Form ada di page (sebuah text field dan tombol Submit) tetapi TIDAK PERNAH terlihat di screenshot mana pun, sehingga tidak dipakai.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Situs mengiklankan "Halftone Studio Nine 2019", BUKAN 2017 — label penugasan yang menyebut situs ini "Halftone Studio Nine 2017" salah; dicatat di sini, jangan "diperbaiki" menjadi 2017.
- Layar pink solid di awal load (r1, BELUM): build menampilkan langsung poster dalam keadaan settle, tanpa layar pink awal + §11 ini.
- Pola poster bergeser saat scroll (r2, BELUM): build menampilkan pola poster berulang yang bergeser secara alami mengikuti scroll halaman + §11 ini.
- Hover teks poster dan "halftonestudionine.example" (r3–r4, BELUM): tidak ada perubahan — build tidak memberi efek hover apa pun pada teks poster + §11 ini.
- Form (text field + tombol Submit) ada di page tetapi TIDAK PERNAH terlihat di screenshot — dicatat sebagai page-data saja di sini; build TIDAK membangun form tersebut + §11 ini.
- Tidak ada stand-in berangka di build ini: semua animasi BELUM dan dibangun sebagai state akhir/statis, §8A tetap "tidak tercatat" di semua baris.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Layar pink solid awal load (r1, BELUM): pelukisan gambar / loading state — build langsung menampilkan poster settle, tanpa layar pink awal.
- Form (text field + tombol Submit): ada di page tetapi tidak pernah terlihat di screenshot — TIDAK dibangun, hanya didokumentasikan di §9 dan §11.
- Isi apa pun di luar poster yang teramati — tidak ada yang teramati.
- Tidak ada banner cookie/privacy di situs ini; tidak ada teks cookie/privacy yang terlihat di screenshot mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 30 Nov 2026 ~06:12 Makkah (cara Moy: curl homepage SEKALI dengan browser User-Agent Chrome 120 + unduh CSS situs + bedah python3). Homepage HTTP 200, `text/html; charset=UTF-8`, 568.197 B (cek silang curl parent: 200, 568.191 B — selisih 6 B, abaikan).

- CSS dibedah: `assets/css/screen.css?v=1.3.2` — 200, 37.849 B. JS dibedah: `assets/js/main.js?v=1.1` — 200, 4.926 B (jQuery 3.4.1 + vanilla-lazyload CDN hanya dicatat, tidak dibedah isinya).
- Tidak ada `@keyframes` dan tidak ada deklarasi `animation` di CSS situs. Semua gerak di CSS hanya `transition`.
- Font: `AgipoBoldCond` (judul/poster, `@font-face` woff/ttf) dan `BauPro` (body). Warna token: `#F896A7` (pink) dan `#000` saja. Breakpoint: 768 px, 1024 px, 1920 px. `border-radius: 0px`. Ukuran teks: judul `30px` / `4.3vw`, body `19–23px`.
- Struktur: `body` dan tiap `section` memakai `background-image: url("../img/bg.jpg")` + `background-size: 100% auto` di atas `background-color: #F896A7`; varian grunge `bg-2.jpg` … `bg-5.jpg` + `grunge_N.gif` diganti per `data-grunge` (JS `grunge++`, reset ke 1 setelah 5).

- CATATAN PEMETAAN §8A: §8A parent 0/4, semua BELUM. **Tidak ada fill.** Semua nilai di bawah ini terminal-only; bukan fill §8A, dan status parent tidak diubah:
  - r1 — Load, layar pink → poster (BELUM): terminal-only, tanpa nilai waktu. Tidak ada transition/animation pada `body`/`section` untuk background. Yang ada hanya `background-color: #F896A7` (pink solid = warna dasar sebelum `bg.jpg` terlukis). Perubahan pink → poster adalah pelukisan gambar latar, bukan animasi berdurasi. Tidak ada nilai yang bisa dipetakan.
  - r2 — Scroll, pola poster bergeser (BELUM): terminal-only, tanpa nilai waktu. `background-size: 100% auto`, tidak ada `background-attachment`/`animation`/parallax di CSS. Pergeseran murni scroll-linked.
  - r3 — Hover teks poster "RADICAL IMAGINATION", no change (BELUM): terminal-only, tanpa nilai waktu. Poster adalah gambar latar, bukan teks DOM — tidak ada aturan hover apa pun untuknya. `transition: transform 100ms cubic-bezier(0.25, 0.46, 0.45, 0.94)` yang ada di CSS hanya milik `.nav a span`, `.overlay nav a`, dan `.speakers a span, .partners a span` (efek skew nav/speaker, elemen yang tidak pernah teramati di screenshot) — bukan teks poster. Jangan dipetakan ke r3.
  - r4 — Hover "halftonestudionine.example", no change (BELUM): terminal-only, tanpa nilai waktu. Sama seperti r3: teks itu bagian dari gambar poster, bukan link DOM; tidak ada aturan hover untuknya.
  - Di luar §8A (terminal-only, tidak dipetakan ke baris mana pun): transisi antar-seksi `pageTransition()` di `main.js` — `section.moving` / `.overlay.moving` `transition: transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)` (`.incoming` = `translate3d(100vw, 0, 0)`), JS menyelesaikan transisi pada `setTimeout` 1050 ms (`transition_speed = 500` dideklarasi tapi tidak dipakai sebagai durasi transisi). Tidak ada baris §8A untuk ini karena observasi browser tidak pernah melihat navigasi antar-seksi (tidak ada nav/menu yang terlihat, tidak ada halaman kedua). Juga: `.mobile-nav .menu` `transition: transform 1s` (easing sama) dan `.newsletter-overlay` `transition: opacity 500ms` + form `transition: bottom 500ms` — overlay newsletter/form tidak pernah terlihat di screenshot, terminal-only.
