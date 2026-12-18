# PROMPT FINAL — Ledgerly Plus

Buat replika 1:1 situs Ledgerly Plus (https://ledgerlyplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky + berubah navy gelap ke putih | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll; latar berubah dari navy gelap (di atas hero) menjadi putih/terang (di atas section terang) | 500ms (transition-colors, class inline header) | Terverifikasi |
| 2 | Hero particle field bergerak | Load / waktu | Latar hero berupa medan partikel gelap berbentuk atom biru/cyan yang visibel bergeser antar screenshot | Tidak ditiming | Terverifikasi |
| 3 | H1 "Clarity Through Ledgerly Plus" muncul setelah delay (reveal) | Load | H1 TIDAK terbaca di screenshot pertama setelah load maupun reload; baru terlihat di pengamatan ulang setelah jeda (reveal effect, timing tidak terukur) | Tidak ditiming | Terverifikasi |
| 4 | Statistik counter rolling-digit | Scroll | Angka "5,000,000,000,000" terlihat sebagai counter digit berputar (mid-roll, sebagian digit terpotong/bertumpuk di screenshot pertama) | 5 detik, ease-out / cubic-bezier(.45,1.45,.8,1), infinite (animation-numbers; digit sederhana 0,5 detik) | Terverifikasi |
| 5 | Heading atas /about dan /careers muncul setelah delay | Load | Heading atas di /about dan /careers juga tidak langsung terlihat di screenshot pertama, baru muncul di pengamatan ulang | Tidak ditiming | Terverifikasi |
| 6 | FAQ kedua dan ketiga terbuka saat diklik | Klik | Dua pertanyaan FAQ collapsed TIDAK diklik — jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Menu RESOURCES dan COMPANY terbuka | Klik | Menu header TIDAK dibuka — isinya tidak terverifikasi | 0,15 detik ease-out (popoverIn/dialogIn), tutup 0,1 detik ease-in (popoverOut/dialogOut) | BELUM terverifikasi |
| 8 | SEARCH dan CATEGORY di /research memfilter artikel | Klik / ketik | Kontrol TIDAK dipakai — hasil filternya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol APPLY di lowongan /careers | Klik | Tombol APPLY TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat di load pertama, reload, maupun kelima tab sub-path | Tidak ada | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent yang muncul di halaman mana pun | Tidak ada | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** https://ledgerlyplus.example 27 Nov 2026. Homepage 89.836 byte. CSS 2 file, total 303.237 karakter (0vucb7iegrnd-.css 11.944 karakter; 1bx0x6boyupka.css 291.293 karakter). Diunduh dengan curl, 1 percobaan per file, semua HTTP 200.

**Font:** Inter (woff2 via Cloudflare Fonts, mis. cf-Inter-8d3d8bfa3cce1f16-s.woff2), aeonik (woff2: aeonik_fono_bold, aeonik_fono_medium, aeonik_fono_regular), ataero (woff2: at_aero_medium, at_aero_retina). font-family utama: Inter, system-ui, -apple-system, 'Segoe UI', Roboto; aeonik/ataero untuk heading/display.

**Warna token:** #2D6AE7 biru utama (30x), #0B101C navy gelap, #101828, #98A2B3 abu sekunder, #F9FAFB latar terang, #F2F4F7, #D0D5DD border, #475467, #667085.

**Prompt box / elemen utama:** Tidak ada prompt box. Header nav berupa div (bukan elemen header) class "border-b border-foreground sticky top-0 z-40 w-full bg-background px-6 lg:px-9 2xl:px-0 transition-colors duration-500". H1 memakai span dengan inline style "opacity:0; transform:translateY(50%) rotateX(-45deg)" — reveal digerakkan JS, tanpa durasi CSS. Counter container punya inline style "--transform-start:130px; --transform-end:-520px; --delay:0ms".

**Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header (transition-colors) | 500ms | default | class inline div header |
| Counter rolling-digit (.animation-numbers) | 5 detik, infinite | ease-out (container/value), cubic-bezier(.45,1.45,.8,1) (numbers-simple) | 1bx0x6boyupka.css |
| Digit sederhana (.animation-numbers--simple) | 0,5 detik, 1 iterasi, both | cubic-bezier(.45,1.45,.8,1) | 1bx0x6boyupka.css |
| Menu overlay buka (popoverIn/dialogIn) | 0,15 detik | ease-out | 1bx0x6boyupka.css |
| Menu overlay tutup (popoverOut/dialogOut) | 0,1 detik | ease-in | 1bx0x6boyupka.css |
| Transisi default | 150ms | default | --default-transition-duration:.15s |
| fadeIn | 0,4 detik, both | ease | keyframes fadeIn |
| slideIn | 0,2 detik, forwards | ease-out | keyframes slideIn |
| sr-chip-in | 0,3 / 0,35 / 0,4 detik, both | ease | CSS (0 pemakaian di HTML homepage) |
| Marquee | var(--duration), nilai tidak ditemukan | linear, infinite | .marquee{animation:marquee var(--duration) linear infinite} — --duration tidak ada di HTML maupun CSS |
| scaleIn / scaleOut | 0,15 detik / 0,2 detik | ease-out / ease-in | keyframes scaleIn/scaleOut |
| pulse | 1,5 detik, infinite | default | keyframes pulse |
| Kelas durasi yang ada | 0/100/150/200/300/400/500/600/700/800/1000 | — | duration classes di CSS |
| Easing paling sering | — | ease 62x, ease-out 12x, cubic-bezier(.45,1.45,.8,1) 3x | hitungan kemunculan di CSS |

**Layout & mobile:** Container max-w-[1224px]. H1 text-[74px] leading-[75px] lg:text-[90px] lg:leading-[92px] max-w-[310px] 2xl:max-w-[660px]. Breakpoint min-width 40rem, 48rem, 64rem, 80rem, 94.5rem, 105rem, 1512px. Border-radius paling sering 6px/7px. prefers-reduced-motion: 2 aturan.

**Yang BELUM TERAMATI:** Durasi reveal H1 dan heading (JS-driven, span inline opacity:0 + transform tanpa class animasi). Durasi particle field hero (0 kemunculan 'particle' di HTML/CSS, 0 tag canvas — digerakkan JS/WebGL). Durasi accordion FAQ ('accordion' 0 di CSS). Durasi filter SEARCH/CATEGORY di /research. Durasi tombol APPLY di /careers. Nilai --duration marquee (tidak ditemukan di HTML maupun CSS). Loader visual (satu-satunya kemunculan 'loader' di HTML adalah "scriptLoader" di JSON config Next.js untuk google-tag-manager — bukan loader visual). Cookie dialog (0 kemunculan 'cookie' di HTML). Menu RESOURCES/COMPANY: label RESOURCES tidak ada di HTML statis (di-render JS); tombol "Company" ada di panel menu dengan class transition-all (150ms default); nilai overlay 0,15/0,1 detik di atas adalah animasi overlay Radix di CSS situs (popoverIn/dialogIn dan popoverOut/dialogOut).
