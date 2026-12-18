# Prompt Replika 1:1 — Note & Type Works LA — https://notetypeworks.example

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

# Spesifikasi Replika 1:1 — Note & Type Works LA — https://notetypeworks.example

Gabungan No. 479 (DPS #279, batch 56, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Menu, anchor dalam halaman, URL sama; Journal juga anchor dalam halaman). Tidak ada form yang diisi, tidak ada login. Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui.

## 1. Identitas

- Nama situs: Note & Type Works
- URL: https://notetypeworks.example
- Jenis: situs restoran/kafe satu halaman dengan anchor Menu dan Journal.
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hampir seluruhnya hitam dengan tekstur grainy dan huruf monospace putih kecil.
- Item navigasi aktif disorot putih biru pucat dengan garis vertikal.
- Tombol aksesibilitas bundar biru di kanan bawah.
- Huruf "Note & Type Works" putih monospace, dieja vertikal di atas foto hero.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Navigasi vertikal di kiri, dieja huruf per huruf: "MENU", "INFO", "JOURNAL".
- Kanan atas: "3578 Hayden Ave Culver City CA 90232".
- "←" dan "→" panah slideshow di tengah ketinggian halaman.
- Tombol aksesibilitas bundar biru di kanan bawah.
- "MENU" dan "JOURNAL" adalah anchor dalam halaman yang sama; klik "MENU" menggulir ke bagian Menu, klik "JOURNAL" menggulir kembali ke hero dan menyorot "JOURNAL".

## 4. Hero

- Foto gelap sebuah mangkuk dengan tangan memegang sendok, dengan "Note & Type Works" dieja vertikal dalam huruf monospace putih di atasnya.
- Pada load, hero hitam dan foto memudar masuk sangat pelan — pada kedua load, tangkapan pertama hanya menunjukkan hitam dan navigasi kiri.
- Tanggal "11 . 27 . 2026" terlihat vertikal di kanan.

## 5. Isi homepage

### 5.1 Spiral Note & Type Works

- Setelah slideshow dimajukan dan halaman di-scroll: spiral layar penuh dari kata "Note & Type Works" yang diulang dalam lingkaran konsentris, memenuhi layar dan menutupi halaman di bawahnya.
- Di bawah spiral: "I II III IV V VI VII VIII IX", "press spacebar", lalu setelah satu kali tekan spasi: "score 10".

### 5.2 Footer

- "DELIVERY | GIFT CARD | SUBSCRIBE | INSTAGRAM | ACCESSIBILITY | STORE".
- Hover atas tautan footer DELIVERY dan STORE tidak menghasilkan perubahan yang terlihat.

## 6. Halaman kedua — Menu (anchor dalam halaman, URL sama)

- Setelah klik MENU: "DINING | TAKE-OUT | DELIVERY", "monday through thursday 8am to 3pm", "friday through sunday 8am to 4pm".
- ""Healthy LA" is our employee-wellness program. A 4 percent charge on each check supports health coverage and other benefits for full-time team members. The program is optional, and the charge will be removed upon customer request. Thank you for supporting our staff."
- "*Subject to change", "STORE", "DELIVERY", dan hidangan "raw oatmeal, soaked in date-almond milk, red currant, vanilla, muesli, skyr", "icelandic seeded rye bread, house-made sour butter, seasonal jam", "beet and hidden rose apple salad,", "smoked rockfish, spun yogurt,".
- Teks Hours/Menu/Contact tidak terlihat di tangkapan layar mana pun sampai anchor MENU diklik.

## 7. Halaman kedua

- Lihat bagian 6: Menu adalah anchor dalam halaman yang sama, bukan halaman baru. Journal juga anchor dalam halaman yang sama.

## 8. Animasi

- Pada load, hero hitam dan foto memudar masuk sangat pelan.
- Panah "← / →" slideshow memajukan gambar hero.
- Pada scroll dan setelah slide dimajukan, kata "Note & Type Works" membentuk spiral besar yang berputar/mengembang, memenuhi layar dan menutupi halaman di bawahnya.
- Menekan spasi, sesuai instruksi di layar ("press spacebar"), mengubah tampilan menjadi "score 10" — ganti teks instan, tanpa gerakan.
- Hover atas tautan footer DELIVERY dan STORE tidak menghasilkan perubahan yang terlihat.
- Tidak ada durasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Slow fade-in — hero photograph fades in very slowly from black on load | Load, hero | Terverifikasi | 1.5 s ease |
| 2 | Slideshow — "← / →" arrows advance the hero images | Click, hero slideshow arrows | Terverifikasi | 0.6 s, easing tidak tercatat |
| 3 | Spiral Note & Type Works — the word "Note & Type Works" forms a large rotating/expanding spiral filling the screen | Scroll / slide change, below hero | Terverifikasi | 5 s (animasi huruf logo, TweenMax, Power0.easeNone); durasi rotasi spiral sendiri tidak tercatat |
| 4 | Spacebar "score 10" — pressing spacebar changes the display to "score 10" | Spacebar press, spiral section | BELUM TERAMATI (ganti teks instan, tanpa gerakan) | tidak tercatat |
| 5 | Hover footer (DELIVERY, STORE) | Hover, footer links | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 3 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: navigasi vertikal kiri ("MENU", "INFO", "JOURNAL") — alamat kanan atas ("3578 Hayden Ave Culver City CA 90232") — hero foto gelap dengan "Note & Type Works" vertikal — panah slideshow "←" "→" — spiral "Note & Type Works" layar penuh ("I II III IV V VI VII VIII IX", "press spacebar", "score 10" setelah spasi) — footer ("DELIVERY | GIFT CARD | SUBSCRIBE | INSTAGRAM | ACCESSIBILITY | STORE"). Klik "MENU" menggulir ke bagian Menu ("DINING | TAKE-OUT | DELIVERY", jam buka, program "Healthy LA", hidangan). Klik "JOURNAL" menggulir kembali ke hero.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Spiral Note & Type Works dibangun (Terverifikasi). Durasi 5 detik di §8A adalah durasi animasi tinggi huruf-huruf logo Note & Type Works di JS (TweenMax, Power0.easeNone); durasi rotasi spiral sebagai nilai tunggal tidak tercatat di terminal. Di build, rotasi spiral memakai 5 detik sebagai stand-in dari durasi animasi huruf logo tersebut — nilai asli diungkap di sini dan di laporan-beda; durasi rotasi spiral sendiri tetap "tidak tercatat" di §8A.
- Interaksi spasi "score 10" dibangun sebagai teks statis setelah tekan spasi (BELUM, tanpa animasi): skor berubah instan dari 0 ke 10, sesuai kode JS (`score += 10`, digit odometer diganti langsung, tanpa durasi transisi).
- Menu/Journal adalah anchor dalam halaman yang sama, bukan halaman terpisah; dibangun sebagai view/anchor dalam satu file.
- Hidangan di bawah fold bagian Menu tidak teramati — lihat bagian 12.
- Foto hero diganti placeholder berlabel; spiral dibangun dari teks "Note & Type Works" berulang.
- Latar hitam situs tidak terkonfirmasi sebagai token hex di CSS yang diunduh (hanya 1× `#000` di seluruh 6 file CSS) — sumbernya inline style/JS, tidak tercatat di CSS; di build latar dipakai hitam seperti yang terlihat di layar.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Hidangan di bawah fold bagian Menu tidak teramati di screenshot mana pun; hanya empat hidangan di bagian 6 yang teramati.
- Bagian Hours dan Contact sebagai screenshot terpisah tidak teramati (teksnya hanya terlihat lewat anchor Menu, seperti dikutip di bagian 6).
- Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui pada situs ini.
- Nilai terminal lain yang tidak dipetakan ke §8A: indikator scroll 0.6s/0.8s opacity; roda jam berputar terus (60 detik/putaran detik, 3600 menit, 43200 jam); intro roda jam 1.8 detik; starburst 0.3 detik per huruf; kedip petunjuk spasi 1 detik infinite; titik peta dan shimmer 3 detik infinite — tidak satu pun teramati gerakannya di browser, jadi tidak masuk §8A.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://notetypeworks.example — dicek terminal 28 Nov 2026 ~02:48–03:00 Makkah, HTTP 200, homepage 112.423 byte. Grav + tema Antimatter. Inline `style="..."` yang relevan: `color:#FFF`, `display: none`, dan SVG mask (`mask: url(#masking)`, `mask:url(#hoursNumbersMask)`, `fill:#0000FF`, `mask: url(#dottedLineMask)`). CSS 6 file, total 144.599 byte: `template.css` 56.496 byte (kustom situs), `foundation.css` 43.813 byte (framework Foundation/MUI), `font-awesome.min.css` 26.711 byte, `nucleus.css` 12.122 byte, `grids-min.css` 3.857 byte, `login.css` 1.400 byte. Bundle JS ikut dibedah: `Note & Type Works.js` 54.224 byte, `hubslider.js` 10.627 byte, `antimatter.js` 802 byte.
- Durasi — CSS kustom (template.css): `.modular-row, .destroyerFooter` — `opacity: 0; transition: opacity 1.5s ease` → **slow fade-in 1,5 detik** (ini §8A "slow fade-in" T). `.landing #scrollDownIndicator` — `transition: opacity 0.8s ease`. `.destroyerFooter .spaceBar.animate` — `animation: spacebar 1s infinite` (kedip tombol "press spacebar"). `animation: mapDot 3s infinite` (titik peta), `animation: shimmer 3s infinite`. `transition: opacity 0.4s ease`, `opacity 0.6s ease`, `all 0.5s ease`, `color 1s ease`, `all 1s ease`, `transform 0.05s linear`, `transform 0.3s`, `margin-left 0.5s ease`. Keyframes kustom: `@keyframes spacebar { 0% {opacity: .7} 50% {opacity: 1} 100% {opacity: .7} }`, `@keyframes shimmer { 0% {opacity: 1} 50% {opacity: .4} 100% {opacity: 1} }`, `@keyframes mapDot { 0% {opacity: .4} 50% {opacity: 1} 100% {opacity: .4} }`. Keyframes framework (bukan kustom situs): `fa-spin` (FontAwesome: `2s infinite linear`, `1s infinite steps(8)`), `shake-7`, `spin-cw-1turn`, `wiggle-7deg` (Foundation; utilitas `animation-duration: 500ms`, `transition-duration: 500ms/750ms/250ms`, `transition-delay: 300ms/700ms`, easing `cubic-bezier(0.485,0.155,0.24,1.245)`, `cubic-bezier(0.485,0.155,0.515,0.845)`, `cubic-bezier(0.76,-0.245,0.24,1.245)`).
- Durasi — JS (Note & Type Works.js, GSAP TweenMax): `logoAnimationTime = 5` (detik) — durasi animasi tinggi huruf-huruf logo Note & Type Works (`TweenMax.to(…".destroyer-d/e1/s/t/r1/o/y/e2/r2"), logoAnimationTime, { height: …, ease: Power0.easeNone })` — ini animasi pembentuk spiral/huruf Note & Type Works. `introAnimationSpeed = 1.8` (detik) — intro roda jam (seconds/minutes/hours circles, `Power2.easeOut`). `starBurstAnimationTime = 0.3` (detik) — huruf starburst muncul satu per satu (`opacity: 1, Power2.easeOut`, step1–step9). Roda jam berputar terus: `.secondsCircle` 60 detik/putaran, `.minutesCircle` 3600 detik, `.hoursCircle` 43200 detik (`repeat: -1`). Indikator scroll: lingkaran 0.6s/0.8s opacity (Power0.easeNone). `.monthWheel` 1.3s, `.dayWheel` 1.1s, `.dotDivider` 0.4s, `.year` 0.8s (Power2.easeOut). `logoContainer` opacity 0.8s; efek hover denyut 0.6s → 1.2s yoyo. Misil 2s, ledakan 0.6s (`SteppedEase.config(10)`).
- Spacebar/score: `var score = 0; function increaseScore() { score += 10; … $($(".odometer")[i]).html(…) }` — tiap tekan spasi +10, digit odometer diganti langsung; **tidak ada durasi transisi untuk perubahan skor di JS** (ganti teks instan). Class `.spaceBar.animate` hanya mengedipkan petunjuk (CSS `spacebar 1s infinite` di atas).
- Spiral: string "spiral" tidak ada di JS/CSS. Spiral Note & Type Works dibentuk animasi huruf logo (5 detik, TweenMax) + keyframes rotasi framework `spin-cw-1turn` (durasi rotasi spiral sebagai nilai tunggal **tidak tercatat**).
- Slideshow (hubslider.js): default `transition: '0.6s'`, `opacityStep: 0.2`, `scaleStep: '0.05'`, `auto: false`, `time: 3` (detik) → pergantian slide 0,6 detik (ini §8A "slideshow klik" T).
- Font: `GT Pressura Mono Regular`, `GT Pressura Mono Bold` — `@font-face` self-hosted (`.eot`/woff di `../fonts/pressura/`), fallback `monospace`. `FontAwesome` 4.4.0.
- Warna token: `#fff` 37×, `#1bb3e9` 12× (biru), `#ffffff` 8×, `#b4dff1` 7×, `#ddd`, `#eee`, `#777777`, `#333`, `#999`, `#f6635e` — sebagian besar token default tema Antimatter/Foundation, bukan palet khusus situs. **Latar hitam situs tidak terkonfirmasi sebagai token hex di CSS yang diunduh** (hanya 1× `#000` di seluruh 6 file) — sumbernya inline style/JS, tidak tercatat di CSS.
- Breakpoint: `max-width: 1280px`, `930px`, `750px`, `640px`; `max-width: 30em / 47.938em / 59.938em`; `min-width: 40em`, `58.125em`; rentang `30.063–47.938em`, `48–59.938em`, `60–74.938em`.
- Radius: `3px` (8×), `100px` (6×), `1000px` (4×), `4px` (2×), `0.1875rem`, `100%`, `50%` (masing-masing 1×).
- Ukuran teks: `h1`: 2.5rem (line-height 1.2, margin-bottom 2.5rem); `.blog-header h1`: 3rem; `.modular .showcase h1`: 4rem → 3rem → 2.5rem di breakpoint; `#error h1`: 5rem. Body/teks lain: 1rem, 2rem, 1.6rem, 1.75rem, 1.2rem, 1.35rem, 1.5rem, 3rem, 3.2rem, 13px/12px/15px/14px.
- H1: `h1–h6`: `font-family: "GT Pressura Mono Regular", monospace; font-weight: 400; letter-spacing: -0px`; `h1`: `font-size: 2.5rem; line-height: 1.2; margin-bottom: 2.5rem; text-align: center; letter-spacing: -3px` (aturan kedua).
- Container / grid: `.container`: `width: 75em; margin: 0 auto` → 60em (≤1280 px) → 48em (≤930 px) → 30em → 100%. `.grid`: flex row.
- Kaitan dengan §8A (Tole 3/5): Slow fade-in T → `opacity 1.5s ease`. Slideshow klik T → hubSlider `transition 0.6s`. Spiral Note & Type Works T → animasi huruf logo 5 detik (TweenMax, Power0.easeNone); durasi rotasi spiral tidak tercatat. Spacebar "score 10" BELUM → skor +10 instan via odometer, tanpa durasi. Hover footer BELUM → tidak ada aturan transisi hover khusus link footer di template.css (yang ada `color 1s ease` / `all 1s ease` konteks umum).
