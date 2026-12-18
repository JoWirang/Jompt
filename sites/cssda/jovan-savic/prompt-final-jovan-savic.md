# Prompt Final — Meridian Studio Prime (batch 228, #1138)

Situs: https://meridianstudioprime.example (redirect ke https://meridianstudioprime.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: latar gelap, hero tengah; logo "UX" + "Meridian Studio Prime" (H3); nav Home/Work/Playground/Notes + hello@meridianstudioprime.example + "Schedule a Call"; pil "Available for new projects"; H1 "Hi, I'm Meridian Studio Prime" / "Product Designer for Founders"; foto portrait + logo klien (Helpjuice, Embroker, JobPixel, Softr, Copper, Cargomatic).
- H2 "I'm not your typical designer.", "Work", "Services", "Why work with me", "Testimonials" (nama saja), "The designer who will say it like it is.", "Case Studies", "My design process" (01–04), "Building something complex? Let's chat.", "I have a few things I'm good at." (skill listing-only), "What I've helped founders achieve" (8+ tahun, 40+ proyek, 5.0, 40+ klien), "What founders say".
- Footer: hello@meridianstudioprime.example, "Belgrade, Serbia", "© 2025 Meridian Studio Prime. All rights reserved.", pil toggle tema (tidak diklik).
- /blog REAL ("Notes"): H1 "Notes", filter 8, 3 artikel baris pertama, baris kedua kosong (4 gambar pending). /pricing, /about, /contact, /careers 404 (H1 "404"). Video 0, iframe 0. Tanpa harga/produk.

## Struktur halaman
- `index.html` — homepage (hero + typical + Work + Services + Why + Testimonials + Case Studies + process + CTA + skills + achieve + founders say + footer).
- `blog.html` — REAL "Notes" (H1 + filter + 3 artikel + baris kedua kosong).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — 404 (H1 "404").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Header fixed 64px: logo "UX" + "Meridian Studio Prime" (H3); nav Home/Work/Playground/Notes + hello@meridianstudioprime.example + "Schedule a Call".
- Hero: pil "Available for new projects"; H1 "Hi, I'm Meridian Studio Prime" / "Product Designer for Founders"; sub-copy ringkasan; tombol "Schedule a Call" + "See My Work"; foto portrait + logo klien.
- H2 "I'm not your typical designer." + ringkasan; H2 "Work" + 3 H3; H2 "Services" + ringkasan (tanpa harga); H2 "Why work with me" + "No BS"/"No endless revisions"/"No templates"/"No hand-holding".
- H2 "Testimonials" + H3 nama Emanuel Marques/Cody Eason/Danilo Ilic/Danylo Korostil (nama saja); H2 "The designer who will say it like it is."; H2 "Case Studies" + 3 H3 + "View Case Study"/"All case studies".
- H2 "My design process" + H3 01–04 + label Discovery Call/Free Audit/Design/Ship it + "Book a free call"; H2 "Building something complex? Let's chat."; H2 "I have a few things I'm good at." + 9 H3 skill (listing-only).
- H2 "What I've helped founders achieve" + statistik 8+/40+/5.0/40+/5/5; H3 "What founders say" + H3 "Emanuel Marques" (instans kedua SEEN).
- Footer: "Meridian Studio Prime", "Product Designer for Founders", "© 2025 Meridian Studio Prime. All rights reserved.", hello@meridianstudioprime.example, "Belgrade, Serbia", tautan sosial.
- Gambar: 1 sempat pending (192 × 108, Work), lalu 0 pending.

## Sub-halaman
- /pricing, /about, /contact, /careers: 404 — H1 "404" + "Page not found :(" + "The requested page could not be found."; header+footer standar. Tab title "Meridian Studio Prime | Product & UX Designer".
- /blog: REAL — H1 "Notes"; "Design, business and life lessons."; filter All Notes/Design/Design Tools/Process/Business/Creativity/Podcast/Figma; artikel "The Psychology of Pricing: Why $47 Beats $50", "Designing for the Edge Cases: When Your UI Breaks", "What I Learned from Analyzing 1,000+ Landing Pages"; baris kedua gelap/kosong (4 gambar pending). Tab title "Notes | Meridian Studio Prime".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 7 `<img>`.
- Animasi terukur (terminal): uxh-rise 1.1s cubic-bezier(.16,1,.3,1); uxh-fade 1.8s ease; uxh-drift 30s ease-in-out infinite alternate; m-fade-up 700ms; m-sweep 1100ms cubic-bezier(.4,0,.2,1); tm-belt 42s linear infinite; ctabounce1 400ms ease-in-out; loader .m-load ADA; transisi .2s/.3s, opacity 250ms ease.

