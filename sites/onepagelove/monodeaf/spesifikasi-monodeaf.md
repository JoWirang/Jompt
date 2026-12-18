# Spesifikasi — Ridgeline 307 (batch 225, #1125)

Situs: https://ridgeline307.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: one-page gelap, sidebar hitam kiri FIXED (~368px) + area utama abu-abu gelap ke hitam. Sidebar: logo "Ridgeline 307" putih, tombol sosial ikon-only ("Spotify", "SoundCloud", "X", "Instagram", "Email"), nav "HOME", "CONTACT", "TOUR & SHOWS" (panah kanan), "LIFETIME FAN" (bintang), tombol abu-abu "INSTALL APP"; pill "New Journal", "Journal Entries", tombol "JOURNALS"; "Releases" 9 judul (masing-masing thumbnail + ikon not musik; "ACT LIKE THAT" sebagian terpotong).
- Hero: label serif miring "LATEST MUSIC", H1 putih sangat besar "SIKK KIDD", sub-copy + tombol "Stream on Spotify" dan "Stream on Soundcloud"; cover album 3D di kanan menutupi huruf H1. Banner cookie tengah bawah (tidak ditutup, muncul lagi setelah reload).
- TIGA H1 total: "Ridgeline 307" (logo sidebar), "SIKK KIDD" (hero), "Ridgeline 307" (teks besar di section berikutnya). TIDAK ADA H2/H3 di listing. Label section (teks biasa, BUKAN heading): "SONIC SOURCE", "THE MARK", "THE STATS", "SPOTIFY WRAPPED 2025".
- Statistik count-up: label "Spotify Followers", "All Time Streams", "Total Playlist Reach" — NILAI TIDAK STABIL antar tangkapan (lihat §3/§12).
- Wrapped 2025: kartu "Listeners 13.2K", "Hours 1.9K", "Streams 37.7K", "Countries 115", "2025 Gains", "↑814% Listeners", "↑305% Saves", "↑676% Streams", "↑350% Playlist adds", "Top track", "Too Crazy", "23.3K Streams"; tombol "Go to Spotify".
- Scroll MACET di section Wrapped (~70 PageDown, footer TIDAK PERNAH tercapai; konten di bawah Wrapped tidak terlihat dan tidak ada di listing).
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 gelap polos yang sama (H1 "Page not found", "Sorry, the requested page could not be found."), tanpa nav/sidebar/banner; tab title "Page not found". ("CONTACT" ada sebagai tombol sidebar di homepage, tetapi URL /contact langsung adalah 404.)
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 2 mentah (music player + hypeddit).

