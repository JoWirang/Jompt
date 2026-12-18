# PROMPT FINAL — Stackline Co

Buat replika 1:1 situs Stackline Co (https://stacklineco.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero berubah dari dark blue ke light grey dengan wordmark "Stackline Co" besar setelah load | Load | Pada capture pertama hero dark blue dengan teks putih dan area abu-abu besar di bawah heading (6 gambar pending); setelah tunggu 5 detik, 0 pending dan hero berubah ke latar light-grey dengan wordmark "Stackline Co" sangat besar | hero fade-in 1 detik linear (fadein, .home-hero-img / #hero-content) | Terverifikasi |
| 2 | Cookie banner hadir di semua view homepage dan sub-page | Load | Banner cookie terlihat di bawah homepage pada first load, setiap scrolled view, setelah reload, dan di sub-page | elemen banner cookie tidak ada di HTML mentah (diinjeksikan JS HubSpot; "cookie" hanya tautan "cookie policy" di footer); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Pop-up "Unlock Your Cloud" muncul setelah wait awal | Load | Kartu pop-up terlihat di kanan bawah homepage setelah wait awal dan di sebagian besar scrolled view | teks "Unlock Your Cloud" 0 di HTML mentah (pop-up diinjeksikan JS); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Pop-up "Unlock Your Cloud" tidak terlihat setelah reload | Load | Pop-up tidak terlihat di view segera setelah reload maupun setelah tunggu 5 detik (hanya sliver oranye di tepi kanan bawah) | pop-up diinjeksikan JS, tidak ada di HTML mentah; tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Reload mengembalikan posisi scroll ke dekat footer | Load | Setelah reload dan tunggu 5 detik, view yang ditampilkan berada di footer, bukan di atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Gambar hero pending lalu ter-decode | Load | Pada capture pertama 6 gambar HTML pending termasuk area logo header dan hero background; setelah tunggu, 0 pending dan 8 ter-decode | gambar dimuat tanpa animasi loading di CSS; konten hero fadein 1s linear | Terverifikasi |
| 7 | Timing munculnya pop-up "Unlock Your Cloud" | Load | Waktu munculnya pop-up tidak diukur — hanya state sebelum/sesudah di screenshot berurutan | pop-up diinjeksikan JS; waktu muncul tidak ada di CSS/HTML mentah | BELUM terverifikasi |
| 8 | Menu navigasi header (CLOUD SOLUTIONS dst.) | Klik | Menu tidak diklik — isi menu dan tujuannya tidak terverifikasi | menu dropdown Webflow (w-dropdown); tanpa aturan durasi buka-tutup di CSS (hanya transisi umum .2s/.3s) | BELUM terverifikasi |
| 9 | Tombol "CHAT WITH US NOW" / "REQUEST A CALL-BACK" | Klik | Tombol tidak diklik — perilakunya tidak terverifikasi | tombol .button background-color .3s ease | BELUM terverifikasi |
| 10 | Link "READ MORE" di kartu Client Stories | Klik | Link "READ MORE" sebagian terhalang / tidak fully legible — tujuan tidak terverifikasi | tautan "READ MORE" tanpa aturan transition di CSS (transisi color .25s/.3s hanya pada heading) | BELUM terverifikasi |
| 11 | Loader dengan wording | Load | Tidak ada wording loader, spinner text, atau pesan "loading" yang legibly visible | 0 elemen loader di HTML mentah ("loader" hanya id hs-script-loader di tag script HubSpot; spinner .8s di CSS hanya milik .w-lightbox-spinner library Webflow, bukan loader halaman) | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar yang legibly visible di atas header | 0 elemen announcement bar di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stacklineco.example — dicek terminal 27 Nov 2026, homepage 111.638 byte, CSS 3 file, total 201.186 karakter (site.css 194.910 + finsweet-3dglobes 2.444 + nice-select 3.829) + 12 blok <style> inline 8.116 karakter; total gabungan 209.303 karakter.
- Font: Deimossans, Alliance No, Inter, Robotomono, Helvetica Neue (OTF/TTF, 0 woff2).
- Warna token: --primary-blue #0c213e, --orange #f66c2e, --light-blue #56a2da, --hover-blue #82c6f8, --cream #f2f2f2.
- Prompt box / elemen utama: header .navbar position:sticky top:0 z-index:2000; H1 .heading3 Alliance No 2.5rem (40px); hero background var(--primary-blue), min-height 100vh.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero (konten) | fade-in 1 detik linear (fadein, .home-hero-img / #hero-content / .hero_logo) | linear | CSS situs |
  | Cookie banner | elemen banner cookie tidak ada di HTML mentah (diinjeksikan JS HubSpot; "cookie" hanya tautan "cookie policy" di footer); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Pop-up "Unlock Your Cloud" | teks "Unlock Your Cloud" 0 di HTML mentah (pop-up diinjeksikan JS); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Pop-up hilang setelah reload | pop-up diinjeksikan JS, tidak ada di HTML mentah; tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Reload (scroll restoration) | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | — | — |
  | Gambar hero pending → decode | gambar dimuat tanpa animasi loading di CSS; konten hero fadein 1s linear | linear | CSS situs |
  | Timing muncul pop-up | pop-up diinjeksikan JS; waktu muncul tidak ada di CSS/HTML mentah | — | HTML mentah + CSS |
  | Menu navigasi (dropdown) | menu dropdown Webflow (w-dropdown); tanpa aturan durasi buka-tutup di CSS (hanya transisi umum .2s/.3s) | — | CSS situs |
  | Tombol (.button) | background-color .3s ease | ease | CSS situs |
  | Link "READ MORE" | tautan tanpa aturan transition di CSS (transisi color .25s/.3s hanya pada heading) | — | CSS situs |
  | Loader | 0 elemen loader di HTML mentah ("loader" hanya id hs-script-loader di tag script HubSpot; spinner .8s di CSS hanya milik .w-lightbox-spinner library Webflow, bukan loader halaman) | — | HTML mentah + CSS |
  | Announcement bar | 0 elemen announcement bar di HTML mentah dan CSS | — | HTML mentah + CSS |
  | Lainnya | keyframes fades (scroll-driven, animation-timeline:view(), range entry 0% contain 25%), zoom (scroll-driven, .certificate_card), slidein; transisi umum all .15s/.2s/.3s ease-in-out; spinner lightbox .8s linear infinite | — | CSS situs |
- Layout & mobile: breakpoint max-width 991/767/479px (Webflow); radius tersering 50% lalu 4px; scroll-driven: animation-timeline:view() pada .certificate_card (zoom) dan banyak elemen (fades).
- Yang BELUM TERAMATI: durasi muncul/hilang pop-up dan cookie banner (diinjeksikan JS, tidak ada di HTML mentah); durasi loading gambar (tanpa animasi loading di CSS).
