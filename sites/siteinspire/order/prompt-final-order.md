# PROMPT FINAL — order (#899, SiteInspire, batch 180)
Replika 1:1 homepage Order (https://kestrelworks722.example) + 5 sub-halaman (/contact live; /pricing, /about, /blog, /careers 404 H1 "404" + "Out of order."), dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini ("$79" adalah headline pers, BUKAN harga). Tidak ada testimoni. PENTING: H1 homepage HANYA di seksi About bawah (2 H1) — jangan bangun H1 di atas homepage; bangun semua 112 H2 homepage dari daftar di bawah; jangan invent tahun/tagline proyek (tidak ada di laporan).
## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks722.example — dicek terminal 28 Nov 2026, homepage 495.376 byte (HTTP 200), CSS 1 file eksternal (/frontend/css/style.css?id=f8ddf4848647d0ce5e92, 41.126 karakter).
- Font: Pitch Sans, OrderArrow.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: fadeInAndUp .75s forwards, 1 iterasi (translateY 9rem→0, opacity 0→1). Transisi: all .75s; filter .75s/opacity .5s; transform .3s/.4s/.5s/.9s ease-in/ease-out/1.4s ease-in-out; opacity .2s/.25s/.4s/.5s; height .3s/.35s; background-position .15s.
- Keyframes: fadeInAndUp saja.
- Layout & mobile: breakpoint 48em/80em/100em (768/1280/1600px).
- H1 mentah: 0; 0 &lt;video&gt;; 0 &lt;iframe&gt; di HTML mentah; 294 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.
## Gaya umum
- Latar hitam di seluruh situs, teks putih, font Pitch Sans; pita hitam besar antar tile proyek; panel iframe berbingkai tipis; foto panel abu gelap.
## GENERATION PROMPT
Build a pixel-faithful static replica of the Order homepage (kestrelworks722.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy, years, or taglines for projects.
HOMEPAGE (index.html, title "Order"):
- Header: nav links left to right "work", "contact", "index", "otf", "change" ("work" highlighted) + "Order" at top right.
- Large black area below the navigation + note panel that no visible H1 is at the top of the homepage; the first visible heading at the top is the H2 "Salt Lick on Salt Creek".
- 97 work projects in page order, each an H2 with its name + category links (no year, no tagline for any project). The 20 projects with a named iframe get a labelled iframe panel ("Iframe panel — named iframe \"...\" (logo animation, .mov/.mp4 file). In the static screenshots it rendered as a solid black rectangle; that is not proof the iframe failed, as it may be a black-background logo animation caught on a black frame. Not played.").
- 10 News items interspersed in the work list, each an H2 date + a short summarised fragment (see list below).
- Footer block headed "everything is in order": hello@kestrelworks722.example — +1 330 507 2567; hello@kestrelworks722.example — +1 305 705 5272; instagram, linkedin, standardsmanual.com, standards.site; H2 "subscribe" + email field (note: the subscribe button itself has no visible label in the page structure); link "↑".
- About section (lower part): H1 "Order is a design office. Our approach is research-based, systematic, and practical. We make useful work that lasts." + H1 "About" + summarised founding text (Order was founded in 2017 by Jesse Reed and Hamish Smyth, works with ambitious clients across fields and formats, and tailors work to clients' long-term business success; the two offices, Brooklyn and Miami, operate independently under a co-founder; visitors are asked to contact the desired office.) + H2 "Capabilities" + list "Brand identity, Type design, Design systems, Brand strategy, Exhibitions, Naming, Guidelines, Packaging, Campaigns, Environmental, Wayfinding." + H2 "Offices" + H3 "Brooklyn" (212 Franklin Street Ground Floor Brooklyn, NY 11222 — Principal: Jesse Reed) + H3 "Miami" (Coconut Grove, Miami — By Appointment — Principal: Hamish Smyth) + H2 "General" (Jobs — hello@kestrelworks722.example; Order Type Foundry (OTF) — hello@kestrelworks722.example) + H2 "Press" (press articles about the Frank Lloyd Wright Building Conservancy, Herman Miller, the Order Type Foundry, Standards Manual, Floyd, the NYCTA and NASA manuals, and Kickstarter; New York Times headline "$79 for an Out-of-Date Book About a Modern NASA Logo" — the "$79" is a press headline, not a price charged on this site) + note panel that the About/Offices/Press section only appeared in the page structure after scrolling near the bottom, consistent with lazy loading on scroll, and that images appeared progressively as the page was scrolled, some first heavily blurred and then sharp (blur-up loading/reveal).
97 PROJECTS (name — categories):
1. Salt Lick on Salt Creek — Identity, Packaging, Website
2. Chapter — Identity, Strategy, Website, Brand architecture, Motion
3. Sonny's Corner — Identity
4. Groove — Identity, Guidelines
5. Knoll — Identity, Motion, Guidelines
6. AidKit — Identity, Guidelines, Website
7. Lyme Academy of Fine Arts — Identity, Guidelines, Campaign
8. Schwartzapfel Holbrook — Identity, Website, Guidelines
9. Plot — Naming, Identity, Website
10. Frank Lloyd Wright Building Conservancy — Identity, Guidelines, Illustration
11. Work & Co — Book
12. Identity: Chermayeff & Geismar & Haviv Compact Edition — Book
13. REM Decaf — Identity, Packaging, Website
14. Brand Identification Manuals for Coca-Cola — Book
15. The Frick Collection — Campaign, Motion
16. Celestial Bodies — Identity, Exhibition
17. Make with Notion — Identity, Motion, Guidelines, Iconography
18. Domaine — Identity, Guidelines, Naming, Strategy, Typeface
19. KGNU — Identity, Brand architecture, Guidelines, Sonic
20. Duke Arts — Identity
21. Herman Miller — Identity, Motion, Guidelines
22. Washington Metropolitan Area Transit Authority — Signage, Guidelines
23. American Landscapes — Identity, Exhibition
24. Munson — Identity, Guidelines, Naming, Strategy, Typeface
25. Parks 2 — Book
26. Google — Iconography
27. Slave Play — Titles
28. Journal House — Identity, Typeface, Guidelines
29. Palisades Parks Conservancy — Identity, Guidelines
30. The Giancarlo DiTrapano Foundation for Literature & the Arts — Identity, Website, Guidelines
31. Apple — Guidelines, Motion
32. Collective Ten — Identity, Guidelines, Website
33. Classified — Book
34. Crux — Identity, Guidelines
35. Climate Imperative — Identity, Website, Guidelines, Iconography
36. Skateyogi — Identity, Guidelines
37. Rex Brasher — Identity, Typeface, Guidelines
38. NYC Literary Action Coalition — Identity
39. Industrious Labs — Identity, Website, Guidelines, Iconography
40. Maxio — Identity, Guidelines, Website, Iconography
41. Chatham — Identity, Typeface, Guidelines, Website
42. QSL? — Book
43. MoMA — Brand architecture, Motion, Identity, Guidelines
44. Autumn — Identity, Guidelines
45. Teal — Identity, Guidelines, Website, Iconography
46. Union — Identity, Typeface, Guidelines, Iconography
47. Forward Majority — Identity, Guidelines
48. Justworks — Identity, Typeface, Guidelines
49. Speed & Scale — Identity, Book, Guidelines, Illustration
50. Williams College — Identity, Typeface, Illustration, Guidelines, Strategy
51. West End Square — Identity, Environmental
52. Block by Block — Identity, Illustration, Motion, Guidelines
53. ClHu — Identity, Packaging, Guidelines
54. Songtrust — Identity, Guidelines, Strategy, Iconography
55. Undivided — Identity, Guidelines, Naming
56. All the Streets Are Silent — Identity, Titles
57. For Promotional Use Only — Book
58. Rebecca Atwood — Identity, Packaging, Guidelines
59. Gage & Tollner — Identity, Signage
60. Heyday — Identity, Guidelines, Motion
61. The Motorcycle: Design, Art, Desire — Book
62. Every — Identity, Typeface, Guidelines
63. Dieter Rams: The Complete Works — Book, Typeface
64. Elkin — Identity, Packaging, Website
65. Sourdough Disco — Identity
66. James Felton Keith (JFK) — Identity
67. Gathering Growth Foundation — Identity, Guidelines, Website
68. Vessel Floats — Identity, Packaging, Motion, Environmental, Website
69. Greenhouse — Identity, Illustration, Guidelines
70. NYCTA Graphics Standards Manual Reissue — Book, Website
71. Ribbon — Identity, Illustration, Guidelines
72. Parks — Book
73. Żywieckie Suwakowanie — Identity, Guidelines
74. Jefferson Studios — Identity
75. Breaker — Identity, Naming, Guidelines
76. Architizer — Book
77. Kickstarter — Identity, Brand architecture, Guidelines
78. Anicorn — Industrial
79. Floyd — Identity, Typeface, Packaging, Guidelines
80. Hillary for America — Identity
81. NYCTA Objects — Book
82. Anthology of Emo — Book
83. NASA Graphics Standards Manual Reissue — Book
84. Dadada — Identity
85. The Underline — Identity, Environmental, Naming, Guidelines, Website
86. Elia — Identity, Typeface
87. Transatlantic Film Orchestra — Identity, Typeface
88. EPA Graphic Standards System Reissue — Book
89. Reception Bar — Identity, Environmental
90. Radar — Identity, Guidelines
91. Quicksilver Daydream — Packaging
92. Everything Beautiful is Far Away — Identity, Motion, Titles
93. Exhibit A — Book
94. Gaslit Nation — Identity
95. Identity: Chermayeff & Geismar & Haviv — Book
96. Slip — Identity, Industrial
97. Olympism Made Visible — Identity, Exhibition

10 NEWS ITEMS (date — fragment; date is the H2, fragment is summarised copy):
- After project 5: H2 "13 May, 2026" — Identity for Erupcja, directed by Pete Ohs.
- After project 16: H2 "24 April, 2025" — A new Offcuts title, PA200, including a poster for the University of Tennessee Master’s of Architecture programmes.
- After project 23: H2 "01 November, 2024" — An interactive Lichen Standard Clock developed with Ji Park.
- After project 27: H2 "24 April, 2024" — “Second Hand”, a book by co-founder Jesse Reed, published by Vernacular.
- After project 36: H2 "02 June, 2023" — A three-dimensional multi-time-zone clock produced with Lichen.
- After project 63: H2 "03 September, 2025" — Try for free at standards.site
- After project 79: H2 "25 May, 2017" — Fast Company on the opening of the Order office.
- After project 81: H2 "05 May, 2016" — Order partners in Vanity Fair discussing the Kickstarter-funded NYCTA and NASA manual reissues.
- After project 84: H2 "16 August, 2018" — Floyd branding featured by Communication Arts.
- After project 88: H2 "24 November, 2017" — The Kickstarter rebrand featured on It’s Nice That.

20 IFRAME PANELS (project — iframe name):
- Sonny's Corner — "SONNYS_LOGO_IG-03"
- Knoll — "Knoll"
- AidKit — "AidKit"
- Herman Miller — "Herman Miller"
- Munson — "Munson"
- Slave Play — "Slave Play"
- MoMA — "MoMA"
- Teal — "Teal"
- Justworks — "Justworks"
- Block by Block — "Block by Block"
- All the Streets Are Silent — "All the Streets Are Silent"
- Heyday — "Heyday"
- Sourdough Disco — "Sourdough Disco"
- Gathering Growth Foundation — "Gathering Growth Foundation"
- Żywieckie Suwakowanie — "Żywieckie Suwakowanie"
- Breaker — "Breaker"
- Hillary for America — "Hillary for America"
- The Underline — "The Underline"
- Everything Beautiful is Far Away — "Everything Beautiful is Far Away"
- Gaslit Nation — "Gaslit Nation"

404 PAGES (pricing.html, about.html, blog.html, careers.html — title "Order - 404"):
- H1 "404" + "Out of order." + navigation only. The 404 pages are almost entirely black and empty (note panel).

CONTACT (contact.html, title "Order"):
- H1 "Order is a design office. Our approach is research-based, systematic, and practical. We make useful work that lasts." + labelled photo panel (large photograph of the office interior, image "Order Office"; rendered sharply, with no blank or pending area in the top view) + H1 "About" + the same founding text, Capabilities, Offices (H3 Brooklyn/Miami), General and Press content as the homepage lower part + footer block "everything is in order" with both emails and phones.

H1 counts: index 2, pricing 1, about 1, blog 1, contact 2, careers 1. H2 homepage: 112.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | FadeInAndUp | .75s forwards (terukur di CSS) | tidak tercatat | Terverifikasi |
| 2 | Transisi all | .75s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 3 | Transisi transform | .3s / .4s / .5s / .9s / 1.4s (terukur di CSS) | ease-in-out / ease-in / ease-out (terukur di CSS) | Terverifikasi |
| 4 | Transisi opacity | .2s / .25s / .4s / .5s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 5 | Transisi height | .3s / .35s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 6 | Transisi filter/opacity | filter .75s, opacity .5s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 7 | Blur-up reveal gambar saat scroll | reveal saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 8 | 20 iframe logo-animasi | 20 iframe (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 294 <img> di HTML mentah | 294 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8. H1 counts: 2/1/1/1/2/1 (index/pricing/about/blog/contact/careers).
