# PROMPT FINAL — north-sea-jazz-festival

Buat replika 1:1 situs north-sea-jazz-festival (https://sightlineprime.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog privasi "Uw privacykeuzes" muncul setelah scroll pertama dan tetap terlihat saat scroll ke footer | Scroll | Dialog besar di kiri bawah muncul setelah scroll ~0,7 layar pertama; tetap terlihat saat scroll sampai footer | Dialog privasi diinjeksikan JS (OneTrust); elemen tidak ada di HTML mentah; tanpa aturan transition di CSS | Terverifikasi |
| 2 | Dialog privasi tidak lagi terlihat setelah reload | Load | Setelah reload, dialog tidak lagi terlihat di screenshot maupun di top view setelah scroll naik; tidak ada tombol yang diklik untuk menutupnya, jadi alasan hilangnya tidak terverifikasi | Hilangnya dialog setelah reload digerakkan JS (consent state); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll di footer | Load | Screenshot segera setelah reload masih menampilkan area Partners dan footer, bukan atas halaman | Posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Logo header dan hero image pending di screenshot pertama, ter-decode di view berikutnya | Load | Pada screenshot homepage pertama, 2 gambar HTML pending (logo header 104 × 50 px dan hero image 944 × 657 px); keduanya ter-decode di view berikutnya | Gambar hero/logo tanpa aturan transition di CSS | Terverifikasi |
| 5 | Pause control hero ("Video's pauzeren") | Klik | Kontrol pause (dua garis vertikal) tidak diklik — apakah menjeda video/motion tidak terverifikasi | Video hero autoplay+muted+loop+playsInline terverifikasi (4 <video>); tombol pause tanpa aturan transition di CSS | BELUM terverifikasi |
| 6 | Carousel highlights ("Vorige highlight" / "Volgende highlight") | Klik | Kontrol carousel tidak diklik; timing/rotasi carousel tidak diukur; slide selain slide 1 tidak legibly visible | Slide fade opacity 0,5 detik ease-in-out; geser wrapper digerakkan JS Swiper (tanpa durasi di CSS) | BELUM terverifikasi |
| 7 | Menu header (PROGRAMMA, TICKETS, PRAKTISCH, PARTNERS, OVER NSJ) | Klik | Menu tidak diklik — isi menu dan tujuannya tidak terverifikasi | Menu .o-list-transition: item 0,4 detik, container 0,75 detik ease; tombol .c-button hover 0,25 detik ease-out | BELUM terverifikasi |
| 8 | Kontrol search (kaca pembesar) | Klik | Kontrol search tidak diklik — perilaku pencarian tidak terverifikasi | Searchbar .c-header__searchbar 0,3 detik ease | BELUM terverifikasi |
| 9 | Form newsletter ("Aanmelden") | Klik | Field e-mail tidak diisi dan tombol tidak diklik — perilaku pengiriman tidak terverifikasi | Field e-mail .c-input-text tanpa aturan transition di CSS; tombol 'Aanmelden' .c-button hover 0,25 detik ease-out (masuk) / 0,75 detik (keluar) | BELUM terverifikasi |
| 10 | Tombol dialog privasi ("Alles accepteren" / "Alles weigeren" / "Voorkeuren" / "Voorkeuren beheren") | Klik | Tidak satu pun tombol dialog diklik — efeknya tidak terverifikasi | Tombol dialog OneTrust diinjeksikan JS; tanpa aturan transition di CSS | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang terlihat | 0 'loader' di HTML mentah; keyframe swiper-preloader-spin 1 detik hanya definisi library | TIDAK ada |
| 12 | Cookie dialog terpisah (selain dialog privasi) | Load | Tidak ada cookie dialog atau consent banner terpisah yang terlihat | Elemen .cookie-bar tidak ada di HTML mentah (hanya aturan CSS display:none) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://sightlineprime.example — dicek terminal 27 Nov 2026, homepage 297.898 byte, CSS 2 file, total 326.759 karakter.
- Font: ABCGravity (Variable/Normal/Expanded/Extended/Compressed/SemiCondensed), ABCMonumentGrotesk; @sightlineprime-face icomoon, slick, swiper-icons.
- Warna token: #000000 (background), #FFFFFF (teks), lime primer #C3C604 / #B9C81E, biru #05CDFF, #9164FF, #FF5ADC.
- Prompt box / elemen utama: tidak ada prompt box. Header `<header id="header">`, navbar `.navbar-header` position:fixed top:0, --header-height:100px; tombol `.c-button` hover 0,25 detik ease-out (masuk) / 0,75 detik (keluar); video hero `.c-background-video` (desktop/mobile/universal).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Video hero | autoplay+muted+loop+playsInline | — | 4 `<video>` di HTML mentah |
| Caption hero | 0,75 detik (delay 0,5 detik saat current) | ease-in-out / ease-out | `.c-hero__caption` --duration:.75s |
| Slide highlights | opacity 0,5 detik | ease-in-out | `.swiper-slide` transition + `.swiper-slide-active` |
| Menu header | item 0,4 detik, container 0,75 detik | ease | `.o-list-transition` |
| Searchbar | 0,3 detik | ease | `.c-header__searchbar` --duration:.3s |
| Tombol umum | 0,25 detik masuk / 0,75 detik keluar | ease-out | `.c-button` --duration-hover-in/out |
| Dialog privasi | tanpa aturan transition di CSS (diinjeksikan JS) | — | OneTrust, elemen tidak ada di HTML mentah |
| Loader | 0 'loader' di HTML mentah; spinner 1 detik hanya definisi library | linear | keyframe swiper-preloader-spin 1s linear infinite |
| Cookie bar terpisah | tidak ada elemen di HTML mentah (hanya aturan CSS display:none) | — | `.cookie-bar` position:fixed display:none di CSS |
| Transisi umum | 0,15 / 0,2 / 0,3 / 0,4 / 0,5 detik | ease, ease-in-out, cubic-bezier(.23,1,.32,1) | berbagai transition di CSS |

- Layout & mobile: breakpoint min-width 576/768/992/1200px, max-width 991.98/834/767.98/428px; container max-width 1194px (tablet-l); H1 (u-text-h1) min 3.125rem, responsif 7.8125vw, maks 9.375rem, ABCGravityExpanded; H1 mobile 4rem; radius tersering 50% (pill), lalu .2rem.
- Yang BELUM TERAMATI: durasi rotasi carousel highlights (digeser JS Swiper); alasan hilangnya dialog privasi setelah reload (JS/consent state); durasi fade gambar hero/logo (tanpa aturan transition di CSS).
- CATATAN PENTING (temuan vs observasi): hero TERNYATA video — 4 `<video autoplay muted playsinline loop>` (desktop/mobile/universal, mp4/webm/hevc) terverifikasi di HTML mentah, bertentangan dengan observasi browser ("tidak ada video yang terlihat memutar"); §8A baris 5 diisi dari temuan ini, Status TIDAK diubah (perlu keputusan Moy apakah status/replika harus berubah). Dialog privasi "Uw privacykeuzes" adalah OneTrust (diinjeksikan JS, elemen tidak ada di HTML mentah) — §8A baris 1, 2, 10 diisi sebagai fakta terverifikasi, Status TIDAK diubah.
