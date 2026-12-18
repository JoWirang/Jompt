# PROMPT FINAL — ezekiel-aquino

Buat replika 1:1 situs ezekiel-aquino (https://baselinestudionine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scroll tidak mengubah tampilan homepage | Scroll | Dua langkah scroll ~0,7 layar tidak mengubah posisi teks, grafik partitur, "Play", "©2026", atau "Information"; tidak ada section tambahan yang muncul | 0 transition/animation di CSS; gerakan digerakkan JS (canvas generatif) | Terverifikasi |
| 2 | Reload tidak mengubah teks, layout, atau posisi kontrol | Load | Setelah reload, teks, judul tab, URL, layout, posisi "Play"/"Information"/"©2026", dan bentuk grafik partitur tampak tidak berubah | 0 transition/animation di CSS; perubahan digerakkan JS | Terverifikasi |
| 3 | Grafik partitur tampak ter-render penuh di screenshot | Load | Grafik partitur hitam di atas abu-abu muda tampak ter-render penuh; 0 gambar HTML decoded/pending/unavailable dilaporkan browser | Grafik partitur adalah <canvas> position:fixed (di-render JS); 0 animasi di CSS | Terverifikasi |
| 4 | Tombol "Play" | Klik | Tombol "Play" tidak diklik — apakah memutar audio, mengubah label, atau memutar grafik tidak terverifikasi | Tombol Play <button> tanpa aturan transition di CSS | BELUM terverifikasi |
| 5 | Link "Information" | Klik | "Information" tidak diklik — tujuan dan panel/halaman yang dibukanya tidak terverifikasi | Link /information tanpa aturan transition di CSS | BELUM terverifikasi |
| 6 | Link "Baseline Studio Nine" (header) dan link 404 ("→ Homepage" / "→ Old site (2019)" / "→ Instagram") | Klik | Tidak satu pun link diklik — tujuannya tidak terverifikasi | Link header/404 tanpa aturan transition di CSS | BELUM terverifikasi |
| 7 | Perubahan detail generatif partitur antar reload | Load | Notasi individual tidak ditranskrip atau dibandingkan note per note, jadi perubahan detail generatif tidak dapat dikonfirmasi atau disangkal | Notasi generatif digerakkan JS; 0 animasi di CSS | BELUM terverifikasi |
| 8 | Panel informasi tersembunyi di balik "Information" | Klik | Apakah ada panel/menu/konten tersembunyi di balik kontrol tidak terverifikasi | Link Information mengarah ke /information (bukan panel); 0 <dialog> di HTML mentah | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, cookie dialog, consent, atau pop-up yang terlihat | 'loader' hanya string 'scriptLoader' di data Next.js; 0 elemen loader di HTML mentah | TIDAK ada |
| 10 | Menu navigasi konvensional | Load | Tidak ada menu navigasi, search box, sign-in, atau cart yang legibly visible | 0 <nav> di HTML mentah; 0 elemen menu/search/sign-in/cart | TIDAK ada |
| 11 | Section tambahan di bawah hero | Scroll | Tidak ada section kedua/ketiga — homepage hanya satu layar | 0 <section> di HTML mentah; homepage hanya 1 layar | TIDAK ada |
| 12 | Video di homepage | Load | Tidak ada video yang terverifikasi di homepage | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://baselinestudionine.example — dicek terminal 27 Nov 2026, homepage 5.986 byte, CSS 1 file, total 2.367 karakter (+ 8 blok <style> inline, 1.321 karakter).
- Font: Basel Grotesk (woff/woff2), Ogg Regular Italic (woff/woff2), Bravura (notasi musik, woff2).
- Warna token: background #f4f4f4 (--bgColor); teks hitam/putih mix-blend-mode:difference.
- Prompt box / elemen utama: tidak ada prompt box. H1 Basel Grotesk 1rem (32px ≥720px / 22px ≤720px root font-size); canvas `.canvas` position:fixed (grafik partitur generatif, di-render JS); header fixed top, mix-blend-mode:difference; tombol Play `<button>` tanpa transition.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Semua gerakan | 0 transition, 0 animation, 0 @baselinestudionine di seluruh CSS | — | CSS 2.367 karakter + 8 blok <style> inline |
| Grafik partitur | digerakkan JS (canvas) | — | `<canvas class="canvas">` position:fixed |
| Tombol Play / link | tanpa aturan transition di CSS | — | 1 `<button>`, 2 `<a>` di HTML mentah |
| Loader | 'loader' hanya string 'scriptLoader' di data Next.js | — | 0 elemen loader di HTML mentah |
| Video | 0 `<video>` di HTML mentah | — | — |
| Menu navigasi | 0 `<nav>`, 0 `<section>` di HTML mentah | — | — |

- Layout & mobile: breakpoint 720px (html font-size 32px ≥720px / 22px ≤720px); --padding 8px; html overflow:hidden; H1 1rem.
- Yang BELUM TERAMATI: durasi/perubahan detail generatif partitur antar reload (JS, tidak ditranskrip); perilaku tombol Play dan link Information (tidak diklik saat observasi).
- CATATAN PENTING (temuan vs observasi): tidak ada yang bertentangan — 0 video, 0 loader, 0 cookie, 0 menu konsisten dengan observasi browser.
