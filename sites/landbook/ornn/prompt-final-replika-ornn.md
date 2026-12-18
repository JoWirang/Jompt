Bangun ulang website Clearway 68 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Figure latar hero berpindah posisi antar screenshot | Otomatis | Figure blur di kiri hero tampak di posisi berbeda di screenshot berurutan — konsisten dengan latar bergerak; durasi, loop, dan format video TIDAK terverifikasi | 1 <video> hero (webm, loop+muted+playsInline, tanpa autoplay di markup — diputar via JS Framer); durasi/loop video tidak ada di CSS | Terverifikasi |
| 2 | Logo strip bergerak (marquee) | Otomatis | Gerakan baris logo TIDAK bisa diverifikasi dari screenshot diam | Tidak ditiming | BELUM terverifikasi |
| 3 | Label tautan berulang ×3 (text-rollover) | Hover | Page text mengulang label tautan tiga kali ("Talk to our team Talk to our team Talk to our team"); TIDAK terverifikasi dengan hover/klik | transisi warna tautan 0,2 detik cubic-bezier(.44,0,.56,1) (CSS); rollover digerakkan JS Framer — durasi rollover tidak ada di CSS | BELUM terverifikasi |
| 4 | Tab widget indeks (H100 / H200 / B200 / A100) berganti angka | Klik | Tab ada di widget; TIDAK diklik saat observasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Chart candlestick bergerak / berubah | Otomatis | Label dan nilai chart gelap TIDAK terbaca di screenshot; gerakan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 7 | Dialog cookie / popup persetujuan | Load | Tidak ada dialog cookie, banner, atau popup | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway68.example (redirect dari https://clearway68.example) — dicek terminal 27 Nov 2026, homepage 463.777 byte, CSS 0 file eksternal — seluruh CSS inline di 5 blok <style>, total 165.867 karakter (blok utama 150.214 karakter).
- Font: FK Roman Standard Regular (body/H1), PP Neue Montreal Medium, Inter, Fragment Mono, Geist Mono; woff2 di framerusercontent.com + Google Fonts (Fragment Mono, Geist Mono).
- Warna token: hitam #050505 (17×), #141414, latar terang #f3f3f3, abu #a6a6a6/#8c8c8c, emas #ad8147.
- Prompt box / elemen utama: H1 preset framer-styles-preset-j42pzt — FK Roman Standard Regular 64px desktop / 58px / 48px / 40px HP, letter-spacing -.075em, line-height 1.1em; header putih sticky; 1 video hero webm (loop+muted+playsInline, tanpa autoplay di markup).
- Durasi & easing:
  | elemen | durasi | easing | sumber (CSS/HTML) |
  | transisi warna tautan | 0,2 detik | cubic-bezier(.44,0,.56,1) | CSS inline (satu-satunya transition di CSS) |
  | video hero | loop+muted+playsInline, tanpa autoplay di markup | — | HTML mentah (diputar via JS Framer) |
- Layout & mobile: breakpoint 810/1100/1200/1728px; H1 40px HP / 48px / 58px / 64px desktop; tidak ada @clearway68, tidak ada marquee di CSS — semua gerakan digerakkan JS/Framer (data-framer).
- Yang BELUM TERAMATI: durasi/loop video hero; durasi marquee logo strip; durasi text-rollover tautan; durasi tab widget indeks; durasi chart; semua nilai animasi Framer (JS, tidak ada di CSS).
