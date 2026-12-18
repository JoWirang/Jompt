# PROMPT FINAL — Rule & Space 56

Buat replika 1:1 situs Rule & Space 56 (https://rulespace56.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam "Rule & Space 56" saat first load dan reload | Load | Layar hitam dengan kata "Rule & Space 56" putih di tengah muncul saat first load, lalu hilang ke hero; loader yang sama muncul lagi saat reload | loader keluar 0,75 detik power2.out (GSAP, inline script di HTML mentah; delay 0,2 detik; logo 0,35 detik) | Terverifikasi |
| 2 | Hero video area hitam, tidak memutar | Load | Area hero besar di atas H1 berwarna hitam di semua screenshot; page text menyebut "Unable to play media." — wording itu TIDAK terlihat legible di screenshot; tidak ada gambar video, play state, atau gerakan yang terverifikasi | 2 <video> hero autoplay+muted+loop+playsInline terverifikasi di HTML mentah (desktop/mobile); video showreel tanpa autoplay | Terverifikasi |
| 3 | Kartu work berubah ukuran/posisi saat scroll | Scroll | Kartu Mistral mengisi sebagian besar viewport lalu berganti ke New Relic dan Starburst saat scroll — konsisten dengan urutan kartu berbasis scroll | kartu digerakkan JS saat scroll; tanpa aturan animation/transition untuk kartu di CSS | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll di footer | Load | Reload dari footer mengembalikan posisi scroll di footer, bukan ke atas halaman; konten atas yang dilihat ulang identik | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Gambar /blog pending saat pertama sampled | Load | Satu gambar di halaman /blog dilaporkan pending / loading belum selesai saat tab pertama kali sampled | gambar dimuat tanpa animasi/transisi di CSS | Terverifikasi |
| 6 | Menu hamburger header | Klik | Menu header tidak dibuka — isi menu tidak terverifikasi | tombol .nav_button transition background-color 0,4 detik | BELUM terverifikasi |
| 7 | Tombol "Get in touch" / "Watch Our Showreel" | Klik | Tombol header dan hero tidak diklik — tujuan dan perilakunya tidak terverifikasi | Get in touch (.primary-button) transition color/background/border 0,28 detik; showreel tanpa autoplay di HTML mentah | BELUM terverifikasi |
| 8 | Tautan "Check out this case study" di kartu work | Klik | Tautan case study tidak diklik — tujuannya tidak terverifikasi | tautan .work-card_link tanpa aturan transition di CSS | BELUM terverifikasi |
| 9 | Tombol "Book a discovery call" / "Let’s talk" | Klik | Tombol CTA tidak diklik — tujuan dan perilakunya tidak terverifikasi | tombol .primary-button transition color/background/border 0,28 detik | BELUM terverifikasi |
| 10 | Filter /careers dan tautan role | Klik | Filter dan tautan role tidak diklik — perilakunya tidak terverifikasi; role di bawah atas tidak dilihat | Tidak ditiming | BELUM terverifikasi |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, consent text, atau pop-up yang terlihat di homepage | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Harga di homepage | Load | Tidak ada harga yang terlihat di homepage maupun di atas sub-page mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://rulespace56.example — dicek terminal 27 Nov 2026, homepage 131.757 byte, CSS 1 file Webflow, total 499.295 karakter (brightscout-shared.min.css) + 23 blok <style> inline 30.963 karakter.
- Font: Acidgrotesk (headings) + Inter (sans). 0 woff2 di HTML mentah.
- Warna token: #161616, #fff, #000, #939393, #f1f1f1, biru #3898ec.
- Prompt box / elemen utama: tidak ada prompt box. H1 .h1-medium-size font-size 6.25rem (100px) / 8.75rem (140px, dua aturan media); header .main-nav position:fixed, transition border-color/color/background-color .4s; hero .section-hero position:sticky top:0, min-height 100vh.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Loader keluar | 0,75 detik (logo 0,35 detik, delay 0,2 detik) | power2.out | GSAP inline script di HTML mentah (.loader / .loader-logo-svg) |
| Marquee heading | 60 detik linear infinite | linear | [data-css-marquee-list] translateX 60s |
| Spinner | 0,8 detik linear infinite | linear | spin .8s |
| Transisi umum | all .4s (11×) | — | transition:all .4s |
| Tombol .button-primary | all .3s | cubic-bezier(.165,.84,.44,1) | .button-primary |
| Tombol .primary-button | color/background/border .28s | — | .primary-button |
| Tombol menu | background-color .4s | — | .nav_button |
| Tautan menu | color .28s | — | .menu_social-link |
- Layout & mobile: breakpoint max-width 479px / 767px / 991px, min-width 1920px; prefers-reduced-motion 1 aturan; radius tersering .5rem (8px), .25rem (4px); font-size tersering 1rem (16px), .875rem (14px).
- Yang BELUM TERAMATI: 2 <video> hero autoplay+muted+loop+playsInline TERVERIFIKASI di HTML mentah (data-preview desktop/mobile) — bertentangan dengan observasi browser ("Unable to play media"); video showreel (#showreelVideo) tanpa autoplay; 0 'cookie' di HTML mentah dan CSS; elemen loader .loader ADA di HTML mentah (bukan hanya teks); 1 <h1>; kartu work digerakkan JS saat scroll (tanpa aturan animation/transition untuk kartu di CSS); filter /careers tidak ada di homepage (sub-page tidak diinspeksi terminal).
