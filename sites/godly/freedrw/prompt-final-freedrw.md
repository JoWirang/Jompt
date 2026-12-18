# PROMPT FINAL — Solstice Works Plus

Buat replika 1:1 situs Solstice Works Plus (https://solsticeworksplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header (tidak sticky) | Scroll | Header tidak lagi terlihat di atas viewport setelah scroll ~0,7 layar; konten hero/features mencapai tepi atas | tanpa nilai durasi di CSS untuk header landing | Terverifikasi |
| 2 | Animasi / gerakan apa pun (landing) | Load | Tidak ada animasi atau gerakan yang terlihat. Di load pertama, langkah scroll ~0,7 layar, reload, dan kelima navigasi sub-page, teks hero, kotak dan panah diagram, daftar fitur dan section MCP tetap di posisi dan tampilan yang sama di tiap view; diagram tidak digambar ulang, panah tidak bergerak, dan tidak ada carousel, marquee, elemen berputar, tombol berdenyut, spinner, atau kursor bergerak. Satu-satunya gerakan adalah konten halaman yang bergerak di bawah scroll saya sendiri, yang bukan animasi halaman | Tidak ada | TIDAK ada |
| 3 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar atau teks "loading" yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworksplus.example — dicek terminal 28 Nov 2026, homepage 2.890 byte (JS app shell, konten di-render JS), CSS 1 file, total 522.199 karakter (sebagian besar bundle CSS editor Excalidraw).
- Font: "Geist Variable" (sans) + "Geist Mono Variable" (mono), Excalifont / Xiaolai (font hand-drawn Excalidraw), Assistant, Cascadia.
- Warna token: teks #121212, abu #868e96 / #adb5bd / #ced4da / #e9ecef, biru #1c7ed6 / #228be6 / #4dabf7, merah #fa5252 / #e03131 / #c92a2a, hijau #0fb884, gelap #363541.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 tidak ada di HTML mentah (di-render JS); layout satu kolom di tengah; breakpoint landing 861px / 1024px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Animasi landing (hero, diagram, features, MCP) | tidak tercatat — tidak ada keyframe/animasi landing di CSS; yang ada di CSS hanya animasi internal editor Excalidraw | tidak tercatat | CSS |
  | Editor: dash / rotate | 1,6s | linear infinite | CSS |
  | Editor: fade-in | 0,5s | — | CSS |
  | Editor: Modal fade-in | 0,1s / 25ms | linear / ease-out | CSS |
  | Editor: skeleton opacity | 0,2s | linear | CSS |
  | Editor: speaking indicator | 1s | ease-in-out infinite | CSS |
  | Editor: success status | 0,5s | cubic-bezier(.3,1,.6,1) | CSS |
  | Transisi umum | 0,15s / 75ms | ease-out; box-shadow 0,5s ease-in-out; opacity 0,5s; transform 0,5s ease-in-out | CSS |
  | Easing tersering | — | ease (17x), ease-in-out (11x), ease-out (9x), ease-in (5x) | CSS |
- Layout & mobile: breakpoint 40rem (640px) / 48rem (768px) / 64rem (1024px) / 80rem (1280px) / 96rem (1536px), 861px, 1024px, 1921px, 450px, 379px, 460px; radius tersering 4px (12x), lalu 8px / 10px / 12px; font-size terbanyak 0,875rem / 0,75rem / 1rem; prefers-reduced-motion: 1 aturan.
- Yang BELUM TERAMATI: H1 tidak ada di HTML mentah (di-render JS); durasi animasi landing apa pun (tidak ada di CSS — landing statis menurut observasi); mekanisme redirect kelima sub-page (hanya URL akhir yang teramati); perilaku kontrol MCP (tidak diklik).

## GENERATION PROMPT

Bangun replika Solstice Works Plus dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
