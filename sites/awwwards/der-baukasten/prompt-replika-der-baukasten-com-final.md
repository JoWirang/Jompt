# Spesifikasi Replika 1:1 — GridRunner — https://gridrunner.example

Gabungan No. 1012 (DPS batch 163, Awwwards; Awwwards 200-Tambahan-2 #12). Diobservasi live 29 Nov 2026 ~18:32 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× + scroll penuh + hover 2× + reload final. Situs single page — tidak ada halaman kedua internal. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang dipakai, tidak ada klik yang butuh akun. Tautan "Download 3D Model" hanya di-hover, tidak diklik.

## 1. Identitas

- Nama situs: GridRunner
- URL: https://gridrunner.example
- Jenis: konsep mainan / game design — set konstruksi 3D hewan dari potongan berwarna.
- Bahasa: EN (dengan nama hewan dalam bahasa Ukraina + transliterasi).

## 2. Struktur

- Hero: "A subtle concept for game design or interior mood" + "Contact Us →" + judul besar "GridRunner".
- Panel hewan 1 — rooster (biru terang): "/ 'pìu̯nek /" + "ПІВНИК" + deskripsi + "↓ Download 3D Model".
- Panel hewan 2 — stork (oranye-merah): "/ 'buz'ko /" + "бузько" + deskripsi + "↓ Download 3D Model".
- Panel hewan 3 — horse (kuning pucat): "/ 'konek /" + "КОНИК" + deskripsi + "↓ Download 3D Model".
- Footer: "GridRunner" + "Crafted with ❤️ by tubik".
- Urutan halaman: hero — panel rooster — panel stork — panel horse — footer. Scrolling lambat dan sticky — tiap panel hewan butuh beberapa langkah scroll.

## 3. Warna

- Latar hitam di seluruh halaman; huruf sangat besar berwarna putih untuk judul dan nama hewan Cyrillic; panel hewan berwarna biru terang, oranye-merah, dan kuning pucat. Potongan 3D berwarna hijau pekat, merah-oranye, kuning-oranye, dan biru terang, dengan lingkaran merah kecil di belakang huruf "B" pada judul hero.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero dan nama hewan Cyrillic sangat besar, tebal, dan berat; teks deskripsi panel berupa huruf biasa; pengucapan ditulis dalam garis miring dengan tanda fonetik.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero layar penuh dengan judul sangat besar dan potongan 3D di tengah; tiap panel hewan memenuhi layar dengan potongan 3D di kiri dan teks di kanan; footer hitam di bawah.
- Panel hewan: potongan 3D di kiri, nama + pengucapan + deskripsi + tombol download di kanan.

## 6. Komponen

- Hero: "A subtle concept for game design or interior mood" — "Contact Us →" — "GridRunner" (dengan lingkaran merah kecil di belakang huruf "B").
- Panel rooster (biru terang): "/ 'pìu̯nek /" — "ПІВНИК" — "An affectionate term for a rooster." — cerita Pivnyk — "↓ Download 3D Model".
- Panel stork (oranye-merah): "/ 'buz'ko /" — "бузько" — "A sweet, tender nickname for a stork." — cerita Busko — "↓ Download 3D Model".
- Panel horse (kuning pucat): "/ 'konek /" — "КОНИК" — "A playful nickname for a horse." — cerita Konyk — "↓ Download 3D Model".
- Footer: "GridRunner" — "Crafted with ❤️ by tubik".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "A subtle concept for game design or interior mood" / "Contact Us →" / "GridRunner"
- Panel rooster: "/ 'pìu̯nek /" / "ПІВНИК" / "An affectionate term for a rooster." / "Pivnyk—not just a rooster, but the guardian of dawn in old tales. Perched high on rooftops, he'd crow not to wake people, but to chase away the dark. It's said he once stood alone at the edge of the forest and scared off the night with one cry. His feathers gleam like embers, and when you hear a rooster before sunrise—it might be him, reminding the world to stay brave." / "↓ Download 3D Model"
- Panel stork: "/ 'buz'ko /" / "бузько" / "A sweet, tender nickname for a stork." / "Busko, the gentle stork spirit, flies between worlds. Legends say he carries dreams, not just babies, wrapping them in clouds and placing them in sleeping cradles. His nests are built from light and old lullabies. If you see him standing in a field at dusk, still as a statue—don't disturb him. He might be listening to your unspoken wish." / "↓ Download 3D Model"
- Panel horse: "/ 'konek /" / "КОНИК" / "A playful nickname for a horse." / "Konyk is a tiny horse with wind in his hooves and mischief in his eyes. Folk stories say he once outran a thunderstorm and was gifted endless youth. He races through meadows, stealing socks and hiding spoons, just for fun. If something vanishes from your home and the breeze feels playful—smile. Konyk's been here." / "↓ Download 3D Model"
- Footer: "GridRunner" / "Crafted with ❤️ by tubik"

## 8. Animasi

- Potongan 3D di kiri tiap panel hewan terlihat tersebar di satu screenshot dan tersusun menjadi hewan di screenshot berikutnya, lalu tersebar lagi saat scroll berlanjut — scroll-driven.
- State 3D hero berbeda antar load: rooster kecil tersusun di load 1 setelah menunggu, potongan besar meledak di load 2.
- Hover pada "Contact Us" tidak menunjukkan perubahan terlihat.
- Hover pada "↓ Download 3D Model" (stork): tombol berubah dari outline putih menjadi isi terang solid — perubahan warna saja.
- Saat load, layar hitam hanya dengan logo kecil warna-warni di tengah, lalu hero muncul setelah menunggu sekitar lima detik — loading state.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll | Potongan 3D berwarna di kiri tiap panel hewan | Potongan terlihat tersebar di satu screenshot dan tersusun menjadi hewan di screenshot berikutnya, lalu tersebar lagi saat scroll berlanjut | BELUM | tidak tercatat | Scroll-driven / scroll reveal, tanpa gerak kontinu tertangkap |
| 2 | Load | Potongan 3D hero | Rooster kecil tersusun di load 1 setelah menunggu, potongan besar meledak di load 2 | BELUM | tidak tercatat | Perbedaan antar load, sesuai aturan |
| 3 | Hover pada "Contact Us" | "Contact Us →" | Tidak ada perubahan terlihat di screenshot | BELUM | tidak tercatat | Hover tanpa gerak |
| 4 | Hover pada "↓ Download 3D Model" (stork) | Tombol download | Tombol berubah dari outline putih menjadi isi terang solid | BELUM | tidak tercatat | Perubahan warna hover saja, tanpa gerak tertangkap |
| 5 | Load | Seluruh halaman | Layar hitam hanya logo kecil warna-warni di tengah, lalu hero muncul setelah menunggu sekitar lima detik | BELUM | tidak tercatat | Loading indicator / loading state |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Tidak ada — situs single page dengan tiga section hewan dan footer; tidak ada halaman kedua internal yang terlihat di screenshot. Klik "Contact Us" tidak memindahkan tab ke mana pun.
- Tidak ada halaman kedua yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Assembly 3D scroll-driven (§8A r1, BELUM): potongan tersebar–tersusun mengikuti scroll — build menampilkan potongan dalam keadaan tersusun (state hewan jadi), tanpa animasi rakitan mengikuti scroll.
- State 3D hero berbeda antar load (§8A r2, BELUM): build memakai state load 1 (rooster kecil tersusun); state load 2 (potongan besar meledak) dicatat di sini.
- Loading state (§8A r5, BELUM): layar hitam + logo kecil warna-warni — tidak dibangun (transient).
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, semua durasi "tidak tercatat").

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie / privacy yang terlihat di screenshot mana pun untuk situs ini.
- Model 3D asli — tidak bisa di-embed; build memakai placeholder potongan berwarna berlabel.
- File download "Download 3D Model" — tautan hanya di-hover, tidak diklik; build memakai tombol tanpa unduhan (data-dead).
- Halaman kedua internal — tidak ada.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~18:45 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 43.821 byte (43.782 karakter). Cek silang curl: homepage 200, 10x. File mentah hanya di /tmp/der-baukasten-cek, sudah dihapus setelah selesai.

