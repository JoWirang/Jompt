# Prompt Replika 1:1 — Aurelia Lab 39 of the New — https://aurelialab39.example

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
# Spesifikasi Replika 1:1 — Aurelia Lab 39 of the New — https://aurelialab39.example

Gabungan No. 345 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, tampilan kedua dibuka ("Artists" — toggle dalam halaman, URL tidak berubah). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Aurelia Lab 39
- URL: https://aurelialab39.example
- Jenis: situs musik / artist & talent services (Majestic Casual), satu viewport tetap, tanpa scroll vertikal, dengan tampilan "Artists" sebagai toggle dalam halaman.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar krem / off-white dengan grid samar titik-titik hitam kecil; foto hitam-putih; huruf serif hitam untuk wordmark raksasa "Aurelia Lab 39 of the New®"; sans-serif hitam kecil polos untuk navigasi dan footer.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Navigasi atas, kiri ke kanan: "Artists", "Releases", "Events", "Shop", "About".
- Tautan "Artists" mengarah ke https://aurelialab39.example itu sendiri — mengkliknya menampilkan daftar artis di halaman yang sama (toggle dalam halaman, bukan halaman terpisah).
- Hover pada tautan "Artists" tidak menghasilkan perubahan terlihat di screenshot.

## 4. Hero

- Intro load: layar seluruhnya hitam dengan "Aurelia Lab 39 of the New®" dalam huruf serif putih besar di tengah; setelah menunggu sekitar 6 detik warna hitam hilang dan homepage krem dengan kolase foto, navigasi, dan footer tampil.
- Load kedua: keadaan mid-transisi tertangkap — latar krem dengan grid titik samar dan wordmark abu-abu pucat, tanpa foto dan tanpa navigasi atas yang terlihat — dan setelah menunggu sekitar 6 detik lagi homepage penuh tampil dengan semua 12 gambar ter-decode.
- Intro adalah overlay hitam / fade-out yang menyingkap homepage; durasi persis dalam ms adalah "not recorded" (hanya bahwa perubahan terjadi dalam dua penantian ~6 detik).

## 5. Isi homepage

Teks verbatim — homepage: "Artists" ; "Releases" ; "Events" ; "Shop" ; "About" ; "Aurelia Lab 39 of the New®" ; "Aurelia Lab 39 of the New® | artist & talent services by Majestic Casual" ; "Newsletter" ; "Bandcamp" ; "Soundcloud" ; "Instagram" ; "YouTube". Tidak ada harga atau angka lain yang terlihat.

### 5.1 Kolase foto artis

- Kolase tersebar 12 foto artis hitam-putih berbagai ukuran, menumpuk wordmark serif hitam raksasa di bawah: "Aurelia Lab 39 of the New®" (dengan ® melingkar di kanan atas wordmark).
- Label gambar artis dalam struktur halaman: "Em Glasser", "Ngaiire", "North Naim", "Theodor Black", "Nora Lilith", "Eddington Again", "Eddington Again", "Nora Lilith", "Theodor Black", "North Naim", "Ngaiire", "Em Glasser" — keenam nama artis muncul dua kali dalam struktur, dalam urutan maju dan terbalik (itu data struktur, bukan duplikasi konten; di build kolase 12 foto tampil sekali).
- Saat load pertama, 12 gambar dilaporkan tidak tersedia di tangkapan pertama lalu ter-decode; saat load kedua 12 gambar yang sama lagi-lagi pertama tidak tersedia lalu ter-decode setelah menunggu.
- Hover pada gambar artis ("Em Glasser") tidak menghasilkan perubahan terlihat di screenshot.

### 5.2 Wordmark dan footer

- Wordmark serif hitam raksasa di bawah: "Aurelia Lab 39 of the New®".
- Baris bawah, kiri ke kanan: "Aurelia Lab 39 of the New® | artist & talent services by Majestic Casual" ; "Newsletter" (tengah) ; "Bandcamp" / "Soundcloud" ; "Instagram" ; "YouTube".

## 6. Footer

- Sama seperti 5.2: "Aurelia Lab 39 of the New® | artist & talent services by Majestic Casual" — "Newsletter" — "Bandcamp" / "Soundcloud" — "Instagram" / "YouTube".

## 7. Halaman kedua / tampilan — "Artists" (URL sama, https://aurelialab39.example)

- Setelah mengklik "Artists", kiri atas menampilkan "Artists" dan, tepat di bawahnya, baris "Em Glasser, Ngaiire, North Naim, Theodor Black, Nora Lilith, Eddington Again" (dengan ikon lingkaran-silang kecil di tepi kiri jauh), sementara kolase foto, wordmark raksasa, dan footer tetap tidak berubah.
- Alamat tautan "Artists" adalah https://aurelialab39.example mengonfirmasi ini toggle dalam halaman, bukan halaman terpisah.

## 8. Animasi

