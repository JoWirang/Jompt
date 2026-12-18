# PROMPT FINAL — Alder Finance Prime

Buat replika 1:1 situs Alder Finance Prime (https://alderfinanceprime.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky dengan perubahan latar | Scroll | Header tetap di atas viewport; di atas hero hitam polos, logo mendapat latar pill putih bulat setelah scroll | tidak ada transition di CSS header (.header.svelte-1elxaub, background:transparent); perubahan latar pill putih instan saat scroll (JS) | Terverifikasi |
| 2 | Homepage reload gagal (ERR_TIMED_OUT) | Reload | Saat reload homepage, browser menampilkan halaman error Chrome "ERR_TIMED_OUT" ("alderfinanceprime.example took too long to respond."); setelah itu situs langsung bisa diakses lagi dan 5 path terbuka normal | Tidak ditiming | Terverifikasi |
| 3 | Konten 404 awalnya sangat redup lalu terang | Load | Saat 404 pertama dimuat, kontennya (ikon "Failed", heading, baris Route/Reason/Transaction Hash, tombol) sangat redup di tampilan pertama, lalu terang di screenshot berikutnya | content-enter 0.46s ease both, delay 1.22–1.38s; card-enter 0.52s delay 1.74s (CSS halaman 404, 1.BaWOaYrC.css) | Terverifikasi |
| 4 | Perubahan tampilan kartu sepanjang scroll | Scroll | Kartu bertumpuk (stacked cards) yang berubah tampilannya di sepanjang scroll (portofolio, logo ring WalletConnect) | scroll-linked (track 420vh, sticky stage, komponen wallet-scene svelte-1wqcaxv); tanpa durasi waktu | Terverifikasi |
| 5 | "Take Alder Finance Prime everywhere." gambar TIDAK TER-RENDER | Load | Tiga gambar layar HP di section "Take Alder Finance Prime everywhere." TIDAK tampil (frame hitam kosong; satu gambar gagal load/decode dengan alt text "Alder Finance Prime app portfolio screen") | Tidak ditiming | Terverifikasi |
| 6 | Kutipan paus besar bergerak horizontal | Scroll | Kutipan besar "Everyone dreams of being a whale. We make it real." bergerak horizontal saat scroll (hanya sebagian yang terlihat di tiap posisi scroll) | tidak ada aturan quote/marquee di CSS (0 kemunculan 'quote'); gerakan horizontal digerakkan scroll (JS), tanpa durasi di CSS | Terverifikasi |
| 7 | Transisi outro hitam &rarr; olive &rarr; lime | Scroll | Latar outro berubah hitam menjadi olive menjadi lime saat scroll ke bawah, dan mark paus berubah putih menjadi abu-abu menjadi hitam | tidak ada aturan outro/olive di CSS (0 kemunculan); transisi warna digerakkan scroll (JS), tanpa durasi di CSS | Terverifikasi |
| 8 | Hero gambar tidak ter-render di 404 | Load | Gambar hero tidak terlihat ter-render di halaman 404 (bagian atas tetap hitam) | Tidak ditiming | Terverifikasi |
| 9 | Pinned sections butuh banyak scroll step | Scroll | Seksi-seksi homepage pinned (butuh banyak scroll step untuk maju); urutan section terverifikasi, durasi per step tidak terukur | Tidak ditiming | BELUM terverifikasi |
| 10 | Game recovery phrase dimainkan | Klik | Grid 12 kata recovery phrase, "Timer 0:59", "Score 0/12", tombol "PLAY AGAIN" dan "Check" terlihat, tapi game TIDAK dimainkan — apakah timer berjalan, scoring, dan validasi bekerja tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Kutipan paus: teks lengkap & arah gerak | Scroll | Teks lengkap hanya dari page text (hanya sebagian yang terlihat di tiap posisi scroll); arah dan kecepatan gerak horizontal tidak diukur | Tidak ditiming | BELUM terverifikasi |
| 12 | Posisi strip "DEVELOPED BY ZENTTO" | Scroll | Strip "DEVELOPED BY ZENTTO • DEVELOPED BY ZENTTO •" + "Visit Zentto" + "Show credits" ADA di page tapi TIDAK terlihat di viewport mana pun — posisi pastinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 13 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat saat load pertama homepage (hero langsung tampil); 404 juga tanpa loader | loader-bar 1.4s infinite cubic-bezier(.65,0,.35,1) ada di CSS (hero + komponen 1tf9rkh); loader tidak tampil saat observasi | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://alderfinanceprime.example — dicek terminal 27 Nov 2026, homepage 4.182 byte (app shell SvelteKit, konten di-render JS), CSS 3 file (ditemukan lewat aset JS entry app.JLUN975R.js), total 45.407 karakter.
- Font: DM Sans (Google Fonts css2; tidak ada woff2 di HTML mentah).
- Warna token: #000, #fff, #050505, lime #ddea65, #f6f6f1, merah #ff4d5c.
- Prompt box / elemen utama: tidak tercatat (tidak ada form di shell; konten di-render JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum | 0.2s / 0.3s / 0.4s | ease | 3 file CSS (dominan) |
  | loader-bar | 1.4s infinite | cubic-bezier(.65,0,.35,1) | 0.B703GTIx.css + 2.Dw92SaqP.css (hero + komponen 1tf9rkh) |
  | 404 content-enter | 0.46s, delay 1.22–1.38s | ease both | 1.BaWOaYrC.css (halaman 404) |
  | 404 card-enter | 0.52s, delay 1.74s | ease both | 1.BaWOaYrC.css |
  | 404 icon-resolve | 1.55s | cubic-bezier(.18,.92,.2,1) both | 1.BaWOaYrC.css |
  | 404 x-stroke | 0.28s, delay 0.36s / 0.5s | ease-out forwards | 1.BaWOaYrC.css |
  | 404 dot-pulse / status-ring / hash-glitch | 1.6s / 2.4s / 3s infinite | ease-out / ease-out / steps(1) | 1.BaWOaYrC.css |
  | Eye-pupil look (game recovery phrase) | 2s infinite | steps(1,end) | 2.Dw92SaqP.css (svelte-1wqcaxv) |
  | Header (.header.svelte-1elxaub) | tidak ada transition di CSS | — | 0.B703GTIx.css (background:transparent) |
  | Kutipan paus / outro / pinned sections | scroll-linked, tanpa durasi waktu | — | CSS (0 kemunculan "quote"/"outro"/"olive"; track passphrase 420vh, sticky stage) |
- Layout & mobile: H1 hero clamp(4.4rem, 9vw, 10rem) = 70px–160px, line-height .95, letter-spacing -.03em; H1 halaman 404 30px; container max-width 1100px; breakpoint 480 / 640 / 680 / 720 / 768 / 800 / 900 / 980 / 1100 / 2560px; radius tersering 999px, lalu 16px / 50%; prefers-reduced-motion 2 aturan.
- Yang BELUM TERAMATI: durasi per-step pinned sections, timer/scoring game recovery phrase, arah/kecepatan kutipan paus (tidak ada aturan quote/marquee di CSS — gerakan horizontal digerakkan scroll/JS); 0 <video> di HTML mentah (shell); H1 TIDAK ada di HTML mentah (di-render JS). CATATAN: hero di CSS berlatar #f8f9fa (terang), berbeda dari observasi browser (hero hitam) — kemungkinan varian/overlay atau situs berubah sejak observasi; nilai durasi dicatat apa adanya dari CSS.
