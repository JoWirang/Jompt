# PROMPT FINAL — Threadline North

Buat replika 1:1 situs Threadline North (https://threadlinenorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header penuh menjadi kontrol kecil kanan-atas saat scroll | Scroll | Setelah sekitar 0,7 layar scroll, header penuh hilang; kontrol hitam kecil (logo sunburst + hamburger) tetap fixed kanan-atas; header penuh kembali saat scroll ke atas | Tidak ditiming | Terverifikasi |
| 2 | Fade-in/reveal saat masuk viewport | Scroll | Teks dan tombol tampak samar/ghosted lalu penuh opaque saat masuk viewport (paling jelas tombol hero setelah reload dan label engine platform) | Tidak ditiming | Terverifikasi |
| 3 | Label engine platform 03–05 reveal saat scroll | Scroll | Satu frame tengah-scroll hanya “01 Venture” dan “02 Credit” berlabel, lingkaran “03”, “04”, “05” kosong; label muncul di tampilan berikutnya | Tidak ditiming | Terverifikasi |
| 4 | Screenshot pertama hampir hitam (loader/gambar lambat) | Load | Screenshot pertama saat load hampir seluruhnya hitam tanpa teks loader/logo yang legible; foto hero lalu muncul | tidak ada elemen loader di HTML mentah — 0 <video>; spinner .8s linear infinite (spin) hanya milik lightbox/form Webflow | Terverifikasi |
| 5 | Menu hamburger + kontrol kompak kanan-atas | Klik | TIDAK dibuka — isi menu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tautan/tombol (EXPLORE, INVEST WITH US, dll.) | Klik | TIDAK diklik — tujuan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Loader berteks | Load | Tidak ada teks loader yang terlihat | tidak ada elemen/teks loader di HTML mentah — 5× string 'loading' adalah atribut loading='lazy'/'eager' pada <img> | TIDAK ada |
| 8 | Cookie dialog / consent banner | Load | Tidak ada cookie banner | tidak ada elemen cookie/consent di HTML mentah | TIDAK ada |
| 9 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal | Tidak ada | TIDAK ada |
| 10 | Announcement bar | Load | Tidak ada announcement bar | tidak ada announcement bar di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://threadlinenorth.example — 27 Nov 2026. Homepage 124.767 byte (HTTP 200). 1 file CSS Webflow (shared.css, 167.328 karakter) + 21 blok <style> inline. Total CSS 167.328 karakter + inline. Tidak ada file CSS yang gagal diunduh.
- Font: Messinasans + Geist Mono.
- Warna token: #fafafa, #c8c8c8, #726a4f, #f1f1f1, #1c1c17, #3898ec, #5d6c7b, #0082f3.
- Prompt box / elemen utama: H1 `<h1 class="hero-text">Golf's / Institutional</h1>` — font-size var --_responsive---font-styles--hero-text: clamp 67px–120px (80px / 59px di breakpoint lain), line-height 85%. Navbar: `.navbar_wrapper{position:fixed;top:0;...;max-width:2100px}`, `.navbar{height:48px}`; burger line `transition: background-color 600ms cubic-bezier(0, 0.5, 0.25, 1)`. Fade-in section: `[data-fade-in] > * {opacity:0;will-change:opacity}` (3 elemen memakai data-fade-in) — tanpa durasi transisi di CSS (digerakkan JS/Webflow). 0 `<video>` di HTML mentah. Tidak ada string 'cookie' di HTML mentah. Tidak ada 'announcement' di HTML mentah. Tidak ada elemen `<dialog>`; yang ada adalah modal menu mobile (navbar_modal).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber CSS/HTML |
  |---|---|---|---|
  | Spinner (lightbox/form) | 0.8 detik | linear infinite | animation: .8s linear infinite spin |
  | Transisi warna/transform umum | 160ms / 240ms | cubic-bezier(0.65, 0, 0.35, 1) | transition color/border 160ms; background/border 240ms |
  | Transisi warna/transform (2) | 0.6 detik | cubic-bezier(0, 0.5, 0.25, 1) | transition color/transform 0.6s |
  | Garis burger | 600ms | cubic-bezier(0, 0.5, 0.25, 1) | transition: background-color 600ms (.navbar-burger-line) |
  | Loader / cookie / announcement | tidak ada | — | tidak ada elemen loader/cookie/announcement bar di HTML mentah |
- Layout & mobile: breakpoint Webflow standar 991px / 767px / 479px. Navbar wrapper fixed, max-width 2100px.
- Yang BELUM TERAMATI: durasi pergantian header ke kontrol compact saat scroll (JS/Webflow, tidak ada durasi di CSS); durasi fade-in section (hanya opacity:0 awal di CSS, animasi digerakkan JS); 5× string 'loading' di HTML mentah semuanya adalah atribut loading='lazy'/'eager' pada <img>, bukan elemen loader. Tidak ada nilai yang di-inventarisasi.
