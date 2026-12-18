# PROMPT FINAL — Note & Type Studio

Buat replika 1:1 situs Note & Type Studio (https://notetypestudio.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar termuat bertahap | Load | Saat load pertama browser melaporkan 1 decoded dan 20 pending HTML images; pada observasi berikutnya 21 decoded, 0 pending, 0 unavailable | gambar dimuat tanpa animasi/transisi di CSS (0 'transition'/'animation' di CSS + HTML) | Terverifikasi |
| 2 | Scroll tidak menggerakkan konten | Scroll | Tiga langkah scroll 0,7 layar tidak menggerakkan konten; halaman muat dalam satu viewport | halaman satu viewport, layout tabel; 0 animasi/scroll di CSS | Terverifikasi |
| 3 | Loader / spinner | Load | Tidak ada loader overlay, spinner, atau progress indicator yang terlihat | tidak ada elemen loader di HTML mentah; 0 'loader' di CSS | TIDAK ada |
| 4 | Cookie dialog / banner | Load | Tidak ada cookie banner, pop-up, atau sign-in prompt yang terlihat | tidak ada elemen cookie di HTML mentah; 0 'cookie' di CSS | TIDAK ada |
| 5 | Pop-up | Load / Scroll | Tidak ada pop-up yang terlihat | tidak ada elemen pop-up/modal di HTML mentah | TIDAK ada |
| 6 | Animasi grafis tengah | Load | Grafis tengah, wordmark, dan navigasi statis di setiap screenshot | tidak ada animasi di CSS (0 @notetypestudio, 0 animation) | TIDAK ada |
| 7 | Video hero | Load | Tidak ada video player yang terlihat; grafis tengah statis | 0 <video> di HTML mentah | TIDAK ada |
| 8 | Announcement bar | Load | Tidak ada announcement bar yang terlihat | tidak ada announcement bar di HTML mentah | TIDAK ada |
| 9 | Header sticky | Scroll | Tidak ada header konvensional; halaman berupa layout tabel tunggal yang muat satu viewport | tidak ada header di HTML mentah (layout tabel, navigasi berupa gambar) | TIDAK ada |
| 10 | Hover / rollover / animasi state | Hover | Tidak ada elemen yang di-hover atau diklik, dan tidak ada gerakan antar screenshot — perilaku rollover tidak dapat dikonfirmasi | a:hover hanya ganti warna, tanpa transisi di CSS | BELUM terverifikasi |
| 11 | Sub-halaman "people" dan "client list" di /about | Klik | Kedua sub-halaman tidak dibuka (bukan bagian tugas) — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Peta "open map page" di /contact | Klik | Gambar peta dan tautan "open map page" tidak diklik — apakah mengarah ke peta yang berfungsi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://notetypestudio.example — dicek terminal 27 Nov 2026, homepage 6.765 byte, CSS 1 file, total 1.949 karakter (+ 1 blok <style> inline, 269 karakter).
- Font: Arial, Helvetica, sans-serif (satu-satunya font; tidak ada file woff2).
- Warna token: link #333333 (unvisited), #3333cc (visited), #330000 (active), #330033 (hover); teks #444444; latar merah berasal dari gambar, bukan CSS.
- Prompt box / elemen utama: layout tabel satu viewport, navigasi berupa gambar; tidak ada header konvensional; tidak ada H1 di HTML mentah.
- Durasi & easing: TIDAK ADA — 0 transition, 0 animation, 0 @notetypestudio di CSS + HTML; satu-satunya perubahan visual adalah a:hover ganti warna (tanpa transisi).
- Layout & mobile: tidak ada breakpoint/media query di CSS; font-size 12px (p.main), 10px (submenutext), 14px (peoplelinks).
- Yang BELUM TERAMATI: semua durasi — situs statis tahun 2010, tidak ada animasi apa pun di code; isi sub-halaman people/client list dan peta tidak dicek (di luar tugas observasi).
