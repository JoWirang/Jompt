# PROMPT FINAL — Echoes Studio Works

Buat replika 1:1 situs Echoes Studio Works (https://echoesstudioworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Huruf H1 hero tumpang-tindih dan bergeser antar capture | Load | Panel hero pertama kosong (H1 belum terlihat); capture berikut huruf H1 terlihat tumpang-tindih dan bergeser (mis. "PLAY HARD" tercampur huruf berulang), isi huruf bervariasi gelap dan pink/oranye terang; setelah reload dan scroll ke atas, H1 lagi-lagi tertangkap dalam keadaan tumpang-tindih | heroTextureOffset 5 detik / 6 detik linear infinite (lapisan ghost H1) + heroScanline 3,2 detik ease-in-out infinite; fadeIn per-huruf 0,05 detik linear (JS-staggered) | Terverifikasi |
| 2 | Header pill putih sticky | Scroll | Pill header putih tetap terlihat di atas di setiap langkah scroll, termasuk di bawah halaman | header position:fixed/sticky terverifikasi di CSS; brand reveal transform 0,6 detik ease; tautan nav color 0,3 detik ease | Terverifikasi |
| 3 | Tombol CONTACT mengambang kanan bawah tetap terlihat | Scroll | Tombol pill putih "CONTACT" tetap fixed di kanan bawah sepanjang scroll | position:fixed bottom 32px right 32px terverifikasi; hover opacity 0,3 detik ease | Terverifikasi |
| 4 | Kartu Capabilities menampilkan deskripsi saat hover/klik | Hover / Klik | Kartu hanya menampilkan nomor dan judul — TIDAK di-hover/diklik, deskripsi (bila ada) tidak terverifikasi | capabilityPulse 6 detik ease-in-out infinite (glow dekoratif kartu); aturan reveal deskripsi saat hover tidak ada di CSS | BELUM terverifikasi |
| 5 | Tautan "VIEW ALL PROJECTS" dan tautan footer (WORK / TALENT / PROFILE / PRIVACY POLICY) | Klik | Tautan TIDAK diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Submit form homepage dan /contact | Klik | Form TIDAK diisi/dikirim — keberhasilan submit tidak terverifikasi | tombol .Form-Btn tanpa aturan transition di CSS | BELUM terverifikasi |
| 7 | Kontrol "内容を確認" pada checkbox privacy policy | Klik | Kontrol TIDAK diklik — isi yang ditampilkannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terlihat | 0 'loader' di CSS; 0 <video> di HTML mentah | TIDAK ada |
| 9 | Cookie banner | Load / Scroll | Tidak ada cookie banner di halaman mana pun | 0 'cookie' di HTML mentah maupun CSS | TIDAK ada |
| 10 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal | 0 <dialog> di HTML mentah; overlay menu mobile animation1 0,2 detik both (bukan pop-up konten) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://echoesstudioworks.example — dicek terminal 27 Nov 2026, homepage 50.343 byte, CSS 1 file (assets/style.css), total 86.757 karakter.
- Font: "Reddit Sans", "Noto Sans JP", "Zen Kaku Gothic New", "Orbitron", "IBM Plex Mono" (monospace). H1 memakai Reddit Sans/Orbitron.
- Warna token: #fff (20×), #333, #ff7148 (oranye), #46ffd2 (mint), #ffd653 (kuning), #f3ebe4 (krem latar), #52987b (hijau tombol), #10212e.
- Prompt box / elemen utama: hero `.front-hero__headline` (H1) font-size clamp(3.2rem, 8vw, 6.75rem), line-height 0.88, huruf diisi tekstur foto (background-clip: text, GIF media.giphy.com); header `.site-header` position:sticky top 1.5rem (desktop) / fixed (mobile), pill putih blur 20px, max-width 1240px; tombol CONTACT `.floating-contact` position:fixed bottom 32px right 32px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | H1 ghost layers (heroTextureOffset) | 5 detik / 6 detik | linear infinite (satu reverse) | style.css (.front-hero__headline::before/::after) |
  | H1 scanline (heroScanline) | 3,2 detik | ease-in-out infinite | style.css (.front-hero__headline span::before) |
  | H1 per-huruf fadeIn | 0,05 detik | linear both (JS-staggered) | style.css (class fadeIn) |
  | Hero card enter (heroEnter) | 0,9 detik | ease both | style.css (.hero-card) |
  | Hero fallback shift | 12 detik | ease-in-out infinite alternate | style.css (.front-hero__visual-fallback) |
  | Hero scanlines | 6 detik | linear infinite | style.css (.front-hero__scanlines) |
  | Hero texture | 8 detik | linear infinite | style.css |
  | Marquee hero (marqueeSlide) | 18 detik | linear infinite | style.css (.hero-marquee__track) |
  | Works flow (worksFlow) | 40 detik | linear infinite | style.css (.flowing-works__track) |
  | Capability pulse | 6 detik | ease-in-out infinite | style.css (.capability-card__pulse) |
  | Glitch members banner | 1,2 detik | ease-in-out infinite | style.css (.members-banner__glitch::after) |
  | Hero slider track | 0,8 detik | cubic-bezier(0.2, 0.7, 0.3, 1) | style.css (.hero-slider__track) |
  | Hero image hover scale | 4,5 detik | ease (transform) / filter 1,2 detik | style.css (.hero-card figure img) |
  | Transisi umum | 0,25–0,7 detik | ease | style.css (hover/opacity/transform) |
  | Menu mobile (animation1) | 0,2 detik | both | style.css |
  | Dropdown fade (opa1) | 0,5 detik, delay 0,1 detik | both | style.css |
- Layout & mobile: container max-width 1400px / 1240px (header) / 1200px; H1 3.2rem–6.75rem desktop, ≤720px clamp(2.4rem, 9.5vw, 3.2rem), lebih kecil clamp(1.9rem, 8.5vw, 2.8rem); hero min-height clamp(520px, 82vh, 760px); breakpoint max-width 960/900/880/768/720/640/600/520/480px; radius hero card 28px, pill 999px.
- Yang BELUM TERAMATI: 0 'cookie' di HTML mentah maupun CSS (tidak ada cookie banner); 0 'loader' di CSS; 0 <video> di HTML mentah; 0 <dialog> di HTML mentah; durasi reveal deskripsi kartu Capabilities saat hover tidak ada di CSS; durasi submit form (tombol .Form-Btn tanpa transition di CSS); easing default transition tidak didefinisikan sebagai token (transisi ditulis per-elemen 0,25–0,7 detik ease).
