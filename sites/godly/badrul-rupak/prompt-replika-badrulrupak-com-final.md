# Prompt Replika 1:1 — Maren Lind Nine (marenlindnine.example)

Replika situs Maren Lind Nine (gabungan No. 378) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Maren Lind Nine (marenlindnine.example)

- Nomor gabungan: 378 (DPS-500 #178)
- Sumber: Godly
- Jenis: Portofolio pribadi desainer / halaman perkenalan satu layar.
- URL: https://marenlindnine.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36). Homepage dimuat 2× (load awal + reload), di-scroll atas-bawah, hover 2× pada satu-satunya tautan; tidak ada halaman kedua yang dibuka karena tidak ada tautan halaman kedua.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Maren Lind Nine
- Deskripsi: halaman perkenalan satu layar, tanpa header, tanpa menu, tanpa footer.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://marenlindnine.example
- Halaman kedua: tidak ada. Satu-satunya tautan adalah "Email" (tautan mail), yang membuka klien mail, bukan halaman — tautan itu tidak diklik, sehingga tidak ada halaman kedua yang dilaporkan.
- Tidak ada menu dan tidak ada navigasi.

## 3. Header & Navigasi

- Tidak ada header, tidak ada menu, tidak ada tombol.
- Satu-satunya tautan di seluruh halaman: "Email" (tautan mail), di dalam blok teks di kanan-tengah layar.

## 4. Hero

- Tidak ada hero terpisah; seluruh halaman adalah satu layar: logo monogram melingkar di kiri-tengah, satu glyph hitam raksasa di tengah, dan blok teks pendek di kanan-tengah.

## 5. Bagian Homepage

- Satu layar saja, tanpa konten di bawahnya. Urutan visual (kiri ke kanan):
  - Kiri-tengah: logo monogram melingkar.
  - Tengah: satu glyph hitam raksasa (bentuk seperti huruf "M" raksasa dengan bentuk lebih kecil seperti huruf "b" di kanan bawahnya) yang memanjang melampaui bagian atas dan bawah viewport.
  - Kanan-tengah: blok teks pendek — nama, peran saat ini, pemberi kerja sebelumnya, dan tautan "Email".
- Tidak ada konten lebih lanjut di bawah layar; halaman ini praktis setinggi satu layar, dengan glyph raksasa lebih tinggi dari viewport.

## 6. Logo & Glyph Raksasa

- Logo melingkar: lingkaran hitam berisi huruf bergaya (stylised lettering) yang tidak terbaca sebagai teks biasa di tangkapan layar — dibangun sebagai lingkaran, tanpa teks yang dikarang di dalamnya.
- Glyph raksasa: satu bentuk huruf hitam raksasa, seperti huruf "M" dengan bentuk lebih kecil seperti huruf "b" di kanan bawahnya; glyph memanjang melampaui tepi atas dan bawah viewport.
- Kedua gambar (logo melingkar dan glyph raksasa) dilaporkan browser sebagai "loading or decoding failed" pada setiap tampilan, meskipun keduanya terlihat ter-render di tangkapan layar — di build, glyph digambar sebagai bentuk huruf, bukan gambar.

## 7. Footer

- Tidak ada footer. Tidak ada teks tambahan di bawah blok teks kanan-tengah.

## 8. Animasi & Interaksi

- Scroll: glyph hitam raksasa bergeser pelan di dalam viewport saat scrolling ke bawah, memperlihatkan lebih banyak bagian bawahnya, sementara blok teks tetap diam — gerakan scroll-linked (pergerakan mengikuti posisi scroll, bukan animasi berwaktu).
- Hover (tautan "Email", 2×): tidak ada perubahan terlihat selain garis bawah permanen pada tautan; tidak ada gerakan.
- Load/otomatis: tidak ada animasi entrance, loop, atau otomatis yang teramati pada kedua load. Halaman statis selain geseran glyph yang digerakkan scroll.
- Tidak ada durasi yang terukur di mana pun pada homepage ini.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Glyph hitam raksasa bergeser pelan dalam viewport, teks tetap diam | Scroll, homepage, glyph tengah | TERVERIFIKASI (scroll-linked; gerakan mengikuti scroll, bukan animasi berwaktu) | tidak tercatat |
| 2 | Hover tautan "Email" | Hover 2×, blok teks kanan-tengah | BELUM TERAMATI (tidak ada perubahan selain underline permanen) | tidak tercatat |
| 3 | Animasi load/otomatis (entrance/loop) | Load, homepage | BELUM TERAMATI (tidak ada animasi entrance/loop yang teramati) | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 2.

## 9. Warna & Tipografi

- Latar kuning mustard yang cerah dan datar; glyph raksasa dan logo melingkar berwarna hitam solid.
- Blok teks berwarna hitam, dengan gaya sans-serif polos yang kecil; nama ditebalkan, sisanya berbobot biasa, dan "Email" digarisbawahi.
- Tidak ada warna lain.
- Ukuran glyph (terukur dari CSS situs sendiri, lihat section INSPEKSI TERMINAL pada prompt final): sangat besar pada desktop dan jauh lebih kecil pada mobile; warna dideskripsikan dengan kata-kata di sini, nilai terukur dari stylesheet (kode hex dan nama font) hanya ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua

- Tidak ada halaman kedua. Satu-satunya tautan adalah "Email" (tautan mail) — tidak diklik, tidak membuka halaman.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi — kecuali ukuran glyph mobile yang tercatat dari CSS situs di section INSPEKSI TERMINAL pada prompt final.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tautan "Email" tidak diklik; alamat mail tujuan tidak tercatat (tidak terlihat di layar) — jangan dikarang di build; tautan dibangun sebagai tautan mail tanpa alamat yang dikarang (data-dead).
- Glyph dibangun sebagai bentuk huruf, bukan gambar, karena gambar aslinya dilaporkan gagal di-decode oleh browser observasi meskipun terlihat ter-render.
- Geseran glyph yang digerakkan scroll dibangun dengan pendengar scroll (tanpa durasi berwaktu); blok teks dibangun tetap diam saat scroll.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie atau pop-up yang muncul selama observasi.
- Nilai durasi dari CSS platform Cargo (modal login 280ms, quick-view 222/333ms, loader spin 12s, page-transition 120–280ms) adalah chrome platform, bukan animasi situs ini — nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final dan TIDAK dikaitkan ke baris §8A mana pun; semua durasi §8A tetap "tidak tercatat".
- Keyframes `scrollAnimation*` di CSS platform berbasis persentase tanpa durasi detik — tidak ada durasi yang bisa diisi untuk §8A #1.
- Isi huruf bergaya di dalam logo melingkar tidak terbaca sebagai teks biasa — tidak dikarang.
- Alamat mail tujuan tautan "Email" tidak tercatat — tidak dikarang.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://marenlindnine.example — dicek terminal 27 Nov 2026, homepage 78.521 byte, HTTP 200, total CSS 113.497 karakter. Sebagian besar nilai di bawah berasal dari CSS platform Cargo Collective, bukan dari desain situs ini — dipisahkan di catatan tiap kelompok.
- File CSS: `index.css` (build.cargo.site/frontend/8a2ced/, 56.086 karakter, CSS platform Cargo); Google Fonts `css2?family=Fraunces:opsz,wght@9..144,300` (1.413 karakter); inline `<style>` blok 0 (42.775 karakter, keyframes page-transition + transisi platform); blok 1 (7.316 karakter, header CSS hasil generate Cargo); blok 2 (5.321 karakter, **CSS khusus situs**: `@font-face Fraunces144pt Super Soft` + rule `h1`); blok 7 dan 9 (319 + 254 karakter, kecil, bukan animasi); blok 3–6, 8, 10 kosong.
- Font: situs — `'Fraunces'` 5×; `"Fraunces144pt Super Soft"` (font-face lokal, weight 200), dipakai `h1`. Platform — `"Diatype Variable"` 12×, `"Diatype Semi-Mono Variable"` 7×, `"Neue Haas Grotesk"` 7×, `"Diatype Mono Variable"` 6×, `var(--fontFamily-default)` 15×.
- Warna token: 53 token unik. Paling sering: `#fff` 13×, `#222222` 12×, `#ffffff` 4×, `#ccc` 3×, `#FF0000` 3×, `#fcfcfc` 2×, `#111111` 2×, `#F68219` 2×, `#0FCE83` 2×, `#f2f2f2` 2×, `#25af3c` 2×. Warna latar situs (dari blok style situs sendiri): `background-color: #e6ba37` — kuning mustard, cocok dengan observasi. (`#FFE600` 1× ada di CSS platform, bukan warna latar situs.) Warna glyph: `h1 { color: #222222 }`.
- Durasi (terukur dari CSS, 45 token total — mayoritas platform Cargo, bukan situs):
  | Nilai mentah | = ms | Pemilik |
  |---|---|---|
  | `0ms` | 0 ms | `::view-transition-new(root)` (view-transition) |
  | `.1s` | 100 ms | `.quick-view .caption` opacity; `.loader.fade-in` delay `.1s`; slider thumb transform |
  | `120ms` | 120 ms | page-transition intensitas 1 |
  | `160ms` | 160 ms | page-transition intensitas 1 |
  | `175ms` | 175 ms | page-transition intensitas 2 |
  | `.2s` | 200 ms | `.quick-view-button` opacity; `.quick-view-background` backdrop-filter |
  | `222ms` | 222 ms | `.quick-view-bg`, slideshow-nav opacity |
  | `230ms` | 230 ms | page-transition intensitas 3 |
  | `.28s` / `280ms` | 280 ms | login modal + alert window opacity/transform (`.28s var(--enter)`); page-transition intensitas 3 |
  | `.3s` | 300 ms | `div.caution-processing` opacity |
  | `333ms` | 333 ms | `.quick-view-animate_opacity` opacity |
  | `.5s` | 500 ms | `.backdrop-contents` opacity; `loopTranslate` steps |
  | `.8s` | 800 ms | `.loader.fade-in` / `.fade-in.delayed` |
  | `1s` | 1000 ms | `.loader.linear` spin 1s linear |
  | `1.2s` | 1200 ms | `div.caution-processing` barberpole |
  | `2s` | 2000 ms | `.loader` check draw 2s ease-out |
  | `12s` | 12000 ms | `.loader>div.spinning` spin-loading 12s ease-out |
  Detail: page transition (platform, intensitas 1/2/3): `120ms`, `160ms`, `175ms`, `220ms`, `230ms`, `280ms`; `--enter` = `cubic-bezier(var(--x1), var(--y1), var(--x2), var(--y2))` — variabel, bukan angka; `.quick-view-animate_opacity` — `opacity 333ms cubic-bezier(.4,0,.22,1)`; `.quick-view-bg` — `opacity 222ms cubic-bezier(.4,0,.22,1)`; `#editor-overlay.safari, .colorfilter-base.safari, ...` — `loopTranslate .5s steps(2, end) infinite` (khusus Safari).
- Easing: `linear` 28×, `ease-in-out` 20×, `ease` 10×, `ease-out` 7×, `ease-in` 3× (mayoritas platform); `cubic-bezier(.4,0,.22,1)` 4× (quick-view); `cubic-bezier(var(--x1)…` 2× + `cubic-bezier(var(--x1-r)…` 2× (`--enter`, variabel).
- Keyframes: platform — `barberpole`, `draw`, `fade-in`, `spin-loading`, `linear-spin`, `delay`, `page-transition-out`, `page-transition-in`, `page-transition-overlay-exit`, `overlayOpen/Close` (+ varian Opacity/Content/Noise), `loopTranslate`. Scroll (platform Cargo, keyframes berbasis persentase — durasinya diatur JS/scroll, BUKAN token detik): `scrollAnimationFadeIn-1/-2/-3`, `scrollAnimationFadeOut-1/-2/-3`, `scrollAnimationFadeInOut-1/-2/-3`, `scrollAnimationFlyIn-1/-2/-3`, `scrollAnimationFlyInFadeIn-1/-2/-3`, `scrollAnimationFlyOut-1/-2/-3`, `scrollAnimationFlyInOut-1/-2/-3`, `scrollAnimationBlurIn-1/-2/-3`, `scrollAnimationScaleInOut-1/-2/-3`, `scrollAnimationScaleIn-1/-2/-3`, `scrollAnimationScaleOut-1/-2/-3`, `scrollAnimationHelix-1/-2/-3`, `scrollAnimationConveyor-1/-2/-3`, `scrollAnimationRebound-1/-2/-3`, `scrollTransitionFadeUp-1/-2/-3`, `scrollTransitionScaleUp-1/-2/-3`, `scrollTransitionBlurIn-1/-2/-3`, `scrollTransitionColorIn-1/-2/-3`, `scrollTransitionRebound-1/-2/-3`, `scrollTransitionTwistUp-1/-2/-3`, `LooseHinge-1/-2/-3`. Keyframes scroll ini ADA di CSS, dan HTML memakai class `scroll-animation` (4 kemunculan di luar blok `<style>`), tapi tidak ada durasi detik yang terikat padanya.
- Breakpoint (media query): hanya `@media only screen and (max-width: 768px)` 1× di gabungan CSS (platform Cargo; situs satu layar ini praktis tanpa breakpoint lain).
- Radius: mayoritas variabel platform (`var(--ui-button-border-radius)` 8×, `var(--modalRadiusLarge…)` 7×); nilai konkret: `50%` 3×, `100%` 2×, `5px` 2×, `0` 2×, `2px` 1×, `11px` 1×, `100px` 1×, `2.5rem` 1×, `1rem` 1×, `3px 0 0 3px` 1×.
- Ukuran teks: `var(--fontSize-default)` 10×, `17px` 5×, `var(--fontSize-small)` 3×, `14px` 3×, `16px` 3×, `0.85rem` 2×, `17rem` 2×, `1.5rem` 2×, `12px`/`18px`/`24px`/`36px` 1×, `6rem` 1×, `10rem` 1×, `86rem` 1×. Glyph raksasa (khusus situs, blok inline 2): `h1 { font-family: Fraunces144pt Super Soft; font-weight: 200; font-size: 17rem; line-height: 0.9; color: #222222; letter-spacing: -0.025em }`; `.mobile h1 { font-size: 6rem; white-space: nowrap }`.
- H1 / container / grid: H1 17rem desktop / 6rem mobile (aturan situs sendiri). Tidak ada elemen `<h1>` di HTML statis (konten Cargo dirender JS; glyph dilaporkan browser sebagai gambar). Container: tidak ada class `.container`. Grid: `display:grid` 2×; `grid-template-columns: 3fr 1fr` 1×, `1fr 1fr 1fr 1fr 1fr` 1×.
- Inline style (atribut `style="..."` di HTML): 7 atribut `style=`; 0 mengandung transition/animation.
- Kaitan dengan §8A (378: 1/3): §8A #1 (glyph hitam raksasa bergeser pelan saat scroll, TERVERIFIKASI): **tidak ada durasi detik yang cocok.** Keyframes `scrollAnimation*` memang ada (persentase, tanpa durasi) dan class `scroll-animation` dipakai di halaman — gerakannya scroll-linked, durasi mengikuti scroll, bukan waktu. Durasi tetap **tidak tercatat**. §8A #2 (hover Email): tidak ada transisi hover pada tautan Email di CSS situs. Durasi tetap **tidak tercatat**. §8A #3 (load/otomatis): tidak ada animasi entrance/loop milik situs di CSS (nilai 12s/2s/1s/0.8s semuanya milik loader/modal platform Cargo yang tidak tampil di homepage ini). Durasi tetap **tidak tercatat**.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Maren Lind Nine sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan satu layar penuh: latar kuning mustard datar, logo monogram melingkar hitam di kiri-tengah (lingkaran kosong tanpa teks yang dikarang), glyph hitam raksasa bentuk "M" dengan bentuk "b" kecil di kanan bawahnya di tengah yang memanjang melampaui tepi atas dan bawah viewport, dan blok teks kanan-tengah berisi "Maren Lind Nine" (tebal), "Design at Airbnb. NYC based.", "Previously at Work & Co, Google Creative Lab, Huge.", dan tautan "Email" bergaris bawah (data-dead, alamat mail tidak dikarang). Satu-satunya gerakan adalah geseran glyph yang digerakkan scroll (pendengar scroll, tanpa durasi berwaktu); blok teks tetap diam saat scroll. Tidak ada header, menu, atau footer. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik serif untuk glyph dan sans-serif untuk blok teks.
