# PROMPT FINAL — Cinder Works 64 (#865, SiteInspire, batch 173)

Replika 1:1 homepage Cinder Works 64 (https://cinderworks64.example) + 5 sub-halaman, dari laporan inspeksi visual batch 173 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks64.example — dicek terminal 28 Nov 2026, homepage 737.052 byte.
- CSS: 1 file eksternal (2.080 karakter) /_next/static/css/095cd6de24628783e78b.css + 67 blok &lt;style&gt; inline (40.348 karakter, Chakra UI).
- Font: Mabry, system-ui, sans-serif; monospace SFMono-Regular/Menlo/Monaco/Consolas.
- Warna token: #000000, #196EFA, #E8F4F9, #fff, #F7FAFC, #EDF2F7, #E2E8F0, #CBD5E0, #A0AEC0.
- Ukuran teks: 1.2em, 1.44em, 1.99em, 2.6em, 3.5vw, 20px.
- Durasi & easing: transisi all .2s ease-in-out (6), background-color 0.75s ease (2 — warna footer), left 0.3s ease-in-out 0.1s (2); animasi nprogress-spinner 400ms linear infinite; keyframes nprogress-spinner; easing paling umum ease-in-out (11).
- Layout & mobile: breakpoint min-width 40em (25), 52em (18), 68em (15), 80em (1); prefers-reduced-motion: 0 aturan; radius tidak tercatat di CSS inline.
- 0 &lt;video&gt; di HTML mentah (tile video JS-rendered); 1 &lt;img&gt;; 0 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, footer band warna berubah per halaman (hijau/kuning/biru) dengan transisi 0.75s. Tipografi Mabry/system-ui.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Cinder Works 64 homepage (cinderworks64.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: brand "Cinder Works 64" + navigation (Work, About, Contact, Careers, Games, Goods).
- Hero video panel (labelled, not a real video): "Video (hero)", "Hero video player region — autoplay, loop, muted, playsinline."
- Hero text (styled text, NOT a heading — the homepage has no H1): "Cinder Works 64 is a global creative company. We bring brands, stories, and experiences to life through design, motion, and craft." + note panel "Note: the hero text above is NOT a heading on the live site; it is built as styled text, not an H1. The homepage has no H1." + "Cinder Works 64 is a global creative company that brings brands, stories, and experiences to life." + "We help companies define who they are and show up in the world with purpose and joy."
- 19 work tiles in order: Kia (grey — "Note: this tile rendered only as a flat grey rectangle at first pass and was still grey when centred."), J.P. Morgan, Dunkin’ (grey, same note), Oura, Instrumentl, Residence, Riot Games (grey at first, then loaded on further scrolling), Airbnb (grey, same note as Kia), Netflix (video error panel: "Unable to play media. / Source Not Supported / PipelineStatus::DEMUXER_ERROR_COULD_NOT_PARSE"), Samsung, B Corp, Beats Pills, Notion, FedEx (loaded later), HoYoverse (loaded later), Notion Faces, Cash App (loaded later), Spider-Man, StreetEasy + "View all work" link + note panel "Note: work tiles are autoplay looping videos when loaded; the sampled image check reported unavailable images on most scroll steps (2 at J.P. Morgan/Kia, 3 at Instrumentl/Residence, 1 pending at top on first load, 1 pending for Airbnb), and 1 unavailable again after reload, when the Kia tile was again grey."
- Footer (green): H2 "Sign up for our newsletter — all fam, no spam." + 5 offices with clock H3s: "LA→ 5:33 AM", "NY→ 8:33 AM", "SYD→ 12:33 AM", "AMS→ 2:33 PM", "LDN→ 1:33 PM" (London: "email shown, but no visible phone-number text (an empty link in the page content)") + note panel "Note: the footer office clocks are live — they ticked from 5:32 to 5:33 AM (LA) between footer views. The times above are the observed static times; the replica ticks them every 60 seconds from those values (replica behaviour, not a measured site value). Office addresses, new-business emails and phone numbers were not recorded in the report, so they are marked “not recorded in the report” here rather than invented." + "©2026 Cinder Works 64. All Rights Reserved."
- Cookie bar (sticky bottom): "This website uses cookies to anonymously track usage. No personally identifiable information is stored or shared." + yellow "Got it!" button (hides the bar in the replica; NOT dismissed during the observation).

SUB-PAGES:
- pricing.html (title "Not Found | Cinder Works 64") and blog.html (title "Not Found | Cinder Works 64") — 404: H1 "Not Found", "The page you're looking for doesn't seem to exist.", footer H2 "Sign up for our newsletter — all fam, no spam." + note panel about the footer band colour (yellow on /pricing, blue on /blog) and the unrecorded office details.
- about.html (title "About | Cinder Works 64") — no H1 or H2 at the top; pale intro summary (talent-driven global creative company, founded in 2004, home to dreamers, makers and doers in a collaborative, ego-free culture; describes people, craft, global studios) + note panel about the pale grey text and unfinished fade-in + image carousel panel ("Image carousel — “Carousel 1/6”, etc. (below the fold)") + note that the carousel items were not recorded.
- contact.html (title "Contact | Cinder Works 64") — no H1 at the top, no contact form visible at the top; top content is the office list itself, in the same very pale grey on white as /about + note panel.
- careers.html (title "Careers | Cinder Works 64") — no H1 heading element; "Careers" as plain article text + note panel + intro summary (always looking for dynamic, passionate, talented artists; current vacancies listed below, email link for speculative applications, "Day in the Life" staff profiles) + job list: H3 "New York" + "2D Animation Apprentice | After Effects/Cavalry (NY) ↗" + note panel "Note: this vacancy is in the page content under the H3 “New York” and was not visible in the top screenshot (below the intro text)."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b173-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Work tiles autoplay loop | video autoplay, loop, muted, playsinline saat termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Netflix tile video error | "Unable to play media." / "Source Not Supported" / DEMUXER_ERROR_COULD_NOT_PARSE (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Grey empty tiles first pass | Kia, Dunkin', Airbnb abu-abu saat centred (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tiles loaded later on scroll | Riot Games, FedEx, HoYoverse, Cash App termuat kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Office clocks live | jam LA berdetak 5:32 → 5:33 AM antar view footer (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Fade-in belum penuh (pale grey) | teks atas /about + /contact + /careers abu-abu sangat pucat, fade-in belum penuh, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Footer background-color transition | 0.75s ease | ease | terverifikasi |
| 8 | Transisi all .2s ease-in-out | .2s | ease-in-out | terverifikasi |
| 9 | nprogress-spinner | 400ms linear infinite | linear | terverifikasi |
| 10 | left 0.3s ease-in-out 0.1s | 0.3s ease-in-out, delay 0.1s | ease-in-out | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12. H1 counts: 0/1/0/1/0/0 (index/pricing/about/blog/contact/careers).
