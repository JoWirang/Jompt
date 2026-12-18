# PROMPT FINAL — Bramble Labs 21

Buat replika 1:1 situs Bramble Labs 21 (https://bramblelabs21.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero muncul pucat lalu penuh (fade-in) | Load | Saat first load, heading hero, copy hero dan gambar perangkat tampak sangat pucat, lalu sepenuhnya gelap/opaque di screenshot berikutnya | fade-in-load 1,2 detik linear (delay 0,1 detik); hero-devices-settle 1,1 detik ease-out (delay 0,1 detik) | Terverifikasi |
| 2 | Teks kaki halaman muncul pucat sesaat setelah reload | Load | Setelah reload, teks di kaki halaman ("Try Bramble Labs 21 free for 7 days") tampak sangat pucat di screenshot sesaat setelah reload | fade-in-load 0,3–0,8 detik var(--ease-content-enter) | Terverifikasi |
| 3 | Gambar pending saat first load, lalu decoded | Load | 4 gambar pending saat screenshot homepage pertama; di screenshot berikutnya gambar yang diperiksa sudah ter-decode | tidak ada animasi pemuatan gambar di CSS (loading digerakkan browser, tanpa durasi di CSS) | Terverifikasi |
| 4 | Video slide "Everywhere you work" tidak dapat diputar | Load | Slide "Everywhere you work" mencantumkan entri video "Unable to play media." di tampilan halaman | 5 <video> di HTML mentah (muted+playsInline, tanpa autoplay, src diisi JS); 1 video loop + fade opacity 500ms | Terverifikasi |
| 5 | Carousel "More than a clipboard" ganti slide | Klik | Kontrol "Go to slide 1" sampai "Go to slide 4", "Previous slide" dan "Next slide" tidak diklik — pergantian slide tidak terverifikasi | tidak ada autoplay/carousel interval di HTML maupun CSS (pergantian slide manual) | BELUM terverifikasi |
| 6 | Menu "Use Cases" di header | Klik | Menu "Use Cases" tidak diklik — isinya tidak terverifikasi | menu 0,3 detik var(--menu-close) / 0,5 detik var(--menu-spring); submenu 0,17 detik ease-out + 0,5 detik | BELUM terverifikasi |
| 7 | Tab "Designers" / "Writers" / "Teams" | Klik | Tab selain "Developers" tidak diklik — isinya tidak terverifikasi | indikator tab (segmented pill) left/width 0,2 detik ease-out | BELUM terverifikasi |
| 8 | Opsi billing "Monthly" / "Lifetime" dan tab "Team" di /pricing | Klik | Opsi Monthly, Lifetime dan tab Team tidak diklik — harganya tidak terverifikasi | indikator segmented control left/width 0,2 detik ease-out (sama seperti tab homepage) | BELUM terverifikasi |
| 9 | Jawaban FAQ di /pricing (10 pertanyaan) | Klik | 10 pertanyaan FAQ collapsed tidak dibuka — jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Tombol "Ask a question" / "Report a problem" di /contact | Klik | Tombol kartu kontak tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada spinner, loader, atau layar loading yang terlihat di kunjungan ini | 0 'loader' di CSS (tidak ada elemen loader/spinner di CSS) | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, pop-up, atau banner yang terlihat di kunjungan ini | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs21.example — dicek terminal 27 Nov 2026, homepage 191.444 byte, CSS 1 file, total 94.542 karakter (1wq_5nwarcg0v.css).
- Font: tumpukan font sistem — var(--default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif); mono ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas. Tidak ada file woff2.
- Warna token: #100000 (teks gelap, 5x), #ff7189, #ff3437, #9d2035 (aksen merah/merah muda).
- Prompt box / elemen utama: tidak ada prompt box. Header fixed top-0 (h-16 / lg:h-18, 64px/72px). H1 .text-display-l: 2,5rem HP / 3,25rem / 3,75rem desktop. Container .page-container max 1240px, padding-inline 20px; konten max 840px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Hero fade-in (fade-in-load) | 1,2 detik (delay 0,1 detik) | linear | CSS: animation:1.2s linear .1s backwards fade-in-load |
| Hero perangkat settle | 1,1 detik (delay 0,1 detik) | ease-out | CSS: animation:1.1s ease-out .1s backwards hero-devices-settle |
| Konten masuk (fade-in-load) | 0,3 / 0,6 / 0,8 detik | var(--ease-content-enter) (kurva linear()) | CSS |
| Rise-in (fade + gerak) | 0,9 detik (fade) / 0,7 detik (gerak) | cubic-bezier(.4,0,.2,1) | CSS: rise-in-fade .9s / rise-in-move .7s var(--ease-rise-in) |
| Default transition | 150ms | — | CSS: --default-transition-duration:.15s |
| Menu buka/tutup | 0,3 detik (tutup) / 0,5 detik (buka) | var(--menu-close) / var(--menu-spring) (kurva linear()) | CSS |
| Submenu | opacity 0,17 detik ease-out; translate 0,5 detik | var(--submenu-spring) | CSS |
| Indikator tab (segmented pill) | left/width 0,2 detik | ease-out | CSS: [data-ready] .segmented-pill |
| Footer mark | 0,4 detik (delay 1 detik) | linear | CSS: animation:.4s linear 1s both footer-mark-* |
| Ikon Black Friday (bf-icon-glow) | 6 detik infinite alternate | ease-in-out | CSS |
| Help fade-in | 0,2 detik | ease-out | CSS: animation:.2s ease-out help-fade-in |
| Header frost fade | scroll-linked (tanpa durasi waktu) | linear | CSS: animation-timeline:scroll() |
| Footer-in / scrolled | scroll-linked (step-start, tanpa durasi waktu) | — | CSS: animation:step-start both footer-in, scrolled |
| Video | 5 <video> muted+playsInline, tanpa autoplay, src diisi JS; 1 video loop + fade opacity 500ms | — | HTML mentah |
- Layout & mobile: breakpoint min-width 40rem (640px) / 48rem (768px) / 62,5rem (1000px) / 80rem (1280px) / 96rem (1536px); H1 40px HP / 52px / 60px desktop; container max 1240px; prefers-reduced-motion: reduce ada (4 aturan, animasi dimatikan).
- Yang BELUM TERAMATI: tidak ada autoplay/carousel interval di HTML maupun CSS (pergantian slide carousel manual); 0 'cookie' di HTML mentah; 0 'loader' di CSS; tidak ada aturan accordion FAQ di CSS homepage (durasi buka/tutup FAQ /pricing tidak terukur); durasi reveal kata H1 dan metrik demo tidak ada di CSS (JS).
