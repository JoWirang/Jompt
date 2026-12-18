# Spesifikasi — Meridian Studio Prime (batch 228, #1138)

Situs: https://meridianstudioprime.example (redirect ke https://meridianstudioprime.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar gelap, hero tengah; logo kotak putih "UX" + kata "Meridian Studio Prime" (H3); nav "Home", "Work", "Playground", "Notes" + hello@meridianstudioprime.example + tombol pil biru "Schedule a Call"; pil "Available for new projects"; H1 dua baris "Hi, I'm Meridian Studio Prime" / "Product Designer for Founders"; tombol "Schedule a Call" + "See My Work"; foto portrait + logo klien Helpjuice, Embroker, JobPixel, Softr, Copper, Cargomatic.
- H2 "I'm not your typical designer."; H2 "Work" (H3 "From an idea to a real product" / "From a messy product to a usable one" / "From a redesign to a modern product"); H2 "Services"; H2 "Why work with me" ("No BS", "No endless revisions", "No templates", "No hand-holding"); H2 "Testimonials" (nama: Emanuel Marques, Cody Eason, Danilo Ilic, Danylo Korostil); H2 "The designer who will say it like it is."; H2 "Case Studies" (H3 "Redesigning a customer feedback tool" / "SaaS to Manage Your Team" / "Redesigning a 4,000-Employee System"); H2 "My design process" (H3 "01"/"02"/"03"/"04" + label "Discovery Call"/"Free Audit"/"Design"/"Ship it"); H2 "Building something complex? Let's chat."; H2 "I have a few things I'm good at." (H3 skill 9 item, listing-only); H2 "What I've helped founders achieve" (statistik "8+ Years of experience", "40+ Projects shipped", "5.0 Average rating", "40+ Happy clients", "5/5"); H3 "What founders say" + H3 "Emanuel Marques" (instans kedua, SEEN; 3 nama lain listing-only di posisi itu).
- Footer: email hello@meridianstudioprime.example ("Copy hello@meridianstudioprime.example"); lokasi "Belgrade, Serbia"; TIDAK ADA telepon/alamat; "© 2025 Meridian Studio Prime. All rights reserved."; pil toggle tema biru kanan bawah (tidak diklik).
- /blog REAL (title "Notes | Meridian Studio Prime"): H1 "Notes"; sub "Design, business and life lessons."; filter All Notes/Design/Design Tools/Process/Business/Creativity/Podcast/Figma; 3 artikel baris pertama; baris kedua gelap/kosong (4 gambar pending).
- /pricing, /about, /contact, /careers: 404 (H1 "404" + "Page not found :(" + "The requested page could not be found."; header+footer standar saja).
- Redirect ke www. di semua halaman. Tab title: homepage + 404 "Meridian Studio Prime | Product & UX Designer"; /blog "Notes | Meridian Studio Prime".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. 1 gambar homepage sempat pending (192 × 108, area Work), lalu 0 pending.
- TIDAK ADA produk, harga, atau testimoni teks (nama saja).

