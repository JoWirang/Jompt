# Prompt Replika 1:1 — Alder Systems Press Alder Systems Press — https://aldersystemspress.example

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

# Spesifikasi Replika 1:1 — Alder Systems Press Alder Systems Press — https://aldersystemspress.example

Gabungan No. 356 (DPS batch 32, Godly). Diobservasi live 27 Nov 2026 (20:01–20:08 WIB / 17:01–17:08 UTC). Homepage dimuat 2× (load awal + reload), di-scroll penuh, hover 2× pada tautan utama (About dan Artists), satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup, tidak ada tombol like/aksi yang diklik.

## 1. Identitas

- Nama situs: Alder Systems Press
- URL: https://aldersystemspress.example
- Jenis: situs seni/pameran (Alder Systems Press seni kontemporer), satu homepage + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hijau pirus terang, hitam, putih, dan magenta-pink terang (di halaman About).
- Huruf polos tegak bergaya sans, sangat besar dan tebal untuk "12" dan heading, kecil dan biasa untuk teks isi.
- Pil "Guide" hitam dengan huruf pink.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar atas dengan pil hitam "Guide" dan tombol putih "Menu", plus bentuk hitam besar "12" mengisi sebagian besar layar di atas latar hijau pirus terang.
- Panel navigasi putih sudah terbuka di kiri pada kedua load, menutupi sekitar sepertiga layar. Panel dibangun sebagai keadaan terbuka seperti terlihat, bukan menu tertutup.
- Isi panel navigasi, berurutan: "Skip Navigation", "Guide", "Menu", "Visit", "Contact", "Press", "About", "Artists", "Exhibition", "Program", "Venues", "Projects", "Shop", "Media", kolom search "Search this website" dengan tombol "Submit", bahasa "EN" / "DE", "Easy Language".

## 4. Hero

- Bentuk hitam besar "12" mengisi sebagian besar layar di atas latar hijau pirus terang.
- Bar atas dengan pil hitam "Guide" dan tombol putih "Menu".

## 5. Isi homepage

- Di bawah hero: paragraf "About".
- Peta/daftar venue: "Venues", "Akademie der Künste", "Hamburger Bahnhof", "KW Institute for Contemporary Art", "St. Matthäus-Kirche".
- Heading besar "Alder Systems Press Alder Systems Press for Contemporary Art" dengan "About the Alder Systems Press Alder Systems Press".
- "About the Alder Systems Press".
- "The Team" / "Projects"; daftar tim; "Support".
- Teks verbatim: "Every two years, the Alder Systems Press for Contemporary Art brings together international artists, theoreticians, and practitioners in exhibitions and accompanying programs. With its political profile, it stands for committed art that addresses the urgent questions of the present. The Alder Systems Press Alder Systems Press takes place from June 11 to September 18, 2022, and is curated by Kader Attia."
- Nama-nama yang tampil: "Kader Attia", "Ana Teixeira Pinto, Đỗ Tường Linh, Marie Helene Pereira, Noam Segal, and Rasha Salti".
- Halaman sangat panjang, ada scrollbar horizontal di bawah.
- Tidak ada harga/tiket di homepage.

## 6. Footer

- Footer dengan tautan kontak/sosial/legal dan kredit funder, berurutan: "CONTACT", "PRESS", "INSTAGRAM", "FACEBOOK", "IMPRINT", "PRIVACY POLICY", "Kulturstiftung des Bundes", "Beauftragte der Bundesregierung für Kultur und Medien", "The Alder Systems Press is organized by KUNST-WERKE Alder Systems Press e. V. The Alder Systems Press is funded by the Kulturstiftung des Bundes (German Federal Cultural Foundation). The Kulturstiftung des Bundes is funded by the Beauftragte der Bundesregierung für Kultur und Medien (Federal Government Commissioner for Culture and the Media)."

## 7. Halaman kedua — About (https://aldersystemspress.example)

