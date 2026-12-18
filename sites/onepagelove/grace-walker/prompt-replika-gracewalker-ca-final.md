# Prompt Replika 1:1 — Cinder Press 99 — https://cinderpress99.example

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
9. Halaman kedua eksternal yang gagal didokumentasikan saja (URL), TIDAK dibangun.

# Spesifikasi Replika 1:1 — Cinder Press 99 — https://cinderpress99.example

Gabungan No. 553 (DPS batch 71, OnePageLove, DPS #353). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tautan "Thoughts", satu halaman kedua dibuka ("Thoughts", eksternal, gagal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Cinder Press 99 (wordmark "gwdinc.").
- URL: https://cinderpress99.example
- Jenis: situs portofolio desainer independen — satu halaman carousel horizontal kartu besar.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar oranye penuh, tanpa bilah navigasi atas.
- Satu carousel horizontal kartu besar membulat: kartu intro, kartu foto portrait, kartu course, kartu proyek, lalu kartu lanjutan di luar layar kanan.
- Scrollbar horizontal tipis di bagian bawah halaman.
- Scroll vertikal tidak menggerakkan halaman di screenshot.
- Urutan halaman: carousel kartu (intro — portrait — course — proyek — kartu lanjutan).

## 3. Warna

- Latar oranye terang; huruf krem/putih pudar.
- Wordmark besar dengan goresan tebal-tipis.
- Kartu course biru pucat dengan highlight hijau-limau pada kata "Everything".
- Kartu proyek biru.
- Kartu foto portrait fotografis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark "gwdinc." sangat besar di kiri atas kartu intro.
- Headline intro memakai huruf polos tegak ukuran sedang-besar.
- Isi kartu memakai huruf sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu baris carousel horizontal; tiap kartu besar membulat, seukuran hampir setinggi viewport.
- Kartu-kartu tersusun berdampingan ke kanan; kartu di luar empat pertama tidak terlihat tanpa menggeser carousel.
- Scrollbar horizontal tipis di bawah.

## 6. Komponen

- Kartu intro: wordmark "gwdinc.", headline, tautan "Thoughts", "Pictures", "Questions", dan tombol "+".
- Kartu foto portrait.
- Kartu course: "Fast Forward Freelance" dengan tombol "Register Now".
- Kartu proyek: "gsei.ca".
- Scrollbar horizontal tipis bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Wordmark besar kiri atas: "gwdinc."
- "Cinder Press 99 is an independent designer working with companies at the edge of new frontiers."
- Tautan kartu intro: "Thoughts" / "Pictures" / "Questions", dan tombol "+"
- Kartu course: "Everything you need to know for the first year of freelancing", "Fast Forward Freelance", "Register Now"
- Kartu proyek: "gsei.ca", "Brand Design, Web Design, Webflow", "Structural engineering for industrial clients"

## 8. Animasi

- Klik "next slide" carousel: tidak ada perubahan terlihat setelah klik.
- Scroll horizontal kanan lalu kiri: view kembali ke kartu awal; scroll biasa, bukan animasi.
- Hover 2× pada tautan "Thoughts": tidak ada perubahan terlihat yang tertangkap di screenshot.
- Load/reload: layout sama di kedua load.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Klik "next slide" carousel | BELUM TERAMATI | tidak tercatat | Tidak ada perubahan terlihat setelah klik |
| 2 | Scroll horizontal — carousel | BELUM TERAMATI | tidak tercatat | View kembali ke kartu awal; scroll biasa, bukan animasi |
| 3 | Hover — tautan "Thoughts" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 4 | Load / reload — seluruh halaman | BELUM TERAMATI | tidak tercatat | Layout sama di kedua load |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- "Thoughts" — eksternal: klik membuka x.com, yang hanya menampilkan "x.com", "403 ERROR" dan "The request could not be satisfied." — tidak ada halaman kedua yang bisa dipakai; didokumentasikan saja, TIDAK dibangun.
- Kartu proyek "gsei.ca": klik tidak menavigasi ke mana pun; dibuka di tab baru menuju https://cinderpress99.example — dead link, dicatat saja, tidak dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Carousel digerakkan scroll horizontal native (overflow scroll, tanpa transition pada mask/slide di CSS) — di build, carousel memakai wadah scroll horizontal native dengan scrollbar tipis bawah.
- Nilai `.w-slider-dot` 0.1s dari inspeksi terminal adalah transisi dot navigasi slider, BUKAN transisi geser slide — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Nilai `.text-link` 0.2s dari inspeksi terminal adalah kandidat hover generik yang tidak terpetakan secara spesifik ke tautan "Thoughts" — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Kartu foto portrait memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Tautan "gsei.ca" di build tidak menavigasi (dead link "#", sesuai observasi).
- Tautan "Thoughts" di build tidak menavigasi ke halaman yang bisa dipakai (halaman kedua eksternal gagal 403, lihat §9).

## 12. Yang TIDAK direplika / tidak teramati

- Kartu carousel di luar empat pertama: tidak terlihat di screenshot dan tidak dikutip — tidak dibangun.
- Area "Life lately" dan area testimoni: tidak terlihat di screenshot mana pun setelah scroll vertikal — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). HTTP 301 → https://cinderpress99.example 200, homepage 28.787 byte (ukuran final setelah redirect; 301 adalah redirect normal ke www, bukan blokir). CSS eksternal 1 berhasil diunduh — Webflow `gwdinc-v4.webflow.0fed714b2.css`, 90.509 byte, HTTP 200 (+ 2 blok `<style>` inline di HTML; total 91.655 karakter CSS dianalisis).

