# PROMPT FINAL — Radius

Buat replika 1:1 situs Radius (https://threadlinegroup.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header TIDAK sticky (scroll menjauh) | Scroll | Header tidak terlihat di screenshot tengah halaman — header bergeser menjauh saat scroll | header class sticky top-0 z-50 di HTML mentah; transisi warna 150ms (default transition .15s); observasi mencatat header menjauh saat scroll — kemungkinan hide-on-scroll JS | Terverifikasi |
| 2 | Heading distorted/pixelated saat scroll masuk | Scroll | Heading section tampil dengan rendering terdistorsi/piksel saat scroll masuk — terlihat pada "Code directly in the browser, with your agents." (baris bertumpuk/terdistorsi) dan "Make the browser your IDE." (huruf piksel/terdistorsi) | reveal H1 memakai clip-path inline (inset 100% → 0) digerakkan JS; tidak ada durasi animasi clip-path di CSS | Terverifikasi |
| 3 | Mock-up browser berubah konten antar section | Scroll | Mock-up browser berilustrasi berubah konten antar section (tab, panel chat/diff/terminal, dan tampilan worktree berbeda) | hero-window-rise 0,42 detik cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Gambar pending saat first load, lalu decoded | Load | Image check melaporkan 11 decoded dan 26 pending saat first load; di tampilan berikutnya 37 decoded dan 0 pending | tidak ada aturan loading gambar di CSS; 26 gambar pending saat first load lalu decoded (pemuatan browser) | Terverifikasi |
| 5 | FAQ "Good to know." expand/collapse | Klik | Empat pertanyaan FAQ dengan jawaban di page text; tidak diklik — perilaku expand/collapse tidak terverifikasi | tidak ada aturan FAQ/accordion di CSS (0 'faq'/'accordion' di CSS) | BELUM terverifikasi |
| 6 | Tombol Download / Download for macOS / Intel Mac | Klik | Tombol download tidak diklik — tujuan dan perilakunya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 7 | Theme toggle Light theme / Dark theme | Klik | Kontrol tema tidak diklik — perilakunya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 8 | Dropdown / tautan Docs, Changelog, Community | Klik | Tautan header tidak diklik — tujuannya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat; screenshot pertama sudah menampilkan hero termuat | 0 elemen loader di HTML mentah (kata 'loader' hanya di posthog-loader/analytics); keyframe browser-reload-spin 0,5 detik + spinner 0,78 detik linear infinite hanya untuk UI browser di dalam aplikasi | TIDAK ada |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, modal, atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 11 | Video hero | Load | Tidak ada video yang terlihat memutar di hero; hero berupa jendela browser berilustrasi | 0 <video> di HTML mentah | TIDAK ada |
| 12 | Carousel / slider bergerak | Load | Tidak ada carousel atau gerakan slide yang terlihat antar screenshot | 0 'carousel' di CSS; tidak ada slider di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://threadlinegroup.example — dicek terminal 27 Nov 2026, homepage 551.835 byte, CSS 3 file, total 242.212 karakter.
- Font: Inter, DM Sans, DM Mono, Atelia, fkGrotesk (font-family di CSS; file woff2 Next.js).
- Warna token: #171717 (teks utama), #f5f5f5, #1a1a1a, #d4d4d4, #404040; tema gelap #101016 (header-bar-bg dark); aksen macOS #28c840 / #febc2e / #ff5f57.
- Prompt box / elemen utama: H1 "Your browser should be your IDE." class text-4xl md:text-6xl (36px HP / 60px desktop), max-w-[16ch]; header class sticky top-0 z-50; container max-w-[1280px] (nav) / max-w-[1360px] (footer); grid 1 kolom / lg:3.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi default | 150ms | ease | --default-transition-duration:.15s |
| Hero window naik | 0,42 detik | cubic-bezier(.16,1,.3,1) | hero-window-rise |
| Item sidebar build-in | 0,34 detik | ease-out | radius-build-in (hanya UI browser di dalam aplikasi) |
| Shimmer sweep | 0,9 detik | linear infinite | radius-shimmer-sweep |
| Caret berkedip | 1,06 detik | step-end infinite | radius-caret |
| Agent dot pulse | 2 detik | ease-in-out infinite | agent-dot-pulse |
| Agent tab glow pulse | 3,2 detik | ease-in-out infinite | agent-tab-claimed-glow-pulse |
| Reload spin | 0,5 detik | linear | browser-reload-spin |
| Spinner sidebar | 0,78 detik | linear infinite | tabs-sidebar-section-header-spinner-spin |
| Transisi sidebar | 0,12 / 0,2 / 0,22 detik | cubic-bezier(.22,1,.36,1) | --sidebar-motion-fast/row/collapse-duration |
| Tombol + tautan nav + theme toggle | 150ms | (transition-colors, default) | class transition-colors |
- Layout & mobile: breakpoint 40/48/64/80/96rem (640/768/1024/1280/1536px); H1 36px HP / 60px desktop; grid-cols-1 / lg:grid-cols-3; prefers-reduced-motion 10 aturan.
- Yang BELUM TERAMATI: tidak ada aturan FAQ/accordion di CSS; tidak ada elemen loader/cookie/carousel di HTML mentah dan CSS; reveal H1 clip-path digerakkan JS tanpa durasi di CSS; header di HTML sticky top-0 tapi observasi melihat header menjauh saat scroll (kemungkinan hide-on-scroll JS — perlu verifikasi Moy).
