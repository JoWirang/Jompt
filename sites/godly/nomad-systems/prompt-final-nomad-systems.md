# PROMPT FINAL — nomad-systems

Buat replika 1:1 situs nomad-systems (https://fieldnotespress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Rotasi otomatis tab "System types" (hero-tabs-autorotate) | Load | Tab terpilih berpindah sendiri dari "Fixed" ke "Off-grid" dalam sekitar 30 detik tanpa klik; thumbnail terpilih diberi border oranye dan caption di samping berubah | tidak tercatat | Terverifikasi |
| 2 | Sticky header | Scroll | Header tetap di atas viewport saat halaman di-scroll; announcement bar scroll menjauh di atasnya | header position:sticky (terverifikasi di CSS) | Terverifikasi |
| 3 | Video hero (hero-video) | Load | Di browser observasi tidak terlihat video — hero tampak sebagai foto diam; di HTML mentah ada 1 elemen <video> (muted, loop, preload none) | 1 <video> di HTML mentah (muted, loop, preload none); transisi opacity 1s | BELUM terverifikasi |
| 4 | Zoom lambat (kb) | Load | Skala gambar 1.02 → 1.14 dengan geser, bolak-balik; foto hero tidak terlihat berubah antar capture browser | 22s, ease-in-out infinite alternate | BELUM terverifikasi |
| 5 | Fade-in (fadein) | Load | Elemen tiba dari opacity 0 dan skala 1.04 ke opacity 1; tidak ada frame tengah animasi yang tertangkap di screenshot | 0,5s / 0,6s | BELUM terverifikasi |
| 6 | Pulse (pulse) | Load | Bayangan hijau berdenyut (box-shadow 0 0 0 18px, transparan); elemen pemakai tidak teridentifikasi dari CSS | 2s infinite | BELUM terverifikasi |
| 7 | Section reveal (reveal) | Scroll | Section tiba saat di-scroll ke viewport; tidak ada fade/slide yang tertangkap mid-motion di screenshot | 0,8s, cubic-bezier(.2,.7,.2,1) | BELUM terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang terlihat | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 9 | Cookie dialog | Load | Tidak ada dialog cookie yang muncul di titik mana pun | 0 elemen cookie di HTML mentah | TIDAK ada |
| 10 | Reload mengembalikan posisi scroll | Load | Setelah reload, viewport tetap dekat footer (posisi scroll dipulihkan), tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 11 | Indikator "SCROLL" vertikal | Load | Terlihat di kanan bawah hero; tidak terlihat bergerak | tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnotespress.example — dicek terminal 28 Nov 2026, homepage 27.372 byte, CSS 1 file, total 33.631 karakter.
- Font: Barlow (400/500/600/700). File woff2: barlow-400.woff2, barlow-500.woff2, barlow-600.woff2, barlow-700.woff2. Heading: 'Barlow Condensed', 'Arial Narrow', sans-serif.
- Warna token: --amber #e39a35; navy #061c28; #1b1205; #a9c3d0; #b5cbd6; #e8eff2; #0a3043; #13465f.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage (0 <form> di HTML mentah). Elemen utama: header .hdr position:sticky, top 0, z-index 50, background rgba(6,28,40,.82), backdrop-filter blur 14px; H1 font-size clamp(48px, 6.4vw, 100px), max-width 15ch, uppercase, weight 700, em oranye display block; hero-video opacity 0 → 1 saat class .ready, transition opacity 1s.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Fade-in (fadein) | 0,5s / 0,6s | tidak tercatat | CSS |
  | Zoom lambat (kb) | 22s | ease-in-out infinite alternate | CSS |
  | Pulse (pulse) | 2s | infinite | CSS |
  | Hero video muncul (.hero-video.ready) | 1s | opacity (transition) | CSS |
  | Section reveal | 0,8s | cubic-bezier(.2,.7,.2,1) | CSS |
  | Transisi umum | 0,2s / 0,22s / 0,25s / 0,3s / 0,35s / 0,4s / 0,6s / 0,7s / 0,8s | cubic-bezier(.2,.7,.2,1) | CSS |
  | Sticky header | tanpa durasi (position:sticky) | — | CSS |
- Layout & mobile: container .wrap width min(1280px, calc(100% - 40px)); H1 clamp(48px, 6.4vw, 100px); breakpoint max-width 1020 / 1180 / 980 / 900 / 700 / 560px, min-width 1021px; radius tersering 999px, lalu 22px, 18px, 12px; prefers-reduced-motion:reduce 1 aturan (animation/transition none).
- Yang BELUM TERAMATI: durasi/interval rotasi tab hero (tidak ada di CSS); easing fade-in dan pulse (tidak tercatat di CSS); elemen pemakai animasi pulse (tidak teridentifikasi dari CSS); H1 sub-page (aturan h1 kedua clamp(54px, 7vw, 104px), halaman pemakai tidak teridentifikasi); video hero — 1 elemen <video> di HTML mentah (class "hero-video", muted, loop, playsinline, preload="none", poster foto trailer La Marque, data-src "/assets/video/mast-raise.mp4") tetapi tidak terlihat di browser observasi (hero tampak foto diam) — menunggu verifikasi Moy; 0 cookie / loader / spinner / dialog di HTML mentah; 0 <form> di HTML mentah.

## GENERATION PROMPT

Bangun replika nomad-systems dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
