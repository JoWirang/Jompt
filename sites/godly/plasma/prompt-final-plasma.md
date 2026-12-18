# PROMPT FINAL — Quarry Ledger North

Buat replika 1:1 situs Quarry Ledger North (https://quarryledgernorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero copy arrive (hero-copy-arrive) | Load | Copy hero tiba bertahap setelah load, dengan stagger antar elemen | 1s, cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 2 | Hero artwork arrive (hero-artwork / personal-phone-arrive) | Load | Foto hero dan ponsel tiba setelah load | 1,2s, cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 3 | Section reveal (section-arrive) | Scroll | Section tiba saat di-scroll ke viewport | 1s, cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 4 | Member stories arrive (member-arrive / quote-arrive) | Scroll | Kutipan member stories tiba saat section terlihat | 1,2s, cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 5 | Cashback panel enter (cashback-enter) | Scroll | Panel cashback dan baris transaksi tiba saat section terlihat | 1,6s, cubic-bezier(.22, .61, .36, 1) | Terverifikasi |
| 6 | Blog featured progress (blog-featured-progress) | Load | Progress artikel featured berjalan otomatis | 6s, linear | BELUM terverifikasi |
| 7 | Cookie dialog muncul | Load | Dialog cookie muncul di kiri bawah setelah scroll pertama dan tetap terlihat | tidak tercatat | Terverifikasi |
| 8 | Globe interaktif | Load | Area globe menyatakan "The interactive globe is unavailable in this browser." — globe interaktif tidak tampil | tidak tercatat | BELUM terverifikasi |
| 9 | Video "Building Quarry Ledger North One — Episode 1" | Klik | Video tidak diputar (tidak ada klik) — konten dan playback tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 10 | Reload mengembalikan posisi scroll ke footer | Load | Setelah reload, viewport tetap di footer (posisi scroll dipulihkan), tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 11 | FAQ expanders | Klik | Jawaban FAQ yang tertutup tidak dibuka — isinya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 12 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://quarryledgernorth.example — dicek terminal 27 Nov 2026, homepage 402.238 byte, CSS 7 file, total 337.021 karakter.
- Font: Inter (body), Arizona (display serif — --font-display: var(--font-arizona), Georgia, serif), Perfektta, Noto Sans Arabic. File woff2: 2qtik4sh31kje.woff2, 35qint_fmtwtw.woff2.
- Warna token: cream #faf6f0, ink #251d1d, foreground #fefcf9, #181616, #f2f2f2, aksen hijau #16d16d / #43db8a, merah #ff383c.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 class "font-display text-hero-display md:text-display", container "max-w-280".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Hero copy arrive | 1s (hero-content-duration = slow × 2) | cubic-bezier(.16, 1, .3, 1) (--ease-out) | CSS |
  | Hero artwork arrive | 1,2s (--transition-duration-scene) | cubic-bezier(.16, 1, .3, 1) | CSS |
  | Section reveal | 1s (--section-reveal-duration) | cubic-bezier(.16, 1, .3, 1) | CSS |
  | Reveal umum | 1,6s (--transition-duration-entrance) | cubic-bezier(.22, .61, .36, 1) (--ease-slide) | CSS |
  | Transisi cepat / dasar / lambat | 200ms / 300ms / 500ms | tidak tercatat | CSS |
  | Blog featured progress | 6s | linear | CSS |
  | Sheet rise | 0,4s | var(--ease-out) | CSS |
  | Drift (hiasan) | 24s | linear infinite | CSS |
- Layout & mobile: container max-w-280 (70rem = 1120px), container-canvas 90rem, frame padding 1,5rem; H1 2,75rem (44px) HP / md:text-display clamp hingga 5rem (80px) desktop; grid 1 kolom HP / lg:2 / lg:3, md:4 di beberapa area; breakpoint 451 / 701 / 901 / 1151 / 1441px; prefers-reduced-motion:reduce 9 aturan.
- Yang BELUM TERAMATI: durasi animasi globe interaktif (tidak ada di CSS yang terambil); durasi member-stories selain fallback 1,2s (variabel --stories-entry-duration tanpa nilai absolut di file yang terambil); easing transisi cepat / dasar / lambat (variabel tanpa pasangan easing); ukuran H1 di sub-page.

## GENERATION PROMPT

Bangun replika Quarry Ledger North dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
