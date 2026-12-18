# PROMPT FINAL — VergeCloud Craft

Buat replika 1:1 situs VergeCloud Craft (https://vergecloudcraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header (logo VergeCloud Craft + nav + tombol "Book Demo") tetap di atas saat halaman di-scroll ke footer | header class "sticky top-0 z-50" (terverifikasi di HTML mentah); backdrop-blur-xl | Terverifikasi |
| 2 | Live log feed ("Debug without screen sharing") | Load | Timestamp log berubah antar view, mis. dari rentang 47 menit di view awal ke "49:10" dan "49:08" di view berikutnya | timestamp berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | BYOC Installer panel | Load | Langkah yang di-highlight dan posisi progress-bar berbeda antar view, mis. "Customer sets up AWS account" dengan "Creating IAM User..." di satu view dan state langkah berbeda di view lain | langkah/progress berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Control-plane diagram | Load | Isi kotak cloud customer berbeda antar view — contoh "JP Morgan" / AWS ada di satu view dan kotak tampak kosong di view lain | isi diagram berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Customer logo strip | Load | Logo tampil dengan susunan/posisi berbeda antara view pertama dan view berikutnya, konsisten dengan carousel/marquee yang bergerak | keyframe scroll/scrollReverse ada di CSS; durasi animation tidak terpasang di CSS | Terverifikasi |
| 6 | Hero dotted/halftone shapes | Scroll | Bentuk dotted/halftone di sudut atas bergeser relatif terhadap viewport saat halaman di-scroll, konsisten dengan gerakan terkait scroll | bergeser saat scroll (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 7 | Cookie dialog muncul | Load | Dialog kecil kiri bawah "We use analytics cookies to understand how this site is used. You can accept or decline them. See our Privacy Policy." + tombol "Decline" dan "Accept", hanya di load pertama | teks cookie tidak ada di HTML mentah (dialog dirender JS); tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Loader / spinner homepage | Load | Tidak ada loader, spinner, atau teks "loading" di homepage, di load pertama, setelah reload, maupun di navigasi sub-page | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 9 | Video | Load | Tidak ada video player di homepage (sampai footer) maupun di top sub-page; tidak ada autoplay/muted/loop yang bisa dicatat | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloudcraft.example — dicek terminal 28 Nov 2026, homepage 110.386 byte, CSS 1 file, total 80.808 karakter.
- Font: GeistSans (Geist Variable; file woff2: Geist_Variable-s.p.111odzyf_79w_.woff2); mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace. Class .font-serif memetakan ke stack yang sama dengan GeistSans.
- Warna token: latar #fff; teks #111827; abu #374151, #4b5563, #9ca3af; border #e5e7eb, #d1d5db, #ccc; latar abu #f3f4f6; aksen biru transparan #3b82f680; hitam transparan #0000001a, #00000080.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: header class "sticky top-0 z-50 mx-auto max-w-[1400px] bg-background/80 backdrop-blur-xl backdrop-saturate-200", tinggi header h-12 (48px); H1 class "font-serif text-5xl tracking-tight sm:text-7xl lg:text-7xl" (48px mobile / 72px desktop); container max-w-[1400px] (header), max-w-[1100px] (konten); grid grid-cols-1 / md:grid-cols-2 / lg:grid-cols-4 / lg:grid-cols-5.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Sticky header | transition-duration tersering .15s | cubic-bezier(.4,0,.2,1) tersering (10x) | CSS |
  | Live log feed | tidak tercatat di CSS | tidak tercatat | CSS (timestamp berubah antar view, observasi) |
  | BYOC Installer panel | tidak tercatat di CSS | tidak tercatat | CSS (langkah/progress berubah antar view, observasi) |
  | Control-plane diagram | tidak tercatat di CSS | tidak tercatat | CSS (isi diagram berubah antar view, observasi) |
  | Customer logo strip | keyframe scroll/scrollReverse ada; durasi animation tidak terpasang di CSS | tidak tercatat | CSS (@vergecloudcraft scroll translate(-50%), scrollReverse translate(0)) |
  | Hero dotted shapes | tidak tercatat di CSS | tidak tercatat | CSS (bergeser saat scroll, observasi) |
  | Cookie dialog | tidak tercatat di CSS | tidak tercatat | HTML (teks cookie tidak ada di HTML mentah) |
  | Loader homepage | tidak tercatat di CSS | tidak tercatat | HTML (0 elemen loader/spinner) |
  | Video | 0 <video> di HTML mentah | tidak tercatat | HTML mentah |
- Nilai animasi lain di CSS (tidak terpasang ke gerakan §8A): blink 1.3s step-end infinite; spin 1s linear infinite; keyframes enter, exit; transition-duration .15s (9x), .3s (2x), 1s (1x), .2s (1x), .5s (1x); duration class 150/200/300/1000; easing cubic-bezier(.4,0,.2,1) (10x), ease-in-out (2x), ease-out (2x), cubic-bezier(0,0,.2,1) (2x).
- Layout & mobile: container max-w 1400px (header) / 1100px (konten); breakpoint sm 640, md 768, lg 1024, xl 1280, 2xl 1536; H1 48px HP / 72px desktop; grid 1 kolom HP / 2 kolom md / 4–5 kolom lg; radius tersering .3125rem (5px), lalu .375rem (6px), .25rem (4px); font-size tersering .875rem (14px), 2.25rem (36px), 1.5rem (24px), 1rem (16px), 3rem (48px); prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: durasi/easing log feed, BYOC Installer, diagram control-plane, dan hero dotted shapes (tidak ada nilainya di CSS/HTML yang terambil); durasi animation untuk keyframe scroll/scrollReverse (keyframe ada, shorthand animation-nya tidak ditemukan di CSS); apakah carousel logo berjalan otomatis atau hanya lewat kontrol.

## GENERATION PROMPT

Bangun replika VergeCloud Craft dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
