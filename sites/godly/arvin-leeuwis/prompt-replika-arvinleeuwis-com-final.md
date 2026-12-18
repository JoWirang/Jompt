# Spesifikasi Replika 1:1 — Tessa Mercer North — https://tessamercernorth.example

Gabungan No. 1066 (DPS batch 174, Godly; 200-Tambahan-2 #66). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Durasi visual tidak diukur di observasi browser; nilai terukur hanya dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md).

## 1. Identitas

- Nama situs: Tessa Mercer North (Studio Tessa Mercer North)
- URL: https://tessamercernorth.example
- Jenis: situs studio / portofolio (daftar proyek).
- Bahasa: Inggris.

## 2. Struktur

- Header: nama studio "Studio Tessa Mercer North" dan tombol "Info" di kiri atas, keduanya bergaya bar seperti bar nama proyek.
- Homepage: daftar nama proyek pada bar horizontal hitam yang panjang, tersebar dalam tiga kolom longgar; beberapa bar diakhiri tanda bintang kecil.
- Tidak ada footer yang ditemukan saat scroll (lihat §11).
- Halaman kedua: RKTIC (https://tessamercernorth.example).
- Urutan halaman: header — daftar bar nama proyek.

## 3. Warna

- Latar homepage abu-abu gelap polos di semua screenshot.
- Bar nama proyek berwarna hitam dengan teks putih.
- Nama studio dan dua tombol kecil di kiri atas memakai gaya bar yang sama (putih di atas hitam).
- Halaman RKTIC: foto gunung bernuansa pucat dan terang di dalam panel pucat besar, dengan heading kapital besar berwarna gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt.md.

## 4. Tipografi

- Nama proyek berupa teks kecil, tebal, putih, campuran huruf besar dan kecil.
- Heading halaman RKTIC berupa huruf kapital besar, tebal, gelap.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt.md.

## 5. Layout

- Bar nama proyek tersebar dalam tiga kolom longgar di atas latar abu-abu gelap.
- Halaman RKTIC: panel pucat besar berisi foto gunung, diikuti heading besar dan daftar lokasi.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Studio Tessa Mercer North", "Info".
- Daftar proyek homepage: "In Another World", "RKTIC", "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Waterworks", "Eric McNeal", "GREATEST", "Arturistic", "sub", "UNVEIL", "Micaiah Carter", "Audemars Piguet", "adidas Originals", "Kohler x SR_A".
- Hover "RKTIC" mengganti labelnya dengan bar lebar berisi "Exploring human resilience in extreme conditions".
- Halaman kedua RKTIC: "RKTIC • TRANSUIT •", "EXTREME NORMALS.", "HOW GLACIERS CAN BE BUILT BY HAND.", "YOSEMITE [US]", "YELLOWSTONE [US]", "ANTARCTICA [AE]", "NORTH SEA [DE]", "Antarctica", lalu daftar proyek "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Eric McNeal", "Waterworks", "GREATEST".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Homepage: "Studio Tessa Mercer North" / "Info" / "In Another World" / "RKTIC" / "Hannan Hussain" / "GLOBAL FANDOM" / "See You Later" / "Oliver Millar" / "Spatial Intelligens" / "Waterworks" / "Eric McNeal" / "GREATEST" / "Arturistic" / "sub" / "UNVEIL" / "Micaiah Carter" / "Audemars Piguet" / "adidas Originals" / "Kohler x SR_A"
- Tanda bintang kecil ada di ujung kanan beberapa bar: "RKTIC", "Hannan Hussain", "Spatial Intelligens", "sub", "UNVEIL".
- Hover "RKTIC": "Exploring human resilience in extreme conditions"
- Halaman kedua RKTIC: "Studio Tessa Mercer North" / "Info" / "In Another World" / "Exploring human resilience in extreme conditions" / "Info" / "RKTIC • TRANSUIT •" / "EXTREME NORMALS." / "HOW GLACIERS CAN BE BUILT BY HAND." / "YOSEMITE [US]" / "YELLOWSTONE [US]" / "ANTARCTICA [AE]" / "NORTH SEA [DE]" / "Antarctica" / "Hannan Hussain" / "GLOBAL FANDOM" / "See You Later" / "Oliver Millar" / "Spatial Intelligens" / "Eric McNeal" / "Waterworks" / "GREATEST"

## 8. Animasi

- Load / reload: bar nama proyek muncul dari layar abu-abu kosong (BELUM, r1).
- Hover "RKTIC": label berubah menjadi bar deskripsi (BELUM, r2).
- Hover tombol "Info": tidak ada perubahan terlihat (BELUM, r3).
- Scroll daftar homepage: tidak ada perubahan terlihat; halaman tidak bergerak ke konten baru (BELUM, r4).
- Hover visual proyek: tidak ada gambar atau video yang muncul (BELUM, r5).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / reload | Bar nama proyek | Muncul dari layar abu-abu kosong (blank grey → semua bar nama tampil) | BELUM | tidak tercatat | Blank abu-abu → bar nama muncul, tanpa mid-transition; demote parent |
| 2 | Hover | Label "RKTIC" | Label berubah menjadi bar lebar "Exploring human resilience in extreme conditions" | BELUM | tidak tercatat | Hover content swap — dua state statis; demote parent |
| 3 | Hover | Tombol "Info" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | — |
| 4 | Scroll | Daftar homepage | Tidak ada perubahan terlihat; halaman tidak bergerak ke konten baru | BELUM | tidak tercatat | — |
| 5 | Hover | Visual proyek | Tidak ada gambar atau video yang muncul saat hover | BELUM | tidak tercatat | — |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Halaman kedua: RKTIC (https://tessamercernorth.example), teks tercantum di §7.
- Halaman kedua dibangun sebagai view terpisah di file `index.html` yang sama (beralih lewat bar "RKTIC" di homepage; kembali lewat "Studio Tessa Mercer North").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage TIDAK menampilkan gambar atau video proyek di screenshot mana pun: latar tetap abu-abu gelap polos di balik bar nama hitam. Build dibangun apa adanya — tanpa gambar/video proyek di homepage.
- Scroll tidak menemukan footer atau section lanjutan apa pun di homepage; build tidak punya footer.
- Halaman kedua RKTIC menampilkan foto gunung di dalam panel pucat besar; foto itu dibangun sebagai placeholder gambar (lihat laporan-beda).
- Tidak ada stand-in berangka di build ini; semua durasi §8A "tidak tercatat".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie atau privasi yang terlihat di screenshot mana pun.
- Tidak ada gambar/video proyek di homepage yang bisa direplika — tidak ada yang terlihat di screenshot mana pun (lihat §11).
- Footer homepage tidak teramati — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~20:15 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 732.707 B, 1,13 dtk. Cek silang curl parent: Tessa Mercer North 200, 732.707 B, 166x.

- Stack: SvelteKit. 10 file CSS di `_app/immutable/assets/`: `global.CnOmhW9i.css` (22.474 B), `map.DleSIut0.css` (42.281 B, Mapbox), `2.BMxYqpFW.css` (5.577 B), `card.DlEvmW9T.css` (3.733 B), `profile.Cnxl578U.css` (3.000 B), `controls.691yYl1B.css` (685 B), `circle.DXofYQn3.css` (445 B), `portal.ozuJZ3qE.css` (330 B), `card.zd-F-DUP.css` (313 B), `embed-star.BIaRP3WQ.css` (77 B). Tidak ada inline `<style>`.
- Durasi/easing terukur:
  - `.top-fade` — `opacity .333333s cubic-bezier(.25,.46,.45,.94)` (≈0,33 dtk).
  - `.bar-row` (bar nama proyek) — `background-color .333333s cubic-bezier(.25,.46,.45,.94)`; `:hover` → `background-color: var(--color-black)`; `[aria-current=page]` → hitam.
  - `.bar-button` — `color .333333s cubic-bezier(.25,.46,.45,.94)`; hover → `color: var(--color-light)`.
  - `.bar.svelte-d8m0qv` (kartu) — `background-color .5s cubic-bezier(.33,1,.68,1)`.
  - `.star` — `translate .4s cubic-bezier(.25,.46,.45,.94)`.
  - `h2 span` (pertama/terakhir) — `opacity .333333s cubic-bezier(.25,.46,.45,.94)`.
  - Tailwind: `transition-duration` .15s / .45s / .666667s / .75s; easing `cubic-bezier(.4,0,.2,1)`.
  - `@keyframes` HANYA milik Mapbox: `mapboxgl-spin` (2s linear infinite), `mapboxgl-user-location-dot-pulse` (2s infinite). Tidak ada keyframes milik situs.
  - Token durasi lain di CSS: .1s, .2s, 1s, 2s, 2.47s, 4.17s, 9.25s (milik Mapbox/peta, bukan elemen hero).
- Font (dari CSS): Basel Grotesk, Exvoto, GT America, Sub Web, Monospac821 BT, sans-serif; fallback sistem `-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif`.
- Warna token (CSS vars, `global`): `--color-base:#545454`, `--color-black:#000`, `--color-dark:#393939`, `--color-light:#a0a0a0`, `--color-white:#fff`; hex lain: #d9d9d9, #606060, #333, #eee.
- Breakpoint: `width>=768px`, `width<=1024px`, `width>=1400px` (hover), `width>=1728px`; Tailwind `40rem / 48rem / 64rem / 80rem / 96rem`.
- Radius: `.25rem`, `3px`, `4px`, `12px`, `50%`, `100%`, `9999px`, `2147483647px`; `.bar` kartu `calc(4 * var(--u))`.
- Ukuran teks: `10px`, `14px`, `min(2.65vw,10px)`, `min(2.65vw,11px)`, `.625rem`, `.6875rem`, `.925926vw`, `calc(11 * var(--px))`, `calc(14 * var(--px))`.
- H1/container/grid: `<h1 class="bar relative" data-shadow-plane="true">`; `.container{width:100%}` + max-width 40/48/64/80rem; `display:grid` dipakai (grid daftar bar).
- Inline style: tidak ada aturan durasi inline yang relevan di homepage.
- CATATAN PEMETAAN §8A: **r1/r2 = BELUM (parent) — tidak dipetakan** (baris BELUM tidak dipetakan).
- Terminal-only (tidak dipetakan): `.top-fade` opacity .333333s — elemen top-fade tidak teramati sebagai elemen §8A di screenshot; `.bar-row` hover background .333333s — hover RKTIC yang teramati adalah content swap (label → bar deskripsi), bukan perubahan background-color, jadi nilai ini tetap terminal-only.
