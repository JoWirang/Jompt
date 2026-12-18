# Prompt Replika 1:1 — Type & Grid North — https://typegridnorth.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (panel info, URL sama) didokumentasikan di §9 dan dibangun sebagai second view (overlay).

# Spesifikasi Replika 1:1 — Type & Grid North — https://typegridnorth.example

Gabungan No. 572 (DPS batch 75, OnePageLove; DPS #372). Diobservasi live 28 Nov 2026 ~04:37–04:49 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh, hover 2× pada wordmark dan tombol info, satu halaman kedua dibuka (panel info, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Type & Grid North
- URL: https://typegridnorth.example
- Jenis: situs satu viewport — creative collective; satu tampilan penuh layar + panel info overlay di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu viewport penuh, tanpa scroll.
- Latar putih polos; wordmark "Type & Grid North," (dengan koma) di tengah.
- Tombol info kecil (lingkaran ⓘ / ✕) di kanan atas.
- Beruang hitam kecil berjalan kanan→kiri melintasi layar, melewati wordmark.
- Klik tombol ⓘ membuka panel info di tengah, di URL yang sama.
- Urutan halaman: satu viewport — wordmark mengetik — beruang berjalan — tombol info — panel info (overlay).

## 3. Warna

- Latar putih polos; teks hitam.
- Wordmark hitam, huruf serif elegan.
- Teks panel info hitam, huruf serif.
- Beruang hitam.
- Tombol info hitam (lingkaran kecil dengan ⓘ / ✕).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark memakai huruf serif elegan, besar, di tengah layar.
- Teks panel info memakai huruf serif kecil.
- "Founded by Jony Ive with Marc Newson." — "Jony Ive" miring dan berupa tautan.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu viewport penuh (100vw × 100vh); halaman tidak scroll.
- Wordmark terpusat di tengah layar.
- Tombol info di kanan atas.
- Panel info terpusat di tengah layar saat dibuka.
- Tidak ada navigasi, tidak ada footer, tidak ada konten lain.

## 6. Komponen

- Wordmark "Type & Grid North," (dengan koma) — dibangun sebagai teks.
- Garis kursor vertikal yang berkedip di samping huruf yang sedang diketik.
- Beruang hitam kecil yang berjalan kanan→kiri.
- Tombol info (lingkaran ⓘ; berubah jadi ✕ saat panel terbuka).
- Panel info (overlay, URL sama).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Wordmark: "Type & Grid North,"
- "Type & Grid North is a creative collective."
- "architects, artists, engineers, filmmakers, graphic designers, industrial designers, interaction designers, motion designers, musicians, sound designers, type designers, writers"
- "Founded by Jony Ive with Marc Newson." ("Jony Ive" miring, berupa tautan)
- TIDAK ADA headline teks lain — wordmark gambar "Type & Grid North," (dengan koma) dibangun sebagai teks.

## 8. Animasi

- Load: halaman putih kosong, lalu wordmark mengetik huruf per huruf dengan garis kursor vertikal ("Love" → "LoveFro" → "Type & Grid North,"); identik di load ke-2.
- Beruang hitam kecil berjalan kanan→kiri dengan kaki melangkah, lewat di atas wordmark (posisi berubah antar view: tepi kanan → ~85% → ~78% → ~66% lebar layar).
- Tombol info fade in di kanan atas setelah mengetik selesai.
- Panel info: baris-baris fade in dari abu pucat ke hitam, atas→bawah, saat dibuka.
- Hover wordmark + tombol info 2×: tidak ada perubahan.
- Scroll: halaman tidak scroll; satu viewport.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — wordmark mengetik huruf per huruf + garis kursor vertikal | Terverifikasi | ≈1,9 detik (frames 0–1900 ms) + delay awal 2,5 detik; kursor blink 1 detik | "Love" → "LoveFro" → "Type & Grid North,"; identik di load ke-2 |
| 2 | Beruang hitam berjalan kanan→kiri dengan kaki melangkah | Terverifikasi | delay mulai 3,5 detik (comma3) / ≈2,67 detik (comma2); durasi penyeberangan TIDAK tercatat; mengulang tiap 60 detik | Beruang lewat di atas wordmark; posisi berubah antar view (tepi kanan → ~85% → ~78% → ~66%) |
| 3 | Tombol info fade in kanan-atas setelah mengetik selesai | Terverifikasi | tidak tercatat | Muncul setelah mengetik selesai |
| 4 | Panel info — baris fade in abu pucat→hitam, atas→bawah, saat dibuka | Terverifikasi | tidak tercatat | Baris fade in atas→bawah saat panel dibuka |
| 5 | Hover wordmark + tombol info | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan |
| 6 | Scroll — halaman tidak scroll | BELUM TERAMATI | tidak tercatat | Satu viewport penuh, tanpa scroll |

Terverifikasi: 4 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Panel info — URL sama (second view / overlay, bukan navigasi): dibuka dengan mengklik tombol ⓘ di kanan atas; tombol berubah jadi ✕ untuk menutup.
- Isi panel: "Type & Grid North is a creative collective."; daftar "architects, artists, engineers, filmmakers, graphic designers, industrial designers, interaction designers, motion designers, musicians, sound designers, type designers, writers"; "Founded by Jony Ive with Marc Newson." ("Jony Ive" miring, berupa tautan).
- Tautan "Jony Ive" dibangun sebagai teks dengan tautan mati (data-dead).
- Panel info ini dibangun di build sebagai second view (overlay).
- Tidak ada halaman/konten lain.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA headline teks — wordmark gambar "Type & Grid North," (dengan koma) dibangun sebagai teks.
- Satu viewport penuh, tanpa scroll (`body { overflow: hidden }` di CSS situs — konsisten dengan observasi).
- Animasi ketik dibangun dengan JS nyata di build (huruf per huruf + kursor berkedip), memakai jadwal frame terukur: frames 0–1900 ms + delay awal 2,5 detik; kursor blink 1 detik.
- Beruang berjalan dibangun di build sebagai siluet hitam (bentuk CSS, bukan gambar asli) yang bergerak kanan→kiri; mulai 3,5 detik setelah animasi koma (comma3) dan mengulang tiap 60 detik — keduanya terukur. Durasi penyeberangan beruang TIDAK tercatat, jadi kecepatan jalan di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs.
- Fade-in tombol info dan fade-in baris panel info di build memakai durasi stand-in — durasi asli "tidak tercatat" di §8A; nilai di build diungkap di sini dan di laporan-beda, bukan nilai terukur situs.
- `bearDelay` adalah delay mulai jalan, BUKAN durasi penyeberangan — jangan dibaca sebagai durasi jalan.
- `info-button { transition: scale .2s }` di CSS situs adalah scale, bukan fade — tidak dipetakan ke §8A baris 3.
- `a.nav-link { transition: color .5s ease-out }` di CSS situs adalah warna link di dalam panel, bukan fade baris — tidak dipetakan ke §8A baris 4.
- `fadeSpring` panel info tidak punya nilai detik yang terpetakan — baris 4 tetap "tidak tercatat".

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada halaman/konten lain di luar satu viewport dan panel info — tidak ada yang dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 16.732 byte. CSS berhasil diunduh: 2 file — `/assets/main-D-Rvg7Ti.css` (1.576 byte) + `/assets/start-CoP_39B5.css` (1.912 byte, dimuat dinamis oleh app JS). Plus 1 blok `<style>` inline besar di HTML (variabel + font + transisi link). Tambahan yang ikut dibedah (bukan CSS): `/assets/main-Co6HmQlW.js` (2.397 byte, loader Vite) + `/assets/start-CmwIa23E.js` (286.775 byte, app + Lottie + motion lib — sumber nilai ketik/beruang di bawah). Inline style di HTML: 0.

- Keyframes (CSS): `@keyframes blink { 0%,40% {opacity:0} 49%,to {opacity:1} }`, dipakai `.blink { animation: blink 1s infinite }` (main.css, `#wordmark-animation .blink`) — kursor ketik berkedip 1 detik, infinite.
- Durasi/easing (CSS):
  - `info-button { transition: scale .2s }` (start.css) — hanya scale, bukan opacity.
  - `a.nav-link { transition: color .5s ease-out, z-index .5s ease-out }` (inline `<style>`); hover/focus `color: rgba(0,0,0,.5)`.
  - Tidak ada `transition`/`animation` lain di kedua file CSS. Tidak ada `cubic-bezier` di CSS.
- Durasi (JS app `start.js`, class `Xf` — wordmark/bear):
  - `cursorAnimationDelay = 2500` (ms, sebelum ketik dimulai); `cursorFrames = [0, 230, 410, 610, 1270, 1490, 1660, 1900]` (ms) — jadwal tampil tiap huruf "Type & Grid North" (8 huruf, huruf terakhir "m" di 1900 ms; total ketik ≈ 1,9 detik). Varian `skipTypeOn`: frames `[0, 50, 100, 150, 200, 250, 300, 350]` + delay 1 ms.
  - Setelah frame terakhir: `commaAnimation.play()`, lalu `bearDelay` detik kemudian `bearShell.startBear()`. `commaAnimationKey = [["comma3.json", (310-100)/60], ["comma2.json", (260-100)/60]]` → bearDelay 3,5 detik (comma3) atau ≈2,67 detik (comma2). Ini DELAY mulai jalan, bukan durasi penyeberangan.
  - `repeatDelay = Rt.repeatDelay.value || 60*1e3` → beruang mengulang 60.000 ms (60 detik) setelah selesai (`bearIsComplete` → `setTimeout(..., this.repeatDelay)`).
  - Info panel: `fadeSpring` + event `INFO_PANEL_FADE_PROGRESS` (progress `W=.6` adalah pembagi progress, BUKAN durasi detik — jangan dipakai sebagai durasi). `p.info span { opacity: 0 }` (inline style) — fade baris dikendalikan spring JS, tanpa nilai detik yang terpetakan.
  - Kecepatan jalan beruang sendiri (langkah/detik, durasi menyeberang layar): tidak tercatat — tidak ditemukan nilai yang terpetakan di `start.js`.
  - `infoGlyph` springs (tombol ⓘ): `glyphTransform { stiffness: 200, damping: 20 }`, `showHide { stiffness: 50, damping: 10 }`; `dragAnimatable.catch { duration: 10, ease: "outElastic(4,2)" }`, `progress { duration: 2e3, ease: "out(30)" }` — nilai internal animasi glyph, bukan fade tombol info.
- Font: `@font-face` LF-Serif (`/fonts/LF-Serif-Roman-Var.woff2`, Roman; `/fonts/LoveFromSerifVar-Italic.woff2`, Italic; `font-display:block`). `--font-family-primary: 'LF-Serif', Times, serif`. Tidak ada font lain.
- Warna token: `--color-primary: #000000`; `--color-background: #fafafa`; `--color-link: rgba(0,0,0,1)`; `--color-link-hover: rgba(0,0,0,.5)`; `--color-link-focus: rgba(0,0,0,.5)`. Print CSS: background `#fff`, warna `#000`.
- Breakpoint: tidak ditemukan di kedua file CSS maupun `<style>` inline.
- Border-radius: tidak ditemukan.
- Ukuran teks: `--io-base-main-font-size: 32px`; `--io-main-font-size: min(32px, calc(5.75 * var(--app-vw)))`; `font-size: var(--font-size)` (bear-shell); `#wordmark-animation #comma-animation` `width/height: 3.26em`; `info-button` `--info-button-size: 35px`, posisi `top: 22px`, `right: 22px`; `--info-panel-width: 90vw`; `--info-text-max-width: 25.5em`.
- H1/container/grid: tidak ada H1 teks (wordmark adalah gambar/teks JS `.wordmark`); tidak ada class `.container`/`.grid` di CSS yang dibedah. Layout: `main` flex column, `100vw × 100vh (100dvh)`; `body { overflow: hidden }` (start.css) — konsisten "satu viewport, tanpa scroll".
- Inline style relevan: tidak ada (0 inline `style=`).
- CATATAN PEMETAAN §8A: (1) Load — wordmark mengetik huruf per huruf + garis kursor vertikal → TERPETAKAN: `cursorFrames [0, 230, 410, 610, 1270, 1490, 1660, 1900] ms` (start.js, class `Xf`), delay awal `cursorAnimationDelay 2500 ms`; kursor berkedip `.blink { animation: blink 1s infinite }` (main.css). Total ketik ≈ 1,9 detik setelah delay 2,5 detik. (2) Beruang hitam berjalan kanan→kiri → TERPETAKAN (sebagai delay mulai, bukan durasi jalan): `bearDelay 3,5 detik` (comma3) / `≈2,67 detik` (comma2) setelah animasi koma; beruang mengulang tiap `repeatDelay 60 detik`. Durasi penyeberangan beruang sendiri tetap tidak tercatat (kecepatan jalan tidak terpetakan). (3) Tombol info fade in kanan-atas setelah mengetik selesai → kandidat, belum dipetakan: hanya `info-button { transition: scale .2s }` yang terukur — itu scale, bukan fade/opacity. Jangan isi §8A dengan 0,2 detik tanpa keputusan koordinator. (4) Panel info — baris fade in abu pucat→hitam, atas→bawah → kandidat, belum dipetakan: `p.info span { opacity: 0 }` + spring `fadeSpring`/`INFO_PANEL_FADE_PROGRESS` tanpa nilai detik; `a.nav-link { transition: color .5s ease-out }` hanya untuk warna link di dalam panel, bukan fade baris. Tetap "tidak tercatat". (5) Hover wordmark + tombol info — tidak ada perubahan → konsisten: tidak ada transisi hover untuk wordmark di CSS (hanya `transition: scale .2s` di tombol info). BELUM, tidak ada yang dipetakan. (6) Scroll — halaman tidak scroll → konsisten: `body { overflow: hidden }`, `main 100dvh`. BELUM.