## §2 Struktur halaman
- `index.html` — homepage (sidebar fixed + hero + Ridgeline 307 + Sonic Source + The Mark + The Stats + Spotify Wrapped 2025 + cookie banner; footer tidak teramati).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 gelap polos (H1 "Page not found" + copy).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Sidebar fixed hitam (~368px): logo H1 "Ridgeline 307" putih; tombol sosial ikon-only "Spotify", "SoundCloud", "X", "Instagram", "Email" (label dari listing); nav berlabel "Navigation": "HOME", "CONTACT", "TOUR & SHOWS" (masing-masing panah kanan), "LIFETIME FAN" (bintang), tombol abu-abu "INSTALL APP"; pill "New Journal", "Journal Entries", tombol "JOURNALS"; "Releases": "SIKK KIDD", "OVERDRIVE FM", "TOO CRAZY", "SAUERKRAUT", "STAY", "YOU WILL KNOW ME", "BUST A CLIP", "FUKIT", "ACT LIKE THAT" — sembilan rilis, masing-masing thumbnail + ikon not musik (panel berlabel); "ACT LIKE THAT" sebagian terpotong di bawah screenshot pertama.
- Hero: label serif miring "LATEST MUSIC"; H1 "SIKK KIDD" sangat besar (di listing "S I K K  K I D D" / "SIKKKIDD"); sub-copy "An appetizer of champions featuring a blend of electronic dance & heavy hard-hitters."; tombol "Stream on Spotify" dan "Stream on Soundcloud"; cover album 3D di kanan menutupi huruf H1 (panel berlabel; sudutnya berubah antar tangkapan: miring menampilkan muka depan, lalu menutupi huruf "D" terakhir, lalu hampir edge-on sebagai irisan vertikal tipis setelah reload).
- H1 "Ridgeline 307" (teks besar di atas section berikutnya).
- Label "SONIC SOURCE" (teks, BUKAN heading) + ringkasan (pengantar Nate Sterling, sosok kreatif di balik Ridgeline 307, produser musik elektronik asal Ohio; belajar teknologi musik di kampus dan lulus dari ICON Collective; Ridgeline 307 sebagai pernyataan ketahanan, hasrat, dan pencarian musik meski ada tantangan pendengaran).
- Label "THE MARK" (teks, BUKAN heading) + ringkasan (logo sebagai huruf "M" dengan dua tiang vertikal; sisi kanan sengaja retak dan terpecah sebagai metafora visual kehilangan pendengaran; tanda berkembang dari desain sederhana yang bersih menjadi sesuatu yang personal tentang keterbatasan).
- Label "THE STATS" (teks, BUKAN heading) + label statistik "Spotify Followers", "All Time Streams", "Total Playlist Reach" — angka count-up dari "0" dan TIDAK STABIL: nilai teramati bervariasi (kolom 1: "255" / "203" / "494"; kolom 2: "60,990" / "48,575" / "118,343"; kolom 3: "490,460" / "390,620" / "951,677") — tidak ada satu set nilai stabil yang dibangun.
- Label "SPOTIFY WRAPPED 2025" (teks, BUKAN heading) + ringkasan (refleksi 2025 transformatif; pertumbuhan awal mengandalkan rilis lagu dan berharap; pertumbuhan pendengar/stream/save/penempatan playlist berarti lebih dari angka; promosi soal belajar apa yang berhasil, bukan mengejar viralitas) + kartu: "Listeners 13.2K", "Hours 1.9K", "Streams 37.7K", "Countries 115", "2025 Gains", "↑814% Listeners", "↑305% Saves", "↑676% Streams", "↑350% Playlist adds", "Top track", "Too Crazy", "23.3K Streams"; angka kedua "9.3K" terlihat tetapi labelnya terpotong — tidak dikutip dengan label; tombol "Go to Spotify".
- Banner cookie tengah bawah (tidak ditutup — dibangun sebagai panel; muncul lagi setelah reload): "This site uses cookies for features and to better understand traffic and performance." + tombol "Got It".
- Layar awal hitam dengan spinner putih kecil di tengah, lalu hero muncul; hero sempat kosong sebentar setelah Home dan setelah reload; area hitam kosong di bawah kartu Wrapped pada screenshot Wrapped terakhir.
- Scroll MACET di section Wrapped: PageDown hanya bergerak beberapa piksel (kadang ~1 piksel); tunggu 5 detik setelah satu PageDown tidak memajukan; setelah ~70 PageDown total, tampilan masih di section Wrapped — footer dan section di bawah Wrapped TIDAK PERNAH tercapai; TIDAK ADA harga, testimoni, produk, atau detail kontak yang teramati di bawah Wrapped.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 gelap polos yang sama — tanpa navigasi, sidebar, banner cookie, atau konten lain di listing; H1 "Page not found"; copy "Sorry, the requested page could not be found." Tab title "Page not found" di kelima halaman. ("CONTACT" ada sebagai tombol sidebar di homepage, tetapi URL /contact langsung adalah 404.)

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 2 mentah (music player Ridgeline 307.github.io/Exlucisve-music-player + hypeddit data-src — TIDAK dibangun sebagai iframe; dicatat di §12). Gambar mentah: 21 `<img>` (3 logo "Ridgeline 307 Logo" + 5 gambar galeri Wrapped "Untitled" di listing).
- Animasi terukur (terminal): 5 @ridgeline307 (blink, button-spinner, gallery-component-modal-spinner, loading-spinner, slowFlash); blink 1 detik infinite (delay 0,3333/0,6666/0,9999 detik); button-spinner 1 detik infinite linear; gallery-component-modal-spinner 1 detik infinite linear; loading-spinner 1 detik infinite linear; slowFlash 3 detik ease-in-out infinite; transisi 0,1–0,75 detik (ease dominan, 89×); loader ADA di HTML mentah (#loader, latar #080808, loading-spinner 1 detik linear infinite); count-up ADA di HTML.
- Gerakan teramati (browser): layar hitam + spinner saat first load; huruf hero "SIKK KIDD" animate-in saat load dan setelah Home (durasi tidak tercatat); cover album berputar 3D (sudut berubah antar tangkapan, durasi tidak tercatat); angka statistik count-up dari "0" (interval tidak diketahui); kartu galeri Wrapped bergeser posisi saat PageDown, sangat lambat.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Geist", "Funnel Display", "Geist Mono", "Instrument Serif" (Google Fonts).
- Warna: latar #080808 (loader) / #0a0a0a; sidebar #000.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: blink, button-spinner, gallery-component-modal-spinner, loading-spinner, slowFlash (5).
- Deklarasi animation: blink 1 detik infinite (delay 0,3333/0,6666/0,9999 detik); button-spinner 1 detik infinite linear; gallery-component-modal-spinner 1 detik infinite linear; loading-spinner 1 detik infinite linear; slowFlash 3 detik ease-in-out infinite.
- Transisi: 0,1–0,75 detik (ease 89×, ease-in-out 10×, ease-out 2×).
- Loader: ADA di HTML mentah (#loader, #080808).
- Count-up: ADA di HTML (interval tidak tercatat).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi blink (1 detik infinite, delay 0,3333/0,6666/0,9999 detik) | 1 detik | ease (default CSS) | Terverifikasi |
| 2 | Animasi spinner (loading-spinner / button-spinner / gallery-component-modal-spinner) | 1 detik | linear | Terverifikasi |
| 3 | Animasi slowFlash | 3 detik | ease-in-out | Terverifikasi |
| 4 | Transisi (0,1–0,75 detik) | 0,1–0,75 detik | ease | Terverifikasi |
| 5 | Loader ADA di HTML mentah (#loader, latar #080808, loading-spinner 1 detik linear infinite) | 1 detik | linear | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 2 `<iframe>` di HTML mentah (music player + hypeddit) vs 0 di listing | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | Terverifikasi |
| 9 | Statistik count-up (teramati browser, interval tidak diketahui) | tidak tercatat | tidak tercatat | Terverifikasi |
| 10 | Hero "SIKK KIDD" animate-in + cover album berputar 3D (teramati browser, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 2 mentah (music player + hypeddit). Gambar mentah: 21 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni yang teramati — tidak ada nama dan tidak ada teks kutipan. (Konten di bawah Wrapped tidak teramati karena scroll macet.)

## §11 Harga
- TIDAK ADA harga yang teramati di homepage (konten di bawah Wrapped tidak teramati karena scroll macet).

## §12 Catatan dan perbedaan
- **Raw vs browser — iframe:** 2 `<iframe>` mentah (music player Ridgeline 307.github.io/Exlucisve-music-player, 40rem × 40rem; dan hypeddit data-src) vs 0 di listing browser. TIDAK dibangun sebagai iframe (aturan build: iframe = panel berlabel; kedua iframe ini tidak terlihat di browser); menunggu verifikasi Moy.
- **Raw vs browser — heading:** H1 mentah ×12 (huruf kecil): "Ridgeline 307", "sikk kidd", "Ridgeline 307", "sikk kidd", "overdrive fm", "too crazy", "Sauerkraut", "Stay", "You Will know me", "Bust A Clip", "fukit", "Act Like That" — kesembilan judul rilis adalah H1 di HTML mentah (kemungkinan template/JS-rendered). Browser hanya mencatat 3 H1. Build memakai 3 H1 sesuai browser; menunggu verifikasi Moy.
- **Raw — H3:** H3 mentah ×1 berisi placeholder template JS "${rec.title}" — bukan konten nyata; tidak dibangun.
- **Raw — statistik:** nilai count-up TIDAK STABIL (kolom 1: 255 / 203 / 494; kolom 2: 60,990 / 48,575 / 118,343; kolom 3: 490,460 / 390,620 / 951,677) — tidak ada satu set nilai stabil yang dibangun.
- **Raw HTML (terminal):** homepage 432.939 byte; H1 ×12; H2 ×0; H3 ×1 (placeholder template); 0 `<video>`; 2 `<iframe>`; 21 `<img>`; CSS: TIDAK ADA file CSS eksternal, 52 blok `<style>` inline (269.737 karakter); loader ADA di HTML mentah.
- **Tab title:** homepage "Ridgeline 307 | Home - Ridgeline 307"; /pricing, /about, /blog, /contact, /careers "Page not found".
- **§8A counts:** V=10, B=0, X=0. Filled: 12/20.
