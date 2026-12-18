# PROMPT FINAL — KinetixOps Nine

Buat replika 1:1 situs KinetixOps Nine (https://kinetixopsnine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header menyederhanakan saat scroll | Scroll | Header atas (navigasi lengkap) menyederhanakan saat scroll: hanya logo KinetixOps Nine dan tombol "Start building" yang terlihat di atas | header md:fixed, transition-colors duration-200 ease-out (terverifikasi di CSS) | Terverifikasi |
| 2 | Globe 3D tidak merender (area putih/kosong) | Load | Area globe di "Region: Earth" tampil putih/kosong di screenshot scroll; teks laporan: "3D globe visualization requires hardware acceleration" | canvas globe ADA di HTML mentah; container transition duration-900ms cubic-bezier(.22,1,.36,1), opacity-0/scale-0.97 awal; tidak merender saat observasi | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di footer | Load | Reload mengembalikan browser ke posisi footer/bawah, bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 4 | Rotasi cerita pelanggan (Intercom, DoorDash, Discord, Zendesk, Lovable, npm, SiteGPT, Liveblocks, Leagued, Seated, People, Shopify) | Klik | Tombol cerita pelanggan dan "Pause customer story and logo rotation" tidak diklik — pergantian cerita tidak teramati | Tidak ditiming | BELUM terverifikasi |
| 5 | Tab pricing "SASE / Zero Trust" dan "Compute & Storage" | Klik | Tab pricing selain "Network & CDN" tidak diklik — harga per kategori lain tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tombol "Load more" di blog | Klik | Tombol "Load more" tidak diklik — artikel tambahan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Contact us today" di /contact | Klik | Tombol "Contact us today" dalam keadaan disabled dan tidak diklik; field form tidak terlihat di atas halaman | Tidak ditiming | BELUM terverifikasi |
| 8 | Menu navigasi header (Products, Solutions, Resources) | Klik | Menu header tidak diklik — isi dropdown tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat di homepage maupun subpage | tidak ada elemen loader/spinner di HTML mentah ('loader' hanya nama script GTM/Zaraz) | TIDAK ada |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah ('cookie' hanya pengecekan document.cookie __cf_logged_in di JS) | TIDAK ada |
| 11 | Announcement bar | Load | Tidak ada announcement bar yang terlihat di atas homepage | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat memutar di hero | 1 <video> hero background autoplay+loop+muted+playsInline, opacity-0, transition-opacity duration-500 ease-out (pending, belum loaded saat observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixopsnine.example — dicek terminal 27 Nov 2026, homepage 1.334.658 byte, CSS 4 file, total 680.531 karakter (_separator.DUaFCgDy.css 659.024 byte; DomainSearchApp.BvqqtzyA.css 8.658 byte; index.CN3UJUeJ.css 5.982 byte; index.Cm-titPL.css 6.865 byte) + 4 blok `<style>` inline.
- Font: FT Kunst Grotesk, STK Bureau Sans, Apercu Mono Pro, Departure Mono (monospace); default ui-sans-serif / system-ui.
- Warna token: --color-accent-100 (dipakai di text-shadow H1); token warna lain memakai variabel Tailwind (--color-*, --default-font-family) yang tidak terurai nilainya di file yang diunduh.
- Prompt box / elemen utama: tidak ada prompt box. H1 `.home-hero-title` max-w-[1080px]; ukuran font H1 tidak tercatat di CSS yang diunduh (tidak ada aturan `.home-hero-title` di 4 file CSS). Header `<header class="... absolute top-0 ... md:fixed ... transition-colors duration-200 ease-out">` — fixed di md ke atas, transition-colors 200ms ease-out. Container max-w-[1080px] / [1200px] / [1480px]; grid 1 kolom HP / md:2–4 / lg:2–12 kolom.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | transition-colors 200ms | ease-out | HTML: `transition-colors duration-200 ease-out` pada `<header>` |
| Video hero background | transition-opacity 500ms | ease-out | HTML: `<video data-hero-background-video ... autoplay loop muted playsinline preload="none" ... opacity-0 transition-opacity duration-500 ease-out>` |
| Globe 3D (canvas) | container transition 900ms | cubic-bezier(.22,1,.36,1) | HTML: container canvas `duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ... scale-[0.97] opacity-0` |
| Logo strip pelanggan | 20 detik linear infinite | linear | CSS: `animation:20s linear infinite infinite-scroll` (class `animate-infinite-scroll`) |
| Default transition | 100ms (--default-transition-duration:.1s) | ease (paling sering, 99×) | CSS: `--default-transition-duration:.1s`; duration classes 0/100/150/200/250/300/400/500/600/700/1000/2000 |
| Easing tersering | — | ease 99×, ease-out 36×, ease-in-out 16×; cubic-bezier(.25,.46,.45,.94) 5×, cubic-bezier(.22,1,.36,1) 4×, cubic-bezier(.4,0,.2,1) 4× | CSS |
| Skeleton / shimmer / loading dots | skeleton 1,5 detik ease-in-out infinite; shimmer 1,8 detik ease-in-out infinite; loading-dot 1,5 detik linear infinite | ease-in-out / linear | CSS: `animation:1.5s ease-in-out infinite skeleton`, `1.8s ease-in-out infinite shimmer`, `1.5s linear infinite loading-dot-2/3` — definisi ada di CSS, elemennya tidak ada di HTML mentah homepage |
| Caret blink | 0,5 detik step-end infinite; 1,05 detik step-end infinite | step-end | CSS: `animation:.5s step-end infinite blink`, `1.05s step-end infinite cursor-blink` |
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem; prefers-reduced-motion: reduce 11 aturan; radius tersering .25rem, 3px, 50%; font-size tersering .8125rem (13px), .875rem (14px), .75rem (12px).
- Yang BELUM TERAMATI: tidak ada elemen loader/spinner di HTML mentah ("loader" hanya nama script GTM/Zaraz); tidak ada elemen dialog cookie di HTML mentah ("cookie" hanya pengecekan document.cookie `__cf_logged_in` di JS); tidak ada elemen announcement bar di HTML mentah; rotasi cerita pelanggan (tab Intercom/DoorDash/dll) digerakkan React island — interval rotasi tidak ada di HTML mentah; ukuran font H1 tidak tercatat di CSS yang diunduh; video hero autoplay+loop+muted+playsInline tapi opacity-0 dan `data-hero-video-loaded="false"` (belum loaded saat observasi).