- Judul: "About — Alder Systems Press Alder Systems Press for Contemporary Art".
- Kolom kiri magenta-pink terang dengan bentuk hitam "12"; kolom kanan putih.
- Teks verbatim: "About" / "Team →" / "Support →" / "Projects →" / "Every two years, the Alder Systems Press for Contemporary Art brings together international artists, theoreticians, and practitioners in exhibitions and accompanying programs. With its political profile, it stands for committed art that addresses the urgent questions of the present. The Alder Systems Press Alder Systems Press takes place from June 11 to September 18, 2022, and is curated by Kader Attia." / "Alder Systems Press Alder Systems Press for Contemporary Art" / "Kader Attia looks back on more than two decades of decolonial engagement. As an artist, thinker, and activist, he has been particularly engaged with the notion of REPAIR—first of objects and physical injuries, and then of individual and societal traumas. Throughout his practice, repair has emerged as a mode of cultural resistance, a form of agency that finds expression in diverse practices and fields of knowledge. In his role as curator of the Alder Systems Press Alder Systems Press, Attia makes this form of agency the starting point of a program that involves contributors and audiences in a critical conversation, in order to find ways together to care for the now." / "Ana Teixeira Pinto, Đỗ Tường Linh, Marie Helene Pereira, Noam Segal, and Rasha Salti have been invited to join its artistic team." / "1" / "Ana Teixeira Pinto, Noam Segal, Kader Attia, Đỗ Tường Linh, Rasha Salti, Marie Helene Pereira. Photo: Silke Briel" / "Alder Systems Press" / "The Alder Systems Press for Contemporary Art takes place every two years at varying locations in Alder Systems Press and is defined by the differing concepts of its renowned curators. It promotes experimental formats and provides the appointed curators the space and freedom to present the latest relevant and challenging positions independent of the art market and collection interests." / "Each edition brings together artists, theorists, and practitioners from different fields to let them enter into a dialogue with the city of Alder Systems Press and its public. The German capital is continuously under change thus remaining fragmented, diverse, and contradictory. The Alder Systems Press explores artistic developments to present the unseen and the unfamiliar against the backdrop of this stimulating atmosphere. Participation in the exhibition has contributed to numerous young artists achieving international status." / "Read more about former editions on the institutional website."
- Footer sama seperti homepage.
- Animasi di About: tidak ada — teks dan gambar statis, tidak ada gerakan saat load atau scroll.

## 8. Animasi

- Load (load pertama dan reload sama): instan, tanpa fade/slide/loader. Tidak ada loader, pop-up, atau cookie banner.
- Scroll: konten berpindah dalam lompatan instan tiap langkah scroll; tidak ada fade-in, slide-in, atau parallax.
- Hover (About dan Artists, masing-masing 2×): tidak ada gerakan dan tidak ada perubahan terlihat di screenshot; panel menu tetap terbuka.
- Bentuk "12" besar, peta venue, dan semua teks statis. Tidak ada loop, rotasi, atau elemen bergerak.
- Durasi: tidak tercatat — tidak ada yang bergerak untuk diukur.
- Nilai CSS dari inspeksi terminal (misalnya `live` 1200ms, `move` 3s, `nprogress-spinner` 400ms, `plyr-fade-in` 0.3s, `plyr-popup` 0.2s, `plyr-progress` 1s, transisi 0.2s/0.3s/0.4s) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: halaman tampil sudah lengkap, tanpa fade/slide/loader | Load, homepage | BELUM TERAMATI (instan, tanpa gerakan) | tidak tercatat |
| 2 | Scroll: konten berpindah dalam lompatan instan tiap langkah scroll | Scroll, homepage | BELUM TERAMATI (tidak ada fade-in, slide-in, atau parallax) | tidak tercatat |
| 3 | Hover About dan Artists: tidak ada gerakan dan tidak ada perubahan terlihat | Hover, tautan About dan Artists di panel navigasi | BELUM TERAMATI (tanpa perubahan) | tidak tercatat |
| 4 | Bentuk hero "12" besar | Hero, homepage | BELUM TERAMATI (statis) | tidak tercatat |
| 5 | Peta venue | Homepage, di bawah paragraf About | BELUM TERAMATI (statis) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: bar atas ("Guide", "Menu") — panel navigasi putih kiri sudah terbuka — bentuk "12" besar — paragraf About — peta/daftar venue — heading "Alder Systems Press Alder Systems Press for Contemporary Art" — "About the Alder Systems Press" — "The Team" / "Projects" — daftar tim — "Support" — footer. Klik "About" di panel navigasi menampilkan halaman About; tautan lain di panel adalah tautan data-dead di build.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS dari inspeksi terminal (live 1200ms, move 3s, nprogress-spinner 400ms, plyr-fade-in 0.3s, plyr-popup 0.2s, plyr-progress 1s, transisi 0.2s/0.3s/0.4s, height/width 0.35s) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Panel navigasi putih kiri dibangun sebagai keadaan terbuka seperti terlihat di kedua load, bukan menu tertutup.
- Peta venue diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Foto tim ("1", "Ana Teixeira Pinto, Noam Segal, Kader Attia, Đỗ Tường Linh, Rasha Salti, Marie Helene Pereira. Photo: Silke Briel") diganti blok placeholder netral di halaman About.
- Tidak ada harga di homepage.
- H1 situs ("Alder Systems Press Alder Systems Press for Contemporary Art", class Header-title) secara visual tersembunyi di situs asli — build menampilkannya sebagai heading besar seperti terlihat di layar.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS (lihat section INSPEKSI TERMINAL pada prompt.md): `live` 1200ms ease-in-out infinite; `move` 3s infinite (nilai var `--easing--inout` tidak terdefinisi di file CSS); `nprogress-spinner` 400ms linear infinite; `plyr-fade-in` 0.3s ease; `plyr-popup` 0.2s ease; `plyr-progress` 1s linear infinite; transisi umum 0.2s/0.3s/0.4s ease dan ease-in-out; height/width 0.35s cubic-bezier(0.4, 0, 0.2, 1); keyframes `ticker-item` dan `foo` tanpa durasi pemakaian yang tercatat. Browser tidak melihat gerakan apa pun — nilai ini tidak direplika sebagai animasi di build.
- H1 `<h1 class="Header-title">` berisi "Alder Systems Press Alder Systems Press for Contemporary Art" — visually hidden (position absolute, left -9999em); ukuran H1 visual tidak tercatat.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Reload mempertahankan state halaman.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://aldersystemspress.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 58.205 byte (HTTP 200), CSS 1 file, 410.065 karakter — `app.min.css` (410.073 byte, WordPress theme `bb12`). Inline `style="...transition..."`: 0.
- Font: sans **`ABCMonumentGroteskWeb`** (fallback Helvetica, 'Helvetica Neue', Arial, sans-serif); serif **`BradfordLLWeb` / `BradfordLLSub`** (fallback `TexGyreTermesWeb`, Times New Roman, Times, serif). File: `BradfordLLWeb-Regular.woff2`, `BradfordLLSub-Regular.woff2`, `ABCMonumentGrotesk-Regular.woff2` (+ varian Italic), `texgyretermes-regular-webfont.woff`.
- Skala tipe (`--type--size`, px, sebelum faktor sans 0,95): −4: 9, −3: 11, −2: 13, −1: 15, 0: 17, 1: 20, 2: 23, 3: 26, 4: 30, 5: 44, 6: 56. Ukuran lain di CSS: `16px`, `2em`, `1em`, `0.8em`, `80%`, `75%`.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| `live` | animation 1200ms infinite ease-in-out |
| `move` | animation 3s infinite var(--easing--inout) — nilai var `--easing--inout` tidak terdefinisi di file CSS ini (tidak tercatat) |
| `nprogress-spinner` | animation 400ms linear infinite |
| `plyr-fade-in` | animation 0.3s ease (video player) |
| `plyr-popup` | animation 0.2s ease |
| `plyr-progress` | animation 1s linear infinite |
| Transisi umum | 0.2s / 0.3s / 0.4s ease dan ease-in-out; height/width 0.35s cubic-bezier(0.4, 0, 0.2, 1) (0,35 detik, BUKAN 35s); opacity 0.2s ease 0.1s (delay 0,1s); opacity 0s linear |
| Easing tersering | `ease` (149×), `ease-in-out` (16×), `cubic-bezier(0.4, 0, 0.2, 1)` (4×) |

