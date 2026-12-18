# PROMPT FINAL — paper-mono

Buat replika 1:1 situs Fieldnotes Craft (https://fieldnotescraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero enter (enter) | Load | Konten hero masuk dengan blur + naik | 0,8s, cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 2 | Header tetap terlihat saat scroll | Scroll | Header sticky (logo + pricing / roadmap / blog / changelog / docs + sign up) tetap terlihat di semua posisi scroll | tidak tercatat | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll ke footer | Load | Setelah reload, viewport tetap di footer (posisi scroll dipulihkan), tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 4 | Cursor reveal (cursor-reveal) | Load | Elemen kursor tampil dengan reveal | tidak tercatat | BELUM terverifikasi |
| 5 | Doc video playback (doc-video-playback) | Load | Animasi playback video dokumen | 1s, cubic-bezier(.4,0,.2,1) | BELUM terverifikasi |
| 6 | Marquee (marquee) | Load | Marquee berjalan berulang | tidak tercatat | BELUM terverifikasi |
| 7 | Terminal chunk in (terminal-chunk-in) | Load | Chunk terminal muncul bertahap | tidak tercatat | BELUM terverifikasi |
| 8 | Pricing toggle monthly / yearly | Klik | Toggle tidak diklik — perubahan state tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |
| 10 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di homepage maupun sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnotescraft.example — dicek terminal 27 Nov 2026, homepage 295.673 byte, CSS 4 file, total 172.300 karakter.
- Font: Matter, MatterExtended, MatterFull, paperMono, Inter. File woff2: 3rwpvgem0x1t9.woff2.
- Warna token: #222222, #81acec, #181818, #f9f9f9, #F6F6F3, #fffffb, #cfdff5, #93bcfa.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 class "text-2xl leading-[100%] font-semilight ss01 laptop:text-3xl desktop:text-[56px]".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Enter (hero) | 0,8s | cubic-bezier(.25,.46,.45,.94) | CSS |
  | Doc video playback | 1s | cubic-bezier(.4,0,.2,1) | CSS |
  | Transisi umum | 0,15s / 0,1s / 60ms | ease-out | CSS |
  | Transisi panjang | 1,4s / 1,2s | tidak tercatat | CSS |
  | Duration classes | 0 / 100 / 150 / 200 / 300 / 500 / 1400ms | — | CSS |
- Layout & mobile: H1 text-2xl (24px, default Tailwind) HP / laptop text-3xl (30px) / desktop 56px; hero max-w-[500px]; breakpoint 640 / 768 / 800 / 900 / 1080 / 1140 / 1471 / 1600 / 1800px; grid-cols tidak ditemukan di HTML mentah (layout memakai flex); prefers-reduced-motion 1 aturan.
- Yang BELUM TERAMATI: durasi keyframes marquee, cursor-reveal, cursor-exit, terminal-chunk-in (nama keyframe ada, durasi pasangan tidak ditemukan di shorthand yang terambil); max-width content-container tidak tercatat; ukuran H1 text-2xl / text-3xl memakai default Tailwind, bukan nilai eksplisit di CSS situs.

## GENERATION PROMPT

Bangun replika Fieldnotes Craft dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
