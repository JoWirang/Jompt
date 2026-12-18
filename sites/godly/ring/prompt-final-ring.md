# PROMPT FINAL — Pebble Craft Studio

Buat replika 1:1 situs Pebble Craft Studio (https://pebblecraftstudio.example — redirect ke https://pebblecraftstudio.example locale Saudi Arabia English, harga SAR) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header (homepage dan About) | Scroll | Announcement bar dan nav tetap menempel di atas sementara halaman scroll di bawahnya; header itu sendiri tidak bergerak atau berubah | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 2 | Blog hero carousel | Load | Tombol "Previous"/"Next" dan 4 dot halaman mengisyaratkan carousel berputar, tetapi dalam satu view atas yang diobservasi gambar statis dan tidak ada perubahan slide atau auto-rotasi yang terlihat — auto-advance TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 3 | Careers filter loading | Load | Kata "Loading…" muncul di tombol filter Country, State/Province/Region, City, Employment type dan Category, dan baris "62 OPEN JOBS" muncul di bawah "DEVICES AND SERVICES" hanya setelah jeda singkat — konten termuat setelah halaman pertama kali ter-paint | 0,5 detik (reveal_slide, terverifikasi di CSS; pemakaian pada filter loading tidak terverifikasi) | Terverifikasi |
| 4 | Progressive image loading | Load | Saat load pertama homepage satu gambar hero masih pending, lalu decoded; di About dua gambar pending saat kunjungan pertama dan ketiganya decoded saat kunjungan berikutnya. Gambar sekadar muncul begitu termuat; tidak ada fade atau slide yang terlihat | 0,5 detik (reveal_slide, terverifikasi di CSS; fade tidak teramati) | Terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada spinner di homepage dan tidak ada loader saat reload; halaman render langsung | tidak tercatat | TIDAK ada |
| 6 | Cookie dialog | Load | Banner cookie tidak pernah tampil secara visual di homepage (teksnya ada di DOM di akhir halaman); banner yang sama TERLIHAT di halaman 404 /pricing dan banner berbeda terlihat di blog | teks cookie ada di HTML mentah (8×) tapi banner tidak pernah tampil di homepage | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 1 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pebblecraftstudio.example — dicek terminal 28 Nov 2026, homepage 109.267 byte, CSS 6 file (tema Shopify), total 504.203 karakter.
- Font: Equip (Equip, Equip-Bold, Equip-Light, Equip-Medium, Equip-Thin, Equip-ExtraLight; Helvetica/Arial fallback) + FontAwesome. Tidak ada file woff2 di HTML mentah.
- Warna token: #fff, biru Pebble Craft Studio #1998d5, oranye #f16522 / #f1670d, #424242, #f6f8fa, #dee5ec, #121212; token CSS: --color-blue:#1998d5, --color-dark-blue:#10628a, --color-light-grey:#f6f8fa, --color-medium-grey:#dee5ec.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Header: position fixed 25× dan sticky 9× di CSS. H1: teks "New Outdoor Camera Plus" ada sebagai alt gambar hero di HTML mentah; class/ukuran H1 tidak terisolasi.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi umum | 0,3s (all .3s ease-out, tersering) / 0,5s (all .5s ease-out) / 80ms ease-in | ease-out (56×) | CSS |
  | Reveal slide | 0,5s | ease-in-out | CSS |
  | Animate ltr / rtl | 1s | ease | CSS |
  | Spin | 1,5s / 2s | linear infinite | CSS |
  | Dash | 7s | linear forwards | CSS |
  | Progress | 0,5s / 7s | linear forwards | CSS |
  | Easing tersering | — | ease-out (56×) | CSS |
- Layout & mobile: breakpoint min-width 768 / 1024 / 1280 / 1440px dan max-width 767 / 1023 / 600 / 769 / 1200px; prefers-reduced-motion: 0 aturan; radius tersering 4px (24×), lalu 12px, 8px; ukuran teks tersering .875rem (36×), 1rem (34×), 16px; ukuran besar 50px, 42px, 36px.
- Yang BELUM TERAMATI: durasi carousel blog (animate-ltr/rtl 1s ada di CSS tapi tidak dapat diatribusikan ke carousel); durasi loader/spinner ("loader" 29× di HTML mentah — kemungkinan string class/JS — tanpa elemen loader yang terlihat); ukuran H1 HP/desktop; easing transisi default.

## GENERATION PROMPT

Bangun replika Pebble Craft Studio dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
