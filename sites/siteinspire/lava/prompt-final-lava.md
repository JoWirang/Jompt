# PROMPT FINAL — Harbor Craft 34 (#885, SiteInspire, batch 177)

Replika 1:1 homepage Harbor Craft 34 (https://harborcraft34.example) + 5 sub-halaman (/pricing, /blog, /careers 404; /about → /studio/ dan /contact → /studio/#contact — halaman Studio yang sama), dari laporan inspeksi visual batch 177 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni yang dibangun (pernyataan bergaya testimoni tanpa atribusi tidak dikutip).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft34.example — dicek terminal 28 Nov 2026, homepage 43.150 byte (HTTP 200), CSS 1 file, total 57.650 karakter.
- Font: ManukaBold ("Manuka-Bold"), UntitledSans (UntitledSans-Regular/Medium/Bold.woff2).
- Warna token: #fff, #050505, #ff2b00, #000000, #ffffff, #ff6f00, #ffe5dd, #ef3e36, #f5f5f5, #d9d9d9, #a6a6a6, #737373, #232323, #2b2b2b, #3f3f3f.
- Durasi & easing: loadingSpan 3s infinite (loading display, font-size 30vw, Manuka-Bold); inViewSpan .5s (letters, paused); rainbow-bg-color 1.5s infinite linear; rainbow-bg-move 10.8s linear infinite alternate; transitions opacity .15s/.5s/2s, transform .1s/.15s/.5s/.8s/1s ease-in-out, border .25s, fill 1s, filter .5s, height 1s; easing tersering ease-in-out (×15), linear (×13).
- Keyframes: loadingSpan, inViewSpan, rainbow-bg-color, rainbow-bg-move, marquee.
- Layout & mobile: breakpoint 728/1024/1500px; radius 10000px (pill); font-size 18/34/29/14px; H1 font-size 5.5vw (7.25vw/7.5vw di media queries); .payoff 1.1em.
- H1 mentah: 2; 2 &lt;video&gt;; 1 &lt;iframe&gt; (GTM noscript — tracking, bukan konten); 3 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam dominan (#050505) dengan teks putih; aksen oranye-merah #ff2b00; font "Manuka-Bold" untuk display dan "Untitled Sans" untuk body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Harbor Craft 34 homepage (harborcraft34.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Harbor Craft 34 - Strategy, Design & Technology"):
- Header: logo "Harbor Craft 34" + nav "WORK", "STUDIO", "PROGRESS", "Get in touch".
- Top bar: H1 "living brands - bespoke tooling - campaigns".
- Hero: H1 "Transforming brands into living entities" + "Scroll" indicator + note panel that both homepage H1s were visible and the homepage has NO H2s at all.
- "Our work, our pride" (section label) + link "See all work" + 2 work tiles with H3s and tags: Koninklijke Horeca Nederland (Brand Strategy, Digital Experience, Visual Identity, Motion — black empty area at one scroll position, built as a black panel); Museumvereniging (same 4 tags).
- "From brief to breakthrough" (section label) + "Harbor Craft 34’s unique proposition" + link "Start your project" + note panel that one unattributed testimonial-style statement appeared here — its text is NOT quoted and NOT built.
- Client marquee (15 names, in order): Koninklijke Horeca Nederland, Museumvereniging, KRIB, HEADLINES, NEMO Kennislink, Victorie, KRO-NCRV, NUDUS, Smeerboel Festival, LEVS, Phoenix, Techniek Nederland, House of Rubber, EKKO, SPRING Festival + note panel that the marquee had moved horizontally between screenshots (duration not measured).
- "The latest from Harbor Craft 34" (section label) + link "See all articles" + 3 articles with H3s and dates: The Harbor Craft 34 Guide to Brand Archetypes (28.11.25); We make brands that live (24.09.25); Why we build our own CMS — and what it means for you (12.09.25) + note panel that the three article cards showed large black empty areas above their titles.
- "Want the Harbor Craft 34 newsletter in your inbox?" (section label) + "Subscribe for a monthly dose of creativity and brand growth." + "Subscribe" button.
- Footer: "Let’s turn your brand into a living entity" + "Get in touch" button; hello@harborcraft34.example; Prinsengracht 769, 1017 JZ Amsterdam; +31 (0)20 261 21 41; VAT NL8552.44.242.B01 · KvK 62392534; socials Instagram, LinkedIn, Facebook, Vimeo, Behance; legal links Privacy, Terms of Use, Cookies, Cookie Settings.

SUB-PAGES:
- pricing.html (title "Page not found - Harbor Craft 34") — 404. Header + display-heading "404 PAGE NOT FOUND" (styled text, NOT an H1) + note panel that its heading level was NOT distinguished in the report, and that the /pricing top showed only a large outlined "LOADING" display (letters shifted between observations) with the 404 text never rendering in the top view (the 404 classification comes from the tab title; the 404 text is built here because /pricing is the same "Page not found - Harbor Craft 34" 404 page type as /blog and /careers) + LOADING panel + footer.
- blog.html / careers.html (title "Page not found - Harbor Craft 34") — 404s. Header + display-heading "404 PAGE NOT FOUND" (styled text, NOT an H1) + note panel that its heading level was NOT distinguished in the report (large white text with a coloured chromatic-aberration/glitch effect on a black background) + footer. NO LOADING panel on these two pages.
- about.html (title "Studio - Harbor Craft 34") — H1 "TOO MANY BRANDS BLEND IN. LET’S BREATHE LIFE INTO YOURS." + labels "Hello, we are Harbor Craft 34", "Who we are", "What we do", "What you can expect", "What we believe", "Get in touch" + "Join the team" with emails "hello@harborcraft34.example", "hello@harborcraft34.example", "hello@harborcraft34.example" + note panel about the one pending image (952 × 998 px, photograph of a person holding a phone visible) + footer.
- contact.html (title "Studio - Harbor Craft 34") — the SAME Studio page (H1 "TOO MANY BRANDS BLEND IN. LET’S BREATHE LIFE INTO YOURS.") + the same labels + note panel that /contact redirects to /studio/#contact and the #contact anchor did not change the visible top + footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b177-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loading display (loadingSpan) | 3s infinite (terukur di CSS, .loadingSpan) | tidak tercatat | terverifikasi |
| 2 | Rainbow background color | 1.5s infinite linear (terukur di CSS, .rainbow-bg-color) | linear infinite (terukur di CSS) | terverifikasi |
| 3 | Rainbow background move | 10.8s linear infinite alternate (terukur di CSS, .rainbow-bg-move) | linear infinite alternate (terukur di CSS) | terverifikasi |
| 4 | In-view span letters | .5s (terukur di CSS, .inViewSpan) | tidak tercatat | terverifikasi |
| 5 | Transisi opacity | .15s/.5s/2s (terukur di CSS) | tidak tercatat | terverifikasi |
| 6 | Transisi transform | .1s/.15s/.5s/.8s/1s (terukur di CSS) | ease-in-out (terukur di CSS) | terverifikasi |
| 7 | Transisi border / fill / filter / height | .25s/1s/.5s/1s (terukur di CSS) | tidak tercatat | terverifikasi |
| 8 | Client marquee bergerak | bergerak (terverifikasi observasi) | durasi tidak diketahui (tidak tercatat) | terverifikasi |
| 9 | 2 &lt;video&gt; di HTML mentah | 2 &lt;video&gt; di HTML mentah (terukur terminal; 0 di browser) | tidak tercatat | terverifikasi |
| 10 | 3 &lt;img&gt; di HTML mentah | 3 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11. H1 counts: 2/0/1/0/1/0 (index/pricing/about/blog/contact/careers).
