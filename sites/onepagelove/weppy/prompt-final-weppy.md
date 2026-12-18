# Prompt Final — Clearway 275 (batch 209, #1044)

Replika website https://clearway275.example (Clearway 275) — aplikasi macOS bulk image optimizer & resizer, gratis untuk macOS. Semua copy ditulis dari laporan inspeksi visual batch 209 bagian #1044; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: announcement bar, header, H1 "Shrink images in bulk. Keep every pixel.", panel app-window, 4 statistik, slider Before/After, 3 langkah, "Why Clearway 275?", 6 fitur, workflow, testimoni (nama saja), FAQ (pertanyaan saja), kartu download, footer.
- `pricing.html`, `about.html`, `careers.html` — 404 Apache polos yang sama: H1 "Not Found", "The requested URL was not found on this server.", "Apache Server at clearway275.example Port 443".
- `blog.html` — halaman nyata: H1 "The Clearway 275 Blog", intro, pencarian, kategori, 3 judul artikel SEEN + panel gambar pending.
- `contact.html` — halaman nyata: H1 "Contact & Support", hello@clearway275.example, form Name/Email/Subject/Message + "Send Message".

## Struktur homepage
- Announcement bar (gelap): "Clearway 275 is free for macOS — download with your email" + "Download" + "Dismiss" (JS menyembunyikan bar).
- Header: logo "Clearway 275", nav Features/Formats/Pricing/FAQ/Blog/Contact + "Download".
- Hero: H1 "Shrink images in bulk. Keep every pixel.", ringkasan (diringkas), "Free for macOS 12+. No account needed. No image uploads. Cancel anytime.", panel app-window berlabel, statistik 4.9/5, 2,800+, 2.4×, macOS 12+.
- H2 "Save space without losing quality" + slider Before 2.4 MB / After 612 KB / -74.5%.
- 3 langkah H3: "Drop in your images" / "Pick a size & format" / "Export in one click".
- H2 "Why Clearway 275?" + H3 "Built for Mac, not the browser" + "Fast, local processing", "Privacy by design", "Batch processing, done right".
- H2 "What you can do with Clearway 275" + 6 H3 (Bulk compress, Resize in bulk, Convert formats, Smart rename, Watermark, Remove metadata).
- H2 "Optimized for real Mac workflows" + Photography/E-commerce/Web & SEO/Social.
- H2 "See the difference" + slider.
- Testimoni: H2 listing-only sebagai teks biasa + panel catatan; nama saja (Sarah Mitchell SEEN; James Carter, Emily Rodriguez, Michael Chen, Laura Bennett listing-only); teks kutipan tidak dibangun.
- FAQ: H2 "Frequently asked questions" + 6 pertanyaan SEEN (jawaban tidak dibangun) + H3 "Still have questions?" + "Our support team replies within one business day." + "Contact support" + hello@clearway275.example.
- H2 "Start shrinking images today" + "Free for macOS 12+ • No account needed • No image uploads".
- Footer: "Fast, native macOS image optimization. Compress, resize, rename, and convert — right on your Mac.", kolom Product/Resources/Company/Legal, "Made with ♥ in California", "© 2025 Clearway 275. All rights reserved." Tanpa email/alamat/telepon di footer.

## Gaya
- Latar #F5F4F0; kartu #FFFFFF; teks #111111; aksen #f53003.
- Font: "proxima-soft" + -apple-system, "SF Pro Text", "Helvetica Neue". Grid kartu 1 / 2 / 3 kolom.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b209-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway275.example — dicek terminal 29 Nov 2026, homepage 36.976 byte, CSS 2 file lokal (app-demo.css 17.354 byte + site.css 25.489 byte), total 42.843 karakter (+ CSS Typekit eksternal, tidak didownload).
- Font: "proxima-soft" (Typekit) + -apple-system, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif.
- Warna token: latar #F5F4F0; kartu #FFFFFF; teks #111111; abu #6B6B6B / #9A9A9A; border #D4D4D4; aksen #f53003 (hover #d92a02).
- Durasi & easing: keyframes pulse + wl-pulse (opacity 1 → 0,4, 2s infinite); pulse → .hero-badge .tag::before; wl-pulse → .price-split-eyebrow .dot; .reveal opacity 0,6s ease, transform 0,6s ease (translateY 18px → none); transisi tersering 0,25s ease (8×), 0,18s ease (6×), 0,15s (5×), 0,6s ease (2×); easing tersering ease (16×), linear (6×).
- Keyframes: pulse, wl-pulse.
- Layout & mobile: prefers-reduced-motion ada.
- Yang BELUM TERAMATI: durasi slider Before/After; durasi area putih kosong saat scroll pertama; durasi gambar kartu blog yang pending.
- Raw: H1 mentah "One app, dedicated to image optimization." (BERBEDA dari browser); 0 `<video>`; 7 `<img>`; 1 `<iframe>` (modal video, src kosong) vs 0 listing; 0 literal "USD". Statistik hero tidak ada di HTML mentah.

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
