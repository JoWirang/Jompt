# PROMPT FINAL — KinetixOps Lab

Buat replika 1:1 situs KinetixOps Lab (https://kinetixopslab.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Cookie dialog muncul di semua halaman dan tidak hilang sendiri | Load | Dialog "Do you accept optional cookies?" hadir di setiap halaman yang dikunjungi dan tidak di-dismiss | Dialog cookie diinjeksikan JS; elemen tidak ada di HTML mentah; tanpa aturan transition di CSS | Terverifikasi |
| 2 | Halaman redup/dimmed di belakang cookie dialog | Load | Selama dialog ada, sisa halaman tampak redup/abu-abu di belakangnya; dialog menutupi sebagian logo strip | Lapisan dim diinjeksikan JS bersama dialog; elemen tidak ada di HTML mentah; tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Scroll tidak menggerakkan viewport selama dialog terbuka | Scroll | Scroll berulang ~0,7 layar, Page Down, dan scroll setelah reload tidak menghasilkan gerakan — viewport tetap di hero | Scroll diblokir JS saat dialog terbuka; tanpa aturan di HTML mentah/CSS | Terverifikasi |
| 4 | Dialog cookie muncul kembali dengan wording sama setelah reload | Load | Setelah reload, dialog yang sama muncul kembali dengan wording dan dimming yang sama | Dialog muncul kembali setelah reload digerakkan JS (consent state); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Konten /blog muncul setelah 5 detik dari blank putih | Load | Saat pertama mendarat di /blog, area di bawah header blank putih; heading "Writing", filter, dan artikel baru legibly visible setelah menunggu 5 detik | Konten fade-in marketingFadeIn 0,4 detik cubic-bezier(.23,1,.32,1); jeda 5 detik adalah loading data JS, bukan durasi CSS | Terverifikasi |
| 6 | Dropdown "Product" / "Resources" | Klik | Menu tidak dibuka — isinya tidak terverifikasi | Dropdown nav navPanelIn 0,16 detik / navContentFromStart 0,3 detik cubic-bezier(.23,1,.32,1) di CSS; class diterapkan JS saat dibuka (0 pemakaian di HTML mentah) | BELUM terverifikasi |
| 7 | Tombol "Sign in" / "Try for free" / "See it in action" / "Start free trial" | Klik | Tidak satu pun tombol diklik — tujuan dan perilakunya tidak terverifikasi | Tombol utama transition-all 150ms; 'Sign in' transition-all 100ms + active:scale-95 | BELUM terverifikasi |
| 8 | Tombol cookie dialog ("Accept" / "Decline" / "Read our cookie policy") | Klik | Tidak diklik — efeknya tidak terverifikasi | Tombol dialog diinjeksikan JS; tanpa aturan transition di CSS yang diunduh | BELUM terverifikasi |
| 9 | Filter blog ("All", "Customer Stories", "Comparisons", "Build in public", "Growth") | Klik | Tidak satu pun filter diklik — perilakunya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 10 | Tombol samar di halaman 404 | Load | Tombol berbentuk samar di bawah copy 404 tidak legible — labelnya tidak terverifikasi dan tidak dibangun | tidak tercatat | BELUM terverifikasi |
| 11 | Loader / spinner dengan wording | Load | Tidak ada loader, spinner, atau pesan loading yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar, banner, atau promotional strip yang legibly visible | 0 elemen announcement bar di HTML mentah (announcementEnter 0,35 detik hanya definisi di CSS) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixopslab.example — dicek terminal 27 Nov 2026, homepage 342.855 byte, CSS 4 file, total 177.375 karakter.
- Font: Inter (woff2), bureauSerif / STKBureauSerif Light (woff2).
- Warna token: #000, #fff, #101828, #f2f1ed, aksen biru #155dfc, #09090b.
- Prompt box / elemen utama: tidak ada prompt box. H1 font-serif 72px desktop / 44px mobile (max-w-85, md:max-w-170.75); header relative z-30, animate-header-enter 0,4 detik; tombol utama transition-all 150ms; iframe demo tour (kinetixopslab.example position:fixed, opacity 0).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header masuk | 0,4 detik | cubic-bezier(.23,1,.32,1) backwards | headerEnter |
| Konten fade-in | 0,3 / 0,4 detik | cubic-bezier(.23,1,.32,1) | marketingFadeIn |
| Pita hero (wavy ribbon) | 0,5 detik, delay 0,15 detik | cubic-bezier(.215,.61,.355,1) | heroWaveEnter |
| Logo strip | 40 detik | linear infinite | logoSlide (6 pemakaian di HTML mentah) |
| Dropdown nav | panel masuk 0,16 detik / konten 0,3 detik, keluar 0,1–0,2 detik | cubic-bezier(.23,1,.32,1) | navPanelIn/navContentFromStart (0 pemakaian di HTML mentah, diterapkan JS) |
| Tombol utama | transition-all 150ms | — | duration-150 di HTML mentah |
| Tombol "Sign in" | transition-all 100ms + active:scale-95 | — | duration-100 di HTML mentah |
| Live pulse | 2,5 detik | ease-in-out infinite | livePulse |
| Cookie dialog | diinjeksikan JS; elemen tidak ada di HTML mentah | — | 0 elemen dialog cookie; hanya link /cookie-policy (2×) |
| Loader | 0 'loader' di HTML mentah | — | — |
| Announcement bar | 0 elemen di HTML mentah; announcementEnter 0,35 detik hanya definisi di CSS | cubic-bezier(.23,1,.32,1) | — |
| Transisi umum | 75 / 100 / 150 / 200 / 250 / 300 / 350 / 400 / 500ms | ease, ease-out, ease-in-out | duration classes di CSS |

- Layout & mobile: container max-width 1440px; grid 1 kolom / md:2 / md:3; breakpoint 40rem/48rem/64rem/80rem/96rem, min-width 360/510/580/769/1440px; radius 22px/28px; prefers-reduced-motion ada.
- Yang BELUM TERAMATI: durasi muncul/hilangnya cookie dialog (diinjeksikan JS); durasi blokir scroll; filter blog dan tombol 404 (sub-page tidak diinspeksi terminal — §8A baris 9 dan 10 tetap "tidak tercatat").
- CATATAN PENTING (temuan vs observasi): dialog cookie TIDAK ada di HTML mentah (diinjeksikan JS) — konsisten dengan observasi (dialog muncul di semua halaman dan halaman redup di belakangnya); §8A baris 1, 2, 3, 4, 8 diisi sebagai fakta terverifikasi, Status TIDAK diubah. Logo strip TERNYATA marquee logoSlide 40 detik linear infinite (6 pemakaian di HTML mentah).
