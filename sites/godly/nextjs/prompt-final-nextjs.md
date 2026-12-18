# PROMPT FINAL — Papertrail Collective

Buat replika 1:1 situs Papertrail Collective (https://papertrailcollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header tetap terlihat di atas di setiap scroll homepage, dari hero sampai footer | header position:sticky (terverifikasi di CSS); transisi default 150ms | Terverifikasi |
| 2 | Scroll-reveal | Scroll | Konten bergerak vertikal di bawah header tetap saat scroll ~0,7 layar; tidak ada fade/slide-in reveal yang jelas terlihat di still screenshot | fade-slide-up 0,4s cubic-bezier(.16,1,.3,1) ada di CSS; tanpa nilai reveal scroll di HTML mentah | BELUM terverifikasi |
| 3 | Showcase image row | Scroll | Baris screenshot situs besar, terpotong di tepi viewport, diduga layout carousel/scrollable horizontal; tidak terlihat bergerak sendiri | keyframe marquee ada di CSS; 0 "marquee" di HTML mentah | BELUM terverifikasi |
| 4 | Privacy dialog muncul | Load | Dialog "Your Privacy" kiri bawah, terlihat sejak scroll pertama dan tetap terlihat sampai footer | dialog fade-in/fade-out 0,4s di CSS; teks dialog tidak ada di HTML mentah (dirender JS) | Terverifikasi |
| 5 | Thin blue bar (kemungkinan scroll-progress) | Scroll | Bar tipis biru di kanan atas, tepat di bawah header, terlihat di beberapa screenshot scroll homepage | tidak ada elemen progress di HTML mentah; tanpa nilai durasi di CSS | BELUM terverifikasi |
| 6 | Loader / spinner | Load | Tidak ada loader/spinner di load awal, reload, atau pembukaan sub-page; loader sangat singkat sebelum screenshot pertama tidak dapat dikesampingkan | 0 elemen loader di HTML mentah (hanya variabel --spinner-size di class tombol search) | TIDAK ada |
| 7 | Reload mengembalikan posisi scroll | Load | Setelah reload, viewport tetap di section templates (posisi scroll dipulihkan), tidak kembali ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Tidak ada animasi lain | Load | Tidak ada carousel autoplay, marquee, gradient animasi, spinner, atau ilustrasi bergerak di still screenshot homepage maupun top sub-page | 0 <video> di HTML mentah; keyframe spin/pulse/marquee ada di CSS tapi tidak teramati dipakai di homepage | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailcollective.example — dicek terminal 28 Nov 2026, homepage 266.195 byte, CSS 4 file, total 497.069 karakter.
- Font: GeistSans (sans) + Geist Mono (mono). File woff2: tidak tercatat (nama file tidak tertangkap di HTML mentah).
- Warna token: biru #0070f3, abu #eaeaea / #2e2e2e, ungu #7928ca, oranye #bd5200 / #f59e0b, latar #fafafa, merah muda #f81ce5 / #eb367f.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 class "text-heading-40 @md:text-heading-64 text-balance text-gray-1000 tracking-tighter", container hero "max-w-[648px]".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms (--default-transition-duration:.15s) | tidak tercatat | CSS |
  | Transisi umum | 0,2s (9x), 0,15s (5x), 0,4s (2x), 0,3s, 0,25s, 0,35s, 0,1s | ease (121x), ease-out (23x), ease-in (17x), ease-in-out (9x) | CSS |
  | Fade-slide-up | 0,4s | cubic-bezier(.16,1,.3,1) | CSS |
  | Soft fade-in | 0,3s | cubic-bezier(.455,.03,.515,.955) | CSS |
  | Modal appear | 0,2s | tidak tercatat | CSS |
  | Dialog fade-in / fade-out / hide | 0,4s | var(--dialog-open-cubic-bezier) / var(--dialog-close-cubic-bezier) (nilai tidak ada di CSS yang terambil) | CSS |
  | Scale in / scale out (menu) | 0,15s / 0,1s | tidak tercatat | CSS |
  | Duration classes | 0 / 100 / 150 / 200 / 250 / 300 / 400ms | tidak tercatat | CSS |
  | Marquee / spin / pulse / gradient-rotation | keyframe ada di CSS | tidak tercatat | CSS (0 pemakaian di HTML mentah) |
- Layout & mobile: container max-width 1024px / 1072px / 1080px / 1150px / 1200px; H1 40px HP / 64px desktop (text-heading-40 @md:text-heading-64); grid tidak tercatat; breakpoint 401 / 601 / 768 / 961 / 1024 / 1200px; header position:sticky (9x) / fixed (12x) di CSS; radius tersering 6px (.375rem, 13x), lalu pill 2147483647px (9x); font-size tersering 14px (32x), 13px, 16px; prefers-reduced-motion:reduce 4 aturan @papertrailcollective.
- Yang BELUM TERAMATI: nilai easing dialog (variabel --dialog-open/close-cubic-bezier tanpa nilai di CSS yang terambil); durasi reveal scroll (fade-slide-up ada di CSS tapi 0 pemakaian di class HTML mentah); apakah keyframe marquee/spin/pulse/gradient-rotation dipakai di homepage (0 pemakaian di HTML mentah); ukuran H1 sub-page; apakah bar tipis biru adalah scroll-progress (tidak ada elemen progress di HTML mentah); teks dialog privasi tidak ada di HTML mentah (dirender JS).

## GENERATION PROMPT

Bangun replika Papertrail Collective dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
