# Prompt Replika 1:1 — Les Craft Cohort Works — https://craftcohortworks.example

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

# Spesifikasi Replika 1:1 — Les Craft Cohort Works — https://craftcohortworks.example

Gabungan No. 505 (DPS batch 61, SiteInspire). Diobservasi live 28 Nov 2026 ~03:07–03:17 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada item navigasi ("Fonds Dess(e)ins" / "À propos"), satu halaman kedua dibuka (/collection). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Craft Cohort Works
- URL: https://craftcohortworks.example
- Jenis: situs observatorium praktik menggambar kontemporer (arsip/koleksi gambar + rubrik mingguan), satu homepage grid + halaman kedua /collection.
- Bahasa: Prancis.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih pudar / krem pucat dengan garis grid abu-abu tipis, teks hitam huruf sans-serif / monospace polos.
- Panel kanan gelap teal-navy dengan teks putih.
- Gambar-gambar sebagian besar tampak sebagai persegi abu-abu muda polos di screenshot.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header (sticky): "LES Craft Cohort Works" (tebal, kiri atas), navigasi "Fonds Dess(e)ins", "Productions", "[● Ressources]", "À propos".
- Subheading: "L'observatoire des pratiques contemporaines du dessin" (tebal).

## 4. Hero

- Tidak ada hero gambar besar; halaman langsung menampilkan grid sel bernomor di bawah subheading, dengan panel kanan "ACTUALITÉS".

## 5. Isi homepage

### 5.1 Grid

- Grid sel-sel, masing-masing berlabel nomor di kiri atas sel; sel-sel pertama yang terlihat: "63.03", "49.02", "146.01", "86.02", "154.01", "120.01", "127.01", kemudian "21.02", "46.02", "17.05", "113.01", "154.03".
- Di screenshot sebagian besar sel hanya berisi persegi abu-abu muda tanpa gambar yang terlihat; satu-satunya gambar yang terlihat penuh adalah gambar Alexandra Tollet (lihat 5.2).

### 5.2 Panel kanan

- Panel putih: "ACTUALITÉS" / "Le dessin de la semaine" / "Proposée comme un rendez vous privilégié, cette rubrique présente les dessins des auteurs-associés au fur et à mesure de leurs productions. Reflets du travail d'atelier, ces dessins sont des marqueurs de la pensée en cours. Craft Cohort Works et/ou tracés, l'acte préhaut sur le résultat, la démarche sur la finalité, la pensée sur la matérialité." [ejaan "préhaut" seperti yang tampil] / "Plus d'informations" (digarisbawahi).
- Panel teal-navy gelap: "Alexandra Tollet" huruf monospace putih, di atas kotak putih berisi gambar — persegi panjang hijau yang dicat di bagian atas, gumpalan ungu di tengah, bentuk cokelat di kiri bawah, garis-garis horizontal kuning/biru di kanan, dan titik-titik biru kecil.
- Saat scroll, gambar ini tetap menempel (pinned) di kanan sementara grid bergulir pelan.

## 6. Footer

- Tidak ada footer yang tercapai atau terlihat di screenshot mana pun (lihat bagian 12).

## 7. Halaman kedua — Fonds Dess(e)ins (https://craftcohortworks.example)

- Navigasi dengan "Fonds Dess(e)ins" disorot (latar biru gelap, teks putih).
- Tiga dropdown filter di atas: "Filtrer par typologie : Toutes les typologies", "Filtrer par discipline : Toutes les disciplines", "Filtrer par auteur : Tous les auteurs".
- Grid 6 kolom berisi sel-sel bernomor — baris-baris pertama yang terlihat: "19.02", "134.01", "62.04", "88.03", "18.04", "17.05" / "154.08", "18.07", "18.01", "30.02", "146.17", "138.02" / "72.01", "139.03", "153.21", "60.02", "150.13", "104.01F" — tiap sel berupa persegi abu-abu muda tanpa gambar yang terlihat di screenshot, dan tidak ada caption penulis/tahun yang terlihat di screenshot.

## 8. Animasi

