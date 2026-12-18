# Spesifikasi Replika 1:1 — Maren Lind Plus — https://marenlindplus.example

Gabungan No. 793 (DPS batch 119, Godly). Diobservasi live 29 Nov 2026 ~10:50–11:09 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua Projects, reload 1×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie yang diklik. Status: FULL (§8A 2/4).

## 1. Identitas

- Nama situs: Maren Lind Plus
- URL: https://marenlindplus.example
- Jenis: situs company branding + user experience innovation (portofolio proyek).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner di homepage.

## 2. Struktur

- Halaman hitam, teks putih, navigasi vertikal di kiri atas.
- Urutan: hero — heading kedua — klien — selected projects — footer.
- Halaman kedua Projects (internal, dibangun sebagai view kedua).
- Urutan halaman: hero — klien — selected projects — footer.

## 3. Warna

- Halaman hitam, teks putih.
- Heading kedua: abu-abu pucat.
- Judul proyek: merah muda salmon.
- "Studio" pada "Maren Lind Plus · Selected Projects:": merah muda salmon; sisanya putih.
- Latar hero: gradient abu lembut di atas hitam.
- "Projects" di navigasi halaman Projects: merah muda salmon (aktif).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Hero dan heading: sans-serif putih besar.
- Navigasi: sans-serif kecil putih, tersusun vertikal.
- Judul proyek: merah muda salmon; "See Project →" kecil putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Kiri atas: logo geometris abstrak putih; di bawahnya navigasi vertikal "Home", "Projects", "About", "Careers".
- Hero layar lebar dengan heading besar di atas latar gradient abu.
- Baris logo klien putih dalam satu baris.
- Enam proyek pilihan, masing-masing dengan judul merah muda salmon dan "See Project →" kecil putih di kanan.
- Footer: "See all projects →" besar, textbox email, "© Maren Lind Plus 2026", "Instagram · Twitter".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. Komponen

- Navigasi: "Home", "Projects", "About", "Careers".
- Hero: "Maren Lind Plus is a brand and user experience innovation company" di atas latar gradient abu hitam lembut; saat scroll, heading kedua muncul berwarna abu pucat: "combining intensive technology with formal design expertise."
- "Select Clients:" + baris logo putih: "The New York Times", "Microsoft", "Google", "THE NOBEL PRIZE", "Mount Sinai", "Cartier".
- "Maren Lind Plus · Selected Projects:" + enam proyek dengan "See Project →".
- Footer: "See all projects →" besar, textbox "Email Sign Up →" abu-abu dengan underline, "Sign up for occasional updates" abu-abu kecil (tidak ada yang diketik), "© Maren Lind Plus 2026", "Instagram · Twitter".
- Hover navigasi, judul proyek, "See Project →", "See all projects →", tautan sosial, dan field email tidak menunjukkan perubahan terlihat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "Home", "Projects", "About", "Careers"
- Hero: "Maren Lind Plus is a brand and user experience innovation company"
- Heading kedua: "combining intensive technology with formal design expertise."
- "Select Clients:"
- Baris logo klien: "The New York Times", "Microsoft", "Google", "THE NOBEL PRIZE", "Mount Sinai", "Cartier"
- "Maren Lind Plus · Selected Projects:"
- Enam proyek pilihan (judul + "See Project →"):
  - "New Museum"
  - "Antikythera"
  - "The Nobel Prize + Microsoft"
  - "Mount Sinai"
  - "The New York Times"
  - "The Media Archaeology Lab"
- Footer: "See all projects →", "Email Sign Up →", "Sign up for occasional updates", "© Maren Lind Plus 2026", "Instagram · Twitter"
- Deskripsi gambar proyek (bukan teks di gambar):
  - "New Museum" — torso pahatan tembus pandang warna daging mengkilap di atas biru pucat
  - "Antikythera" — panel arang gelap dengan huruf kecil timbul "antikythera"
  - "The Nobel Prize + Microsoft" — kristal batu abu-abu di atas putih, dengan "THE NOBEL PRIZE" putih besar di atasnya
  - "Mount Sinai" — gedung rumah sakit bata dengan banner "Mount Sinai West" dan "Icahn School of Medicine at Mount Sinai"
  - "The New York Times" — foto udara kehancuran badai dengan penanda segitiga putih kecil
  - "The Media Archaeology Lab" — komputer portabel vintage Radio Shack TRS-80 di atas pink dengan anggrek putih
