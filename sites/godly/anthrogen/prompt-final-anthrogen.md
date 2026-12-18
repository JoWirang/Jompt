# PROMPT FINAL — BriefcaseOps House

Buat replika 1:1 situs BriefcaseOps House () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://briefcaseopshouse.example — dicek terminal 27 Nov 2026, homepage 23.561 byte, CSS 1 file, total 24.333 karakter (BaseLayout.DbvbBJ9f.css 20.171 + inline 4.160).
- Font: Source Serif 4 Variable (serif) + Inter Variable (sans) + JetBrains Mono Variable (mono). File woff2: /_astro/source-serif-4-*.woff2 (dan Inter/JetBrains Mono Variable).
- Warna token: --paper #fff; --ink #111; --accent #111; --rule #e4e4e4; --rule-strong #ccc; --ink-muted #5c5c5c; --ink-faint #8c8c8c; --paper-offset #f5f5f5; --accent-wash #f3f3f3; --mark #e5e5e5.
- Prompt box / elemen utama: tidak ada form (0 <form>, 0 <input> di HTML mentah). Header <header class="site-header"> tanpa position (bukan sticky/fixed — statis). Ribosome adalah 1 <canvas>.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | page-enter (fade-in halaman, termasuk setelah reload) | 1,5 detik | cubic-bezier(.22,1,.36,1) both | CSS: --reveal-duration:1.5s; keyframe page-enter opacity 0→1, translateY 10px→0 |
  | logo-mark-swoosh | 1 detik linear both | linear | keyframe: 0% opacity:1 translate(0); 28% opacity:0 translate(160%,-160%) |
  | baris "Recent research" (hover/focus) | .14 detik | — | transition border-color/background-color/box-shadow/transform .14s |
  | tautan | .12 detik | — | transition text-decoration-color/color .12s |
  | ribosome canvas (grab) | opacity .25 detik | — | transition opacity .25s, cursor:grab |
  | transisi umum lain | opacity .12s / .1s | — | CSS |
- Layout & mobile: 0 <h1> di HTML mentah (konsisten dengan observasi); body font-size 11pt; breakpoint width<=40rem / 48rem / 86rem / 32rem / 34rem; radius 2px.
- Yang BELUM TERAMATI: outline gelap di sekitar baris "Odyssey" — satu-satunya aturan outline di CSS adalah canvas:focus-visible (1px solid #888, offset 2px), bukan di baris research; durasi spesifik tombol "Get in touch" tidak terisolasi di CSS (hanya transisi umum .12s/.14s).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Fade-in setelah reload (paragraf blank lalu muncul kembali) | Load | Di screenshot segera setelah reload, area antara caption ribosome dan footer kosong putih: paragraf intro dan "Recent research" tidak terlihat; pada observasi berikutnya copy muncul kembali penuh tanpa perubahan | page-enter 1,5 detik cubic-bezier(.22,1,.36,1) both (opacity 0→1, translateY 10px→0) | Terverifikasi |
| 2 | Baris "Odyssey" dikelilingi outline gelap di screenshot tengah halaman | Load | Di screenshot tengah halaman, baris "Odyssey" dikelilingi outline persegi gelap sedangkan "Consensus" dan "Athena" tidak — penyebabnya (mis. focus/hover) tidak terverifikasi | baris research: transition border-color/background-color/box-shadow/transform .14s; outline hanya ada di canvas:focus-visible (1px solid #888) | Terverifikasi |
| 3 | Rendering ribosome tetap di tempat yang sama, terpotong atas saat scroll ke bawah | Scroll | Rendering ribosome muncul di tempat yang sama di tiap tampilan, dengan bagian atasnya terpotong saat halaman di-scroll ke bawah | ribosome adalah <canvas> (1 di HTML mentah, cursor:grab, transition opacity .25s); tanpa animasi scroll di CSS | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll ~0,7 layar ke bawah | Load | Reload mempertahankan posisi scroll — halaman tetap sekitar 0,7 layar ke bawah, header tidak terlihat dan bagian atas ribosome terpotong | scroll restoration digerakkan browser; tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Tautan "See our latest research" dan "We're hiring" | Klik | Dua tautan setelah "— The BriefcaseOps House team" hanya ada di page text dan tidak diklik — tujuannya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 6 | Nav link "Research", "Careers", "Newsroom", "Team" | Klik | Tidak ada nav link yang diklik — tujuan dan perilakunya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 7 | Tombol "Get in touch" | Klik | Tombol tidak diklik — perilakunya tidak terverifikasi | tanpa aturan transition spesifik tombol di CSS yang diunduh (hanya transisi umum .12s/.14s) | BELUM terverifikasi |
| 8 | Item "Recent research" (Odyssey, Consensus, Athena) | Klik | Ketiga item tidak diklik — tujuan dan perilakunya tidak terverifikasi | baris research: transition border-color/background-color/box-shadow/transform .14s (terverifikasi di CSS) | BELUM terverifikasi |
| 9 | Tautan footer (X, LinkedIn, GitHub, Privacy, Terms) | Klik | Tidak ada tautan footer yang diklik — tujuannya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, teks progress, atau layar loader yang terlihat di load pertama | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Counter / video / section pinned | Load | Tidak ada video yang diputar, counter yang berubah, atau section pinned yang teramati di homepage | 0 <video> di HTML mentah; tanpa animasi scroll/counter di CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