## §2 Struktur halaman
- `index.html` — homepage (hero + typical + Work + Services + Why + Testimonials + Case Studies + process + CTA + skills + achieve + founders say + footer).
- `blog.html` — REAL "Notes" (H1 + filter + 3 artikel + baris kedua kosong).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — 404 (H1 "404").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Header (fixed, 64px): logo kotak putih "UX" + "Meridian Studio Prime" (H3) kiri atas; nav "Home", "Work", "Playground", "Notes", hello@meridianstudioprime.example + ikon copy, tombol pil biru "Schedule a Call".
- Hero: pil "Available for new projects"; H1 "Hi, I'm Meridian Studio Prime" / "Product Designer for Founders" (dua baris); sub-copy (ringkasan: desainer yang membantu founders mengubah ide menjadi produk nyata yang bisa dipakai, bukan sekadar membuat tampilan bagus); tombol "Schedule a Call" + "See My Work"; foto portrait + logo klien Helpjuice/Embroker/JobPixel/Softr/Copper/Cargomatic; titik-titik abu-abu kecil di sekitar hero.
- "I'm not your typical designer." (H2): ringkasan — founders butuh desainer yang memahami bisnis dan pengguna, bukan hanya visual.
- "Work" (H2): 3 kartu H3 "From an idea to a real product" / "From a messy product to a usable one" / "From a redesign to a modern product".
- "Services" (H2): ringkasan — mempekerjakan desainer dan developer terpisah itu lambat dan mahal; satu desainer bisa menangani seluruh produk. Kartu Services dan studi kasus TIDAK membawa harga.
- "Why work with me" (H2): ringkasan — komunikasi langsung dan jujur; tanpa template, tanpa revisi tanpa akhir, tanpa hand-holding; "No BS", "No endless revisions", "No templates", "No hand-holding".
- "Testimonials" (H2): H3 nama Emanuel Marques, Cody Eason, Danilo Ilic, Danylo Korostil (nama saja + panel "quote text not verified").
- "The designer who will say it like it is." (H2).
- "Case Studies" (H2): H3 "Redesigning a customer feedback tool" / "SaaS to Manage Your Team" / "Redesigning a 4,000-Employee System"; "View Case Study"; "All case studies".
- "My design process" (H2): H3 "01"/"02"/"03"/"04" + label "Discovery Call"/"Free Audit"/"Design"/"Ship it"; "Book a free call"; ringkasan proses — discovery call + audit gratis, lalu desain, lalu shipping.
- "Building something complex? Let's chat." (H2) + "Book a free call".
- "I have a few things I'm good at." (H2): H3 skill "Web Design", "UX/UI Design", "Design Systems", "Prototype", "Landing Page", "Product Design", "UX Research", "UX Audit", "Design Support" — listing-only (PageDown melompati daftar ini; tidak ada screenshot yang menunjukkan item-item ini dengan jelas).
- "What I've helped founders achieve" (H2): "8+ Years of experience", "40+ Projects shipped", "5.0 Average rating", "40+ Happy clients", "5/5".
- "What founders say" (H3) + H3 "Emanuel Marques" (instans kedua, SEEN; 3 nama lain listing-only di posisi itu).
- Footer: "Meridian Studio Prime", "Product Designer for Founders", "© 2025 Meridian Studio Prime. All rights reserved.", email hello@meridianstudioprime.example, "Belgrade, Serbia"; tautan Home/Work/Playground/Notes/LinkedIn/X/Dribbble/Instagram/YouTube; pil toggle tema biru kanan bawah (tidak diklik).
- Gambar: 1 sempat pending di load pertama (192 × 108, area Work), lalu 0 pending, 0 unavailable.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: 404 — H1 "404"; "Page not found :("; "The requested page could not be found."; hanya header dan footer standar yang ditampilkan. Tab title "Meridian Studio Prime | Product & UX Designer".
- /blog: REAL — title "Notes | Meridian Studio Prime"; H1 "Notes"; sub-copy "Design, business and life lessons."; filter "All Notes", "Design", "Design Tools", "Process", "Business", "Creativity", "Podcast", "Figma"; artikel baris pertama "The Psychology of Pricing: Why $47 Beats $50", "Designing for the Edge Cases: When Your UI Breaks", "What I Learned from Analyzing 1,000+ Landing Pages"; baris kedua kartu gelap/kosong (4 gambar pending saat sampling).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 7 `<img>`.
- Animasi terukur (terminal): uxh-rise 1.1s cubic-bezier(.16,1,.3,1) both; uxh-fade 1.8s ease both; uxh-drift 30s ease-in-out infinite alternate; uxh-sharpen 1.3s cubic-bezier(.65,0,.35,1) .35s both; uxh-focus-out 1.3s cubic-bezier(.65,0,.35,1) .35s both; m-fade 250ms ease backwards / 600ms ease 900ms both; m-fade-up 700ms cubic-bezier(.16,1,.3,1); m-fade-down 500ms cubic-bezier(.16,1,.3,1); m-rise 850ms cubic-bezier(.16,1,.3,1); m-sweep 1100ms cubic-bezier(.4,0,.2,1) both; m-portrait 1100ms cubic-bezier(.16,1,.3,1) both; rv-rise .8s cubic-bezier(.16,1,.3,1) backwards; tm-belt 42s linear infinite; ctabounce1 400ms ease-in-out forwards; ux-pen var(--t) cubic-bezier(.5,.05,.3,1) var(--d) forwards.
- Transisi: .2s (8×), .3s (6×), opacity 250ms ease (5×).
- Loader ADA di HTML mentah (.m-load, .m-load-header, .m-load-switch).
- Gerakan teramati (browser): efek scroll-reveal — paragraf di bawah "Will they..." dan kutipan testimoni sempat tampak blur lalu tajam di tampilan berikutnya; durasi tidak diukur.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Poppins, Inter, "Geist Mono".
- Warna: latar gelap #040405 / #0b0c0e / #111113 / #141517; teks #efeeec; biru #0088FF / #0079D6 / #0062B0; hijau #00DD66.
- `prefers-reduced-motion: reduce` ADA di CSS (9 aturan).
- Breakpoint: max-width 361/481/600/760/768/800/1000/1100px.

