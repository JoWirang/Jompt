# PROMPT FINAL — Kestrel Works West (#822, Lapa, batch 165)

Replika 1:1 homepage Kestrel Works West (https://kestrelworkswest.example) + 5 sub-halaman (semua 404 template yang sama, H1 "404", H2 "Contact"), dari laporan inspeksi visual batch 165 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (7 &lt;video&gt; di HTML mentah tidak teramati di browser — particle field dibangun sebagai latar dot statis + panel berlabel). JANGAN invent label untuk angka "The numbers".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworkswest.example — dicek terminal 28 Nov 2026, homepage 177.129 byte, 1 file CSS 77.291 byte, 0 blok &lt;style&gt; inline.
- Font: "Monument", Monument Fallback, sans-serif (display); "Mono", Mono Fallback, monospace.
- Warna token: latar hitam; particle/dot biru (token hex tidak diekstrak spesifik).
- Durasi & easing: animation css-page-in/out calc(var(--duration)*2)=0.8s cubic-bezier(.19,1,.22,1) both (--duration:0.4 inline di &lt;html&gt;; --ease-snappy cubic-bezier(.19,1,.22,1)); animation marquee 30s linear infinite (direction -1); duration classes 200/300/500 (1× masing-masing). Easing tersering ease (19×), ease-out (4×). Keyframes: blur-fade-left, blur-fade-right, css-page-in, css-page-out, marquee, marquee-with-delay.
- Layout & mobile: breakpoint min-width 48rem, 64rem, 80rem, 96rem; radius .3125rem, .375rem, .4rem, .8rem, 1.6rem, 2.4rem, 4.0798rem; ukuran teks 1.6rem, 1.2rem, 5.4rem, 6.4rem, 9.6rem, 1.4rem, 4rem; prefers-reduced-motion 2 aturan.
- H1 di HTML mentah: 1 — "We are Kestrel Works West", konsisten dengan observasi browser. "Until everything unknown becomes inevitable" TIDAK ada di HTML mentah. 7 &lt;video&gt; di HTML mentah (6 portfolio loop muted/loop/playsinline opacity-0 + 1 hero /videos/blue-fractal-atlantic.mp4 autoplay muted loop playsinline) — tidak teramati di browser, tidak dibangun sebagai video. 47 &lt;img&gt;; 0 iframe; 1 "cookie"; 0 "loader"; 0 "USD". Class marquee dan blur-fade tidak dipakai di homepage (0 hit di HTML mentah).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar hitam, teks putih, particle/dot biru. Font Monument untuk display, Mono untuk label.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Kestrel Works West homepage (kestrelworkswest.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Background: black with a static blue dot field (CSS radial-gradient dots) + note panel: "The background throughout is a moving blue particle/dot field on black; built as a static dot field — 7 <video> elements exist in the raw HTML but no video was observed in the browser."
- Header: logo "Kestrel Works West"; links "HOME", "APPROACH", "TEAM", "PORTFOLIO", "STORIES", "JOBS", "THE EUROPEAN SPINOUT REPORT".
- Hero: H1 "We are Kestrel Works West"; large display text "Into the Unknown". Note panel: "The large hero text was not legible on first load and became readable after scrolling. At the footer scroll position the level-1 heading read 'Until everything unknown becomes inevitable', whereas at the top, and again after reload, it read 'We are Kestrel Works West'."
- What we do (H2 "What we do"): "01Deeptech", "02Early", "03Conviction"; "We back it before the market does."; "We meet it early."; "We commit early and then we commit hard."; labels "SPINOUTS", "FIRST CHECKS", "EUROPEAN DEEPTECH".
- Belief (H2): "We believe the defining companies of the next era will be founded by the scientists, researchers and engineers who have spent their careers pursuing the unknown."
- Portfolio (H2 "Portfolio"): "Inait", "Isar Aerospace", "IQM", "Helsing", "ElevenLabs", "Lilium", "N8n", "GetYourGuide", "Apex", "Infineon", "Celonis", "Twaice", "Neura Robotics", "Volocopter", "Quantum Systems", "Kraken", "DeepL", "N26", "Revolut", "OpenAI".
- The numbers (H2 "The numbers"): figures "30+", "10", "2000", "2013" with NO labels. Note panel: "No label was clearly readable for each figure."
- Founders say it best (H2 "Founders say it best"): six cards — "Jonas", "Michael", "Niklas", "Daniel", "Julian", "Andreas" — each with a note panel "quote text not verified". Carousel dots. Note panel: "At the testimonial section, 3 images were reported pending and appeared as dark-grey blank portrait rectangles."
- How we do this (H2 "How we do this").
- Stories (H2 "Stories"): "Kestrel Works West FOUNDERS PODCAST"; "ISAR AEROSPACE RAISES €150M"; "Kestrel Works West LABS X DEEP TECH"; "EUROPE'S €1.9B BET ON SOVEREIGNTY".
- Contact (H2 "Contact") + footer: "LET'S TALK", "Contact", "REACH OUT TO THE TEAM", "FOLLOW US", "LinkedIn", "ADDRESS", "Rosenthaler Str. 13, 10119 Berlin, Germany", "©2026 Kestrel Works West", "LP LOGIN", "IMPRINT", "SFDR", "PRIVACY".
- Cookie banner (all pages, bottom right): heading "We value your privacy"; text "This site uses cookies to improve your browsing experience, analyze site traffic, and show personalized content."; buttons "REJECT ALL" and "ACCEPT ALL".

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — identical 404 template):
- Title "Page not found". H1 "404". H2 "Contact". Text "Page not found", button "BACK TO HOMEPAGE". Same header, blue particle background, footer "Contact" section and cookie banner. No prices, video or iframe.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b165-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Page transition in/out | animation css-page-in/out calc(var(--duration)*2)=0.8s cubic-bezier(.19,1,.22,1) both ada di CSS (--duration:0.4 inline di &lt;html&gt;) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 2 | Marquee | animation marquee 30s linear infinite ada di CSS; class tidak dipakai di homepage (0 "marquee" di HTML mentah) | linear | terverifikasi |
| 3 | Blur-fade keyframes | @kestrelworkswest blur-fade-left/right ada di CSS; tidak dipakai di homepage (0 "blur-fade" di HTML mentah) | tidak tercatat | terverifikasi |
| 4 | Hero headline + particle field | berubah saat load/scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Hero black on first load | hero hitam pekat saat load pertama, hanya header terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | "Contact" heading blur transition | blur saat transisi masuk (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Testimonial carousel | carousel dots teramati (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Testimonial images pending | 3 gambar pending, kotak abu-abu gelap kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Video di HTML mentah | 7 <video> di HTML mentah (6 portfolio loop + 1 hero blue-fractal autoplay muted loop); tidak teramati di browser | tidak tercatat | terverifikasi |
| 10 | H1 footer-position variant | "Until everything unknown becomes inevitable" terbaca di posisi footer, "We are Kestrel Works West" di atas dan setelah reload; tidak ada di HTML mentah (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 8. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
