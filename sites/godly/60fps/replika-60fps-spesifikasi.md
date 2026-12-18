# Spesifikasi Replika — Mateo Cruz Press (#97)

- **URL:** https://mateocruzpress.example
- **JENIS SITUS:** Galeri / direktori animasi UI (galeri animasi iOS, banyak halaman)
- **Tanggal observasi:** Kamis 26 Nov 2026, 10:37–10:42 +03 (observasi visual live Agot; desktop, viewport 1919×998)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), section "Mateo Cruz Press". Tidak ada browser live / fetch situs asli dalam penerapan ini; semua fakta di bawah berasal dari laporan itu.

## §1 IDENTITAS

- **Nama situs:** Mateo Cruz Press
- **URL:** https://mateocruzpress.example
- **Judul halaman homepage:** "Mateo Cruz Press: UI animations from the best iOS apps"
- **Jenis situs:** Galeri / direktori animasi UI — koleksi shot animasi dari aplikasi iOS terbaik, dengan halaman galeri (Shots, Apps, App Sites, Motion, Snippets, Storyboards, Community), halaman PRO (berbayar), MCP, Why, dan Jobs.
- **Tanggal observasi:** Kamis 26 Nov 2026, 10:37–10:42 +03, desktop, viewport 1919×998, tanpa sign-in, pembelian, pengisian/pengiriman form, dan tanpa mengklik tombol cookie.

## §2 PETA SITUS

Banyak halaman. Halaman utama adalah homepage (Shots).

| Halaman | URL asli | File replika |
|---|---|---|
| Shots (homepage) | https://mateocruzpress.example | index.html |
| PRO | https://mateocruzpress.example (https://mateocruzpress.example redirect ke /pro) | pro.html |
| Why (padanan About) | https://mateocruzpress.example | why.html |
| Jobs (padanan Careers) | https://mateocruzpress.example | jobs.html |
| Apps | https://mateocruzpress.example | apps.html |
| App Sites | https://mateocruzpress.example redirect ke https://mateocruzpress.example | appsites.html |
| Motion | https://mateocruzpress.example | motion.html |
| Snippets | https://mateocruzpress.example | snippets.html |
| Storyboards | https://mateocruzpress.example | storyboards.html |
| Community | https://mateocruzpress.example | community.html |
| MCP | https://mateocruzpress.example | mcp.html |
| Wups! (halaman gaya 404) | https://mateocruzpress.example /blog, /contact, /careers (URL tetap, tanpa redirect) | wups.html |

Halaman footer "Glossary", "Mockup", "Privacy", dan "Terms" tidak dibuka saat observasi; di replika tautannya mengarah ke wups.html dan dicatat di §12 sebagai belum terverifikasi. Halaman shot, app, filter, gesture, pattern, effect, element, dan category individual tidak dibuka; tidak direplikasi.

## §3 PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual, bukan nilai dari stylesheet):

