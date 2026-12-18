# Prompt Final — Beacon Labs 68 (batch 216, #1077)

Replika website https://beaconlabs68.example (Beacon Labs 68 — AI Creative Director). Semua copy ditulis dari laporan inspeksi visual batch 216 bagian #1077; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero hitam, marquee "COMING SOON", galeri 36 panel berlabel (3 kolom), TANPA footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman Firebase 404 yang sama (H2 "404" + H1 "Page Not Found" + H3 "Why am I seeing this?").

## Struktur homepage
- Skip link "SKIP TO GALLERY" (listing-only).
- Header fixed: "Beacon Labs 68" + "AI / CREATIVE / DIRECTOR" (bertumpuk).
- Label sisi fixed: "AI WORKS" / "IMMERSIVE" / "AR" / "LOGOS" / "ARCH"; "INFO & CONTACT"; "CONTACT" / "MAIL" / "LINKEDIN".
- "AI PRODUCT DESIGNER & STRATEGIST"; "IMMERSIVE EXPERIENCE DESIGNER".
- SATU H1 "Beacon Labs 68" — TANPA H2/H3 di mana pun.
- "2026" (fixed, kiri bawah); "100%" (loading, kanan bawah setelah reload).
- Marquee "COMING SOON COMING SOON" (listing-only); "CLOSE" (listing-only, teks biasa).
- Galeri 36 panel berlabel (deskripsi alt listing-only) dalam 3 kolom staggered, parallax saat scroll.
- TANPA footer. Tanpa email, alamat, telepon, produk, harga, testimoni.

## Gaya
- Latar hitam #0a0a0a; teks #e8e5df; surface #141414; dim #808080.
- Font: "Canela", serif (display); "Futura PT", sans-serif (body). Label dasar 11px.
- Galeri 3 kolom desktop, 2 kolom ≤1024px, 1 kolom ≤768px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b216-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs68.example — dicek terminal 29 Nov 2026, homepage 4.708 byte, CSS 1 file (css/styles.css, 16.288 karakter).
- Font: "Canela", serif; "Futura PT", sans-serif.
- Durasi & easing: csb-marq 3.5s linear infinite (paused); transisi tersering opacity .4s ease; filter 2s cubic-bezier(.25,.8,.25,1); transform .45s cubic-bezier(.23,1,.32,1); easing tersering ease (13×).
- Layout & mobile: header + label sisi + loading bar position:fixed; H1 Title Case di HTML mentah, uppercase via CSS text-transform; breakpoint max-width 1024px / 768px; tidak ada `prefers-reduced-motion`.
- Yang BELUM TERAMATI: durasi loading bar; durasi tampil galeri.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD". "100%" ada di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee "COMING SOON" (csb-marq 3.5s linear infinite, paused) | 3,5 detik | linear | Terverifikasi |
| 2 | Transisi tersering (opacity .4s ease) | 0,4 detik | ease | Terverifikasi |
| 3 | Filter 2s cubic-bezier(.25,.8,.25,1) | 2 detik | cubic-bezier(.25,.8,.25,1) | Terverifikasi |
| 4 | Transform .45s cubic-bezier(.23,1,.32,1) | 0,45 detik | cubic-bezier(.23,1,.32,1) | Terverifikasi |
| 5 | Header + label sisi fixed (position:fixed .hdr, terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Loading bar .l-bar (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Parallax galeri saat scroll (scroll-driven) | scroll-driven | tidak dinyatakan | Terverifikasi |
| 9 | Bagian atas hitam kosong saat load pertama (0 gambar ter-decode) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Galeri 36 gambar × 9 (tanpa durasi tampil) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 13/20.
