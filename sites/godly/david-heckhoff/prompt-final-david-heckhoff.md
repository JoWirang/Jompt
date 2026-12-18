# PROMPT FINAL — Aurelia Lab Press

Buat replika 1:1 situs Aurelia Lab Press (https://aurelialabpress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader beige kubus "</>" saat first load, lalu hilang ke hero | Load | Saat first load, loader beige polos memenuhi layar, hanya kubus gelap berisi "</>", tanpa teks; lalu hilang dan hero tampil | preloader opacity .3s ease-in-out (.preloader, fade-out) | Terverifikasi |
| 2 | Loader beige kubus "</>" muncul lagi setelah reload | Load | Setelah reload, loader beige kubus "</>" yang sama muncul lagi, lalu hilang ke hero yang sama | preloader opacity .3s ease-in-out (.preloader, fade-out) | Terverifikasi |
| 3 | Karakter hero naik ke tampilan dari bawah frame | Scroll | Di antara screenshot berurutan, karakter hero naik ke tampilan dari bawah frame | tidak ada aturan animasi hero di CSS (karakter 3D digerakkan JS/WebGL) | Terverifikasi |
| 4 | Karakter hologram berubah seiring scroll (kaki saja → kepala padat → figur holografik penuh) | Scroll | Karakter hologram berubah dari kaki saja, ke kepala padat dengan badan holografik, ke figur holografik penuh, seiring counter 000 → 050 → 080 → 100 | scroll-linked, view-driven (JS/WebGL), tanpa durasi waktu di CSS (0 animation-timeline/scroll-timeline di CSS) | Terverifikasi |
| 5 | Badge "WEB DEVELOPER" ter-render sebagian di beberapa capture, lengkap di capture lain | Load | Badge "WEB DEVELOPER" terpotong/ter-render sebagian di beberapa capture awal dan lengkap di capture berikutnya | Tidak ditiming | Terverifikasi |
| 6 | Tombol "GET IN TOUCH" | Klik | Tombol "GET IN TOUCH" tidak diklik — tujuannya tidak terverifikasi | background-color .1s ease-in-out, color .1s ease-in-out (.button-wrapper) | BELUM terverifikasi |
| 7 | Tautan pill "ABOUT" / "PROJECTS" / "CONTACT" di header | Klik | Tautan pill header tidak diklik — tujuannya tidak terverifikasi | color .1s ease-in-out (.header-link) | BELUM terverifikasi |
| 8 | Tombol suara bundar "Enable sounds" | Klik | Tombol suara tidak diklik — perilakunya tidak terverifikasi | transform .2s ease-in-out, opacity .2s ease-in-out (ikon volume) | BELUM terverifikasi |
| 9 | Tautan proyek (CubeWar, Quibbo, Sharkie, WebGL Particles, Pokédex) | Klik | Tautan proyek tidak diklik — tujuannya tidak terverifikasi | opacity .1s ease-in-out, transform .1s ease-in-out (.preview-card) | BELUM terverifikasi |
| 10 | Tile "Start a new project" (+) | Klik | Tile "Start a new project" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Ikon tautan "Go to Mail" / "Go to Github" / "Go to Linkedin" / "Go to X" | Klik | Keempat ikon tautan tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aurelialabpress.example — dicek terminal 27 Nov 2026, homepage 3.745 byte, CSS 1 file (assets/BYmwxED6.css), total 55.592 karakter.
- Font: ProFontWindows + Urbanist (woff2 di HTML: pro-font-windows-400/700, urbanist-400/700/900).
- Warna token: beige loader #f5efe6 (--color-beige-400), teks #2d2a24, oranye #ff8400, biru #0086bb / #2b4169, putih #ffffff.
- Prompt box / elemen utama: tidak ada prompt box; header position:fixed; 0 <h1> di HTML mentah (di-render JS); 0 <video> di HTML mentah; 0 'cookie' di HTML mentah dan CSS.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Preloader (.preloader) | opacity .3s | ease-in-out | CSS |
| Preloader SVG | transform .2s, opacity .2s | cubic-bezier(.165,.84,.44,1) (--ease-power2-in) | CSS |
| Transisi route / wrapper | .5s | cubic-bezier(.6,0,.25,1) (--transition-route-duration / --ease-smooth) | CSS |
| Judul hero proyek | .5s | cubic-bezier(.6,0,.25,1) | CSS (project-hero-title-visible) |
| Ikon scroll (scrollIconDot, swipeUp) | 1s infinite | — | CSS |
| Tombol (.button-wrapper) | .1s | ease-in-out | CSS |
| Tautan header (.header-link) | .1s | ease-in-out | CSS |
| Ikon volume | .2s | ease-in-out | CSS |
| Kartu proyek (.preview-card) | .1s | ease-in-out | CSS |
| Transisi umum | .1s/.2s/.3s/.4s | ease-in-out (36×, tersering) | CSS |

- Layout & mobile: breakpoint min-width 480/840/1024/1280/1600 px; radius tersering 50% (10×), 100px (7×); H1 tidak ada di HTML mentah (di-render JS).
- Yang BELUM TERAMATI: durasi naiknya karakter hero 3D (WebGL, tanpa aturan animasi hero di CSS); durasi perubahan hologram scroll-linked (0 animation-timeline/scroll-timeline di CSS, digerakkan JS/WebGL); durasi render badge "WEB DEVELOPER" (tidak ada aturan badge di CSS); perilaku tile "Start a new project" dan ikon tautan sosial (tidak diklik saat observasi; tidak ada aturan spesifik yang terverifikasi untuk keduanya di CSS).
