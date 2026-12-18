# PROMPT FINAL — Ledgerly Studio

Buat replika 1:1 situs Ledgerly Studio (https://ledgerlystudio.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky (frosted) di semua posisi scroll | Scroll | Header blur/frosted tetap terlihat di atas viewport di setiap langkah scroll homepage | Tidak ditiming | Terverifikasi |
| 2 | Header berubah blur saat scroll | Scroll | Header tampil blur/frosted dari posisi atas, berbeda dari halaman gelap (di /pricing header berwarna netral abu-abu gelap dengan latar gelap) | Tidak ditiming | Terverifikasi |
| 3 | Pill "NEW Inbound Email API" di hero | Load | Pill terlihat di hero di atas H1 | Tidak ditiming | Terverifikasi |
| 4 | Animasi kartu prompt di hero | Load / Scroll | Kartu prompt putih terlihat di hero dengan kursor; tidak ada perubahan frame yang tercatat di screenshot | Tidak ditiming | BELUM terverifikasi |
| 5 | Loader progress bar biru + spinner saat redirect | Load | Loader tipis biru dengan spinner gelap terlihat saat membuka /about, /contact, /careers yang redirect ke /login | Tidak ditiming | Terverifikasi |
| 6 | Loader pada halaman normal (homepage, /pricing, /blog) | Load | Tidak ada loader yang terlihat di homepage, /pricing, maupun /blog | Tidak ada | TIDAK ada |
| 7 | Tab bahasa kode cURL/NodeJS/dll di #01 TRANSACTIONAL | Klik | Tab bahasa terlihat (cURL terpilih); tab lain TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 8 | Volume selector /pricing mengubah harga | Klik | Slider volume terlihat di 25K default; nilai lain TIDAK digerakkan — harga di volume lain hanya dari tabel di page text | Tidak ditiming | BELUM terverifikasi |
| 9 | FAQ accordion /pricing membuka jawaban | Klik | 12 pertanyaan terlihat collapsed; tombol TIDAK dibuka — jawaban dari page text dicatat sebagai tidak dibuka | Tidak ditiming | BELUM terverifikasi |
| 10 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up atau modal selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** https://ledgerlystudio.example 27 Nov 2026. Homepage 207.724 byte. CSS 3 file, total 204.786 karakter (1dc4c00aa1312156.css 6.099 karakter; b5fdabc7e2a91b0e.css 193.696 karakter; f5f90f99dd8f1f07.css 4.991 karakter). Diunduh dengan curl, 1 percobaan per file, semua HTTP 200.

**Font:** Geist, Geist Mono, Lexend Giga, cooperLtBT (Cooper Light BT), dataType (3 file woff2). H1 memakai font-cooper.

**Warna token:** #262626, #171717, #51A2FF, #D97757, #FF2056.

**Prompt box / elemen utama:** Tidak ada prompt box terukur. H1 class "font-cooper text-[40px] lg:text-[80px] leading-110". Nav berupa div class "sticky top-0 w-full backdrop-blur-lg z-50 flex justify-center" — tanpa class transisi (tidak ada elemen header). "Animated input background" di hero adalah tag img (pixel-mountain-lake.png), bukan animasi CSS. Pill "NEW Inbound Email API" tidak ada di HTML statis ('NEW' 0 kemunculan — di-render JS; teks "Inbound Email API" hanya ada di JSON-LD). Teks prompt hero ("Create a newsletter campaign..."), stats '5,224,390', dan tombol 'BOOK A DEMO' tidak ada di HTML statis (di-render JS).

**Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi default | 150ms | default | --default-transition-duration:.15s |
| Tooltip (slideDownAndFade / slideUpAndFade / slideLeftAndFade / slideRightAndFade) | 0,4 detik | cubic-bezier(0.16,1,0.3,1) | keyframes — TooltipContent saja, BUKAN accordion |
| fadeInFromNone | 0,2 detik | ease-in-out | keyframes |
| dashdraw | 0,5 detik, linear, infinite | linear | keyframes |
| trace | 3 detik, ease-in-out, infinite | ease-in-out | keyframes |
| gradientFlow (center/left/right) | 1,5 detik, linear, infinite, paused | linear | keyframes (0 pemakaian di HTML) |
| marquee (logo strip) | 20 detik, linear, infinite | linear | keyframes |
| spin-long | 3 detik, linear, infinite | linear | .animate-spin-long (0 pemakaian di HTML) |
| logo-carousel enter/exit | 0,5 detik | ease (var --curve) | keyframes, --duration:.5s |
| blink | keyframe saja, tanpa durasi shorthand terukur | — | keyframes blink |
| showcase-tab-progress / -horizontal | keyframe translate saja; durasi tidak ditemukan di CSS | — | hanya override reduced-motion di CSS |
| Kelas durasi yang ada | 75/100/150/200/300 | — | duration classes di CSS |
| Easing paling sering | — | ease 14x, ease-in-out 8x, cubic-bezier(0.16,1,0.3,1) 5x | hitungan kemunculan di CSS |

**Layout & mobile:** Container max-w-6xl. H1 text-[40px] lg:text-[80px] leading-110. Breakpoint min-width 48rem, 40rem, 375px, 64rem, 80rem, 96rem. Border-radius paling sering 6px. prefers-reduced-motion: 5 aturan.

**Yang BELUM TERAMATI:** Semua baris §8A batch ini — 0 sel baru terisi dari terminal. Header sticky/frosted (nav tanpa class transisi). Pill NEW (tidak ada di HTML statis). Kartu prompt hero (latarnya img, teks prompt di-render JS). Loader saat redirect (elemen loader tidak ada di homepage HTML; 'animate-spin' 0 di HTML; spin-long 3 detik ada di CSS tapi tidak terikat ke elemen loader). Tab bahasa kode cURL/NodeJS (tombol tanpa class transisi; durasi showcase-tab-progress tidak ada di CSS). Volume selector /pricing (konten /pricing di-render JS). FAQ accordion ('accordion' di CSS hanya aturan tipografi .accordion-label/.accordion-content, tanpa animasi; 'Accordion' 0 di HTML). Loader halaman normal (satu-satunya kemunculan 'loader' adalah "scriptLoader" di JSON config, bukan loader visual). Cookie (0 kemunculan 'cookie' di HTML). Video (0 tag video di HTML).
