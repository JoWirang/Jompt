# Prompt Replika 1:1 — Terra & Clay North — https://terraclaynorth.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (overlay Brand IP Designer, URL sama dengan hash) didokumentasikan di §9 dan dibangun sebagai overlay view.

# Spesifikasi Replika 1:1 — Terra & Clay North — https://terraclaynorth.example

Gabungan No. 596 (DPS batch 80, CSSDA; DPS #396). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada nav dan kartu resource, satu halaman kedua dibuka (overlay detail Brand IP Designer, URL sama dengan hash). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Terra & Clay North (Terra & Clay North Design).
- URL: https://terraclaynorth.example
- Jenis: situs portofolio/desain tim Terra & Clay North, satu homepage panjang + overlay detail resource di URL yang sama (hash).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Header nav; hero pixel-mountain; carousel Selected Works; carousel Team Resources; scene gua About; contact/footer.
- Urutan halaman: header — hero — Selected Works — Team Resources — About — contact/footer.

## 3. Warna

- Latar biru terang, putih, hitam, dan kuning vivid.
- Headline memakai huruf kapital blok piksel yang chunky.
- Body kecil memakai huruf sans-serif polos.
- Label kecil memakai huruf monospace.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline utama memakai huruf kapital blok piksel yang chunky.
- Isi memakai huruf sans-serif kecil polos.
- Label memakai huruf monospace kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero memenuhi layar dengan scene pegunungan piksel.
- Section-section bertumpuk vertikal; kartu Works dan Resources tersusun sebagai carousel horizontal.
- Overlay detail resource terbuka di atas halaman yang diredupkan.

## 6. Komponen

- Header: "Terra & Clay North", "WORKS", "RESOURCES", "ABOUT", "MENU".
- Kiri bawah: "OFF".
- Hero: H1 "DESIGN" / "THE WAY FORWARD", copy hero, "CLICK OR HOLD".
- Selected Works: "Terra & Clay North / SELECTED WORKS / 2026", "DESIGN, BROUGHT TO LIGHT", 5 kartu.
- Team Resources: "Terra & Clay North / TEAM RESOURCES / TOOLKIT", "TOOLS, BUILT TO MOVE", 6 kartu.
- About: scene gua piksel hitam dengan karakter kuning kecil dan bendera merah-putih.
- Footer/contact: "The way forward is designed together.", "JOIN US →", "Copyright © 2026 Terra & Clay North Design. All Rights Reserved".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Terra & Clay North", "WORKS", "RESOURCES", "ABOUT", "MENU"
- Kiri bawah: "OFF"
- H1: "DESIGN" / "THE WAY FORWARD"
- Hero copy: "We explore better ways for people to shop and sell on Terra & Clay North."
- "CLICK OR HOLD"
- "Terra & Clay North / SELECTED WORKS / 2026"
- "DESIGN, BROUGHT TO LIGHT"
- Kartu Works: "08 CULTURE We Deliver Culture Tee", "09 PRODUCT AI Assistant", "01 IP Huangzai's Debut Diary", "02 BRAND Campus Gift Box", "03 PROMO Value-Driven Campaigns"
- "Terra & Clay North / TEAM RESOURCES / TOOLKIT"
- "TOOLS, BUILT TO MOVE"
- Kartu Resources: "Accessibility Audit 04 SKILL", "90s Comic Style 05 SKILL", "Brand IP Designer 01 SKILL", "Pixel Motion GIF 02 SKILL", "Motion Handoff 03 TOOL", "Mascot Lab"
- Footer: "The way forward is designed together.", "JOIN US →", "Copyright © 2026 Terra & Clay North Design. All Rights Reserved"
- Overlay Brand IP Designer: "Mascot Lab (Skill of IP Design)", "Brand IP Designer", "Turn a brand position or simple character idea into comparable, generatable commercial IP directions that can grow across applications. Balance recognition, brand fit, and practical potential.", "01 What it can do", "Develop three distinct written IP directions from a short brief, asking once for brand context when essential details are missing.", "Choose, combine, or revise a direction, then generate the selected character.", "Create a professional extension board with one key visual and six expression or pose variations.", "Review an existing IP proposal or derive a reusable style profile from a consistent set of references.", "02 Example use", "Use $ip-designer to design a brand character for an AI assistant aimed at younger users. Show three short directions, then generate the character after I choose one.", "Copy install prompt", "Download Skill ZIP"

## 8. Animasi

- Load: loading screen grid biru terang dengan karakter piksel kuning dan counter persentase ("78%", "42%", "92%", "96%", "54%" terlihat di berbagai load) — indikator loading.
- Load/scroll: "CLICK OR HOLD" terlihat di satu screenshot hero, lalu tidak ada di screenshot hero berikutnya.
- Scroll: section snap/lompat dari hero ke Works ke Resources ke About ke contact.
- Scroll: kartu Works/Resources slide horizontal dan berganti.
- Hover nav (WORKS, MENU) dan kartu resource: tidak ada perubahan warna, underline, atau ukuran yang terlihat di screenshot.
- Klik kartu Brand IP Designer: dialog detail terbuka di atas halaman yang diredupkan, tanpa slide/fade teramati.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat" kecuali yang diisi dari inspeksi terminal di §8A.

### 8A. Tabel per-animasi

1. Load — loader persentase naik (78/42/92/96/54%) — BELUM — tidak tercatat — loading indicator, bukan gerakan terverifikasi.
2. Load/scroll — hero — "CLICK OR HOLD" muncul lalu hilang — BELUM — tidak tercatat — kemunculan, bukan gerakan terverifikasi.
3. Scroll — seluruh section — section snap/lompat hero→Works→Resources→About→contact — BELUM — tidak tercatat — snap instan, bukan gerak teranimasi.
4. Scroll — galeri Works/Resources — kartu slide horizontal + berganti — Terverifikasi — 0.68 detik steps(6), delay 0.36 detik + frame×0.16 detik; filter 0.12 detik, transform 0.18 detik — kartu slide horizontal dan berganti saat scroll.
5. Hover — nav (WORKS, MENU) dan kartu resource — tidak ada perubahan terlihat — BELUM — tidak tercatat — tidak ada perubahan warna, underline, atau ukuran di screenshot.
6. Klik — kartu Brand IP Designer — dialog detail terbuka di atas halaman yang diredupkan — BELUM — tidak tercatat — dialog terbuka tanpa slide/fade teramati.

Terverifikasi: 1 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Overlay detail Brand IP Designer — URL sama dengan hash (overlay view, bukan navigasi): https://terraclaynorth.example — dibuka dengan mengklik kartu "Brand IP Designer".
- Isi overlay: panel kuning "Mascot Lab (Skill of IP Design)" dengan lima karakter, "Brand IP Designer", deskripsi, "01 What it can do" (4 butir), "02 Example use", tombol "Copy install prompt" dan "Download Skill ZIP" (lihat §7 untuk teks lengkap).
- Overlay ini dibangun di build sebagai overlay view (klik kartu Brand IP Designer; tombol-tombol di dalamnya tidak mengarah ke mana pun yang teramati).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Loader persentase naik (§8A BELUM) adalah indikator loading — di build TIDAK direplika sebagai counter live; homepage tampil dalam keadaan sudah dimuat.
- "OFF" kiri bawah (kemungkinan toggle suara/gerak) — dibangun sebagai teks saja; state dan fungsinya tidak diketahui.
- "CLICK OR HOLD" — KONTRADIKSI: teks ini yang terlihat di screenshot hero, sedangkan teks di HTML (`.scene-note`, dari inspeksi terminal) adalah "CLICK THE TERRAIN · HOLD TO FIND A WAY". Keduanya tercatat apa adanya; yang dibangun adalah "CLICK OR HOLD" sesuai observasi screenshot, tampil statis.
- Kartu tengah Works "09 PRODUCT AI Assistant" — gambarnya masih hitam/loading di tampilan itu; di build memakai placeholder berlabel.
- Gambar-gambar kartu dan karakter piksel adalah aset gambar; di build memakai placeholder berlabel "[GAMBAR] ...".
- Durasi §8A baris 4 (0.68 detik steps(6), delay 0.36 detik + frame×0.16 detik; filter 0.12 detik, transform 0.18 detik) adalah nilai TERUKUR dari inspeksi terminal dan dipakai di build untuk animasi masuk kartu galeri.
- Nilai terminal lain TIDAK dipetakan ke §8A dan TIDAK dipakai sebagai durasi build: loader grid 0.72 detik dan loader menghilang 0.18 detik (baris 1, loading indicator); hover nav/kartu 0.16 detik / 0.32 detik / 0.18 detik (baris 5, observasi tidak melihat perubahan).
- "We explore better ways", "Brand IP Designer", "We Deliver Culture Tee", dan "CLICK OR HOLD" tidak ditemukan di HTML homepage oleh curl (0×) — konten JS-rendered; observasi screenshot berlaku.

## 12. Yang TIDAK direplika / tidak teramati

- Copy About — TIDAK teramati (hanya scene gua piksel hitam + karakter kuning + bendera merah-putih); tidak dibangun.
- Judul lengkap kartu Works di luar yang dikutip di §7 — tidak teramati, tidak dibangun.
- Link footer di luar baris copyright — tidak teramati, tidak dibangun.
- Teks HTML `.scene-note` "CLICK THE TERRAIN · HOLD TO FIND A WAY" — hanya ada di data halaman, bukan di screenshot; tidak dibangun.
- Counter persentase loader sebagai counter live — tidak dibangun (loading indicator, §8A BELUM).
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 45.558 byte, 0,63 dtk. CSS: `./styles.css?v=fb12a00b5bec` (164.236 karakter). Inline `<style>`: 0 blok. Script: `./main.js`, `./public-analytics.js`.

- Durasi/easing: dominan pixel/stepped, bukan smooth: `steps(2)`, `steps(3)`, `steps(3,end)`, `steps(4)`, `steps(5)`, `steps(6)`, `steps(6,end)`, `steps(7)`, `steps(7,end)`, `steps(15,end)`; `linear` paling sering; `ease-out` 4×; `ease-in-out` 1× (`torch-flicker 3.2s`); `cubic-bezier(.22,1,.36,1)` 1× (`blink 1.1s`); `cubic-bezier(0,0,.2,1)` 2×. Durasi terukur antara lain: `80ms`, `.12s`, `.16s`, `.18s`, `.22s`, `.24s`, `.32s`, `.36s`, `.62s`, `.68s`, `.72s`, `.76s`, `.78s`, `.82s`, `.9s`, `1.1s`, `1.45s`, `3.2s`, `1ms` (reduced-motion/fallback).
- @keyframes (12): `loader-grid-fall`, `blink`, `torch-flicker`, `cavern-content-in`, `cavern-ignite`, `archive-card-in`, `title-in`, `reveal-opacity`, `summit-nav-in`, `summit-copy-in`, `summit-footer-in`, `chapter-torch-light`.
- Font: `@font-face` hanya `FusionPixelRound`; pemakaian: `FusionPixelRound,ui-monospace,monospace` (21×), `DotGothic16,ui-monospace,monospace` / `DotGothic16,Courier New,monospace`, `Iowan Old Style,Baskerville,Times New Roman,serif` (judul hero), `Helvetica Neue,PingFang SC,Microsoft YaHei,Arial,sans-serif` (body).
- Warna (hex terbanyak): `#fff`, `#faf8ef`, `#050505`, `#ffd51b` (kuning), `#f7f5ed`, `#78aaff`, `#f04432`, `#ff7b19`, `#050d33`, `#2e61e8` (grid loader, di `background-color`), `#f4f2e9`, `#090b14`; rgba antara lain `rgba(255,255,255,.18/.22/.66)`, `rgba(16,44,120,.42)`.
- Breakpoint: `max-width: 760px` (dominan), `min-width: 761px`, `max-width: 1100px`, `min-width: 1100px`, `min-width: 1600px`, `max-width: 420px`, `max-width: 359px`, `max-width: 599px`, `max-width: 900px`, plus `prefers-reduced-motion: reduce`, `(hover: none),(pointer: coarse)`, `(hover: hover) and (pointer: fine)`.
- Border-radius: praktis tidak ada — hanya `border-radius: 0` (1×).
- Ukuran teks: body/label `8px`, `9px`, `10px`, `11px`, `12px`, `13px`, `14px`, `16px`, `18px`, `24px`, `28px`; H1 `.hero-title` `clamp(58px,5.1vw,98px)`; `≤1100px: clamp(54px,7vw,72px)`; mobile `clamp(42px,12vw,56px)`.
- Inline style (14 atribut, semua di HTML): hanya `--frame-i: 0` s.d. `8` (dan `1`–`5` untuk set kedua) — indeks frame kartu galeri, dipakai `animation-delay: calc(.36s + var(--frame-i) * .16s)`. Tidak ada inline style durasi/warna lain.
- H1 / container / grid: H1 `<h1 id="hero-title" class="hero-title">` isi `DESIGN THE WAY FORWARD.`; `.hero{height:148svh}` (138svh di satu media query); `.stage{position:sticky;top:0;height:100svh/100dvh}`; `.gallery-shell{width:min(100%,1420px)}`; tidak ada class `.container` generik di HTML.
- CATATAN PEMETAAN §8A: (1) Load — loader persentase naik → BELUM (loading indicator). Nilai terminal-only, TIDAK dipetakan ke §8A: `animation: loader-grid-fall .72s linear infinite` (grid biru loader, `@keyframes loader-grid-fall{to{transform:translateY(36px)}}`, `background-color:#2e61e8`, grid 9px) dan `.site-loader.is-leaving{transition:opacity .18s steps(4,end)}` (loader menghilang); `.site-loader__progress-fill{width:var(--loader-progress, 0%)}` — persentase dikendalikan variabel JS, TIDAK ada durasi CSS untuk hitungannya. (2) Load/scroll — "CLICK OR HOLD" muncul lalu hilang → BELUM. TIDAK TERPETAKAN. Bukti negatif: teks di HTML adalah `.scene-note` = `CLICK THE TERRAIN · HOLD TO FIND A WAY`; `.scene-note` TIDAK punya `transition`/`animation` di CSS (hanya `opacity:0;visibility:hidden` saat `body.is-cave-transitioning`). Kandidat (BUKAN elemen yang sama, jangan dipakai sebagai durasi baris ini): `.terrain-hint` (teks `HOLD TO MARK A DESTINATION`) dan `.field-cursor` masing-masing `transition:opacity 80ms steps(2)`. (3) Scroll — section snap/lompat → BELUM. TIDAK TERPETAKAN. Bukti negatif: `html{scroll-behavior:auto}` — tidak ada `scroll-snap-type` vertikal / `scroll-behavior:smooth` untuk halaman. Kandidat (salah sumbu): `.gallery{scroll-snap-type:x mandatory;scroll-behavior:smooth}` — itu snap HORIZONTAL galeri kartu, bukan snap vertikal antar-section. (4) Scroll — kartu Works/Resources slide horizontal + berganti → Terverifikasi. TERPETAKAN (diisi §8A): `.gallery{scroll-snap-type:x mandatory;scroll-behavior:smooth;scroll-snap-stop:always}` (`.gallery-frame{scroll-snap-align:center}`); `.cavern.is-lit .gallery-frame{animation:archive-card-in .68s steps(6) forwards;animation-delay:calc(.36s + var(--frame-i) * .16s)}`; `.gallery-frame{transition:filter .12s steps(3),box-shadow .18s steps(3),transform .18s steps(3)}`. (5) Hover nav/kartu — tidak ada perubahan → BELUM. Nilai terminal-only, TIDAK dipetakan ke §8A (observasi tidak melihat perubahan): `.masthead nav a{transition:opacity .16s linear}` (hover `opacity:.9→1`); `.feature-card{transition:transform .32s steps(4),border-color .18s linear}` (hover `transform:translateY(-4px)`); `.gallery-nav{transition:opacity .16s linear}`. (6) Klik Brand IP Designer — dialog detail terbuka → BELUM. TIDAK TERPETAKAN: tidak ada `transition`/`animation` pada selector `.project-detail*` / `.skill-detail*` di CSS (hanya `overflow` pada `.project-detail__scroll` / `.skill-detail__scroll`).
