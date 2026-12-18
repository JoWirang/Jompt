# PROMPT FINAL — PixelDrift North

Buat replika 1:1 situs PixelDrift North (https://pixeldriftnorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header morph on scroll | Scroll | Header full-width transparan di atas menjadi pill hitam membulat compact yang mengambang saat di-scroll, dan tetap fixed di atas saat scroll; kembali ke bentuk awal saat scroll balik ke atas | translate 0,45s, spring linear() (chip); reveal 0,77s, spring linear() | Terverifikasi |
| 2 | Section reveal on scroll (data-reveal) | Scroll | Section masuk viewport saat scroll ~0,7 layar; tidak ada fade, slide atau transisi reveal lain yang tertangkap di screenshot diam, jadi reveal scroll tidak dapat dikonfirmasi dari stills | reveal 0,77s, spring linear(); opacity 0,35s / 0,5s ease-out (data-reveal di CSS) | BELUM terverifikasi |
| 3 | Hero floating pills & phone mockups | Load | Pill dan mockup ponsel statis di setiap screenshot diam, di opasitas/blur yang bervariasi di tepi; tidak ada drift, float, rotasi atau gerakan lain yang terlihat antar capture | tidak tercatat — tidak ada keyframe float/drift di CSS | BELUM terverifikasi |
| 4 | FAQ expand (disclose) | Klik | Hanya item pertama yang visibly expanded; item lain menampilkan chevron; tidak ada animasi buka/tutup yang terlihat karena tidak ada item yang diklik | disclose 0,3s, spring linear() (grid-template-rows di CSS) | BELUM terverifikasi |
| 5 | Pricing toggle (Monthly / Yearly -10%) | Klik | Terlihat di atas kartu pricing, tetapi tidak ada perubahan state yang terlihat karena tidak diklik | tidak tercatat | BELUM terverifikasi |
| 6 | Halaman 404 (kelima sub-page) | Load | Sepenuhnya statis; tidak ada gerakan apa pun | Tidak ada | TIDAK ada |
| 7 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar atau teks "loading" yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pixeldriftnorth.example — dicek terminal 28 Nov 2026, homepage 2.319 byte (JS app shell, konten di-render JS), CSS 2 file, total 26.590 karakter.
- Font: display -apple-system, "SF Pro Display", system-ui, "Segoe UI", Roboto, sans-serif; reading "New York", ui-serif, "Iowan Old Style", Georgia, serif (untuk "None" italic di H1); UI -apple-system, "SF Pro Text", system-ui, "Segoe UI", Roboto, sans-serif.
- Warna token: emas #ffc73d, gelap #111214 / #050506 / #0b0c0e, terang #f2f4f7 / #ebecf0, abu #343a42 / #606872 / #7e828c / #d6d8de.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 tidak ada di HTML mentah (di-render JS); tema disimpan di localStorage 'quiver-theme' (light/dark, default dari prefers-color-scheme).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Reveal / arrive (_arrive, _rise) | 0,77s (--spring-reveal-duration) | spring linear() | CSS |
  | Pop (_pop) | 0,63s (--spring-pop-duration) | spring linear() | CSS |
  | Chip / header morph | 0,45s (--spring-chip-duration) | spring linear() | CSS |
  | Disclose / FAQ expand | 0,3s (--spring-disclose-duration) | spring linear() | CSS |
  | Click (_click) | 0,6s | cubic-bezier(.3,0,.4,1) | CSS |
  | Transisi warna latar/teks | 0,25s / 0,2s | ease-out | CSS |
  | Opacity reveal | 0,35s / 0,5s | ease-out | CSS |
  | Box-shadow | 0,3s | ease-out | CSS |
  | Easing tersering | — | ease-out (10x), cubic-bezier(.5,0,.5,1), cubic-bezier(.4,0,.3,1) | CSS |
- Layout & mobile: container max-width 520px / 40rem / 38rem / 31rem / 30rem / 28rem / 24rem; breakpoint 420 / 520 / 560 / 600 / 640 / 760 / 860 / 900 / 1060px; radius tersering 99px (pill, 10x), lalu 24px, 12px; font-size terbanyak 0,72rem / 0,95rem; prefers-reduced-motion: 1 aturan (durasi 0,01ms).
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah (di-render JS); durasi float/drift hero pills (tidak ada keyframe float/drift di CSS); durasi perubahan state pricing toggle (tidak ada nilai toggle-spesifik di CSS); konten halaman Privacy/Terms (tidak dibuka).

## GENERATION PROMPT

Bangun replika PixelDrift North dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