- Intro load, teramati pada kedua load: layar hitam dengan "Aurelia Lab 39 of the New®" putih besar, lalu homepage krem tampil setelah menunggu sekitar 6 detik (load kedua: keadaan mid-transisi tertangkap — latar krem dengan grid titik samar dan wordmark abu-abu pucat, tanpa foto dan tanpa navigasi atas). Intro adalah overlay hitam / fade-out yang menyingkap homepage; durasi persis dalam ms adalah "not recorded".
- Scroll dua layar ke bawah dan kembali ke atas tidak berbuat apa-apa — halaman tidak bisa di-scroll.
- Mengklik "Artists" menampilkan daftar artis seketika, tanpa gerakan teramati — perubahan keadaan instan, bukan animasi.
- Tidak ada animasi hover, loop, atau gerakan lain yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load intro — black overlay with white wordmark fades out revealing homepage | Load, whole page | Terverifikasi | tidak tercatat |
| 2 | "Artists" toggle reveals artist list | Click "Artists", top nav | BELUM TERAMATI (instant state change, no movement observed) | tidak tercatat |
| 3 | Hover artist image / "Artists" link | Hover, photo collage / nav | BELUM TERAMATI (no visible change observed) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: intro overlay hitam "Aurelia Lab 39 of the New®" — navigasi atas "Artists" "Releases" "Events" "Shop" "About" — kolase 12 foto artis — wordmark raksasa "Aurelia Lab 39 of the New®" — baris bawah "Aurelia Lab 39 of the New® | artist & talent services by Majestic Casual" / "Newsletter" / "Bandcamp" / "Soundcloud" / "Instagram" / "YouTube". Tampilan "Artists": daftar artis muncul di kiri atas ("Artists" + "Em Glasser, Ngaiire, North Naim, Theodor Black, Nora Lilith, Eddington Again"), sisanya tidak berubah.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto artis hitam-putih diganti placeholder abu-abu netral berlabel nama artis (bukan foto asli); build tidak memakai aset eksternal.
- Intro load di build memakai overlay hitam dengan wordmark putih yang fade-out dengan durasi generik; durasi persis intro asli tidak tercatat (pengamatan hanya mencatat perubahan terjadi dalam penantian ~6 detik).
- Toggle "Artists" di build menampilkan daftar artis seketika, tanpa gerakan — sesuai pengamatan.
- Keenam nama artis muncul dua kali dalam struktur halaman (maju dan terbalik); di build kolase 12 foto tampil sekali, dengan label nama yang sama.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nama artis dalam struktur halaman muncul dua kali (urutan maju dan terbalik): "Em Glasser", "Ngaiire", "North Naim", "Theodor Black", "Nora Lilith", "Eddington Again", lalu terbalik — itu data struktur, bukan duplikasi konten yang harus tampil dua kali.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Gambar yang pertama dilaporkan tidak tersedia lalu ter-decode di lingkungan observasi dicatat apa adanya pada momen tiap tangkapan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://aurelialab39.example — dicek terminal 27 Nov 2026, homepage 51.704 byte, CSS 4 file, total 149.024 karakter + 3 blok `<style>` inline 10.769 karakter.
- Font: **Graphik** (Helvetica, Arial, sans-serif), **PMINGLIU** (Times, serif) — @font-face: `PMingLiU.woff2` (tema), path `//aurelialab39.example`.
- Warna token (data terukur, hanya untuk teks prompt — jangan dipakai di build): tema `style.css`: `#f4f4ef` 11×, `#bbb` 5×; gabungan semua file: `#fff` 49×, `#000` 11×, `#f4f4ef` 11×, `#949494` 4×, `#ddd` 3×, `#f0f0f0` 3×. Token `--ds-...` / `--v0-...`: tidak tercatat.
- Elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| marquee-left (dua varian `span`) | **10s** dan **20s** linear infinite | linear | `style.css` (tema) |
| blinker (opacity 1→0 di 50%) | **.5s** linear infinite | linear | `style.css` (tema) |
| filter / opacity / border-left-color | .3s / .2s / .3s | ease-out | `style.css` (tema) |
| `#loader`: background-color | 1s | ease | inline `<style>` |
| `nav`: opacity | .5s | linear | inline `<style>` |
| fill / height | 1s | ease | inline `<style>` |
| overlay-menu__fade-in-animation / opacity / transform | .1s | ease-out / linear / ease | `block-library.css` (WordPress) |
| easing tersering | `ease` 43×, `ease-out` 7× | — | gabungan CSS |
| `@keyframes`: blinker, marquee-left (tema); overlay-menu__fade-in-animation (WP library) | — | — | `style.css` + `block-library.css` |
| `--default-transition-duration` | tidak tercatat | — | — |

- Layout & mobile: bukan Tailwind — tidak ada class `max-w-[...]` / `grid-cols-*`. Breakpoint: 500px / 600px / 768px / 769px / 782px / 812px / 1025px / 1681px / 1921px (tema + WP). Font-size: html 10px, body 10px/14px (tema); block-library em-based (1em 6×, .875em 5×, 2em 2×). Border-radius: 9999px (5×). H1: ada tapi KOSONG — `<h1><span></span></h1>` (tidak ada teks). `prefers-reduced-motion`: 3 aturan (di `block-library.css`).
- Yang BELUM TERAMATI: class `marquee` / `blink` tidak muncul di HTML mentah (animasi marquee/blinker dipasang lewat JS/tema, bukan class statis di homepage); nilai dari `block-library.css` (94.889 karakter), `classic-themes.min.css` (217 karakter), dan `wpa.css` (759 karakter, plugin Honeypot) adalah file WordPress/plugin, bukan tema situs — dicatat terpisah, bukan nilai situs.
- Catatan untuk §8A: marquee-left 10s/20s dan blinker .5s TIDAK dipetakan ke baris §8A mana pun — browser tidak pernah melihat marquee atau blinker di layar — keduanya tetap di section terminal ini saja. `#loader` background-color 1s ease juga BUKAN durasi keseluruhan intro load — durasi intro itu tetap "tidak tercatat".
