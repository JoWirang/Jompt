# Spesifikasi — Velora 238 (batch 223, #1112)

Situs: https://velora238.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero hijau solid; logo putih "Velora 238" kiri atas + tautan "Docs" kanan atas; H1 "Make software for your people." + 3 baris pendek + tombol pill kuning "Download for Mac"; teks besar "Build your own city builder game" ("city builder game" lebih terang + bergaris bawah); H2 "Personal software needs a better foundation" + 7 istilah; H2 "Volumes" + contoh; H2 "Sessions" + H3 "Joining a session" + H3 "Family Notes"; H2 "Development" + H3 "Rust src/app.rs" / "OCaml src/app.ml" / "Live development" / "By hand" / "With an AI agent"; H2 "Questions & answers"; H2 "Sign up for the newsletter" + field Name (optional)/Email + tombol "Subscribe"; footer logo + About/Help/Docs/Download for Mac + "© Velora 238 2021–2026".
- /pricing, /about, /blog, /contact, /careers: semuanya halaman putih polos berisi teks "Page not found" saja — tanpa header, logo, navigasi, heading, footer, gambar, tautan, atau konten lain; tab title kosong.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (hero hijau + foundation + volumes + sessions + development + Q&A + newsletter + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman putih polos "Page not found" (teks saja, tanpa heading).
- `style.css`, `script.js` — gaya + form newsletter tidak dikirim.

## §3 Homepage
- Hero hijau solid: logo putih "Velora 238"; tautan "Docs"; H1 "Make software for your people."; "Build thoughtful apps for yourself and the people around you."; "Apps that work offline, feel at home on your devices, and work together."; "Velora 238 takes care of the infrastructure."; tombol pill kuning "Download for Mac"; teks besar "Build your own city builder game" ("city builder game" lebih terang + bergaris bawah, teks biasa bukan heading).
- H2 "Personal software needs a better foundation" + 7 istilah: "No servers to maintain" ("Apps work locally. Velora 238 handles synchronization and sharing."); "Own your data" ("You keep ownership of the content you create with Velora 238."); "Your account key" ("Your account key stays on your devices. Keep a copy somewhere safe."); "Native user experience" ("Run your app on iOS or macOS, with more platforms coming"); "Low floor, high ceiling" ("Build and share your own apps using the Velora 238 SDK."); "Runs everywhere" ("The same Velora 238 app can run on different devices."); "Multiplayer built in" ("Your data syncs in real time across devices and participants with low latency").
- H2 "Volumes" + ringkasan (sistem file global sinkron, terenkripsi, menjaga privasi; tersedia di aplikasi Velora 238 dan macOS Finder / iOS Files; tempat semua data persisten aplikasi); contoh "One volume across three devices": "Family Photos", "Lisa's MacBook", "Lisa's iPhone", "Ken's MacBook".
- H2 "Sessions" + ringkasan (tempat bersama memakai aplikasi sendiri atau dengan orang lain; Alice mengirim tautan sesi ke Bob untuk bergabung); H3 "Joining a session"; contoh "Friday table" (Alice, Bob) dan "Sunday table" (Jo, Lin, Sam); H3 "Family Notes" (contoh checklist bersama).
- H2 "Development" + ringkasan (membangun dengan Velora 238 for Mac command-line tool dalam Rust atau OCaml; rebuild langsung saat menyimpan; edit skor dengan tangan; coding/AI agent dengan agent skill); H3 "Rust src/app.rs"; H3 "OCaml src/app.ml"; H3 "Live development"; H3 "By hand"; H3 "With an AI agent".
- H2 "Questions & answers" + ringkasan topik (ketersediaan sistem — developer tools saat ini macOS 15 ke atas; undangan teman via session; apa itu session; dukungan AI agent; penyimpanan data di volumes; database data terstruktur; operasi iOS; hot-reloading; status open-source — yang berjalan di komputer open source di GitHub, lapisan layanan tertutup, protokol Velora 238 Access Point terbuka). Pertanyaan/jawaban tidak dikutip verbatim.
- H2 "Sign up for the newsletter": field "Name (optional)", "Email", tombol "Subscribe" (form tidak dikirim di replika).
- Footer: logo "Velora 238"; "About", "Help", "Docs", "Download for Mac"; "© Velora 238 2021–2026". Tidak ada email/alamat/telepon.
- Tidak ada produk untuk dijual; tidak ada harga; tidak ada testimoni.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman putih polos berisi teks "Page not found" saja; tanpa header, logo, navigasi, heading, footer, gambar, tautan, atau konten lain; tab title kosong. Tidak ada konten pricing/about/blog/contact/careers di alamat-alamat tersebut.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 15 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @velora238 di CSS; TIDAK ADA deklarasi animation; TIDAK ADA aturan transition; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan/animasi yang teramati; screenshot hanya berubah dengan PageDown; pita dekoratif, blok kode, dan screenshot aplikasi statis.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Inter (sans); "JetBrains Mono NL" (mono).
- Warna token (display-p3, dari CSS situs): hero hijau `--green: color(display-p3 .243137 .576471 .403922)`; footer biru `--blue: color(display-p3 .1059 .4118 .8039)`; tombol kuning `color(display-p3 .996078 .831373 .086275)`; volumes `color(display-p3 1 .95934 .51208)`; sessions `color(display-p3 .503831 .461899 .384024)`; development `color(display-p3 .8 .894118 .972549)`; newsletter `color(display-p3 1 .8292 .5121)`.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS.
- Deklarasi animation: TIDAK ADA di CSS.
- Transisi: TIDAK ADA di CSS.
- Loader: TIDAK ADA di HTML mentah.
- Gerakan: TIDAK ADA yang teramati di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Tidak ada @velora238 di CSS | tidak ada @velora238 di CSS | tidak ada @velora238 di CSS | Terverifikasi |
| 2 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 3 | Tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | Terverifikasi |
| 4 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 7 | 15 `<img>` di HTML mentah | 15 `<img>` di HTML mentah | 15 `<img>` di HTML mentah | Terverifikasi |
| 8 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 9 | Halaman statis saat scroll (hanya berubah dengan PageDown) | tidak ada gerakan teramati | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada aturan prefers-reduced-motion di CSS | tidak ada aturan prefers-reduced-motion di CSS | tidak ada aturan prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 15 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Nama Alice, Bob, Jo, Lin, Sam, Lisa, Ken, Anne adalah nama contoh ilustratif di bagian Sessions/Volumes, bukan testimoni.

## §11 Harga
- Tidak ada harga. "Download for Mac" tanpa harga yang ditampilkan.

## §12 Catatan dan perbedaan
- **Sub-halaman "Page not found":** kelima sub-halaman hanya teks polos tanpa heading dan tanpa tab title — dibangun apa adanya (teks biasa, `<title>` kosong).
- **Raw HTML (terminal):** homepage 21.388 byte; H1 ×1; H2 ×6; H3 ×7; 0 tag `<video>`; 0 `<iframe>`; 15 `<img>`; CSS 2 file (home.css 8.714 + site.css 5.344 = 14.058 karakter); TIDAK ADA elemen loader di HTML mentah.
- **Tab title:** homepage "Velora 238 — Make software for your people"; 5 sub-halaman kosong.
- **§8A counts:** V=10, B=0, X=0. Filled: 14/20.