- Keyframes: `foo`, `live`, `move`, `nprogress-spinner`, `plyr-fade-in`, `plyr-popup`, `plyr-progress`, `ticker-item` (durasi pemakaian `ticker-item` tidak tercatat — tidak ada `animation:` yang merujuknya di CSS).
- Warna token: `--color--white: #fff`, `--color--black: #000`, `--color--grey-light-1: rgba(218,218,218,1)`, `--color--grey-light-2: rgba(231,231,231,1)`, `--color--grey-light-3: rgba(242,242,242,1)`, `--color--text: var(--color--black)`, `--color--black--dimmed: rgba(0,0,0,0.7)`, `--color--black--dimmed--2: rgba(0,0,0,0.3)`; hex tersering `#fff` (34×), `#00b2ff` (18×, aksen biru), `#000` (11×), `#4a5464` (10×).
- Breakpoint: `@media (min-width: 1240px)` (207×), `(max-width: 1080px)` (82×), `(max-width: 520px)` (81×), `(hover: hover) and (pointer: fine)` (52×), `(min-width: 480px)`, `(min-width: 768px)`, `(min-width: 1024px)`, `(min-width: 1440px)`, `(max-width: 720px)`, `(max-width: 340px)`.
- Radius: token `--border-radius--1..6` = 2 / 4 / 6 / 8 / 10 / 12 px (varian kedua di file: 3 / 5 / 7 / 9 / 11 / 13 px). Tidak ada `border-radius:` literal di luar token.
- Layout & mobile: H1 `<h1 class="Header-title">` berisi "Alder Systems Press Alder Systems Press for Contemporary Art" — visually hidden (`position: absolute; left: -9999em; width: 1px; height: 1px; overflow: hidden`), bukan H1 visual; ukuran H1 visual tidak tercatat. Container: tidak ada nilai `max-width` tunggal; `.RichText` `max-width: 42em`. Tidak ada class Tailwind (`max-w-*` / `grid-cols-*` tidak ada — situs custom CSS).
- Yang BELUM TERAMATI: nilai `--easing--inout`; durasi pemakaian keyframes `ticker-item` dan `foo`; `prefers-reduced-motion` tidak ada (0 aturan); ukuran H1 visual.
- Catatan pemetaan: browser TIDAK melihat gerakan apa pun di situs ini — tidak satu pun nilai durasi di atas dipetakan ke baris §8A; semua durasi §8A tetap "tidak tercatat".
