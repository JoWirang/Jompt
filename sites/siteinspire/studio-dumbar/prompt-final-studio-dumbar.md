# PROMPT FINAL — Camber Design 41 (#883, SiteInspire, batch 177)

Replika 1:1 homepage Camber Design 41 (https://camberdesign41.example) + 5 sub-halaman (/pricing, /blog, /careers 404 berupa browser error page; /about dan /contact live), dari laporan inspeksi visual batch 177 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada H1 di situs ini. Tidak ada harga di situs ini. Tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesign41.example — dicek terminal 28 Nov 2026, homepage 35.385 byte (HTTP 200), CSS 1 file, total 258.866 karakter.
- Font: "Graphik", "Haas", "HaasDisplay" (font-family di CSS; tidak ada @camberdesign41-face di main.css).
- Warna token: #ffffff, #000000, #767676, #ff3000, #151515, #f8ce46, #d3d3d1.
- Durasi & easing: keyframes letter_total_s / letter_total_d — 18s linear infinite (.animation-panel .sd-animation); transisi opacity/transform 0.2s/0.3s cubic-bezier(0,0,0,1) dengan delay stagger 0.05s–0.45s; background-color 1000ms; opacity 0.5s linear; 200ms linear; easing tersering cubic-bezier(0,0,0,1) (×236).
- Layout & mobile: breakpoint min-width 64em, 768px, 1024px, 480px, 1240px; inline &lt;style&gt; 385 karakter: .project position fixed !important, width 100vw, height 100%, flex center; radius: tidak ada border-radius di CSS.
- H1 mentah: 0; H2 mentah: 0; 14 &lt;video&gt;; 0 &lt;iframe&gt;; 0 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks hitam; font "Graphik"/"Haas"; header sticky; reel fullscreen dengan slide hitam dan slide berwarna.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Camber Design 41 homepage (camberdesign41.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Camber Design 41 - Home"):
- Header: logo "Camber Design 41" + "*DEPT." + nav "Work", "Services", "About", "Jobs", "Contact" (sticky).
- No H1 and no H2 anywhere on this page + note panel stating so and that the visible homepage consists almost entirely of a full-screen, scroll-driven work reel with no visible introductory copy, button, price, statistic or testimonial.
- Reel of 14 slides in first-load order, each a labelled panel with the project name and its visual description: MTV VMAs 2022 (black slide); Modyfi (black slide); MSI 24/League of Legends (black slide); Feyenoord (black slide); OpenAI (rendered — pixelated blue/green with a white square and "DevDay"; the pixelated background shifted between scroll steps); NN North Sea Jazz Festival (black slide); Instagram (rendered — white, large gradient Instagram logo); Google Sans Flex (rendered — dark red, large sliced/glitched colourful letterforms); PostNL (rendered — orange, white "postnl" logo with a crown, inside an oval outline); NextStep 22 (black slide); Entropy (rendered — plain green-teal gradient, no central image); Utah Jazz (rendered — dark, large metallic "50" with a basketball and a "J" mark; the "50" changed angle/orientation and the "J" mark appeared between scroll steps); DEMO 2025 (rendered — dusk street photograph, building with a large pink/orange/white LED screen); INTO (rendered — solid magenta/pink, no central image) + note panel that the reel order above is the first-load order (after reload the order was shuffled — "OpenAI" first), that each ~0.7-screen scroll advanced the reel crossfading/sliding to the next project, that no footer was reached (after "INTO" the reel looped back to "Modyfi"), and that the six black slides are unrendered/blank visual content in this browser (whether each is a dark video that did not paint could not be confirmed).

SUB-PAGES:
- pricing.html / blog.html / careers.html (title "Camber Design 41") — browser error pages. Header + browser-error panel ("this URL returned a browser error page (no site-branded 404 page was shown)") + note panel that the browser-internal error wording is not reproduced here as site content + "Back to homepage" link. Do NOT invent a branded 404.
- about.html (title "Camber Design 41 - About") — no H1 + note panel stating so + H2 "Curious and driven" + H3 "We're curious and driven" + summary paragraph ("We're a team of individual characters who work together on brands, identities, campaigns and digital products.") + H3s Creative, Strategic, Innovative, Collaborative, Diverse, Curious, Open + H3 "Our work" + H3 "What we believe" + H3 "Design is about making a statement" + H3 "Our roots" + H3 "Meet the team" + "Liza Enebeis · Tom Dorresteijn" + H3 "Work with us" + "We are always happy to meet new people." + "Give us a call — +31 10 448 22 22 — hello@camberdesign41.example" + footer links "Privacy", "Cookies".
- contact.html (title "Camber Design 41 - Contact") — no H1 or H2 + note panel stating the whole top is a contact directory + H3 "New Business" (Wouter — +31 (0)6 4347 21 26 — hello@camberdesign41.example) + H3 "Press" (Liza — +31 (0)6 4488 40 48 — hello@camberdesign41.example) + H3 "Jobs" (hello@camberdesign41.example) + H3 "Interns" (hello@camberdesign41.example) + hello@camberdesign41.example + H3 "Locations" (Delftseplein 27N, 3013 AA Rotterdam, The Netherlands; +31 10 448 22 22; Chamber of Commerce 27239483 · VAT NL8044.91.550.B.01) + socials Instagram, LinkedIn, Facebook, X + footer links "Privacy", "Cookies".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b177-base" exactly once in style.css. No preview images. No H1 anywhere in the build.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Reel scroll-driven (crossfade/slide per scroll step, label changes) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | letter_total_s / letter_total_d (S/D letter animation panel) | 18s linear infinite (terukur di CSS, .animation-panel .sd-animation) | linear infinite (terukur di CSS) | terverifikasi |
| 3 | Transisi opacity/transform (staggered) | 0.2s/0.3s (terukur di CSS) | cubic-bezier(0,0,0,1) (terukur di CSS) | terverifikasi |
| 4 | Transisi background-color | 1000ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 5 | Transisi opacity | 0.5s (terukur di CSS) | linear (terukur di CSS) | terverifikasi |
| 6 | 14 &lt;video&gt; di HTML mentah | 14 &lt;video&gt; di HTML mentah (terukur terminal; 0 di struktur browser) | tidak tercatat | terverifikasi |
| 7 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | Header fixed (tetap di atas saat scroll) | header position fixed, tetap di atas sepanjang scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Urutan reel teracak setelah reload | urutan reel berubah setelah reload (“OpenAI” pertama; terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | 6 slide hitam persisten (tidak pernah render) | 6 slide hitam persisten di semua view browser (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