- Saat scroll: panel gambar Alexandra Tollet tetap menempel (pinned/sticky) di kanan sementara grid bergulir.
- Saat scroll: sel-sel grid bergerak pelan ke atas.
- Hover item navigasi ("Fonds Dess(e)ins" / "À propos", diamati 2×): tidak ada perubahan yang terlihat di screenshot.
- Saat load: tidak ada animasi loading yang terlihat di screenshot; sebagian besar persegi tetap abu-abu muda polos.
- Reload kedua mengembalikan posisi scroll di tengah grid, bukan ke atas.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll — Alexandra Tollet drawing panel stays pinned/sticky on the right while the grid scrolls | Scroll, homepage | BELUM TERAMATI (panel menempel; gerakan tidak terverifikasi) | tidak tercatat |
| 2 | Scroll — homepage grid cells move slowly upward | Scroll, homepage | BELUM TERAMATI (grid bergulir; gerakan tidak terverifikasi) | tidak tercatat |
| 3 | Hover navigation items — no visible change | Hover, header nav | BELUM TERAMATI (tanpa perubahan terlihat) | tidak tercatat |
| 4 | Load grid rectangles — no loading animation visible | Load, homepage grid | BELUM TERAMATI (tanpa animasi loading terlihat) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: header sticky "LES Craft Cohort Works" + navigasi — subheading "L'observatoire des pratiques contemporaines du dessin" — grid sel bernomor (sebagian besar kotak abu-abu kosong) dengan panel kanan "ACTUALITÉS" / "Le dessin de la semaine" dan panel "Alexandra Tollet" yang menempel saat scroll (tidak ada footer yang tercapai). Halaman kedua /collection: "Fonds Dess(e)ins" disorot — tiga dropdown filter — grid 6 kolom sel bernomor.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Sel-sel grid yang gambarnya tidak terlihat dibangun sebagai placeholder berlabel "[GAMBAR]" + nomor katalog verbatim; tidak ada gambar yang dikarang.
- Gambar Alexandra Tollet adalah satu-satunya gambar yang terlihat penuh; di build ia diganti placeholder berlabel dengan deskripsi kata-kata atas elemen-elemen gambarnya (persegi hijau di atas, gumpalan ungu di tengah, bentuk cokelat di kiri bawah, garis kuning/biru di kanan, titik-titik biru kecil) — gambarnya sendiri tidak digambar ulang.
- Panel kanan dibangun sticky statis (menempel saat scroll) tanpa transisi; §8A tetap BELUM karena gerakannya tidak terverifikasi dan tidak ada durasi yang terukur.
- Typo "préhaut" dikutip verbatim seperti yang tampil di situs.
- Nilai durasi dari inspeksi terminal TIDAK dipetakan ke §8A manapun (sticky tanpa durasi; gerakan grid dan loading tanpa durasi terukur). §8A tetap 0/4 dengan semua durasi "tidak tercatat". Nilai terminal hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Footer homepage tidak tercapai atau terlihat di screenshot mana pun; tidak ada teks footer yang dikutip.
- Isi gambar di sebagian besar sel grid tidak teramati (kotak abu-abu kosong di screenshot); tidak ada caption penulis/tahun yang terlihat di halaman /collection.
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://craftcohortworks.example — dicek terminal 28 Nov 2026 ~03:25 Makkah, homepage HTTP 200, 30.197 byte, waktu unduh ~1,04 dtk.
- File CSS (1 file): `https://craftcohortworks.example`, 60.571 byte.
- Bundle JS utama yang dibedah: `scripts.min.js?v=1670947314`, 413.150 byte (GSAP ×35, Barba.js; durasi GSAP `.8`/`.5`/`.3s` generik, tidak terikat ke animasi §8A).
- Inline style di HTML: 0 atribut `style=`.

CATATAN PENTING: tidak ada nilai terminal yang dipetakan ke §8A untuk situs ini (0/4). §8A tetap 0/4 dengan semua durasi "tidak tercatat".

