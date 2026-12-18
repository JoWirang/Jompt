# PROMPT FINAL — Dispatch Press Co

Buat replika 1:1 situs Dispatch Press Co (https://dispatchpressco.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Reload mengembalikan posisi scroll ke "Why Dispatch Press Co" | Load | Setelah reload, posisi scroll dipulihkan ke area "Why Dispatch Press Co" di tengah halaman, tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 2 | Menu enter (menu-enter) | Klik | Dropdown "Features" masuk dengan menu-enter | 180ms, ease-out | BELUM terverifikasi |
| 3 | Command caret blink (command-caret) | Load | Kursor command palette berkedip | 1s, step-end infinite | BELUM terverifikasi |
| 4 | Demo video "Play preview" / "Play … demo" | Klik | Video demo tidak diputar (tidak ada klik) — konten dan durasi video tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | FAQ expanders | Klik | Jawaban FAQ yang collapsed tidak dibuka — isinya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 6 | Tombol preview-choice (Split views / Custom properties / Related items / Custom sidebars / Command Palette) | Klik | Tombol tidak diklik — perubahan preview tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 7 | Tombol "Copy BLACKFRIDAY30" | Klik | Tombol tidak diklik — perilaku copy tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |
| 9 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di homepage maupun sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://dispatchpressco.example — dicek terminal 27 Nov 2026, homepage 241.067 byte, CSS 2 file, total 97.679 karakter.
- Font: Inter (body + display — --font-body / --font-display: var(--font-inter), system-ui, sans-serif), ui-monospace. File woff2: 538d61e6a003e97d.woff2, d2b7c656c47d501b.woff2, e9be9bcf20fe0998.woff2.
- Warna token: skala aksen #eeeef5 s.d. #1d1d26 (accent-50 s.d. accent-950), biru #1d6bf2, #e1f1ff, #feeabf, teks #1f2228 / #111318 / #30343b.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama hero: H1 class "font-semibold tracking-tighter text-balance text-primary-950" (tanpa class ukuran teks di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Menu enter | 180ms (--duration-fast) | ease-out | CSS |
  | Command caret | 1s | step-end infinite | CSS |
  | Transisi dasar | 420ms (--duration-base) | tidak tercatat | CSS |
  | Transisi lambat | 650ms (--duration-slow) | tidak tercatat | CSS |
  | Animasi umum | 200ms | ease-out | CSS |
  | Spinner / putar | 500ms | linear infinite | CSS |
  | Duration classes | 180 / 260 / 300 / 650 / 900 / 1200ms | — | CSS |
  | Transisi lain | 150ms / 260ms / 300ms / 900ms / 1,2s | tidak tercatat | CSS |
- Layout & mobile: class container; hero copy max-w-160 (40rem = 640px); grid 1 kolom HP / sm:2 / md:2 / lg:2 / lg:3 / lg:12; breakpoint sm 40rem (640px) / md 48rem (768px) / lg 64rem (1024px) / xl 75rem (1200px) / 2xl 94,5rem (1512px); prefers-reduced-motion:reduce 3 aturan.
- Yang BELUM TERAMATI: ukuran font H1 (tidak ada class text-* pada H1 di HTML mentah, dan font-size tidak tercatat di CSS yang terambil); durasi keyframes u-kf_* (nama ada, pasangan durasi tidak terambil); easing transisi dasar / lambat.

## GENERATION PROMPT

Bangun replika Dispatch Press Co dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
