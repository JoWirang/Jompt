Bangun ulang website Forma Studio Prime agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Jam London &amp; New York di header berdetik | Load | Jam header hidup: detik bergerak; load pertama London 13:18:31 / New York 08:18:31, setelah reload London 05:25:03 / New York 00:25:03 | 1 detik per tick (jam diperbarui tiap detik — terverifikasi dari pembacaan jam; interval JS tidak tercantum di CSS/HTML mentah) | Terverifikasi |
| 2 | Warna header berubah mengikuti latar | Scroll | Header hitam di atas putih, putih di atas hero gelap dan kartu gelap | Tidak ditiming | Terverifikasi |
| 3 | Kartu mengambang "Book a call" &amp; "Ornn — New Case Study" mengikuti scroll | Scroll | Dua kartu terlihat di kanan atas di sebagian besar halaman; kartu "Ornn" menghilang di view Pricing/footer, hanya "Book a call" yang tersisa | Tidak ditiming | Terverifikasi |
| 4 | Gambar kartu kerja dimuat | Load | Gambar kartu tampil sebagai kotak hitam solid dan dilaporkan masih loading ("pending") saat capture; konten/warna gambar TIDAK terverifikasi | 9 <video> di HTML mentah (loop + muted + playsInline; 1 autoplay) — kartu kerja memakai video, bukan gambar statis | BELUM terverifikasi |
| 5 | Klien di bawah "Our team have worked with" | Load | Area di bawah label kosong/putih di screenshot; klien mana yang ditampilkan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Video / media bergerak di hero | Load | Hero adalah foto buram / latar gerak buram; animasi TIDAK terverifikasi | 0 <video> di hero (latar hero foto buram); 9 <video> di halaman, 1 autoplay (t0dDClERHnG6qQvachc9iGetLA.webm, section Video) | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 8 | Dialog cookie / popup | Load | Tidak ada dialog cookie atau popup | tidak ada elemen dialog/cookie di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://formastudioprime.example — dicek terminal 27 Nov 2026, homepage 509.782 byte, CSS 0 file eksternal — seluruh CSS di 4 blok <style> inline, total 119.865 karakter (situs Framer).
- Font: Inter (default Framer) + SF Pro Display + GT Standard L Medium (H1) + Passenger Sans Regular; file woff2 di framerusercontent.com.
- Warna token: #000 (28×), #ceced0 (15×), #fff; radius 12px.
- Prompt box / elemen utama: H1 preset svxpq2, font "GT Standard L Medium", 48px desktop / 32px breakpoint kecil; kata-kata intro memakai inline transition opacity 0,6 detik cubic-bezier(0.4,0,0.2,1) 0s (62 kemunculan).
- Durasi & easing:
  | reveal kata intro | 0,6 detik | cubic-bezier(0.4,0,0.2,1) | inline style HTML |
  | jam header | 1 detik per tick | — | terverifikasi dari pembacaan jam; interval JS tidak tercantum di CSS/HTML mentah |
  | (tidak ada @formastudioprime / animation shorthand di CSS) | — | — | semua gerakan lain digerakkan JS Framer |
- Layout & mobile: breakpoint Framer 810 / 1000 / 1800px; container max 1800px; H1 48px desktop / 32px ≤809px.
- Yang BELUM TERAMATI: 9 elemen `<video>` di HTML mentah (8 sumber unik; semuanya loop + muted + playsInline; hanya 1 dengan atribut autoplay — t0dDClERHnG6qQvachc9iGetLA.webm di section "Video"; showreel yA3ywrkkBeBfb0gfQ7ccZhh11s.webm TANPA autoplay) — observasi browser mencatat "tidak ada video autoplay atau elemen bergerak" dan kartu kerja sebagai kotak hitam; hero sendiri 0 <video> (latar foto buram). Tidak ada elemen loader di HTML mentah. Tidak ada elemen dialog/cookie di HTML mentah. Warna header berubah mengikuti latar dan kartu mengambang mengikuti scroll — scroll-linked, tanpa durasi di CSS.
