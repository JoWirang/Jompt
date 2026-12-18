# PROMPT FINAL — Solstice Works 55 (#815, Lapa, batch 163)

Replika 1:1 halaman Palo Alto Networks Cortex "Agentic Endpoint Security" (https://solsticeworks55.example redirect seluruhnya ke paloaltonetworks.com/cortex/agentic-endpoint-security) + 5 sub-halaman, dari laporan inspeksi visual batch 163 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 "Secure the Agentic Endpoint" di KEENAM load. TIDAK ADA harga, video, atau iframe di build (video dibangun sebagai panel berlabel).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks55.example → paloaltonetworks.com/cortex/agentic-endpoint-security — dicek terminal 28 Nov 2026, homepage 477.982 byte (setelah redirect). CSS eksternal (`/etc.clientlibs/.../criticalTopSingle.min.css`) terunduh sebagai halaman HTML lagi (477.982 byte, diawali `<!DOCTYPE HTML>`) — BUKAN file CSS; semua nilai CSS di bawah berasal dari 2 blok &lt;style&gt; inline (259.096 karakter) saja.
- Font: 'Figtree', 'Source Serif 4'.
- Warna token: #141414, #fff, #fa582d, #0c6, #00c0e8, #ffcb06, #5f5f5f, #265bff, #f4f4f2.
- Durasi & easing: is-rotating 3s infinite; slidefromRight 1s ease forwards; slidefromleft 1s ease forwards; spin 2s infinite linear; transitions opacity .2s–.85s, transform .15s–.5s, width 1s, transform 5s linear; easing tersering ease-in-out (28×), ease (23×), ease-out (10×), ease-in (2×). Keyframes animateAiBanner, is-rotating, slidefromRight, slidefromleft, spin.
- Layout & mobile: breakpoint min-width 576/768/992/1200/1400/1600/1920; radius 50%, 5px, 2.25rem; ukuran teks 1rem, .875rem, 1.125rem, 1.5rem; prefers-reduced-motion 2 aturan.
- 5 &lt;video&gt; di HTML mentah (1 Brightcove background `fs_bg_video__fullscreenvideocomp` + 4 video produk autoplay loop muted, poster black-thumb.jpg). 0 iframe; 43 "cookie"; 1 "loader" (referensi loader-icon.svg); 0 "USD". H1 HTML mentah = H1 browser ("Secure the Agentic Endpoint") di keenam load.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih #fff / abu muda #f4f4f2, teks hitam #141414, aksen oranye #fa582d, hijau #0c6, biru #00c0e8 / #265bff, kuning #ffcb06. Font Figtree untuk teks, Source Serif 4 untuk display.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Palo Alto Networks Cortex "Agentic Endpoint Security" page (solsticeworks55.example redirects entirely to paloaltonetworks.com/cortex/agentic-endpoint-security) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Build the Palo Alto page, NOT a standalone Solstice Works 55 site.

HOMEPAGE (index.html):
- Header: Palo Alto Networks return link at top left; logo "CORTEX"; links "Industry Validation", "Products", "Solutions", "Blog", "Resources", "Get In Touch"; search.
- Hero: eyebrow "CORTEX AGENTIC ENDPOINT SECURITY"; H1 "Secure the Agentic Endpoint"; subheads "See everything. Control everything." and "Secure every agentic device."; links/buttons "Watch on demand", "Read the press release", "Request a Demo". Labelled hero image panel (NOT an image): "Image panel — a man with glasses, arms crossed, against a night city skyline with green horizontal-line graphics. No video in the hero itself."
- Acquisition banner: "Palo Alto Networks Completes Acquisition of Solstice Works 55 to Secure the Agentic Endpoint".
- H2 "Defining the Agentic Endpoint": summary — autonomous AI agents have changed the endpoint into a new security boundary; Cortex Agentic Endpoint Security gives visibility into agents, models, MCPs and extensions, risk prioritisation, governance guardrails, and real-time prevention of prompt injection and unsafe AI actions. Labelled main video panel (NOT a video element): "Video panel — main 'Video Player' region under 'Defining the Agentic Endpoint' (Brightcove). Controls observed: play/pause, volume, full-screen, more-controls, time scrubber."
- H2 "Adopt AI tools without compromise".
- H2 "See every agent. Expose every blind spot." (section label "CHALLENGES").
- H2 "Expose the threat. Prioritize the risk." (section label "SOLUTIONS").
- H2 "Frictionless governance and proactive guardrails for the AI era.".
- H2 "Real-time prevention at the speed of autonomous threats.".
- Statistics counters (counting up to the final values in the build): "50000" / "MALICIOUS DOWNLOADS"; "400" / "INFECTED PACKAGES"; "1000" / "NEW CODE REPOSITORIES"; "45% of Fortune 500" / "use our products"; "70%" of MCP servers and browser extensions scanned described as high risk or containing malicious code; "80%" of AI coding tools described as prompt-injectable. Note: "The three counter figures were seen counting up between views (40,754/326/815, then 47,399/379/948, then 50,000/400/1,000)."
- "CUSTOMERS" section: green band with logos "FHLBank", "Jump Trading", "Fireblocks". No testimonial copy.
- H2 "See Cortex® Agentic Endpoint Security in action" (section label "ENGAGE WITH US"): demo-request form with fields "First Name", "Last Name", "Business Email", "Company", "Job Level", "Phone", "Country" and a "Continue" button (static, not filled).
- H2 "Expert resources you can trust" (section label "RESOURCES"): resources carousel pages 1–4 with video series, guide, datasheet, Gartner report, webinar, solution brief, demo, whitepaper, press release, blog and summit items, plus previous/next controls (static).
- Product videos: 4 labelled video panels (NOT video elements): "Video panel — product video 1 (0:10)", "Video panel — product video 2 (0:10)", "Video panel — product video 3 (0:15)", "Video panel — product video 4 (0:06)". Note: "Product videos changed state between loads (playing, paused, 'buffering'); they repeatedly showed 'buffering' with scrubbers at 0 on the later loads."
- Footer: Palo Alto Networks product, observability, company and popular links; social links; "EN", "Privacy", "Trust Center", "Terms of Use", "Documents"; "Copyright © 2026 Palo Alto Networks. All Rights Reserved".
- NO prices, NO video, NO iframe on any page.

SUB-PAGES:
- pricing.html — H1 "Secure the Agentic Endpoint" (same Palo Alto page as the homepage). No pricing content. Note panel: "A video error dialog was present in the page text on the /pricing load ('Video', 'Unable to play media.', 'No video has been loaded', 'Error Code: PLAYER_ERR_NO_SRC', 'Player Element ID: fs_bg_video__fullscreenvideocomp', with 'OK' and 'Close' buttons) but was not visibly overlaying the hero; it is recorded here and not built as a visible dialog."
- about.html — H1 "Secure the Agentic Endpoint". No about content. Two labelled broken-image panels: "Image panel — header image broken (small broken-image icon on an orange square, as observed; 33 × 26 and 16 × 16 pixels)."
- blog.html — H1 "Secure the Agentic Endpoint". No blog listing.
- contact.html — H1 "Secure the Agentic Endpoint". No contact page. Cookie banner visible at the bottom (same banner as careers.html).
- careers.html — H1 "Secure the Agentic Endpoint". No careers content. Cookie banner visible at the bottom.
- Cookie banner (contact.html and careers.html): text "This site uses cookies essential to its operation, for analytics, and for personalized content and ads. By continuing to browse this site, you acknowledge the use of cookies." Link "Privacy statement". Button "Manage My Cookie Settings". "X" close control at the far right.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b163-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Counter naik live | counter naik live 40,754/326/815 → 47,399/379/948 → 50,000/400/1,000 (terverifikasi observasi); interval tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | is-rotating | animation is-rotating 3s infinite ada di CSS | tidak tercatat | terverifikasi |
| 3 | slidefromRight | animation slidefromRight 1s ease forwards ada di CSS | ease | terverifikasi |
| 4 | slidefromleft | animation slidefromleft 1s ease forwards ada di CSS | ease | terverifikasi |
| 5 | Spin | animation spin 2s infinite linear ada di CSS | linear | terverifikasi |
| 6 | Transitions | transitions opacity .2s–.85s, transform .15s–.5s, width 1s, transform 5s linear ada di CSS | ease-in-out | terverifikasi |
| 7 | Video | 1 region "Video Player" di bawah "Defining the Agentic Endpoint" + 4 video produk (0:10/0:10/0:15/0:06) dengan play/pause, volume, full-screen, scrubber; video berubah state playing/paused/"buffering" antar load (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Band logo customer | band hijau kosong di 2 screenshot tengah scroll; logo terlihat setelah scroll lebih jauh (fade-in saat scroll) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar header rusak | 2 gambar header rusak di load /about (33×26, 16×16 px; ikon broken-image kecil di kotak oranye) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Cookie banner | cookie banner terlihat di load /contact + /careers (teks + "Manage My Cookie Settings" + "X") (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 12. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
