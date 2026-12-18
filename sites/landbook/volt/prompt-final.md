# PROMPT FINAL — Beacon Labs 94

Buat replika 1:1 situs Beacon Labs 94 (https://beaconlabs94.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero scroll-driven: kata raksasa berganti saat scroll | Scroll | Urutan scroll-driven: kata raksasa "Beacon Labs 94" (latar abu-abu biru + watermark "V" raksasa samar) → "POWERS" (foto pria membuka pintu hangar, cahaya masuk) → "Beacon Labs 94 POWERS PEOPLE" (foto welder terlihat lewat huruf, lalu close-up wajah / janggut pria) | Tidak ditiming | Terverifikasi |
| 2 | Header menghilang saat scroll ke bawah, kembali saat scroll ke atas | Scroll | Di bagian paling bawah halaman hanya serpihan header yang tersisa di tepi atas (header bergeser ke atas keluar pandangan); scroll ke atas mengembalikannya penuh | Tidak ditiming | Terverifikasi |
| 3 | Header sticky gelap semi-transparan | Scroll | Header tetap di atas viewport saat scroll, gelap semi-transparan di atas hero; di halaman dalam (404 dan /blog) header abu-abu di atas halaman dan berubah gelap / hitam setelah scroll ke bawah | Tidak ditiming | Terverifikasi |
| 4 | Foto hero berganti mengikuti scroll | Scroll | Foto latar hero berganti mengikuti posisi scroll (hangar → welder → close-up wajah) dan huruf raksasa membesar / bergeser posisi | Tidak ditiming | Terverifikasi |
| 5 | Carousel case study berpindah slide | Klik / otomatis | Hanya slide 1 dari 3 yang terlihat; slide 2–3 TIDAK terlihat — apakah berpindah otomatis atau lewat klik TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Durasi transisi hero scroll-driven | Scroll | Durasi transisi antar kata/foto TIDAK terukur | Tidak ditiming | BELUM terverifikasi |
| 7 | Animasi count-up statistik | Scroll | Angka statistik ("90%", "124", "31,000") TIDAK terlihat berhitung naik — tampil sebagai angka statis di screenshot | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada spinner, progress bar, atau layar loading saat load pertama maupun reload (apakah loader sempat berkedip sebelum screenshot pertama diambil TIDAK dapat diverifikasi) | Tidak ada | TIDAK ada |
| 9 | Cookie banner / dialog | Load | Tidak ada banner cookie atau pop-up di homepage maupun di subpage | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal | Load | Tidak ada pop-up atau modal di homepage maupun di subpage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs94.example — dicek terminal 27 Nov 2026, homepage 191.602 byte, CSS 7 file, total 68.319 karakter (main.css 11.498 + custom.css 33.598 + header.css 4.426 + slick.css 1.327 + style.css 2.000 + et-core-unified-tb 15.355 + et-core-unified 115 byte — file terakhir hanya 1 aturan: header background rgba(0,0,0,0.5)). Inline <style> di HTML 121.578 karakter (Divi dynamic). CSS plugin WPForms tidak diunduh.
- Font: Futura (Futura-Bold.woff2) + futuramedium (futura_medium_bt-webfont.woff2) + HelveticaNeue-Medium (HelveticaNeue-Medium.woff2) + helvetica_neuebold/regular; Roboto via Google Fonts.
- Warna token: #F50800 (merah, 13×), #DA783B (oranye, 8×), #000, #fff, #c1c6ce, #808e9f.
- Prompt box / elemen utama: tidak ada prompt box; H1 case-study .volt-text 100px desktop / 70px (media query), Futura uppercase, background-clip:text, transition opacity 0.3s; judul slider .et_pb_slide_title 45px / 40px / 30px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi dominan (tombol / learn-more) | all 0,5 detik (13 aturan) | ease (default) | custom.css — HANYA tombol/link, tidak dipetakan ke header/hero/carousel |
  | Blink ikon learn-more | 2 detik, infinite | — | custom.css (blink / blinkhover, .blinkingwrapper) |
  | H1 .volt-text | opacity 0,3 detik | — | custom.css |
  | Panah slider | all 0,2 detik | ease-in-out | et-core (inline <style>) |
  | Video | 0 <video> di HTML mentah | — | homepage.html |
- Layout & mobile: breakpoint max-width 991px (20×), 767px, 980px, 1199px, 1450px; radius tersering 12px (10×), 15px (5×); prefers-reduced-motion tidak ada di CSS.
- Yang BELUM TERAMATI: hero scroll-driven memakai GSAP ScrollTrigger (2 kemunculan di HTML) — durasi ada di JS, bukan CSS; header hide/show TANPA transisi di CSS maupun inline <style>; carousel case-study TANPA atribut autoplay di HTML (0 kemunculan "autoplay" — autoplay Divi diatur di JS); animasi count-up statistik tidak ada di CSS. Karena itu 0 sel §8A terisi baru dari terminal — semua gerakan situs ini digerakkan JS.
