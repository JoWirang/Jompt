Bangun ulang website MetricFlow Collective agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hilang saat scroll (tidak sticky) | Scroll | Header putih hanya terlihat di screenshot paling atas; di SEMUA screenshot saat scroll ke bawah (semua langkah 0,5 halaman dari hero sampai footer) header TIDAK terlihat — tidak ada bar, logo, nav, atau tombol "Log in" di atas viewport | Tidak ditiming | Terverifikasi |
| 2 | Logo strip bergerak / marquee | Otomatis | Strip logo satu baris yang meluber ke tepi kanan; apakah strip bergerak/marquee TIDAK terverifikasi dari stills dan tidak ada gerakan yang teramati antar screenshot | Tidak ditiming | BELUM terverifikasi |
| 3 | Dropdown menu (Products / Solutions / Developer / Resources) | Klik | Menu dropdown TIDAK dibuka; isinya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 4 | Accordion FAQ di /pricing (11 pertanyaan) | Klik | Sebelas pertanyaan tampil collapsed; TIDAK ADA yang diklik, jadi jawaban TIDAK terlihat (hanya snippet terpotong di page text) | Tidak ditiming | BELUM terverifikasi |
| 5 | Form kontak langkah 1 → 2 → 3 | Klik / Isi | Form 3 langkah di iframe; hanya langkah 1 ("Your email") yang terlihat — field langkah 2 ("Your info") dan 3 ("Complete") TIDAK terverifikasi karena tidak ada yang diisi/diklik | Tidak ditiming | BELUM terverifikasi |
| 6 | "Load More" di /blog | Klik | Tombol "Load More" (dua kali: All posts dan Discover more) TIDAK diklik; post tambahan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Animasi count-up statistik (200M+, $25B+) | Load / Scroll | Angka statistik tampil sebagai nilai akhir di screenshot; TIDAK ADA count-up yang terlihat berlangsung dan durasinya TIDAK terukur | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader, spinner, progress bar, atau splash screen di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |
| 9 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, teks persetujuan, tombol accept/reject, atau pop-up di screenshot maupun page text di halaman mana pun | Tidak ada | TIDAK ada |
| 10 | Video autoplay | Otomatis | Tidak ada video autoplay, chart bergerak, atau efek hover yang teramati (tidak ada yang di-hover/diklik) | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metricflowcollective.example — dicek terminal 27 Nov 2026, homepage 667.496 byte, CSS 0 file eksternal; seluruh CSS inline di 8 blok <style> (total 246.521 karakter). Situs Framer.
- Font: FFF Acid Grotesk Normal/Bold (display) + Geist + Fragment Mono (Google Fonts); woff2 di framerusercontent.com / fonts.gstatic.com.
- Warna token: #000, #fff, #010110, #f8f9fc, #09f (link), #111117.
- Prompt box / elemen utama: tidak ada form prompt; tombol pill hitam/outline (tanpa nilai transisi di CSS).
- Durasi & easing: TIDAK ADA satu pun transition / animation / @metricflowcollective di CSS (0 transition, 0 animation shorthand, 0 keyframes) — semua gerakan digerakkan Framer Motion (JS); tidak ada nilai durasi di CSS/HTML. Ticker logo (.ticker-item) digerakkan JS (ul SSR opacity:0, transform:translateX(-8px)) — tanpa durasi di CSS.
- Layout & mobile: H1 58px FFF Acid Grotesk Normal, line-height 64px, letter-spacing -.03em (framer-styles-preset-gas5vo); breakpoint Framer 810/1200/1440/1520/1680/2000/2560px; radius tersering 8px, lalu 6px/12px.
- Yang BELUM TERAMATI: semua durasi animasi (header hilang saat scroll, marquee logo, dropdown, accordion FAQ, form kontak, Load More, count-up statistik) — tidak ada nilainya di CSS; hanya bisa diukur dari JS Framer Motion, di luar cakupan inspeksi terminal ini. 0 <video> di HTML mentah.
