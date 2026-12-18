# PROMPT FINAL — Lumen Craft Digital

Buat replika 1:1 situs Lumen Craft Digital (domain asli https://lumencraftdigital.example MATI — DNS error; yang dibangun adalah penerusnya https://lumencraftdigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Countdown tombol close dialog room | Load | Angka di tombol close dialog menghitung mundur (nilai teramati 5, 4, 3, 2 di capture berurutan), tombol berubah dari disabled ("close (5)", "close (4)", dst.) menjadi enabled ("close") | 0 @lumencraftdigital di CSS — countdown digerakkan JS (durasi tidak ada di CSS) | Terverifikasi |
| 2 | Penambahan parameter view ke URL room | Load | Setelah room termuat, "?x=0&y=0&zoom=100" ditambahkan ke URL (terlihat di /pricing saat observasi ulang, langsung di /about, /blog dan /contact) — ini perubahan URL, bukan gerakan terlihat di halaman | tidak tercatat | Terverifikasi |
| 3 | Animasi di homepage lumencraftdigital.example | Load | Tidak ada animasi di homepage: dalam view berulang selama ~2 menit screenshot identik — tidak ada fade, slide, pulse, carousel, logo bergerak, atau teks berubah; "connecting…" tetap "connecting…" di semua view | 0 animation, 0 @lumencraftdigital di CSS | TIDAK ada |
| 4 | Animasi di lumencraftdigital.example | Load | Tidak ada animasi yang dapat diobservasi — halaman tidak pernah termuat (DNS error) | tidak tercatat | BELUM terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada spinner atau grafik loading yang terlihat; satu-satunya teks mirip loading adalah "connecting…" di bawah "open rooms" yang tidak pernah berubah | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 6 | Cookie dialog | Load | Tidak ada cookie dialog di homepage; tidak ada teks cookie, tombol consent, tidak ada yang muncul atau hilang | 0 "cookie" di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraftdigital.example — dicek terminal 28 Nov 2026, homepage 27.167 byte, CSS 3 file, total 38.302 karakter. Domain asli https://lumencraftdigital.example dicek terminal terpisah: curl gagal (rc=52, 0 byte) — domain tidak resolve, konsisten dengan observasi browser (ERR_NAME_NOT_RESOLVED).
- Font: monospace (satu-satunya font-family di CSS). Tidak ada file woff2 di HTML mentah.
- Warna token: #fff, #000, palet gambar #0f0 / #ff0 / #0ff / #00f / #f0f, #ccc, #777, #444.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama. Header situs: class "site", position absolute (bukan sticky/fixed). Logo: img /logo.webp + span "Lumen Craft Digital".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Strip warna (swatches) hover | 0,3s (.3s, transition:width) | tidak tercatat | CSS |
  | Animasi lain | tidak ada | tidak ada | CSS (0 animation, 0 @lumencraftdigital) |
- Layout & mobile: breakpoint (width<=560px), (hover:hover), (hover:none); prefers-reduced-motion: 0 aturan; radius tersering 50% (4×), lalu 6px, 10px, 2px; ukuran teks tersering .75rem (11×), lalu .9rem, .8rem, 1.4rem; position fixed 11× dan sticky 1× di CSS (panel/tool room).
- Yang BELUM TERAMATI: durasi countdown tombol close dialog (0 @lumencraftdigital di CSS — digerakkan JS, durasi tidak ada di CSS); ukuran H1 (tidak ada H1 di situs); grid HP/tablet/desktop (tidak ada class grid di HTML mentah); "open rooms", "connecting…", teks footer, dan dialog "Scribbled over?" tidak ada di HTML mentah (dirender JS); easing transisi strip warna.

## GENERATION PROMPT

Bangun replika Lumen Craft Digital dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
