# PROMPT FINAL — Beacon Labs East

Buat replika 1:1 situs Beacon Labs East (https://beaconlabseast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header hitam tetap terlihat di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar Black Friday scrolls away | Scroll | Bar pengumuman di atas header hilang dari viewport saat scroll ke bawah, sementara header tetap terlihat | teks shimmer 2,4 detik linear infinite (scroll-away tanpa durasi terukur) | Terverifikasi |
| 3 | Preview demo hero tampil hitam lalu termuat penuh | Load / Reload | Area preview produk sempat tampil hitam/kosong di load pertama, lalu termuat penuh (workspace + wanita berbaju kuning + panel Claude Code) setelah reload di tab baru | Tidak ditiming | Terverifikasi |
| 4 | Demo player menampilkan play + progress bar merah + durasi | Load | Player demo menampilkan kontrol play, progress bar merah, dan durasi "0:47" | Tidak ditiming | Terverifikasi |
| 5 | Heading section muncul (fade/slide) saat masuk viewport | Scroll | Heading section tampak muncul saat masuk viewport (mis. "Capture every detail" putih di atas "record it all smoothly." abu-abu); apakah fade atau slide dan durasinya tidak terukur | 0,22–0,4 detik cubic-bezier(.7,0,.3,1) (moveIn/fadeIn — durasi reveal standar situs) | BELUM terverifikasi |
| 6 | Tab demo Update / Report / Demo / Educate berganti konten | Klik | Tab TIDAK diklik saat observasi — hanya panel "Update" yang terverifikasi; isi tab lain tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol kecepatan 0.8×–2× Max mengubah pemutaran | Klik | Tombol kecepatan TIDAK diklik — fungsinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Jawaban FAQ di /pricing terbuka saat diklik | Klik | Keenam pertanyaan FAQ di /pricing TIDAK diklik — jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal selain cookie dialog | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |
| 11 | Animasi count-up statistik | Scroll | Tidak ada angka statistik yang menghitung naik di homepage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://beaconlabseast.example (diunduh 27 Nov 2026); homepage 1.150.049 byte; 5 file CSS, total 793.235 karakter (tailwind 379.202, tailwind_new 394.982, styles 12.724, brand-fonts 4.094, toast-api 2.233).
- Font: Inter Display / InterVariable (woff2 InterDisplay-Medium, InterVariable). H1: 40px mobile / 60px desktop (`--type-title-web-l-font-size`), di lg `text-hero-headline-fluid` font-size max(2.25rem, 10.2881cqw), line-height 1.1.
- Warna token: latar #fafafa, aksen krem #FDFFF1, hitam #000, putih #fff; variabel warna Tailwind standar (green-500, red-500, blue-500, amber-500).
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero adalah demo player berupa iframe embed (`beaconlabseast.example`, bukan `<video>`). Transisi default 150ms (`--default-transition-duration:.15s`).
- Durasi & easing (terukur dari CSS):

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Hero word-in (kata headline) | 0,3 detik | cubic-bezier(.33,1,.68,1) | --animate-hero-word-in |
| Hero outline fade | 0,22 detik | cubic-bezier(.33,1,.68,1) | --animate-hero-outline-fade |
| Hero clip reveal kiri/kanan | 0,5 detik | cubic-bezier(.33,1,.68,1) | --animate-hero-clip-reveal-left/right |
| Reveal umum (moveIn/fadeIn) | 0,22–0,4 detik | cubic-bezier(.7,0,.3,1) | --animate-moveIn*, --animate-fadeIn |
| Marquee (logo/konten berjalan) | 30 detik | linear infinite | animation: 30s linear infinite marquee |
| Shimmer teks announcement bar | 2,4 detik | linear infinite | loom-offer-announcement-shimmer |
| Typing dot | 1,1 detik | ease-in-out infinite | --animate-typing-dot |
| Bounce | 0,75 detik | ease-in-out infinite | --animate-bounce |
| Kontrol kecepatan (muncul) | 0,22–0,3 detik | cubic-bezier(.7,0,.3,1) | --animate-moveInBottomSpeedControls |

- Layout & mobile: breakpoint 40/48/64/80/96rem; easing paling sering cubic-bezier(.7,0,.3,1) (86x termasuk bentuk ber-spasi).
- Video di HTML mentah: 0 `<video>`. Demo player adalah iframe embed, bukan tag video.
- Yang BELUM TERAMATI: durasi scroll-away announcement bar (tidak ada nilai di CSS); durasi load preview demo (iframe, tidak di CSS); transisi header sticky (tidak ada aturan transition khusus header di CSS); durasi buka FAQ /pricing (tidak ada aturan faq/accordion di CSS); loader halaman (hanya `.sonner-loader` toast, opacity/transform 0,2 detik — bukan page loader); tidak ada modal/pop-up di CSS; count-up statistik tidak ada di situs.