- Latar utama halaman terang: putih / putih pucat (perkiraan #FFFFFF / #FAFAF8).
- Teks utama: hitam / abu-abu sangat gelap (perkiraan #111111).
- Teks sekunder: abu-abu (perkiraan #6B7280).
- Watermark raksasa "Mateo Cruz Press": abu-abu sangat pucat (perkiraan #EDEEF0) di halaman terang; abu-abu gelap di halaman Community hitam.
- Label "NEW" di samping "Community": biru (perkiraan #2563EB), teks putih.
- Glow biru lembut blur di area header dekat "Community"/"NEW": biru muda blur (perkiraan #93C5FD, blur lembut).
- Sparkle kuning kecil ✦ di samping H1: kuning (perkiraan #FACC15).
- Halaman Community: tema hitam/gelap — latar hitam (perkiraan #0A0A0A), teks putih.
- Panel placeholder video: abu-abu muda (perkiraan #E5E7EB) dengan teks abu-abu gelap.
- Tombol play melingkar: latar putih / gelap dengan ikon ▶ (perkiraan visual).
- Cookie notice: latar putih dengan garis/bayangan, tombol "Got it" gelap.

## §4 TIPOGRAFI

- Font display / judul: sans-serif grotesque, berat medium–bold (teramati); H1 besar, rata tengah di homepage dan halaman galeri.
- Font isi: sans-serif, berat regular; teks kecil untuk label, judul kartu, dan daftar footer.
- Logo "60": sans-serif tebal, di tengah header.
- Watermark "Mateo Cruz Press": sans-serif sangat besar, berat bold, abu-abu pucat, di atas setiap halaman.
- Ukuran relatif: H1 paling besar; judul kartu dan label filter jauh lebih kecil; teks footer kecil.
- Alignment: hero dan H1 halaman galeri rata tengah; grid kartu rata kiri; footer kolom rata kiri.
- Line-height: tidak tercatat.

## §5 LAYOUT UMUM

- Layout container dengan padding sisi; header satu baris di atas.
- Header: kiri "Shots 2150", "Apps 499", "App Sites 96", "Motion 83", "Snippets 32"; logo "60" di tengah; kanan "Community" (label biru "NEW"), "MCP", "Jobs", "Storyboards 67", tombol "Search Icon".
- Watermark raksasa "Mateo Cruz Press" memenuhi bagian atas setiap halaman, di belakang/di atas konten.
- Hero H1 rata tengah, sparkle kuning kecil ✦ di samping H1 (homepage, PRO, Why, Jobs, Community).
- Carousel filter horizontal di bawah hero (homepage, Apps, Motion, Community) — baris terpotong di tepi kanan, bisa di-scroll horizontal.
- Grid shots: kartu-kartu video player dalam grid; 32 kartu saat load pertama di homepage.
- Footer: 6 kolom (Explore, Gestures, Patterns, Effects, Elements, Categories).
- Cookie notice di kanan bawah setiap halaman.
- Halaman Community memakai tema hitam/gelap, berbeda dengan tema terang halaman lain.
- Radius sudut: kartu dan panel video bersudut membulat kecil–sedang (perkiraan visual); tombol membulat.
- Bayangan: bayangan lembut pada kartu/panel (perkiraan visual).

## §6 URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header/nav
2. Watermark "Mateo Cruz Press"
3. Hero H1 (varian pertama) + sparkle ✦
4. Carousel filter horizontal
5. Grid shots (32 kartu video player, bernomor 2150–2119; kartu "Sponsor" disisipkan setelah shot 2146)
6. "Join 151.8K+ Designers and Engineers following Mateo Cruz Press. Weekly updates. No spam." + elemen "Subscribe"
7. Tombol "Load More"
8. Footer
9. Cookie notice "We use cookies." + tombol "Got it"

### PRO (pro.html)
1. Header/nav
2. Watermark "Mateo Cruz Press"
3. H1 PRO + sparkle ✦, harga "$15/mo or $150/yr", "Subscription per seat"
4. Daftar isi PRO (verbatim, lihat §7)
5. "Mateo Cruz Press is still FREE to explore. PRO unlocks a better experience."
6. "Get PRO" (link https://mateocruzpress.example), "Payments are handled via Payroad."
7. Kotak license key: "You will receive a license key by email after purchase. Enter it below." + textbox "License Key" + tombol "Go PRO" (dalam iframe di situs asli — tidak diisi)
8. "Have questions? Talk to us." — "Talk to us" mailto:hello@mateocruzpress.example
9. Footer + cookie notice

### Why (why.html)
1. Header/nav, watermark, H1 "Why we built Mateo Cruz Press" + sparkle ✦
2. Intro (verbatim, lihat §7) + kutipan Paolo Stamos
3. Footer + cookie notice

### Jobs (jobs.html)
1. Header/nav, watermark, H1 "Work with the best teams who value craft" + sparkle ✦
2. "Post a job. Attract 151.8K+ Designers and Engineers following Mateo Cruz Press." + "Contact us" (mailto:hello@mateocruzpress.example)
3. Kartu pekerjaan (5 perusahaan, lihat §7); setiap kartu menampilkan 3 video player ponsel
4. Footer + cookie notice

### Apps (apps.html)
1. Header/nav, watermark, H1 "Browse iOS apps for motion design inspiration"
2. Carousel kategori
3. Daftar A–Z nama app
4. "Did we miss any interesting apps?" + tombol "? Suggest"
5. Footer + cookie notice

### App Sites (appsites.html)
1. Header/nav, watermark, H1 "Endless collection of delightful details from best interactive sites"
2. 10 video player (096–087)
3. Tombol "Load More"
4. Footer + cookie notice

### Motion (motion.html)
1. Header/nav, watermark, H1 "The best motion design across the internet"
2. 10 video player (083–074)
3. Tombol "Load More"
4. Footer + cookie notice

### Snippets (snippets.html)
1. Header/nav, watermark, H1 "Implement the best interactions out of the box"
2. 4 video player dengan tombol play melingkar
3. Footer + cookie notice

### Storyboards (storyboards.html)
1. Header/nav, watermark, H1 "Storyboards: interactions frame by frame"
2. 5 entri (067–063), masing-masing video player + 4–5 gambar frame + tag
3. "Access all hand crafted storyboards with PRO subscription." + "Unlock with PRO"
4. Footer + cookie notice

### Community (community.html) — tema hitam/gelap
1. Header/nav, watermark "Mateo Cruz Press" abu-abu gelap, H1 "Delightful experiments from the community across the internet" + sparkle ✦
2. 28 video player (0140–0113), tag pills
3. Tombol "Load More"
4. Footer + cookie notice

### MCP (mcp.html)
1. Header/nav, watermark, H1 "Let AI agents learn from the best iOS interactions"
2. Harga MCP "$29/mo" dan "$69/qtr", "per seat"; "MCP is a separate plan. Not included in PRO."
3. Footer + cookie notice

### Wups! (wups.html)
1. Header/nav, watermark
2. Judul "Wups!", teks "Wups, nothing here. Let's get you back to the shots."
3. Footer + cookie notice

## §7 PER SECTION

### Homepage — hero
- H1 BERUBAH antar pengamatan: saat load pertama "Learn motion, by watching the best."; saat kembali ke atas kemudian "Endless collection of delightful details from best-in-class apps" dan tetap begitu setelah 10 detik lagi. Siklus dan durasi tidak tercatat. Replika menampilkan varian pertama ("Learn motion, by watching the best.") dan mencatat rotasi ini di sini.
- Sparkle kuning kecil ✦ di samping H1 — statis di screenshot, animasi tidak tercatat.

### Homepage — carousel filter
- "Watch", "All Filters -> 113", "3D", "AI", "Orchard", "Assistant", "Avatar", "Badge", "Blur", "Bottom Sheet", "Bounce", "Button" … terpotong di tepi kanan. Tidak ada auto-scroll yang teramati.

### Homepage — grid shots
- 32 kartu video-player saat load pertama, bernomor 2150–2119. Masing-masing kartu: logo app + judul. Judul yang teramati (tanpa nomor shot yang terverifikasi untuk masing-masing judul, jadi tidak dipasangkan dengan nomor di replika): "Airstay Gift Feature Intro Card Split Interaction", "Plasmo Feature Onboarding Value Props Swipe Interaction", "DOODL Features Pitch Illustration Swipe Up Animation".
- Kartu "Sponsor" untuk "Mobbix MCP: Design references for AI agents" disisipkan di grid setelah shot 2146.
- Di grid homepage tidak ada overlay play yang terlihat di screenshot (kontrol play ada di struktur halaman).
- Uang di thumbnail (LABELI sebagai contoh di dalam screenshot app, BUKAN harga situs): layar ponsel Plasmo "$2,450.00" dan "$12,825.00".

### Homepage — subscribe
- Setelah kartu pertama: "Join 151.8K+ Designers and Engineers following Mateo Cruz Press. Weekly updates. No spam." dengan elemen "Subscribe" yang bisa diklik (tidak diklik; tidak ada field email yang terlihat di struktur halaman).
- Lalu tombol "Load More", lalu footer.

### Footer (semua halaman)
- Kolom "Explore": PRO, MCP, Mockup, Shots, Apps, App Sites, Motion, Snippets, Community NEW, Jobs, Glossary, Storyboards, Why, Privacy, Terms, plus 7 link ikon tanpa label.
- Kolom "Gestures": Drag, Flick, Flip, Gyroscope, Hold, Long Press, Pan, Pinch, Pull, Scroll, Scrub, Slide, Swipe, Tap, Typing.
- Kolom "Patterns": 3D, AI, Assistant, Card Stack, Carousel, Chat, Delete, Empty State, Error State, Featured, Gallery, Gamification, Get Started, Goal, Idle Animation, Intro, Invite, Loading, Logo, Mascot, New, Onboarding, Pricing, Quick Actions, Reaction, Recap, Reward, Setup, Shared Element, Showcase, Splash, Stats, Streak, Success State, Theme, Timer, Voice, Weather, Workout.
- Kolom "Effects": Blur, Bounce, Color, Confetti, Draw, Fade, Glow, Grow, Morph, Orbit, Parallax, Particles, Pulse, Reveal, Sequence, Shimmer, Show/Hide, Shrink, Skeuomorphic, Sound, Spin, Spring Physics, Stagger, Ticker, Wiggle, Zoom.
- Kolom "Elements": Avatar, Badge, Bottom Sheet, Button, Calendar, Card, Checkmark, Counter, Easter Egg, Graph, Icon, Illustration, Input, Liquid Glass, Map, Menu, Modal, Permissions, Picker, Player, Progress, Search, Segmented Control, Slider, Story, Tabs, Text, Toast, Tooltip, Video, Widget.
- Kolom "Categories": Books, Business, Developer Tools, Education, Entertainment, Finance, Food & Drink, Games, Graphics & Design, Health & Fitness, Lifestyle, Magazines & Newspapers, Music, Navigation, News, Photo & Video, Productivity, Reference, Shopping, Social Networking, Sports, Travel, Utilities, Weather.
- TIDAK ada email, telepon, alamat, atau baris copyright di footer — JANGAN tambahkan copyright.

### PRO
- Judul halaman: "Mateo Cruz Press PRO: the full library of 2,000+ real iOS interactions".
- Harga: "$15/mo or $150/yr", "Subscription per seat". TIDAK ada matriks perbandingan dan TIDAK ada toggle bulanan/tahunan; kedua harga tampil bersamaan.
- PRO mencakup (verbatim):
  - "Full access to all filters across 2,150 shots"
  - "Curated shots across 499 apps"
  - "67 hand-crafted storyboards"
  - "Tags across 83 motion bentos"
  - "32 out of the box snippets"
  - "Filter through 140 experiments from the community"
  - "Better player experience"
  - "Better search experience"
  - "Everything we add in the future"
  - "MCP is a separate plan. Not included in PRO."
- "Mateo Cruz Press is still FREE to explore. PRO unlocks a better experience."
- "Get PRO" mengarah ke https://mateocruzpress.example "Payments are handled via Payroad."
- "You will receive a license key by email after purchase. Enter it below." (textbox "License Key" + tombol "Go PRO", dalam iframe — tidak diisi).
- "Have questions? Talk to us." — "Talk to us" adalah mailto:hello@mateocruzpress.example.
- TIDAK ada free plan/trial selain eksplorasi gratis.

### MCP
- Judul halaman: "Mateo Cruz Press MCP: iOS interaction library for AI agents".
- H1: "Let AI agents learn from the best iOS interactions".
- Harga plan terpisah: "$29/mo" dan "$69/qtr", "per seat". "MCP is a separate plan. Not included in PRO."

### Why
- Judul halaman: "Why we built Mateo Cruz Press". H1: "Why we built Mateo Cruz Press".
- Intro (verbatim awal): "Do you remember the last time an app caught your attention? Maybe it was the way the screen moved or the sound that played when you pressed a button. Those little things trigger something in our brain, making the experience delightful."
- Ringkasan sisanya (bukan verbatim penuh): proyek dimulai 2022 membuat trailer fitur produk, lalu berkembang mengumpulkan detail desain app.
- Kutipan Paolo Stamos (verbatim): "If you're a designer, you need to master motion design. At Mateo Cruz Press, there are 58 frames between Mock A and Mock B that define the magic."

### Jobs
- Judul halaman: "Jobs at teams that value craft on Mateo Cruz Press". H1: "Work with the best teams who value craft".
- "Post a job. Attract 151.8K+ Designers and Engineers following Mateo Cruz Press." dan "Contact us" (mailto:hello@mateocruzpress.example).
- Kartu pekerjaan:
  - "Boardgo" — "Walt Driverson, Harbor City, CA, 1001 to 5000 Team, $998.5M Funding", peran "Senior Motion Designer, Barcelona, ES" dan "Principal UX designer".
  - "Asanta" — "Dustin Moskov, San Francisco, CA, 1001 to 5000 Team, $213.0M Funding".
  - "Atlix" — "Mohan Nahar, Bengaluru, IN, 51 to 200 Team, $72.3M Funding".
  - "Airstay" — "Bryan Chesterly, San Francisco, CA, 1001 to 5000 Team, $3.3B Funding".
  - "Aurix" — "Tomas Halden, Helsinki, FI, 1001 to 5000 Team, $1.5B Funding".
- Angka funding DILABELI funding, bukan harga. Peran di luar Boardgo tidak tercatat (tidak dikarang).
- Setiap kartu pekerjaan menampilkan 3 video player ponsel — replika sebagai panel berlabel.
- Anomali: laporan menghitung 13 video player di Jobs, sementara 5 kartu × 3 player = 15 — perbedaan ini tidak diselesaikan (lihat §12).

### Apps
- Judul halaman: "iOS app animations by app - Mateo Cruz Press". H1: "Browse iOS apps for motion design inspiration".
- Carousel kategori: Watch, Productivity, Social Networking, Finance, Photo & Video, Music, Games, Travel, Health & Fitness …
- Daftar A–Z nama app (contoh yang teramati: "Airstay", "Acornly", "Arcline Search" …); daftar lengkap tidak tercatat.
- "Did we miss any interesting apps?" dengan tombol "? Suggest" (tidak diklik).

### App Sites
- Judul halaman: "App Sites: interaction details from app websites - Mateo Cruz Press". H1: "Endless collection of delightful details from best interactive sites".
- 10 video player (096–087), tombol "Load More". Judul masing-masing player tidak tercatat.

### Motion
- Judul halaman: "Motion: brand reels and bento grids - Mateo Cruz Press". H1: "The best motion design across the internet".
- 10 video player (083–074, contoh judul: "Brew 01", "Clade 04"), tombol "Load More".

### Snippets
- Judul halaman: "SwiftUI animation snippets from real iOS apps - Mateo Cruz Press". H1: "Implement the best interactions out of the box".
- 4 video player dengan tombol play melingkar yang terlihat (contoh: "CREDO Ticket Pop on Slider Interaction", "Runmio Drag to Adjust Distance Wheel Interaction").
- Uang di thumbnail (LABELI sebagai contoh di dalam screenshot app, BUKAN harga situs): thumbnail Snippets menampilkan "£82,185.01".

### Storyboards
- Judul halaman: "Storyboards: interactions frame by frame - Mateo Cruz Press". H1: "Storyboards: interactions frame by frame".
- 5 entri terlihat (067–063, contoh: "Runmio Intro Value Prop Carousel", "ChatsApp View Once Media Capture"), masing-masing dengan video player, 4–5 gambar frame, dan tag seperti "Psychology", "Impacts", "Interactions".
- Lalu "Access all hand crafted storyboards with PRO subscription." dan "Unlock with PRO".

### Community
- Judul halaman: "Community: motion experiments from designers - Mateo Cruz Press". H1: "Delightful experiments from the community across the internet".
- 28 video player (0140–0113, contoh: "0140 @0xmakerp"), tag pills, tombol "Load More".
- Halaman ini memakai tema hitam/gelap.
- Uang di thumbnail (LABELI sebagai contoh di dalam screenshot app, BUKAN harga situs): thumbnail Community menampilkan "$20.00 /hour".

### Wups!
- Judul: "Wups!". Teks: "Wups, nothing here. Let's get you back to the shots." (URL tetap /about, /blog, /contact, atau /careers, tanpa redirect).

### Statistik (bukan uang)
- Shots 2150, Apps 499, App Sites 96, Motion 83, Snippets 32, Storyboards 67, filter 113, "2,000+ real iOS interactions", "140 experiments from the community". Audiens "151.8K+".

### Uang (semua ditulis hanya dengan "$" atau "£" seperti ditampilkan; tidak ada kode mata uang ISO yang dinyatakan di situs)
- PRO "$15/mo" dan "$150/yr"; MCP "$29/mo" dan "$69/qtr"; funding Jobs "$998.5M Funding", "$213.0M Funding", "$72.3M Funding", "$3.3B Funding", "$1.5B Funding".

## §8 KOMPONEN & INTERAKSI

- Header: navigasi teks + logo "60" di tengah + tombol "Search Icon" (tidak diklik; overlay pencarian tidak terverifikasi).
- Carousel filter horizontal: baris chip yang terpotong di tepi kanan, bisa di-scroll horizontal; tidak ada auto-scroll yang teramati.
- Grid shots: kartu video player dengan logo app + judul; kontrol play ada di struktur halaman; di homepage tidak ada overlay play yang terlihat di screenshot; tombol play melingkar terlihat di kartu ponsel di Jobs, Snippets, Storyboards, dan Community.
- Tombol "Load More": ada di homepage, App Sites, Motion, Community (tidak diklik; perilakunya tidak tercatat).
- Elemen "Subscribe": bisa diklik (tidak diklik; tidak ada field email yang terlihat di struktur halaman).
- Tombol "? Suggest" di Apps (tidak diklik).
- Textbox "License Key" + tombol "Go PRO" di PRO (dalam iframe, tidak diisi).
- "Get PRO" adalah link ke Payroad (tidak dibuka).
- Cookie notice: teks "We use cookies." + tombol "Got it" (tidak diklik).
- Tidak ada loader, marquee, counter animasi, kata berputar, kursor kustom, atau animasi hover yang terverifikasi.

## §8A GERAKAN ANIMASI (satu baris per gerakan)

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Perubahan varian H1 hero | Load halaman / kembali ke atas halaman | Teks H1 berubah antar varian ("Learn motion, by watching the best." lalu "Endless collection of delightful details from best-in-class apps"); set rotasi lengkap tidak tercatat | tidak tercatat | V |
| 2 | Gerakan watermark raksasa "Mateo Cruz Press" saat scroll / parallax | Scroll halaman | Watermark di atas setiap halaman; gerakan scroll/parallax-nya tidak diukur | tidak tercatat | B |
| 3 | Scroll horizontal carousel filter | Scroll / geser horizontal oleh pengguna | Baris chip filter terpotong di tepi kanan dan bisa di-scroll; tidak ada auto-scroll yang teramati | tidak tercatat | B |
| 4 | Animasi sparkle kuning kecil ✦ di samping H1 | Tidak tercatat | Sparkle statis di screenshot (homepage, PRO, Why, Jobs, Community); animasinya tidak tercatat | tidak tercatat | B |
| 5 | Gerakan / perubahan posisi glow biru lembut di area header dekat "Community"/"NEW" | Tidak tercatat | Posisi glow bervariasi antar screenshot; penyebab dan gerakannya tidak tercatat | tidak tercatat | B |
| 6 | Animasi di dalam video shot (mock-up ponsel beranimasi di thumbnail video player) | Pemutaran video (tidak diputar saat observasi) | Konten app di dalam video beranimasi, tapi tidak ada video yang diputar, jadi gerakan di dalam video tidak diukur | tidak tercatat | B |
| 7 | Kemunculan thumbnail saat lazy loading | Load / scroll halaman | Beberapa thumbnail dilaporkan masih loading/tidak tersedia saat screenshot individual diambil; ini terlihat seperti lazy loading, bukan preloader | tidak tercatat | B |
| 8 | Perilaku tombol "Load More" (memuat kartu tambahan) | Klik "Load More" | Tombol ada di homepage, App Sites, Motion, dan Community; tidak diklik, perilakunya tidak tercatat | tidak tercatat | B |
| 9 | Pembukaan overlay pencarian dari tombol "Search Icon" | Klik "Search Icon" | Tombol ada di header; tidak diklik, overlay pencarian tidak terverifikasi | tidak tercatat | B |
| 10 | Interaksi elemen "Subscribe" | Klik "Subscribe" | Elemen bisa diklik; tidak diklik, apa yang dibukanya tidak tercatat | tidak tercatat | B |
| 11 | Loader / preloader | Load halaman | Tidak ada loading screen, spinner, atau indikator progress yang teramati di halaman mana pun | tidak tercatat | X |
| 12 | Marquee / teks berjalan | — | Tidak ada marquee yang terverifikasi | tidak tercatat | X |
| 13 | Counter animasi (angka menghitung naik) | — | Tidak ada counter animasi yang terverifikasi; angka statistik tampil statis | tidak tercatat | X |
| 14 | Kata berputar (rotating word) | — | Tidak ada kata berputar yang terverifikasi | tidak tercatat | X |
| 15 | Kursor kustom | — | Tidak ada kursor kustom yang terverifikasi | tidak tercatat | X |
| 16 | Animasi hover yang terverifikasi | Hover | Tidak ada animasi hover yang terverifikasi dalam observasi ini | tidak tercatat | X |

Terdokumentasi: 1 gerakan. Belum teramati: 15 gerakan/elemen.

## §9 ALUR

- Alur PRO: halaman PRO → klik "Get PRO" → https://mateocruzpress.example (tidak dibuka; checkout Payroad tidak terverifikasi) → "You will receive a license key by email after purchase. Enter it below." → textbox "License Key" + tombol "Go PRO" (dalam iframe, tidak diisi; pengiriman tidak terverifikasi).
- Alur kontak: tidak ada form contact; kontak hanya lewat mailto — hello@mateocruzpress.example di /pro; hello@mateocruzpress.example sebagai "Contact us" di /jobs.
- Alur lain (pencarian, Subscribe, Suggest, Load More, pemutaran video): tidak terverifikasi; tombol-tombol terkait tidak diklik saat observasi.

## §10 RESPONSIF

- Observasi hanya desktop, viewport 1919×998.
- Layout mobile/tablet tidak terverifikasi — tidak ditebak, tidak diisi asumsi. Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, dicatat sebagai perbedaan di laporan beda.

## §11 YANG TIDAK ADA

- Tidak ada loader / preloader (tidak ada di situs).
- Tidak ada halaman pricing terpisah (/pricing redirect ke /pro).
- Tidak ada matriks perbandingan harga dan tidak ada toggle bulanan/tahunan.
- Tidak ada free plan/trial selain eksplorasi gratis.
- Tidak ada halaman /about, /blog, /contact, /careers yang berdiri sendiri — semuanya menampilkan halaman "Wups!".
- Tidak ada form contact atau newsletter; tidak ada field email yang terlihat di struktur halaman untuk "Subscribe".
- Tidak ada email, telepon, alamat, atau baris copyright di footer.
- Tidak ada marquee, counter animasi, kata berputar, kursor kustom, atau animasi hover yang terverifikasi.
- Tidak ada elemen video yang diputar; tidak ada autoplay, durasi, atau perilaku playback yang terverifikasi.
- Tidak ada pop-up atau modal lain selain cookie notice.
- Tidak ada sign-in.

## §12 YANG BELUM PASTI

- Siklus dan durasi rotasi varian H1 hero; set rotasi lengkap.
- Gerakan scroll/parallax watermark "Mateo Cruz Press".
- Animasi sparkle ✦; penyebab dan gerakan glow biru di header.
- Perilaku "Load More", overlay pencarian ("Search Icon"), kontrol "Subscribe", tombol "? Suggest".
- Pemutaran, durasi, dan autoplay video apa pun; gerakan di dalam video shot.
- Alur checkout Payroad "Get PRO"; pengiriman license-key "Go PRO"; checkout "Get MCP".
- Halaman shot, app, filter, gesture, pattern, effect, element, dan category individual (hanya halaman galeri/indeks utama yang dibuka).
- Halaman footer "Glossary", "Mockup", "Privacy", dan "Terms" (tidak dibuka).
- Layout mobile/tablet.
- Anomali hitungan video Jobs: laporan menghitung 13 video player di Jobs, sementara 5 kartu pekerjaan × 3 video player ponsel per kartu = 15 — perbedaan ini tidak diselesaikan; replika menampilkan 3 player per kartu sesuai pengamatan per kartu.
- Nomor shot untuk masing-masing judul shot yang teramati (Airstay, Plasmo, DOODL) tidak tercatat — judul tidak dipasangkan dengan nomor di replika.
- Daftar A–Z app lengkap di /apps tidak tercatat (hanya contoh Airstay, Acornly, Arcline Search).
- Judul masing-masing dari 10 player App Sites dan nomor untuk judul Motion "Brew 01" / "Clade 04" tidak tercatat.
- Thumbnail yang dilaporkan tidak tersedia saat screenshot (mis. thumbnail filter di homepage, video App Sites tampak putih kosong saat first paint) — penyebab pastinya tidak tercatat.
- Warna hex dan berat font persis: perkiraan visual, bukan nilai dari stylesheet.
