# PROMPT FINAL — Bramble Labs 83 (#812, Lapa, batch 163)

Replika 1:1 homepage Bramble Labs 83 (https://bramblelabs83.example) + 5 sub-halaman, dari laporan inspeksi visual batch 163 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TIDAK ADA H1/H2 di mana pun pada homepage; kelima sub-halaman semuanya 404 polos "Page not found". TIDAK ADA harga, statistik, testimoni, cookie banner, video, atau iframe.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs83.example — dicek terminal 28 Nov 2026, homepage 1.044.016 byte, 1 file CSS 89.531 byte (Webflow) + 3 blok &lt;style&gt; inline (2.585 karakter).
- Font: "PP Mondwest", "Arimo".
- Warna token: #000, #fff, #ddd, #222, #333, #12110d, #fafafa, #d4415b, #ea384c, #3898ec, #0082f3.
- Durasi & easing: animation .8s linear infinite spin; transitions all .3s, all .6s cubic-bezier(.86, 0, .07, 1), opacity .8s cubic-bezier(.25, .46, .45, .94); easing tersering cubic-bezier(.455, .03, .515, .955) (13×), cubic-bezier(.215, .61, .355, 1) (6×), cubic-bezier(.25, .46, .45, .94) (3×). Keyframes spin saja. GSAP tlPreloader: logo fill 4s power1.inOut, logo scale 1.8s power1.in, preloader fade-out 1s power1.in, hero-bg fade 1s power1.out, hero-footer lines 0.4s power1.out stagger 0.1; durasi timeline GSAP lain tidak dipetakan per timeline (0.2–4s, 16s, 3s, 2s, 1.5s, 1.3s, 0.9s, 0.8s, 0.6s, 0.5s, 0.4s, 0.3s, 0.2s, 0) — jangan diatribusikan.
- Layout & mobile: container max-width 940px; breakpoint Webflow 991/767/479; radius tidak tercatat di CSS; ukuran teks tidak tercatat di CSS; prefers-reduced-motion 0 aturan.
- 0 &lt;video&gt;, 0 iframe, 0 "cookie", 40 "loader" (kode GSAP preloader: `.preloader`, `tlPreloader`), 0 "USD". 0 H1 di HTML mentah (konsisten dengan observasi browser).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar hitam #000, teks putih #fff, aksen pink #d4415b / #ea384c, garis grid biru tipis. Font PP Mondwest untuk display, Arimo untuk teks.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Bramble Labs 83 homepage (bramblelabs83.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. NO &lt;h1&gt; or &lt;h2&gt; anywhere on the homepage.

HOMEPAGE (index.html):
- Loading splash: a black full-screen overlay reading "LOADING" that fades out after 1s (GSAP preloader timing: logo fill 4s, logo scale 1.8s, preloader fade-out 1s).
- Hero: black background, large pink ornamental wordmark display text "MOTHER SAUCE" over a labelled panel for the metallic butterfly-like image: "Image panel — metallic butterfly-like image (labelled, no image asset used)". Top right "CONNECT".
- Display text (NOT headings): "MOTHER SAUCE", "A Creative Agency & Production House", "For those who seek to reconnect to The Source".
- Navigation panel: links "CONNECT", "ABOUT", "WORK", "IG / BE / LN"; it collapses to "+" and "CONNECT" at the end (both states shown statically).
- Intro: "We believe that art & artists are foundational and integral to the success of any creative or strategic process." Summary paragraph: art and artists are presented as foundational to any creative or strategic process; the agency is backed by nearly two decades of combined founder experience across digital/film, photo and video production, brand strategy, creative direction and experiential execution. The intro lines fade in from grey to white on scroll.
- Long black transition with a thin vertical blue line before the work grid.
- Work grid: black grid with thin blue lines, instruction "DRAG TO EXPLORE" (horizontal scrolling in the build). Exactly 16 work names, each shown ONCE: "OUIE", "TOPICALS", "BEAUTY OF JOSEON - SEPHORA", "THE NEXT WAVE", "TATCHA", "SPOTIFY", "KAYALI", "HENNESSY", "JULIETTE GROUP", "ICE STUDIOS", "BEAUTY OF JOSEON - DAY DEW", "AMIKA: X ELLIS IN BROOKLYN", "BEAUTY OF JOSEON - BUSY GIRL", "BEAUTY OF JOSEON - BUSY GIRL IRL ACTIVATION", "AMIKA SMOOTH OVER", "BUCI NYFW SS '25". Visible tiles: Spotify tile "Find personalized Mixes for every moment.", a purple "KAYALI" tile, a black-and-white portrait, a woman with a white horse (labelled panels). Many grid cells are empty black cells (part of the design).
- Long, almost empty black stretch between the work grid and the footer.
- Footer: large glowing outline wordmark "MOTHER SAUCE"; "DROP A LINE — hello@bramblelabs83.example"; "BACK TO TOP"; "ALL RIGHTS RESERVED (C) Bramble Labs 83 2025"; "site by ē𝔩๏ȳ̶̮̰̈́b".
- NO cookie banner, NO prices, NO statistics, NO testimonials, NO video, NO iframe on any page.

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — all identical plain 404s):
- White plain page. H1 "Page not found"; no H2s. Text: "The page you requested could not be found." Link "Go to Homepage". No navigation, footer, cookie banner, price, image, video or iframe.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b163-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Preloader LOADING | GSAP tlPreloader: logo fill 4s, logo scale 1.8s, preloader fade-out 1s | power1.inOut / power1.in | terverifikasi |
| 2 | Hero fade-in | GSAP hero-bg fade 1s (opacity 0→1, scale 0.93→1) | power1.out | terverifikasi |
| 3 | Hero footer lines | GSAP 0.4s, stagger 0.1 | power1.out | terverifikasi |
| 4 | Intro text fade | teks intro fade-in baris demi baris abu-abu→putih saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Work grid horizontal shift | grid bergeser horizontal saat scroll vertikal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Spin | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 7 | Transitions | transition all .3s; all .6s cubic-bezier(.86, 0, .07, 1); opacity .8s cubic-bezier(.25, .46, .45, .94) ada di CSS | cubic-bezier(.86, 0, .07, 1) / cubic-bezier(.25, .46, .45, .94) | terverifikasi |
| 8 | Gambar work grid | 3–4 gambar decoded per langkah scroll; 1 pending lalu 0 pending/0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | 0 gambar decoded, 0 pending, 0 unavailable di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Menu/nav toggle | timeline tlMenuOpen/tlLogoToggle ada di JS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 13. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
