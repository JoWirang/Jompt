Bangun ulang website Nolan Reyes Plus agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Playbook scroll-driven: langkah 1→6 berganti saat scroll | Scroll | Langkah aktif berubah 1 ke 6 tanpa klik; konten dan gambar tengah/kiri berubah mengikuti langkah | transisi konten langkah 700ms, delay 0ms (inline style HTML mentah) | Terverifikasi |
| 2 | Heading tumpang-tindih sesaat di transisi Playbook | Scroll | Di frame transisi, heading sempat tumpang-tindih (mis. "OUR PLAYBOOK" menutupi teks Step 4; heading Step 6 menutupi baris "E.G. SOCIAL STRATEGY…") | transisi konten langkah 700ms, delay 0ms (inline style HTML mentah; tumpang-tindih terjadi selama transisi ini) | Terverifikasi |
| 3 | Section pinned dengan jarak scroll panjang (area kosong pucat) | Scroll | Rentang latar pucat kosong yang panjang antara hero-intro dan intro-Playbook, konsisten dengan section pinned/scroll-driven | Tidak ditiming | Terverifikasi |
| 4 | Label "VIEW →" / "OPEN ↗" muncul di sudut gambar kartu | Hover (kursor di atas gambar) | Label muncul di sudut kanan atas gambar saat kursor berada di atasnya; hover TIDAK diuji sengaja, jadi aturan hover TIDAK terverifikasi | transisi gambar kartu 700ms, delay 0ms (inline style HTML mentah, group-hover:brightness) | BELUM terverifikasi |
| 5 | Anomali posisi scroll di dekat footer homepage | Scroll | Satu langkah scroll 0,5 halaman tampak menggerakkan tampilan kembali ke atas (gambar work) sebelum scroll berikutnya kembali ke news/footer; penyebab TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Hero "L.A.M™" bergerak | Otomatis | Hero "L.A.M™" TIDAK bergerak di screenshot diam yang diambil | Tidak ada | TIDAK ada |
| 7 | Loader / spinner saat load | Load | Tidak ada loader, spinner, progress bar, atau loading screen di load pertama maupun reload | Tidak ada | TIDAK ada |
| 8 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, dialog, atau teks persetujuan di homepage maupun kelima path | Tidak ada | TIDAK ada |
| 9 | Carousel / video autoplay | Otomatis | Tidak ada carousel, video autoplay, atau elemen bergerak lain yang teramati | 22 <video> autoPlay muted loop playsInline di HTML mentah (Vimeo mp4) + 2 <video> muted playsInline tanpa autoplay (lamMark.mp4, footer) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://nolanreyesplus.example — dicek terminal 27 Nov 2026, homepage 195.560 byte, CSS 1 file (/_next/static/css/9e9fbed2ab9325a2.css), total 55.109 karakter (Tailwind v4.3.3).
- Font: ABCDiatype-Bold + ABCDiatype-Medium (font-face di CSS; file /fonts/ABCDiatype-Bold.otf, /fonts/ABCDiatype-Medium.otf — OTF, bukan woff2).
- Warna token: #e72604 (merah-oranye hero, 4x), #eaebe5 (pale grey-green, 7x), #fff81f (kuning, 2x), #000 (11x), #f9f9f9, #1e1e1e.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 `sr-only` (ukuran visual tidak ada); body inline `transition:color 700ms ease-in-out, background-color 700ms ease-in-out`; konten langkah Playbook + gambar kartu kerja memakai inline `transition-delay:0ms;transition-duration:700ms`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 0.15s | cubic-bezier(.4,0,.2,1) (--default-transition-duration:.15s) | CSS |
  | Duration classes | 200/300/400/500/700ms | — | CSS |
  | Caret-flash | 1s step-end infinite | step-end infinite | CSS |
  | Rainbow (hover) | 2s linear infinite | linear infinite | CSS |
  | Enter / exit | 0.15s (var --tw-duration) | ease | CSS |
  | Transisi konten langkah Playbook (inline) | 700ms, delay 0ms | — (inline style) | HTML mentah |
  | Transisi gambar kartu kerja (inline, group-hover:brightness) | 700ms, delay 0ms | — (inline style) | HTML mentah |
  | Transisi warna/latar body (inline) | 700ms | ease-in-out | HTML mentah |
- Layout & mobile: H1 sr-only; breakpoint min-width 40rem/48rem/64rem/80rem (640/768/1024/1280px), plus 768–1023px, 1024–1536px, 1536px+, 375px, 1600px; radius hanya .25rem tercatat; font-size tersering 16px, 24px, 28px, 40px, 36px, 96px.
- Yang BELUM TERAMATI: durasi scroll-driven Playbook (tidak ada animation-timeline di CSS — digerakkan JS); durasi pinned section (scroll-linked, tidak ada nilai di CSS); keyframes fade-in, wipe-lr, slideFromRight, popIn, glow-pulse, sonar, spinIn, spinOut terdefinisi di CSS tapi TIDAK dipakai oleh aturan animation mana pun (tidak dipetakan ke §8A); tidak ada loader dan tidak ada dialog cookie di HTML mentah maupun CSS.
- Temuan penting: HTML mentah berisi 24 `<video>` — 22 di antaranya autoPlay muted loop playsInline (mp4 Vimeo progressive, dipakai di kartu kerja / Playbook / berita) + 2 video lamMark.mp4 muted playsInline TANPA autoplay (logo mark di footer) — observasi browser mencatat TIDAK ADA video autoplay. Status §8A baris 9 TIDAK diubah (tetap "TIDAK ada") — perlu verifikasi ulang apakah video harus direplikasi.
