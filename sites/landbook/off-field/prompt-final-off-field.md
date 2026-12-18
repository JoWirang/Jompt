# PROMPT FINAL — Arunika Studio

Buat replika 1:1 situs Arunika Studio (https://arunikastudio.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Countdown announcement bar berdetak | Load | Angka detik countdown berubah antar screenshot: 47, lalu 36 setelah reload, lalu 30, 26, 20, 12, 06 | countdown berdetak tiap 1 detik (setInterval(tick,1000) di HTML mentah) | Terverifikasi |
| 2 | Age dialog tetap di tengah | Load | Dialog konfirmasi usia tetap di tengah dan tidak berubah di setiap screenshot homepage dan sub-halaman kecuali /contact | dialog age .ofage position:fixed inset:0 z-index 100000; tanpa transisi/animasi di CSS | Terverifikasi |
| 3 | Cookie dialog muncul di kiri bawah | Load | Dialog cookie terlihat di pojok kiri bawah pada screenshot homepage terakhir (kotak putih, tombol "YES" kuning) | dialog cookie aplikasi Avada (pengaturan di JS inline); tidak ada aturan transisi cookie di CSS tema | Terverifikasi |
| 4 | Foto hero muncul setelah capture pertama | Load | Foto hero kanan tidak terlihat di screenshot pertama dan terlihat di screenshot terakhir | 2 <video> autoplay+muted+loop terverifikasi di HTML mentah (src sama, diduplikasi) | Terverifikasi |
| 5 | Header sticky | Scroll | Scroll tidak menggerakkan halaman, jadi sticky header tidak dapat diverifikasi; header tetap di atas di setiap screenshot, yang tidak membuktikan apa-apa | header .ofh position:fixed top:16px (bukan sticky); hide/show transform 0.42 detik cubic-bezier(.16,.84,.44,1) | BELUM terverifikasi |
| 6 | Carousel 4 slide bergerak | Load / Klik | Carousel 4 slide tercantum di page content; tidak ada gerakan carousel yang terlihat karena halaman tidak di-scroll dan tidak ada kontrol yang diklik | tidak ada konfigurasi autoplay carousel di HTML mentah (interval tidak ada di code) | BELUM terverifikasi |
| 7 | Carousel 5 slide | Load / Klik | Carousel 5 slide tercantum di page content dengan copy terpotong; gerakannya tidak terlihat | tidak ada konfigurasi autoplay carousel di HTML mentah (interval tidak ada di code) | BELUM terverifikasi |
| 8 | Tab "6 ACTIVE SYSTEMS" selain BRAIN | Klik | Tab MUSCLES, CARDIO, IMMUNE, DIGESTIVE, NERVOUS tidak diklik — isinya tidak terverifikasi | tidak ada aturan tab di CSS (komponen Replo/Alchemy, digerakkan JS) | BELUM terverifikasi |
| 9 | Jawaban FAQ "MADE FOR MOVEMENT" | Klik | Empat pertanyaan tercantum tanpa jawaban yang terlihat; tidak ada yang diklik | ikon accordion rotate 180deg saat aktif, tanpa durasi transisi di CSS | BELUM terverifikasi |
| 10 | Kontrol Play / Mute area video | Klik | Tombol Play dan Mute tidak diklik; satu entri video berbunyi "Unable to play media." dan ditandai disabled; tidak ada video yang terlihat memutar | 2 <video> autoplay+muted+loop; 9 lainnya tanpa autoplay (1 tanpa src) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | tidak ada elemen loader visual di HTML mentah (28 'loader' semuanya modul JS Shopify); spinner di CSS hanya shopify-rotator 1.4s (cart/checkout) + swiper-preloader-spin 1s | TIDAK ada |
| 12 | Pop-up selain age dialog dan cookie dialog | Load / Scroll | Tidak ada pop-up lain yang terlihat | tidak ada pop-up lain di HTML mentah selain age dialog (.ofage) dan cookie bar Avada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikastudio.example — dicek terminal 27 Nov 2026, homepage 1.739.276 byte, CSS 14 file, total 272.967 karakter (+ 20 blok <style> inline, 1.127.116 karakter).
- Font: Asap Condensed (header/dialog) + Bonbance + Lato + Archivo + Questrial. File woff2: archivo_n7, questrial_n4, Bonbance-BoldCondensed.woff2.
- Warna token: kuning #f6c720 (header + kartu age dialog), hitam #111/#000, merah gelap (announcement bar).
- Prompt box / elemen utama: header .ofh position:fixed top:16px; age dialog .ofage position:fixed inset:0 z-index 100000; H1 hero "fastest" (lowercase, tanpa class ukuran di CSS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Header hide/show | transform 0.42s | cubic-bezier(.16,.84,.44,1) | offfield-header.css (.ofh) |
  | Countdown announcement | tiap 1 detik | setInterval(tick,1000) | HTML mentah (JS inline) |
  | Announcement slide | 0.25s | --duration-announcement-bar | CSS tema |
  | Menu open | 0.2s | ease (--duration-default) | CSS tema (animateMenuOpen) |
  | Menu item indeterminate | 0.75s | ease-in-out infinite (--duration-extra-longer) | CSS tema |
  | Ambient zoom gambar | 30s | linear infinite (animateAmbient) | CSS tema |
  | Shopify rotator | 1.4s | linear infinite | CSS tema (cart/checkout) |
  | Swiper preloader spin | 1s | infinite linear | CSS tema |
  | Game countdown pop (gs-cd) | 0.6s | ease | CSS inline |
  | gs-pop-in | 0.22s | ease | CSS inline |
  | gs-rot | 0.7s | linear infinite | CSS inline |
  | gs-shake | 0.4s | ease | CSS inline |
  | slideDown / slideUp | 200ms | cubic-bezier(0.4,0,0.2,1) | CSS tema |
  | ingredientImage | 1s | forwards | CSS inline |
  | openItems | 0.4s | ease-in-out | CSS inline |
  | Age dialog (.ofage) | tanpa transisi di CSS | muncul instan (display:none ke flex via JS) | CSS inline |
- Layout & mobile: breakpoint 749/750px dan 989/990px (Shopify); judul dialog .ofage__title 30px desktop / 24px mobile; radius tersering 100px (10×), lalu 25px; font-size tersering 14px (173×).
- Yang BELUM TERAMATI: durasi carousel 4/5 slide (tidak ada konfigurasi autoplay di HTML mentah); durasi tab "6 ACTIVE SYSTEMS" (tidak ada aturan tab di CSS); durasi jawaban FAQ (ikon accordion rotate 180deg tanpa durasi); durasi dialog cookie Avada (CSS aplikasi tidak ada di homepage); durasi muncul foto hero (video autoplay terverifikasi, transisi tidak ada di CSS).
