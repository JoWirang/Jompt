# PROMPT FINAL — Halcyon Co 66

Buat replika 1:1 situs Halcyon Co 66 (https://halcyonco66.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll homepage, isi tidak berubah | header-opening 0.8 detik cubic-bezier(.16,1,.3,1), delay 0.3 detik | Terverifikasi |
| 2 | Hero video kantor bergerak | Load / waktu | Hero berupa video/foto kantor (pria berjas menunjukkan kertas ke wanita duduk, 2 orang lain, skyline kota) — frame berubah dari blank dark-teal saat load pertama menjadi scene kantor | 1 <video> loop+muted+playsInline, tanpa autoplay di markup; fade-in opacity 1.4 detik cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Statistik counter menghitung naik saat scroll | Scroll | Angka statistik terlihat nilai antara di screenshot saat scroll (misal "59%" tertangkap mid-count terhadap "Est. 60%"; "7M+" sempat tampil terdistorsi mid-render) | Tidak ditiming | Terverifikasi |
| 4 | Whack-A-Problem skor/timer berubah tanpa interaksi | Waktu | Skor game berubah sendiri tanpa dimainkan (page text 400, screenshot 300, timer 27–28 sebelum reload; setelah reload skor kembali "SCORE 0" dan timer "30") | Tidak ditiming | Terverifikasi |
| 5 | Hero blank dark-teal sesaat saat load pertama | Load | Hero sempat berupa blank dark-teal polos (0 HTML images decoded) di screenshot pertama, lalu scene kantor muncul | page-loader 1.1 detik cubic-bezier(.76,0,.24,1), delay 0.15 detik; video menunggu loader (data-loader-wait) | Terverifikasi |
| 6 | Iframe booking book-a-demo menampilkan spinner "Loading…" | Load | Area booking di /book-demo hanya menampilkan kartu putih dengan spinner dan teks "Loading…" saat observasi; field form tidak terlihat | Tidak ditiming | Terverifikasi |
| 7 | Tab studi kasus FSG / JMG / Root Financial | Klik | Hanya tab TIFF Funds yang terbuka (default); tiga tab lain TIDAK diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Carousel quote "Previous quote" / "Next quote" | Klik | Tombol carousel TIDAK dipakai — quote lain tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tujuh accordion produk (eComms, People, Program, Third-party, Reviews, Recordkeeping, Trust) | Klik | Ketujuh H3 accordion tampil collapsed dan TIDAK dibuka — body copy tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Dropdown header Product / Customers / Company | Klik | Dropdown header TIDAK dibuka — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading penuh yang terlihat di homepage, reload, maupun kelima tab sub-path (kecuali spinner iframe book-a-demo) | page-loader ADA di code: 1.1 detik cubic-bezier(.76,0,.24,1) (html[data-intro]) | TIDAK ada |
| 12 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent yang muncul; hanya tombol footer "Cookie settings" (tidak diklik) | tidak ada elemen dialog cookie di HTML mentah (CookieYes diinjeksikan JS) | TIDAK ada |
| 13 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul selama observasi | tidak ada elemen modal/pop-up di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### Sumber
- URL: https://halcyonco66.example — diperiksa 27 Nov 2026
- Homepage: 254.347 byte
- CSS: 2 file eksternal (5428f2e725cdc18e.css 2.103 byte — hanya @halcyonco66-face; 5ded95ffdf21bdf8.css 110.239 byte) + 1 `<style>` inline (73 karakter) — total 112.417 karakter
- 1 `<video>` di HTML mentah

### Font
- Outfit (display + body; woff2 `7b0b24f36b1a6d0b-s.p.woff2` dkk.), Geist Mono, Silkscreen, Space Mono

### Warna token
- --midnight #003738; --ivory #fdfdf6; --teal #006565; --teal-bright #008c8c; --emerald #4dbd97; --mint #bfe6d6; --ink-muted #335f5e; --ink-faint #446c6b; --action var(--emerald)

### Prompt box / elemen utama
- H1: class `text-display`, --text-display clamp(3rem, 2.143rem + 4.286vw, 6rem) = 48px → 96px
- Hero video: `<video src="/videos/home-hero-video.mp4" poster="/videos/home-hero-poster.jpg" loop muted playsInline preload="auto" data-loader-wait>` — TANPA atribut autoplay di markup; `.hero-video{opacity:0;transition:opacity 1.4s var(--ease-out)}`
- Container: --width-container 87.5rem (1400px); header max-w-[1480px]
- Loader: `html[data-intro] .page-loader-window` / `.page-loader-mark` — loader ADA di code (intro), konsisten dengan hero blank dark-teal saat pertama load
- Cookie: skrip CookieYes diinjeksikan (cdn-cookieyes.com), tidak ada markup dialog di HTML; tombol footer "Cookie settings" punya `transition-colors duration-fast` (150ms)
- Tidak ada elemen `<dialog>` / modal di HTML mentah

### Durasi & easing
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Header opening | 0.8 detik, delay 0.3 detik | cubic-bezier(.16,1,.3,1) | header [data-header-bar] animation header-opening |
| Menu settling / link hover | 0.15 detik | ease-out | transition-duration:.15s |
| Hero video fade-in | 1.4 detik | cubic-bezier(.16,1,.3,1) | .hero-video opacity |
| Page loader (window + mark) | 1.1 detik, delay 0.15 detik | cubic-bezier(.76,0,.24,1) | html[data-intro] loader-mark / loader-window |
| Hero entrance (rise) | 1.1 detik, delay 0.15 detik | — | inline --entrance-duration / data-entrance="rise" |
| Transisi umum | 0.15 / 0.3 / 0.5 detik | ease-out | --duration-fast / --duration-base / --duration-slow |
| Spin (loader) | 1 detik linear infinite | linear | .animate-spin |
| Marquee | 38 detik linear infinite | linear | .marquee-track — TIDAK ada elemen marquee-track di homepage HTML |
| go-caret | 1 detik steps(1) infinite | steps(1) | go-caret |
| typing-dot | 0.9 detik | — | typing-dot |
| diligenceDash | 1.6 detik | — | diligenceDash |

### Layout & mobile
- Breakpoint min-width 640 / 768 / 1024 / 1280 / 1536 px
- --space-margin clamp(1.25rem, 1.036rem + 1.071vw, 2rem)
- prefers-reduced-motion: 3 aturan

### Yang BELUM TERAMATI
- Durasi counter (angka bergerak) — digerakkan JS, tidak ada mekanisme counter di CSS/HTML
- Durasi game Whack-A-Problem — link eksternal (Halcyon Co 66.game), tidak ada timer/durasi di CSS
- Spinner book-a-demo — di dalam iframe pihak ketiga; `.animate-spin` 1 detik ada di CSS tapi tidak bisa dipetakan ke spinner di dalam iframe
- Transisi tab / carousel / accordion / dropdown — tidak ditemukan di CSS (hanya `summary{display:list-item}`)
- Marquee 38 detik ada di CSS tapi tidak ada elemennya di homepage HTML — tidak dipetakan ke §8A
- Durasi dialog cookie — CookieYes diinjeksikan JS, tidak ada elemen dialog di HTML mentah