- CSS diunduh (4 file, total 14.107 byte): `https://gridrunner.example` (1.924 byte, Adobe Typekit, `futura-pt`, terakhir dipublikasikan 2025-07-08 UTC) + `/_nuxt/entry.BwvU8SDX.css` (5.553 byte) + `/_nuxt/index.D3Ddvcjh.css` (6.467 byte) + `/_nuxt/Three.D2ez21YK.css` (163 byte, canvas Three.js: `.canvas{height:100vh;position:fixed;...}`, `canvas{height:100%}`).
- Font: `futura-pt` (Typekit, `@font-face` n5/n4 dsb.) — satu-satunya family di CSS; `font-family:"futura-pt",sans-serif`.
- Warna token (variabel inline di HTML + CSS, persis): `--color-dark:#000`, `--color-light:#effcfc`, `--color-blue:#0581fe`, `--color-red:#f54d25`, `--color-yellow:#efc11b`, `--color-select:rgba(8,171,255,.33)`. Variabel turunan di CSS: `--primary-color:var(--color-dark)` / `var(--color-light)`, `--contrast-color:var(--color-dark)` / `var(--color-light)`. Tidak ada hex lain di file CSS (0 hex).
- Durasi / easing / keyframes terukur:
  - Tidak ada `@keyframes` dan tidak ada deklarasi `animation` di keempat file CSS.
  - `transition:transform .55s cubic-bezier(.25,1,.5,1)` (4x — termasuk `.buttons-main__icon__mover` dan elemen panel/3D) dan `transition:transform .55s cubic-bezier(.25,1,.5,1),opacity .55s cubic-bezier(.25,1,.5,1)` — durasi dominan situs ini 0,55 detik.
  - `transition:transform .6s cubic-bezier(.25,1,.5,1),opacity .6s` dan `transition:transform 1s` (2x — `.the-header__desc`, `.the-header__logo`).
  - `transition:color .1s` dan `transition:color .1s .75s` (delay 0,75 detik — tombol header, `.the-header .buttons-main`).
  - `transition:background-color .55s,color .55s` dan `transition:background-color .55s` (tombol download — relevan r4 hover, perubahan warna saja).
  - Easing: hanya `cubic-bezier(.25,1,.5,1)` (4x); tidak ada kata kunci ease/linear di CSS.
  - Transform panel: `--transform-closed:translateX(calc(16.66667% - …))` / `calc(33.33333% - …)`, `--transform-open:translateX(0)` / `translateX(1.5rem)`.
  - Inline style `transition`/`animation` di HTML: 0.
