# Spesifikasi Replika 1:1 — VergeCloud Group

- **URL:** https://vergecloudgroup.example
- **JENIS SITUS:** Situs personal — pernyataan/esai anti-perang (satu halaman)
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah (tugas browser 14:18–14:26, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-140-dps-onepagelove (laporan-inspeksi-batch-140-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs satu halaman pendek (sedikit lebih dari satu viewport): banner kuning di atas; halaman putih; kolom teks sempit di kiri; gambar buklet militer merah di kanan; tanpa menu navigasi dan tanpa footer.
- Esai halaman adalah pernyataan pribadi anti-perang. **ISI ESAI DIRINGKAS di dokumen ini — jangan dikutip penuh** (lihat §7 dan §11). Yang dibangun verbatim hanya baris kunci: judul esai, seruan penutup, tanda tangan, dan tanggal.
- §8A parent: 0/1 — r1 banner kuning sticky BELUM.

## 2. Struktur

- Satu halaman (homepage: https://vergecloudgroup.example).
- Halaman kedua: vergecloudgroup.example (https://vergecloudgroup.example) — EKSTERNAL (domain lain) → hanya didokumentasikan di §9, TIDAK dibangun sebagai view.
- Urutan homepage dari atas ke bawah: banner kuning (teks perubahan nama + link "Impressum" / "Datenschutz") → kolom teks: judul esai "Twelve years of war." + isi esai (diringkas) + seruan penutup "Fuck war." + "VergeCloud Group" + "24 February 2026" → gambar buklet merah di kanan kolom teks.

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: banner kuning terang dengan teks hitam; latar putih; teks body hitam; gambar buklet merah.
- Tipografi: sans-serif polos; teks banner kecil dengan lead-in tebal ("I have changed my name"); teks body kecil reguler; tanda tangan dan tanggal tebal.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini.

## 4. Banner

- Banner kuning di atas halaman, teks: "I have changed my name I am now known as René Coignard. This website is no longer being updated." — dengan lead-in tebal "I have changed my name".
- Link di banner: "Impressum", "Datenschutz".
- Banner tetap di atas saat scroll menurut observasi (perilaku sticky, bukan gerak — §8A r1 BELUM). Catatan terminal: CSS terukur memakai `position:absolute` pada banner, bukan `sticky`/`fixed` (lihat section INSPEKSI TERMINAL dan §11).
- Di replika banner dibangun tetap di atas saat scroll (sticky), sesuai observasi; perbedaan dengan CSS terukur dicatat di §11.

## 5. Esai

- Judul esai: "Twelve years of war."
- Isi esai: DIRINGKAS (bukan dikutip penuh) — lihat §7. Di replika isi esai dibangun sebagai blok ringkasan berlabel, bukan teks esai lengkap.
- Seruan penutup esai: "Fuck war."
- Tanda tangan: "VergeCloud Group"
- Tanggal: "24 February 2026"

## 6. Section demi section

### 6.1 Banner kuning

- Lihat §4. Teks banner + "Impressum" + "Datenschutz".

### 6.2 Kolom teks (kiri)

- Judul "Twelve years of war.", isi esai (ringkasan berlabel di replika), penutup "Fuck war.", "VergeCloud Group", "24 February 2026".

### 6.3 Gambar buklet (kanan)

- Gambar buklet militer merah menampilkan "РОССИЙСКАЯ ФЕДЕРАЦИЯ", "ВОЕННЫЙ БИЛЕТ" dan tulisan tangan "FUCK WAR".
- Di replika: blok placeholder berlabel "[GAMBAR] Buklet militer merah — 'РОССИЙСКАЯ ФЕДЕРАЦИЯ', 'ВОЕННЫЙ БИЛЕТ', tulisan tangan 'FUCK WAR'".
- Load 1 gambar buklet masih loading dan hanya menunjukkan garis merah tipis; load 2 dan final reload gambar sudah termuat penuh (lihat §11).

## 7. Teks Verbatim

- Banner: "I have changed my name I am now known as René Coignard. This website is no longer being updated."
- "Impressum" / "Datenschutz"
- Judul esai: "Twelve years of war."
- Seruan penutup esai: "Fuck war."
- "VergeCloud Group"
- "24 February 2026"
- Gambar buklet: "РОССИЙСКАЯ ФЕДЕРАЦИЯ" / "ВОЕННЫЙ БИЛЕТ" / "FUCK WAR" (tulisan tangan)
- Halaman kedua (§9): "CONTACT", ">>> ESTACION VENENTA >>>", "LA COIGNARDIÈRE", "MY TOYS", "ALBUMS", "RENÉ COIGNARD IS A GERMAN ELECTRONIC MUSIC COMPOSER BASED IN WOLFEN- NORD." (jeda baris setelah "WOLFEN-"), "FCK AFD", "Impressum", "Datenschutz"

**RINGKASAN ESAI (bukan kutipan penuh — peringatan hak cipta, lihat §11):** pernyataan pribadi yang mengecam perang Rusia–Ukraina dengan bahasa sangat keras dan profan; menggambarkan perang sebagai mesin pembunuh yang menghancurkan nyawa tak berdosa, mengkritik Putin dan para pendukungnya, membandingkan kengerian perang dengan pelajaran Perang Dunia II di sekolah, dan menutup dengan seruan anti-perang: "Fuck war."

## 8. Animasi & Interaksi

- Tidak ada animasi teramati. Banner kuning tetap di atas saat scroll — itu perilaku sticky dan tidak dihitung sebagai animasi.
- Hover ronde 1: "René Coignard" dan "Impressum" — tidak ada perubahan terlihat (garis bawah tidak berubah, tidak ada perubahan warna).
- Hover ronde 2: "Datenschutz" dan gambar "Fuck war" — tidak ada perubahan terlihat; gambar statis.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Scroll | Banner kuning di atas | Banner tetap di atas saat scroll | BELUM | tidak tercatat | Sticky, bukan gerak. Terminal-only: tidak ada transition/animation/keyframes pada banner (.title-area / .top-bar); .title-area memakai position absolute (bukan sticky/fixed). Kandidat: transition border-color .2s ease-out pada link di banner (a.top-bar-link) tanpa aturan :hover — bukan fill, status BELUM tetap |

Terdokumentasi: 0 gerakan Terverifikasi. Belum teramati: 1 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: vergecloudgroup.example — https://vergecloudgroup.example — EKSTERNAL (domain lain) → didokumentasikan saja, TIDAK dibangun sebagai view.
- Tampilan tertangkap: latar abu pucat, layout diagonal; "CONTACT", ">>> ESTACION VENENTA >>>", "LA COIGNARDIÈRE", "MY TOYS", "ALBUMS", "RENÉ COIGNARD IS A GERMAN ELECTRONIC MUSIC COMPOSER BASED IN WOLFEN- NORD." (jeda baris setelah "WOLFEN-"), stiker merah-hitam "FCK AFD" kiri bawah, dan "Impressum" "Datenschutz" kanan bawah.

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- **PERINGATAN HAK CIPTA / PERINGKASAN ESAI:** esai di situs ini adalah pernyataan pribadi anti-perang. Isi esai lengkap TIDAK dikutip di spec, prompt, maupun build — hanya diringkas (§7) dan dibangun sebagai blok ringkasan berlabel di replika, plus baris kunci verbatim ("Twelve years of war.", "Fuck war.", "VergeCloud Group", "24 February 2026") dan teks gambar buklet sebagai placeholder berlabel. Peringkasan ini dicatat di sini sesuai instruksi drafting.
- Banner: observasi menyebut banner "sticky" (tetap di atas saat scroll), tetapi CSS terukur memakai `position:absolute` pada `.title-area` (bukan `sticky`/`fixed`). Di replika banner dibangun tetap di atas saat scroll sesuai observasi; perbedaan ini dicatat jujur di sini dan di section INSPEKSI TERMINAL.
- Gambar buklet merah: di replika memakai blok placeholder berlabel, bukan gambar asli. Load 1 gambar masih loading (garis merah tipis) — di replika gambar langsung tampil sebagai placeholder.
- Warna di build memakai nama warna CSS (yellow, white, black, red) sebagai aproksimasi dari observasi visual (banner kuning terang, latar putih, buklet merah).
- Stand-in di replika: tidak ada stand-in waktu — tidak ada angka durasi yang dipakai di build; placeholder gambar berlabel dipakai untuk buklet.
- Halaman kedua vergecloudgroup.example (EKSTERNAL) tidak dibangun sebagai view; link "René Coignard" di banner menaut ke situs eksternal tersebut.
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie. Hanya link Impressum/Datenschutz yang terlihat (§12).

## 12. Cookie & Data

- Cookie: tidak ada teks cookie/privasi terlihat (hanya link Impressum/Datenschutz); tidak ada banner atau modal cookie; tidak ada yang diklik.
- Data: tidak ada teks yang dikutip dari page data saja — semua teks di atas terbaca di screenshot. Ringkasan esai di §7 berasal dari laporan observasi (bukan page data).
- Cek silang curl parent (29 Nov ~14:30 Makkah): homepage HTTP 200, 3.385 byte ("VergeCloud Group"/"René Coignard" 5×).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://vergecloudgroup.example — dicek terminal 29 Nov 2026 ~14:37 Makkah, homepage HTTP 200, 3.385 B (cek silang parent: 200, 3.385 B, "VergeCloud Group"/"René Coignard" 5×).
- Stack: HTML statis + 1 file CSS: `assets/css/main.css` (HTTP 200, 3.628 B). Tidak ada JS (0 `<script src>`), tidak ada `@keyframes`, tidak ada `animation` di seluruh file.
- Banner kuning: `.title-area{background:#ffe547; color:#000; position:absolute; top:0; left:0; width:100%; z-index:10}` — **position `absolute`, bukan `sticky`/`fixed`** (laporan menyebut "sticky"; CSS terukur bilang absolute).
- `.top-bar{margin:auto; font-size:14px; line-height:20px; max-width:1600px; padding:16px 16px 8px}`; `@media screen and (min-width:1023px){.top-bar{padding:16px 30px 8px}}`.
- Satu-satunya transition di file: `a.top-bar-link{color:#000; text-decoration:none; border-bottom:1px solid rgba(0, 0, 0); transition:border-color .2s ease-out}` — dan **tidak ada aturan `:hover` apa pun** di file (grep `:hover` = 0), jadi transition ini tidak punya state hover yang mengubah `border-color`.
- `body{background-color:#fff; font-family:Helvetica, Arial, sans-serif; min-height:100vh; display:flex; flex-direction:column}`.
- `.container{display:flex; flex-direction:row; align-items:center; gap:160px; max-width:900px; width:100%}`; `.main-wrapper{flex:1; display:flex; justify-content:center; align-items:center; padding:60px 40px; margin-top:25px}`.
- `.text-block{flex:1; min-width:0; max-width:440px}`; `.text-block p{font-size:13px; font-weight:400; line-height:1.4; color:#000; margin-bottom:1em}`; `.signature{margin-top:2.5em; font-size:13px; font-weight:700; line-height:1.5}`.
- `.image-block{flex-shrink:0; width:200px; filter:drop-shadow(8px 10px 16px rgba(0,0,0,0.22))}`.
- Breakpoint: `767px` (banner mobile), `768px` (kolom jadi vertikal, `gap:48px`, `.image-block{width:140px}`, `.main-wrapper{padding:110px 24px 40px}`), `1022px`/`1023px` (legal footer).
- Pemetaan ke §8A (parent 0/1):
  - r1 — banner kuning sticky — TIDAK TERPETAKAN. Tidak ada nilai animasi/transition pada banner (`.title-area` / `.top-bar`): tidak ada `transition`, `animation`, atau `@keyframes` untuk elemen banner. Satu-satunya nilai gerak di file adalah kandidat di bawah.
  - **Kandidat (bukan untuk r1):** `transition:border-color .2s ease-out` pada `a.top-bar-link` (link "René Coignard", "Impressum", "Datenschutz" di dalam banner). Nilai terukur `.2s ease-out`, tapi tidak ada aturan `:hover` yang memicu perubahan `border-color`, dan ini transition warna garis bawah link — bukan gerak banner. Dicatat sebagai kandidat saja, jangan diisi ke §8A r1. **Status §8A tetap BELUM (keputusan parent).**
