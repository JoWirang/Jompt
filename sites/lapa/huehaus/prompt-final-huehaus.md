# PROMPT FINAL — Ridgeline 54 (#708, Lapa, batch 142)

Replika 1:1 situs Ridgeline 54 (https://ridgeline54.example) — homepage + /pricing dan /contact live; /about, /blog, /careers 404 Framer. Tulis SEMUA copy dari spesifikasi `spesifikasi-huehaus.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Latar krem #f6f1eb; biru #0443b5; kuning #fbb833. Tombol "MENU" biru kanan atas (sticky; hilang saat intro/transisi).
- Intro: overlay krem dengan wordmark "Ridgeline 54" gradien kuning-biru di tengah, memudar ke hero.
- Hero: wordmark "Ridgeline 54" sangat besar (huruf biru, kuning, merah); label "BRANDING & WEB DESIGN STUDIO", "VANCOUVER,CANADA", "HUE,VIETNAM", "WORKING WORLDWIDE"; panel grafik hero berlabel: "Dream Bolder", "Get Cute", motif mata, lingkaran multicolor di hitam — BUKAN video.
- Services: "(01)" H1 "Website" — desain dan development no-code di Framer; "(02)" H1 "Branding" — marquee layanan: "Brand Strategy", "Naming", "Voice Development", "Digital Design", "Brand Identity", "Visual Storytelling", "Campaign", "Packaging" (bangun sebagai baris teks berulang statis; gerakan tidak terverifikasi).
- H2 "You bring the vision. We give it a face, a voice, and a future the world can’t ignore."; tombol "See pricing ↗" (di bawah Website dan di bawah Branding).
- Harga homepage: Website "STARTING @ 4K", "3 - 6 weeks delivery"; Branding "STARTING @ 1.5K", "4 weeks delivery" — tanpa kode mata uang, tulis apa adanya.
- Works: H1 "Good", label "(seriously)", H1 "Works"; tombol "Discover our projects ↗".
  - "Pagoda" (H1) — "WEBSITE DESIGN - BRANDING - GRAPHICS"; panel mock-up: "HÀ NỘI", "The ultimate Vietnam travel handbook.", "PAGODA".
  - "Mosaic" (H1) — "WEBSITE DESIGN - BRANDING - UX/UI"; panel gambar hitam + catatan: gambar Mosaic pending (1872 × 1492) saat observasi.
  - "Maison Annam" (H1) — "COMMING SOON"; panel gedung + grid logo 2 × 2 empat colourway.
  - "Futures + Fringes" (H1) — "COMMING SOON"; panel gedung beton hitam-putih + mock-up: "BRAIN CHAMBER", "IT'S MY FUTURE TORONTO", "ONLOCK", "RISING VR", "BRONZE RADIO", "FHIZOME"; panel "Research" berjudul "Black Leisure: A Regenerative Cultural Temporality".
- "Why Ridgeline 54?": H2 "Look", "10x", "bigger" ("Look 10x bigger"); H2 "Strategic storytelling"; H2 "Transparent pricing"; H2 "Design for conversion" (stat "472% return on investment within just 3 months"); label "ABOUT", "SERVICES", "(03)", "(04)".
- H2 "Have a seat"; H2 "Ready to build something great?".
- Footer: wordmark "Ridgeline 54" sangat besar; teks vertikal "DESIGN BY Ridgeline 54"; "SOCIALS" ("X", "Behance", "Instagram"); "EMAIL" ("hello@ridgeline54.example"); grid "Home", "Studio", "Works", "Pricing", "Store", "Career", "Contact".
- Custom cursor: kotak hitam kecil dengan sudut kuning (CSS cursor kustom).

## SUB-HALAMAN
- pricing.html: H1 "Pricing" (huruf pixel putih di biru), label "(04)"; grafik pixel-step biru; 4 kartu paket (H4): "BRANDING" / "Essential" $1700 ("Logo suite", "Brand colors"); "WEBSITE" / "Landing page" $4000 ("1-3 pages", "Custom illustrations"); "WEBSITE" / "BRANDING" / "Start-up" $5000 ("Brand identity", "5-page website"); "WEBSITE" / "BRANDING" / "Ultimate" $8000 + ("Brand identity", "Multi-page website"); tombol "MENU" putih kanan atas. TIDAK ada H2 di atas. Bagian bawah halaman TIDAK dibangun (tidak teramati) — tambah panel catatan.
- about.html, blog.html, careers.html: 404 Framer — halaman putih polos, TANPA header/footer. H1 "Page not found"; "This page doesn’t exist or has moved."; link "Back to home"; logo Framer hitam kecil di tengah atas (panel berlabel).
- contact.html: H1 "Let's talk" (huruf pixel biru di krem); grafik pixel abstrak biru besar (panel berlabel); tombol "MENU" biru kanan atas; "SOCIALS" ("X", "Behance", "Instagram"); baris "(01) Email us >", "(02) Send us a message >", "(03) Book a call >". TIDAK ada alamat email di atas. Form/footer bawah TIDAK dibangun (tidak teramati) — tambah panel catatan.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Semua foto/mock-up diganti panel berlabel. 9 <video> di HTML mentah TIDAK dibangun sebagai video.
- Harga ditulis apa adanya (tanpa kode mata uang); "COMMING SOON", "VANCOUVER,CANADA", "HUE,VIETNAM" dieja apa adanya sesuai situs.
- JANGAN membangun H1 di halaman 404 selain "Page not found".
- Marquee dibangun statis (gerakan tidak terverifikasi).
- JANGAN mengarang isi menu overlay (tidak dibuka saat observasi).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro/loader (wordmark gradien) | 0 "loader" di HTML mentah; intro wordmark teramati di browser; durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 2 | Hero wordmark scroll-linked (terbelah, berubah warna) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Transisi pixel-block (biru/krem, full-screen) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Headline fade-in huruf demi huruf | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Marquee layanan (Branding) | tidak tercatat; 0 keyframe di CSS | tidak tercatat | BELUM terverifikasi |
| 6 | Grafik hero ("Dream Bolder" / "Get Cute" / mata) | 9 <video> di HTML mentah; bukan video terverifikasi di browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Tombol "MENU" (sticky) | MENU button sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Custom cursor (kotak hitam, sudut kuning) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Gambar Mosaic pending/hitam | gambar Mosaic pending (1872 × 1492) teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline54.example — dicek terminal 28 Nov 2026, homepage 658.620 byte (Framer), CSS eksternal 0 file; CSS inline 6 blok <style> total 230.351 karakter.
- Font: "Bagoss Standard-TRIAL" (Medium/Regular), "Be Vietnam Pro", "Geist Mono", "Inter Display", "Inter", "PP Mondwest Regular".
- Warna token: #f6f1eb (45×), #0443b5 (32×), #fbb833, #1f1f1f, #e6e2dc, #bd0000, #e1223e.
- Durasi & easing: TIDAK ADA — 0 transition, 0 animation, 0 keyframe di CSS inline (animasi Framer bersifat JS-driven).
- Breakpoint: 810px / 1000px / 1440px / 1920px / 2500px. Radius: tidak ada nilai border-radius di CSS inline. Ukuran teks tersering: 24px, 32px, 20px, 16px, 28px, 64px, 100px, 80px, 38px, 56px, 48px, 40px, 270px, 240px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: "Website", "Branding", "Good", "Works" (browser juga melihat "Pagoda", "Mosaic", "Maison Annam", "Futures + Fringes" sebagai H1 — build mengikuti observasi browser, 8 H1).
- 9 <video> di HTML mentah (tidak terlihat sebagai video di browser; TIDAK dibangun sebagai video); 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "A Creative Design Studio that combines visual storytelling with unique ideas to help companies worldwide establish and grow their brands."
- Folder /tmp/huehaus-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
