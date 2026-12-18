# Prompt Replika 1:1 — Iris Lindholm Plus — https://irislindholmplus.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Build hanya homepage.

# Spesifikasi Replika 1:1 — Iris Lindholm Plus — https://irislindholmplus.example

Gabungan No. 568 (DPS #368, batch 74 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "GREEN MEADOW", satu halaman kedua dibuka (gmeadow.com, Chrome privacy error). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Iris Lindholm Plus
- URL: https://irislindholmplus.example
- Jenis: situs portofolio personal creative frontend developer, satu homepage panjang.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Layar intro hitam, lalu hero putih.
- Bilah atas: nama di kiri, "GET IN TOUCH" di kanan atas.
- Hero: headline besar di tengah.
- Potret anaglyph layar penuh dengan frame bersarang.
- Paragraf tentang (about).
- Daftar work: satu judul besar per layar.
- Image spread UIA2023.
- Bagian lokasi/ketersediaan, lalu footer.
- Urutan halaman: intro — hero — potret anaglyph — about — daftar work — UIA2023 — lokasi/ketersediaan — footer.

## 3. Warna

- Layar intro hitam dengan teks putih.
- Setelah intro: latar putih dengan teks hitam.
- Foto-foto bergaya anaglyph merah/cyan (efek 3D merah-biru).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sans-serif tipis, huruf kapital semua, ukuran sangat besar untuk headline dan judul work.
- Teks isi memakai huruf sans-serif kapital kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat.
- Potret anaglyph layar penuh dengan frame bersarang di dalamnya.
- Daftar work: satu judul besar per layar, berganti saat scroll.
- Image spread UIA2023 melebar penuh.
- Footer dengan nama besar di bawah.

## 6. Komponen

- Tautan "GET IN TOUCH" di kanan atas.
- Potret anaglyph dengan frame bersarang.
- Daftar work (10 judul + tahun).
- Kartu gambar UIA2023.
- Footer dengan tautan "MAIL • TWITTER • LINKEDIN".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Intro: "HELLO" (kiri bawah) / "WORLD" (kanan atas)
- Hero: "CREATIVE FRONTEND DEVELOPMENT" / "Iris Lindholm Plus" / "GET IN TOUCH"
- About: "I'VE SPENT THE LAST 7+ YEARS BUILDING WEBSITES AND HONING MY CRAFT TO A POINT WHERE ALL THAT MATTERS IS IMAGINATION, CREATIVITY AND SOLVING THE PROBLEM THAT YOUR BUSINESS OR USERS FACE. MY FOCUS IS ALWAYS ON MODULARITY, BEAUTIFUL DESIGN AND SMOOTH COLLABORATION."
- Daftar work:
  - "EVERLAND 2021"
  - "GREEN MEADOW 2020"
  - "HONEYTRAP 2020"
  - "DDD 2020"
  - "APOLLOBAR 2020"
  - "AWAY KIT 2020"
  - "ANONYBIT 2020"
  - "UIA2023 2019"
  - "UZENERGY 2019"
  - "MOBILEPAY 2017"
- Di dalam gambar UIA2023: "A GLOBAL MOVEMENT AROUND SUSTAINABLE ARCHITECTURE"
- Lokasi/ketersediaan: "CURRENTLY BASED IN DENMARK. I WORK WITH AGENCIES, COMPANIES AND PEOPLE ALL OVER THE WORLD, CREATING RICH EXPERIENCES USING THE BASIC BUILDING BLOCKS OF THE WWW." / "AVAILABLE FOR WORK: NOV, 2026"
- Footer: "Iris Lindholm Plus" / "MAIL • TWITTER • LINKEDIN" / "2026 ALL RIGHTS RESERVED"

## 8. Animasi

- Load intro: layar hitam "HELLO" kiri-bawah dan "WORLD" kanan-atas terpotong/bergerak, lalu invert ke hero putih; terjadi di kedua load.
- Scroll: layer portrait anaglyph dan frame bersarang bergeser, judul work miring/skew saat lewat.
- Custom cursor: disc hitam dengan pusat putih mengikuti pointer di atas judul dan foto.
- Hover 2× pada "GREEN MEADOW": tidak ada perubahan terlihat di screenshot (judul tetap hitam di atas putih).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load intro — layar hitam "HELLO"/"WORLD" lalu invert ke hero putih | Terverifikasi | moveUp 0.85s cubic-bezier(.455,.03,.515,.955) delay 0.45s (masuk); keluar moveUpOver 0.45s; overlay fade 0.75s | Terjadi di kedua load; class loading terverifikasi dipakai di HTML |
| 2 | Scroll — layer portrait anaglyph + frame bersarang bergeser, judul work miring/skew saat lewat | Terverifikasi | tidak tercatat | revealLines .8s + stagger .1s adalah kandidat judul reveal, BUKAN tilt/skew/layer shift — tidak dipakai untuk baris ini |
| 3 | Custom cursor — disc hitam + pusat putih mengikuti pointer | Terverifikasi | 0.35s ease-in-out | `.cursor__ring` dan `.cursor__dot` masing-masing `transition: all .35s ease-in-out` |
| 4 | Hover — "GREEN MEADOW" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat; 0 class `hover:*` dipakai di atribut class homepage |

Terverifikasi: 3 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "GREEN MEADOW" membuka https://irislindholmplus.example — halaman itu menampilkan Chrome privacy error dan TIDAK dilanjutkan: "Your connection is not private" / "Attackers might be trying to steal your information from gmeadow.com" / "NET::ERR_CERT_COMMON_NAME_INVALID".
- Halaman kedua ini TIDAK dibangun di build (eksternal, tidak pernah tampil); hanya didokumentasikan di sini.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Foto anaglyph merah/cyan dibangun sesuai terlihat: di build memakai dua lapisan placeholder berlabel yang digeser (lapisan merah dan lapisan cyan) — stand-in visual, bukan foto asli.
- Teks gambar UIA2023 "A GLOBAL MOVEMENT AROUND SUSTAINABLE ARCHITECTURE" adalah teks gambar (preseden tipografi grafis) — dibangun sebagai teks di dalam kartu gambar di build, dicatat di sini.
- Judul work yang miring/skew saat scroll di build diimplementasikan sebagai perubahan skew mengikuti posisi scroll, tanpa durasi (durasi baris 2 "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai untuk efek scroll ini.
- Teks "HELLO" dan "WORLD" tidak ada di HTML mentah (dirender JS Gatsby bundle); teks itu dikutip dari screenshot, bukan dari HTML.
- Utilitas Tailwind di CSS (animate-spin 1s, duration-*, delay-*, ease-*, hover:*) semuanya 0 dipakai di atribut class homepage — tidak ada satu pun yang dipetakan ke §8A.
- Tidak ada kontradiksi internal yang tercatat antara laporan observasi dan inspeksi terminal untuk situs ini.
- Foto-foto di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.

## 12. Yang TIDAK direplika / tidak teramati

- Isi situs gmeadow.com (halaman kedua): tidak pernah tampil karena Chrome privacy error — tidak dibangun.
- Detail isi tiap proyek work (di balik judul daftar): tidak ada halaman proyek yang dibuka dalam sesi ini — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00–05:10 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 574.867 byte, waktu curl 1,11 detik. CSS: 1 file — `/styles.926d3fce446a1e215522.css` (562.240 byte). Inline `<style>`: 1 (CSS ter-embed di HTML — file HTML 574KB berisi Gatsby page-data + CSS inline). Inline `style="..."`: 2 (`outline:none`; dan style sr-only). Teks "GREEN MEADOW" / "HELLO" / "WORLD" TIDAK ADA di HTML mentah (dirender JS Gatsby bundle); class animasi dihitung dari atribut `class="..."` saja, bukan dari data JSON tertanam.

- Keyframes (6): `bounce` (translateY -25% ↔ none; easing cubic-bezier(.8,0,1,1)/cubic-bezier(0,0,.2,1)), `moveUp` (translateY 100% → 0), `moveUpOver` (translateY 0 → -100%), `ping` (75%/to: scale(2), opacity 0), `pulse` (50%: opacity .5), `spin` (to: rotate 1turn).
- Durasi/easing yang BENAR-BENAR dipakai di atribut class HTML (terverifikasi): `.loading` — `transition: .75s cubic-bezier(.455,.03,.515,.955) .45s; opacity: 1; will-change: opacity` (dipakai ×1 di class); `.loading__word` — `animation: moveUp .85s cubic-bezier(.455,.03,.515,.955) .45s forwards` (dipakai ×2 di class); `.load-ended .loading__word` — `moveUpOver .45s cubic-bezier(.455,.03,.515,.955) forwards`; `.load-ended .loading { opacity: 0 }`; `.load-compelete .loading { display: none }`; `.cursor__ring` dan `.cursor__dot` — `transition: all .35s ease-in-out` (masing-masing dipakai ×1 di class); `.desktop .revealLines > *` — `opacity .8s cubic-bezier(.215,.61,.355,1), transform .8s cubic-bezier(.215,.61,.355,1)` (dipakai ×23 di class); stagger `:nth-child(2)` delay .1s, `(3)` .2s, `(4)` .3s, `(5)` .4s.
- Utilitas Tailwind di CSS yang TIDAK dipakai di atribut class homepage (JANGAN dipetakan): `.animate-spin` (spin 1s linear infinite), `.animate-ping` (ping 1s cubic-bezier(0,0,.2,1) infinite), `.animate-pulse` (pulse 2s cubic-bezier(.4,0,.6,1) infinite), `.animate-bounce` (bounce 1s infinite), `.duration-75` (75ms), `.duration-100` (.1s), `.duration-150` (.15s), `.duration-200` (.2s), `.duration-300` (.3s), `.duration-500` (.5s), `.duration-700` (.7s), `.duration-1000` (1s), `.delay-75`–`.delay-1000` (75ms–1s), `.transition` / `.transition-all` / `.transition-colors` / `.transition-opacity` / `.transition-transform` (tanpa durasi), `.ease-linear` (linear), `.ease-in` (cubic-bezier(.4,0,1,1)), `.ease-out` (cubic-bezier(0,0,.2,1)), `.ease-in-out` (cubic-bezier(.4,0,.2,1)), dan SEMUA class `hover:*` (0 dipakai di class attributes). Hitungan mentah di file HTML (mis. `animate-spin: 5`) berasal dari data JSON tertanam, bukan class — TIDAK dipakai. `:hover` di CSS: 1.135 aturan, hampir semua utilitas Tailwind `hover:*` (bg/gradient) — tidak ada yang terpakai di homepage.
- Font: `foundersGrotesk` (sans, `foundersGrotesk,sans-serif`); `Garamond, serif`; `Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace` (juga `monospace,monospace`).
- Warna token (hex, hitungan terbanyak): `#fff` (118×), `#030007` (108×, bg hitam), `#f5d8ba` (105×, sand), `#b83333` (105×, merah), `#c4d7dd` (105×, biru muda), `#000` (10×), `#a0aec0` (1×).
- Breakpoint: `@media (min-width: 640px)`, `768px`, `1024px`, `1280px`; `html { font-size: 4vw }` → `2.5vw` @768px → `1.1vw` @1024px.
- Border-radius: `0`, `.125rem`, `.25rem`, `.5rem`, `9999px` (masing-masing 5–8×).
- Ukuran teks: skala `0.75rem` / `.875rem` / `1rem` / `1.618rem` / `2.418rem` / `3.236rem` / `5.854rem` / `9.089rem` / `17.942rem` / `29.03rem` / `46.971rem` (masing-masing 5×); H1 `text-xl` / `lg:text-3xl`; lain: `1em`, `2em`, `4vw`, `2.5vw`, `1.1vw`, `80%`, `75%`.
- H1/container/grid: H1 `<h1 class="text-xl lg:text-3xl leading-sub font-light uppercase tracking-tight">` ("Creative Frontend" / "Development"); class `grid` dipakai; TIDAK ADA class `container`.
- CATATAN PEMETAAN §8A: §8A(1) load intro — TERPETAKAN: `.loading__word` `moveUp .85s cubic-bezier(.455,.03,.515,.955) .45s forwards` (masuk) + `.load-ended .loading__word` `moveUpOver .45s` (keluar) + `.loading` `transition .75s cubic-bezier(.455,.03,.515,.955) .45s` (fade overlay). §8A(2) scroll — kandidat, belum dipetakan: `.desktop .revealLines > *` `.8s cubic-bezier(.215,.61,.355,1)` + stagger .1s per anak (judul reveal saat scroll, dipakai ×23) — kandidat judul reveal, BUKAN tilt/skew/layer shift; skew/tilt: TIDAK ADA class `skew` dipakai di atribut class; geser layer anaglyph digerakkan JS. §8A(3) custom cursor — TERPETAKAN: `.cursor__ring` dan `.cursor__dot` `transition: all .35s ease-in-out`. §8A(4) hover "GREEN MEADOW" — tidak ada kandidat CSS: 0 class `hover:*` dipakai di atribut class; konsisten dengan observasi BELUM.
