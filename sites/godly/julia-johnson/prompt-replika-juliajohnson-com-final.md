# Prompt Replika 1:1 — Lina Bergstrom Craft — https://linabergstromcraft.example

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

# Spesifikasi Replika 1:1 — Lina Bergstrom Craft — https://linabergstromcraft.example

Gabungan No. 353 (DPS #153, batch 31, Godly). Diobservasi live 27 Nov 2026 (17:02–17:12 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada dua potret galeri, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Lina Bergstrom Craft
- URL: https://linabergstromcraft.example
- Jenis: photographer / director / creative director (Photography), satu homepage + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar homepage putih; teks dan batang menu hitam; overlay menu oranye terang dengan teks hitam; halaman About biru tua.
- Wordmark "Lina Bergstrom Craft" raksasa dalam huruf polos, berat, tebal, tegak dan sangat besar.
- Teks kecil polos untuk detail kontak menu; teks polos tebal besar untuk item menu.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada teks header yang terlihat di homepage.
- Kanan atas: tombol "Menu" (dua batang hitam tebal); label "Menu" tidak ditulis — tombol hanya menampilkan dua batang hitam.
- Di overlay menu, kontrol kanan atas menjadi kotak hitam dengan X oranye (tutup).
- Di overlay menu, tautan "New", "Commissions", "Film", "Personal", "About me", ditambah "Instagram", email "hello@linabergstromcraft.example" dan telepon "(510) 305-0727".
- Tidak ada tombol homepage lain.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah kolase vertikal panjang dan tersebar dari foto-foto potret dengan berbagai ukuran dan rotasi, dengan wordmark raksasa tetap "Lina Bergstrom Craft" (terpotong di tepi bawah layar) yang menutupi kolase di bagian bawah.

## 5. Isi homepage

- Homepage, hanya "Lina Bergstrom Craft" (raksasa, terpotong di bagian bawah — sisa nama berada di bawah lipatan/tetap di bagian bawah layar) dan tombol "Menu" (dua batang hitam).
- Overlay menu, verbatim: "Lina Bergstrom Craft" / "Instagram" / "hello@linabergstromcraft.example" / "(510) 305-0727" / "New" / "Commissions" / "Film" / "Personal" / "About me" / "Lina Bergstrom Craft" (raksasa, bawah) / "© 2026 All Rights Reserved".
- Nama-nama proyek yang ada di konten halaman (masing-masing diulang beberapa kali; tidak ada judul proyek yang terlihat sebagai teks di galeri itu sendiri): "Cafe Gratitude" "Fendi" "Ciao Lucia" "Lovers, Not Fighters" "Arielle Charnas" "Chloe" "Loewe" "Mejuri" "Nike" "Maggie Rogers" "Sol de Janeiro" "Ulla Lina Bergstrom Craft" "D.S. & Durga" "Erewhon" "Avery" "Aesop" "Bode" "Adidas" "Nike Training" "YSL Beauty" "Zara" "Ganni" "Acne Studios" "Ulla Lina Bergstrom Craft (2)" "Mejuri (2)" "Nike (2)" "Sol de Janeiro (2)".
- Scroll kolase menggerakkan foto-foto ke atas layar (scroll biasa).
- Hover dua potret galeri dua kali tidak menghasilkan perubahan terlihat (tidak ada pembesaran, gerakan, atau perubahan warna yang terlihat).

## 6. Footer

- Tidak ada footer di homepage.
- Overlay menu memuat "© 2026 All Rights Reserved".

## 7. Halaman kedua — About (https://linabergstromcraft.example)

- Latar biru tua, teks hitam, satu foto di kanan (seorang wanita dengan tracksuit merah bersandar pada pagar di tepi air).
- Semua teks terlihat, verbatim: "Say Hello" / "(510) 305-0727" / "hello@linabergstromcraft.example" / "Instagram" / "I am an artist, mother and gardener based in Pasadena, Ca. I have been partnering with brands to execute campaigns for a long ass time. Needless to say, there's not much I haven't lensed... but I am happiest partnering closely with clients in a collaborative nature. I am known to work long-term with clients on creative and strategic approach. I was born and raised in Miami Beach which has always had an impact on my style. I studied photography at San Francisco Art Institute and have an advertising background. I truly value my editorial assignments and personal projects that give me the ability to grow and evolve as an artists." / "Client list" (tautan bergaris bawah, tidak diklik) / "*Flying Sola Now*".
- Perlu dicatat "*Flying Sola Now*" ditulis persis seperti itu di halaman, dan "as an artists" adalah kata-kata situs itu sendiri.
- Animasi di halaman About: tidak ada yang teramati; teks dan foto statis, dan scroll hanya menggerakkan teks ke atas.

## 8. Animasi

- Load pertama: layar putih hanya dengan "Lina Bergstrom Craft" raksasa dan tombol menu; gambar-gambar galeri belum ada di konten halaman. Reload (load kedua): layar penuh oranye terang dengan "Lina Bergstrom Craft" hitam raksasa — intro/loader — yang setelah sekitar 5 detik menunggu berubah menjadi kolase galeri putih dengan gambar ter-decode. Tidak ada fade atau slide yang terlihat bergerak, jadi hanya perubahan keadaan yang diklaim.
- Overlay menu muncul langsung saat "Menu" diklik dan hilang langsung saat diklik lagi; tidak ada slide atau fade yang terlihat bergerak di screenshot diam.
- Wordmark raksasa "Lina Bergstrom Craft" tetap di bagian bawah layar sementara kolase foto di-scroll di bawahnya — ini elemen fixed/sticky dan, sesuai aturan tugas, TIDAK dihitung sebagai animasi.
- Hover dua potret galeri dua kali tidak menghasilkan perubahan terlihat.
- Tidak ada pop-up, tidak ada banner cookie.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: layar berubah dari oranye terang layar penuh (dengan "Lina Bergstrom Craft" hitam) menjadi putih dengan kolase foto | Load, homepage (reload) | BELUM TERAMATI (perubahan keadaan, tanpa fade/slide teramati) | tidak tercatat |
| 2 | Overlay menu: seluruh layar berganti dari putih menjadi oranye terang dengan item-item menu | Klik, tombol "Menu" kanan atas | BELUM TERAMATI (muncul langsung; tidak ada slide atau fade yang terlihat bergerak) | tidak tercatat |
| 3 | Wordmark raksasa "Lina Bergstrom Craft" tetap di bagian bawah layar sementara kolase foto di-scroll di bawahnya | Scroll, homepage | BELUM TERAMATI (elemen fixed/sticky, tidak dihitung sebagai animasi) | tidak tercatat |
| 4 | Hover foto galeri: tidak ada pembesaran, gerakan, atau perubahan warna yang terlihat | Hover, potret galeri homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: kolase foto — klik "Menu" (overlay oranye layar penuh) — klik lagi (overlay hilang, kembali ke kolase) — klik "About me" di overlay (halaman About, latar biru tua). Halaman About: teks dan satu foto statis; scroll hanya menggerakkan teks ke atas.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS loader swipe-up 1200ms delay 1,5s hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser TIDAK melihat gerakan slide saat load, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Durasi Fancybox (slide 850ms, spinner 750ms, fade 200ms, interface 350ms) adalah library lightbox, bukan animasi konten situs — hanya ada di section INSPEKSI TERMINAL, tidak direplika di build.
- Foto-foto kolase dan foto halaman About diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Nama-nama proyek hanya ada di konten halaman dan tidak terlihat sebagai teks di galeri — di build, nama proyek tidak ditampilkan sebagai teks galeri.
- "Lina Bergstrom Craft" fixed/sticky bukan animasi — di build, wordmark tetap di bagian bawah layar sebagai elemen fixed, tanpa gerakan.
- Overlay menu di build muncul dan hilang seketika, tanpa slide atau fade.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS loader (lihat section INSPEKSI TERMINAL pada prompt.md): `.c-loader` swipe-up 1200ms, delay 1.5s, cubic-bezier(.165,.84,.44,1); logo loader fadeout 0s, delay 1.5s. Browser tidak melihat gerakan slide saat load — nilai ini tidak direplika sebagai animasi di build.
- Durasi Fancybox adalah library lightbox (slide 850ms, spinner 750ms, fade 200ms, interface 350ms) — bukan animasi konten situs.
- Nama-nama proyek ada di konten halaman tetapi tidak terlihat sebagai teks di galeri: "Cafe Gratitude" "Fendi" "Ciao Lucia" "Lovers, Not Fighters" "Arielle Charnas" "Chloe" "Loewe" "Mejuri" "Nike" "Maggie Rogers" "Sol de Janeiro" "Ulla Lina Bergstrom Craft" "D.S. & Durga" "Erewhon" "Avery" "Aesop" "Bode" "Adidas" "Nike Training" "YSL Beauty" "Zara" "Ganni" "Acne Studios" "Ulla Lina Bergstrom Craft (2)" "Mejuri (2)" "Nike (2)" "Sol de Janeiro (2)".
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://linabergstromcraft.example — dicek terminal 27 Nov 2026, homepage 38.274 byte, CSS 2 file, total 76.339 karakter (`/_astro/Layout.BoCzeDcY.css` 33.080 byte + `/_astro/about.DqutHej1.css` 43.257 byte; Astro; href tanpa tanda kutip di HTML).
- Font: **Helvetica** (Bold 700, file lokal `/fonts/7ce0a2f5-eb00-46aa-919c-5b3f3667646c.woff2` + .woff, `font-display:swap`, `src: local("Helvetica Bold")`); `font-family: Helvetica, sans-serif`. Font lain hanya dari library lightbox Fancybox: `--f-toolbar-font: -apple-system, BlinkMacSystemFont, "Segoe UI Adjusted", "Segoe UI", "Liberation Sans", sans-serif`.
- Warna token: aksen situs `#f2572c` / `#F2572C` (4× + 1×, dipakai loader `.c-loader` background); kategori inline di HTML: `--newColor: #FBFFC0`, `--personalColor: #FFC3D5`, `--professionalColor: #C0EBFD`, `--videoColor: #DCF482`, `--aboutColor: #E3E2E2` (diulang di banyak elemen sebagai custom property inline). Hex lain: `#fff` (18×), `#000` (9×), `#222` (6×), `#ddd` (5×), `#333` (4×), `#575ad6` (1×), `#ebeff2` (1×), `#f8f8f8` (1×). Token Fancybox: `--f-arrow-bg: rgba(255,255,255,.85)` / `rgba(54,54,54,.65)`, `--f-button-bg: #f8f8f8`, `--f-arrow-border-radius: 50%`, `--f-arrow-width/height: 50px`.
- Elemen utama / inline: tidak ada inline `style` berisi transition. **Tidak ada `<h1>` maupun `<h2>` di HTML mentah** (0×) — judul "Lina Bergstrom Craft" hanya di `<title>` dan logo SVG loader. Loader: `.c-loader` `background-color: #f2572c`, `position: fixed`, `z-index: 300`, `animation-name: swipeup; animation-delay: 1.5s; animation-duration: 1.2s; animation-timing-function: cubic-bezier(.165,.84,.44,1); animation-fill-mode: forwards` (keyframes `swipeup`: `translateY(0)` → `translateY(-100%)`); logo loader `.c-loader__logo` `animation-name: fadeout; animation-delay: 1.5s; animation-duration: 0s` (keyframes `fadeout`: `opacity: 1` → `0`).
- Durasi & easing (gabungan 2 file CSS; sebagian besar dari library Fancybox `f-*`):

| Nilai | Sumber |
|---|---|
| Loader swipe-up (`.c-loader`) | 1200 ms, delay 1.5s, cubic-bezier(.165,.84,.44,1) |
| Slide galeri Fancybox (`f-slideIn/OutNext/PrevX/Y`) | 850 ms (`.85s`, default `--f-transition-duration`), cubic-bezier(.16,1,.3,1) |
| Spinner Fancybox (`f-spinner .75s linear infinite` + `f-fadeIn .2s ease .2s`) | 750 ms / 200 ms, linear / ease |
| Fade/crossfade/zoom Fancybox (`f-fadeIn`, `f-fadeOut`, `f-crossfadeIn/Out`, `f-zoomInUp/OutDown`) | 200 ms (default `--f-transition-duration: .2s`) / 300 ms (zoom) / 150 ms (`f-fadeOut .15s ease-out`), ease |
| Interface enter/exit (`--f-interface-enter/exit-duration: .35s`) | 350 ms (`.35s` = 0,35 detik, BUKAN 35s), ease |
| Transisi situs (bukan Fancybox): `all .1s/.15s/.2s ease`, `opacity .15s/.3s/.4s/.5s`, `background-color .3s`, `background-color .5s + transform .5s`, `background-size .45s`, `transform .35s`, `opacity .3s, visibility .3s`, `max-height .3s, max-width .3s, padding .3s` | 100 / 150 / 200 / 300 / 350 / 400 / 450 / 500 ms, ease (22×), `cubic-bezier(.645,.045,.355,1)` (4×), `cubic-bezier(.165,.84,.44,1)` (4×), `cubic-bezier(1,0,0,1)` (3×), linear (8×) |
| Keyframes | `f-crossfadeIn`, `f-crossfadeOut`, `f-fadeIn`, `f-fadeOut`, `f-progressbar`, `f-slideInNextX/Y`, `f-slideInPrevX/Y`, `f-slideOutNextX/Y`, `f-slideOutPrevX/Y`, `f-spinner`, `f-throwOutDown/Up`, `f-zoomInUp/OutDown`, `fadeout`, `swipeup` |

- Layout & mobile: root `font-size: 62.5%` (jadi 1rem = 10px). Ukuran teks tersering: **18px / 1.8rem** (21×), **58px / 5.8rem** (5×, judul besar, line-height 58px/52px), **28px / 2.8rem** (4×), **50px / 5rem** (4×), 48px / 4.8rem (1×), 16px (1×). Breakpoint: `@media (min-width:768px)` 62×, `@media (min-width:992px)` 42×, `@media (min-width:1300px)` 27×, `@media (min-width:1500px)` 22×, `@media (min-width:375px)` 21×, `@media (min-width:550px)` 21×, `@media (max-width:767.98px)` 5×, `@media (max-width:991.98px)` 3×, `@media (orientation:portrait)` 2×, `@media (hover:hover)` 1×. Radius: 50% (3×), 100% (3×), 4px (2×), 10px (2×). Container: class `container`, `container-fluid`, `container--landscape` di HTML (grid Bootstrap 12 kolom: `.c-loader__logo` `flex: 0 0 95.8333333333%` mobile → `50%` di ≥768px); tidak ada class `max-w-*` / `grid-cols-*` di HTML mentah.
- Yang BELUM TERAMATI: H1/H2 tidak ada di HTML mentah; sebagian besar durasi di atas berasal dari library lightbox Fancybox, bukan animasi konten situs itu sendiri — durasi animasi konten (hover kartu dsb.) hanya yang di baris "Transisi situs"; `prefers-reduced-motion` tidak ada (0 aturan). Browser TIDAK melihat gerakan slide saat load — loader swipe-up 1200ms delay 1,5s tidak dipetakan ke baris §8A mana pun.
