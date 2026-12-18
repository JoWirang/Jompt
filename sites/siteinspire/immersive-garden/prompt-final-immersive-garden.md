# PROMPT FINAL — Meridian Studio 315 (#856, SiteInspire, batch 172)

Replika 1:1 homepage Meridian Studio 315 (https://meridianstudio315.example) + 5 sub-halaman (semuanya 404 template sama), dari laporan inspeksi visual batch 172 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (hanya nama testimoni yang tercatat).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio315.example — dicek terminal 28 Nov 2026, homepage 233.150 byte, CSS 5 file, total 53.579 karakter.
- Font: HelveticaNeueLight, HelveticaNeueRegular, PSTimes.
- Warna token: #e8e8e8; #030303; #a6a6a6; #000; #ff0; #90ee90.
- Durasi & easing: transisi opacity .25s/.3s/.5s/.6s/.7s/1s/1.5s/1.9s ease, cubic-bezier(.445,.05,.55,.95), cubic-bezier(.165,.84,.44,1); transform .5s/.75s ease; background-color/color .5s ease; inline style all .4s cubic-bezier(.77,0,.175,1), all 3s ease. Tidak ada @meridianstudio315 di CSS yang diambil.
- Layout & mobile: font-size tersering 14px; hero 3.8888888889vw (74.48px di ≥1440px, 44px di ≤560px); radius 100% (1 aturan); breakpoint min-width 1915.2px / 1440px / 2560px, max-width 432px / 560px / 768px / 1024px / 1440px.
- H1 di HTML mentah: "Transcend anything seen or felt before by crafting unparalleled experiences for ambitious brands." (class .hero__text1, font-size 3.8888888889vw, PSTimes, visibility:hidden) — teks ini TIDAK muncul di observasi browser. Build mengikuti observasi browser (TANPA H1). 0 &lt;video&gt;; 39 &lt;img&gt;; 0 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar pucat #e8e8e8, teks ink #030303. Font PSTimes serif untuk hero/nama proyek, HelveticaNeueRegular untuk body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 315 homepage (meridianstudio315.example) plus 5 sub-pages (all the same 404 template), from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Loader overlay: counter 0–100 + note "Loading counter 0–100" (script runs the counter in about 10 seconds, the reload timing, then fades out).
- Header: logo "Meridian Studio 315"; replica navigation links Home, About, Blog, Contact, Careers.
- Hero: styled text (NOT an H1) "Innovative digital experiences studio" + faint "Click to enable sound" prompt + note panel "Note: the hero line is rendered letter by letter on the live site and the views exposed no semantic H1/H2 structure, so it is built here as styled text, not as an H1. The “Click to enable sound” prompt was never activated during the observation."
- "Showreel" section: dark panel "Showreel — still greenhouse / plants image" + "Play" label + note panel "Note: the showreel appears as a still greenhouse/plants image with a “Play” label. It was not clicked during the observation, so what happens after entering the showreel is not recorded. No video or iframe element was identified on any page."
- "Our approach" section: mission line "We partner with exceptional clients, helping drive their success." + note panel "Note: the mission line above is from the page text. The “Our mission” section was not seen on screen during the scroll-through — the closing section passed through a plain black screen straight to the footer."
- Projects section: the 13 visually seen projects in order — Louis Vuitton VIA (blurb "…through its first digital trunk"), David Whyte (blurb "What you can plan is too small for you to live. / What you can live wholeheartedly will make plans enough"), Cartier End of Year 23 E-Shop, Cartier E-Commerce, Chartogne-Taillet, Cartier in Time (with Jake Gyllenhaal), Dioriviera, Masar, OMEGA Space Sustainability, Prior Holdings, Artisans d’Idées, Girard-Perregaux Casquette, Hatom — + note panel "Note: the 13 projects above were seen visually while scrolling, in this order. Longines, Midwam, Orano, Cartier Watches & Wonders, GLEEC and Aten7 / Toom Archives are present in the page text but were not captured in a screenshot during the scroll-through, so they are not built as project tiles here. The Louis Vuitton VIA blurb is recorded only by its ending; its beginning was not recorded and is not built. Project imagery is not delivered as ordinary images on the live site (likely canvas/WebGL or CSS backgrounds) and is shown here as labelled text blocks." + "See all projects (51)".
- Awards section: Awwwards, FWA, The Webby Awards, W3 Awards, CSS Design Awards, Clios, SiteInspire + categories "Site of the Day, Developer Award, Site of the Month, Site of the Year, FWA of the Day, FWA of the Month, Best UI Design, Best UX Design, Best Innovation, Best of 2023, Honoree" + note panel "Note: the awards list above is from the page text and was not seen on screen during the scroll-through."
- Testimonials section: names only — Emilie, Guillaume, Hani, Jean-Marc, Mathieu, Omar, Pierre + note panel "Note: testimonial names only — quote text not verified. The testimonials were present in the page text but were not seen on screen during the scroll-through, and no testimonial text was recorded in the report."
- Footer: "Meridian Studio 315", hello@meridianstudio315.example, "Copy to clipboard", "14 avenue Claude Vellefaux", "Paris 75010", "Newsletter", X, Instagram, Linkedin + note panel "Note: the footer fades in over a dark floral image at the end of the page. No prices, no cookie banner and no video/iframe were found on any page."

SUB-PAGES (all the same 404 template, no redirect, title "Page not found - Meridian Studio 315", NO H1 anywhere):
- pricing.html — black intro screen, white "Meridian Studio 315" logo, hero line "Innovative digital experiences studio" fading in very slowly, counter "0", message "The page you are looking for, does not exist.", "Back to home" button + note panel "Note: this is a 404 — there is no pricing content at this address. The page started blank (white, then black) for about 10 seconds before resolving; the hero text had become visible after about 20 seconds while the 404 message still had not appeared on screen, although both are present in the page. No cookie banner was shown. The site’s only contact point found is the homepage footer email and Paris address."
- about.html — same template + note panel "Note: this is a 404 — there is no about content at this address. The page started blank (white, then black) for about 10 seconds before resolving, with the counter stuck at “0” in every observation. No cookie banner was shown. The site’s only contact point found is the homepage footer email and Paris address."
- blog.html — same template + note panel "Note: this is a 404 — there is no blog content at this address. The page started blank (white, then black) for about 10 seconds before resolving, with the counter stuck at “0” in every observation. No cookie banner was shown. The site’s only contact point found is the homepage footer email and Paris address."
- contact.html — same template + note panel "Note: this is a 404 — there is no contact content at this address. The page started blank (white, then black) for about 10 seconds before resolving, with the counter stuck at “0” in every observation. No cookie banner was shown. The site’s only contact point found is the homepage footer email and Paris address: hello@meridianstudio315.example, 14 avenue Claude Vellefaux, Paris 75010."
- careers.html — same template + note panel "Note: this is a 404 — there is no careers content at this address. The screen was still entirely black after 10 seconds; the counter was stuck at “0” in every observation. No cookie banner was shown. The site’s only contact point found is the homepage footer email and Paris address."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b172-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loading counter 0–100 | counter 0–100; reload mencapai 100 dalam ~10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Hero letters fade kata demi kata | tidak tercatat (fade teramati, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Patung 3D Meridian Studio 315 morph/rotate | tidak tercatat (morph/rotate terus-menerus teramati, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 4 | Parallax gambar proyek mengikuti scroll | parallax mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Footer fade in | tidak tercatat (fade-in teramati saat scroll, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 6 | Scene menggelap ke hitam di akhir | menggelap mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Transisi opacity | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 8 | Transisi transform | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 9 | Transisi background-color / color | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 10 | Sub-halaman blank sebelum tampil | blank ~10 detik sebelum tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
