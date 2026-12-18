# PROMPT 25 — Sable & Co West (Agency / creative studio)
# Source: CSS Design Awards — Public Awards UI 7.45 / UX 7.45 / INN 7.67, Vote Closed
# Live: https://sablecowest.example
# CSS Design Awards: https://sablecowest.example
# Type: Agency/creative studio. Studio context (verified from Sable & Co West's own English facts pages, sablecowest.example — NOT homepage copy): "Sable & Co West was founded as a corporation in 2013. The name 'Sable & Co West' embodies a desire for shared dialogue and understanding between you (U) and us (OWN)." Founded 2 April 2013 by creative director and art director Atsushi Ishiguro; based in Meguro, Tokyo.
# Note: no hex codes or font names are published on the gallery page or the live site — colours and type are described, never invented.

Data sources: CSS Design Awards gallery page (scores UI 7.45 / UX 7.45 / INN 7.67, 20/20 votes, Vote Closed; top judge Mattia Rinaudo
8.0; gallery screenshot 19 Sep 2025), the live site https://sablecowest.example observed in a live browser 22 Nov 2026 21:24–21:30 WIB (scroll
and hover only; no sign-in, form submission or purchase), and Sable & Co West's own English facts pages (sablecowest.example) for verified studio
context, clearly labelled as context and never presented as homepage copy. Honest limitation: the earlier text fetch returned almost
nothing — only "New Work" and "© 2026" — because the site is JavaScript-driven. The browser observation below replaces that fetch:
the homepage renders fully in the browser. Only 9 of the 28 slideshow projects were seen in full; the other 19 are known by title
only from the index list. The About, News, Work and Contact pages behind the nav were NOT opened, so their contents are unverified.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)
### 1. VISUAL DESIGN AUDIT
A Japanese graphic-design studio site that is a single-screen, scroll-driven experience — NOT a conventional multi-section page.
It opens on a white project index, plays a short intro, then settles into an infinite full-screen slideshow of 28 projects. Palette:
described, no hex published — index view: plain white background, near-black text, project titles in very pale light grey (low
contrast against the white), black marquee text, "New Work" pill with a thin black outline and black text on white/transparent fill;
slideshow: full-bleed colour photography and illustration, a different palette per project (cream gallery walls with translucent red,
lavender-blue, mint, teal, orange and pink discs; pastel lavender with yellow/blue/green cylinders; pale blue-grey with yellow/red
chocolate; green bottles and kraft tan boxes; bright blue sky; purple/orange/grey flat illustration; muted green/grey-blue lakeside
photo; dark beige/brown curtains; black-and-white suit portraits). The bottom marquee inverts with the state: black text over light
images, or white text on a solid black band; the current project's name is always highlighted by inversion (white text on a black
rectangle, or black text on white when the band is black). Typography: described, no font name published — "Sable & Co West" wordmark is an
elegant high-contrast serif (Times-like), black, about 30 px centred in the index view and about 22 px at top left in the slideshow;
nav "Work, News, About, Contact" is clean sans-serif, about 14 px, regular weight, black, comma-separated; index project titles are
sans-serif, about 13 px, regular weight, all caps, pale grey, line-height about 1.6, in two columns; progress line "0 — 100" is
sans-serif, about 12 px; bottom marquee is sans-serif, medium/bold, about 28 px, all caps, tight leading, wrapping across the full
width; "New Work" pill and "© 2026" are sans-serif, about 12 px. Text inside the project images is part of the artwork (e.g.
vertical Japanese "ひとひ", "晴る", "100. 80. 60.").
### 2. UI/UX AUDIT
The homepage has no studio intro or tagline, no About/News/Contact text, no client list, no contact form, no newsletter, and no
footer beyond "© 2026" — the work IS the homepage. Navigation: fixed header; at first load the wordmark is centred at the top and
the nav is not visible; once the intro finishes, "Sable & Co West" docks at the top left and "Work, News, About, Contact" appears at the top
right. The page has no bottom — scrolling loops through the 28 projects indefinitely. What did not render / was not verified: the
About, News, Work and Contact pages behind the nav were not opened; the 19 slideshow projects not seen in full are known by title
only. Staleness notes (§9–§10 NOT edited, see §11 G): §9 item 1 (JavaScript-only homepage renders as near-empty text) is now
RESOLVED as a fetch artefact — the homepage renders fully in a live browser; the "near-empty text" was a limitation of the text
fetch, not of the site. §9 item 4 (no verified contact route) still stands on the homepage itself — there is a "Contact" nav link,
but it was not opened and no contact text, email or form appears on the homepage. §9 items 2, 3 and 5 still stand (no explanatory
copy; Japanese-first content; responsive unverified).
### 3. LAYOUT & STRUCTURE AUDIT
Top to bottom, with real copy verbatim. The homepage is ONE screen with two states — index view, then slideshow — and nothing else.
1. Header (fixed): wordmark "Sable & Co West" and navigation "Work, News, About, Contact" (commas after Work, News and About). No hamburger
or search. At first load the wordmark is centred at the top and the nav is not visible; once the intro finishes, "Sable & Co West" docks at
the top left and "Work, News, About, Contact" appears at the top right. Browser tab title: "Sable & Co West".
2. Intro / index view (the opening screen, white background): two columns of small project titles, with an empty preview area in
the centre and a thin progress line under it reading "0 — [number]". The 28 titles, in index order, verbatim:
   Left column (14): "SONY PARK 100. 80. 60 EXHIBITION", "NEWOMAN TAKANAWA 26", "TESHIMA ART MUSEUM GOODS", "YORUSHIKA MARTIAN",
   "GOOVI 2025 AW", "SAKURA STAGE 1ST", "HITOHI (COMION)", "SEKISUI HOUSE HOUSE TO HOUSE", "MAAHA CHOCOLATE", "GOOVI 2025 SS",
   "SHIOMER", "MINI STOP BE SOFT TODAY", "SEKISUI HOUSE 5 TREES PROJECT", "HOTEL MIYAM / RESTAURANT OTO".
   Right column (14): "KINTO FUTO", "OPEN AIR TOBI SHOP", "IPSCISS VISUAL", "KOYAMA TOFU", "URBAN RESEARCH 25", "YORUSHIKA HARU",
   "IPSCISS", "SCRAMBLE SQUARE SUMMER PARTY 24", "LAFORET HARAJUKU ASIA", "MINOH BEER BATON", "KINTO TRAIL TUMBLER",
   "SAKE MIYOSHI 90", "SUIT SQUARE SEIJINBIKI VISUAL23", "NECO ASU POSTER".
   Bottom of this view: a pill reading "New Work" at bottom left, a large title marquee along the bottom edge repeating the same 28
   titles, and "© 2026" at bottom right.
