# Spesifikasi — Clearway 275 (batch 209, #1044)

Situs: https://clearway275.example — aplikasi macOS bulk image optimizer & resizer (OnePageLove).
Sumber: laporan inspeksi visual batch 209 (`inspeksi-visual-batch209-2026-11-28.md`, bagian #1044).

## §1 Ringkasan
Homepage terang: announcement bar (tidak memblokir), header + nav, H1 "Shrink images in bulk. Keep every pixel.", gambar app-window, 4 statistik, slider Before/After, 3 langkah, "Why Clearway 275?", 6 fitur, workflow Mac, slider kedua, testimoni (nama saja), FAQ (pertanyaan saja), kartu download, footer. /pricing, /about, /careers adalah 404 Apache polos yang sama. /blog dan /contact halaman nyata. Tanpa harga produk (aplikasi "Free for macOS").

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `careers.html` — 404 Apache polos yang sama: H1 "Not Found", "The requested URL was not found on this server.", "Apache Server at clearway275.example Port 443". Tanpa header/footer situs.
- `blog.html` — halaman nyata: H1 "The Clearway 275 Blog", intro, kotak pencarian, kategori, 3 judul artikel SEEN (gambar kartu abu-abu kosong, pending saat capture).
- `contact.html` — halaman nyata: H1 "Contact & Support", email hello@clearway275.example, form (Name, Email, Subject, Message, "Send Message").
- Judul tab: homepage "Clearway 275 — Bulk Image Optimizer & Resizer for Mac"; /pricing, /about, /careers "404 Not Found"; /blog "Clearway 275 Blog — Image Formats, Optimization & Batch Workflows"; /contact "Contact & Support — Clearway 275".
- Tidak ada modal, pop-up, cookie banner, atau sign-in wall di homepage, /blog, atau /contact. Announcement bar tidak diblokir (tombol "Download" + "Dismiss", tidak ditutup saat observasi). Reload mempertahankan posisi footer, tanpa panel baru.

## §3 Homepage — top dan hero
- Announcement bar: "Clearway 275 is free for macOS — download with your email" + tombol "Download" dan "Dismiss".
- Header: logo "Clearway 275", nav "Features", "Formats", "Pricing", "FAQ", "Blog", "Contact" + tombol "Download".
- H1: "Shrink images in bulk. Keep every pixel." (SEEN).
- Ringkasan hero (diringkas): aplikasi macOS native untuk kompres, resize, rename, dan konversi gambar secara lokal — tanpa upload, tanpa langganan, tanpa kehilangan kualitas yang terlihat.
- "Free for macOS 12+. No account needed. No image uploads. Cancel anytime."
- Gambar app-window besar di bawah teks hero (dibangun sebagai panel berlabel).
- 4 statistik sebaris: "4.9/5", "2,800+", "2.4×", "macOS 12+".

## §4 Homepage — fitur, platform, keamanan, langkah
- H2 "Save space without losing quality" (SEEN) + slider Before/After: "Before 2.4 MB", "After 612 KB", "-74.5%". Pada scroll pertama ~0,7 layar, area putih besar kosong dengan grid titik samar terlihat (hanya H2 di tepi bawah); konten muncul di scroll berikutnya.
- 3 langkah H3: "Drop in your images" / "Pick a size & format" / "Export in one click" (ringkasan: drop file/folder; pilih ukuran/format/kualitas; export sekali klik).
- H2 "Why Clearway 275?" (SEEN); H3 "Built for Mac, not the browser"; sub-heading "Fast, local processing", "Privacy by design", "Batch processing, done right". Ringkasan: pemrosesan lokal, privat, batch cepat — konversi format, rename, watermark, hapus metadata.
- H2 "What you can do with Clearway 275" (SEEN) + 6 H3: "Bulk compress", "Resize in bulk", "Convert formats", "Smart rename", "Watermark", "Remove metadata".
- H2 "Optimized for real Mac workflows" (SEEN); label workflow "Photography", "E-commerce", "Web & SEO", "Social". Teks Photography (diringkas): export versi print-ready atau web ringan sekali jalan tanpa kehilangan kualitas yang terlihat.
- H2 "See the difference" (SEEN) + slider Before/After yang sama.
- H2 "What people say about Clearway 275" — listing-only (dibangun sebagai teks biasa + panel catatan).
- Testimoni NAMA SAJA (teks kutipan tidak dibangun): Sarah Mitchell (SEEN); James Carter, Emily Rodriguez, Michael Chen, Laura Bennett (listing-only).

## §5 Homepage — CTA dan footer
- H2 "Frequently asked questions" (SEEN) + 6 pertanyaan SEEN: "Is Clearway 275 really free?", "Do my images leave my Mac?", "Which formats does Clearway 275 support?", "Does Clearway 275 reduce image quality?", "How many images can I process at once?", "What macOS versions are supported?" — jawaban tidak tercatat, tidak dibangun.
- H3 "Still have questions?" (SEEN): "Our support team replies within one business day.", "Contact support", hello@clearway275.example.
- H2 "Start shrinking images today" (SEEN): "Free for macOS 12+ • No account needed • No image uploads".
- Footer (SEEN): "Fast, native macOS image optimization. Compress, resize, rename, and convert — right on your Mac."; kolom "Product", "Resources", "Company", "Legal"; tautan Features, Formats, Pricing, FAQ, Download, Blog, Contact, Help Center, Guides, About, Careers, Privacy Policy, Terms of Service, Cookie Policy; "Made with ♥ in California"; "© 2025 Clearway 275. All rights reserved." Tidak ada email/alamat/telepon di footer itu sendiri.

## §6 Sub-halaman
- /pricing, /about, /careers — 404 Apache (lihat §2). Tautan "Pricing", "About", "Careers" ada di header/footer meski halamannya 404.
- /blog — H1 "The Clearway 275 Blog", intro "Practical guides on image formats, optimization, and batch workflows — written for Mac users.", kotak "Search articles...", kategori "All", "Formats", "Optimization", "Workflows". 3 judul artikel SEEN: "WebP vs JPEG vs PNG: Which Format Should You Use in 2025?", "How to Compress Images Without Losing Quality", "Batch Resize Images on Mac: A Complete Guide". Gambar kartu abu-abu kosong (pending saat capture). Judul artikel selanjutnya listing-only, tidak dibangun.
- /contact — H1 "Contact & Support", "Questions, feedback, or need help with Clearway 275? We'd love to hear from you.", "Email us", "hello@clearway275.example", "Response within 1 business day", form Name/Email/Subject/Message + "Send Message" (tidak diisi).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar #F5F4F0; kartu #FFFFFF; teks #111111; abu #6B6B6B / #9A9A9A; border #D4D4D4; aksen #f53003 (hover #d92a02).
- Font: "proxima-soft" (Typekit) + -apple-system, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif. Variabel --font: -apple-system, "SF Pro Text", "Helvetica Neue".
- Transisi tersering: 0,25s ease; 0,18s ease; 0,15s (nav); reveal 0,6s ease.

## §8 Animasi — ringkasan
Keyframes pulse + wl-pulse (opacity 1 → 0,4, 2s infinite) pada dot badge/eyebrow. Scroll reveal .reveal (opacity 0,6s ease, transform 0,6s ease). Tidak ada video atau elemen bergerak yang teramati di screenshot diam; scrolling mengubah konten yang terlihat.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Dot badge hero (pulse 2s infinite, .hero-badge .tag::before) | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Dot eyebrow price-split (wl-pulse 2s infinite, .price-split-eyebrow .dot) | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 3 | Scroll reveal (.reveal opacity 0,6s ease, transform 0,6s ease) | 0,6 detik | ease | Terverifikasi |
| 4 | Transisi hover tersering 0,25s ease (tombol/kartu) | 0,25 detik | ease | Terverifikasi |
| 5 | Transisi cepat 0,15s / 0,18s ease (nav link, tombol) | 0,15–0,18 detik | ease | Terverifikasi |
| 6 | Announcement bar (tanpa animasi terukur; tidak memblokir) | tidak tercatat (tidak ada animasi terukur) | tidak tercatat | Terverifikasi |
| 7 | Area putih kosong pada scroll pertama (konten muncul di scroll berikut) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Slider Before/After ("See the difference") | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Gambar kartu blog abu-abu kosong pending saat capture (single-sampling) | tidak tercatat (status pending sekali sampling) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing; 0 SEEN.
- Gambar: 7 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid kartu 1 kolom HP / 2 kolom 768px / 3 kolom 1024px (replica choice; grid di CSS situs memakai layout kustom). prefers-reduced-motion ada di CSS situs.

## §11 Catatan teknis
- Terminal OK: homepage 36.976 byte; 2 file CSS lokal (app-demo.css 17.354 byte + site.css 25.489 byte, total 42.843 karakter) + CSS Typekit eksternal (tidak didownload).
- Raw: H1 "One app, dedicated to image optimization." (BERBEDA dari browser — build mengikuti browser); 0 `<video>`; 7 `<img>`; 1 `<iframe>` (video-modal, src kosong, judul "How Clearway 275 works") vs 0 di listing; 0 literal "USD".
- Statistik hero (4.9/5, 2,800+, 2.4×) TIDAK ada di HTML mentah (di-render JS / situs berubah antara observasi dan terminal).

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 mentah "One app, dedicated to image optimization." vs H1 browser "Shrink images in bulk. Keep every pixel." — build mengikuti browser (seperti ScreenTune batch 199: situs berubah antara observasi dan terminal).
- Statistik hero tidak ada di HTML mentah — build mengikuti browser.
- 1 `<iframe>` mentah (modal video "How Clearway 275 works", src kosong) vs 0 di listing — tidak dibangun sebagai iframe.
- H2 testimoni listing-only — dibangun sebagai teks biasa + panel catatan; nama testimoni saja, tanpa teks kutipan.
- Jawaban FAQ tidak tercatat — hanya pertanyaan yang dibangun.
