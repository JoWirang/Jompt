# Prompt Replika 1:1 — Oakhaven Studio 50 Oakhaven Studio 50 — https://oakhavenstudio50.example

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
# Spesifikasi Replika 1:1 — Oakhaven Studio 50 Oakhaven Studio 50 — https://oakhavenstudio50.example

Gabungan No. 344 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Studio Oakhaven Studio 50 — situs eksternal). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Oakhaven Studio 50
- URL: https://oakhavenstudio50.example
- Jenis: situs portofolio personal (creative director / graphic designer), satu viewport tetap, tanpa menu navigasi internal dan tanpa halaman kedua sendiri.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih polos; teks sans-serif hitam tebal di seluruh halaman; tanpa warna, gambar, atau huruf dekoratif.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header, menu, atau bar footer. Tidak ada scrollbar; halaman tidak bisa di-scroll — seluruh konten muat dalam satu layar dengan ruang putih besar di bawahnya.
- Empat kolom teks sans-serif hitam kecil tebal, kiri ke kanan: paragraf pengantar lebar; "CONTACT" dengan tiga tautan; "CLIENTS AND COLLABORATORS" sebagai daftar panjang; dan "PRESS" diikuti "CREDITS" dan baris copyright.

## 4. Hero

- Tidak ada hero, gambar, atau judul besar. Konten dimulai langsung dengan paragraf pengantar di kolom pertama.

## 5. Isi homepage

Teks verbatim — homepage: "Oakhaven Studio 50 Oakhaven Studio 50 is a Creative Director, Graphic Designer and Founder of Studio Oakhaven Studio 50, with an international clientele and network. Previous experience includes 2×4 in New York City, Studio Claus Due in Copenhagen, and Art Gallery of New South Wales in Sydney. Please contact to discuss potential collaborations or commissions. A detailed portfolio is available upon request." ; "CONTACT" ; "Email ↗" ; "LinkedIn ↗" ; "Instagram ↗" ; "CLIENTS AND COLLABORATORS" ; "2 x 4" ; "Arper" ; "Art Gallery of New South Wales" ; "Calvin Klein" ; "Collider" ; "Columbia Australia" ; "Cultureshock" ; "Danny Fox" ; "Deus Ex Machina" ; "Flight Facilities" ; "Foolscap Editions" ; "Gallery Recordings" ; "Genesis Art Initiatives" ; "Guillem Cruells" ; "Hannah Barry Gallery" ; "Hoka" ; "Ikea" ; "Jack Whitefield" ; "Joel Bennetts" ; "Le Doyenné" ; "Patrick Oakhaven Studio 50" ; "Phaidon Press" ; "Prada" ; "SPACE10" ; "Septembre00" ; "Sotheby's" ; "Studio Claus Due" ; "Toyota Australia" ; "V1 Gallery" ; "Vans" ; "Wasted Talent Magazine" ; "Worktones" ; "PRESS" ; "SOOT, 2025" ; "Bounty Hunters, 2024" ; "Phelt Magazine, 2023" ; "DrivenxDesign Awards (Gold), 2021" ; "DrivenxDesign Awards (Silver), 2021" ; "It's Nice That (Wasted Talent), 2020" ; "Internal Affairs, 2019" ; "It's Nice That × Lecture in Progress, 2017" ; "CREDITS" ; "Design Studio Oakhaven Studio 50" ; "Development Louis Wyeeeth" ; "© 2025 Oakhaven Studio 50. All Rights Reserved".

Perhatikan ejaan seperti ditampilkan, termasuk "2×4" di paragraf versus "2 x 4" di daftar klien, "Septembre00", "DrivenxDesign", "Louis Wyeeeth", dan "Wasted Talent Magazine".

### 5.1 Kolom 1 — Pengantar

- "Oakhaven Studio 50 Oakhaven Studio 50 is a Creative Director, Graphic Designer and Founder of Studio Oakhaven Studio 50, with an international clientele and network. Previous experience includes 2×4 in New York City, Studio Claus Due in Copenhagen, and Art Gallery of New South Wales in Sydney. Please contact to discuss potential collaborations or commissions. A detailed portfolio is available upon request."

### 5.2 Kolom 2 — CONTACT

- "CONTACT" ; "Email ↗" ; "LinkedIn ↗" ; "Instagram ↗".

### 5.3 Kolom 3 — CLIENTS AND COLLABORATORS

- "CLIENTS AND COLLABORATORS" ; "2 x 4" ; "Arper" ; "Art Gallery of New South Wales" ; "Calvin Klein" ; "Collider" ; "Columbia Australia" ; "Cultureshock" ; "Danny Fox" ; "Deus Ex Machina" ; "Flight Facilities" ; "Foolscap Editions" ; "Gallery Recordings" ; "Genesis Art Initiatives" ; "Guillem Cruells" ; "Hannah Barry Gallery" ; "Hoka" ; "Ikea" ; "Jack Whitefield" ; "Joel Bennetts" ; "Le Doyenné" ; "Patrick Oakhaven Studio 50" ; "Phaidon Press" ; "Prada" ; "SPACE10" ; "Septembre00" ; "Sotheby's" ; "Studio Claus Due" ; "Toyota Australia" ; "V1 Gallery" ; "Vans" ; "Wasted Talent Magazine" ; "Worktones".

### 5.4 Kolom 4 — PRESS dan CREDITS

