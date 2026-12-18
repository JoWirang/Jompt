# PROMPT FINAL — Type & Grid Co

Buat replika 1:1 situs Type & Grid Co (https://typegridco.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Counter hero naik 0 → 168 saat scroll | Scroll | Counter di kiri bawah hero membaca "0" di tampilan pertama, lalu "27", "54", "81", "107", "135", "162", "168" di langkah scroll berikutnya, dengan marquee bergerak | counter = frame film 0→168 (film 7 detik, 168 frame — komentar inline script di HTML mentah); digerakkan JS saat scroll; marquee hero 24 detik linear infinite | Terverifikasi |
| 2 | Stats strip count-up 0 → nilai akhir | Scroll | Empat angka statistik mulai dari "0" (titik awal count-up) dan terlihat di nilai akhir "12+", "100", "7", "2025" setelah di-scroll ke strip | angka tidak ada di HTML mentah (di-render JS); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Kata "considered." zoom membesar lalu layar putih kosong (transisi) | Scroll | Kata "considered." membesar hingga memenuhi layar (terlihat raksasa "…red." di satu langkah), lalu layar menjadi putih kosong satu langkah — transisi tanpa teks — sebelum section About muncul | zoom digerakkan JS saat scroll; tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Canvas About cycling 4 example sites | Scroll | Canvas di kanan About berganti contoh situs saat scroll: Ember & Oak (restaurant), Greenfield Academy (school), Kora (shop), Studio Meera + Lumen (startup/portfolio), lalu kembali ke layar "Type & Grid Co."; status pill "BUILT FOR" berubah selama cycle | canvas digerakkan JS; tanpa aturan transition/animation untuk canvas di CSS | Terverifikasi |
| 5 | Animasi Philosophy timer 00:00 / 00:08 → 00:08 / 00:08 | Scroll | Animasi sample site di Philosophy maju dengan timer di layar dari "00:00 / 00:08" melalui "00:01", "00:03", "00:05", "00:06" ke "00:08 / 00:08"; headline mengetik sendiri, kartu evidence muncul, label "01 CLAIM", "02 EVIDENCE", "03 CONCLUSION" muncul dengan garis penghubung | timer di layar 00:00/00:08 (label, bukan nilai CSS); animasi canvas digerakkan JS; tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Canvas The Build maju Blueprint → Live, timer 00:01 → 00:07 / 00:07 | Scroll | Canvas The Build maju melalui Blueprint, Wireframe, System, Refine, Live dengan timer di layar bergerak dari "00:01 / 00:07" ke "00:07 / 00:07" | timer di layar 00:01/00:07 (label, bukan nilai CSS); canvas 168 frame digerakkan JS saat scroll; tanpa nilai durasi di CSS | Terverifikasi |
| 7 | Progress bar biru + rail kanan highlight section | Scroll | Garis progress biru tipis di tepi atas maju saat scroll; rail section kanan menyorot section saat ini (INTRO, ABOUT, PHILOSOPHY, MOTION, SERVICES, WORK, GUIDE, THE BUILD, PROCESS, PACKAGES, FAQ, CONTACT) | progress bar .scroll-progress i scaleX(var(--sp)) digerakkan JS; tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Reload mengembalikan posisi scroll di footer | Load | Reload dari footer mengembalikan halaman ke posisi scroll yang sama — footer — bukan ke atas halaman; tampilan setelah reload identik dengan screenshot footer sebelum reload | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 9 | Cookie dialog "We value your privacy" hadir di semua screenshot | Load | Dialog cookie terlihat di semua screenshot homepage dari tampilan pertama sampai footer, dan masih ada setelah reload; dibiarkan terbuka apa adanya | dialog #cookieBanner ADA di HTML mentah; tombol .cookie-btn transition all 0,2 detik | Terverifikasi |
| 10 | Accordion FAQ (jawaban tidak terlihat) | Klik | Enam pertanyaan FAQ dalam keadaan collapsed dan tidak ada yang diklik — tidak ada jawaban yang terverifikasi secara visual | jawaban .faq-a grid-template-rows 0,5 detik; ikon + transform 0,45 detik, background/border-color 0,3 detik | BELUM terverifikasi |
| 11 | Dropdown "WHAT DO YOU NEED?" di form kontak | Klik | Dropdown tertutup dan tidak diklik — opsi selain "Not sure yet" tidak terlihat | tanpa aturan transition untuk dropdown select di CSS | BELUM terverifikasi |
| 12 | Tombol Guide "GET THE NOTES / GET THE BLUEPRINT" dan tombol "SELECT" paket | Klik | Tombol pembelian Guide dan tombol SELECT paket tidak diklik — alur Razorpay tidak dimasuki dan tidak terverifikasi | tombol tidak ada di HTML mentah (di-render JS); tanpa nilai durasi di CSS | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 3 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://typegridco.example — dicek terminal 27 Nov 2026, homepage 179.207 byte, CSS 0 file eksternal — seluruh CSS di 2 blok <style> inline, total 64.260 karakter.
- Font: Fraunces (serif) + Space Grotesk (sans), via Google Fonts.
- Warna token: #fff, #9db8ff, #0a0a0a, #04050a, biru #3E7BFA, merah #e74c3c, hijau #3ddc84.
- Prompt box / elemen utama: tidak ada prompt box. H1 .hero-title "Type & Grid Co." font-size clamp(42px,12vw,128px), animation riseIn 1s var(--ease) .45s forwards; header .site-nav position:fixed, transition background/border-color/padding .4s var(--ease); container max-width 1180px; --ease cubic-bezier(.22,.68,.32,1).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Hero title | 1 detik, delay 0,45 detik | cubic-bezier(.22,.68,.32,1) | .hero-title riseIn 1s |
| Marquee hero | 24 detik linear infinite | linear | .marquee marquee 24s |
| Marquee teks | 20 detik linear infinite | linear | .marquee-text marquee 20s |
| Globe hero | 26 detik linear infinite reverse | linear | foGlobe 26s |
| Orbit ring | 14 detik linear infinite | linear | foRing 14s |
| Satelit | 6 detik linear infinite | linear | foSat 6s |
| Grain | 1,2 detik steps(6) infinite | steps(6) | grain 1.2s |
| Scroll cue | 1,8 detik infinite | var(--ease) | cueDrop 1.8s |
| Logo draw | 1,3 detik forwards | var(--ease) | ldDraw 1.3s |
| Rise-in | 0,9–1 detik, delay 0,2–1,2 detik | var(--ease) | riseIn .9s/1s |
| Slide up | 0,4 detik forwards | var(--ease) | slideUp 0.4s |
| Header | background/border/padding 0,4 detik | var(--ease) | .site-nav |
| Loader | opacity/transform 0,7 detik; bar width 0,35 detik; svg draw 1,3 detik | var(--ease) | #loader / .loader-bar i / draw 1.3s |
| Tombol cookie | all 0,2 detik | — | .cookie-btn |
| FAQ jawaban | grid-template-rows 0,5 detik; ikon + transform 0,45 detik | var(--ease) | .faq-a / .faq-q .pm |
| Reveal | opacity/transform 0,8 detik | var(--ease) | .rise .8s |
| Transisi umum | 0,2–0,6 detik | var(--ease) | transition .2s/.3s/.4s/.45s/.6s |
- Layout & mobile: breakpoint max-width 860px (9×) / 560px / 960px, min-width 861px; prefers-reduced-motion 7 aturan; radius tersering 50%, 4px, 20px; font-size tersering 12px, 13px, 15px.
- Yang BELUM TERAMATI: 5 <video> di HTML mentah — 1 brand-reveal.mp4 (muted+loop+playsInline, TANPA autoplay) + 4 data-autoplay (muted+loop+playsInline, autoplay digerakkan JS); loader #loader ADA di HTML mentah (position:fixed, z-index 300) padahal observasi tidak melihat loader — status tidak diubah (tidak ada baris loader di §8A); tombol Guide/SELECT tidak ada di HTML mentah (di-render JS); angka statistik tidak ada di HTML mentah (di-render JS); counter hero = frame film 0→168 (film 7 detik, 168 frame — komentar inline script di HTML mentah); 0 <dialog> di HTML mentah; 1 <h1> ("Type & Grid Co.").
