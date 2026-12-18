# PROMPT FINAL — Meridian Studio Studio (#859, SiteInspire, batch 172)

Replika 1:1 homepage Meridian Studio Studio (https://meridianstudiostudio.example) + 5 sub-halaman (/about tetap; /pricing, /blog, /contact, /careers redirect ke homepage), dari laporan inspeksi visual batch 172 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudiostudio.example — dicek terminal 28 Nov 2026, homepage 59.758 byte, CSS 1 file (Astro), total 90.367 karakter.
- Font: Aeonik, IBMPlexMono, LusionMono.
- Warna token: #fff; #000; #0ff; #0016ec; #e90000; #c1ff00; #1a2ffb; #ff4c41; #2b2e3a; #f0f1fa; #e4e6ef.
- Durasi & easing: text-animation 3s .2s infinite cubic-bezier(.1,0,.1,1); arrow-animation 3s infinite .3s cubic-bezier(.1,0,.1,1); transisi transform .3s/.4s/.5s/.6s, opacity .4s/.5s, background .3s/.5s, color .25s/.3s/.4s/.5s; easing tersering cubic-bezier(.4,0,.1,1) dan cubic-bezier(.35,0,0,1).
- Layout & mobile: H1 #home-hero-title font-size 2.5vw, line-height 1.1, grid-column 4 / span 5 (1.7vw di min-aspect-ratio 21/9); radius 100% (12 aturan), 100px, 3px, 1.125rem; breakpoint max-width 812px (129 aturan), 1000px, 560px, 380px, 480px, min-width 1600px.
- 0 &lt;video&gt; di HTML mentah; 0 &lt;img&gt;; 0 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam pekat #000, teks putih #fff, aksen cyan #0ff. Font Aeonik untuk body, LusionMono untuk label/counter.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio Studio homepage (meridianstudiostudio.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. IMPORTANT: the site never rendered visually during the observation — every page showed an almost entirely black screen with only a thin grey progress bar and a counter ("000" creeping to "001" then "005"). All copy below is from the page structure, not visually verified; every section carries a note panel saying so.

HOMEPAGE (index.html):
- Loader overlay (fixed, black): thin grey progress bar + counter "000" (script sets it to "005" with the bar ~5% filled and never completes, matching the stalled state observed).
- Header: logo "Meridian Studio Studio"; replica navigation links Home, About, Blog, Contact, Careers.
- Hero: H1 "We create 3D visual storytelling and interactive web experiences that help brands stand out" + "SCROLL TO EXPLORE" + "PLAY REEL" + note panel "Note: this site never rendered visually during the observation — every page showed an almost entirely black screen with only a thin grey progress bar and a counter at bottom left (“000”, creeping to “001” then “005” over about two minutes). All copy on this page is from the page structure, not visually verified. The “PLAY REEL” / “Watch reel” control was not used."
- H2 (summarised): "Combining design, motion, 3D and development for digital experiences" + note panel "Note: the H2 line above is summarised from the report — its full line was truncated in the page view and is not quoted in full." + intro "A SELECTION OF IMMERSIVE DIGITAL EXPERIENCES CREATED FOR AMBITIOUS BRANDS AND FORWARD THINKING TEAMS".
- H4 "Bold Ideas, Brought to Life" + H4 "Featured Work" + 12 projects: Oryzo AI, Atlas Motion, Devin AI, Of The Oak, Everswap, Porsche: Dream Machine, Synthetic Human, Meta: Spatial Fusion, Spaace - NFT Marketplace, DDD 2024, Choo Choo World, Soda Experience + note panel "Note: the Featured Work projects above are listed in the page structure; no project was ever visible on screen."
- Big lines: "Where Creative Ideas Become Immersive Experiences"; "STEP INTO A NEW WORLD / AND LET YOUR / IMAGINATION RUN WILD"; "IS YOUR BIG IDEA READY TO GO WILD?"; "Let's work together!"; button "SEE ALL PROJECTS".
- Footer (structure only): "Suite 2 9 Marsh Street Bristol, BS1 4AA United Kingdom", hello@meridianstudiostudio.example, hello@meridianstudiostudio.example, "©2026 Meridian Studio Studio Creative Studio", "R&D: meridianstudiostudio.example", "Built by Meridian Studio Studio with ❤️", H3 "Subscribe to our newsletter" + note panel "Note: the footer above is from the page structure and was never seen visually — after 12 × 0.7-screen scrolls the view was still the black loader, so the scroll position at the footer could not be verified visually."

SUB-PAGES:
- pricing.html — redirect to homepage. Title "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio". Same hero H1 + loader + note panel "Note: /pricing redirects to the homepage — there is no pricing page and no prices. Visually it showed the identical black loader (“000”). All copy here is from the page structure, not visually verified." + footer (structure only).
- about.html — stays at /about. Title "Meridian Studio Studio - About Us". Loader "000". Top line "WE ARE A CREATIVE PRODUCTION STUDIO CRAFTING UNIQUE DIGITAL EXPERIENCES" + "SCROLL TO EXPLORE" + note panel "Note: /about stayed on its own URL but showed the identical black loader (“000”) — the top was read from the page structure only. This page has no H1 recorded in the report, so none is built here." H5 "AWARDS" + Awwwards — 58, FWA — 32, CSSDA — 43, The Webby Awards — 11, D&AD — 2, Cannes Lions — 1. H5 "ARTICLES" + note panel "Note: no article titles were recorded in the report — nothing is built under this heading." H5 "TALKS" + note panel "Note: no talk titles were recorded in the report — nothing is built under this heading." Team: "Edan Kwan" + "COFOUNDER & CREATIVE DIRECTOR" + note panel "Note: Edan Kwan is the only team name in the top portion read in the report." Footer with H3 "Subscribe to our newsletter".
- blog.html — redirect to homepage. Title "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio". Same hero H1 + loader + note panel "Note: /blog redirects to the homepage — there is no blog page and no 404. Visually it showed the identical black loader (“001” in the frame captured). All copy here is from the page structure, not visually verified." + footer (structure only).
- contact.html — redirect to homepage. Title "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio". Same hero H1 + loader + note panel "Note: /contact redirects to the homepage — there is no contact page and no 404. Visually it showed the identical black loader (“000”). All copy here is from the page structure, not visually verified. The studio contact details are in the footer: hello@meridianstudiostudio.example, hello@meridianstudiostudio.example, Suite 2 9 Marsh Street Bristol, BS1 4AA United Kingdom." + footer (structure only).
- careers.html — redirect to homepage. Title "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio". Same hero H1 + loader + note panel "Note: /careers redirects to the homepage — there is no careers page and no 404. The screenshot at capture was pure black (no counter or bar visible in that frame). All copy here is from the page structure, not visually verified." + footer (structure only).

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b172-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader counter homepage 000→005 | counter 000→005 macet ~2 menit + reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader /about macet di "000" | counter tidak pernah lewat "000" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | text-animation | 3s, delay .2s (terukur di CSS) | cubic-bezier(.1,0,.1,1) infinite | terverifikasi |
| 4 | arrow-animation | 3s, delay .3s (terukur di CSS) | cubic-bezier(.1,0,.1,1) infinite | terverifikasi |
| 5 | Transisi transform | .3s / .4s (terukur di CSS) | cubic-bezier(.4,0,.1,1) | terverifikasi |
| 6 | Transisi opacity | .4s / .5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Transisi background | .3s / .5s (terukur di CSS) | cubic-bezier(.35,0,0,1) | terverifikasi |
| 8 | Transisi color | .25s / .3s / .4s / .5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Seluruh viewport hitam, 0 gambar HTML | seluruh viewport hitam, 0 gambar HTML ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Kontrol "PLAY REEL" tidak dipakai | tidak tercatat (kontrol tidak dipakai, video tidak terlihat) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13. H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers). (Koreksi diri saat verifikasi: hitungan awal 15 salah — R6 dan R8 hanya terisi sel Durasi, R10 tidak terisi.)
