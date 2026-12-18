# PROMPT FINAL — SignalOps 77

Buat replika 1:1 situs SignalOps 77 (https://signalops77.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Pill navigasi muncul setelah scroll pertama | Scroll | Pill navigasi tidak terlihat di screenshot paling atas; muncul setelah scroll pertama, lalu sticky dan menutupi konten | Tidak ditiming | Terverifikasi |
| 2 | Pill navigasi menutupi konten saat scroll | Scroll | Pill mengambang menutupi sebagian konten di bawahnya saat scroll | Tidak ditiming | Terverifikasi |
| 3 | Kontrol tema Day/Dusk/Night hilang saat scroll | Scroll | Kontrol tema hanya terlihat di atas halaman; hilang (scrolls away) setelah scroll | Tidak ditiming | Terverifikasi |
| 4 | Subline typewriter "Turn your voice into polished text." | Load | Subline dengan kursor terlihat di hero (animasi typewriter, durasi tidak terukur) | 1,2 detik ease-in-out infinite (blink, kursor typewriter; class .animate-blink di CSS, elemen kursor di-render JS) | Terverifikasi |
| 5 | Headline Tutorials berputar | Load / Scroll | Headline berputar di antara "Whip through Slack messages", "Take notes from YouTube", "Respond to an email in seconds" | Tidak ditiming | Terverifikasi |
| 6 | Tombol "Play Demo" memutar demo | Klik | Tombol "Play Demo" TIDAK diklik — perilaku demo tidak terverifikasi | 0 <video> di HTML mentah (demo dimuat via JS/iframe, bukan <video>) | BELUM terverifikasi |
| 7 | Tab tone Formal/Casual/Legal/Chat berganti contoh | Klik | Tab tone terlihat; tab lain TIDAK diklik — contoh per tab tidak terverifikasi | 200ms (transition-colors, class inline tab) | BELUM terverifikasi |
| 8 | Toggle pricing Monthly/Yearly/Lifetime berganti harga | Klik | Toggle terlihat; Yearly dan Lifetime TIDAK diklik — hanya harga Monthly yang terverifikasi | 300ms (transition-colors, class inline tombol toggle) | BELUM terverifikasi |
| 9 | Tombol Play pada kartu tutorial | Klik | Tombol Play TIDAK diklik — video tidak diputar | 0 <video> di HTML mentah (video tutorial dimuat via JS/iframe, bukan <video>) | BELUM terverifikasi |
| 10 | FAQ accordion membuka jawaban | Klik | 4 pertanyaan FAQ homepage TIDAK dibuka — jawaban tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader bernama; screenshot pertama sempat hitam polos sebelum hero render | Tidak ada | TIDAK ada |
| 12 | Cookie dialog / consent banner / pop-up | Load / Scroll | Tidak ada cookie banner, dialog consent, atau pop-up di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** https://signalops77.example 27 Nov 2026. Homepage 170.628 byte. CSS 3 file, total 247.924 karakter (589a33033839ec04.css 205.108 karakter; c3888181010d1551.css 18.601 karakter; ee63ea49d2a09fa6.css 24.215 karakter). Diunduh dengan curl, 1 percobaan per file, semua HTTP 200.

**Font:** Inter (__Inter_d8ebd1), Flow Circular, SF Mono (1 file woff2: e4af272ccee01ff0-s.p.woff2).

**Warna token:** #F0F0F0, #FAFAFA, #0FB7FA, #0072FB, #16C253, #FF9DC4, #1C1D1F.

**Prompt box / elemen utama:** Tidak ada prompt box. H1 hanya punya class "m-0" — aturan generik h1{font-size:1.875rem; line-height:2.25rem; font-weight:700} (30px/36px, kemungkinan aturan prose/docs); aturan .demo-container-intro .intro-header memberi font-size:36px; line-height:38.52px; letter-spacing:-1.8px untuk judul intro demo — ukuran visual H1 hero tidak terukur pasti dari CSS. Subline ada di HTML: p "Turn your voice into polished text. Works in Slack, Gmail and any other site or app." Tab tone punya class inline "transition-colors duration-200". Tombol toggle pricing punya class inline "transition-colors duration-300". Nav pill tidak ada di HTML statis (di-render JS). 'Day'/'Dusk'/'Night' 0 di HTML (di-render JS). 'Whip through Slack' 0 di HTML (konten tutorial di-render JS).

**Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Kursor typewriter (.animate-blink) | 1,2 detik, ease-in-out, infinite | ease-in-out | .animate-blink{animation:blink 1.2s ease-in-out infinite} — elemen kursor di-render JS |
| Tab tone (transition-colors) | 200ms | default | class inline tab |
| Toggle pricing (transition-colors) | 300ms | default | class inline tombol toggle |
| Transisi dominan | 150ms (21x) | default | transition-duration:.15s |
| bounce | 1 detik, infinite | default | keyframes bounce |
| wave | 1,5 detik, ease-in-out, infinite | ease-in-out | keyframes wave |
| pulse | 2 detik, cubic-bezier(.4,0,.6,1), infinite | cubic-bezier(.4,0,.6,1) | keyframes pulse |
| rotate (cincin conic-gradient) | 4 detik, linear, infinite | linear | keyframes rotate |
| spin | 1 detik, linear, infinite | linear | keyframes spin |
| marquee (logo strip) | 40 detik, linear, infinite | linear | class [--duration:40s] + var(--duration) |
| buttonFadeIn | 0,2 detik | ease-in-out | keyframes buttonFadeIn |
| dyn-waveform-fade | 0,5 detik | ease | keyframes dyn-waveform-fade |
| dyn-aux-fade-in | 50ms, ease, delay 1 detik, forwards | ease | keyframes dyn-aux-fade-in |
| Face crossfade hero (--face-transition-duration) | 1 detik, delay 0,6 detik (0,8 detik evening) | linear | CSS var --face-transition-duration:1s; --face-transition-delay:0.6s |
| Instruksi demo tampil (.demo-container-instructions.show) | 0,5 detik, ease-in-out, delay 0,5 detik | ease-in-out | CSS |
| Instruksi demo hilang (.demo-container-instructions.hide) | 0,3 detik, ease-in-out | ease-in-out | CSS |
| Gambar demo kiri/kanan (fade) | 1,2 detik, ease-in-out (slow: 8 detik) | ease-in-out | .demo-container-image-left/right img |
| Menubar demo (.demo-container-menubar.animate) | 0,7 detik, delay calc(0,1s + 1,4s) | cubic-bezier(.65,.02,.34,.96) | CSS |
| Gradient demo | 0,4 detik, ease-in-out | ease-in-out | .demo-container-gradient |
| pill-select-mask-up | scroll-linked (animation-timeline:scroll(self); range 0–1rem) | tanpa durasi waktu | CSS |
| Kelas durasi yang ada | 0/75/100/150/200/300/500/700 | — | duration classes di CSS |
| Easing paling sering | — | ease-in-out 37x, cubic-bezier(.4,0,.2,1) 24x, ease 21x | hitungan kemunculan di CSS |

**Layout & mobile:** Container max-w-[1024px] / max-w-[1075px]. H1 lihat "elemen utama" di atas. Breakpoint min-width 640px, 1024px, 800px, 480px, 768px, 1150px, 1280px, 1400px, 2000px. Border-radius 4px/999px/9999px/.5rem. prefers-reduced-motion: 1 aturan. Tidak ada --default-transition-duration di CSS.

**Yang BELUM TERAMATI:** Durasi pill navigasi (elemen tidak ada di HTML statis). Durasi kontrol tema (di-render JS; face-transition 1 detik di tabel adalah crossfade wajah hero, bukan kontrolnya). Durasi headline Tutorials berputar (konten di-render JS; rotate 4 detik adalah cincin conic-gradient, bukan headline). Durasi FAQ accordion ('accordion' 0 di CSS). Durasi tombol "Play Demo" dan tombol Play tutorial sebagai video: 0 tag video di HTML mentah — demo/tutorial dimuat via JS/iframe, bukan tag video. Loader (0 kemunculan 'loader' di HTML), cookie (0 kemunculan 'cookie' di HTML).
