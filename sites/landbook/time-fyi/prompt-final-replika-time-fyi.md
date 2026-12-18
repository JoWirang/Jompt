Bangun ulang website vantagegridtwo.example agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Konten demo panel zona waktu berubah / replay antar tampilan | Otomatis | Page text mencatat "London 09:00", "New York 04:00", "Tokyo 17:00", sementara screenshot berikutnya menunjukkan "13:00", "08:00", "21:00" untuk kota yang sama — demo berubah/replay; penyebab dan timing TIDAK terverifikasi | Tidak ditiming | Terverifikasi |
| 2 | Tombol "Replay" di panel demo | Klik | Tombol "Replay" terlihat di empat panel demo; TIDAK diklik saat observasi | Tidak ditiming | BELUM terverifikasi |
| 3 | Tab-tab section berganti konten (Plan your week, Time zones, Booking, Assistant) | Klik | Tab-tab terlihat (5 + 4 + 6 + 6); TIDAK ADA yang diklik — hanya tab pertama tiap section yang terlihat | assistant-dot 1,1 detik ease-in-out infinite + assistant-shimmer 1,6 detik linear infinite (indikator panel demo Assistant, CSS); pergantian tab digerakkan JS — durasi transisi tab tidak ada di CSS | BELUM terverifikasi |
| 4 | Mode demo hero ("One-off scheduling", "Booking page") berganti | Klik | Mode "Tasks" expanded; dua mode lain collapsed dan TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 5 | Toggle Monthly / Yearly mengubah harga | Klik | Toggle "Monthly" dan "Yearly Save 11%" terlihat; TIDAK ADA yang diklik | Tidak ditiming | BELUM terverifikasi |
| 6 | FAQ accordion membuka jawaban | Klik | 9 pertanyaan collapsed; TIDAK ADA yang diklik sehingga jawaban TIDAK terlihat | buka/tutup 150ms (grid-template-rows, default transition-duration situs .15s, CSS) | BELUM terverifikasi |
| 7 | Garis "now" merah di demo hero bergerak | Otomatis | Garis "now" merah dan blok event statis di screenshot yang diambil; gerakan TIDAK teramati | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 9 | Dialog cookie / popup persetujuan | Load | Tidak ada dialog cookie, banner, atau popup | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vantagegridtwo.example — dicek terminal 27 Nov 2026, homepage 150.528 byte, CSS 1 file, total 167.297 karakter (root-F269NHZe.css).
- Font: Geist (sans, woff2 geist-latin-wght-normal) + Geist Mono (woff2); default font-family system stack (-apple-system, Segoe UI, Roboto, Helvetica Neue, Arial).
- Warna token: teks #141414 (60×), aksen merah #e8604c (22×), hijau #2e9b5f, #c53d2a, biru #3b7be8, ungu #7a5ae0; --cal-accent #141414/#e8604c/#eb5757.
- Prompt box / elemen utama: H1 text-[46px] HP / sm:text-[64px] / lg:text-[68px], leading 1.06, tracking -0.05em; ikon di H1 transition-transform duration-500 ease cubic-bezier(0.34,1.56,0.64,1), hover scale-115; container max-w-[1080px]; grid 1 kolom HP / md:2 / lg:3 (kalender 7 kolom).
- Durasi & easing:
  | elemen | durasi | easing | sumber (CSS/HTML) |
  | transisi default | 150ms | — | CSS (--default-transition-duration:.15s) |
  | transisi umum (hover/fokus) | 0,12 detik | ease | CSS |
  | FAQ accordion buka/tutup | 150ms (default) | default | CSS (grid-template-rows, transition-[grid-template-rows]) |
  | indikator mengetik assistant (assistant-dot) | 1,1 detik, infinite | ease-in-out | CSS |
  | shimmer assistant (assistant-shimmer) | 1,6 detik, infinite | linear | CSS |
  | skeleton pulse | 1,5 detik, infinite | ease-in-out | CSS |
  | list reveal | 0,15 detik | ease-out | CSS |
  | date picker fade/slide (rdp-*) | 0,3 detik | — | CSS (--rdp-animation_duration:.3s) |
  | spin / pulse | 1 detik / 2 detik, infinite | linear / cubic-bezier(.4,0,.6,1) | CSS |
  | 0 <video> di HTML mentah | — | — | HTML mentah |
- Layout & mobile: breakpoint 40/48/64/80/96rem; radius tersering 999px, 6px, 5px; prefers-reduced-motion: reduce ada (2 aturan).
- Yang BELUM TERAMATI: durasi replay demo panel (JS); durasi pergantian tab section (JS); durasi toggle Monthly/Yearly (JS); gerakan garis "now" merah (statis di screenshot; tidak ada animasi di CSS).