## Warna dan tipografi (terukur dari terminal)
- Font: Poppins, Inter, "Geist Mono".
- Warna: latar #040405/#0b0c0e/#111113; teks #efeeec; biru #0088FF/#0079D6.
- `prefers-reduced-motion: reduce` ADA di CSS (9 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi uxh-rise (1.1s cubic-bezier(.16,1,.3,1) both) | 1,1 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 2 | Animasi uxh-fade (1.8s ease both) | 1,8 detik | ease | Terverifikasi |
| 3 | Animasi uxh-drift (30s ease-in-out infinite alternate) | 30 detik | ease-in-out | Terverifikasi |
| 4 | Animasi m-fade-up (700ms cubic-bezier(.16,1,.3,1)) | 0,7 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 5 | Animasi m-sweep (1100ms cubic-bezier(.4,0,.2,1) both) | 1,1 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 6 | Animasi tm-belt (42s linear infinite) | 42 detik | linear | Terverifikasi |
| 7 | Animasi ctabounce1 (400ms ease-in-out forwards) | 0,4 detik | ease-in-out | Terverifikasi |
| 8 | Loader ADA di HTML mentah (.m-load) | tidak tercatat | tidak tercatat | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 10 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudioprime.example (redirect ke https://meridianstudioprime.example) — dicek terminal 29 Nov 2026, homepage 84.721 byte, CSS: 4 file (hero.css 39.540 + icons.css 19.676 + main.css 85.246 + system.css 17.724 karakter), total 162.156 karakter.
- Font: Poppins, Inter, "Geist Mono".
- Warna token: latar #040405/#0b0c0e/#111113/#141517; teks #efeeec; biru #0088FF/#0079D6/#0062B0; hijau #00DD66.
- Durasi & easing: uxh-rise 1.1s cubic-bezier(.16,1,.3,1) both; uxh-fade 1.8s ease both; uxh-drift 30s ease-in-out infinite alternate; uxh-sharpen 1.3s cubic-bezier(.65,0,.35,1) .35s both; m-fade 250ms ease backwards / 600ms ease 900ms both; m-fade-up 700ms cubic-bezier(.16,1,.3,1); m-fade-down 500ms; m-rise 850ms; m-sweep 1100ms cubic-bezier(.4,0,.2,1) both; m-portrait 1100ms; rv-rise .8s cubic-bezier(.16,1,.3,1) backwards; tm-belt 42s linear infinite; ctabounce1 400ms ease-in-out forwards; transisi .2s (8×), .3s (6×), opacity 250ms ease (5×); easing tersering ease (60×), ease-in-out (25×).
- Layout & mobile: header fixed 64px z-index 999; breakpoint max-width 361/481/600/760/768/800/1000/1100px; `prefers-reduced-motion` ADA (9 aturan).
- Raw: H1 ×1 ("Clear UX for Complex Products" — BERBEDA dari listing browser); H2 ×7 (teks berbeda dari listing); H3 ×2; 0 `<video>`; 0 `<iframe>`; 7 `<img>`; title mentah "Meridian Studio Prime | Product & UX Designer".
- Yang BELUM TERAMATI: durasi efek scroll-reveal browser (blur lalu tajam — tidak ada nilai di CSS untuk efek itu); durasi pasangan keyframes gradient-animation (keyframes ada, tidak ditemukan di animation shorthand).

## Catatan dan perbedaan
- **Raw vs browser — heading:** H1 mentah "Clear UX for Complex Products" BERBEDA dari H1 listing "Hi, I'm Meridian Studio Prime"/"Product Designer for Founders"; H2 mentah juga berbeda — build memakai heading sesuai listing browser; menunggu Moy.
- **Tab title:** homepage + 404 "Meridian Studio Prime | Product & UX Designer"; /blog "Notes | Meridian Studio Prime".
- **Redirect:** ke www. di semua halaman.