- "PRESS" ; "SOOT, 2025" ; "Bounty Hunters, 2024" ; "Phelt Magazine, 2023" ; "DrivenxDesign Awards (Gold), 2021" ; "DrivenxDesign Awards (Silver), 2021" ; "It's Nice That (Wasted Talent), 2020" ; "Internal Affairs, 2019" ; "It's Nice That × Lecture in Progress, 2017" ; "CREDITS" ; "Design Studio Oakhaven Studio 50" ; "Development Louis Wyeeeth" ; "© 2025 Oakhaven Studio 50. All Rights Reserved".

## 6. Footer

- Tidak ada bar footer terpisah. Baris copyright "© 2025 Oakhaven Studio 50. All Rights Reserved" berada di akhir kolom keempat.

## 7. Halaman kedua — Studio Oakhaven Studio 50, https://oakhavenstudio50.example (situs eksternal)

- Situs eksternal yang ditautkan di bawah "CREDITS" — homepage tidak punya menu navigasi internal atau halaman kedua sendiri.
- Gaya minimal yang sama — latar putih polos, teks sans-serif hitam kecil tebal, tanpa gambar, tanpa navigasi.
- Teks, kiri atas: "Studio Oakhaven Studio 50" ; "(Formerly Studio Oakhaven Studio 50)" ; "Creative Direction and Graphic Design Studio" ; "Biarritz, London, Sydney." Kanan atas: "Instagram, Email". Kiri bawah: "Temporary Site".
- Konten halaman ini didokumentasikan di sini saja; bukan bagian dari build situs oakhavenstudio50.example.

## 8. Animasi

- Tidak ada yang teramati. Saat load pertama, reload, scroll ke bawah dan kembali ke atas, dan hover, tidak ada fade, slide, rotasi, scaling, atau gerakan lain. Halaman statis.
- Satu-satunya efek hover adalah perubahan instan tautan menjadi abu-abu, yaitu perubahan keadaan instan, bukan animasi.
- Inspeksi terminal mengonfirmasi: TIDAK ADA animation / transition / keyframes sama sekali di CSS situs (lihat section INSPEKSI TERMINAL pada prompt.md).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hover link turns grey ("Email", "LinkedIn") | Hover, CONTACT links | BELUM TERAMATI (instant colour change, no movement) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: satu viewport — kolom pengantar — kolom "CONTACT" — kolom "CLIENTS AND COLLABORATORS" — kolom "PRESS" + "CREDITS" + "© 2025 Oakhaven Studio 50. All Rights Reserved". Tidak ada scroll, tidak ada navigasi ke halaman lain di situs ini (tautan "Studio Oakhaven Studio 50" mengarah ke situs eksternal).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Halaman ini jujur statis: tidak ada animasi apa pun di build, sesuai pengamatan dan konfirmasi CSS terminal.
- Hover tautan di build mengubah warna tautan menjadi abu-abu secara instan (tanpa transisi), sesuai pengamatan.
- Halaman kedua adalah situs eksternal (oakhavenstudio50.example) — didokumentasikan di §7 dan §12, tidak direplika sebagai bagian dari build situs ini.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Konten situs eksternal Studio Oakhaven Studio 50 ("Studio Oakhaven Studio 50" ; "(Formerly Studio Oakhaven Studio 50)" ; "Creative Direction and Graphic Design Studio" ; "Biarritz, London, Sydney." ; "Instagram, Email" ; "Temporary Site") didokumentasikan di §7 saja; bukan bagian dari build situs ini.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Tidak ada gambar di situs ini; tidak ada placeholder gambar yang diperlukan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://oakhavenstudio50.example — dicek terminal 27 Nov 2026, homepage 20.767 byte, CSS 2 file, total 2.212 karakter.
- Font: **SuisseIntl** (sans-serif) — @font-face `.otf` (`/fonts/suisseintl-bold.otf`, bukan woff2); variabel `--font-suisseintl`. File woff2: tidak ada.
- Warna token (data terukur, hanya untuk teks prompt — jangan dipakai di build): `#000` 2× (var `--Black`); inline `style="--color-primary:255, 255, 255;--color-secondary:0, 0, 0"`. Token `--ds-...` / `--v0-...`: tidak tercatat.
- Elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML. Satu elemen punya inline `style="opacity:0"` (keadaan awal, tanpa transisi terukur).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| animation / transition / @keyframes | **TIDAK ADA SAMA SEKALI** di kedua file CSS | — | `a26c5b6696cf49c1.css` + `6da9bf3aef9b89a0.css` |
| easing / cubic-bezier | tidak ada | — | — |
| `--default-transition-duration` | tidak tercatat | — | — |

- Layout & mobile: Tailwind — grid `grid-cols-1 md:grid-cols-3`; padding `px-4 md:px-5 lg:px-5`, `py-2 md:py-5`; gap `gap-3 md:gap-x-5`; `mt-12`, `mt-16`, `min-h-screen flex-col`. Breakpoint: max-width 768px (1×, satu-satunya media query di CSS). Font-size: body 12px (CSS), h3 10px, class `text-3xl`, `md:text-4.5xl`. Border-radius: tidak ada di CSS. `max-w-[...]`: tidak ada.
- Yang BELUM TERAMATI: H1 — tidak ada tag `<h1>` (bahkan tidak ada `<h1>`/`<h2>` sama sekali) di HTML mentah; semua durasi/easing animasi — situs ini jujur statis di level CSS (animasi apa pun, bila ada, digerakkan JS tanpa nilai CSS); `prefers-reduced-motion`: tidak ada.
- Catatan untuk §8A: situs ini jujur statis di level CSS — tidak ada nilai durasi yang bisa dipetakan ke baris §8A mana pun; satu-satunya baris §8A (hover instan) tetap "tidak tercatat".
