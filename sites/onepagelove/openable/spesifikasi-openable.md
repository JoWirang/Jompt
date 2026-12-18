# Spesifikasi — Kestrel Works 917 (batch 218, #1086)

Situs: https://kestrelworks917.example (redirect https://kestrelworks917.example ke https://kestrelworks917.example — trailing slash). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header terang (logo "Kestrel Works 917", nav "Overview" / "Features" / "How it works", tombol pill mustard/gold "Join waiting list"); H1 "Run AI-generated apps without hassle"; email field placeholder "Enter your email" + tombol "Join waiting list" kedua; "Join 30+ others on the waiting list"; preview aplikasi hero berbingkai gelap, proyek "knowledge-forge-md"; H2 "Everything you need nothing you don't" + 4 H3 fitur; H2 "From AI to development in four simple steps" + 4 H3 langkah; H2 "FAQ" (3 pertanyaan, jawaban tidak dikutip); H2 "Turn AI-generated code into a real app"; footer H2 "Community" + "Product", "© 2026 kestrelworks917.example created by Wunderlabs. All rights reserved."; TANPA harga, TANPA testimoni, TANPA email/alamat/telepon.
- Video hero (1 di listing) "Unable to play media." — dibangun sebagai panel berlabel.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404: H1 "404" + H2 "This page could not be found." + header yang sama; H2 footer listing-only di halaman 404.
- Video: 1 di listing; 1 di HTML mentah. Iframe: 0. Gambar mentah: 4 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + form waiting list (lokal, tidak dikirim).

## §3 Homepage
- Header: logo "Kestrel Works 917" + nav "Overview" / "Features" / "How it works" + tombol pill "Join waiting list".
- H1 "Run AI-generated apps without hassle" (bagian "Run AI-generated apps" beraksen amber di HTML mentah); ringkasan hero: menjalankan aplikasi hasil AI secara lokal tanpa setup manual, tool menangani instalasi dan konfigurasi di baliknya.
- Form email placeholder "Enter your email" + tombol "Join waiting list"; "Join 30+ others on the waiting list".
- Preview aplikasi hero (panel gelap): proyek "knowledge-forge-md"; video hero terdaftar "Unable to play media." (disabled), tombol "Unmute" juga disabled — frame tetap menampilkan antarmuka aplikasi statis.
- H2 "Everything you need nothing you don't"; H3 "Made for creators, not devops", "GitHub integration", "Open in Cursor instantly", "One-click project setup"; "Zero configuration"; "No need to install Node.js, npm, or any development tools."; "Cursor friendly"; "Built with simplicity and developer experience in mind."; ringkasan: tool minimal yang berfokus pada kreator, bukan produk DevOps.
- H2 "From AI to development in four simple steps"; H3 "Import your project", "Kestrel Works 917 set everything up", "Run the app locally", "Edit code in Cursor"; ringkasan: impor proyek, Kestrel Works 917 menyiapkan semuanya, jalankan secara lokal, lalu edit di Cursor.
- H2 "FAQ"; "Every question has an answer."; pertanyaan "Is Kestrel Works 917 free?", "What's the difference between AI apps and real apps?", "Do I need coding experience to use Kestrel Works 917?" — jawaban tidak dikutip → "Answer not recorded".
- H2 "Turn AI-generated code into a real app"; ringkasan: kode hasil AI dapat diubah menjadi aplikasi lokal yang berfungsi.
- Footer: H2 "Community" (GitHub, 𝕏 @kestrelworks917, 𝕏 @kestrelworks917), H2 "Product" (Overview, Contact); "© 2026 kestrelworks917.example created by Wunderlabs. All rights reserved."; TANPA email/alamat/telepon.
- Tidak ada gerakan/animasi yang jelas di screenshot statis; seksi muncul saat scroll (tanpa durasi terukur).

## §4 Sub-halaman
- Semua 5 sub-halaman 404 yang sama: H1 "404" (SEEN), H2 "This page could not be found." (SEEN), header yang sama; H2 footer "Community" dan "Product" listing-only (di bawah lipatan) — dibangun sebagai teks biasa + panel catatan. Tab title semua halaman: "Kestrel Works 917 - Run AI-generated apps without hassle".

## §5 Media dan animasi — ringkasan
- Video: 1 di listing ("Unable to play media."); 1 di HTML mentah (autoplay loop muted, poster product-poster). Iframe: 0. Gambar mentah: 4 `<img>` (dibangun sebagai panel berlabel).
- Tanpa @kestrelworks917 di CSS; tanpa animation shorthand; durasi default transition 0,15 detik.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Host Grotesk Variable (sans) + var(--default-mono-font-family).
- Warna: latar #fff; teks utama gelap; tombol pill mustard/gold; preview aplikasi berbingkai gelap.
- Breakpoint: 40rem / 48rem / 64rem / 80rem / 96rem (640 / 768 / 1024 / 1280 / 1536 px). `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 0 (tidak ada @kestrelworks917 di CSS).
- Transisi: default --default-transition-duration .15s, timing cubic-bezier(.4,0,.2,1); duration classes 150/200/300; easing tersering ease (9×).
- H1: text-3xl (30px) / lg:text-5xl (48px), text-balance.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Default transition (--default-transition-duration .15s) | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 2 | Duration classes 150/200/300 | 0,15–0,3 detik | ease (tersering, 9× di CSS) | Terverifikasi |
| 3 | 1 `<video>` di HTML mentah (autoplay loop muted) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 4 | Video hero "Unable to play media" (browser) | video tidak dapat diputar (terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tanpa @kestrelworks917 di CSS | tidak ada @kestrelworks917 di CSS | tidak ada @kestrelworks917 di CSS | Terverifikasi |
| 6 | Tanpa animation shorthand di CSS | tidak ada animation di CSS | tidak ada animation di CSS | Terverifikasi |
| 7 | Seksi muncul saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Posisi header (tidak terukur di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Email field / waiting list (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 1 di HTML mentah (autoplay loop muted, poster product-poster); 1 di listing ("Unable to play media."). Iframe: 0. Gambar mentah: 4 `<img>` (dibangun sebagai panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; produk waiting-list, tanpa harga di homepage.

## §12 Catatan dan perbedaan
- **Raw H3 berbeda dari browser:** H3 mentah "Made for creators, not just developers." — build mengikuti browser ("Made for creators, not devops"). Menunggu verifikasi Moy.
- **Literal "USD" di HTML mentah (2×):** keduanya di JSON-LD `"priceCurrency":"USD"` (price "0") — dicatat di sini saja, TIDAK dibangun di HTML (0 token USD standalone di build).
- **Raw H1/H2/H3 sama dengan browser** (H1 "Run AI-generated apps without hassle", 6 H2, 8 H3) kecuali H3 di atas.
- **Raw HTML (terminal):** 1 H1; 6 H2; 8 H3; 1 tag `<video>`; 0 `<iframe>`; 4 `<img>`; 2 literal "USD" (JSON-LD saja).
- **Redirect:** https://kestrelworks917.example ke https://kestrelworks917.example (trailing slash). Tab title semua halaman: "Kestrel Works 917 - Run AI-generated apps without hassle".
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
