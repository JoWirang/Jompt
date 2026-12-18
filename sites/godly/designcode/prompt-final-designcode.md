# PROMPT FINAL — RelayFlow Plus

Buat replika 1:1 situs RelayFlow Plus (https://relayflowplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam "LOADING PAGE" lalu hero muncul | Load | Saat first load halaman menampilkan layar hitam dengan mark RelayFlow Plus kecil dan teks "RelayFlow Plus" / "LOADING PAGE"; di screenshot berikutnya loader hilang dan hero terlihat. Loader yang sama muncul lagi saat reload | route-loading-scan 1,15 detik ease-in-out infinite | Terverifikasi |
| 2 | Headline hero sebagian tertutup lalu jelas | Load | Di satu screenshot awal hero, headline sebagian tertutup huruf "P" hantu besar dan panel gelap; di screenshot berikutnya hero penuh terlihat jelas | control-word-in 0,76 detik cubic-bezier(.16,1,.3,1) forwards (blur 8px → jelas, translate 12px) | Terverifikasi |
| 3 | Strip nama tools berulang (marquee) | Load | Nama-nama tools muncul dua kali berurutan, konsisten dengan strip scrolling/marquee | course-trusted-marquee 46 detik linear infinite; logo marquee 42 detik linear infinite reverse | Terverifikasi |
| 4 | Kartu testimoni muncul dua kali | Load | Sepuluh kartu testimoni muncul dua kali (berulang) | testimonials-scroll 52 detik linear infinite | Terverifikasi |
| 5 | Kartu template berubah posisi/visibilitas saat scroll | Scroll | Kartu template berubah posisi/visibilitas selagi scroll | course-section-card-enter 0,8 detik cubic-bezier(.22,1,.36,1) both | Terverifikasi |
| 6 | Terminal: teks pixel "DESIGN CODE" lalu copy lengkap | Load | Terminal menampilkan teks pixel besar "DESIGN CODE" di satu tampilan dan copy terminal lengkap di tampilan lain | control-word-in 0,76 detik cubic-bezier(.16,1,.3,1) forwards; control-caret 1,3 detik step-end infinite | Terverifikasi |
| 7 | Angka Signals count-up | Load | Angka Signals terlihat counting up: di satu screenshot "LANDING PAGE TEMPLATES" menunjukkan "2,972" bukan "3,000" dari struktur halaman; satu ekstraksi teks menunjukkan "0" untuk angka-angka itu | founder-stat-ticker-rise 0,76 detik cubic-bezier(.16,1,.3,1) both | Terverifikasi |
| 8 | Timer Black Friday berdetak | Load | Timer hitung mundur berdetak antar capture: "4 days, 4 hours, 38 minutes, and 24 seconds" saat capture pertama, "4 days, 4 hours, 37 minutes, and 30 seconds" setelah reload, "4 days, 4 hours, 37 minutes, and 16 seconds" setelah jeda | offer-countdown-rolodex 0,42 detik cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 9 | Tombol "CLAIM" Product Pass | Klik | Semua tombol "CLAIM" tidak diklik — apa yang terjadi setelah klaim tidak terverifikasi | transisi umum elemen interaktif opacity 0,24 detik ease / border-color 0,18 detik ease (tidak ada aturan khusus tombol CLAIM di CSS) | BELUM terverifikasi |
| 10 | "GET THE PLAYBOOK" | Klik | Tombol tidak diklik dan field email tidak diisi — perilakunya tidak terverifikasi | footer-newsletter-toast-in 0,32 detik cubic-bezier(.16,1,.3,1) both; toast-out 0,22 detik cubic-bezier(.7,0,.84,0) delay 4,35 detik | BELUM terverifikasi |
| 11 | Tombol "SEND" terminal | Klik | Tombol "SEND" terminal tampil disabled dan tidak diklik | course-preview-typing-cursor-blink 0,92 detik step-end infinite; control-caret 1,3 detik step-end infinite; tombol SEND disabled (tidak ada aturan transisi khusus di CSS) | BELUM terverifikasi |
| 12 | Kalender "Previous week" / "Next week" / "TODAY" | Klik | Tombol kalender tidak dipakai — perilakunya tidak terverifikasi | calendar-rsvp-progress 1,1 detik ease-in-out infinite | BELUM terverifikasi |
| 13 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat di halaman mana pun yang dibuka | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 14 | Loader selain "LOADING PAGE" hitam | Load | Tidak ada loader lain yang terlihat selain layar hitam "LOADING PAGE" | tidak ada loader lain di CSS selain route-loading-scan (1,15 detik) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflowplus.example — dicek terminal 27 Nov 2026, homepage 3.013 byte (shell JS SPA — React, konten di-render JS; 0 <h1> di HTML mentah), CSS 1 file, total 791.777 karakter.
- Font: Geist Sans, Inter, JetBrains Mono, Parisienne (file woff2 Geist/Inter/JetBrains Mono).
- Warna token: #050505 (29×), #a78bfa, #c4b5fd, #f4efff, #f5f5f5.
- Prompt box / elemen utama: homepage shell JS (script /assets/index-BirG11p7.js); H1 tidak ada di HTML mentah (di-render JS); 0 <video>, 0 'cookie' di HTML mentah dan CSS.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Loader route scan | 1,15 detik | ease-in-out infinite | route-loading-scan |
| Kata terminal masuk | 0,76 detik | cubic-bezier(.16,1,.3,1) forwards | control-word-in (blur 8px → jelas, translate 12px) |
| Caret terminal | 1,3 detik | step-end infinite | control-caret |
| Kursor ketik preview | 0,92 detik | step-end infinite | course-preview-typing-cursor-blink |
| Marquee tools | 46 detik | linear infinite | course-trusted-marquee |
| Marquee logo | 42 detik | linear infinite reverse | course-trusted-logo-marquee |
| Testimoni scroll | 52 detik | linear infinite | testimonials-scroll |
| Kartu section masuk | 0,8 detik | cubic-bezier(.22,1,.36,1) both | course-section-card-enter |
| Angka stat naik | 0,76 detik | cubic-bezier(.16,1,.3,1) both | founder-stat-ticker-rise |
| Countdown rolodex | 0,42 detik | cubic-bezier(.22,1,.36,1) | offer-countdown-rolodex |
| FAQ beam buka | 0,42 detik | cubic-bezier(.22,1,.36,1) delay 0,16 detik | pricing-faq-beam-open |
| Progress RSVP kalender | 1,1 detik | ease-in-out infinite | calendar-rsvp-progress |
| Toast newsletter masuk | 0,32 detik | cubic-bezier(.16,1,.3,1) both | footer-newsletter-toast-in |
| Toast newsletter keluar | 0,22 detik | cubic-bezier(.7,0,.84,0) delay 4,35 detik | footer-newsletter-toast-out |
| Transisi umum | 0,18–0,32 detik | ease | transition opacity .18s–.32s ease |
- Layout & mobile: breakpoint max-width 767/640px, min-width 768/900/1024px; prefers-reduced-motion 26 aturan; radius tersering 999px (116×), lalu 8px.
- Yang BELUM TERAMATI: seluruh konten di-render JS (H1, harga, copy tidak ada di HTML mentah); tidak ada elemen cookie/loader lain di HTML mentah dan CSS; tidak ada aturan khusus tombol CLAIM/SEND di CSS (hanya transisi umum); durasi exact H1 tidak terurai dari CSS (H1 di-render JS).
