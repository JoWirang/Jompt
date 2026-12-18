# Spesifikasi Replika 1:1 — Northstack 46 — https://northstack46.example

Gabungan No. 862 (DPS batch 133, SiteInspire; DPS #662). Diobservasi live 29 Nov 2026 ~13:49 Makkah, browser cloud Env 1, desktop 1919×998, homepage 2 load + scroll penuh + hover 2×, halaman kedua /events/videoclip-espanol, final reload. Tanpa login, tanpa isi form. PENUH. Teks HANYA dari screenshot (bukan page data).

## 1. Ringkasan

- Nama situs: Northstack 46
- URL: https://northstack46.example
- Jenis: platform independen riset video musik, arsip, dan pemrograman kuratorial (arsip daring internasional sejarah video musik lintas teritori).
- Bahasa: Inggris (homepage); halaman kedua Spanyol.
- Status observasi: PENUH.
- §8A: 1/4 Terverifikasi (r1 countdown, tick 1 detik).

## 2. Struktur

- Satu layar split dua kolom, tanpa scroll vertikal di luar satu layar itu.
- Panel kiri hitam, teks putih: logo "U10'A", teks pengantar, countdown, "Email", "Subscribe", "Instagram".
- Panel kanan: awalnya abu pucat dengan teks abu sangat pudar dan tepi kanan terpotong, lalu oranye-merah dengan teks cokelat-merah gelap: "FOCUS : SPAIN", deskripsi program, nama-nama, "MOMENTS FESTIVAL 31.10.2026", "15:30 — 19:45h", kredit typeface, "Info" di kanan bawah.
- Halaman kedua /events/videoclip-espanol: halaman artikel panjang putih dengan kolom teks kiri, foto besar di kanan, section sutradara di bawah (dibangun sebagai view kedua).
- Urutan homepage: panel kiri (logo — pengantar — countdown — Email/Subscribe/Instagram) — panel kanan (FOCUS: SPAIN — nama — festival — kredit typeface — Info).

## 3. Warna & Tipografi

- Panel kiri hitam, teks putih.
- Panel kanan abu pucat lalu oranye-merah vivid, dengan teks cokelat-merah gelap pada state oranye.
- Logo tebal, sans-serif condensed; judul dan teks isi serif; label kecil sans-serif.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Tidak ada header bar terpisah; logo "U10'A" di kiri atas panel kiri hitam.
- Di halaman kedua, logo tampil sebagai "U/10'A" di atas.

## 5. Hero

- Tidak ada hero foto/video terpisah; seluruh satu layar split adalah tampilan utama.
- Kiri: teks pengantar platform + countdown ke pembukaan publik 27.01.2027.
- Kanan: pengumuman program "FOCUS : SPAIN" / "VIDEOCLIP ESPAÑOL: ANDALUCÍA".

## 6. Section demi section

- Panel kiri (hitam): logo "U10'A"; paragraf pengantar dua blok; countdown "59d 05h 32' 44"" (pertama terlihat); "Northstack 46 opens to the public on 27.01.2027. Subscribe for news and updates before the launch."; "Email", "Subscribe", "Instagram".
- Panel kanan (abu pucat → oranye-merah): "FOCUS : SPAIN"; "Northstack 46 presents 'VIDEOCLIP ESPAÑOL: ANDALUCÍA'"; deskripsi program FOCUS; "Luis Ángeles", "Nono Ayuso", "NYSU", "Centre Pompidou Málaga"; "MOMENTS FESTIVAL 31.10.2026"; "15:30 — 19:45h"; "Typefaces: ABC Bingo — Dinamo ↗"; "HAL Colant — HAL Typefaces ↗"; "Info" di kanan bawah.
- Halaman kedua (lihat §9): artikel event "Videoclip español: Andalucía · Pompidou Málaga" dengan form (label saja) dan section sutradara.

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Panel kiri: "U10'A" / "Northstack 46 is an independent platform for music video research, archival work, and curatorial programming. It explores the history of music videos across territories, documenting the directors, works, and local scenes that have shaped the format beyond the established canon." / "Through an international online archive, the project traces music video history from its earliest days to the present, connecting works with their creators, collaborators, and cultural contexts." / "59d 05h 32' 44"" / "Northstack 46 opens to the public on 27.01.2027. Subscribe for news and updates before the launch." / "Email" / "Subscribe" / "Instagram".
- Panel kanan: "FOCUS : SPAIN" / "Northstack 46 presents 'VIDEOCLIP ESPAÑOL: ANDALUCÍA'" / "FOCUS is an annual territorial research programme exploring the history of music videos across different countries, their directors, works, local scenes, and sociocultural contexts." / "Combining archival research with interviews, articles, screenings, and public events in collaboration with cultural institutions, each edition documents both established figures and lesser-known creators, contributing to an expanding international archive of music video history." / "Luis Ángeles" / "Nono Ayuso" / "NYSU" / "Centre Pompidou Málaga" / "MOMENTS FESTIVAL 31.10.2026" / "15:30 — 19:45h" / "Typefaces: ABC Bingo — Dinamo ↗" / "HAL Colant — HAL Typefaces ↗" / "Info".
- Halaman kedua: lihat §9.

## 8. Animasi & Interaksi

- Countdown berdetak (Terverifikasi): detik berubah antar screenshot (44″ → 27″ → 09″, menit 32 → 31).
- Panel kanan abu pucat → oranye-merah: hanya state sebelum/sesudah yang tertangkap, pemicu tak terpisah (scroll/hover/waktu) — state swap, bukan animasi terverifikasi (BELUM).
- Hover "Subscribe", "Info", "Email" 2×: tanpa perubahan terlihat (BELUM).
- Blank saat reload: screenshot segera setelah reload sebagian besar putih kosong dengan strip hitam kiri; konten penuh muncul pada observasi ulang tanpa reload lagi (BELUM — loader).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load | Countdown kiri bawah | Detik berkurang tiap detik (44″ → 27″ → 09″, menit 32 → 31) | Terverifikasi | 1 detik per tick | Fill: tick 1 detik. Catatan WAJIB: literal setInterval tidak ditemukan di chunk — tick 1 detik didukung observasi visual (44″→27″→09″) + satuan detik /1e3 di kode (detik dihitung Math.floor(y%6e4/1e3), target 2027-01-27T16:00:00.000Z) |
| 2 | Tidak terpisah (scroll / hover / waktu) | Panel kanan | Latar abu pucat → oranye-merah, teks pudar → cokelat-merah gelap | BELUM | tidak tercatat | State swap, bukan gerak terverifikasi; pemicu di CSS adalah hover, tetapi parent mencatat pemicu tak terpisah — tetap BELUM, jangan isi. Nilai terminal (transisi 0,6 detik) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi |
| 3 | Hover, 2× | "Subscribe", "Info", "Email" | Tanpa perubahan terlihat (tanpa underline, warna, atau perubahan panel) | BELUM | tidak tercatat | Tidak ada efek hover terverifikasi di screenshot |
| 4 | Reload | Seluruh halaman | Layar putih kosong sesaat dengan strip hitam kiri, lalu konten muncul | BELUM | tidak tercatat | Loader; tidak dibangun; tidak ada durasi loader terukur di terminal |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman Kedua

- /events/videoclip-espanol — https://northstack46.example — dibuka lewat "Info".
- Judul: "Videoclip español: Andalucía · Pompidou Málaga".
- Teks atas (verbatim): "U/10'A" / "Escenas, archivos y directores con Luis Ángeles, NYSU y Nono Ayuso" / "Venue: Centre Pompidou Málaga" / "Date: Saturday 31 October" / "Time: 15:45–19:45" / "Doors open: 15:30" / "*La entrada es gratuita hasta completar aforo. Al apuntarte a esta lista, tendrás acceso prioritario al evento entre las 15:25 y las 15:40 h. Transcurrido ese plazo, tu entrada se liberará." / "Nombre completo" / "Ej: Juan Pérez" / "Correo electrónico" / "Ej: hello@northstack46.example" / "Apúntame también a la newsletter" / "Lista cerrada".
- Foto: kubus kaca warna-warni Centre Pompidou Málaga (placeholder berlabel).
- Teks artikel (verbatim): "Moments 2026 y Centre Pompidou Málaga acogerán el primer encuentro público de Northstack 46, 'VIDEOCLIP ESPAÑOL: ANDALUCÍA', una jornada que inaugura FOCUS: SPAIN, su programa de investigación dedicado a la historia del videoclip en España." / "Presentado por David Heofs, el evento marca el inicio de una investigación sobre las escenas y los contextos socioculturales del videoclip en España que continuará durante 2027." / "La jornada propone un recorrido por más de cuatro décadas de videoclip español, desde los años ochenta hasta la actualidad, tomando Andalucía como punto de partida. A través de proyecciones y conversaciones, Luis Ángeles abordará los primeros años del formato a través de la obra de José Luis Lozano y su experiencia como video commissioner, mientras que NYSU y Nono Ayuso presentarán una selección de sus propios videoclips y conversarán sobre sus trayectorias, procesos creativos y experiencias dentro de la industria musical nacional e internacional."
- Bawah (verbatim, terpotong di bawah): "NYSU" / "Jesús Hernández, conocido como NYSU (Málaga, 1982) es un director" / "2009" / "Guadalupe Plata" / "Pollo podrío" / "Link".
- Form TIDAK diisi — hanya label yang dibaca. Final reload halaman ini menunjukkan konten atas yang sama.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Info" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek (1919×998). Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Countdown (§8A baris 1, Terverifikasi): dibangun sebagai countdown JS ASLI ke 27.01.2027, tick 1 detik. Catatan WAJIB: literal setInterval tidak ditemukan di chunk — tick 1 detik didukung observasi visual (44″→27″→09″) + satuan detik /1e3 di kode. Bukan stand-in.
- Panel kanan (§8A baris 2, BELUM): STAND-IN — dibangun dalam state oranye-merah, di mana teks "FOCUS : SPAIN" terbaca; state awal abu pucat dengan teks sangat pudar tidak dibangun sebagai state awal karena pemicu perubahan tak pasti (scroll/hover/waktu tak terpisah). Nilai stand-in ini dinyatakan di sini, di prompt, dan di laporan-beda. §8A baris 2 tetap "tidak tercatat". Nilai terminal transisi panel 0,6 detik hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Hover (§8A baris 3, BELUM): tanpa perubahan terlihat — build tanpa efek hover pada "Subscribe", "Info", "Email".
- Blank reload (§8A baris 4, BELUM): loader — TIDAK dibangun (preseden loader).
- KONTRADIKSI WAKTU — DUA-DUANYA dicatat: homepage menampilkan "15:30 — 19:45h", sedangkan halaman event menampilkan "15:45–19:45" dengan "Doors open: 15:30". Keduanya ditampilkan apa adanya di tempatnya masing-masing; tidak dipilih salah satu, tidak diselaraskan.
- Logo H1 berupa logo SVG (bukan teks) — dibangun sebagai teks "U10'A".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal, dialog, atau strip cookie yang terlihat di screenshot mana pun untuk situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:05 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3 + cek chunk JS utama).