- Halaman Projects (https://marenlindplus.example) — grid dua kolom, 15 proyek, masing-masing dengan judul, disiplin, dan "Go to project →":
  - "New Museum", "Design, Engineering"
  - "The New York Times", "Design, Engineering"
  - "Antikythera", "Design, Engineering, Production, UX"
  - "Solomon R. Guggenheim Museum", "Design, Engineering"
  - "Mount Sinai", "Design, Engineering, UX"
  - "The Nobel Prize + Microsoft", "Archiving, Design, Engineering"
  - "The Media Archaeology Lab", "Archiving, Design, Engineering, Production"
  - "Light Art Space", "Design, Engineering"
  - "Docent", "Design, Engineering"
  - "Applied XL", "Design, Engineering, Production, UX"
  - "SALT Istanbul", "Design, Engineering, UX"
  - "Center for American Politics and Design", "Design, Engineering, Production, UX"
  - "A/D/O", "Design, Engineering, Production"
  - "WCMA", "Design, Engineering"
  - "Moo", "Design, Engineering"

## 8. Animasi

- Load: background hero fade dari hitam ke gradient abu lembut — Terverifikasi.
- Scroll: heading kedua dan gambar proyek fade/slide in saat masuk viewport — Terverifikasi (fade saja; slide tidak terukur).
- Hover navigasi, judul proyek, "See Project →", link footer: tanpa perubahan — BELUM.
- Gambar The New York Times termuat telat setelah tampil sebagai panel hampir hitam — BELUM (loading).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Hero / background | Background fade hitam → gradient abu | Terverifikasi | fade 0,3 detik, delay 0,3 detik | Section hero fade via varian Ic |
| 2 | Scroll | Heading kedua + gambar proyek | Heading + gambar fade/slide in saat masuk viewport | Terverifikasi | heading/section fade 0,3 detik (delay 0,3 detik); gambar fade 0,5 detik ease | Slide TIDAK terukur (varian slide gM tidak dipakai di homepage) |
| 3 | Hover | Navigasi, judul proyek, "See Project →", link footer | Tanpa perubahan | BELUM | tidak tercatat | Tidak ada perubahan terlihat |
| 4 | Load | Gambar The New York Times | Gambar muat telat setelah panel hampir hitam | BELUM | tidak tercatat | Loading, bukan animasi |

Terverifikasi: 2 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Projects — https://marenlindplus.example
- Isi: lihat §7 (grid 15 proyek). "Projects" di navigasi berwarna merah muda salmon (aktif) dan kontrol ukuran teks "a —●— A" muncul di kanan atas (tidak di-hover).
- Hover "Moo" tidak menunjukkan perubahan.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Projects" / "See all projects →" membuka view Projects; kembali ke homepage dari view Projects).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Kontrol ukuran teks "a —●— A" di halaman Projects tidak di-hover — dibangun sebagai teks statis, tanpa efek hover.
- Heading kedua abu pucat muncul saat scroll — dibangun dengan fade terukur (r2).
- KOREKSI TERMINAL (wajib): varian slide gM (x -100→0, 1 detik) tidak dipakai di homepage — hanya varian fade Ic yang dipakai; "slide" pada r2 TIDAK terukur dan tidak dibangun sebagai gerakan slide.
- KOREKSI TERMINAL: class body-transition (background-color 0,25 detik) 0× di homepage, tidak terpakai.
- §8A 2/4 — fill terminal hanya r1 dan r2 (fade saja). Nilai terminal lain (gambar 0,5 detik saat muat untuk r4) adalah terminal-only, bukan fill.
- TIDAK ADA stand-in durasi lain untuk situs ini: baris BELUM tetap "tidak tercatat".
- Tidak ada yang diketik ke field email; tidak ada banner cookie yang diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Gambar proyek asli tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi gambar dari §7.
- Gerakan slide pada r2: tidak terukur (varian slide tidak dipakai di homepage) — build hanya memakai fade.
- Isi halaman About dan Careers: tidak dibuka (hanya Projects yang dibuka sebagai halaman kedua) — tidak dibangun.
- Durasi/easing baris BELUM (§8A r3, r4): tidak tercatat.
- Tidak ada banner cookie di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 60.497 B (cocok cek silang parent: 60.497 B, "Maren Lind Plus" 2×). Stack: Next.js (Turbopack) + framer-motion + Sanity. 1 file CSS: `/_next/static/css/f8454f1d9018b8ee.css` — 200, 54.065 B. CSS situs juga berupa 2 blok `<style>` inline di homepage (299 + 1.035 karakter; yang pertama hanya `body { background-color:#000000; font-size:60px }` + warna `#cacaca`; yang kedua hanya rasio aspek media styled-components). JS: chunk halaman `pages/index-28e1d4c83a2583f7.js` — 200, 7.861 B; chunk varian motion `117-e75508807a7e41e5.js` — 200, 11.162 B (modul 27730); 5 chunk lain diunduh (696/350/181/51/ddc9e94f) untuk pemeriksaan varian. H1: `<h1>Maren Lind Plus is a brand and user experience innovation company</h1>`; H1 kedua `<h1 class="header-large">combining intensive technology with formal design expertise.</h1>`; H1 ketiga `<h1 style="opacity:1">Maren Lind Plus <span class="font-red">Studio</span> · Selected Projects:</h1>`. Tidak ada cookie banner di homepage.

- Keyframes di CSS utama: hanya `rotation` — `.loading-indicator { animation: rotation 2s linear infinite }` (spinner submit email, bukan animasi homepage).
- Transisi di CSS utama: `.media-source img, .media-source video { transition: opacity .5s ease 0s }` (gambar/video proyek fade saat muat, 0,5 detik); `.body-transition { transition: background-color .25s ease-in-out }` — class `body-transition` 0× di homepage, tidak terpakai di sini; `.Header__nav { transition: opacity .25s ease-in-out; transition-delay: .25s }`; `.Header__nav-hidden, .Header__navbg { transition: opacity .25s ease-in-out, visibility .25s ease-in-out }` (navbg delay .25s); hamburger `top .05s ease-in-out 75ms, transform 75ms ease-in-out` (75 ms). Tidak ada transisi hover pada nav/judul proyek/link di CSS.
- Varian framer-motion (chunk 117, modul 27730) — satu-satunya varian yang dipakai homepage (`Ic`, 9× di chunk halaman): `Ic = { initial: e => ({ opacity: e ? 1 : 0 }), animate: e => ({ opacity: 1, transition: { duration: e ? .25 : .3, delay: e ? .25 : .3 } }), exit: { opacity: e ? 1 : 0, transition: { duration: .25 } } }`. Di chunk halaman tidak ada prop `custom` yang diteruskan ke komponen motion, jadi cabang yang berjalan adalah `duration: .3, delay: .3` — fade opacity 0→1 selama 0,3 detik dengan delay 0,3 detik; exit fade 0,25 detik. Varian `gM` (slide: `initial { opacity:0, x:-100 }`, `animate { x:0, opacity:1, transition: { type:"tween", ease:"easeOut", opacity:{ delay:.3, duration:1 }, x:{ delay:0, duration:1 } } }`) tidak dipakai di homepage (0× di chunk halaman) — jadi tidak ada nilai slide/translate untuk §8A. `layoutTransition`: `layout { delay: t ? .25 : 0, duration: e && !t ? .01 : .45, ease:"easeInOut" }` (tidak terpetakan ke elemen §8A).
- Pemakaian `Ic` di homepage: kedua `<section class="Home__hero" style="opacity:1">` (hero + hero kedua), `<h1>` "Selected Projects:", tiap judul proyek (`motion.a`, `variants:_.Ic`), tiap "See Project →", "See all projects →", artikel riset, dan Footer. Inline `style="opacity:1"` / `style="opacity:0"` di homepage adalah gaya inline framer-motion (state awal/akhir varian).
- Hero: `<section class="Home__hero">` berisi video latar Mux (autoplay, muted, loop) + poster thumbnail (gambar gradient abu) di dalam `.media-source` — "background fade hitam → gradient abu" yang teramati adalah section hero yang fade-in via varian `Ic` di atas; tidak ada elemen gradient CSS terpisah.
- Font: `Lausanne, Helvetica, Geneva, sans-serif` (`@font-face` Lausanne); `.font-red { color: #f77 }` (salmon-pink/merah); `.header-large { font-size: 2.5rem; line-height: .9em; letter-spacing: -.02em }` (3.4375rem ≥768px, 4.6875rem ≥1024px, 6.25rem ≥1440px).
- Warna: `#cacaca` (16×), `#000` (14×), `#727272` (13×), `#6aa6ff`, `#9c71df`, `#333`, `#fff`, `#76d9e6`, `#5bec95`, `#e6d06c`, `#ef3b7d`, `#f77`, `#f9f9f9`, `#1c1c1c`.
- Breakpoint: `640px` (inline styled-components), `768px`, `1024px`, `1440px`, `1920px`.
- Radius: `.625rem` (4×), `50%` (3×), `4.875rem` (3×), `.3em`, `.3125rem`, `6.5rem`, `0`.
- Ukuran teks: `1.125rem` (19×), `1rem` (15×), `2.5rem` (12×), `1.875rem`, `1.5rem`, `2rem`, `3.75rem`, `2.8125rem`, `4.6875rem`, `6.25rem`, `60px` (body inline).
- CATATAN PEMETAAN §8A: r1 load background fade hitam → gradient abu (TERVERIFIKASI) — KANDIDAT FILL. TERPETAKAN: section hero memakai varian `Ic` — opacity 0→1, durasi 0,3 detik, delay 0,3 detik (tanpa `custom`, cabang `.3`/`.3`). Catatan: yang memudar adalah section hero (video + poster gradient); `.body-transition` background-color `.25s` tidak terpakai di homepage. r2 scroll heading + gambar fade/slide in (TERVERIFIKASI) — KANDIDAT FILL (fade saja). TERPETAKAN sebagian: heading/section memakai varian `Ic` yang sama — fade opacity 0→1, 0,3 detik, delay 0,3 detik; gambar proyek memakai `.media-source img/video` — opacity `.5s ease 0s` (0,5 detik). Tidak ada nilai slide/translate di kode homepage (varian slide `gM`, x -100→0 selama 1 detik, tidak dipakai di homepage) — jadi "slide" dari observasi tidak terukur. r3 hover tanpa perubahan (BELUM) — terminal-only, bukan kandidat fill. Tidak ada aturan hover/transisi pada nav, judul proyek, "See Project →", atau link footer di CSS maupun varian motion — konsisten dengan observasi "no visible change". r4 gambar NYT load telat (BELUM) — terminal-only, bukan kandidat fill. Keterlambatan adalah loading; satu-satunya nilai terkait adalah `.media-source` opacity `.5s ease` saat gambar sudah muat — tetap terminal-only karena baris BELUM.
