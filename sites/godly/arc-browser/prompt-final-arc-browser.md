# PROMPT FINAL — arc-browser

Buat replika 1:1 situs Vespera Works (https://vesperaworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Feature swap (farewell-swap-next / farewell-swap-prev) | Scroll | Item fitur terpilih di pill bar berubah saat halaman di-scroll (Spaces → Themes → …) | 0,26s, cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 2 | Timeline fade grey → black (farewell-fade-in) | Scroll | Entri timeline memudar dari abu-abu pucat ke hitam saat di-scroll | tidak tercatat | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll + jawaban pertama collapse | Load | Setelah reload, posisi scroll tetap di area Questions / footer; jawaban pertanyaan pertama yang tadinya terlihat menjadi collapsed | tidak tercatat | Terverifikasi |
| 4 | Farewell caret blink (farewell-caret) | Load | Kursor berkedip di hero | 1s, steps(1) infinite | BELUM terverifikasi |
| 5 | LED flicker (farewell-led-flicker) | Load | LED berkedip | 0,45s, ease-in-out infinite alternate | BELUM terverifikasi |
| 6 | Picked (farewell-picked) | Klik | Item terpilih menganimasi (naik, scale, rotate) | 0,8s, cubic-bezier(.3,0,.2,1) | BELUM terverifikasi |
| 7 | "Read announcement" expand | Klik | Tombol collapsed, tidak diklik — surat pengumuman di baliknya tidak dibuka / tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 8 | Questions accordion (chevron) | Klik | 8 chevron tidak diklik — jawaban (kecuali yang pertama, terlihat sebelum reload) tidak dibuka | tidak tercatat | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |
| 10 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di homepage maupun sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vesperaworks.example — dicek terminal 27 Nov 2026, homepage 133.939 byte, CSS 1 file, total 66.962 karakter.
- Font: Marlin, Marlin Soft Basic, EB Garamond, Inter / InterVariable, ABC Favorit Mono, ABC Oracle, Space Mono, Sohne Breit. File: marlin.woff2 (preload), MarlinSoftBasic-Regular.otf, i7dPIFZifjKcF5UAWdDRYE58RXi4EwSsbg.woff2.
- Warna token: #1a1a1a, #0b0b0b, #d2d2d2, #f4f4f4, #7f7f7f, aksen #4e36ff, #ff8a91 / #f47b82.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. H1 tidak ditemukan di HTML mentah dengan class terukur.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Farewell caret | 1s | steps(1) infinite | CSS |
  | LED flicker | 0,45s | ease-in-out infinite alternate | CSS |
  | Picked | 0,8s | cubic-bezier(.3,0,.2,1) | CSS |
  | Swap next / prev | 0,26s | cubic-bezier(0.16,1,0.3,1) (--ease) | CSS |
  | Transisi umum | 0,12s–0,4s | ease / var(--ease) | CSS |
- Layout & mobile: max-w tidak tercatat di HTML mentah; grid-cols tidak ditemukan di HTML mentah; breakpoint 640 / 799 / 800 / 899 / 999 / 1000 / 1099 / 1100px; radius tersering 12px / 10px, lalu 8px / 999px; prefers-reduced-motion:reduce 3 aturan.
- Yang BELUM TERAMATI: class dan ukuran H1 di HTML mentah (font-size terbesar di CSS: 76px dan 72px, tanpa atribusi pasti ke H1); durasi keyframe farewell-fade-in (nama ada, pasangan durasi tidak ditemukan di shorthand yang terambil); max-width container.

## GENERATION PROMPT

Bangun replika Vespera Works dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
