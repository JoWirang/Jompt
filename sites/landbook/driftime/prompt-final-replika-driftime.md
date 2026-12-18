Bangun ulang website Atelier Nord Lab agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header pill sembunyi saat scroll down, muncul saat scroll up | Scroll | Pill terlihat di atas halaman, hilang saat scroll ke bawah, muncul lagi saat scroll ke atas (terlihat lagi dekat bawah setelah scroll up 0.5 halaman, dan setelah reload saat scroll up) | 300ms ease-in-out (transition transform+opacity, HTML mentah) | Terverifikasi |
| 2 | Fade-in heading/body di halaman 404 | Load | Heading dan body sangat redup abu-abu gelap di atas hitam di screenshot pertama dan terang off-white di screenshot berikutnya di halaman yang sama | animate-in 0,8 detik cubic-bezier(.5,0,.1,1), stagger 50ms (reduced: 0,4 detik, CSS) | Terverifikasi |
| 3 | Section slide/stack menutupi saat scroll | Scroll | Blok BRAND biru terlihat menutupi bagian bawah kartu STRATEGY; area footer hitam terungkap bertahap dari balik konten berita, dengan area hitam kosong besar di posisi scroll menengah | stacking scroll digerakkan JS (posisi scroll); sistem reveal situs animate-in 0,8 detik cubic-bezier(.5,0,.1,1) (CSS) — pemetaan ke efek stack tidak dapat dipastikan dari CSS | Terverifikasi |
| 4 | Grid logo partner berotasi / berubah antar tampilan | Otomatis | Nama logo yang dibaca dari page berubah antar tampilan saat scroll — grid tampak merotasi/mengacak logonya; beberapa tile stabil (IDEO, Save the Children, A Fine Hour, HCMA, Foresight) | Tidak ditiming | Terverifikasi |
| 5 | Tab panel /about berganti konten | Klik | Tombol tab ("How we work", "Who we work with", dst.) TIDAK diklik — panel mana yang terbuka secara default TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Menu hamburger membuka navigasi | Klik | Tombol "Open menu" TIDAK diklik — isi menu TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 7 | Dialog /contact menutup (X / Dismiss) | Klik | Tombol "Close modal" dan "Dismiss" TIDAK diklik — apa yang ada di balik dialog TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 9 | Dialog cookie / popup persetujuan | Load | Tidak ada dialog cookie, banner, atau popup | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ateliernordlab.example — dicek terminal 27 Nov 2026, homepage 1.127.636 byte, CSS 3 file, total 82.949 karakter (0e0awp534hcxm.css 5.670; 0hm0hftl6ylss.css 75.162; 0ftmt8513mlxh.css 2.117) — konten yang sama juga inline di 1 blok <style> (82.941 karakter).
- Font: Landour (display, Landour_ExtraBoldDisplay woff2) + Geist (sans, woff2).
- Warna token: --color-brand-black #000, --color-brand-green #40b873; teks #101828, #364153, abu #d1d5dc/#e5e7eb; container breakpoint 1400/1600/2400px.
- Prompt box / elemen utama: H1 font Landour extrabold, 3.75rem (60px) / 7.5rem (120px) di ≥64rem, line-height 90%; header pill fixed, transition transform+opacity 300ms ease-in-out; reveal .animate-in.
- Durasi & easing:
  | elemen | durasi | easing | sumber (CSS/HTML) |
  | header pill sembunyi/muncul | 300ms | ease-in-out | HTML mentah (transition-[transform,opacity] duration-300) |
  | reveal masuk (animate-in) | 0,8 detik, stagger 50ms | cubic-bezier(.5,0,.1,1) | CSS (--animate-in-duration:.8s; reduced .4s) |
  | theme transition reveal | 1 detik | cubic-bezier(.5,0,.1,1) | CSS |
  | transisi default | 150ms | — | CSS (--default-transition-duration:.15s) |
  | ping / pulse / spin | 1 detik / 2 detik / 1 detik, infinite | cubic-bezier(0,0,.2,1) / cubic-bezier(.4,0,.6,1) / linear | CSS |
  | 0 <video> di HTML mentah | — | — | HTML mentah |
- Layout & mobile: breakpoint 40/48/64/80/96rem + container 1400/1600/2400px; grid 12 kolom; radius .3125rem/.375rem; prefers-reduced-motion: reduce ada (22 aturan).
- Yang BELUM TERAMATI: durasi rotasi grid logo partner (JS shuffle); durasi efek slide/stack section saat scroll di luar nilai animate-in (posisi scroll, JS); durasi buka/tutup menu, tab /about, dialog /contact (tidak diklik saat observasi).
