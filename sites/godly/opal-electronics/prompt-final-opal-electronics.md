# PROMPT FINAL — Beacon Labs West

Buat replika 1:1 situs Beacon Labs West (https://beaconlabswest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Layar hitam sebelum background image muncul | Load | Saat first load dan segera setelah reload, viewport seluruhnya hitam kecuali wordmark "Beacon Labs West" putih di kiri atas (dan footer saat reload); browser melaporkan 1 gambar HTML pending lalu 1 decoded dan foto muncul | gambar first-frame fade-in opacity 0,5 detik (HP) / 1,5 detik (desktop ≥1024px) — transition-opacity duration-500 lg:duration-1500 | Terverifikasi |
| 2 | Framing foto berubah saat scroll | Scroll | Saat scroll, framing foto latar berubah: atas menampilkan meja dari atas dengan kamera, kamera merah, papan sirkuit hitam dan tabung berwarna; lebih bawah terlihat objek lain (gagang logam, panel logam abu-abu besar, papan sirkuit); dekat bawah foto berganti hitam dengan wordmark "Beacon Labs West" dotted besar | framing digerakkan JS saat scroll (VideoTextScroller); 0 animation-timeline/scroll-timeline di CSS; tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di bawah | Load | Reload mengembalikan posisi scroll dekat bawah halaman (tempat sebelum reload), sehingga footer terlihat segera setelah reload sampai kembali ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Tautan footer (Support, Terms, Privacy, Jobs, Contact) | Klik | Tautan footer tidak diklik — tujuannya tidak terverifikasi | tautan footer tanpa aturan transition di CSS | BELUM terverifikasi |
| 5 | Tautan "one" di H1 sub-page | Klik | Kata "one" yang bergaris bawah di H1 sub-page tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Video player region (video / parallax / sequence) | Load | Struktur halaman mencantumkan region "video player", tetapi tidak ada kontrol play/pause atau gerakan yang terlihat; apakah latar adalah video, parallax, atau sequence gambar TIDAK terverifikasi | 0 <video> di HTML mentah; video latar hanya referensi og:video (Mux mp4) di meta; player di-render JS | BELUM terverifikasi |
| 7 | Konten di bawah atas sub-page (footer sub-page) | Load | Footer sub-page ada di struktur halaman tetapi di bawah viewport atas dan TIDAK terlihat di tampilan atas saja | Tidak ditiming | BELUM terverifikasi |
| 8 | Wordmark "Beacon Labs West" dotted di bawah letter (extent penuh) | Load | Wordmark dotted besar tidak pernah terlihat utuh dalam satu viewport — huruf terpotong di atas dan sisi di semua tampilan; extent penuh dan teks pendampingnya TIDAK terverifikasi | wordmark 'Beacon Labs West' dotted tidak ada di HTML mentah (di-render JS/video); tanpa nilai durasi di CSS | BELUM terverifikasi |
| 9 | Tautan wordmark header | Klik | Tujuan tautan wordmark header tidak diklik — tidak terverifikasi | header position:fixed (terverifikasi di HTML mentah); tautan wordmark tanpa aturan transition di CSS | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader text, spinner, progress indicator, atau pesan "loading" yang terlihat di titik mana pun | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, consent notice, atau pop-up/dialog yang muncul di homepage, reload, atau atas sub-page mana pun | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Harga / statistik / nama produk | Load | Tidak ada harga, statistik, atau nama produk yang terlihat di mana pun di situs ini | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabswest.example — dicek terminal 27 Nov 2026, homepage 46.171 byte, CSS 2 file Next.js, total 37.395 karakter (10q4ephv9ac8h.css 185 + 15pw_5mxhmodq.css 37.210).
- Font: "Die Grotesk C", system-ui, sans-serif. 0 woff2 di HTML mentah.
- Warna token: #000, #fff, #767676, kuning #ffdb00/#ffdb01, #ccc, #e6e6e6.
- Prompt box / elemen utama: tidak ada prompt box. 0 <h1> di HTML mentah (heading utama adalah H2 "the table", font-size via var --heading-fs-desktop 3.398vw / mobile 12vw); header <header class="fixed top-[0]..."> position:fixed; container max-width 1380px; section VideoTextScroller aspect-ratio var(--mobile-ratio)/--desktop-ratio.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Gambar first-frame (fade-in) | opacity 0,5 detik (HP) / 1,5 detik (desktop ≥1024px) | — | transition-opacity duration-500 lg:duration-1500 |
| Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | --default-transition-duration:.15s |
| Noise overlay | 0,4 detik step-end infinite | step-end | animate-[noise_0.4s_steps(1)_infinite] |
| Duration classes | 0,2 detik / 0,5 detik / 0,24 detik | — | .duration-200/.duration-500/.duration-[240ms] (utility; hanya duration-500 + lg:duration-1500 dipakai di HTML) |
- Layout & mobile: breakpoint min-width 40/48/64/80/96rem, 1024px, 1550px; prefers-reduced-motion 0 aturan; radius 4px/8px/28px; font-size tersering 14px, 24px, 28px, 40px.
- Yang BELUM TERAMATI: 0 <video> di HTML mentah; video latar hanya referensi og:video (Mux mp4, stream.mux.com) di meta — player di-render JS; wordmark "Beacon Labs West" dotted tidak ada di HTML mentah (di-render JS/video); 0 'cookie', 0 'loader' di HTML mentah dan CSS; 0 <form>; hanya 1 <img> di HTML mentah (first-frame); framing foto digerakkan JS saat scroll (VideoTextScroller, 0 animation-timeline/scroll-timeline di CSS).
