# PROMPT FINAL — Halcyon Co 68 (#861, SiteInspire, batch 173)

Replika 1:1 homepage Halcyon Co 68 (https://halcyonco68.example) + 5 sub-halaman (/pricing, /blog, /careers 404 template sama; /about H1 link logo kosong; /contact H1 "Now we’re talking"), dari laporan inspeksi visual batch 173 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco68.example — dicek terminal 28 Nov 2026, homepage 345.265 byte, CSS 1 file, total 223.404 karakter.
- Font: Univers LT Std (body), SFMono-Regular / Menlo / Monaco / Consolas (monospace).
- Warna token: #fff; #000; #6c757d; #adb5bd; #dee2e6; #212529.
- Durasi & easing: video-react bezel fadeout .5s linear; spinner spin 1.1s cubic-bezier(.6,.2,0,.8) infinite; transisi tersering .75s (10 aturan), .25s (5), .15s (4); easing tersering cubic-bezier(.645,.045,.355,1) (26), cubic-bezier(.55,.055,.675,.19) (21), cubic-bezier(.215,.61,.355,1) (21); keyframes fade-in/out, fadeDown, fadeUp, fadeUpBig, swipe-in/out, slideFromLeft/Right, modal-in/out; transisi clip-path .25s cubic-bezier(.455,.03,.515,.955); transisi color .25s. Animasi typing JS-driven — durasi tidak ada di CSS.
- Layout & mobile: breakpoint max-width 991.98px (74), 575.98px (44); min-width 992px (29), 1168px (21), 1400px (16); radius 50% (4), .25rem (3); font-size tersering 1rem, 18px, 32px, 24px, 20px, 68px; prefers-reduced-motion: tidak ada (0 aturan).
- H1 mentah: `<h1 class="brand ">` berisi link logo SVG saja, tanpa teks — cocok dengan observasi browser. Judul work tile + frasa typing TIDAK ada di HTML mentah (JS-rendered). 10 &lt;video&gt;; 0 &lt;img&gt;; 1 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, font Univers LT Std. Footer black band dengan animasi typing; privacy notice bawah.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 68 homepage (halcyonco68.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: H1 is the empty logo link "Halcyon Co 68" (no visible text) + replica navigation (Home, About, Contact) + note panel "Note: the header navigation labels were not recorded in the report; the replica navigation links to the pages observed (Home, About, Contact)."
- Hero video panel (Nike): "Video could not be played in the browser view: “Unable to play media”. Only still frames were seen." + "After one reload the hero showed a still image of a crowd in Times Square." + note panel about the blank-white first load and the 8 video elements.
- H2 "Work" with 9 tiles: Nike — "The Story of the 2026 FIFA World Cup Kit"; LEGO — "Bricks in the Sky"; McDonald's — "The Big Mac is Back" (with black-blank tile note); Google — "Google Pixel: The Interview"; Nike — "Winning Isn't for Everyone"; Absolut — "Absolut Warhol"; Ford — "The Next 100 Years"; Travel Oregon — "The Very Very Beautiful Road"; DoorDash — "Your Door to More" + note panel "Note: work tiles loaded progressively as the page was scrolled. The work tile titles and the footer typing phrases are not present in the raw HTML (JS-rendered); the build follows the browser observation."
- H2 "Offices" + 10 cities: Portland, Amsterdam, New York, Tokyo, London, Shanghai, Toronto, São Paulo, Mexico, Sydney.
- Black typing band cycling "Don't act big |", "Walk in stupid!", "No sharp stuff!" + footer "© Halcyon Co 68 2026 · Legal Stuff · Instagram" + bottom privacy notice "You can see our updated Privacy Policy here." with "X" close button + note panel "Note: the privacy notice above was present on every page and was not dismissed. It is a privacy notice, not a cookie consent banner — no dedicated cookie consent banner, accept/reject control or cookie text was seen on any page."

SUB-PAGES:
- pricing.html — 404: large white area above the H1 + H1 "The page you're looking for does not exist. But don't worry, you still do." + note panel "Note: this is the site's 404 page — /pricing does not exist and shows no prices. A large white area, about half the viewport, sits above the H1. No video or iframe was seen on this page." + "Go to homepage" button + typing band + footer + privacy notice.
- blog.html — same 404 template + note panel about the large white area above the H1, as on the other 404 pages.
- careers.html — same 404 template + note panel "Note: this is the site's 404 page — /careers does not exist and shows no prices. The first capture of this 404 page was entirely blank white, although its content was present in the page; on re-reading a few seconds later it rendered in the same form as the /pricing and /blog 404 pages, with the H1 and the privacy notice visible. A large white area sits above the H1. No video or iframe was seen on this page."
- about.html — H1 is the empty logo link + black hero area with centred white summarised intro text "Halcyon Co 68 is an independent creative network founded in 1982 in Portland, Oregon, now with offices around the world — doing work described as walking in stupid, failing harder and related ideas." + note panel "Note: the introductory paragraph above is summarised from the report, not quoted. The H1 on this page is the empty logo link — no H1 with visible text was observed." + H2 "Offices" + 10 cities + note panel "Note: the large black hero area with centred white text appeared intentional, not a loading failure. No prices, no video or iframe at the top of this page."
- contact.html — large white area above the H1 + H1 "Now we’re talking" + pale-grey summarised intro text + note panel "Note: the introductory text above is summarised from the report, not quoted. A large white area sits above the H1, and the introductory text rendered in very pale grey on white, giving low contrast in the screenshot. No prices, no video or iframe at the top of this page." + H2 "Job Opportunities" + note "Office contact details were not recorded in the report beyond the office list below — not built here." + 10 office cities.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b173-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Typing animation footer band | tidak tercatat (JS-driven, durasi tidak ada di CSS) | tidak tercatat | terverifikasi |
| 2 | First load blank white | halaman putih kosong saat load pertama (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | McDonald's tile black then loaded | tile tampil persegi hitam lalu termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Work tiles load progressively on scroll | tile termuat progresif saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | video-react bezel fadeout | .5s (terukur di CSS) | linear | terverifikasi |
| 6 | video-react spinner spin | 1.1s (terukur di CSS) | cubic-bezier(.6,.2,0,.8) infinite | terverifikasi |
| 7 | Keyframes fadeUp / fadeUpBig | keyframes ada di CSS, durasi pasangan tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Transisi all (tersering) | .75s (terukur di CSS) | cubic-bezier(.55,.055,.675,.19) | terverifikasi |
| 9 | Transisi clip-path | .25s (terukur di CSS) | cubic-bezier(.455,.03,.515,.955) | terverifikasi |
| 10 | Transisi color | .25s (terukur di CSS) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