- Durasi terukur: `@keyframes` `spin` (0% rotate(0) → …; dipakai lightbox spinner). `.w-slider-dot`: `transition: background-color .1s, color .1s` → **0.1s**. `.w-lightbox-control`: `transition: all .3s` → **0.3s**. `.w-lightbox-spinner`: `animation: .8s linear infinite spin` → **0.8s**. `.btn`: `transition-property: box-shadow, border-color; transition-duration: .3s, .3s` → **0.3s**. `.btn.cc-circle.u-bg-fade` / `.btn.cc-circle.cc-slider` / `.btn.cc-circle.cc-slider.cc-right`: `transition: background-color .2s` → **0.2s**. `.input`: `transition-property: border-color; transition-duration: .3s` → **0.3s**. `.styles__ncsc-logo-link`: `transition: color .3s cubic-bezier(.165, .84, .44, 1)` → **0.3s**. `.text-link`: `transition: opacity .2s` → **0.2s**. `.attribution-link`: `transition: color .2s` → **0.2s**. `.btn-2`: `transition: all .2s` → **0.2s**.
- Easing: `cubic-bezier(.165,.84,.44,1)` (4×); `linear` (3×, termasuk spinner).
- Carousel: `.u-overflow-scroll { overflow: scroll }` (scroll horizontal native); `.w-slider-mask { z-index:1; white-space:nowrap; height:100%; display:block; position:relative; overflow:hidden }` — **tidak ada transition pada mask/slide** (carousel digerakkan JS Webflow, durasi tidak tertulis di CSS).
- Font: `Soehne` (3×, @font-face) — font utama; `Tiempos Headline` (@font-face). H1 memakai class `.paragraph-1-5` → font-size **1.5rem (24px)** lg/md, **1.125rem (18px)** sm. Variabel `--type-h1--font-size-lg: 5.5rem; -md: 4.8rem; -sm: 3.6rem; -xs: 2.8rem` (terdefinisi tapi TIDAK dipakai H1 halaman ini). Ukuran lain: 14px (6×), 18px (5×), 24px (2×), 3rem (2×), .8rem (9×), .9rem (3×), 1rem (7×).
- Warna: oranye latar `#ff8000` (3×); `#fff` (32×); `#d14424` (2×, aksen merah-oranye); highlight lime `#dbff85` (2×); biru `#0073e6` (4×), `#0082f3`, `#3898ec`; netral `#222` (10×), `#333`, `#ccc`, `#ddd`, `#fafafa`, `#c8c8c8`, `#5d6c7b`.
- Breakpoint: `479px`, `767px`, `768px`, `991px` (standar Webflow).
- Radius: `--component-card--border-radius: 1.5rem` (**24px**, kartu carousel); `50%` (2×), `100px` (3×), `50px` (2×), `30px` (2×), `4px` (4×), `3px` (3×), `1.5rem`, `4rem`, `.5rem`, `8px`.
- H1/container/grid: `<h1>` 1 tag: `<h1 class="paragraph-1-5 u-text-medium">` — "Cinder Press 99 is an independent designer…". Container: `.container` (2×), `.page-wrapper.u-minh-100vh`, `.section`, `.section.u-overflow-scroll`, `.grid` (1×), `.card-body.cc-grid`, `.u-d-flex.cc-align-between` (7×).
- CATATAN PEMETAAN §8A (0/4): §8A-(1) klik "next slide" — **kandidat, belum dipetakan** — `.w-slider-dot` **0.1s** adalah transisi dot navigasi slider, bukan transisi geser slide; tidak ada durasi slide di CSS. §8A-(2) scroll horizontal — **tidak ada kandidat** (overflow scroll native, tanpa transition/durasi). §8A-(3) hover "Thoughts" — **kandidat, belum dipetakan** — `.text-link` opacity **0.2s** mungkin cocok (link generik), tapi "Thoughts" tidak terpetakan ke selector itu secara spesifik. §8A-(4) load — **tidak ada kandidat** (tidak ada keyframe/transition load di CSS). Keputusan header: semua sel Durasi §8A = "tidak tercatat".
