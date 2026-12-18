# Spesifikasi Replika 1:1 — Ridgeline 46 — https://ridgeline46.example

Gabungan No. 854 (DPS batch 131, Lapa; DPS #654). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. PENUH. Tidak ada modal cookie yang terlihat.

## 1. Ringkasan

- Nama situs: Ridgeline 46
- URL: https://ridgeline46.example
- Jenis: situs satu viewport berisi gambar garis isometris rak tinggi dengan model arsitektur mini, buku, tangga, dan papan bersandar. Jenis usaha tidak tertangkap dari teks yang terlihat (hanya "_arrova" dan "_a").
- Bahasa: tidak ada teks berbahasa yang tertangkap selain "_arrova" dan "_a".
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Satu viewport tetap; halaman TIDAK scroll sama sekali (scroll dan End tidak berpengaruh).
- Kiri atas: wordmark "_arrova".
- Tengah layar: gambar garis isometris rak tinggi — seluruh isi situs.
- Papan bersandar bertuliskan "_a" di bawah rak.
- Tidak ada menu, tidak ada header terpisah, tidak ada footer yang terlihat.
- Urutan halaman: wordmark "_arrova" — gambar rak.

## 3. Warna & Tipografi

- Latar putih polos; gambar garis hitam tipis; satu kata tebal hitam "_arrova" sans-serif.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Tidak ada header terpisah; hanya wordmark "_arrova" di kiri atas.
- Tidak ada navigasi yang terlihat; kanan atas kosong putih.
- Hover "_arrova": tidak ada perubahan terlihat.

## 5. Hero

- Hero = seluruh situs: gambar garis isometris rak tinggi dengan model arsitektur mini, buku, tangga, dan papan bersandar.
- Intro: huruf raksasa "Ridgeline 46" memenuhi layar saat load (tertangkap di tengah intro pada load ke-2; setelah ~15 detik berubah ke homepage). Intro ini adalah loader, TIDAK dibangun.

## 6. Section demi section

- Tidak ada section; satu viewport tetap berisi gambar rak.
- Model rumah kecil di rak tengah-kiri dan papan bersandar "_a" di bawah rak: saat hover, objek langsung terisi hitam pekat (gambar garis putih berubah hitam pekat; "_a" berubah putih) — instant swap, tanpa gerak.
- Drag rak: tidak ada rotasi atau gerakan.
- Satu-satunya tombol tanpa nama tertutup canvas sehingga tidak bisa diklik.

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- "_arrova"
- "_a"
- "Ridgeline 46" (huruf raksasa intro/loader saja; tidak dibangun)
- Teks alamat/kontak ada di page data tetapi TIDAK terlihat di screenshot mana pun — TIDAK dikutip di sini (lihat §12).

## 8. Animasi & Interaksi

- Intro/preloader huruf raksasa "Ridgeline 46": loader (BELUM).
- Hover model rumah kecil + papan bersandar "_a": isi hitam pekat seketika, tanpa gerak (BELUM).
- Hover logo "_arrova": tidak ada perubahan terlihat (BELUM).
- Drag rak: tidak ada rotasi atau gerakan (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Huruf raksasa "Ridgeline 46" (intro/preloader) | Huruf besar muncul lalu rak tampil | BELUM | tidak tercatat | Loader — TIDAK dibangun; nilai terminal (hideLogo 1,5 detik; fadeOut 0,65 detik delay 3,5 detik; dst.) terminal-only, bukan fill |
| 2 | Hover | Model rumah kecil di rak tengah-kiri + papan bersandar "_a" | Isi hitam pekat (garis putih berubah hitam; "_a" putih) | BELUM | tidak tercatat | Instant swap, tanpa gerak; KETIDAKCOCOKAN: CSS menyatakan transition 0,33 detik pada hover fill — status BELUM parent berlaku, 0,33 detik terminal-only (lihat §11) |
| 3 | Hover | Logo "_arrova" kiri atas | Perubahan apa pun | BELUM | tidak tercatat | Tidak ada perubahan terlihat; tidak ada aturan hover pada logo di CSS terminal |
| 4 | Drag | Rak (gambar isometris) | Rotasi / gerakan saat di-drag | BELUM | tidak tercatat | Tidak ada rotasi atau gerakan; tidak ada durasi drag/rotasi di CSS terminal |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman Kedua

- TIDAK ADA halaman kedua yang bisa dibuka dari kontrol yang terlihat. Klik model rumah hitam dan papan "_a" hitam tidak navigasi ke mana pun; satu-satunya tombol tanpa nama tertutup canvas dan tidak bisa diklik; tidak ada tombol menu yang terlihat (kanan atas kosong putih).
- Karena itu tidak ada halaman kedua yang dibangun (JANGAN karang).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Satu viewport tetap, halaman TIDAK scroll sama sekali — build sebagai satu viewport tanpa scroll (tinggi viewport penuh, tanpa scroll).
- Intro huruf raksasa "Ridgeline 46" = loader — TIDAK dibangun.
- Efek hover isi-hitam (§8A baris 2, BELUM): dibangun sebagai instant swap (tanpa gerak) — hover langsung mengisi hitam, "_a" berubah putih.
- KETIDAKCOCOKAN terminal vs observasi (§8A baris 2): CSS menyatakan `#models>g>*` punya `transition: .33s ease-in-out` pada fill/stroke, tetapi observasi browser mencatat isi-hitam sebagai instant swap tanpa gerak. Status BELUM parent yang berlaku; nilai 0,33 detik dicatat terminal-only di section INSPEKSI TERMINAL pada prompt, BUKAN fill §8A.
- Gambar rak = seluruh situs — dibangun sebagai placeholder ilustrasi berlabel, tanpa menggambar ulang detail isi rak yang tidak terverifikasi; model rumah dan papan "_a" dibangun sebagai elemen hover di dalam placeholder.
- Hasil final reload TIDAK TERKONFIRMASI: reload diterapkan tetapi tab berulang kali gagal mengembalikan tampilan (browser read error) bahkan setelah tunggu 10 detik; homepage sudah tertangkap dua kali sebelumnya.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat.
- Teks alamat/kontak ada di page data tetapi TIDAK terlihat di screenshot mana pun — TIDAK dikutip sebagai copy teramati dan TIDAK dibangun di replika.
- Tidak ada H1 di homepage (temuan terminal).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:01 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 248.821 byte. CSS: 1 file — `https://ridgeline46.example`, 38.869 karakter. Tidak ada H1 di homepage. Inline style transition/animation di HTML: 0. JS: GSAP 3.6.0 + ScrollTrigger + interact.js 1.2.6 + `app.js` (tema); durasi intro sudah lengkap di CSS sehingga chunk JS tidak dibedah untuk nilai tambahan.

- **Durasi/easing (intro/preloader — semua di CSS):**
  - Huruf raksasa preloader: `animation: fadeOut .65s linear 3.5s forwards` (mulai menghilang pada 3,5 detik, durasi 0,65 detik).
  - `.preloader`: `animation: fadeIn .65s ease-in-out forwards, fadeOut .65s ease-in-out 2.5s forwards`.
  - `.preloader .arrov::before` (penutup logo): `animation: hideLogo 1.5s ease-in-out`; `@keyframes hideLogo { 0%{left:-100%} 66%{left:-100%} 100%{left:0} }`.
  - `.preloader::before` (garis): `animation: complete 1.5s ease-in-out 1.5s`; `@keyframes complete { 0%{right:100vw} 30%{right:var(--line-right)} 60%{right:var(--line-right);width:var(--line-width)} 100%{...} }`.
  - Keyframes: `complete`, `fadeIn`, `fadeOut`, `hideLogo`. `@keyframes fadeIn { from { opacity: 0 } }`, `@keyframes fadeOut { to { opacity: 0; visibility: hidden; pointer-events: none } }`.
- **Durasi/easing (lainnya):**
  - Scroll-reveal `[data-inview="fadeIn"]`: `transition: opacity .6s .15s`; `[data-inview="fadeInUp"]`: `opacity 0.6s 0.15s, transform 0.9s 0s cubic-bezier(0.19, 1, 0.22, 1)` (dari `translateY(8rem)`); `[data-inview="scaleUp"]`: transform dari `scale(0.75)`.
  - Hover model rak `#models>g>*`: `transition: .33s ease-in-out`; saat hover `#models>g:hover>* { fill:#000; stroke:#fff }` (isi hitam, garis putih).
  - Modal `.ar-modal`: `transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1)`; `.ar-modal-wrap`: `transition: opacity .3s`.
  - Item proyek `.item`: `transition: scale .25s, opacity 0.35s` (aktif: `scale .25s, opacity 0.45s`).
  - Lainnya: `transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)`, `opacity 0.55s cubic-bezier(0.55, 0.01, 0.97, 0.42)`, `opacity .3s`, `.15s` (beberapa delay), `.33s ease-in-out`.
  - Easing: `cubic-bezier(0.19, 1, 0.22, 1)`, `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, `cubic-bezier(0.55, 0.01, 0.97, 0.42)`, `ease-in-out`, `linear`.
- **Font:** `--font-family-base: "Neue Haas Display", sans-serif`; `font-weight: 400` (regular) / `500` (medium). File woff2 di CSS: `a965aad874955a1dea7a.woff2`, `f63727c4fb5219bb287a.woff2` (nama file saja, tanpa label family di CSS).
- **Warna (token/hex terukur):** `--color-dark: #000`, `--color-light: #fff`, `--color-gray: #F1F1F1`, `--color-dark-gray: #BDBDBD`, `--color-bg: var(--color-light)`, `--color-font: var(--color-dark)`.
- **Breakpoint @media:** 600px, 601px, 1000px, 1001px, 1259px, 1260px.
- **Border-radius:** `0`, `10px`, `15px`.
- **Font-size:** `15px`, `20px`, `42px`, `50px`, `68px`, `1.5rem`, `2em`, `20vw` (huruf preloader, `--font-size: 20vw`), `calc(3.93939vw + 18.36364px)`, `calc(4.54545vw - 7.27273px)`.
- **Layout:** `--main-padding: 2.4vw` (20px / 35px di breakpoint), `--header-height: 60px` / `80px`, `--columns: 1–4`, `--rows: 1`; tidak ada `max-w-[...]`/`grid-cols-*` Tailwind di HTML.

**Pemetaan §8A:**
- r1 intro/preloader = BELUM (loader) → tidak diisi. (Terminal: urutan intro terukur lengkap — hideLogo 1,5 detik, complete 1,5 detik delay 1,5 detik, fadeIn 0,65 detik, fadeOut 0,65 detik delay 2,5 detik, huruf raksasa fadeOut 0,65 detik delay 3,5 detik — semuanya terminal-only karena loader.)
- r2 hover model rumah + papan "_a" terisi hitam = BELUM (instant swap menurut observasi) → tidak diisi. CATATAN KETIDAKCOCOKAN: CSS menyatakan `#models>g>*` punya `transition: .33s ease-in-out` pada fill/stroke — observasi browser mencatat isi-hitam sebagai instant swap tanpa gerak. Status parent (BELUM) yang berlaku; nilai 0,33 detik dicatat terminal-only, bukan fill.
- r3 hover logo "_arrova" = BELUM → tidak diisi. (Terminal: tidak ada aturan hover pada logo — 'tidak tercatat'.)
- r4 drag rak = BELUM → tidak diisi. (Terminal: tidak ada durasi drag/rotasi di CSS — 'tidak tercatat'; drag ditangani interact.js, tanpa nilai durasi di CSS.)
- Scroll-reveal `data-inview` (fadeIn 0,6 detik delay 0,15 detik; fadeInUp transform 0,9 detik): terminal-only — bukan baris §8A.
