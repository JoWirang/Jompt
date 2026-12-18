# PROMPT FINAL — Stackline West

Buat replika 1:1 situs Stackline West (https://stacklinewest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kata H1 berputar (rotating word) | Load | H1 "Documentation built for" diikuti kata yang berputar: di page text pertama kata itu "agents"; di screenshot kata sering tidak ada, hanya kursor ketik setelah "built for"; setelah reload kata kembali "agents" | kursor ketik blink 1 detik step-end infinite (developers-write-cursor-blink); kata berputar digerakkan JS, durasi rotasi tidak ada di CSS | Terverifikasi |
| 2 | Metrik demo seksi 06 berubah antar pembacaan | Load | Nilai panel demo berubah: "Total API Calls 100" → "107", "Error Rate 23.9%" → "26.1%", nama "Drew Patel / Active 15 min ago" → "Skyler Reed / Active 13 min ago"; setelah reload nilai kembali ke set awal (100 / 23.9% / Drew Patel) | Tidak ditiming | Terverifikasi |
| 3 | Kartu Restless mengambang hurufnya kadang acak / sebagian di luar layar | Scroll | Kartu hijau-hitam "Restless" di kiri bawah kadang hurufnya tampak acak atau sebagian di luar layar saat scroll | restless-road 3 detik linear infinite (default --road-duration) | Terverifikasi |
| 4 | Waktu audit-log seksi 07 maju mengikuti jam | Load | Waktu audit-log berubah dari "Nov 27 12:51" menjadi "Nov 27 12:54" selama observasi | Tidak ditiming | Terverifikasi |
| 5 | Gambar hero dan seksi 03/05 masih "pending" lalu ter-decode | Load | Screenshot awal menampilkan area grid putih besar di seksi 03 dan 05 dengan beberapa gambar masih loading ("pending"); screenshot berikutnya gambar sudah ter-decode | Tidak ditiming | Terverifikasi |
| 6 | Siklus lengkap kata-kata berputar H1 homepage dan pricing | Load | Hanya kata "agents" yang tertangkap di teks homepage; kata di pricing kosong di screenshot — siklus lengkap tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Harga Pro tanpa annual billing | Klik | Toggle "Billed annually" ON saat observasi — harga Pro tanpa annual billing tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Panel mega-menu header muncul setelah reload | Load | Setelah reload, panel menu multi-kolom terlihat di bawah header (Restless NEW, Help Center, Status, Switch, Services, AI Enablement, Support, Pricing) — tidak diklik apa pun, penyebab kemunculannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Foto tim About di bawah viewport pertama | Scroll | Grid tim 29 orang — foto di bawah viewport pertama tidak terverifikasi isinya | Tidak ditiming | BELUM terverifikasi |
| 10 | Isi lengkap tabel perbandingan pricing dan daftar blog | Scroll | Hanya heading dan entri pertama yang tercatat — isi lengkap tabel dan daftar tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terlihat | 0 'loader' di HTML mentah maupun CSS | TIDAK ada |
| 12 | Cookie banner | Load / Scroll | Tidak ada cookie dialog yang terlihat selama kunjungan | 0 'cookie' di HTML mentah maupun CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stacklinewest.example — dicek terminal 27 Nov 2026, homepage 887.519 byte, CSS 5 file Next.js (total 298.721 karakter). File CSS ke-6 (kit.fontawesome.com) diblokir ("Not allowed when Origin missing", 31 byte) — bukan CSS situs, nilainya tidak dipakai.
- Font: Inter (body, Inter Fallback), STKBureauSans, STKBureauSerif (heading H1), alphaLyrae, Geist Mono.
- Warna token: #141414 (teks), #2c2c2c, #3b3b3b, #713f12, #fff, #000; biru Stackline West (blue-7/blue-11/blue-12).
- Prompt box / elemen utama: H1 `.text-heading-h1` font-size 64px desktop / 36px mobile (media query), line-height 64px/36px, font STKBureauSerif; header `<header>` absolute (bukan sticky di HTML mentah); container max-w-1121 (xl) / 402; hero mock-up docs dengan tabs Guides/Recipes/API Reference/Changelog/Discussions.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Kursor ketik H1 (developers-write-cursor-blink) | 1 detik | step-end infinite | CSS (developers-write-cursor) |
  | Restless road (restless-road) | 3 detik | linear infinite (default --road-duration) | CSS (--animate-restless-road) |
  | Marquee (marquee) | 48 detik, delay 0,8 detik | linear infinite | CSS (--animate-marquee) |
  | Hero corners reveal | 1 detik, delay 0,6 detik | ease-in-out forwards | CSS (hero-corners-item-reveal) |
  | Git sync slide | 6 detik | ease-in-out infinite forwards | CSS |
  | Gradient (index gradient) | 2,5 detik | linear infinite | CSS |
  | Developers scale move | 40 detik | linear infinite | CSS (developers-scale-move / reverse, delay -10s/-30s) |
  | Developers collaborate bg/mask | 15 detik | linear infinite | CSS |
  | Assistant thinking pulse | 0,6 detik | ease-in-out infinite | CSS |
  | Assistant thinking shine | 1,5 detik | infinite | CSS |
  | Sparkle | 2 detik | ease-in-out paused | CSS |
  | Spin | 1 detik | linear infinite | CSS (--animate-spin) |
  | Pulse | 2 detik | cubic-bezier(.4, 0, .6, 1) infinite | CSS (--animate-pulse) |
  | Default transition | 150ms | (--default-transition-duration:.15s) | CSS |
  | Durasi umum | 50/75/100/150/200/300/400/450/600/800ms | ease / ease-in-out / ease-out | CSS (duration classes) |
- Layout & mobile: H1 64px desktop / 36px mobile; breakpoint max-width 1440/1300/1060/970/900/860/800/768/680/470px, min-width 568/768/992/1120px; radius tersering 10px, 9999px, 8px, 14px; prefers-reduced-motion 1 aturan.
- Yang BELUM TERAMATI: H1 "Documentation built for" TIDAK ada di HTML mentah (di-render JS — Next.js RSC payload); 0 'cookie' di HTML mentah maupun CSS (tidak ada cookie dialog); 0 'loader' di HTML mentah maupun CSS; durasi rotasi kata H1, durasi perubahan metrik demo seksi 06, durasi muncul panel mega-menu, dan durasi reveal gambar hero/seksi 03/05 tidak ada di CSS (semuanya digerakkan JS); definisi var --transition-fast/--transition-slow/--timing tidak ada di 5 file CSS homepage (dipakai tapi tidak didefinisikan di sana).