- Layout: `<h1 class="the-logo">GridRunner</h1>` (3 kemunculan identik di HTML — SSR duplikat); class `container`, `section-hero`, `section-hero__title container`; breakpoint `@media only screen and (max-width:320px/480px/768px/900px/1024px)` dan `(min-width:1025px/1440px/1920px)`; ukuran judul hero `clamp(8rem,6.917rem + 3.611vw,11.25rem)` dan `clamp(4.75rem,3.393rem + 2.121vw,5.938rem)`; `border-radius:50%` (2x) dan `.75rem`; `display:flex` 12x, `display:grid` 1x.
- CATATAN PEMETAAN §8A:
  - Tidak ada baris Terverifikasi (parent §8A 0/5) — dokumentasi saja.
  - r1 — assembly 3D scroll-driven (BELUM): terminal-only, jangan isi §8A. Transform/opacity 0,55 detik `cubic-bezier(.25,1,.5,1)` relevan, tapi pemicu scroll tidak terukur dari CSS, dan observasi mencatat potongan tersebar→tersusun→tersebar mengikuti scroll, bukan transisi waktu; JANGAN diisi sebagai durasi r1.
  - r2 — state 3D hero antar load (BELUM): tidak tercatat. Perbedaan antar load, sesuai aturan.
  - r3 — hover "Contact Us" (BELUM): terminal-only, jangan isi §8A. Tombol header `color .1s` + delay 0,75 detik — perubahan warna saja, tanpa gerak tertangkap.
  - r4 — hover tombol download (BELUM): terminal-only, jangan isi §8A. `background-color .55s` — perubahan warna saja, tanpa gerak tertangkap.
  - r5 — loading state (BELUM): tidak tercatat. Loading indicator.
  - Header transform 1 detik — terminal-only, tidak ada baris §8A-nya.
