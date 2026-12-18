# PROMPT FINAL — Northbound Press

Buat replika 1:1 situs Northbound Press (https://northboundpress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero image area hitam lalu ter-load (2 gambar pending) | Load | Area gambar hero mula-mula hitam, lalu ter-load; image check melaporkan 2 gambar pending saat first load | spinner _load 1 detik linear infinite (class ._spinner_hiku9_11); 2 gambar pending saat first load lalu ter-load | Terverifikasi |
| 2 | Foto scrollytelling berubah frame/crop saat scroll | Scroll | Foto produk berubah frame/crop selagi scroll (scrollytelling satu produk EP/BC) | transisi visibility 1 detik, opacity 1 detik (3× di CSS); pergantian frame digerakkan scroll (JS) | Terverifikasi |
| 3 | Counter detik on-device berubah (041→042→043) | Load | Counter detik pada display perangkat berubah: 041, lalu 042, lalu 043 antar screenshot | angka counter ada di dalam foto produk (bukan elemen web); 0 aturan animasi counter di CSS | Terverifikasi |
| 4 | Display hero angka merah berubah setelah reload | Load | Angka merah pada display hero berubah setelah reload halaman | angka display ada di dalam foto hero (bukan elemen web); 0 aturan animasi di CSS | Terverifikasi |
| 5 | Video playback | Klik | Tidak ada kontrol video yang diklik — apakah foto adalah frame video tidak terverifikasi | 0 <video> di HTML mentah (file video-js.css hanya library, tidak ada elemen video di homepage) | BELUM terverifikasi |
| 6 | Tombol "BUY NOW" | Klik | Tombol "BUY NOW" tidak diklik — tujuannya tidak terverifikasi | transisi box-shadow 0,2 detik, transform 0,2 detik ease-out; efek scramble BUY NOW digerakkan JS | BELUM terverifikasi |
| 7 | Country/region selector | Klik | Selector negara tidak diklik — perilakunya tidak terverifikasi | transisi warna 0 detik (var --theme-dt: 0s) | BELUM terverifikasi |
| 8 | Contact form (/contact) | Load | Tidak ada formulir kontak yang terlihat saat observasi — keberadaannya tidak terverifikasi | tidak tercatat (halaman /contact tidak diinspeksi terminal) | BELUM terverifikasi |
| 9 | Header menu behavior | Klik | Menu header tidak diklik — perilakunya tidak terverifikasi | header desktop position:absolute top:0, transisi background-color 0,2 detik ease-in; header mobile position:fixed, transisi opacity 0,15 detik | BELUM terverifikasi |
| 10 | Teks loader | Load | Tidak ada teks loader yang terlihat | 0 teks loader di HTML mentah (kata 'loader' hanya 'loaderData' di JSON) | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, modal, atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Carousel / slider bergerak | Load | Tidak ada carousel atau gerakan slide yang terlihat antar screenshot | 0 elemen slider/carousel di HTML mentah (hanya preload modul JS use-slider); marquee _mrq-scroll 12 detik hanya definisi di CSS, tidak ada elemen marquee di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundpress.example — dicek terminal 27 Nov 2026, homepage 262.380 byte, CSS 16 file, total 118.788 karakter + 3 blok <style> inline 14.189 karakter.
- Font: UniversTE20T/40L, TechnoType, franxurter, riddim, Arial/Helvetica.
- Warna token: #000000 (theme-fc), #f1f2f2 (theme-mc), #e5e5e5, #73859f, #006837.
- Prompt box / elemen utama: 0 <h1> di HTML mentah (teks hero "EP/BC BROADCAST SERIES" bukan H1); header desktop _root_1ki43_1 position:absolute top:0; header mobile position:fixed; 0 <video> di HTML mentah (video-js.css hanya library); harga "299 US dollars" (literal di halaman: 299USD).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Spinner loading | 1 detik | linear infinite | _load (class ._spinner_hiku9_11) |
| Spinner video.js | 1,1 detik | cubic-bezier(.6,.2,0,.8) infinite | vjs-spinner-spin (+ vjs-spinner-fade 1,1 detik linear infinite, library) |
| Marquee | 12 detik | linear infinite | _mrq-scroll var(--mrq-duration) — hanya definisi, tidak ada elemen marquee di HTML mentah |
| Bulge | 0,25 detik | ease-in-out alternate | bulge |
| Fade scrollytelling | 1 detik | (visibility + opacity) | transition: visibility 1s, opacity 1s (3×) |
| Transisi warna tema | 0 detik | — | transition: color var(--theme-dt); --theme-dt: 0s |
| Header desktop | 0,2 detik | ease-in | background-color .2s ease-in |
| Header mobile | 0,15 detik | — | opacity .15s |
| Tombol | 0,2 detik | ease-out | box-shadow .2s, transform .2s ease-out |
| Transisi umum | 0,4 detik | — | transition: all .4s |
- Layout & mobile: breakpoint width>=768px / <=767px / >=480px / >=1200px; container max-width 100%/85%/7.3em.
- Yang BELUM TERAMATI: tidak ada elemen slider/carousel/marquee di HTML mentah (hanya definisi CSS + preload modul JS use-slider); angka counter/display ada di dalam foto produk (bukan elemen web); halaman /contact tidak diinspeksi terminal; 0 'cookie' di HTML mentah dan CSS; efek scramble BUY NOW digerakkan JS (tercatat di data halaman).
