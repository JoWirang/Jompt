# Spesifikasi Replika 1:1 — PixelDrift Prime — https://pixeldriftprime.example

Gabungan No. 563 (DPS batch 73, OnePageLove; DPS #363). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll, hover 2×, klik "Start" 2× + klik kado, satu halaman kedua dibuka (pixeldriftprime.example, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie notice yang terlihat di situs ini.

## 1. Identitas

- Nama situs: PixelDrift Prime
- URL: https://pixeldriftprime.example
- Jenis: satu layar start game (game Natal), tanpa nav, tanpa footer, tanpa konten yang bisa di-scroll.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat di situs ini.

## 2. Struktur

- Satu layar penuh game start screen; tidak ada navigasi, tidak ada footer, dan tidak ada konten yang bisa di-scroll.
- Headline dan subtitle di layar; kado biru dengan tangan hijau di kanan bawah.
- Kontrol "Start" ada di halaman tetapi tidak pernah terlihat di screenshot mana pun.
- Urutan halaman: layar loading — intro tarik kado — layar start (game tidak pernah masuk).

## 3. Warna

- Latar biru langit pucat.
- Headline huruf putih membulat yang playful; subtitle serif putih yang tipis.
- Kado biru dengan pita kuning, tangan mitten hijau, dan tali merah di kanan bawah.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline memakai huruf putih membulat yang playful, besar dan miring.
- Subtitle memakai huruf serif putih yang tipis.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar penuh, tanpa scroll.
- Headline dan subtitle di bagian atas layar; kado dan tangan hijau di kanan bawah.

## 6. Komponen

- Loading graphic: kado biru dengan pita kuning di atas persentase live.
- Kado biru dengan pita kuning.
- Tangan mitten hijau dengan tali merah.
- Kontrol "Start" (ada di halaman, tidak pernah terlihat — tidak dibangun).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "Ho Oh No!"
- "PixelDrift Prime has taken all the gifts! Can you get them back?"
- Persentase loading yang terlihat: "51%" pada load pertama dan "100%" pada reload.
- Saat reload, dua tangan mitten hijau pada tali merah terlihat menggantung dari atas layar pada "100%", lalu intro tarik kado yang sama berulang.

## 8. Animasi

- Load: loading graphic berupa kado biru dengan pita kuning di atas persentase live, terlihat pada "51%" di load pertama dan "100%" di reload. Persentase ini adalah indikator loading, bukan counter live.
- Intro drag: tangan hijau menarik kado pelan ke kanan-bawah dengan tali merah, kado miring saat bergerak; setelah lebih dari 20 detik kado masih hanya di tepi kanan dan tidak pernah keluar layar.
- Reload: loading screen + intro berulang (sama dengan load dan intro drag).
- Hover 2× pada tengah halaman dan pada kado: tidak ada perubahan terlihat.
- Scroll ke bawah dan ke atas: halaman tidak bergerak.
- Klik "Start" 2× + klik kado: klik tertutup canvas dan tidak terjadi apa-apa; game tidak masuk.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — loading graphic + persentase live | BELUM TERAMATI | tidak tercatat | Kado biru + pita kuning di atas persentase "51%" lalu "100%"; ini indikator loading, bukan animasi gerak |
| 2 | Intro drag — tangan hijau tarik kado ke kanan-bawah | Terverifikasi | tidak tercatat | Tangan tarik kado pelan dengan tali merah, kado miring; setelah >20 detik masih di tepi kanan, tidak pernah keluar layar |
| 3 | Reload — loading screen + intro berulang | BELUM TERAMATI | tidak tercatat | Sama dengan baris 1 dan 2; dua tangan hijau menggantung dari atas pada "100%" |
| 4 | Hover 2× — tengah halaman dan kado | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat |
| 5 | Scroll — seluruh halaman | BELUM TERAMATI | tidak tercatat | Di-scroll ke bawah dan ke atas; halaman tidak bergerak |
| 6 | Klik "Start" 2× + klik kado | BELUM TERAMATI | tidak tercatat | Klik tertutup canvas, tidak terjadi apa-apa; game tidak masuk |

Terverifikasi: 1 animasi. Belum teramati: 5 animasi.

## 9. Halaman kedua

- pixeldriftprime.example — EKSTERNAL: https://pixeldriftprime.example — didokumentasikan saja, TIDAK dibangun.
- Teks verbatim yang terlihat:
  - "PixelDrift Prime"
  - "WORK" / "SERVICES" / "CULTURE" / "JOURNAL" / "AI" / "CONTACT"
  - "Design & Technology"
  - "CREATIVE PARTNER"
  - "WE CRAFT DIGITAL PRODUCTS AND BRANDS"
- Panel cookie kecil di kanan bawah halaman kedua (lihat §12).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Headline "Ho Oh No!" 0× di HTML mentah dan di main.js — huruf headline adalah teks Lottie/gambar, bukan teks HTML. Di build, headline dibangun sebagai teks dari screenshot (preseden tipografi grafis).
- Persentase loading ("51%" → "100%") adalah indikator loading, bukan counter live; tidak ada counter live lain yang terlihat.
- Kandidat terminal (tidak dipetakan ke §8A): `.LoadProgress` 300ms ease-in + fade .2s adalah indikator loading; `.Intro-lottieAnimation` 1000ms ease-out tidak cocok dengan durasi >20 detik yang teramati; `@keyframes intro-arm-enter` terdefinisi tetapi TIDAK terpakai di CSS mana pun — gerakan tarik kado adalah animasi Lottie (bodymovin), durasinya tidak terukur dari terminal.
- Kado, tangan hijau, dan tali merah di build memakai bentuk CSS (stand-in), bukan animasi Lottie asli.
- `html, body, canvas { overflow: hidden }` di inline style situs asli — halaman tidak bisa di-scroll, konsisten dengan §8A baris 5.
- Tidak ada H1 di HTML mentah situs asli; tidak ada class `.container` / `.grid`.

## 12. Yang TIDAK direplika / tidak teramati

- Tombol "Start" itu sendiri: tidak pernah terlihat di screenshot mana pun — tidak dibangun.
- Game-nya: tidak pernah masuk — tidak dibangun.
- Keadaan suara (sound state): tidak teramati.
- Halaman kedua pixeldriftprime.example (eksternal): didokumentasikan saja di §9, TIDAK dibangun.
- Panel cookie kecil di halaman kedua: "HEJ! WE USE ANALYTIC COOKIES TO MEASURE OUR WEBSITE ACTIVITY. PRIVACY POLICY →" dengan "REJECT" dan "ACCEPT" — tidak diklik, hanya dicatat di sini, TIDAK dibangun.
- Tidak ada cookie notice, pop-up, atau chat widget yang terlihat di situs ini; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 36.626 byte. CSS: 1 file — `styles.css`, HTTP 200, 16.020 byte (135 rule). Inline `<style>` di HTML: 2 blok (972 + 143 karakter) — `html, body, canvas { margin: 0; height: 100%; overflow: hidden }`, `html { background: #B3DBFF; background: linear-gradient(#8FC7F9, #B1DBFF) }`, kursor kustom via data-URI PNG + `blank.cur`, dan pesan `html::after` "Sorry! You need a more modern browser for this experience".

- Durasi / easing / keyframes (dengan selector + konteks):
  - `.LoadProgress.animate-out` — `transition: all 300ms ease-in` (persentase loading mengecil/hilang); `.gameLoaded .LottieLoader, .gameLoaded .LoadProgress` — `display: none`
  - `body.introLoaded:before, body.introLoaded:after, body.introLoaded .LoadProgress, ...` — `transition: opacity ease-out .2s`
  - `canvas` — `transition: opacity 1s ease-in-out`
  - `.Santa-notification.animate` — `animation: cursor-in 1 .4s linear backwards; animation-delay: 500ms`; `.animate.hidden` — `transition: opacity .2s ease-in-out`
  - `.Santa-gameHint` — `transition: opacity .2s ease-in-out`
  - `.Intro` — `transition: opacity .5s ease-out`
  - `.Intro-button:not(.hidden)` — `animation: cursor-in 1 .4s linear backwards`
  - `.Intro-lottieAnimation` — `transition: all 1000ms ease-out`; `.hidden` — `transform: translateX(100%)`
  - `.outro-bg` — `transition: opacity 3s ease-in-out`; `.outro-bg.is-playing:after` — `transition: transform 3s ease-in-out`; `.outro-bg.is-playing .outro-bg-mountains` — `transition: transform 3s ease-in-out`
  - `.is-playing .snowflake` — `animation-name: snowflakes-fall, snowflakes-shake; animation-duration: 10s, 3s; animation-timing-function: linear, ease-in-out; animation-iteration-count: infinite, infinite`; delay per snowflake 0s–8s
  - `.share-icon svg circle, .share-icon svg path` — `transition: fill 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)`
  - `.Logo span, .SoundIcon span` — `transition: opacity 500ms ease-out`; `:hover span` — `animation: cursor-in 1 .4s linear backwards`
  - `@keyframes`: cursor-in (opacity 0→0.9→1, scale 0.3→1.1→0.89→1), notificationIn, notificationOut, intro-arm-enter (`from { transform: translateX(100%) } to { transform: translateX(0%) }`), snowflakes-fall, snowflakes-shake
  - PENTING: `@keyframes intro-arm-enter` terdefinisi tapi tidak dipakai sebagai animation-name di CSS mana pun — gerakan tangan/kado adalah animasi Lottie (bodymovin 5.4.1, `js/main.js`), bukan CSS. Durasi tarikan kado tidak terukur dari CSS/terminal.
  - Durasi lain dalam properti transition/animation: 2s (8× — kebanyakan delay snowflake), 3s (6×), 1s (5×), 4s (5× — delay snowflake), 500ms (2×), 300ms (1×), 1000ms (1×), 10s (1×), 0.1s (1×).
- Font: 'Aften Screen' (2×), 'Aften Screen SC' (2×), 'AlmaMono-Regular' (2× + 1×).
- Warna token (hex): #fff (6×), #F3F9FE, #9ED1FF (2×), #D64041 (merah tombol Start), #FF5354, #B2DBFF, #95CAFA, #F5FAFF, #f2f2f2; gradient inline `linear-gradient(#8FC7F9, #B1DBFF)` + background #B3DBFF; gradient outro `linear-gradient(0deg, #B2DBFF 38%, #95CAFA 100%)`.
- Breakpoint: min-width 700px + min-height 415px; max-width 370px; orientation landscape (+ max-width 812px); min-width 640, 750, 1000px.
- Border-radius: 5px (2×), 4px (1×), 50% (1×).
- Ukuran teks: `.LoadProgress` 48px; `.Intro-text` 30px (24px ≤370px); `.outro-text` 40px / 48px (≥750px) / 60px (≥1000px); `.outro-msg` 72px; `.outro-greeting` 42px; `.Santa-notificationText` 18px (30px ≥700px); `.Intro-button` 20px; `.Santa-gameHintText` 14px.
- Class H1 / container / grid: TIDAK ADA `<h1>` di HTML mentah (headline "Ho Oh No!" = huruf grafis/Lottie). TIDAK ADA class `.container` / `.grid`. Inline style: `position: fixed; bottom: 1rem; right: 1rem` (1×, elemen pojok kanan bawah).
- Inline style relevan: `html, body, canvas { overflow: hidden }` — halaman tidak bisa di-scroll (konsisten §8A baris 5).
- CATATAN PEMETAAN §8A: (1) load (loading graphic + persentase live 51%→100%) — TERPETAKAN sebagai indikator, bukan animasi gerak: `.LoadProgress` 48px, `.animate-out` `transition: all 300ms ease-in`, `.gameLoaded .LoadProgress { display: none }`, `body.introLoaded` `transition: opacity ease-out .2s`. (2) intro drag — kandidat, belum dipetakan: `.Intro-lottieAnimation` `transition: all 1000ms ease-out` + `.hidden { transform: translateX(100%) }`; `intro-arm-enter` terdefinisi tapi tidak terpakai; gerakan tarik = animasi Lottie, durasi tidak terukur; 1000ms tidak cocok dengan durasi >20 detik yang teramati — §8A baris 2 tetap "tidak tercatat". (3) reload — sama dengan (1)+(2). (4) hover 2× — tidak ada kandidat: tidak ada transition hover pada `.Intro` / kado di CSS. (5) scroll — TERPETAKAN sebagai bukan animasi: `overflow: hidden`. (6) klik "Start" — kandidat, belum dipetakan: `.Intro-button:not(.hidden)` `animation: cursor-in 1 .4s linear backwards`; tombol Start tidak terlihat di observasi, jadi tidak ada yang bisa dipetakan dengan yakin.
