# PROMPT FINAL — Stackline Works

Buat replika 1:1 situs Stackline Works (https://stacklineworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header putih tetap terlihat di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar biru scrolls away | Scroll | Bar pengumuman biru di atas header hilang pada langkah scroll pertama dan tidak muncul lagi saat scroll | Tidak ditiming | Terverifikasi |
| 3 | Mock-up hero pucat/blank lalu makin lengkap saat scroll | Load / Scroll | Mock-up UI produk di hero sempat pucat/blank dengan hanya outline di tampilan pertama, lalu tampak lebih lengkap setelah scroll | word-in 0,14–0,18 detik ease-out; message-in 0,26 detik; chapter-in 0,3 detik | Terverifikasi |
| 4 | Spinner kecil di pill hitam hero | Load | Spinner kecil terlihat di dalam pill hitam "How can I invite a new member to the project?" pada load pertama | 0,8 detik linear infinite (spin, assist-hero-sequential-module) | Terverifikasi |
| 5 | Diamond biru di bawah item navigasi aktif | Load / Navigasi | Penanda diamond biru kecil terlihat di bawah item navigasi section yang sedang aktif (mis. di bawah "Pricing" pada /pricing, di bawah "Resources" pada /about dan /blog) | 0,8 detik cubic-bezier(.4,0,.2,1) (diamond-flourish); ping 2,2 detik | Terverifikasi |
| 6 | Jawaban FAQ terbuka saat diklik | Klik | 7 pertanyaan FAQ homepage dan 8 pertanyaan FAQ /pricing TIDAK dibuka — hanya baris pertama jawaban yang terlihat; jawaban penuh tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Kontrol Answer / Show / Do terbuka | Klik | Ketiga kontrol mode TIDAK dibuka saat observasi — isi di baliknya tidak terverifikasi | transition:none (ladderAccordion) | BELUM terverifikasi |
| 8 | Tombol quote pelanggan membuka kutipan | Klik | 6 tombol quote (Merge, Retell, Hotplate, Kimoby, Great Question, Valley) TIDAK dibuka — isi kutipannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Video "Watch video" diputar | Klik | Tombol "Watch video" TIDAK dibuka — isi videonya tidak terverifikasi | 1 <video muted playsInline controls, tanpa autoplay> di HTML mentah | BELUM terverifikasi |
| 10 | Loader full-page | Load | Tidak ada loader full-page saat load pertama maupun reload; halaman langsung ter-render | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal newsletter | Load / Scroll | Tidak ada pop-up newsletter, modal, atau interstitial lain yang muncul selama observasi | Tidak ada | TIDAK ada |
| 12 | Video autoplay di hero | Load | Tidak ada video yang autoplay di hero; yang ada hanya mock-up UI statis dengan spinner kecil | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://stacklineworks.example (diunduh 27 Nov 2026); homepage 615.512 byte; 7 file CSS, total 544.365 karakter (chunk Next.js).
- Font: Atkinson Hyperlegible Next, Inter, IBM Plex Mono. H1: 28px mobile / 44px md / 64px lg (`text-[28px] md:text-[44px] lg:text-[64px]`).
- Warna token: brand biru #015efb, ink #1a233c, teks #1b1b1d (variabel --color-ink-100/200/500/900, --color-brand), abu-abu #9aa0b0.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero adalah modul demo sekuensial (kata/pesan/bab masuk bertahap). Transisi default 150ms (`--default-transition-duration:.15s`); `prefers-reduced-motion` 54 aturan.
- Durasi & easing (terukur dari CSS):

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Hero word-in (kata masuk) | 0,14–0,18 detik | ease-out | .assist-hero-sequential-module__word (animation:.14s / .18s ease-out both word-in) |
| Hero message-in | 0,26 detik | (keyframe message-in) | assist-hero-sequential-module message-in |
| Hero chapter-in | 0,3 detik | (keyframe chapter-in) | assist-hero-sequential-module chapter-in |
| Spinner pill hero | 0,8 detik | linear infinite | assist-hero-sequential-module spin (varian assistant-native-hero spin 0,85 detik) |
| Diamond flourish (nav aktif) | 0,8 detik | cubic-bezier(.4,0,.2,1) | diamond-flourish 800ms |
| Ping indikator leading | 2,2 detik | cubic-bezier(0,0,.2,1) infinite | ping 2.2s |
| Modal masuk | 0,24 detik | cubic-bezier(.32,.72,0,1) | modal-in 240ms (mobile & desktop); overlay-in 0,22 detik cubic-bezier(.23,1,.32,1) |
| Marquee-x | 10 detik | linear infinite | marquee-x 10s linear infinite |
| Nudge-pop | 5 detik | cubic-bezier(.23,1,.32,1) infinite | nudge-pop 5s |
| Question loading | 0,65 detik | linear infinite | question-loading 0.65s |
| Accordion ladder (Answer/Show/Do) | transition:none | — | .assistant-module ladderAccordion * transition:none!important |
| Wireframe fade-in | 0,5 detik (delay 2,8 detik) | (fade-in) | wireframe fade-in 0.5s delay 2.8s |

- Layout & mobile: breakpoint 640/768/1024/1240; easing paling sering ease-out dan cubic-bezier(.23,1,.32,1) (38x).
- Video di HTML mentah: 1 `<video>` (`/videos/assistant-demo.mp4`, muted+playsInline+controls, TANPA autoplay). Dialog `<dialog class="video-lightbox">` ada di HTML — itulah lightbox untuk tombol "Watch video". CATATAN: observasi browser mencatat tidak ada video autoplay di hero — konsisten dengan HTML mentah (satu-satunya video tanpa autoplay); status §8A tidak diubah.
- Yang BELUM TERAMATI: durasi scroll-away announcement bar biru (tidak ada nilai di CSS); durasi buka FAQ (tidak ada transisi khusus FAQ di CSS — hanya `.faq-body`); durasi buka kontrol Answer/Show/Do selain transition:none di atas; durasi buka kutipan pelanggan (tidak ada bukti tombol quote membuka modal — satu-satunya dialog di HTML adalah video-lightbox); loader full-page (0 kemunculan "loader" di CSS); cookie dialog (0 kemunculan "cookie" di HTML/CSS); pop-up/modal newsletter (tidak ada).
