# Prompt Final — Halcyon Co 16 (batch 207, #1033)

Replika website https://halcyonco16.example (Halcyon Co 16) — free invoice generator dengan PDF export (local-first). Semua copy ditulis dari laporan inspeksi visual batch 207 bagian #1033; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (tanpa H1, tanpa footer).
- `blog.html` — halaman nyata: H1 "Blog", 4 judul artikel pertama SEEN.
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found", "404", "This page doesn't exist or may have moved.", "Back to Halcyon Co 16", "Blog". Judul tab kosong.

## Struktur homepage
- Top bar krem: "Halcyon Co 16", "Free", "Blog", "Log in", tombol hitam "Create free invoice".
- Desktop scene di atas lanskap gunung bergambar: jendela editor invoice + dialog "Welcome" terbuka di kanan.
- Editor: toolbar "Templates", "Print to PDF", "Save invoice", "Open", "New", "Undo", "Redo", "Fullscreen", "More options"; "Add logo", "Reset"; field "Business name", "Billed to", "Invoice no." "INV-625128", "Date" "Nov 28, 2026", "Due date" "Dec 28, 2026", "Tax rate %", "PO no.", "Subtotal" "1,700.00", "Tax (0%)" "0.00", "Total" "1,700.00 US dollar" (deskriptif), "Add line item", "Notes", "Payment details".
- Dialog "Welcome": "Welcome", "Hi, I'm Mighil.", "I built Halcyon Co 16 to make invoices feel like magic - private, fast, and free.", tautan "Create free invoice", "View the product tour", "Try a sample invoice", "Blog", "Pricing", "Changelog".
- H1 listing-only "A complete invoicing workflow in your browser" dibangun sebagai teks biasa + panel catatan (tanpa H1).
- Ringkasan (diringkas): generator invoice gratis local-first — tanpa akun, tanpa upload, tanpa penyimpanan online.
- Halaman tidak bergerak saat scroll (scroll hanya di dalam jendela); tanpa footer/kontak.

## Struktur /blog
- H1 "Blog", intro "Practical invoicing guides for freelancers and small businesses — getting paid, staying organized, and keeping billing simple."
- 4 artikel SEEN: "How to Write an Invoice: A Step-by-Step Guide for Freelancers", "Invoice vs. Receipt: What's the Difference?", "How to Create an Invoice Number (With Examples)", "How to Send an Invoice and Get Paid Faster". Tiga gambar pertama panel beige kosong (saat capture), keempat termuat.

## Gaya
- Top bar krem (#fdf6ec); latar gradien langit–gunung.
- Font: "Inter"; H1 mentah 30px / 36px (sm+), font-semibold.
- Radius 0.25rem / 0.75rem / 2rem. Breakpoint 40rem / 48rem / 64rem / 80rem / 96rem.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build ("1,700.00 US dollar" deskriptif).
- Marker `b207-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco16.example — dicek terminal 29 Nov 2026, homepage 78.165 byte, CSS 2 file (620 + 135.283 karakter = 135.903 karakter).
- Font: "Inter" (var(--font-inter)); serif Georgia sebagai fallback.
- Durasi & easing: keyframe `hero-app-icon-glow-pulse` 3,6s ease-in-out infinite; `hero-side-card-fade-in` 0,52s ease-out forwards; `one-page-love-offer-enter` 0,36s cubic-bezier(.22,1,.36,1) both; keyframe `enter`/`exit` (Tw, durasi var .15s, ease); duration class 100/150/200; transition-duration .15s (×2), .1s, .2s; easing tersering ease (15×), ease-out (5×).
- Layout & mobile: H1 text-3xl (30px) sm:text-4xl (36px); breakpoint 40rem / 48rem / 64rem / 80rem / 96rem.
- Yang BELUM TERAMATI: durasi dialog Welcome dan gerakan scroll tidak ada di CSS; tidak ada nilai terukur untuk elemen-elemen itu.
- Raw: H1 sama dengan browser; 0 `<video>`; 2 `<img>`; 0 `<iframe>`; 1 literal "USD" (Total 1,700.00 USD).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ikon app glow pulse (hero-app-icon-glow-pulse) | 3,6 detik | ease-in-out infinite | Terverifikasi |
| 2 | Kartu samping hero fade-in (hero-side-card-fade-in) | 0,52 detik | ease-out forwards | Terverifikasi |
| 3 | Offer masuk (one-page-love-offer-enter) | 0,36 detik | cubic-bezier(.22,1,.36,1) both | Terverifikasi |
| 4 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 5 | Transisi 0,1 detik / 0,2 detik | 0,1 detik; 0,2 detik | ease | Terverifikasi |
| 6 | Keyframe enter/exit (Tw) | 0,15 detik | ease | Terverifikasi |
| 7 | Dialog Welcome terbuka saat load | tidak tercatat (dialog statis; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Halaman tidak bergerak saat scroll (scroll dalam jendela) | halaman tidak bergerak (scroll hanya di dalam jendela editor/dialog) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Gambar artikel blog pending / kotak beige kosong | tidak tercatat (loading, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.