- HTTP 200, homepage 46.143 B (Nuxt).
- CSS dibedah: `useJsonLd.css` (4.934 karakter) + 6 blok `<style>` inline di homepage (terbesar 23.997 karakter, token Tailwind + custom). Tidak ada file woff2 yang dirujuk dari CSS yang dibedah (font dimuat lewat mekanisme lain / fallback).
- JS dibedah: chunk `D7-IF85L.js` (39.791 B, komponen halaman + countdown `CuentaAtras`), `CaXuZ1GU.js` (156.071 B, library — `setInterval` di dalamnya hanya untuk polling Sanity/fetch, bukan countdown), `DNoKWz4n.js` (333.700 B, entry — tidak ada `setInterval`, tidak ada literal `1000`).

**Nilai terukur:**
- **Countdown (target + hitung detik):** komponen `CuentaAtras` menerima prop `hasta` = `countdownTo`; payload homepage berisi target **`"2027-01-27T16:00:00.000Z"`** dan teks "Northstack 46 opens to the public on 27.01.2027." Perhitungan di JS: `dias: Math.floor(y/864e5)`, `horas: Math.floor(y%864e5/36e5)`, `minutos: Math.floor(y%36e5/6e4)`, **`segundos: Math.floor(y%6e4/1e3)`** — detik dihitung dari milidetik / 1e3. Nilai "now" (`cuenta-atras-ahora`) = `Date.now()` reaktif. Literal interval `1000`/`setInterval` untuk countdown **tidak ditemukan** di chunk yang diunduh (tidak tercatat sebagai literal) — tick 1 detik didukung observasi visual parent (44″→27″→09″, menit 32→31) + satuan detik /1e3 di kode.
- **Panel kanan abu→oranye (hover):** `.home-derecha { transition: background-color .6s var(--ease-box), color .6s var(--ease-box) }`; hover → `background-color: var(--color-accent)` (#f95f3b, oranye-merah), `color: var(--color-accent-oscuro)` (#93351e). Grid ikut berubah: `.home-partida { transition: grid-template-columns .6s var(--ease-box) }` (50%/50% → geser satu `--paso` saat hover panel kanan/lomo). `--ease-box: cubic-bezier(.83,0,.17,1)`; `--ease-content: cubic-bezier(.65,0,.35,1)`.
- **Intro load (entrance):** `.home-partida.entrando` — `--entrada-espera: 2.5s` (JS; 0ms tanpa JS); animasi `entrada-empuje .6s var(--ease-box)`, `entrada-abre .6s var(--ease-box)`, `entrada-negra-y .6s var(--ease-box)`, `entrada-oculto .6s linear`, `entrada-texto .2s var(--ease-content)` (delay `calc(var(--entrada-espera) + .4s)`). Logo intro: `.logo-u` translate 30.6px / `.logo-resto` translate -30.6px sebelum armado.
- **Marquee/desliza:** `@keyframes desliza` + `desliza-borde`, `animation: desliza var(--desliza-duracion) linear infinite` — nilai `--desliza-duracion` tidak ditemukan di homepage maupun CSS yang dibedah → durasi **tidak tercatat**.
- **Galeri (halaman event):** `.galeria__pista { transition: transform 1s cubic-bezier(.5,0,.15,1) }`; foto galeri `transition: opacity .5s cubic-bezier(.33,.15,.15,1)` (opacity .33 → 1 saat aktif); lomo galeri `transition: width .6s var(--ease-box)`; `.galeria { transition: transform .6s var(--ease-box) }`; vineta hover `transition: transform .25s var(--ease-content), opacity .15s var(--ease-content)`.
- **Hover link (Email/Instagram/Subscribe):** class Tailwind `transition-opacity duration-200 ease-content delay-200` (= opacity 0,2 detik, delay 0,2 detik).
- **Font:** `--font-text: "HAL Colant Text Unlicensed", "HAL Colant Text Fallback", Georgia, serif`; `--font-display: "ABC Bingo", "ABC Bingo Fallback", "ABC Bingo Fallback HN", "ABC Bingo Fallback Narrow", "ABC Bingo Fallback Roboto", sans-serif`. Ukuran teks: `--text-title: 22px` (lg 40px), `--text-body: 15px`, `--text-name: 26px` (lg 52px), `--text-ui: 24px`.
- **Warna token:** `--color-paper: #fdfdfd`; `--color-ink: #000`; `--color-accent: #f95f3b`; `--color-accent-oscuro: #93351e`; `--color-gris: #f1f1f1`.
- **Breakpoint:** `@media (min-width: 64rem)` (desktop), `@media (max-width: 63.999rem)` (mobile, sticky scroll-snap), `@media (hover: hover)`.
- **Border-radius:** 0 (form `.campo-lista`, `.casilla-lista`).
- **Layout:** H1 = logo SVG `Northstack 46`, `class="w-[227px]"` (bukan teks); homepage split 2 kolom `grid-template-columns: 50% 50% 0`; container memakai `--lomo: 24px` (mobile) / `25px` (desktop), `--lomo-abierto: calc(8.33333vw - var(--gutter)*13/12 + var(--gutter))`.
- **Blank saat reload (r4):** tidak ada nilai durasi loader yang terukur di CSS/JS yang dibedah → **tidak tercatat**.

**Pemetaan §8A:**
- r1 countdown (Terverifikasi — tick 1 detik, countdown JS ke 27.01.2027) → TERPETAKAN: tick 1 detik. Bukti terminal: target `2027-01-27T16:00:00.000Z` di payload + detik dihitung `Math.floor(y%6e4/1e3)` di komponen `CuentaAtras` (`D7-IF85L.js`). Literal `setInterval(…, 1000)` tidak ditemukan di chunk yang diunduh — nilai fill = **1 detik per tick** (sesuai observasi visual parent; satuan detik terkonfirmasi kode).
- r2 panel abu→oranye (BELUM) → nilai terminal ADA tapi TIDAK diisi (baris BELUM): hover panel kanan = `background-color .6s var(--ease-box)` → `#f95f3b`, `color .6s` → `#93351e`, grid `.6s`. Catatan: pemicu di CSS adalah hover; parent mencatat pemicu tak terpisah (scroll/hover/waktu) — tetap BELUM, jangan isi.
- r3 hover tanpa perubahan (BELUM) → TIDAK diisi. Terminal mencatat hover link `transition-opacity duration-200` (0,2 detik, delay 0,2 detik) — efek opacity pada Email/Instagram/Subscribe, bukan perubahan visual yang terverifikasi di screenshot; baris BELUM.
- r4 blank reload (BELUM) → TIDAK diisi; tidak tercatat.
