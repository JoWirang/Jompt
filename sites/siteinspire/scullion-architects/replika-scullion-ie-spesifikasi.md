# Spesifikasi Replika 1:1 — Camille Laurent North — https://camillelaurentnorth.example

Gabungan No. 880 (DPS batch 136, SiteInspire; DPS #480). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload) + final reload, scroll penuh atas-bawah, hover 2×, halaman kedua Projects dibuka. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL — §8A 2/5.

## §1 Ringkasan

- Nama situs: Camille Laurent North
- URL: https://camillelaurentnorth.example
- Jenis: studio arsitektur dan interior di Dublin, Irlandia.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada modal/strip cookie yang terlihat.
- Anomali utama: homepage hanya satu viewport — scroll dan tombol End tidak menampilkan konten lebih lanjut; reel bertahan di slide Camille Laurent North yang sama selama sekitar dua menit observasi; disc hover MENU muncul di ronde 1 tapi tidak di ronde 2.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Homepage: hanya "Home Reel Carousel" full-bleed (satu viewport) ditambah teks intro dan tombol "MENU" kanan bawah. Tidak ada konten di bawah reel.
- Panel menu (hitam, dibuka dari MENU): "Discuss Your Project", "PROJECTS", "NEWS", "ABOUT", alamat, telepon, email, "Instagram", "CLOSE", kartu berita "Breaking Ground in Dalkey" / "November 12, 2026".
- Halaman kedua: Projects (https://camillelaurentnorth.example) — header "Projects" dengan tombol "Discuss Your Project", paragraf intro, lalu (setelah scroll) kolase foto proyek dengan label "Vavasour"; "MENU" kanan bawah.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): fotografi warna full-bleed; latar slide merah tua/burgundy dan hijau zaitun; menu dan halaman Projects hitam; huruf putih.
- Tipografi (dalam kata-kata saja, tanpa nama font): sans putih tipis raksasa untuk wordmark Camille Laurent North; sans polos kecil untuk intro dan menu.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini (dan di prompt final).

## §4 Header

- Tidak ada header konvensional di homepage; hanya tombol "MENU" kanan bawah (fixed).
- Di halaman Projects: header "Projects" dengan tombol "Discuss Your Project", "MENU" kanan bawah.
- Hover "MENU" ronde 1: disc gelap muncul di atas label "MENU"; menu tidak terbuka. Ronde 2: tidak ada disc muncul (§8A baris 4, BELUM; §11).

## §5 Hero / Reel

- Reel full-bleed satu viewport ("Home Reel Carousel"), slide berganti otomatis selama idle (§8A baris 1, Terverifikasi — interval 2,5 detik, crossfade 0,8 detik).
- Slide yang teramati:
  - Slide merah tua/burgundy — kiri: wanita di samping pintu kaca fluted dengan panel kayu; kanan: ruang makan dengan bingkai jendela merah dan poster di dalam foto bertuliskan "LEARNING FROM JAPAN".
  - Slide hijau zaitun — kiri: close-up anak tangga batu/beton; kanan: eksterior rumah dengan ekstensi kaca hijau gelap dan ivy.
  - Slide "Camille Laurent North" — kiri: rumah kaca berlapis metal abu; kanan: ekstensi kaca dengan patio; wordmark "Camille Laurent North" membesar hingga hurufnya terpotong di tepi (di final reload).
- Teks intro di atas reel: "Camille Laurent North is an architecture and interiors studio based in Dublin." / "Creative construction shaping memorable spaces."
- Reel bertahan di slide Camille Laurent North ~2 menit selama observasi (§11 — autoplay dijeda saat pointer masuk area carousel).
- Build: reel auto-advance ASLI dengan 3 slide teramati (interval 2,5 detik, crossfade 0,8 detik, dijeda saat pointer masuk area carousel) + §11.

## §6 Section demi section

- Homepage: hanya reel + teks intro + "MENU". Tidak ada section lain — scroll dan tombol End tidak menampilkan apa pun lagi (§11).
- Panel menu (hitam): "Discuss Your Project" / "PROJECTS" / "NEWS" / "ABOUT" / "49/50 Berystede / Leeson Park / Ranelagh / D06 H7E8" / "353 01 557 5212" / "hello@camillelaurentnorth.example" / "Instagram" / "CLOSE" / kartu berita "Breaking Ground in Dalkey" / "November 12, 2026".
- Halaman Projects: "Projects" / "Discuss Your Project" / "A selection of our latest projects. If you would like more detailed information or consultation for your project please reach out." / kolase foto proyek (muncul hanya setelah scroll) dengan label "Vavasour" di atas foto rumah batu; foto-foto lain tanpa label di screenshot itu.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Homepage: "Camille Laurent North" / "Camille Laurent North is an architecture and interiors studio based in Dublin." / "Creative construction shaping memorable spaces." / "MENU" / "LEARNING FROM JAPAN" (poster di dalam foto slide burgundy)
- Panel menu: "Discuss Your Project" / "PROJECTS" / "NEWS" / "ABOUT" / "49/50 Berystede" / "Leeson Park" / "Ranelagh" / "D06 H7E8" / "353 01 557 5212" / "hello@camillelaurentnorth.example" / "Instagram" / "CLOSE" / "Breaking Ground in Dalkey" / "November 12, 2026"
- Halaman kedua Projects: "Projects" / "Discuss Your Project" / "A selection of our latest projects. If you would like more detailed information or consultation for your project please reach out." / "Vavasour" / "MENU"

## §8 Animasi & Interaksi

- Waktu berjalan: reel auto-advance — slide berubah selama idle 12 detik tanpa input — Terverifikasi (interval 2,5 detik, crossfade 0,8 detik).
- Gerakan pointer: disc pucat kecil (custom cursor) berada di posisi pointer di tiga screenshot di tiga posisi berbeda — Terverifikasi (mengikuti pointer instan, fade masuk/keluar 0,2 detik).
- Hover foto reel kanan ronde 2: wordmark "Camille Laurent North" membesar, huruf terpotong di tepi; tetap membesar di tampilan berikutnya tanpa menggerakkan pointer — BELUM (hanya state ukuran statis, tanpa mid-transition).
- Hover MENU: disc gelap muncul ronde 1, tidak terulang ronde 2 — BELUM.
- Klik MENU: panel menu hitam terbuka — BELUM (instant swap).

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu berjalan | Foto reel dan warna latar | Slide berubah (slide olive → slide Camille Laurent North) | Terverifikasi | 2,5 detik (interval 2500 ms); crossfade slide 0,8 detik | Fill terminal: data-duration="2500" + setTimeout advance tiap 2500 ms; crossfade opacity .8s cubic-bezier(.645,.045,.355,1); autoplay dijeda saat pointer masuk area carousel |
| 2 | Gerakan pointer | Disc pucat kecil (custom cursor) | Disc berada di posisi pointer | Terverifikasi | Mengikuti pointer instan (tanpa durasi); fade masuk/keluar 0,2 detik | Fill terminal: .cursor-dot 1em, bulat 100%, putih, mix-blend-mode difference; GSAP set langsung tanpa easing; fade Ct.to opacity duration .2 |
| 3 | Hover | Wordmark Camille Laurent North | Membesar hingga huruf terpotong di tepi | BELUM | tidak tercatat | Hanya state ukuran statis tertangkap; tanpa frame mid-transition; kandidat terminal lemah: .home-logotype memakai clip-path per layer, tanpa transition/transform scale — tidak ada durasi terukur |
| 4 | Hover | Label MENU | Disc gelap muncul di atas label MENU | BELUM | tidak tercatat | Muncul ronde 1, tidak terulang ronde 2; kandidat terminal: tidak ada elemen disc terpisah untuk MENU — disc yang sama (.cursor-dot putih + difference) tampak gelap di atas label putih; tidak ada durasi terpisah |
| 5 | Klik | Panel menu | Panel menu hitam terbuka | BELUM | tidak tercatat | Instant swap teramati; kandidat terminal: .nav-drawer transform translate(100%)→(0), transition transform .5s cubic-bezier(.645,.045,.355,1) — BUKAN fill |

Terverifikasi: 2 animasi. BELUM: 3 animasi.

## §9 Halaman Kedua

- Halaman kedua: Projects, https://camillelaurentnorth.example — internal.
- Yang tertangkap: header "Projects" dengan tombol "Discuss Your Project"; "A selection of our latest projects. If you would like more detailed information or consultation for your project please reach out." Halaman di bawah hitam sampai di-scroll, setelah itu kolase foto proyek tersebar muncul di atas hitam, dengan label "Vavasour" terlihat di atas foto rumah batu; foto-foto lain tanpa label di screenshot itu. "MENU" kanan bawah.
- Build: view Projects dibangun sebagai view dalam file yang sama; kolase foto muncul hanya setelah scroll (§11); label "Vavasour" di atas foto rumah batu; foto lain tanpa label.

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Reel auto-advance ASLI: interval 2,5 detik dan crossfade 0,8 detik adalah FILL terminal (§8A baris 1 Terverifikasi) — dibangun persis. Autoplay dijeda saat pointer masuk area carousel (sesuai terminal) — ini menjelaskan reel bertahan di slide Camille Laurent North ~2 menit selama observasi (pointer kemungkinan berada di atas reel saat itu).
- Custom cursor disc ASLI: disc 1em, bulat 100%, putih, mix-blend-mode difference, mengikuti pointer instan (tanpa easing), fade masuk/keluar 0,2 detik — FILL terminal (§8A baris 2 Terverifikasi). Kursor bawaan dimatikan (cursor none) seperti situs asli.
- Homepage satu viewport, tidak ada konten di bawah reel: scroll dan tombol End tidak menampilkan apa pun lagi. Build homepage hanya reel setinggi satu viewport.
- Slide reel: situs memakai 6 slide (markup carousel), tetapi hanya 3 slide yang teramati di browser (burgundy, olive, Camille Laurent North). Build hanya memakai 3 slide teramati; 3 slide lain TIDAK dikarang.
- Wordmark Camille Laurent North: pembesaran hingga huruf terpotong di tepi hanya tertangkap sebagai state statis (setelah hover foto kanan ronde 2 dan di final reload) — BUKAN animasi yang direplika (§8A baris 3 BELUM). Build menampilkan wordmark raksasa pada slide Camille Laurent North dalam ukuran yang muat, tanpa animasi pembesaran.
- Disc hover MENU tidak konsisten (muncul ronde 1, tidak ronde 2): build tidak menambahkan disc khusus pada hover MENU — disc kursor yang sama tetap mengikuti pointer di atas label MENU (§8A baris 4 BELUM).
- Panel menu hitam dibangun sebagai panel view (muncul instan saat MENU diklik, tanpa animasi geser — §8A baris 5 BELUM; nilai terminal geser 0,5 detik BUKAN fill karena observasi mencatat instant swap).
- Halaman Projects: kolase foto muncul hanya setelah scroll — build menampilkan kolase setelah scroll (muncul instan saat masuk layar, bukan animasi berdurasi). Label "Vavasour" di atas foto rumah batu; foto-foto lain tanpa label, sesuai screenshot.
- Warna latar slide memakai nama warna umum saja (burgundy, olive, dimgray) — warna-warna itu aproksimasi dari tampilan; nilai hex terukur hanya ada di section INSPEKSI TERMINAL.
- Tidak ada stand-in berdurasi di build: kedua animasi yang dibangun memakai nilai FILL terminal (interval 2,5 detik, crossfade 0,8 detik, fade disc 0,2 detik); semua durasi §8A lain "tidak tercatat".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada cookie yang diklik.
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 51.352 B, "Camille Laurent North" 60× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada banner atau strip cookie yang terlihat di homepage, menu, atau halaman Projects; tidak ada teks cookie/privasi muncul di screenshot mana pun.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:40 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 51.352 B. CSS utama `/assets/css/style.css?v=11:37-29.11` (63.946 B, 200); JS `/assets/js/main.min.js?v=11:37-29.11` (185.579 B, 200). File `/assets/js/main.css` (13.786 B) hanya CSS Swiper, tidak relevan. Homepage memakai Alpine.js + htmx + Swup.

- Font (persis): `Founders Grotesk, Helvetica Neue, Helvetica, Arial, sans-serif` (body); `"Victor Serif"` (judul/intro).
- Warna token: `:root{--bg-color:#FFFFFF; --text-color:#000000}`; slide reel `data-bg-color`: `#571b21` (burgundy), `#484732` (olive), `#2121bd` (biru), `#d35a45` (oranye-merah); aksen `#fd4a2a`, `#acc7c9`, `#f4f4f4`, `#1a1a1a`, `#2a2a2a`.
- Breakpoint: 600 / 720 / 767 / 768 / 800 / 1000 / 1024 px.
- Border-radius: `0`, `3px`, `5px`, `7px`, `15px`, `30px`, `50%`, `100%`.
- Ukuran font: `.85em/.85rem`, `.875em`, `.9em`, `1.1rem`, `1.25em`, clamp `17px` / `20px` / `40px` dst.; intro `clamp(20px,15.1460674157px + .6741573034vw,32px)`; label menu `clamp(20px,11.9101123596px + 1.1235955056vw,40px)`.
- H1: `<h1 class="page-label__title t-small">` (halaman Projects; homepage memakai wordmark SVG `.home-logotype`).
- Keyframes: `dot-progress` (width 0%→100%), `gridFadeInTwo` / `gridFadeInThree` (opacity 0→1), `news-clock-blink` (opacity 1→0), `fadeIn`/`fadeOut` (dipakai `.3s cubic-bezier(.645,.045,.355,1)` untuk transisi halaman Swup), `form-error-flash`.
- Easing dominan: `cubic-bezier(.645,.045,.355,1)` di hampir semua transisi (`.2s`–`.8s`).
- Reel: `.home-reel{height:100vh/100dvh; transition:background-color .8s cubic-bezier(.645,.045,.355,1), opacity .5s cubic-bezier(.645,.045,.355,1)}`; `.home-reel__carousel .carousel-slide{transition:opacity .8s cubic-bezier(.645,.045,.355,1)}`; `.home-reel__intro{transition:opacity .7s cubic-bezier(.645,.045,.355,1), transform .7s cubic-bezier(.645,.045,.355,1)}`.
- Menu panel: `.nav-drawer{transform:translate(100%); transition:transform cubic-bezier(.645,.045,.355,1) .5s}` → `.is-open{transform:translate(0)}`; `.menu-toggle` fixed kanan-bawah, `transition:color … .3s`.
- `cursor:none!important` global (semua elemen) — kursor bawaan dimatikan, diganti kursor JS.
- CATATAN PEMETAAN §8A:
  - r1 (reel auto-advance — Terverifikasi): TERPETAKAN. Markup homepage: `<div class="carousel-container home-reel__carousel" data-effect="fade" data-looping="true" data-autoplay="true" data-duration="2500" …>` — 6 slide, **tidak ada `<video>` di dalam slide reel** (4 tag `<video>` di homepage berada di luar reel). JS `main.min.js`, fungsi carousel `ms(e)`: `p=parseInt(e.getAttribute("data-duration"))||2500` → **p = 2500 ms**. Fungsi autoplay `B()`: bila slide tanpa video → `_={timerId:setTimeout(function(){w(),B(!0)},p)}` — advance tiap **2500 ms**. Indikator progres dot: `@keyframes dot-progress{0%{width:0%}to{width:100%}}` dipakai `.carousel-pagination__dot.is-active:after{animation:dot-progress var(--dot-progress-duration, 5s) linear forwards}`; JS `z()` menyetel `--dot-progress-duration` ke `p+"ms"` (= **2500ms**) untuk slide tanpa video. Crossfade antar slide: `opacity .8s cubic-bezier(.645,.045,.355,1)`. Autoplay **dijeda saat pointer masuk area carousel** (`mouseenter`/`focusin` → `D()` = stop; `mouseleave` → lanjut).
  - r2 (disc pucat mouse-follow — Terverifikasi): TERPETAKAN. JS `main.min.js` membuat dua elemen saat init (dinonaktifkan di mobile): **`div.cursor-dot`** — `position:fixed; top:0; left:0; width:1em; height:1em; border-radius:100%; background-color:white; mix-blend-mode:difference; pointer-events:none; z-index:9999; will-change:transform`. Mengikuti pointer **instan** via GSAP `Ct.set(bt,{x:e.clientX,y:e.clientY})` pada `mousemove` (tanpa lerp/delay/easing — set langsung, dipusatkan `xPercent:-50,yPercent:-50`). Fade masuk/keluar `Ct.to(bt,{opacity:0/1,duration:.2})` saat `mouseleave`/`mouseenter`. **`div.custom-cursor`** — label teks kursor: `position:fixed; top:-100px; left:-100px; color:white; padding:.5rem .75rem; font-size:1.65rem; mix-blend-mode:difference; z-index:1000; opacity:0; transition:opacity 0.2s ease; transform:translate(-50%,-50%)`. Muncul (opacity 1) saat hover elemen `[data-cursor-text]`, mengikuti pointer via `left/top` pada `mousemove`; saat itu `cursor-dot` mengecil ke scale 0 (`Ct.to(t,{scale:0,duration:.2,ease:"power2.in"})`). Warna putih + `mix-blend-mode:difference` menjelaskan disc tampak "pucat" di atas foto dan gelap di atas teks putih.
  - r3 (pembesaran wordmark Camille Laurent North — BELUM): kandidat (lemah). `.home-logotype` memakai `clip-path:inset(...)` per layer (`layer--left` / `layer--right` / `layer--both`) — tidak ada `transition`, `transform: scale`, atau animasi ukuran pada wordmark di CSS. Pembesaran yang teramati kemungkinan efek reveal clip-path layer, bukan scale; tidak ada durasi terukur untuk r3.
  - r4 (disc gelap hover MENU — BELUM): kandidat. Tidak ada elemen disc terpisah untuk MENU di CSS/JS. Penjelasan paling cocok: disc yang sama (`.cursor-dot` putih + `difference`) tampak gelap saat berada di atas label MENU putih — bukan elemen kedua. Tidak ada durasi terpisah.
  - r5 (buka panel menu — BELUM): kandidat. `.nav-drawer{transform:translate(100%); transition:transform cubic-bezier(.645,.045,.355,1) .5s}` → `.is-open{transform:translate(0)}` — panel geser **0,5 detik**. Tetap BELUM (instant swap teramati di browser) — BUKAN fill.
