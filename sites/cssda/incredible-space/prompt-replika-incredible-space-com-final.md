# Prompt Replika 1:1 — Primer Lab Co Space — https://primerlabco.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal yang tidak pernah tampil (Time /spatial-reveries/) didokumentasikan di §9 dan §12, TIDAK dibangun — loader-nya pun tidak dibangun.

# Spesifikasi Replika 1:1 — Primer Lab Co Space — https://primerlabco.example

Gabungan No. 597 (DPS batch 80, CSSDA; DPS #397). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2× (termasuk 1× reload), di-scroll penuh atas–bawah, hover 2× pada panel, satu halaman kedua dibuka (Time /spatial-reveries/, tidak pernah tampil). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Primer Lab Co
- URL: https://primerlabco.example
- Jenis: situs satu layar (single-screen) dengan tujuh panel lengkung; halaman kedua Time tidak pernah tampil (PARTIAL).
- Bahasa: Inggris (teks loader halaman kedua memakai aksara Tionghoa).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu layar homepage — scroll atas-bawah tidak menghasilkan gerakan.
- Header/judul, tujuh panel lengkung, area caption di bawah panel, baris footer.
- Urutan halaman: judul — baris atas — tujuh panel — area caption — footer.

## 3. Warna

- Latar biru navy sangat gelap / hitam, teks krem pucat keemasan, garis-garis tipis emas.
- Dial jam samar dengan angka Romawi sebagai dekorasi latar.
- Panel bersinar dengan warnanya sendiri saat di-hover (kuning hangat untuk Time, biru pucat untuk Cause, teal untuk Gravity, ungu untuk Perception).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul memakai huruf serif kapital yang elegan dengan spasi lebar.
- Label memakai huruf sans-serif kapital kecil dengan spasi.
- Caption memakai huruf serif kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar penuh; tujuh panel lengkung berjajar dalam satu baris.
- Area caption berada di bawah deret panel.
- Baris footer di bawah halaman.

## 6. Komponen

- Judul: "Primer Lab Co Space".
- Baris atas: "ARCHITECTURE · TIME · IMPOSSIBILITY".
- Tujuh panel lengkung: "I Time 10", "II Cause 20", "III Gravity 11", "IV Perception 12", "V Scale 19", "VI Form 21", "VII Paths 25".
- Dial jam samar dengan angka Romawi (dekorasi statis).
- Area caption di bawah panel (muncul saat hover).
- Footer: "2026 ©DESIGN/CODE BY VINCE".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Primer Lab Co Space"
- "ARCHITECTURE · TIME · IMPOSSIBILITY"
- Panel: "I Time 10", "II Cause 20", "III Gravity 11", "IV Perception 12", "V Scale 19", "VI Form 21", "VII Paths 25"
- Caption hover Time: "I · TIME · 10 SPACES", "Shadows arrive before the light; the pendulum swings back toward where it came from."
- Caption hover Cause: "II · CAUSE · 20 SPACES", "A bell is struck close at hand; a distant star answers with light."
- Caption hover Gravity: "III · GRAVITY · 11 SPACES", "Rain falls toward the sky, a street curls overhead; any wall may yet become the floor."
- Caption hover Perception: "IV · PERCEPTION · 12 SPACES", "An unseen bridge holds your weight; a road in plain sight may lead nowhere."
- Footer: "2026 ©DESIGN/CODE BY VINCE"

## 8. Animasi

- Load/reload: seluruh halaman fade in dari hitam, memakan beberapa detik.
- Hover satu panel: panel terang/bersinar dan caption-nya fade in di bawah.
- Hover: caption berganti mengikuti panel yang di-hover.
- Load halaman kedua: loader progress line, tidak pernah selesai.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat" kecuali yang diisi dari inspeksi terminal di §8A.

### 8A. Tabel per-animasi

1. Load/reload — seluruh halaman — fade in dari hitam, beberapa detik — Terverifikasi — title-in 1.3 detik cubic-bezier(.33,1,.68,1) delay 1.3 detik; dial fade-in 0.9 detik ease-out; door-rise 0.8 detik — load fade tertangkap dua state.
2. Hover — satu panel — panel terang/bersinar + caption fade in di bawah — Terverifikasi — border-color 0.4 detik, box-shadow 0.5 detik; door-light opacity 0.5 detik; caption rise 0.7 detik cubic-bezier(.2,0,.2,1) — panel bersinar dan caption fade in.
3. Hover — area caption — caption berganti per panel yang di-hover — BELUM — tidak tercatat — swap instan, bukan gerakan terverifikasi.
4. Load — halaman kedua (/spatial-reveries/) — loader progress line, tidak pernah selesai — BELUM — tidak tercatat — loading indicator, konten tidak pernah muncul.

Terverifikasi: 2 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Time — https://primerlabco.example — dibuka dengan mengklik panel Time.
- Halaman kedua TIDAK PERNAH tampil (PARTIAL): selama sekitar 14 detik observasi hanya loader yang terlihat — halaman gelap, segitiga emas, "不可思议空间" dan "I · 时间" dengan garis progress tipis. Isi halaman kedua tidak muncul di screenshot mana pun.
- Loader halaman kedua TIDAK dibangun; isi halaman kedua TIDAK dibangun, hanya didokumentasikan di sini dan di §12.
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Dial jam adalah dekorasi statis, BUKAN jam live — dibangun sebagai dial samar dengan angka Romawi, tanpa tick.
- Caption hover HANYA Time, Cause, Gravity, dan Perception yang teramati — dibangun sebagai hover state (fade-in sesuai §8A baris 2). Caption Scale, Form, dan Paths TIDAK teramati → §12, JANGAN dikarang; hover pada panel V–VII tidak menampilkan caption.
- Warna sinar hover panel V–VII tidak teramati (hanya Time/Cause/Gravity/Perception yang tercatat warnanya) — di build ketiganya memakai sinar emas netral sebagai stand-in, diungkap di sini dan di laporan-beda.
- Pergantian caption antar panel (§8A baris 3, BELUM) dibangun sebagai swap instan tanpa animasi; animasi rise 0.7 detik hanya dipakai untuk kemunculan pertama caption.
- Durasi §8A baris 1 dan 2 adalah nilai TERUKUR dari inspeksi terminal dan dipakai di build (title-in 1.3 detik, dial fade-in 0.9 detik, door-rise 0.8 detik, border-color 0.4 detik, box-shadow 0.5 detik, door-light 0.5 detik, caption rise 0.7 detik). Nilai seal draw 1.01 detik tercatat di section INSPEKSI TERMINAL (bukan di §8A) karena tidak ada elemen seal yang teramati di screenshot, jadi tidak dirender sebagai elemen terpisah di build.
- H1 — KONTRADIKSI: judul yang terlihat di screenshot adalah "Primer Lab Co Space", sedangkan `<h1 id="title">` di HTML berisi "不可思议空间" (dari inspeksi terminal). Keduanya tercatat apa adanya; yang dibangun adalah "Primer Lab Co Space" sesuai observasi screenshot.
- Gambar pohon Natal kecil di tepi kanan panel Paths — tidak ada teks yang terlihat di sampingnya; link-nya tidak teramati → §12, tidak dibangun.
- "Primer Lab Co Space", "ARCHITECTURE", dan caption hover tidak ditemukan di HTML homepage oleh curl (0×) — konten JS-rendered; observasi screenshot berlaku.

## 12. Yang TIDAK direplika / tidak teramati

- Caption hover Scale, Form, dan Paths — tidak teramati, tidak dibangun.
- Teks untuk link gambar pohon Natal — tidak teramati, tidak dibangun.
- Isi halaman kedua Time (/spatial-reveries/) — tidak pernah tampil, tidak dibangun.
- Loader halaman kedua (segitiga emas, "不可思议空间", "I · 时间", garis progress) — loading indicator, tidak dibangun (§8A BELUM).
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 3.312 byte, 1,75 dtk. CSS: `./assets/styles-92d3e2311ff2.css` (17.088 karakter). Inline `<style>`: 0 blok. Script: `./assets/app-84cf771187ed.js`. Catatan: homepage sangat kecil, sebagian besar konten JS-rendered.

- Durasi/easing: `transition` antara lain `color .18s`, `transform .9s cubic-bezier(.6,0,.2,1),opacity .4s`, `border-color .4s,box-shadow .5s`, `opacity .4s/.5s/.6s`, `transform .45s cubic-bezier(.3,0,.2,1)`, `transform .5s cubic-bezier(.3,0,.2,1)`, `transform .9s cubic-bezier(.34,1.36,.5,1),filter .6s`, `--spill .5s`. Animasi: `turn 480s linear infinite` (dial), `rise .7s cubic-bezier(.2,0,.2,1)`, `fade-in .15s linear .15s` (= 0,15 dtk, BUKAN 15 dtk), `draw 1.01s cubic-bezier(.33,1,.68,1) .15s`, `draw .81s cubic-bezier(.45,0,.55,1) .74s`, `seal-glow 2.6s linear .15s`, `title-in 1.3s cubic-bezier(.33,1,.68,1) 1.3s`, `rise .8s cubic-bezier(.2,0,.2,1) 1.55s`, `open-x .9s cubic-bezier(.3,0,.2,1) .35s`, `floor-open 1.2s cubic-bezier(.3,0,.2,1) .45s`, `wind 1.6s cubic-bezier(.16,1,.3,1) .15s`, `draw 1.3s cubic-bezier(.45,0,.25,1) .2s`, `fade-in .9s ease-out .1s`, `fade-in 1s ease-out .45s`, `fade-in .8s ease-out .7s`, `sweep 1.3s linear .8s`, `door-rise .8s cubic-bezier(.2,0,.2,1) calc(.4s + var(--i, 0) * .07s)`, `door-ring .9s ease-out calc(.95s + var(--i, 0) * .15s)`, `door-glow .9s ease-out …`, `door-spill .9s ease-out …`, `sp-nudge 7s ease-in-out 3s infinite`, `sp-beacon 3.2s ease-in-out infinite`, `sp-flake var(--t) linear var(--d) infinite`, `sp-spark 1.8s ease-in-out var(--d) infinite`, `sp-burst 1.1s cubic-bezier(.15,.7,.3,1) .42s`, `sp-chase 1.6s ease-in-out calc(var(--i) * 80ms) infinite`, `sp-rays 6s linear infinite`, `sp-sway 2.2s ease-in-out calc(var(--i) * .15s) infinite`.
- @keyframes (22): `turn`, `rise`, `draw`, `fade-in`, `title-in`, `seal-glow`, `open-x`, `floor-open`, `wind`, `sweep`, `door-rise`, `door-ring`, `door-glow`, `door-spill`, `sp-nudge`, `sp-beacon`, `sp-flake`, `sp-spark`, `sp-burst`, `sp-chase`, `sp-rays`, `sp-sway`.
- Font: `@font-face` `Notes Serif home`; `font-family:"Notes Serif home",Georgia,Songti SC,"Noto Serif CJK SC",serif`; label `11px/1.6 system-ui,sans-serif`.
- Warna (hex terbanyak): `#000`, `#ffd76a`, `#fff8e6`, `#c7a96b` (+ varian alpha `#c7a96b80/#c7a96b50/#c7a96b00/#c7a96b38/#c7a96b22/#c7a96b1c/#c7a96b70/#c7a96bff/#c7a96bc0`), `#ffb84a`, `#fff`, `#0a1014`, `#dedcd0`, `#a3a79f`, `#0f181c`, `#16242a`, `#ffcf8a24`, `#fff1c8`, `#ffd27a`, `#ffe1a0`; tidak ada `rgb()/rgba()` di CSS.
- Breakpoint: `max-width:639px`, `max-width:700px`, `max-width:1023px and min-width:640px`, `max-height:760px and min-width:640px`, plus `prefers-reduced-motion:reduce/no-preference`, `(hover:none) and (pointer:coarse)`.
- Border-radius: `50%` (2×), `999px 999px 0 0` (panel `.door`, lengkung atas), `inherit` (2×).
- Ukuran teks: H1 `clamp(30px,3.1vw,46px)` (mobile `27px`); `.caption-text` `clamp(16px,1.45vw,21px)` (mobile `15px`); label `11px`; `.door-number` `9px`; body lain `13px`, `10px`, `20px`, `clamp(28px,2.7vw,42px)`, `clamp(19px,1.75vw,27px)`.
- Inline style: 0 atribut di HTML.
- H1 / container / grid: H1 `<h1 id="title">` isi `不可思议空间`; `.colonnade` (deret 7 panel, `gap:5px`); `.door{border-radius:999px 999px 0 0}`; `.hero` 1×; tidak ada class `.container`/`.grid` di HTML.
- CATATAN PEMETAAN §8A: (1) Load/reload — halaman fade in dari hitam → Terverifikasi. TERPETAKAN (diisi §8A): `h1{animation:title-in 1.3s cubic-bezier(.33,1,.68,1) 1.3s both}`; `.intro .dial{animation:fade-in .9s ease-out .1s both}`; `.intro .dial-ticks,.intro .dial-dashed{animation:fade-in 1s ease-out .45s both}`; `.intro .dial-marks{animation:fade-in .8s ease-out .7s both}`; `.intro .door{animation:door-rise .8s cubic-bezier(.2,0,.2,1) calc(.4s + var(--i, 0) * .07s) both,door-ring .9s ease-out calc(.95s + var(--i, 0) * .15s) both}`; `#brand .seal-outer{animation:draw 1.01s cubic-bezier(.33,1,.68,1) .15s both}`, `#brand .seal-line{animation:draw .81s cubic-bezier(.45,0,.55,1) .74s both}`, `#brand .seal{animation:seal-glow 2.6s linear .15s backwards}` (catat: `.15s` di sini = 0,15 dtk). (2) Hover panel — panel terang/bersinar + caption fade in → Terverifikasi. TERPETAKAN (diisi §8A): `.door{transition:border-color .4s,box-shadow .5s}`; `.door-light{transition:opacity .5s}` (`.door.is-lit .door-light{opacity:1}`); `.caption .enter{animation:rise .7s cubic-bezier(.2,0,.2,1) both}` (caption masuk). (3) Hover — caption berganti per panel → BELUM (swap instan). KANDIDAT (bukan TERPETAKAN, TIDAK diisi §8A): nilai yang sama `.caption .enter{animation:rise .7s …}` + `.caption-text.enter{animation-delay:80ms}` — itu animasi MASUK caption, bukan durasi pergantian teksnya; pergantian teksnya sendiri JS (isi `.caption-text` kosong di HTML) dan tidak ada durasi terpisah di CSS yang membuktikan swap. (4) Load halaman kedua — loader progress line → BELUM (loading indicator). TIDAK TERPETAKAN: kata `loader`/`progress` 0× di CSS homepage; tidak ada aturan loader/progress line di file ini (CSS halaman kedua `/spatial-reveries/` tidak termasuk tugas homepage ini).
