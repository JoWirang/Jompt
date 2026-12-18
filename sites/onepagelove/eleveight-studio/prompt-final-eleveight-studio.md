# Prompt Final — Folio System 40 (batch 218, #1090)

Replika website https://foliosystem40.example (Folio System 40 — Web Design & Development). Semua copy ditulis dari laporan inspeksi visual batch 218 bagian #1090; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero + benefits + sectors + approach + afterwords + pricing + founder + FAQ + portfolio + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (teks besar "404" teks biasa + "Oops, seems like the page you were looking for couldn't be found." + tombol "Back home").

## Struktur homepage
- Header: logo "Folio System 40" + tombol "Let's talk" dan "Pricing".
- H1 listing-only "Shaping websites for immersive digital brands." — teks biasa + panel catatan (index H1 count 0); H2 "We design, build & ship websites that shape the future of your business."; karusel portfolio (Bezi, Ideogram, Visual Electric + panah).
- H2 "Benefits"; "Fast turnaround", "Tailored design", "Scalable solutions", "Fixed price"; statistik "52+" / "Finalized projects", "94%" / "Conversion rate improvement", "14+" / "Years of experience".
- H2 "Sectors"; "AI", "SaaS", "eCommerce", "Fintech", "Automotive", "Real Estate", "Consulting"; H2 "Approach"; langkah "Collaborative review", "Make it pop", "Iterate", "Ready to take off".
- H2 "Afterwords"; "5.0", "7 reviews"; nama testimoni SAJA: Chris Muccioli, Liam Lacey, Koncepted, Faisal Younus, Tony Vincent, Mohsi Khan, Inara Rubene (panel "quote text not verified").
- H2 "Pricing"; "Landing Page" "$10K+", "Full Website" "$20K+", "Retainer" "$8K" "/mo".
- H2 "The founder"; "Fabian Albert"; "FRAMER EXPERT", "Hire on Contra", "PRO", "Hire through Framer"; "Hire on Framer" listing-only (teks biasa); "Officialy vetted by Framer as aPro ExpertandEnterprise Partner." listing-only (ejaan/spasi apa adanya, teks biasa); "Trusted by 50,000+ creative agencies & high growth tech companies." listing-only (teks biasa); "BUILDING WEBSITES THAT NOT ONLY LOOK GREAT BUT ALSO DELIVER MEASURABLE RESULTS." listing-only (teks biasa).
- "FAQ" teks biasa; jawaban terpotong → "Answer not recorded".
- 17 item portfolio (panel berlabel): Bezi, Ideogram, Visual Electric, AI glasses website concept, Warp.dev, VR website concept, Candid, Trnd AI, Town.com, Pillar, Deluxe Detailing, tinyPod, Opal, Metakey, Outlined, Folio System 40, Framer agency website concept.
- Footer: marquee "Let's work together" di pita hijau-limau; "Let's work together" teks biasa; "hello@foliosystem40.example"; "Brought to you by" listing-only; "Visit" listing-only; "© 2026 Folio System 40. All rights reserved"; TANPA alamat/telepon.

## Gaya
- Latar putih; teks gelap; pita footer hijau-limau.
- Font: Albert Sans.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b218-base` tepat 1× di style.css.
- H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://foliosystem40.example — dicek terminal 29 Nov 2026, homepage 742.559 byte, TIDAK ADA CSS eksternal; inline `<style>` 217.334 karakter (situs Framer).
- Font: Albert Sans / Albert Sans Variable, Apfel Grotezk, Inter, Safiro Medium, Satoshi.
- Warna token: latar putih; teks gelap; pita footer hijau-limau.
- Durasi & easing: 0 @foliosystem40; tanpa animation shorthand; transisi color .4s cubic-bezier(.44,0,.56,1) (dan varian text-decoration); easing cubic-bezier(.44,0,.56,1) 4×, ease 1×; "marquee" 0 di CSS (JS-driven).
- Layout & mobile: breakpoint 810px / 1200px; position:fixed 3×; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi marquee "Let's work together"; durasi count-up statistik; durasi karusel portfolio; durasi reveal saat scroll; durasi pengacakan digit 404.
- Raw: 3 H1 identik (duplikasi Framer, sama dengan H1 listing); 19 H2 (sesuai daftar H2 browser); 0 `<video>`; 0 `<iframe>`; 74 `<img>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi color .4s cubic-bezier(.44,0,.56,1) | 0,4 detik | cubic-bezier(.44,0,.56,1) | Terverifikasi |
| 2 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 3 | Tanpa @foliosystem40 di CSS | tidak ada @foliosystem40 di CSS | tidak ada @foliosystem40 di CSS | Terverifikasi |
| 4 | position:fixed 3× | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Marquee "Let's work together" (gerakan teramati, durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Count-up statistik 52+/94%/14+ (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Karusel portfolio horizontal (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Reveal saat scroll (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Digit 404 teracak antar screenshot (durasi tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 10/20.
