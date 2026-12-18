Bangun ulang website pulsegriddigital.example agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Headline hero muncul tertunda (fade-in) | Load | Di dua screenshot pertama area headline hero kosong putih sementara sub-headline dan tombol sudah terlihat; di pengamatan ketiga headline sudah muncul | Tidak ditiming | Terverifikasi |
| 2 | Header dan banner TIDAK sticky (hilang saat scroll) | Scroll | Header dan banner terlihat di atas saat load pertama; setelah scroll 0,5 halaman keduanya tidak lagi terlihat di screenshot mana pun, termasuk di footer | Tidak ditiming | Terverifikasi |
| 3 | Daftar lowongan careers render tertunda | Load | Saat load pertama area daftar lowongan berupa panel abu-abu muda kosong dengan satu titik putih kecil di tengah; setelah menunggu ~10 detik daftar ter-render | Tidak ditiming | Terverifikasi |
| 4 | Strip logo marquee (bergerak horizontal) | Otomatis | Strip logo disusun sebagai deretan terpotong di tepi (gaya marquee); kecepatan/arah gerakan TIDAK terverifikasi | tidak ada animasi marquee di CSS; strip logo digerakkan JS (Framer) — durasi tidak ada di code | BELUM terverifikasi |
| 5 | Carousel customer-story auto-advance | Otomatis | Carousel 4 slide dengan kontrol Previous/Next (TIDAK diklik); auto-advance dan timing TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Carousel audio-agent (play audio) | Klik | Lima kartu "Listen call" 0:00/1:34 dengan ikon play dan slider di 0; audio TIDAK diputar (tidak diklik) | Tidak ditiming | BELUM terverifikasi |
| 7 | Scroll-triggered reveal section | Scroll | Section sekadar menjadi terlihat saat scroll; reveal TIDAK diukur, durasi TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Video hero (kartu player PulseGrid Digital. × DELHIVERY) | Klik | Kartu video/player putih dengan tombol play lingkaran abu-abu; video TIDAK diputar (tidak diklik) | 2 <video> Delhivery loop muted playsInline tanpa autoplay di HTML mentah (hero) + 3 video testimoni (Dr Lal, Croma x2) | BELUM terverifikasi |
| 9 | Loader / layar loading bernama | Load | Tidak ada layar loader atau pesan loading bernama di homepage; satu-satunya perilaku loading adalah headline hero yang tertunda dan daftar lowongan yang tertunda | Tidak ada | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, dialog, atau teks persetujuan di homepage maupun kelima path | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegriddigital.example — dicek terminal 27 Nov 2026, homepage 919.776 byte, CSS 0 file eksternal — seluruh CSS di 5 blok `<style>` inline, total 232.802 karakter (situs Framer).
- Font: Geist + Inter + Fragment Mono (woff2 Google Fonts: geist v5, fragmentmono v6; plus 1 file framerusercontent.com).
- Warna token: #ededed (28x), #000 (27x), #fff (25x), #121212, #09f (biru, 9x), #006edd, #717171, #fafaf9.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 "Turn conversations into better workforce outcomes." (preset Framer ribcax — ukuran h1 tidak ditemukan di CSS inline, tidak tercatat); satu-satunya transisi di CSS adalah inline `transition:background 0.15s` pada sebuah tombol (generik, tidak dipetakan ke baris §8A mana pun).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | (tidak ada) | — | — | — |
  | — | — | — | CSS inline tidak mengandung @pulsegriddigital maupun animation shorthand apa pun; semua gerakan digerakkan JS (Framer). |
- Layout & mobile: container max-width 1200px; H1 ukuran tidak tercatat di CSS inline; breakpoint Framer 810px / 1200px (HP ≤809.98px, tablet 810–1199.98px, desktop ≥1200px); radius tersering 8px (14x), 4px, 16px; font-size tersering 16px, 32px, 24px, 18px, 64px.
- Yang BELUM TERAMATI: SEMUA durasi — tidak ada satu pun @pulsegriddigital, animation shorthand, maupun transition-duration di CSS inline (0 @pulsegriddigital, 0 animation:); headline hero muncul tertunda, strip logo, carousel customer-story/audio-agent, scroll-reveal, dan video hero semuanya digerakkan JS (Framer) tanpa nilai durasi di code; ukuran H1 tidak ditemukan di CSS inline.
- Temuan penting: HTML mentah berisi 5 `<video>`, semuanya loop + muted + playsInline TANPA atribut autoplay — 2 video Delhivery (hero, file yang sama) + 1 video testimoni Dr Lal + 2 video testimoni Croma. Observasi browser mencatat kartu player video hero (PulseGrid Digital. × DELHIVERY) dengan tombol play — konsisten: video tidak autoplay, diputar manual. Tidak ada animasi marquee di CSS (strip logo hanya terpotong di tepi, statis di code).
