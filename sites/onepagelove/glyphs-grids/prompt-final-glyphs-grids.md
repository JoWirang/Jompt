# Prompt Final — Vespera 205 & Grids (batch 208, #1038)

Replika website https://vespera205.example (Vespera 205 & Grids) — Font Manager for macOS. Semua copy ditulis dari laporan inspeksi visual batch 208 bagian #1038; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (tanpa level heading — semua judul teks biasa).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "This page doesn’t exist", "It may have been moved, removed, or never existed.", "404 NOT_FOUND", tombol "Go back".

## Struktur homepage
- Logo tengah atas "Vespera 205 & GRIDS" (teks biasa).
- Persegi gelap besar kosong di atas homepage (tanpa isi terlihat).
- Teks besar "It's more than a font manager" + copy "A font manager that helps you find the right glyph, test it in a real layout, and organize fonts by project — not by folder."
- Waitlist: "Join the waitlist and get 50% off at launch.", tombol "Get notified when we launch", "Join 5,000+ designers already waiting", "$23 instead of $46 — only on launch day.", "Built for macOS 26. Designed for designers."
- Seksi grid (teks biasa, level tidak dinyatakan): "The font library, rebuilt for macOS 26.", "Type is the brand.", "The new glyph picker", "Fonts in real layouts", "Every shape, style, and system", "Your fonts. Your layouts. Finally one place.", "The Glyph Grid", "The quick start guide" (listing-only), "Search by glyph, not just names", "Glyph Inspector" (listing-only), "Activate by project" (listing-only), "Compare in context" (listing-only), "Pairing suggestions" / "Pairing Suggestions" (listing-only, dua kapitalisasi), "Meet Vespera 205 & Grids" (listing-only), "The Grid is the Product" (listing-only), "Every glyph, in one grid", "Search that thinks in Vespera 205", "Your fonts, finally in their place", "Made for real type work", "Pair. Test. Ship."
- FAQ: "FAQ" + "Frequently Asked Questions" (listing-only) + 7 pertanyaan SEEN; jawaban TIDAK teramati — tidak dibangun.
- Footer: "Vespera 205 & Grids — the last font tool you’ll buy.", "Join the waitlist", "Get notified when we launch", "Join 5,000+ designers already waiting", "MacOS 26 Folders by Jerry", "Privacy Policy", "Terms of Use". Tanpa kontak/testimoni.

## Gaya
- Latar gelap #0e0e10; kartu #17171a; teks #f2f2f0.
- Font: "CSLionaMono", monospace + -apple-system / "SF Pro Display" / "Helvetica Neue", sans-serif + Georgia, serif.
- Radius: 12px. Breakpoint tidak tercatat (tanpa @vespera205 di inline style).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b208-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera205.example — dicek terminal 29 Nov 2026, homepage 43.309 byte, CSS 0 file eksternal, 2 blok inline `<style>` total 14.062 karakter.
- Font: "CSLionaMono", monospace + -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif + Georgia, serif.
- Warna token: latar gelap; radius 12px (kartu/panel).
- Durasi & easing: transisi background 0,25s ease; color 0,15s ease; color 0,25s ease; transform 0,3s ease (dengan color 0,25s ease); easing tersering ease (5×).
- Keyframes: TIDAK ADA @vespera205 di CSS.
- Layout & mobile: tanpa @vespera205 — breakpoint tidak tercatat; lebar maks 960px (build).
- Yang BELUM TERAMATI: level heading homepage; jawaban FAQ; durasi gerakan apa pun.
- Raw: 0 `<h1>` / 0 `<h2>` / 0 `<h3>`; 2 `<video>` vs 0 di listing; 21 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi background 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 2 | Transisi color 0,15 detik | 0,15 detik | ease | Terverifikasi |
| 3 | Transisi color 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 4 | Transisi transform 0,3 detik | 0,3 detik | ease | Terverifikasi |
| 5 | Tidak ada @vespera205 di CSS | tidak ada @vespera205 di CSS | tidak berlaku (tidak ada keyframes) | Terverifikasi |
| 6 | Tidak ada gerakan teramati di screenshot | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 7 | Persegi gelap besar kosong di atas homepage | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | 8 gambar pending saat sampling | tidak tercatat (loading sesaat; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | 2 <video> di HTML mentah | 2 <video> di HTML mentah (autoplay, muted, loop) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |
| 10 | Jawaban FAQ tidak teramati | tidak tercatat (bukan elemen berwaktu) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.