## §7 Animasi — ringkasan
- Keyframes: 63 (ctabounce1, gradient-animation, ic-apart-a/b, ic-beat, ic-blink, ic-draw, ic-drive, ic-drop, ic-fade, ic-flag, ic-flap, ic-flip, ic-hit, ic-hop, ic-key, ic-key-in, ic-lid, ic-lid-lift, ic-link-a/b, ic-look, ic-nudge-x/y, ic-open, ic-pin, ic-pop, ic-ring, ic-rise, ic-scan, ic-shackle, ic-shift, ic-slide-l/r, ic-spin, ic-spin-in, ic-swap-a/b, ic-sweep, ic-sweep-in, ic-swing, ic-tip, ic-tip-c, ic-turn, ic-type, ic-unlock, ic-wave, ic-zap, m-fade, m-fade-down, m-fade-up, m-portrait, m-rise, m-sweep, rv-rise, tm-belt, ux-pen, ux-pen-h, uxh-drift, uxh-fade, uxh-focus-out, uxh-rise, uxh-sharpen).
- Deklarasi animation (utama): uxh-rise 1.1s cubic-bezier(.16,1,.3,1) both; uxh-fade 1.8s ease both; uxh-drift 30s ease-in-out infinite alternate; uxh-sharpen 1.3s cubic-bezier(.65,0,.35,1) .35s both; m-fade-up 700ms cubic-bezier(.16,1,.3,1); m-sweep 1100ms cubic-bezier(.4,0,.2,1) both; m-portrait 1100ms cubic-bezier(.16,1,.3,1) both; rv-rise .8s cubic-bezier(.16,1,.3,1) backwards; tm-belt 42s linear infinite; ctabounce1 400ms ease-in-out forwards.
- Variabel: --m-dur 700ms; --m-ease cubic-bezier(.16,1,.3,1); --m-line 850ms; --rv-ease cubic-bezier(.16,1,.3,1); --ic-out cubic-bezier(.2,.7,.2,1); --ic-ease cubic-bezier(.2,.9,.25,1.15).
- Loader: ADA (.m-load).
- Header: position:fixed (header 64px, z-index 999).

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 7 `<img>`.

## §10 Testimoni
- Nama pemberi testimoni SAJA: Emanuel Marques, Cody Eason, Danilo Ilic, Danylo Korostil (carousel Testimonials) + Emanuel Marques (instans kedua di "What founders say"). Teks testimoni TIDAK dikutip — quote text not verified.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — Services dan kartu studi kasus tidak membawa harga; /pricing sendiri adalah 404. Judul artikel blog "The Psychology of Pricing: Why $47 Beats $50" memuat "$47"/"$50" sebagai judul artikel, bukan harga produk.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 84.721 byte; H1 ×1; H2 ×7; H3 ×2 — TETAPI teks heading mentah BERBEDA dari listing browser: H1 mentah "Clear UX for Complex Products" (bukan "Hi, I'm Meridian Studio Prime" / "Product Designer for Founders"); H2 mentah "You can relax now", "Choosing a designer can be difficult", "Focusing on the goal", "I design products that are obvious to the people using them.", "I find the trade-offs that last between users, business and engineering.", "Case studies", "Building something complex?" (bukan "I'm not your typical designer.", "Work", "Services", "Why work with me", "Testimonials", "Case Studies", "My design process"); H3 mentah "Meridian Studio Prime" dan "What happens next". Build memakai heading sesuai listing browser; menunggu verifikasi Moy. 0 `<video>`; 0 `<iframe>`; 7 `<img>`; title mentah "Meridian Studio Prime | Product & UX Designer" (cocok dengan tab title browser).
- **Tab title:** homepage + 404 "Meridian Studio Prime | Product & UX Designer"; /blog "Notes | Meridian Studio Prime".
- **Redirect:** ke www. di semua halaman.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
