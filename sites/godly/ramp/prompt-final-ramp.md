# PROMPT FINAL — Bridgeport Pay Craft

Buat replika 1:1 situs Bridgeport Pay Craft (https://bridgeportpaycraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky saat scroll | Scroll | Header tetap pinned di atas di setiap screenshot scroll | header position:fixed (terverifikasi di HTML mentah) | Terverifikasi |
| 2 | Live counter naik terus | Load | Angka counter naik antar screenshot (RECEIPTS PROCESSED 1,234,155 ke 1,234,175; TOTAL AI ACTIONS 1,507,833 ke 1,508,001) | counter naik digerakkan JS; interval tick tidak ada di HTML mentah/CSS | Terverifikasi |
| 3 | Persentase hero live berubah | Load | Persentase di bawah "US CORPORATE PAYMENTS PROCESSED BY Bridgeport Pay Craft:" berubah antar tampilan (sekitar 0.99% lalu 1.0104152%) | persentase live digerakkan JS; tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Panel scroll-animation fade in/out ("Now sing together") | Scroll | Panel-panel berbeda fade in/out di viewport yang sama saat scroll ("Pay suppliers", lalu "Bridgeport Pay Craft AP Agent" / "Payroll Sync", lalu "Bridgeport Pay Craft Intelligence" dengan "Ask Bridgeport Pay Craft" / "Insights") | tanpa aturan animation-timeline di CSS; fade in/out panel digerakkan JS | Terverifikasi |
| 5 | Panel hero pucat menampilkan kartu saat scroll | Scroll | Panel besar pucat di hero menampilkan kartu antarmuka produk saat scroll (mis. kartu invoice $10,000.00 / $7,500 / $2,000, tab "Banking") | 2 <video> autoplay+muted+loop+playsInline di HTML mentah (varian mobile/desktop); kartu tampil digerakkan JS | Terverifikasi |
| 6 | Carousel blog: kartu kedua samar di tepi kanan | Load | Di /blog, carousel artikel unggulan menampilkan kartu pertama penuh dan kartu kedua samar di tepi kanan | Tidak ditiming | Terverifikasi |
| 7 | Carousel careers: potret tengah lebih besar | Load | Di /careers, carousel potret menampilkan potret tengah lebih besar dari potret tetangga | Tidak ditiming | Terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loading spinner yang terlihat di halaman mana pun | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 9 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, pop-up, atau prompt sign-in yang muncul | tidak ada elemen dialog cookie di HTML mentah (hanya 'hasExitIntentCookie' di data JSON) | TIDAK ada |
| 10 | Video autoplay di homepage | Load | Tidak ada video yang terverifikasi memutar; "Watch Video" tidak diklik | 3 <video> autoplay+muted+loop+playsInline terverifikasi di HTML mentah | BELUM terverifikasi |
| 11 | Panel hero berupa video / animasi / gambar statis | Load | Tidak dapat diverifikasi dari screenshot apakah panel hero besar adalah video, animasi, atau gambar statis | panel hero berisi <video> autoplay+muted+loop+playsInline terverifikasi di HTML mentah (2 varian mobile/desktop + 1 video latar absolute inset-0) | BELUM terverifikasi |
| 12 | Isi dropdown header (Products / Customers / Partners / Resources) | Klik | Dropdown header tidak dibuka — isinya tidak terverifikasi | dropdown nav-in 0,3 detik cubic-bezier(0,.55,.45,1), nav-out 0,15 detik ease-in-out; konten desktop fade 0,25 detik cubic-bezier(.4,0,.2,1) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bridgeportpaycraft.example — dicek terminal 27 Nov 2026, homepage 974.753 byte, CSS 4 file, total 494.719 karakter.
- Font: IBM Plex Sans, IBM Plex Mono, Lausanne.
- Warna token: #d2cecb, #5683d2, #1a1919, #f2f5f9, #2A0A3C, #f4f2f0, #e96516.
- Prompt box / elemen utama: tidak ada prompt box. H1 headline-xl 40px / 48px ("Time is money. Save both."); header fixed inset-x-0 top-0, --nav-height 60px.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | position:fixed | — | `<header class="fixed inset-x-0 top-0 z-header h-(--nav-height)">` di HTML mentah |
| Dropdown header (nav) | nav-in 0,3 detik cubic-bezier(0,.55,.45,1); nav-out 0,15 detik ease-in-out; konten desktop fade 0,25 detik cubic-bezier(.4,0,.2,1) | — | animation:nav-in .3s cubic-bezier(0,.55,.45,1); nav-out .15s ease-in-out; --nav-desktop-content-opacity-duration:.25s |
| Dropdown mobile | 0,24 detik | cubic-bezier(.45,.05,.55,.95) | --nav-mobile-duration:.24s; --nav-mobile-easing:cubic-bezier(.45,.05,.55,.95) |
| Accordion (careers) | 0,2 detik | ease-out | animation:accordion-down/up var(--tw-duration,.2s) ease-out |
| Slide/fade (Radix) | 0,4 detik | cubic-bezier(.16,1,.3,1) | animation:slideDownAndFade/slideUpAndFade/slideLeftAndFade/slideRightAndFade .4s cubic-bezier(.16,1,.3,1) |
| Skeleton | 1,5 detik | ease-in-out infinite reverse | animation:1.5s ease-in-out infinite reverse skeleton |
| Marquee | 50 detik (default) | linear infinite | animation:_8TAT3W_scroll var(--marquee-duration,50s) linear infinite; _3RH7Jq_marquee calc(var(--length) * 3s) linear infinite — definisi di CSS, tidak dipakai di homepage |
| Live counter / persentase hero | tanpa nilai durasi di CSS (JS) | — | angka live digerakkan JS; tanpa interval/durasi di HTML mentah dan CSS |
| Scroll-animation panel | tanpa aturan animation-timeline di CSS (JS) | — | 0 'animation-timeline' di CSS; fade in/out digerakkan JS |
| Default transition | 150ms | — | --default-transition-duration:.15s di CSS |

- Layout & mobile: breakpoint min-width 768/992/1024/1280/1360; radius tersering 14px; font-size tersering 16px lalu 14px; prefers-reduced-motion:reduce ada (14 aturan).
- Yang BELUM TERAMATI: autoplay/movement carousel /blog dan /careers (halaman tersebut tidak diinspeksi terminal — hanya homepage); tidak ada loader (0 'loader' di HTML dan CSS); tidak ada elemen dialog cookie di HTML mentah (hanya 'hasExitIntentCookie' di data JSON).
- CATATAN PENTING (temuan vs observasi): homepage TERNYATA berisi video — 3 `<video autoplay muted loop playsInline>` terverifikasi di HTML mentah (2 di panel hero, varian mobile/desktop, + 1 video latar absolute inset-0), bertentangan dengan observasi ("tidak ada video yang terverifikasi memutar; apakah panel hero video tidak dapat diverifikasi"); §8A baris 10 dan 11 Durasi/Easing diisi dari temuan ini, Status TIDAK diubah (perlu keputusan Moy apakah video harus direplikasi).
