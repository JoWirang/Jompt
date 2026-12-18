# PROMPT FINAL — KinetixOps Group

Buat replika 1:1 situs KinetixOps Group (https://kinetixopsgroup.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

PENTING: homepage situs asli TIDAK BISA diobservasi (diblokir di dua environment browser). JANGAN mengarang homepage, hero, H1, section, harga, atau konten apa pun yang tidak ada di spesifikasi. Bangun index.html sebagai HALAMAN CATATAN verified-facts saja (seperti preseden Sunty Fruits / New Material / Encrypter), dan bangun /about, /blog, /contact, /careers sebagai template 404 yang teramati.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Halaman blok homepage | Load | Halaman polos "Your request was blocked." (teks monospace kiri atas, halaman putih kosong), di dua environment | halaman blok tidak memakai CSS situs (teks polos monospace); tanpa nilai durasi di CSS | Terverifikasi |
| 2 | Template 404 muncul | Load | Halaman 404 muncul setelah blank putih sebentar (hanya "Skip to main content" di struktur dulu), tanpa spinner | 0 elemen loader/spinner di HTML mentah; animasi fadeIn 0,3s ease-in-out ada di CSS (pemakaian oleh 404 tidak terkonfirmasi) | Terverifikasi |
| 3 | Cookie notice muncul | Load | Dialog "Cookie notice" kanan-bawah muncul setelah jeda singkat di keempat halaman 404 | teks cookie ada di HTML mentah (3×); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Loader / spinner | Load | Tidak ada loader/spinner yang terlihat di halaman mana pun | 0 "loader"/"spinner" di HTML mentah; keyframe dot-spinner-frame 0,532s step-end infinite + loading-dots ada di CSS | BELUM terverifikasi |
| 5 | Video | Load | Tidak ada video player di halaman mana pun | 0 <video> di HTML mentah | Terverifikasi |
| 6 | Header / nav homepage | Load | Header/nav homepage tidak terverifikasi — halaman blok tanpa header/nav; di 404 hanya wordmark "KinetixOps Group" tanpa nav | tanpa nilai durasi di CSS | BELUM terverifikasi |
| 7 | Reload / retry | Load | Reload + tunggu 30 detik + tab baru + environment kedua: hasil identik (tetap diblokir) | tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Scroll halaman 404 | Scroll | Halaman 404 tanpa konten scrollable; stickiness tidak terverifikasi | tidak ada scroll — viewport tetap (terverifikasi observasi) | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixopsgroup.example — dicek terminal 28 Nov 2026, homepage 258.016 byte, CSS 5 file, total 1.008.325 karakter (1 file 0c-d5t8wyinmo.css hanya 437 byte). Catatan: kinetixopsgroup.example mengandung skrip challenge Cloudflare di HTML mentah — konsisten dengan blok yang dialami browser. Nilai CSS di bawah berasal dari HTML/CSS mentah via curl, BUKAN dari observasi visual — homepage visual tetap tidak teramati.
- Font: "universalSans" / "universalSansDisplay" (var --font-inter), "Geist Mono" / IBM Plex Mono; fallback -apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, system-ui, sans-serif. File woff2: nama hash acak (mis. 0kzgqcuw2bgx3.woff2).
- Warna token: --accent-blue #299fff, --fg-accent #0890ff / #299fff, --accent-foreground #171717 / #fafafa, --border-composer #e6e5e3, --destructive #ef4444 / #7f1d1d.
- Prompt box / elemen utama: tidak tercatat — homepage tidak bisa diobservasi, elemen utama tidak teridentifikasi. H1 "Page not found" tidak ada di HTML mentah app shell (404 adalah route terpisah); container max-w-[40%] tercatat 1× di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Halaman blok | tidak tercatat | tidak tercatat | Halaman blok teks polos, tanpa CSS situs |
  | Template 404 muncul | 0,3s (fadeIn) | ease-in-out | CSS (pemakaian oleh 404 tidak terkonfirmasi) |
  | Cookie notice | tidak tercatat | tidak tercatat | HTML (teks cookie 3×) |
  | Loader / spinner | dot-spinner 0,532s step-end infinite; loading-dots di CSS | step-end / tidak tercatat | CSS (tidak terlihat di observasi) |
  | Video | 0 <video> di HTML mentah | tidak tercatat | HTML mentah |
  | Header / nav | tidak tercatat | tidak tercatat | — |
  | Reload / retry | tidak tercatat | tidak tercatat | Observasi |
  | Scroll 404 | tidak tercatat | tidak tercatat | Observasi |
- Layout & mobile: breakpoint min-width 40rem (640), 48rem (768), 64rem (1024), 80rem (1280); max-width 480px / 599px; prefers-reduced-motion: reduce ada (16 aturan); radius tersering 0.25rem, 0.3125rem, 20px, 2px, 4px, 6px; font-size tersering 13px, 16px, 18px, 1rem, 14px, 22px; H1 HP/desktop tidak tercatat di HTML mentah (404 route terpisah).
- Yang BELUM TERAMATI: seluruh homepage visual (hero, H1, section, harga, footer, video); apakah keyframe spinner/loading-dots di CSS benar-benar tampil; durasi/easing kemunculan 404 dan cookie notice (nilai fadeIn 0,3s di CSS belum tentu dipakai elemen itu); ukuran H1 HP/desktop.

## GENERATION PROMPT

Bangun replika KinetixOps Group dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini. Homepage dibangun sebagai halaman catatan verified-facts — JANGAN karang konten homepage.
