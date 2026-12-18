# Spesifikasi Replika 1:1 — Iris Lindholm 75 — https://irislindholm75.example

Gabungan No. 780 (DPS batch 116, Landbook; DPS #580). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, halaman kedua dibuka. Observasi PARTIAL. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang terlihat.

## 1. Identitas

- Nama situs: Iris Lindholm 75
- URL: https://irislindholm75.example
- Jenis: studio desain interior / arsitektur — portofolio proyek hunian, ditampilkan sebagai tumpukan foto full-screen.
- Bahasa: Inggris.
- Observasi PARTIAL: homepage lengkap sebagai tumpukan foto, tetapi load pertama tertahan lama di layar loading; beberapa foto muncul dulu sebagai placeholder pucat; foto pertama tanpa judul terlihat; halaman kedua hanya foto tanpa judul.

## 2. Struktur

- Header: titik biru kecil di kiri atas, "Iris Lindholm 75" huruf kapital kecil biru di kanan atas; "Menu" terlihat di dalam lingkaran biru pucat di kiri atas pada tampilan reload.
- Homepage: tumpukan vertikal foto interior full-screen, masing-masing dengan nama proyek berhuruf serif putih besar di kiri bawah.
- Footer: garis biru dengan "©2026", "Instagram" dan "Site Credit".
- Urutan halaman: header — tumpukan foto proyek full-screen (Los Arcos sampai Hudson Farmhouse) — footer biru.

## 3. Warna

- Foto interior full-screen; judul proyek putih; aksen biru pada titik, "Iris Lindholm 75", dan garis footer; layar loading putih pucat dengan huruf "B" biru di dalam outline oval ganda; placeholder foto krem pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama proyek berhuruf serif putih besar di kiri bawah tiap foto; "Iris Lindholm 75" huruf kapital kecil di kanan atas.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas foto: titik biru kiri, "Iris Lindholm 75" kanan.
- Tiap proyek menempati satu layar penuh (foto full-screen) dengan judul di kiri bawah.
- Footer garis biru satu baris di bawah tumpukan foto.

## 6. Komponen

- Header: titik biru kecil, "Iris Lindholm 75", "Menu" (di dalam lingkaran biru pucat pada tampilan reload).
- Tumpukan foto: 10 judul proyek terlihat, masing-masing satu layar penuh.
- Footer: "©2026", "Instagram", "Site Credit".
- Overlay transisi halaman: huruf "B" biru yang memudar di atas foto saat pindah halaman.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header dan footer: "Iris Lindholm 75" / "Menu" (terlihat di dalam lingkaran biru pucat di kiri atas pada tampilan reload) / "©2026" / "Instagram" / "Site Credit"
- Judul proyek yang terlihat di screenshot, sesuai urutan halaman: "Los Arcos" / "Grove Townhouse" / "Lenox House" / "Sea Ranch Lakes" / "Ponte Vedra" / "The Roads" / "Sound Shore" / "John Lord House" / "San Juan" / "Hudson Farmhouse"
- Foto full-screen pertama (ruang tamu berpanel kayu dengan sofa krem dan bunga kuning) tidak ada judul yang terlihat di screenshot-nya.

## 8. Animasi

- Preloader "B" di layar loading putih pucat, sekitar 35 detik menunggu sebelum foto pertama muncul (BELUM — loading indicator).
- Transisi halaman: overlay logo "B" biru memudar di atas foto saat pindah ke Lenox House (Terverifikasi, §8A r2).
- Scroll: halaman menjepret (snap) antar foto proyek full-screen (BELUM — perilaku scroll, bukan animasi berdurasi).
- Foto proyek muncul dulu sebagai placeholder krem pucat, lalu termuat setelah scroll (BELUM).
- Hover: "Menu" dot dan judul "Lenox House" — tidak ada perubahan warna, underline, atau ukuran yang terlihat (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Preloader "B" | Layar loading putih pucat dengan "B" biru di dalam outline oval ganda, memudar saat foto pertama muncul | BELUM | tidak tercatat | Loading indicator; tunggu ~35 detik adalah waktu muat, bukan durasi animasi; nilai terminal hanya terminal-only |
| 2 | Navigasi | Overlay "B" saat pindah halaman | Logo "B" biru memudar di atas foto saat pindah ke Lenox House | Terverifikasi | 0,4 detik | Fade overlay (fill terminal); hilang dalam tunggu 10 detik di observasi adalah waktu muat halaman, bukan durasi fade |
| 3 | Scroll | Tumpukan foto full-screen | Halaman menjepret (snap) antar foto proyek full-screen | BELUM | tidak tercatat | Perilaku scroll, bukan animasi berdurasi; nilai terminal hanya terminal-only |
| 4 | Load/scroll | Foto proyek | Foto muncul dulu sebagai placeholder krem pucat, lalu termuat | BELUM | tidak tercatat | Nilai terminal hanya terminal-only |
| 5 | Hover | "Menu" dot dan judul "Lenox House" | Tidak ada perubahan warna, underline, atau ukuran yang terlihat | BELUM | tidak tercatat | Nilai terminal hanya terminal-only |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Lenox House — https://irislindholm75.example — dibangun sebagai view terpisah di file yang sama.
- Teks kunci yang terlihat (verbatim dari screenshot): setelah diklik, overlay logo "B" biru memudar di atas foto; setelah tunggu 10 detik halaman hanya menampilkan foto ruang tamu Lenox dengan header yang sama ("Iris Lindholm 75" dan titik biru), dan tidak ada teks judul proyek yang terlihat di screenshot atas itu.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Stand-in: preloader TIDAK dibangun (loading indicator, §8A r1 BELUM) — build langsung menampilkan tumpukan foto.
- Stand-in: foto pertama tanpa judul terlihat — build menampilkan foto pertama sebagai placeholder berlabel tanpa judul, seperti teramati.
- Stand-in: scroll snap dicatat di sini — build berupa tumpukan foto full-screen (satu proyek per layar); snap tidak dibangun sebagai perilaku scroll.
- "Aspen Mountain Retreat" TIDAK dikutip dan TIDAK dibangun — judul itu tidak terlihat di screenshot mana pun (posisinya di antara Ponte Vedra dan The Roads hanya dari page data, bukan screenshot-verified).
- Halaman Lenox House hanya foto, tanpa judul — build menampilkan foto Lenox tanpa judul, seperti teramati; overlay "B" memudar 0,4 detik saat pindah ke view Lenox (nilai terukur terminal, §8A r2).
- Foto-foto yang muncul sebagai placeholder krem pucat lalu termuat — build memakai placeholder berlabel krem pucat untuk tiap foto.
- Tidak ada kontradiksi internal yang ditemukan di situs ini.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di screenshot.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Preloader "B" di layar loading — TIDAK dibangun (loading indicator).
- "Aspen Mountain Retreat" — tidak screenshot-verified, tidak dikutip, tidak dibangun.
- Judul foto pertama — tidak ada judul yang terlihat di screenshot, tidak dibangun.
- Judul proyek di halaman Lenox House — tidak ada teks judul yang terlihat di screenshot atas halaman itu, tidak dibangun.
- Scroll snap (§8A r3, BELUM), placeholder foto → load (§8A r4, BELUM), hover (§8A r5, BELUM): durasi tidak tercatat — nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- Tampilan selain desktop — not verified, tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diinspeksi terminal 29 Nov 2026 (curl homepage 1×, user-agent browser). Homepage HTTP 200, 197.394 B ("Iris Lindholm 75" 902×, "Los Arcos" 3×). Stack: Next.js + styled-components. 2 file CSS eksternal: `/_next/static/css/a0f0d9b231d5cf95be00.css` — 200, 436 B (HANYA `@font-face` HelveticaNowDisplay Regular/Bold); `/_next/static/css/86b456db584db1b3dcab.css` — 200, 9.805 B (CSS library Swiper, bukan CSS situs — nilainya bukan nilai terukur homepage). CSS situs berupa 1 blok `<style>` inline styled-components (26.996 karakter). JS: 17 chunk `/_next/static/chunks/*`. H1: logo SVG "Iris Lindholm 75" (tanpa teks H1; `<h1>` berisi link logo + SVG path huruf). Homepage: tumpukan foto full-screen (`HeroHomeBlock` + `Slideshow__Slide`, 8 slide), header dot biru + "Iris Lindholm 75", footer "©2026 / Instagram / Site Credit".

Nilai terukur (persis seperti di file, semua dari blok `<style>` inline homepage kecuali dinyatakan lain):

- Preloader / overlay "B" (§8A r1, r2): `.YccKN` (`Preloader__Wrapper`) — `position:fixed;top:0;right:0;bottom:0;left:0;width:100vw;height:100vh;z-index:10000;background-color:rgba(252,250,247,…)`; **`transition:opacity 0.4s ease-out,visibility 0s`** — preloader menghilang dengan fade 0,4 detik. Di dalamnya `Loader__StyledLoaderSVG` (huruf "B" + 2 cincin oval) dengan animasi cincin 0,8 detik: `.imTtKS #preloader_svg__ring1 { animation:ring1 ease-in-out 0.8s infinite alternate }`, `#preloader_svg__ring2 { animation:ring2 ease-in-out 0.8s infinite alternate }` — cincin ganda logo "B" bergerak 0,8 detik per arah, bergantian tanpa henti; `@keyframes ring1 { 0%/15% { transform:translateX(0) } 80%/100% { transform:translateX(5px) } }`, `ring2` kebalikannya (`translateX(-5px)`). Overlay "B" saat pindah halaman adalah komponen `Preloader__Wrapper` yang sama, ditampilkan ulang saat pergantian route — fade-nya 0,4 detik (tunggu 10 detik di observasi adalah waktu muat halaman Lenox House, bukan durasi fade).
- Tumpukan foto full-screen (§8A r3): 8 slide `Slideshow__Slide` (`.bAIRTF`, `.eoldJV`, `.eoldGO`, `.eoldIH`, `.eoldKE`, `.eoldMx`, `.eoldJq`, `.eoldLj` — z-index 7 s.d. 0): `position:absolute;top:0;left:0;width:100%;height:100%;opacity:0.0001;transition:opacity 0.5s ease-in-out` → slide aktif `opacity:1` — crossfade antar proyek full-screen 0,5 detik. Scroll snap: TIDAK ADA `scroll-snap-type`/`scroll-snap-align` pada stack homepage. Aturan scroll-snap yang ada (`scroll-snap-type:x/y mandatory`, `scroll-snap-align:start`) hanya ada di css2 — CSS library Swiper (css-mode), bukan dipakai stack homepage. Snap antar proyek digerakkan JS (Slideshow), bukan CSS.
- Foto placeholder → load (§8A r4): `BaseImage__Image` (`.jLLYLx`): `opacity:0.001;transition:opacity 0.25s`; state termuat (`.eITPlq`): `opacity:1` — foto fade-in 0,25 detik setelah termuat. Placeholder per gambar: `BaseImage__StyledLoading` (`.bMxgsD`) `background-color:rgba(245,242,237,…)` (beige pucat) + `Loader__Wrapper` di atasnya; `BaseImage__Overlay` (`.cumDHK`) overlay hitam `opacity:0`.
- Hover (§8A r5): tombol dot Menu (`Header__DotButton`, `.bWAzRl`) — hover: `transform:scale(4)` + `.Header__Dot:before { opacity:1; transition:opacity 0.3s 0.15s cubic-bezier(0.445,0.05,0.55,0.95) }` (fade dot 0,3 detik dengan delay 0,15 detik). Link menu (`Menu__Link`: Work/Studio/Press/Contact): `.cWqiQf { transition:opacity 0.25s ease-in-out }`, `:hover { opacity:0.7 }`; link aktif Work (`.bBhrfJ`): `opacity:0.5`, hover `opacity:0.7` (ada aturan hover kedua `opacity:0.5` untuk state aktif). Link umum (`.bDSvUj`): hover `text-decoration-color` dengan `transition:text-decoration-color 0.35s` (hanya di `@media (hover:hover) and (pointer:fine)`).
- Keyframes: `bounce`, `ping`, `pulse`, `ring1`, `ring2`, `spin` (Tailwind + situs). `bounce`/`ping`/`pulse`/`spin` adalah keyframe Tailwind yang tidak dipakai aturan situs (tidak ada `animation:` yang merujuknya di CSS situs).
- Transisi lain (pilihan): `opacity 0.5s ease-in-out` (16×, slide), `opacity 0.25s` (4×, gambar/link), `opacity 0.3s 0.15s cubic-bezier(0.445,0.05,0.55,0.95)` (4×, dot), `opacity 0.25s ease-in-out` (4×), `opacity 0.2s ease-out` (2×), `text-decoration-color 0.2s`/`0.35s` (2× tiap), `background-color 0.25s ease-in-out` (2×), `opacity 0.15s cubic-bezier(0.445,0.05,0.55,0.95)` (2×), `transform 0.25s cubic-bezier(0.445,0.05,0.55,0.95),padding 0s 0.25s,margin 0s 0.25s` (2×), `opacity 0.4s ease-out,visibility 0s` (2×, preloader).
- Font: `HelveticaNowDisplay` (Regular 400 / Bold 700, woff2/woff, `font-display:swap`); judul proyek `font-size:4rem`/`6rem`.
- Warna: biru merek `rgba(11,11,202,…)` (= #0B0BCA, dot + "Iris Lindholm 75"); latar pale `rgba(252,250,247,…)`; placeholder foto `rgba(245,242,237,…)`; `#a1a1aa` (4×).
- Breakpoint (inline): `767.98px`/`768px`, `1023.98px`/`1024px`, `1280px`. css2 (Swiper) tidak punya breakpoint sendiri.
- Radius: `50%` (1×, dot).
- Ukuran teks: `4rem` (2×), `6rem` (2×), `10px` (1×).

Pemetaan §8A (ringkas): r1 BELUM — terminal-only (fade preloader 0,4 detik + cincin 0,8 detik adalah nilai animasi, bukan waktu tunggu 35 detik); r2 Terverifikasi — FILL 0,4 detik (fade overlay); r3 BELUM — terminal-only (tanpa `scroll-snap-type` pada stack; crossfade slide 0,5 detik = durasi ganti slide, bukan snap); r4 BELUM — terminal-only (foto fade-in 0,25 detik di atas placeholder beige); r5 BELUM — terminal-only (dot Menu hover scale 4 + fade 0,3 detik delay 0,15 detik; link menu hover opacity 0,7, transisi 0,25 detik).
