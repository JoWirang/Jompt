# PROMPT FINAL — SignalOps Press

Buat replika 1:1 situs SignalOps Press (https://signalopspress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header dengan logo "SignalOps Press", navigasi, dan ikon bulan tetap terlihat di atas viewport sepanjang scroll | tidak ada aturan position:sticky di CSS yang diunduh; header di-render JS (tidak ada di HTML mentah) | Terverifikasi |
| 2 | Bentangan putih kosong setelah kartu Portfolio | Scroll | Beberapa langkah scroll ~0,7 layar setelah kartu Portfolio hanya menampilkan header di atas viewport putih kosong; heading "Impact & Movement" baru legible setelah scroll lanjut; jeda 5 detik di posisi itu tidak mengubah screenshot | Tidak ditiming | Terverifikasi |
| 3 | Gambar portfolio "Failed to load image" / area abu-abu kosong | Load | Page text menyebut "Failed to load image" untuk gambar proyek portfolio; area gambar di screenshot legible tampak abu-abu/kosong; tidak ada gambar proyek portfolio yang terverifikasi termuat | Tidak ditiming | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll di footer | Load | Setelah reload, browser mengembalikan posisi scroll di footer, bukan ke atas; daftar teks halaman setelah reload masih memuat heading, tautan, dan konten footer yang sama | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Foto founder tampak sebagai blok pucat/abu-abu, tanpa potret legible | Load | Foto Motty dan Grete Sisam di screenshot tampak sebagai blok pucat/abu-abu; tidak ada potret yang legible terverifikasi | Tidak ditiming | Terverifikasi |
| 6 | Hero TIDAK terverifikasi ulang setelah reload | Load | Setelah reload dan scroll naik 10 layar, screenshot hanya menampilkan header, area putih besar, dan heading "Innovation Lab" yang sangat samar di bawah; H1, copy, dan tombol hero tidak terlihat di capture itu — keadaan visual hero setelah reload tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Filter portfolio ("All Projects 10" dst.) | Klik | Filter tidak diklik — apakah filter mengubah isi halaman tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol "Explore" / "Book Consultation" / "Learn More" / "View Live Project" / "Read Case Study" / "View Source Code" | Klik | Tidak satu pun tombol kartu diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Form "Get in Touch" ("Send Message") dan "Stay Connected" ("Subscribe") | Klik | Form tidak diisi atau dikirim — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Ikon bulan / dark-mode di header | Klik | Ikon bulan di ujung kanan header tidak diklik — apakah mengganti mode gelap/terang tidak terverifikasi | mode gelap ada di CSS (.dark); transisi warna global .3s ease (aturan `*`); tombol toggle di-render JS | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau layar loading yang terlihat di titik mana pun (load pertama, scroll, reload, sub-page) | 0 'loader' di HTML mentah dan CSS; keyframe spin 1s linear infinite hanya definisi di CSS (pemakaian di homepage tidak terverifikasi, konten di-render JS) | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalopspress.example — dicek terminal 27 Nov 2026, homepage 5.312 byte, CSS 1 file, total 102.832 karakter.
- Font: Inter (stack: Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif); 0 file woff2 di HTML/CSS.
- Warna token: teal #14b8a6, teks gelap #1e293b, biru #3b82f6, latar #f4f4f5 / #f8fafc / #faf5ff.
- Prompt box / elemen utama: homepage adalah shell React (div#root + 3 script); header, H1, dan seluruh konten di-render JS — 0 <h1>, 0 <video>, 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah. Transisi warna global background-color/border-color/color .3s ease (aturan `*`); .hover-glow all .3s ease.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | accordion-down / accordion-up | .2s | ease-out | CSS index-Bthm1y-K.css (definisi library; pemakaian di homepage tidak terverifikasi) |
  | float | 3s | ease-in-out infinite | CSS |
  | pulse | 2s | cubic-bezier(.4,0,.6,1) infinite | CSS |
  | pulse-glow | 2s | ease-in-out infinite | CSS |
  | bounce | 1s | infinite | CSS |
  | spin | 1s | linear infinite | CSS (definisi; pemakaian di homepage tidak terverifikasi) |
  | transisi warna global (`*`) | .3s | ease | CSS |
  | easing tersering | — | cubic-bezier(.4,0,.2,1) 11x | CSS |
- Layout & mobile: container max-width 1400px; breakpoint min-width 640/768/1024/1400; radius tersering 9999px lalu .75rem; H1 tidak ada di HTML mentah (di-render JS); grid-cols tidak ada di HTML mentah.
- Yang BELUM TERAMATI: header (tidak ada aturan position:sticky di CSS; header di-render JS); loader (0 'loader' di HTML mentah dan CSS); cookie (0 'cookie' di HTML mentah dan CSS); marquee (0 'marquee' di CSS); durasi gerakan spesifik homepage — keyframe di CSS adalah definisi library dan pemakaiannya tidak terverifikasi dari HTML mentah yang hanya shell React.