- Durasi (transition/animation, dengan satuan): `.2s` (opacity, ×3 — `.lazy`, `.volet-container`, teks sel grid), `.3s` (opacity/transform/all, ×3 — `.grid-layout`, hamburger), `.4s` (height, ×2 — `.header-menu`, teks artikel), `.5s` (opacity, ×1 — tombol clear filter), `1.2s` (spinner `lds-dual-ring`, linear infinite). `.01ms` (×3) adalah aturan penonaktif animasi (`!important`) — BUKAN durasi animasi.
- Easing: `cubic-bezier(.215,.61,.355,1)` ×7 (easing utama situs), `linear` ×9 (mayoritas dari spinner + Swiper), `ease` ×1 (height teks artikel).
- Keyframes (1): `lds-dual-ring` (spinner loading 1.2s linear infinite — komponen loader generik, bukan animasi grid).
- Font: `Inconsolata`, monospace ×13 (teks utama/nav/nomor katalog); `Karla` ×6 (sans pendukung). `@font-face`: Karla (beberapa weight), Inconsolata, `swiper-icons`.
- Warna token (hex terbanyak): `#fff` ×33, `#293d4d` ×27 (teal-navy gelap — panel + teks, warna utama situs), `#000` ×12, `#d0d0d0` ×7 (abu garis grid), `#f0eee8` ×4 (krem latar — juga `rgba(240,238,232,.75)` header), `#f2f2f2` ×3, `#303030` ×3, `#0073bb`/`#00578d`/`#1da7ee` (biru link), `#00f` ×2, `#374335`, `#3d3d45`, `#abb7af`, `#e6e6e6`. RGBA: `rgba(0,0,0,.07)` ×13, `rgba(0,0,0,.6)` ×7, `rgba(0,0,0,.5)` ×6.
- Breakpoint: 425px, 600px, 660px, 720px, 860px, 1024px, 1100px, 1240px, 1280px.
- Radius: `50%` ×3, `0` ×3, `3px` ×2, `1px` ×1 — praktis tanpa radius (grid kotak tajam).
- Ukuran teks: `.85rem` ×7, `.9rem` ×6, `.8rem` ×3, `1.8rem` ×3, `2.25rem` ×2, `1.15rem` ×2, `1.25rem` ×2, `.875rem` ×2, `3rem` ×1, `1.45rem`, `1.2rem`, `1.05rem`, `1rem`, `23px`, `20px!important`, `15px`, `13px`.
- H1: ada di HTML — "Les Craft Cohort Works" (tanpa class khusus di CSS).
- Container/grid: tidak ada class `.container`; `.grid-layout` `display:flex; flex-wrap:wrap` (bukan CSS grid — layout flex); `.grid-container[data-layout=with-filters]` `display:flex`, kolom filter `width:calc(100%/3)`, grid `width:calc(100%/3*2)`; `.grid-filters-container .filters-line` `width:calc((100% - 4px)/3)`; `.grid-layout .grid-dessin-semaine-inner .suptitle` `height:75px`.
- Lainnya: header `.header` fixed `height:75px`, `padding:12px 20px`, `background:rgba(240,238,232,.75)`; sticky: `.grid-layout.sticky,.sticky{position:sticky;top:75px}` dan `.dessin-columns [data-col="2"] .image{position:sticky;top:75px}`; `.volet-container` fixed inset 0 `transition:opacity .2s cubic-bezier(.215,.61,.355,1)`; `.header-menu` `transition:height .4s cubic-bezier(.215,.61,.355,1)`; `.lazy` `transition:opacity .2s cubic-bezier(.215,.61,.355,1)`.

### Pemetaan terminal (0/4 — tidak ada yang dipetakan ke §8A)

1. Scroll: panel gambar Alexandra Tollet pinned/sticky di kanan sementara grid bergulir — TIDAK TERCATAT (bukan animasi berdurasi). CSS membuktikan mekanismenya: `.dessin-columns [data-col="2"] .image{position:sticky;top:75px}` dan `.grid-layout.sticky{position:sticky;top:75px}`. `position:sticky` tidak punya durasi/easing — panel menempel secara instan mengikuti scroll. Tidak ada nilai durasi yang boleh dipetakan ke sini.
2. Scroll: sel grid bergerak pelan ke atas — TIDAK TERCATAT. Tidak ada `transition`/`animation`/`transform` scroll-driven pada sel grid di CSS. Yang ada dan berdekatan: `.grid-layout` `transition:opacity .3s cubic-bezier(.215,.61,.355,1)` (fade saat masonry `.show-items` — kemunculan grid, bukan gerakan scroll) dan `.lazy` `transition:opacity .2s` (fade gambar lazy-load). Keduanya bukan gerakan sel ke atas saat scroll, jadi tidak dipetakan.
3. Hover nav tanpa perubahan — TIDAK TERCATAT (konsisten). Tidak ada `transition` pada item nav utama; satu-satunya perubahan hover di menu adalah `.header-menu ul.secondary-pages li:hover>a{background:#293d4d;color:#fff}` — instan, tanpa durasi, dan hanya untuk link halaman sekunder (bukan "Fonds Dess(e)ins"/"À propos" yang diobservasi). Jadi tidak ada durasi hover.
4. Load: kotak grid, tanpa animasi loading — TIDAK TERCATAT. Tidak ada keyframe/transisi loading khusus grid; satu-satunya keyframe situs adalah spinner `lds-dual-ring` 1.2s linear infinite (komponen loader generik). Kandidat yang TIDAK dipetakan: `.grid-layout` opacity `.3s` (fade kemunculan masonry) — observasi mencatat tidak ada animasi loading yang terlihat dan kotak tetap abu-abu polos, jadi nilai ini tidak diklaim sebagai animasi load §8A.
