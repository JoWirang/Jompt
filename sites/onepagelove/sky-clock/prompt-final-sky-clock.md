# Prompt Final — sky-clock (#1012, batch 203)

Replika website Clearway 12 (https://clearway12.example) — "A poetic view of today's sky." oleh YayBrigade. Homepage TIDAK PERNAH TERRENDER: layar hitam penuh, hanya teks tengah "Error loading weather data. Reload." dan pill notifikasi lokasi kanan bawah. Semua 5 sub-halaman adalah 404 yang sama ("This Page Does Not Exist"). Situs ini dibangun hanya dari halaman error yang terverifikasi.

## Struktur
- index.html: layar hitam + teks error tengah ("Error loading weather data." + tombol "Reload.") + pill notifikasi "Could not determine location automatically. Please check permission. You can select a location manually." + panel catatan + seksi listing-only (deret angka 01–23, combobox lokasi "Los Angeles" terpilih + daftar opsi kota, "Toggle options menu", "A poetic view of today’s sky.", "Made by Ashleigh Kawaoka and Roman Jaster at Clearway 12", "Loading...", "Trying to determine location automatically...", tombol "Skip this step"). 0 H1 di homepage.
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama — panel ilustrasi skateboard berlabel + H1 "This Page Does Not Exist" + "Sorry, the page you are looking for could not be found. It's just an accident that was not intentional." + tombol "Return to Home". (Pada /pricing ilustrasi sempat pending 0×0 — dicatat.)

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 203. JANGAN mengarang hero langit/jam — konten sky/Clearway 12 tidak pernah terrender.
- Konten HANYA dari listing dibangun sebagai teks biasa di seksi berlabel listing-only, BUKAN sebagai konten utama.
- Kutipan verbatim hanya string pendek (teks error, pill notifikasi, H1 404, tombol).
- Jangan membangun `<h1>` di homepage (0 H1 live).
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Tanpa harga/testimoni/footer/kontak. Tanpa cookie banner.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Pulsate opacity (pulsateOpacity) | 2 detik | ease (default CSS; shorthand tanpa easing) | Terverifikasi |
| 2 | Slide in from below (slideInFromBelow) | 0,3–0,5 detik | ease-out | Terverifikasi |
| 3 | Undulate background colour (undulateBGcolor) | 6 detik | ease-in-out | Terverifikasi |
| 4 | Opacity transition tersering | 0,5 detik | ease-in-out | Terverifikasi |
| 5 | Opacity transition (delay) | 1 detik (delay 0,2 detik) | ease-in-out | Terverifikasi |
| 6 | Height / background transition | 0,5 detik / 1 detik | ease-in-out / linear | Terverifikasi |
| 7 | Opacity transition 0,3 detik | 0,3 detik | ease | Terverifikasi |
| 8 | Opacity transition 0,2 detik | 0,2 detik | ease-in-out | Terverifikasi |
| 9 | Layar error statis | tidak ada gerakan teramati (layar hitam statis di semua screenshot) | tidak ada easing | Terverifikasi |
| 10 | Penentuan lokasi otomatis | tidak tercatat (lokasi tidak berhasil ditentukan; "Trying to determine location automatically..." tidak pernah selesai) | tidak tercatat | BELUM TERAMATI |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 5.748 byte, HTTP 200. CSS eksternal 4 file, 27.323 karakter (global.css 15.015; reset.css 3.136; variables.css 1.743; typekit.css 7.426); inline `<style>` 0 karakter.
- Transition tersering: opacity 0.5s ease-in-out (6×), lalu 0.3s opacity ease (4×), opacity 1s ease-in-out 0.2s (4×), opacity 0.2s ease-in-out (4×), height 0.5s ease-in-out + background 1s linear (2×).
- 3 keyframes: pulsateOpacity (opacity 1 → 0.4 → 1), slideInFromBelow (opacity 0 + translate(-50%, 100%) → opacity 1 + translateX(-50%)), undulateBGcolor (background-color black → #1A66FF → black).
- Animasi terukur: pulsateOpacity 2s infinite; slideInFromBelow 0.3s/0.5s ease-out; undulateBGcolor 6s ease-in-out infinite.
- Font: "menco", sans-serif (Typekit). Breakpoint: min-width 23rem / 35rem / 50rem / 63rem / 75rem / 90rem. prefers-reduced-motion: 0 aturan.
- Raw HTML: 0 `<h1>`, 0 `<video>`, 0 `<img>`, 0 `<iframe>`, literal "USD" 0×. Meta description mentah: "A poetic view of today’s sky."
- Catatan: nilai animasi di atas terukur dari CSS mentah, tetapi efek visualnya tidak teramati karena homepage tidak pernah terrender (layar hitam + error) — menunggu Moy.
