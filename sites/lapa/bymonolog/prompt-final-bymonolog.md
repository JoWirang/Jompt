# PROMPT FINAL — Halcyon Co Press (#711, Lapa, batch 143)

Replika 1:1 situs Halcyon Co Press / MONOLOG (https://halcyoncopress.example) — homepage + 5 sub-halaman (/pricing, /blog, /careers 404 hitam identik; /about panel samping; /contact H1 + panel abu-abu kosong). Tulis SEMUA copy dari spesifikasi `spesifikasi-bymonolog.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky: logo "MONOLOG"; nav "About", "Services", "Process", "Work", "FAQ", "Contact"; "Book a call".
- Hero: H1 "Websites and identities that reflect your ambition". Teks hero ringkasan (bukan verbatim): studio brand dan web design untuk founder B2B, dari Hanoi dan Melbourne, ditutup "No shortcuts. No templates."
- Kartu hasil klien mengambang: "7x" / "Pipeline growth"; "2.5x" / "Revenue in year one"; "5x" / "Revenue in year one"; "4.5x" / "Signups in 3 months"; "18x" / "Website traffic"; "40%" / "Shorter sales cycle"; masing-masing tombol "SEE HOW THEY WON".
- "Brands we've helped": "O", "SUPERSOLID", "MAMMOTH MURALS", "HISS", "SLIK", "SHORTCUT", "YOUTHLAB", "CROSS C…" (terpotong, nama lengkap tidak terbaca — catat di panel catatan).
- Testimoni: counter "01/02" dan "02/02"; nama "Tanya Yuen", "Co-founder, Supersolid"; "Jonathon Shannon", "Founder, OH"; "Johnny Hyde", "Founder, Mammoth Murals". ISI kutipan TIDAK tercatat — ganti panel catatan "quote text not verified".
- H2 "Great B2B founders deserve a brand as good as their product."
- H2 "We close That gap."
- "Our best work, your next advantage." (H2): kartu "01" / "OH"; "02" / "Supersolid"; "03" / "Mammoth Murals"; "04" / "HISS"; "05" / "SLIK"; "06" / "Shortscut"; label "Website Design", "Visual Identity", "Brand Strategy", "Website Development", "3D Development", "Website Strategy"; "View All Stories".
- "What we do" (H2): "Brand Strategy", "Visual Identity", "Website Strategy", "Website Design", "Website Development", "3D Development" ("3D Development" highlighted putih).
- Proses: H2 "PROJECT PROCESS", display "PROJECT JOURNEY"; "01" / "Shape the strategy" / "1–2 WEEKS"; "02" / "Design the identity" / "3–5 WEEKS"; "03" / "Build the website" / "5–8 WEEKS"; "TOTAL TIMELINE" / "10–15 WEEKS".
- FAQ: H2 "Here's what you need to know"; 5 pertanyaan persis sesuai spesifikasi; jawaban TIDAK dibangun (tidak dibuka di observasi).
- Harga di area FAQ: "Starting at $20k US dollar"; "Most founders invest between $25k–$50k".
- CTA akhir: H2 "READY TO BUILD SOMETHING WORTH TALKING ABOUT?"; display "LET'S BUILD AN" / "EXPERIENCE" / "THAT MOVES" / "PEOPLE"; "Tell us your story".
- Footer: "LET'S WORK TOGETHER"; "hello@halcyoncopress.example"; "Hanoi" / "Melbourne"; nav "Home", "About", "Services", "Work", "Process", "FAQ", "Contact"; "Socials" — "LinkedIn", "Instagram", "X", "Facebook"; "Ask AI" — "ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"; "Hanoi Time" / "08:57:00 AM" / "Saturday Nov 28 2026 GMT+07" (snapshot observasi); "Back to top"; "©2026 MONOLOG Studio"; "『Refuse to be underestimated. 』".

## SUB-HALAMAN
- pricing.html, blog.html, careers.html: 404 hitam identik. TANPA header/navigasi/footer. Ikon dokumen/"!" putih, H1 "Page Not Found", teks persis: "The page you are looking for doesn't exist or has been moved".
- about.html: homepage diredupkan di kiri, panel "About" di kanan. TIDAK ADA H1. Teks panel: "About the studio", "EST 2022", "BASED IN MELBOURNE AND HANOI", "listen", "create". Teks pembuka panel ringkasan (bukan verbatim): Huy memulai MONOLOG karena founder B2B terhambat brand dan website yang lemah; pendekatan studio terhadap cerita founder dan menutup jarak antara siapa founder dan bagaimana dunia melihatnya. Foto pria diganti panel berlabel dengan kata "create".
- contact.html: H1 "Next steps start with a call." Header tampak. Teks intro ringkasan (bukan verbatim): percakapan 30 menit untuk mendengar cerita dan tujuan founder, tanpa kewajiban dan tanpa sales pitch. Panel abu-abu besar KOSONG di bawah intro — jangan dibangun sebagai form/kalender/tombol.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 9 <video> di HTML mentah TIDAK dibangun sebagai video.
- Mata uang: literal "USD" di situs ditulis deskriptif "US dollar" di build; "$25k–$50k" apa adanya.
- JANGAN membangun H1 di /about (tidak punya H1 live).
- JANGAN mengarang testimoni atau jawaban FAQ. Panel catatan "quote text not verified" untuk testimoni.
- Logo "CROSS C…" dibangun apa adanya (terpotong) + panel catatan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (reveal baris demi baris) | transition transform .65s / .9s ada di CSS | cubic-bezier(.16,1,.35,1); var(--animation-expo-out) cubic-bezier(.2,1,.36,1) | terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Grain overlay | animation .5s steps(6,end) infinite grain-animation ada di CSS | steps(6,end) | terverifikasi |
| 4 | Kartu Work (stacking/slide saat scroll) | transition transform .65s ada di CSS | cubic-bezier(.16,1,.35,1) | terverifikasi |
| 5 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol/hover | transition color .25s, background-color .25s; hover .2s ada di CSS | ease | terverifikasi |
| 7 | Video (raw HTML) | 9 <video> di HTML mentah (loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Testimonial carousel | tidak tercatat (tidak ada durasi carousel di CSS; tidak terlihat bergerak sendiri) | tidak tercatat | BELUM terverifikasi |
| 9 | Cookie/modal | tidak tercatat (tidak ada cookie dialog) | tidak tercatat | BELUM terverifikasi |
| 10 | Jam live Hanoi (footer) | tidak tercatat (jam bergerak, durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 11 | FAQ accordion | transition grid-template-rows .6s ada di CSS | cubic-bezier(.625,.05,0,1) | terverifikasi |
| 12 | Panel About (slide-in) | transition clip-path .45s, transform .45s ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncopress.example — dicek terminal 28 Nov 2026, homepage 228.067 byte, CSS 5 file, total 135.523 karakter.
- Font: Khteka (display, woff2 a7d6036fed16b25d.woff2 500 dan 4aaaddf20a888a84.woff2 700) + Animo + Suisse Mono.
- Warna token: #1c1c1c, #eaf9fb, #fafaf9, #e8e8e3, #080807, #181715, #fcfcfc.
- Durasi & easing: hover .2s ease; transition color .25s, background-color .25s; transform .35s / .45s / .65s / .9s cubic-bezier(.16,1,.35,1); clip-path .45s cubic-bezier(.16,1,.3,1), opacity .2s; grid-template-rows .6s cubic-bezier(.625,.05,0,1); active .35s cubic-bezier(.48,1.68,.64,1); grain-animation .5s steps(6,end) infinite.
- Easing tersering: ease (12×), cubic-bezier(.16,1,.35,1) (11×), cubic-bezier(.16,1,.3,1) (5×).
- Keyframes: grain-animation saja. Breakpoint (min-width): 30rem, 48rem, 62rem, 90rem, 120rem. Radius tersering: .15rem, 3000px. prefers-reduced-motion: 1 aturan.
- H1 di HTML mentah: "Websites and identities that reflect your ambition" (class hero_home_heading text-style-display, max-width 12ch, line-height .78) — SAMA dengan observasi browser.
- 9 elemen <video> di HTML mentah (loop, muted, playsinline — work reels .webm/.mp4) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah.
- Meta description: "We build brand identities and websites for ambitious B2B companies whose presence hasn't caught up to their reputation. Trusted by Vinamilk, Shortscut, OH Architecture."
- Folder /tmp/bymonolog-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