3. Project slideshow (the main, settled state, reached after the intro and by scrolling): each project fills the whole viewport with
one large image, in the same order as the index list above. Projects seen in full, verbatim titles with what was shown: "SONY PARK
100. 80. 60 EXHIBITION" (colourful translucent hanging discs and shapes on a cream gallery wall, with "100. 80. 60." on a circular
sign); "TESHIMA ART MUSEUM GOODS" (pastel yellow, blue and green cylinders on lavender); "MAAHA CHOCOLATE" (a yellow and red
chocolate bar on pale blue-grey); "MINOH BEER BATON" (green beer bottles and kraft "BATON" boxes); "YORUSHIKA HARU" (bright blue
sky and clouds with large white Japanese characters and two tiny figures on the horizon); "SCRAMBLE SQUARE SUMMER PARTY 24" (flat
illustration of dancing figures, a checkered lantern, and the text "SUMMER, ME, UP! 7.4 THU - 7.31 WED"); "HOTEL MIYAM /
RESTAURANT OTO" (lakeside photograph with a tree and hills); "HITOHI (COMION)" (dark sheer beige curtains with large vertical white
Japanese text "ひとひ"); "SUIT SQUARE SEIJINBIKI VISUAL23" (black-and-white photographs of a father and son in suits with Japanese
text). The header, "New Work" pill, bottom marquee and "© 2026" persist over the images. The other 19 projects were NOT seen in
full — their titles above are the only verified content for them.
4. There is no other section and no page bottom. No studio intro or tagline, no About/News/Contact text, no client list, no contact
form, no newsletter, no footer block. Scrolling loops through the 28 projects indefinitely.
Studio context (from Sable & Co West's own English facts pages, sablecowest.example — NOT homepage copy, kept here only as verified background):
"Sable & Co West Inc. (Sable & Co West) is a creative studio in Meguro, Tokyo, Japan, founded in 2013 by creative director and art
director Atsushi Ishiguro." Address: "Kubo Bldg. 501, 1-7-4 Ohashi, Meguro-ku, Tokyo 153-0044, Japan". Scope: "creative direction,
art direction and design, and in most projects it works end to end from planning to design." Fields: "Art direction, creative
direction, branding and corporate identity, graphic design, package design, advertising including newspaper ads, campaign visuals for
commercial facilities, editorial, illustration, typography, signage and exhibition graphics, digital". Verified projects on the facts
pages: "DEAR MILK 23/24/25" (Meiji, Tokyo Governor's Award 2025), "SCRAMBLE SQUARE SUMMER PARTY 24" (Shibuya Scramble Square,
2020–2024), "PARCO VALENTINE AND WHITEDAY", "LUMINE JRE POINT / ONE LUMINE" (2017–2024), "SUIT SQUARE CHANTOWA SERIES 25"
(2018–2025), "SAKE MIYOSHI" (Abunotsuru Sake Brewery, 2016–2023; Graphis Gold 2018 and 2020), "IPSCISS" (hair-care brand,
2024–2025), "MITSUBISHI ELECTRIC CORPORATION 100TH LOGO" (2020), "STARBUCKS SIGNAGE" (first Greener Store, 2023). Social:
"Instagram @ouwn_studio", "X @ai_ouwn". None of this text appears on the homepage and none of it belongs in the homepage rebuild.
### 4. COMPONENT AUDIT
Verified in the browser: fixed header (wordmark + comma-separated nav, no hamburger, no search); two-column index title list (14 +
14) flanking a large empty central preview area; thin progress line centred beneath it; "New Work" pill bottom left; bottom marquee
along the bottom edge (a wrapping block of all 28 titles whose first line sits slightly indented from the left edge while later lines
start at the left edge; its right and bottom edges are clipped); "© 2026" bottom right; full-screen slideshow (one full-bleed image
per project, edge to edge, with the same fixed header, pill, marquee and copyright overlaid). Hover: hovering a project title — in
the index list or in the bottom marquee — immediately swaps the image to that project (e.g. hovering "SONY PARK" in the index showed
a pale preview of a grey book spine in the centre; hovering "TESHIMA" in the marquee switched the full screen to the pastel
cylinders image); the marquee words are individually hoverable/clickable. No cards, grids, buttons (other than the "New Work" pill),
forms, or footer block. The old audit's "project grid of titled work cards" and "project detail pages" were inferences from the text
fetch and the facts pages — they do NOT exist on the homepage as observed.
### 5. RESPONSIVE DESIGN AUDIT
Responsive design: not verified — only one desktop viewport was observed in the browser on 22 Nov 2026; no mobile, tablet or
narrow-viewport behaviour was observed or tested. The two-column index list, the wrapping bottom marquee and the full-screen
slideshow are the main unverified reflow risks.
### 6. DESIGN QUALITY & PROFESSIONALISM
The strongest innovation score in the lower half of this batch (INN 7.67, the highest of its three scores) fits a studio whose real
distinction is graphic craft — Tokyo TDC selections, Graphis Golds, a Governor's Award — rather than web spectacle. The site's
restraint is deliberate: it lets the work speak, and the scroll-captured infinite slideshow is a confident, distinctive interaction
rather than a conventional portfolio grid. The risk is opacity: a first-time visitor sees no navigation until the intro finishes, the
index titles are very low contrast pale grey on white and hard to read, and there is no explanatory copy anywhere on the homepage —
a visitor who cannot read Japanese or wait out the intro gets almost nothing about the studio.
### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
Observed in the browser: every project image seen rendered fully and sharply, with no error pages, blank areas or failed assets.
(The browser tool reported 0 HTML <img> elements — the images are delivered as background/canvas imagery, not <img> tags — but all
visuals displayed.) Load intro takes roughly 8–10 seconds before the view transitions on its own from the white index to the first
project's full-screen image. Genuine visual issues, most of which appear to be deliberate design choices: (a) the nav links are
invisible in the opening index state — a first-time visitor sees no navigation until the intro finishes; (b) the index titles are
very low contrast pale grey on white and hard to read; (c) the bottom marquee is clipped at the right and bottom edges, cutting
words mid-word (e.g. "EX", "LAF", "NECO ASU POSTER" partly off-screen); (d) the "New Work" pill sits on top of the marquee block
at bottom left; (e) the "0 — 100" counter stays at 100 after loading and does not track scrolling through the loop (it behaves as a
loading counter, not scroll progress); (f) there is no footer or page bottom — scrolling never reaches an end, it loops the
slideshow. Accessibility risks, not verified as failures beyond what is listed: background/canvas imagery may lack alt text, and the
JS-only rendering means a text reader sees almost nothing.
### 8. COMPETITIVE DESIGN ANALYSIS
Sable & Co West (UI 7.45) sits beside Wayne Studio (7.50) and hardy (7.57) in the mid-7s cluster, but its profile differs: its INN 7.67 leads
its own scores, while the others lead on UI. Its real competitors are Tokyo graphic studios, where its award record (13 Tokyo TDC
selections 2021–2023, JAGDA New Designer Award nominations 2022 and 2023) is the differentiator — none of the other four sites in
this batch can match that print-design pedigree. Against conventional portfolio sites, the infinite full-screen slideshow is the
differentiator: no grid, no cards, no sections — the work fills the whole viewport and the index is the only navigation.
### 9. IDENTIFY ALL DESIGN PROBLEMS
1. JavaScript-only homepage renders as near-empty text — location: homepage; impact: text readers, search engines and this audit see
only "New Work"; priority High; recommendation: server-render the work grid and add plain-text fallbacks. 2. Almost no explanatory copy
on the homepage — location: homepage; impact: new visitors cannot tell what Sable & Co West does; priority Medium; recommendation: add one short
scope line under "New Work". 3. Japanese-first content — location: whole site; impact: international visitors rely on the facts pages;
priority Low; recommendation: link the English facts pages from the homepage. 4. No verified contact route — location: footer; impact:
enquiries have no clear path; priority Medium; recommendation: add a visible contact/email link. 5. Responsive and accessibility
behaviour unverified — location: whole site; priority Medium; recommendation: test at mobile width with JS disabled.
### 10. IMPROVEMENT RECOMMENDATIONS
Server-render the "New Work" grid with titles and years; add the one-line scope statement to the homepage; link the English facts pages
prominently; add a contact link in the footer; keep the minimal visual system — it is the brand.
### 11. FINAL DESIGN AUDIT REPORT
A. Overall: a restrained, work-first Tokyo studio site whose craft outshines its web accessibility — now verified in a live browser
as a single-screen infinite slideshow, not a multi-section page. B. Visual: minimal, spacious, image-led; white index with pale grey
titles, full-bleed colour slideshow, inverting bottom marquee; described, no hex published. C. UI/UX: the work is the homepage —
fixed header, two-column index of 28 titles, full-screen slideshow that loops forever; no About/News/Contact text, no form, no
footer beyond "© 2026". D. Layout: index view (28 titles, progress line, "New Work" pill, marquee, "© 2026") → slideshow (28
full-screen images in index order, 9 seen in full); no other sections, no page bottom. E. Components: fixed header, index list,
progress line, pill, wrapping marquee, full-screen slideshow with hover-to-swap; no cards, grids, buttons (other than the pill),
forms or footer block. F. Responsive: not verified (see §5). G. Issues: JS-only rendering now RESOLVED as a fetch artefact (§9 item
1 stale — homepage renders fully in a live browser); no scope line (§9 item 2, still stands); Japanese-first content (§9 item 3,
still stands); no contact route on the homepage (§9 item 4, still stands — "Contact" nav link not opened); responsive unverified
(§9 item 5, still stands); low-contrast index titles, nav invisible until the intro finishes, clipped marquee, counter stuck at 100
after load. §9–§10/ROBUSTNESS NOT edited per instruction — §9 item 1 and §10 ("server-render the grid") are now stale against the
browser observation: the homepage is a scroll-captured slideshow, not a grid, and it renders fully. H. Roadmap: verify the nav pages
(About/News/Work/Contact), verify the 19 unseen slideshow projects, verify mobile, add alt text for the canvas imagery. I. Design
system: small precise labels, large project titles, wide margins, white ground, full-bleed colour imagery — consistent and quiet.
J. Final recommendation: rebuild as the single-screen infinite slideshow it is — white index, then 28 full-screen images in index
order — with the verified 28 titles and no invented sections. Scores 1-10: Visual Quality 7, UI Consistency 8, UX Quality 7,
Typography 7, Layout 7 (layout now fully verified in the browser, though unconventional), Accessibility 5, Responsive Design —
(not verified), Overall Professionalism 7.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
COLOURS: plain white index background with near-black text and very pale light-grey project titles (low contrast, as observed);
slideshow images provide the colour — full-bleed colour photography and illustration, a different palette per project; bottom marquee
black text over light images, white text on a solid black band, with the current project's name highlighted by inversion (white text
on a black rectangle, or black text on white when the band is black); "New Work" pill with a thin black outline and black text on
white/transparent fill. Described, no hex published — near-white background, near-black text, no strong accent; do not invent a
published palette. TYPOGRAPHY: described, no font name published — "Sable & Co West" wordmark in an elegant high-contrast serif (Times-like),
about 30 px centred in the index view and about 22 px at top left in the slideshow; nav "Work, News, About, Contact" in clean
sans-serif, about 14 px, regular weight, comma-separated; index project titles sans-serif, about 13 px, regular weight, all caps,
pale grey, line-height about 1.6, in two columns; progress line "0 — 100" sans-serif, about 12 px; bottom marquee sans-serif,
medium/bold, about 28 px, all caps, tight leading, wrapping across the full width; "New Work" pill and "© 2026" sans-serif, about
12 px; Japanese and English side by side where verified (text inside the project images is part of the artwork). LAYOUT (one screen,
two states — NOT a multi-section page): 1. Header (fixed): wordmark "Sable & Co West" and navigation "Work, News, About, Contact" (commas
after Work, News and About). At first load the wordmark is centred at the top and the nav is not visible; once the intro finishes,
"Sable & Co West" docks at the top left and "Work, News, About, Contact" appears at the top right. No hamburger, no search. 2. Intro / index
view (the opening screen, white background): two columns of small project titles, with an empty preview area in the centre and a thin
progress line under it reading "0 — [number]". The 28 titles, in index order, verbatim — left column: "SONY PARK 100. 80. 60
EXHIBITION", "NEWOMAN TAKANAWA 26", "TESHIMA ART MUSEUM GOODS", "YORUSHIKA MARTIAN", "GOOVI 2025 AW", "SAKURA STAGE 1ST",
"HITOHI (COMION)", "SEKISUI HOUSE HOUSE TO HOUSE", "MAAHA CHOCOLATE", "GOOVI 2025 SS", "SHIOMER", "MINI STOP BE SOFT TODAY",
"SEKISUI HOUSE 5 TREES PROJECT", "HOTEL MIYAM / RESTAURANT OTO"; right column: "KINTO FUTO", "OPEN AIR TOBI SHOP", "IPSCISS
VISUAL", "KOYAMA TOFU", "URBAN RESEARCH 25", "YORUSHIKA HARU", "IPSCISS", "SCRAMBLE SQUARE SUMMER PARTY 24", "LAFORET HARAJUKU
ASIA", "MINOH BEER BATON", "KINTO TRAIL TUMBLER", "SAKE MIYOSHI 90", "SUIT SQUARE SEIJINBIKI VISUAL23", "NECO ASU POSTER".
Bottom of this view: a pill reading "New Work" at bottom left, a large title marquee along the bottom edge repeating the same 28
titles, and "© 2026" at bottom right. 3. Project slideshow (the main, settled state): each project fills the whole viewport with one
large image, in the same order as the index list. The 9 projects seen in full: "SONY PARK 100. 80. 60 EXHIBITION" (colourful
translucent hanging discs and shapes on a cream gallery wall, with "100. 80. 60." on a circular sign); "TESHIMA ART MUSEUM GOODS"
(pastel yellow, blue and green cylinders on lavender); "MAAHA CHOCOLATE" (a yellow and red chocolate bar on pale blue-grey); "MINOH
BEER BATON" (green beer bottles and kraft "BATON" boxes); "YORUSHIKA HARU" (bright blue sky and clouds with large white Japanese
characters and two tiny figures on the horizon); "SCRAMBLE SQUARE SUMMER PARTY 24" (flat illustration of dancing figures, a
checkered lantern, and the text "SUMMER, ME, UP! 7.4 THU - 7.31 WED"); "HOTEL MIYAM / RESTAURANT OTO" (lakeside photograph with a
tree and hills); "HITOHI (COMION)" (dark sheer beige curtains with large vertical white Japanese text "ひとひ"); "SUIT SQUARE
SEIJINBIKI VISUAL23" (black-and-white photographs of a father and son in suits with Japanese text). The header, "New Work" pill,
bottom marquee and "© 2026" persist over the images. The other 19 projects are represented by their index titles only — do not
invent imagery or copy for them. 4. There is no other section and no page bottom: no studio intro or tagline, no About/News/Contact
text, no client list, no contact form, no newsletter, no footer block beyond "© 2026". Scrolling loops through the 28 projects
indefinitely. ANIMATIONS & INTERACTIONS (required): load intro — a counter counts 0 → 100, the index titles reveal with a
left-to-right wipe (appearing clipped mid-word during the reveal), the logo moves from centre to top left and the nav fades in; after
roughly 8–10 seconds the view transitions on its own from the white index to the first project's full-screen image; scroll wheel is
captured — scrolling advances or reverses through the 28 full-screen images (about one project per page of scrolling), with
crossfade/slide transitions, and wraps around (scrolling up past SONY PARK returns to the end of the list); the marquee's inverted
highlight sweeps across the titles to mark the current project; hovering a project title — in the index list or in the bottom
marquee — immediately swaps the image to that project; the marquee words are individually hoverable/clickable; no video, no audio,
and no automatic advance between projects once settled. ROBUSTNESS (required, a fix from the audit): the "New Work" grid must be
fully server-rendered in plain HTML — titles, clients and years visible with JavaScript disabled — fixing the audit's top issue, the
JS-only homepage that rendered as near-empty text. RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or
components beyond this description.
