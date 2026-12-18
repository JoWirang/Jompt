# PROMPT FINAL — insight-studio

Buat replika 1:1 situs insight-studio (https://metrikstudio.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Scroll | Header tetap menempel di atas viewport saat scroll homepage; tidak mengecil, tidak slide, tidak berubah layout | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 2 | Section muncul saat scroll | Scroll | Section di bawah fold muncul saat di-scroll ke viewport; fade/slide tidak terkonfirmasi dari screenshot — hanya konten yang muncul saat di-scroll | 0,15 detik (animate-in / enter, terverifikasi di CSS; pemakaian pada scroll-reveal tidak terverifikasi) | BELUM terverifikasi |
| 3 | Grafik garis hero | Load | Grafik garis statis di semua view: tiga garis, lingkaran, dot dan kotak beige tidak berubah posisi antara load awal, reload, dan view berikutnya | tidak tercatat | Terverifikasi |
| 4 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang terlihat di load awal, reload, atau load sub-page | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 5 | Cookie dialog | Load | Tidak ada cookie dialog atau pop-up yang terlihat di titik mana pun | 0 "cookie" di HTML mentah | TIDAK ada |
| 6 | Announcement bar | Load | Tidak ada announcement bar di homepage, setelah reload, atau di top sub-page | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metrikstudio.example — dicek terminal 28 Nov 2026, homepage 4.458 byte, CSS 1 file, total 67.607 karakter.
- Font: IBM Plex Sans (body; Google Fonts, wght 400/500/600) + Newsreader (serif; opsz 6..72, 400/500). Tidak ada file woff2 di HTML mentah — font dimuat via Google Fonts.
- Warna token: --background 45 23% 96% (krem pucat), --foreground 90 3% 12%, --primary / --gold 162 27% 22% (hijau gelap), --surface 45 18% 92%, --border 45 10% 84% (#d8d5ca), --clay 20 37% 52%, --slate 211 28% 29%, --destructive 0 60% 45% (#dc2626).
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Header: position fixed (1 aturan di CSS). H1 tidak ada di HTML mentah — situs dirender JS (SPA; homepage mentah hanya 4.458 byte).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms (.15s, 9× di CSS) | tidak tercatat | CSS |
  | Accordion down / up | 200ms (.2s) | ease-out | CSS |
  | Pulse | 2s | cubic-bezier(.4,0,.6,1) infinite | CSS |
  | Rule draw | 0,8s (.8s) | ease-out both | CSS |
  | Enter (animate-in) | 0,15s (.15s) | tidak tercatat | CSS |
  | Duration classes | 200ms / 1000ms | tidak tercatat | CSS |
  | Easing tersering | — | cubic-bezier(.4,0,.2,1) (11×) | CSS |
- Layout & mobile: container max-width 1400px, padding 2rem; breakpoint 640 / 768 / 1024 / 1400px; prefers-reduced-motion:reduce 1 aturan; radius tersering 9999px (pill), lalu 2px dan .75rem; ukuran teks di CSS .75rem–3.75rem.
- Yang BELUM TERAMATI: ukuran H1 HP/desktop (H1 tidak ada di HTML mentah); grid HP/tablet/desktop (class grid tidak ada di HTML mentah); durasi transisi header sticky (tidak ada nilai spesifik di CSS); durasi scroll-reveal (animate-in ada di CSS tapi pemakaiannya pada section tidak terverifikasi); easing transisi default.

## GENERATION PROMPT

Bangun replika insight-studio dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
