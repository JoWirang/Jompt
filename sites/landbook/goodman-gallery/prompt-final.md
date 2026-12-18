# PROMPT FINAL — Sightline Plus

Buat replika 1:1 situs Sightline Plus (https://sightlineplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam + counter digit berputar | Load | Saat load pertama, layar hitam full-screen "Sightline Plus" putih di tengah atas + counter digit 3 kolom berputar 0–9 di tengah bawah; hilang setelah ~10 detik tunggu | Tidak ditiming (±10 detik) | Terverifikasi |
| 2 | Loader replay setelah reload | Reload | Setelah reload, loader hitam + counter berputar muncul lagi dengan bentuk yang sama | tidak tercatat | Terverifikasi |
| 3 | Header hilang saat scroll ~0.7 layar | Scroll | Header terlihat di atas saat tiba; setelah scroll ke bawah sekitar 0,7 layar, header TIDAK terlihat lagi dan tetap absen di sebagian besar halaman | tidak tercatat | Terverifikasi |
| 4 | Header muncul lagi di paling bawah | Scroll | Header terlihat lagi di tampilan paling bawah halaman | tidak tercatat | Terverifikasi |
| 5 | Section reveal setelah celah putih kosong | Scroll | Saat mencapai banner "Sightline Plus at 60", halaman lebih dulu menampilkan celah putih kosong yang besar sebelum panel abu-abu muncul; gambar "What's On" dan "Create an account" tetap placeholder abu-abu | 0,4 detik ease-out (sectionFadeIn); 0,6 detik ease-out + delay 0,2 detik (fadeInUp) | Terverifikasi |
| 6 | Cookie dialog tetap di kanan bawah di semua halaman | Load | Kartu putih "We use cookies…" tetap di kanan bawah di setiap halaman yang dikunjungi; TIDAK diklik dan tidak memblokir scroll, tapi menutupi pojok kanan bawah | tidak tercatat | Terverifikasi |
| 7 | Hero background tampak bergerak | Load | Framing latar hero berubah antar tampilan yang diambil berjauhan — konsisten dengan footage bergerak — tapi playback TIDAK terverifikasi | autoplay (1 <video> autoplay+loop+muted+playsInline di HTML mentah) | BELUM terverifikasi |
| 8 | Aturan hide/show header (ambang pasti) | Scroll | Apakah header hilang karena ambang scroll tertentu atau aturan lain TIDAK terukur — perilaku scroll-up tidak diuji sistematis | tidak tercatat | BELUM terverifikasi |
| 9 | Durasi loader (angka pasti) | Load | Loader hilang setelah ~10 detik tunggu, tapi durasi pastinya TIDAK ditiming | tidak tercatat | BELUM terverifikasi |
| 10 | Menu / dropdown pemilih mata uang dibuka | Klik | Pemilih mata uang "GBP £" dan tombol "Menu" TIDAK diklik — isi menu dan opsi TIDAK terverifikasi secara visual | tidak tercatat | BELUM terverifikasi |
| 11 | Gambar What's On / Create an account load penuh | Scroll | Gambar kartu "What's On" dan banner "Create an account" TETAP placeholder abu-abu di screenshot saat dilewati — apakah gambar ter-load dengan waktu lebih lama TIDAK terverifikasi | 1,5 detik ease-in-out infinite (skeleton pulse) | BELUM terverifikasi |
| 12 | Animasi scroll-reveal timing | Scroll | Timing/easing reveal section saat scroll TIDAK diukur | 0,4 detik ease-out (sectionFadeIn); 0,6 detik ease-out + delay 0,2 detik (fadeInUp) | BELUM terverifikasi |
| 13 | Harga produk / karya | Load | Tidak ada harga yang ditampilkan di mana pun di homepage | Tidak ada | TIDAK ada |
| 14 | Statistik (angka) | Load | Tidak ada seksi statistik dan tidak ada angka statistik di homepage (hanya tanggal, tahun 1966, 60th anniversary, durasi film "28"02") | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://sightlineplus.example — diperiksa 27 Nov 2026 via curl (terminal). Homepage 246.918 byte. 12 file CSS Next.js, total 284.122 karakter. Tidak ada situs yang diblokir.

Font: "Helvetica Neue" (sans), "WT Kormelink" (serif).

Warna token: #1b1f21 (teks gelap), #46be41 (hijau), #e9e9e9 (abu-abu garis), #878787, #f0f0f0.

Prompt box / elemen utama: header position sticky, top 0. H1 hero (kelas text __xl): 52px desktop / 36px mobile (skala rem = px pada --dw 1440; --dw mobile 375). Hero: 1 `<video class="video-module-...__hidden" autoPlay loop muted playsInline preload="metadata">` di HTML mentah (src diisi JS) — video hero terverifikasi ada. Cookie dialog fixed bottom-right.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Section reveal (sectionFadeIn, translateY 10rem) | 0,4 detik | ease-out forwards | CSS Next.js |
| Fade-in naik (fadeInUp, translateY 20rem) | 0,6 detik | ease-out + delay 0,2 detik forwards | CSS Next.js |
| Skeleton placeholder gambar (pulse) | 1,5 detik | ease-in-out infinite | CSS Next.js |
| Transisi umum | 0,15 detik / 0,3 detik | cubic-bezier(.25,1,.5,1) | CSS Next.js |
| Transisi opacity | 0,1–0,3 detik | linear / ease | CSS Next.js |
| Transisi height (accordion/panel) | 0,4–0,7 detik | cubic-bezier(.25,1,.5,1) / cubic-bezier(.5,0,.15,1) | CSS Next.js |
| Link swipe (swipeRightThenLeft) | 0,4 detik | forwards | CSS Next.js |
| Fade-out diskon (fadeOut) | 0,3 detik | ease-in-out | CSS Next.js |

Layout & mobile: breakpoint 481px / 769px / 1025px; skala fluid html{font-size:calc(100vw/var(--dw))} dengan --dw 1440 desktop / 375 mobile; border-radius 2rem dominan (84×), 99rem (pill).

Yang BELUM TERAMATI: durasi loader + counter digit (YearCounter: digitSlot span translateY(100%), digerakkan JS, tanpa durasi di CSS; observasi ±10 detik tidak terukur); aturan hide/show header (via --nav-translate-y, JS, tanpa transition); durasi masuk cookie dialog (tanpa transition di CSS); durasi buka menu / pemilih mata uang.

Temuan: H1 "Beyond the Centre / Innovating since 1966" ADA di HTML mentah (`<h1 class="ctaHero-...__text ...__xl">`) — observasi browser mencatat H1 tanpa teks aksesibel. Perlu verifikasi ulang saat observasi berikutnya; replika dan status §8A tidak diubah.
