# PROMPT FINAL — SignalOps One

Buat replika 1:1 situs SignalOps One (https://signalopsone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header (logo "SignalOps One", "PORTFOLIO", "TEAM") tetap terlihat di atas di setiap screenshot saat scroll ke footer; teks header putih di hero abu-abu, gelap di section putih di bawahnya | header position:fixed (terverifikasi di CSS); transisi 0,2s/0,3s | Terverifikasi |
| 2 | Scroll movement | Scroll | Konten halaman bergerak naik halus saat scroll ~0,7 layar; section masuk dan keluar viewport berurutan (hero, stats, investment areas, difference, testimonial slider, latest news, footer); tidak ada jolting/jumping | 0 @signalopsone scroll-reveal di CSS; transisi umum 0,2s/0,3s | Terverifikasi |
| 3 | Testimonial slider | Klik | Counter tetap "1 / 12" dan slide pertama (Vishal Gupta) yang sama terlihat di setiap view selama scroll; kontrol "Previous slide" / "Next slide" tidak dipakai, transisi slide tidak terlihat | tanpa autoplay delay di HTML mentah; Swiper CSS terambil (preloader spin 1s linear infinite) | BELUM terverifikasi |
| 4 | Hero video (iframe vidzflow) | Load | Iframe berjudul "SignalOps One 2" dari "app.vidzflow.com" tidak termuat — halaman melaporkan "refused to connect." dan hanya ikon dokumen rusak kecil di tengah hero abu-abu; tidak ada video yang diputar, tidak ada kontrol video | iframe hero ap=true&muted=true&loop=true di HTML mentah | BELUM terverifikasi |
| 5 | Tidak ada animasi lain | Load | Tidak ada video autoplay, marquee, elemen berputar/berdenyut, loader berputar, background animasi, atau elemen bergerak di daftar investment-areas maupun "Latest from SignalOps One" | 0 <video> di HTML mentah; keyframe hanya spin 0,8s linear infinite + swiper-preloader-spin 1s | TIDAK ada |
| 6 | Loader / spinner | Load | Tidak ada loader, spinner, atau pesan "checking your browser" di load awal maupun reload; konten halaman sudah ada di view pertama setelah tiap load | 0 "loader"/"spinner" di HTML mentah | TIDAK ada |
| 7 | Reload mengembalikan posisi scroll ke footer | Load | Setelah reload, browser memulihkan posisi scroll sebelumnya (di footer); lalu di-scroll kembali ke atas untuk mengecek ulang hero | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalopsone.example — dicek terminal 28 Nov 2026, homepage 69.348 byte, CSS 3 file, total 91.676 karakter.
- Font: "SignalOps One Monument Grotesk Trial" (heading/body via var(--font-family--heading) / var(--font-family--body)); fallback Arial, Helvetica Neue, Helvetica, Ubuntu, Segoe UI, Verdana, sans-serif.
- Warna token: #fafafa, #c8c8c8, #e2e2e2, #3898ec, #0082f3, #6ccfff, #d3e7f1, #07020a, #dd23bb, #2d62ff.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 "Backing the best for the distance" ada di HTML mentah (tanpa class ukuran di tag-nya); font-size 5rem (80px) dan 3,5rem (56px) ada di CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum | 0,2s / 0,3s | ease (3x), ease-out (2x) | CSS |
  | Transisi opacity / background / border / color / filter / height / transform | 0,1s / 0,2s / 0,3s | tidak tercatat | CSS |
  | Spin | 0,8s linear infinite | linear | CSS |
  | Swiper preloader spin | 1s linear infinite | linear | CSS |
  | Duration classes | tidak tercatat | tidak tercatat | CSS |
  | Testimonial slider autoplay | tanpa autoplay delay di HTML mentah | tidak tercatat | HTML |
  | Hero video | iframe ap=true&muted=true&loop=true | tidak tercatat | HTML mentah |
- Layout & mobile: container max-width 100% / 100vw; H1 5rem (80px) di CSS (desktop); grid tidak tercatat; breakpoint max-width 479 / 767 / 991px; header position:fixed (5x) / sticky (1x) di CSS; radius tersering 50% (3x), 3px (2x); font-size tersering 14px (6x), 1,25rem (20px), 18px.
- Yang BELUM TERAMATI: durasi/easing transisi header (nilai umum 0,2s/0,3s ada, pemetaan ke header tidak terverifikasi); durasi transisi slide testimoni (tidak ada di CSS yang terambil); apakah video hero benar-benar autoplay/muted/loop saat diputar (iframe gagal load di browser observasi; parameter URL ap=true&muted=true&loop=true tercatat di HTML mentah); ukuran H1 HP; apakah ada loader (0 "loader"/"spinner" di HTML mentah); teks cookie (0 "cookie" di HTML mentah).

## GENERATION PROMPT

Bangun replika SignalOps One dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
