# Prompt Replika 1:1 — SmörgåCinder Press 57 — https://cinderpress57.example — DPS #293 (gabungan No. 493)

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

---

# Spesifikasi Replika 1:1 — SmörgåCinder Press 57 — https://cinderpress57.example

Gabungan No. 493 (DPS #293, batch 59, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:32 Makkah, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + load kedua), di-scroll atas–bawah, hover pada nama-nama proyek di strip bawah, satu tampilan kedua dibuka (klik "AFC AJAX" → grid index proyek). Tidak ada form yang diisi, tidak ada login, tidak ada cookie notice yang teramati.

## 1. Identitas

- Nama situs: Cinder Press 57
- URL: https://cinderpress57.example
- Jenis: situs studio desain/portofolio — satu homepage slide layar penuh + tampilan kedua berupa grid index proyek di alamat yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie notice yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang hitam, teks putih.
- Judul "SmörgåCinder Press 57" putih bergaya serif di kiri atas.
- Slide pertama abu-abu kehijauan dengan huruf putih sangat besar "AJAX" dan patung batu abu-abu berupa pria berjanggut memakai helm.
- Slide "The Canton Cutler": celemek kulit cokelat dan pisau di kiri, buku terbuka berisi foto hitam-putih mengasah pisau di kanan, huruf putih bergaya gothic "The Canton Cutler", huruf oranye-merah "BLADE RUNNER".
- Slide "Coaltown Coffee" (load kedua): kotak hitam dengan angka besar "3" dan huruf timbul "COALTOWN".
- Strip bawah abu-abu berisi daftar proyek.
- Tampilan grid kedua berlatar abu-abu.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: "SmörgåCinder Press 57" di kiri atas, "Work" dan "Info" di tengah atas.
- Navigasi berupa teks saja, tanpa tombol.
- Tidak ada menu lain yang teramati.

## 4. Hero

- Slide layar penuh di tengah halaman.
- Load pertama: slide abu-abu kehijauan dengan huruf putih sangat besar "AJAX" dan patung batu abu-abu pria berjanggut berhelm; area gambar utama sempat hitam sesaat sebelum gambar muncul.
- Load kedua: slide "Coaltown Coffee" — kotak hitam dengan angka besar "3" dan huruf timbul "COALTOWN"; area gambar utama sempat hitam lagi di awal.
- Scroll atas–bawah tidak menggerakkan layout layar penuh yang tetap (fixed).

## 5. Isi homepage

### 5.1 Strip proyek bawah

- Strip abu-abu di sepanjang bawah halaman berisi daftar proyek, dalam urutan ini:
  - "Coaltown Coffee 2025—Ongoing"
  - "AFC AJAX 2025—Ongoing"
  - "Cool 'n Vintage [C... 2023—Ongoing"
  - "Boni 2024—Ongoing"
  - "The Canton Cutler 2023—Ongoing"
  - "Rolex 2023—2024"
  - "The Carn Collection 2021—Ongoing"
  - "Phoaf 2024—Ongoing"
  - "The Brecon 2022—Ongoing"
  - "ACE 2021—2022"
  - "The Touring Club 2022—Ongoing"
  - "LOT61 2019—Ongoing"
  - "Vornado 2021—2022"
  - "BBC Football 2019—2021"
- Entri terakhir di ujung kanan terpotong dan tidak dikutip (lihat §12).

### 5.2 Hover ganti slide

- Mengarahkan kursor ke nama proyek di strip bawah mengganti slide utama.
- Setelah hover, terlihat slide "The Canton Cutler": celemek kulit cokelat dan pisau di kiri, buku terbuka berisi foto hitam-putih mengasah pisau di kanan, huruf putih bergaya gothic "The Canton Cutler", huruf oranye-merah "BLADE RUNNER".

## 6. Footer

- Tidak ada footer terpisah yang teramati; strip proyek abu-abu di bawah halaman adalah elemen terbawah yang terlihat.

## 7. Tampilan kedua — grid index proyek (alamat yang sama, klik "AFC AJAX")

- Klik "AFC AJAX" membuka index proyek di alamat yang sama.
- Header tampilan ini: "SmörgåCinder Press 57", "Back", dan "Info" di atas.
- Latar abu-abu dipenuhi grid berisi banyak thumbnail proyek kecil.
- Strip proyek bawah yang sama tetap terlihat di tampilan ini.

## 8. Animasi

- Load: area gambar utama sempat hitam, lalu slide muncul/fade masuk.
- Hover nama proyek: slide utama berganti.
- Carousel: slide yang berbeda tampil pada load kedua ("AJAX" pada load pertama, "Coaltown Coffee" pada load kedua) — pergantian ini bukan gerakan yang teramati di layar.
- Klik "AFC AJAX": berpindah ke tampilan grid thumbnail tanpa transisi yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade — slide utama muncul/fade masuk setelah interval hitam | Load, slide utama | TERVERIFIKASI | 0.15s ease-in-out (slide-item opacity); video 0.4s |
| 2 | Hover ganti slide — slide utama berganti saat hover nama proyek | Hover, strip proyek bawah | TERVERIFIKASI | 0.15s ease-in-out |
| 3 | Carousel — slide berbeda tampil tiap load ("AJAX" lalu "Coaltown Coffee") | Load, slide utama | BELUM TERAMATI (slide beda di load kedua bukan gerakan teramati) | tidak tercatat |
| 4 | Klik ke grid view — pindah ke tampilan grid thumbnail | Klik "AFC AJAX", homepage | BELUM TERAMATI (tanpa transisi teramati) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header ("SmörgåCinder Press 57" / "Work" / "Info") — slide layar penuh ("AJAX" pada load pertama) — strip proyek bawah. Klik "AFC AJAX": tampilan grid index proyek ("SmörgåCinder Press 57" / "Back" / "Info" — grid thumbnail — strip proyek bawah yang sama). "Back" kembali ke homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Hanya 3 slide yang teramati detailnya: "AJAX", "The Canton Cutler", dan "Coaltown Coffee". Slide untuk 11 proyek lain di strip bawah belum teramati detailnya — di build, slide-slide itu tampil sebagai placeholder berlabel nama proyek, tanpa gambar yang dikarang.
- Teks panel Info tidak teramati — tidak dibangun, hanya dicatat di §12.
- Entri terakhir strip bawah terpotong dan tidak dikutip — tidak dilengkapi.
- Nilai terminal-only TIDAK dipakai di §8A: interval autoplay 3 detik per slide dan pop-in thumbnail grid 0.5 detik terukur di CSS, tetapi gerakannya tidak terverifikasi observasi browser — karena itu §8A baris 3 dan 4 tetap "tidak tercatat", dan build tidak memakai timer autoplay maupun animasi pop-in.
- Hanya 2 dari 4 animasi yang Terverifikasi; 2 lainnya tampil statis di build.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks panel Info tidak terlihat di tangkapan layar mana pun — isinya tidak diketahui.
- Entri terakhir strip proyek bawah di ujung kanan terpotong dan tidak dikutip.
- Tidak ada cookie notice yang terlihat di situs ini selama observasi.
- Situs dibangun dengan Astro; slideshow memakai atribut data-slide-duration="3" dan data-autoplay="true" di HTML (interval autoplay 3 detik per slide terukur di terminal, tetapi pergantian otomatisnya bukan gerakan yang terverifikasi di layar).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cinderpress57.example — dicek terminal 28 Nov 2026 — HTTP 200 — homepage 175.996 byte (Astro).
- CSS berhasil didownload: 1 file (41.647 byte) — `_astro/ProjectIndex.XkC5dNO9.css`. Plus 1 blok `<style>` inline 525 karakter. JS: `BasicSlideshow…DobbRQ96.js` (14.822 byte — slideshow utama), `ProjectIndex…BqzrkW24.js` (10.034 byte — grid index), `hello.js` (3.751 byte, analytics).
- Durasi terukur (transition/animation): slide-item `transition: opacity .15s ease-in-out`; video `transition: opacity .4s var(--ease-fade-in)`; video-still `transition: opacity .3s var(--ease-fade-in) .4s` (delay .4s); autoplay `data-slide-duration="3"` + `data-autoplay="true"` → 3000ms per slide, progress bar `transition: width 3000ms linear`; grid thumbnail `animation: slight-pop-in .5s var(--ease-fade-in) backwards` (stagger via `--reveal-delay`, nilai per item tidak tercatat); site-header `transition: opacity .5s cubic-bezier(.4,0,.2,1)`; header-panels `transition: grid-template-rows .3s var(--panel-ease) .2s`; header-panel konten `transition: opacity .4s var(--panel-ease), filter .4s var(--panel-ease)` (blur 12px → 0); panel project-info `transition: opacity .3s var(--panel-ease) .5s`; scroll hint `animation: hint-nudge 1.8s ease-in-out infinite`; spinner `animation: 1s linear infinite spin`. Variabel panel: `--panel-height-duration: .3s`, `--panel-content-duration: .4s`, `--panel-close-height-delay: .2s`, `--panel-close-total: .5s`.
- Easing: `cubic-bezier(.4, 0, .2, 1)`; `--panel-ease: cubic-bezier(.17, .61, 0, .88)`; `--ease-fade-in: cubic-bezier(.11, .5, .23, .68)`; `cubic-bezier(0, 0, .2, 1)`.
- Keyframes (3): hint-nudge (translate ±4px), slight-pop-in (opacity 0 + scale .9 → 1), spin (rotate 360deg).
- Nama font: Akkurat (`--font-akkurat: Akkurat-185397a905142ed4, "Akkurat-185397a905142ed4 fallback: Arial", sans-serif`); mono stack ui-monospace/SFMono-Regular/Menlo/Monaco/Consolas/Liberation Mono/Courier New. Tidak ada `@font-face` di file CSS ini.
- Ukuran teks: `--base-font-size: 12px`; `--text-sm: .875rem`; `--text-lg: 1.125rem`; `h1–h6 { font-size: inherit }`. Tidak ada `<h1>` di HTML homepage — ukuran H1 tidak tercatat.
- Token warna (hex — hanya 3 di seluruh file): #000 5×, #fff 2×, #f2f0eb 1× (abu krem, kemungkinan latar thumbnail/index). Variabel warna lain memakai oklch() dan rgb() — tidak dikonversi ke hex.
- Breakpoint: media query modern `width>=`: 48rem 3×, 40rem 2×, 64rem 2×, 80rem 1×, 96rem 1×; plus `(hover:hover)` 8×, `(orientation:portrait)` 7×, `(orientation:landscape)` 4×, `(prefers-reduced-motion:reduce)` 4×.
- Radius: 0 2×, 50% 1×, 100% 1×. Praktis tanpa radius (desain kotak).
- Container/grid: `.container { width:100% }`, max-width per breakpoint 40rem / 48rem / 64rem / 80rem / 96rem; `site-header .header-panels` display grid (0fr → 1fr); `.panel-services` 2 kolom; `project-gallery .gallery-slide` grid + scroll-snap; `project-info .pi-body` grid (0fr → 1fr); `basic-slideshow .video-wrapper` grid.
- Cross-check string: "Coaltown Coffee" — KETEMU (1× di HTML homepage).
- Catatan: durasi .15s (load fade + hover ganti slide) dan .4s (video) dipakai di §8A karena gerakannya terverifikasi observasi browser. Interval autoplay 3s/slide dan pop-in grid .5s TIDAK dipasangkan ke §8A — gerakan tidak terverifikasi — sehingga §8A baris 3 dan 4 tetap "tidak tercatat".
- Status: TERINSPEKSI.
