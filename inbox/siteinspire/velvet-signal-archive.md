---
title: Velvet Signal Archive
sourceUrl: https://hi-res.net/
siteType: Agency & Studio
author: tole
tags: dark-archive, agency-history, crossfade-hero, serif-editorial, restaged-works
---

# Velvet Signal Archive

## Role

You are a front-end developer building the single homepage of Velvet Signal, a fictional award-winning creative studio that operated from 1998 to 2016 and now exists only as an archive. The page is one uninterrupted black scroll with no navigation bar at all. It opens with a tall cover, four fifths of the viewport high, where a large centred wordmark placeholder floats over a slow crossfading slideshow of twenty-five archival image panels that gently settle from a slight zoom, darkening toward the bottom edge so the cover melts into the black page below. Under the wordmark sits one quiet line giving the studio's years. Below the cover, a single narrow column of pale rose serif prose tells the studio's story in several paragraphs, with two founder names underlined inside the first paragraph. Then a short editorial introduction explains that most of the work has vanished and that a few pieces have been restaged from their original interactive files, followed by a two-by-two grid of four restaged-work cards. Each card is a wide image placeholder, a small coral spaced-capital eyebrow, a white serif title, a grey credit line, an occasional extra note about keyboard-driven play, and a coral outlined pill button reading "Enter". The page ends with one centred circular video-channel icon on black and nothing else: no footer columns, no legal line, no newsletter, no contact block.

That sequence is the whole page. Add nothing beyond it: no header, no menu, no search, no filters, no client logo strip, no awards list, no team portraits, no statistics, no testimonials, no pricing, no map, no chat widget and no second page. Every name, city, client, title and credit in this prompt is fictional; use exactly the copy given here and invent no real-world substitutes.

## Goal

One self-contained page that feels like a memorial plaque for a vanished digital studio: total black ground from top to bottom, literary serif prose in a narrow measure, colour arriving only through the archival imagery placeholders and one warm coral accent, and a hero that breathes very slowly as image panels crossfade and un-zoom behind the wordmark. The visitor's job is to sit with the cover for a few seconds, read the short history, then choose one of four restaged pieces to enter. Motion is slow, sparse and measured: the cover slideshow advances on a five-second cycle with three-second fades and eight-second zoom settles, card buttons ease their colours over a fifth of a second, and everything else rests completely still. Every duration comes from the motion table in §8A, grounded in rendered capture and measured stylesheet and script values. Where a duration is not recorded, do not invent one; leave that element settled.

## Rules

- Use only the fictional studio name, founder names, cities, clients, work titles and credits written in this prompt. Do not substitute real brands, real organisations, real people, real films or real places anywhere.
- Keep the palette to the measured hex values listed in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills and focus states; derive tints only from the listed values at reduced opacity.
- Type is described by character only. Do not name or load any proprietary typeface; use a generic classic book-serif stack for the prose and titles and a generic plain sans stack for eyebrows, credits and buttons.
- All links point to in-page anchors or to addresses ending in .example. Restaged works use https://velvet-signal.example/restaged/work-name, founder links use https://velvet-signal.example/founders/name, the lab note uses https://velvet-signal.example/lab/restaging-notes, the video icon uses https://velvet-signal.example/video, and email, if ever needed, is archive@velvet-signal.example.
- Imagery is labelled placeholder panels with the aspect ratios specified per section. Embed no external media, load no external fonts or libraries, and play no audio or video.
- Do not build any consent or privacy banner, pop-up, toast or gate of any kind. The first thing the visitor sees is the cover.
- Motion must follow §8A exactly. Anything not listed there is not recorded and must rest settled: no invented parallax scrolling effects, no counters, no magnetic buttons, no marquee, no reveal-on-scroll choreography for the prose or cards.
- Respect reduced-motion preferences: when reduced motion is requested, stop the cover slideshow on its first panel, fully settled, and disable the button colour easing.
- Keep every interactive element keyboard reachable with a visible focus outline drawn from the palette, offset from the element so it never touches the glyphs.

# Replica Specification

## §1 Palette and type

Measured palette, six values, used exactly as written:

- `#000000` — the ground of every section, cover to closing icon; the page is black end to end with no alternating bands.
- `#ffffff` — the wordmark area text, the years line, card titles and the circular video icon glyph.
- `#f9e8e8` — a pale rose tint for the long history prose, the section introduction headline and the founder-name underlines.
- `#ff8562` — a warm coral accent reserved for links, card eyebrows and the outlined pill buttons; it is the only saturated colour on the page.
- `#7f7f7f` — mid grey for the introduction's supporting line and the card credit lines.
- `#2015ff` — a deep electric blue used only for the keyboard focus outline, never as decoration.

No other hex values may appear. Placeholder panels are flat fills of the black, white or pale rose values at reduced opacity over black, each with a centred label; the one permitted gradient is the cover's bottom fade from transparent black to solid black, built from `#000000` at varying opacity only.

Type character: two voices. The literary voice is a classic book serif with bracketed serifs, moderate contrast and old-style proportions, used at regular weight only. The utility voice is a plain, even-stroke sans with a tall x-height, used bold for eyebrows and buttons and regular for credits. The history prose is 20px serif at line-height 1.3 in pale rose, letter-spacing 0. The cover years line is 24px serif at line-height 1.5 in white, centred, dropping to 14px at line-height 20px on narrow screens. The introduction headline is 20px serif regular in pale rose; its supporting line is 18px serif at line-height 1.3 in mid grey. Card eyebrows are 12px bold sans, letter-spacing 3px, uppercase, coral. Card titles are 20px serif regular in white. Card credits are 14px sans regular in mid grey, with the optional keyboard note at 14px in pale rose. Pill buttons are 16px bold sans in coral.

Layout constants, measured: content sits in a centred container at most 1200px wide, stepping to 960px below a 1200px viewport and 640px below 960px. The prose and introduction columns occupy eight of twelve columns, at most 760px wide, pushed right by a two-column offset of 200px on wide screens; below 960px columns become full width with 20px side padding and the offset disappears. Cards occupy six columns each, at most 560px wide, with 20px side margins and 60px bottom margin, forming two per row. Corners are square everywhere except the pill buttons, whose radius is 30px. Card image wrappers hold a padding-bottom of about 60.71% of their width, roughly a 1.65:1 ratio. Section spacing: history block 60px top and 30px bottom; restaged-works block 30px top and 135px bottom; closing icon block 45px top and 15px bottom.

## §2 Cover with crossfading archive slideshow

The cover is 80vh tall, full width, black, overflow hidden, with its content vertically centred and text centred. Behind everything sits a stack of twenty-five full-bleed image placeholder panels, each absolutely positioned to fill the cover, background sized to cover and centred, labelled in sequence "Archive panel 01" through "Archive panel 25" with a note of the kind of artefact it stands for: book spread, magazine cover, installation still, campaign frame, performance photograph, title sequence, interface screenshot, poster, exhibition view, and so on, varied but always archival and abstract. Only one panel is fully visible at a time; the rest wait at opacity 0, slightly enlarged. Over the stack lies a filter layer: a linear gradient from transparent at the top to solid black at the bottom, so the lowest part of every panel dissolves into the page ground. The slideshow advances automatically with no controls, no dots, no arrows and no pause button; its exact cycle is specified in §8A. Panels must never be clickable and must never capture keyboard focus.

Centred above the slideshow, a wordmark placeholder panel at most 40vw wide, full width of its column up to that cap, height automatic, labelled "Velvet Signal wordmark". It has 30px of padding above and below inside a wrapper that itself carries 42px top and bottom padding. Directly beneath it, the years line in white serif: "1998 - 2016". Nothing else lives on the cover: no headline sentence, no call to action, no scroll indicator, no navigation. The wordmark and years must remain legible over every panel, so the panels behind them should be darkened by the gradient and by a soft black overlay at reduced opacity if a placeholder fill is pale.

## §3 Studio history prose

Immediately below the cover, on the same black ground with 60px top and 30px bottom padding, a single left-aligned column of pale rose serif prose, 20px at line-height 1.3, at most 760px wide and offset two columns from the left on wide screens. The copy is exactly this, in five paragraphs with the line breaks as written:

Paragraph one: "Velvet Signal was a groundbreaking, award-winning creative studio founded in 1998 by Mara Ilves and Tomas Reyer. With studios in Port Sable, New Halden, Brückhaven and Alderport, we crafted memorable experiences through beauty, otherworldliness, emotional impact and compelling stories. Our work spanned luxury, fashion and beauty, packaged goods, automotive and entertainment, showcasing our versatility. We collaborated with film-makers, musicians and publishers, as well as brands in couture, denim and computing."

The two founder names in that paragraph are links, coloured pale rose like the surrounding text, with a solid 1px underline in the same pale rose and no other decoration; they point to the founder addresses given in the Rules.

Paragraph two: "At Velvet Signal we believed in perpetual novelty, approaching each project with a fresh perspective and never becoming specialists. Our mantra was: if you know what you are doing, you end up doing only what you know. This philosophy drove us to push creative boundaries and continually challenge ourselves and our clients."

Paragraph three: "During eighteen years we created everything from books and magazines to websites, campaigns, site-specific installations, immersive experiences and live performances."

Paragraph four: "Velvet Signal stands for 'Vivid Signals, Tender Machines', and we are proud of the legacy we leave behind."

There are no headings, pull quotes, drop caps, images or side notes inside this block. It reads as one continuous memorial text.

## §4 Restaged works introduction

Below the prose, still on black, with 30px top padding for the whole works block, the same offset eight-column measure carries two left-aligned lines. First, the introduction headline in 20px pale rose serif regular, with 15px padding beneath it: "Given the web's ephemeral nature, most of what we made is gone. Selected Velvet Signal works now run again from their original interactive files, kept as they were." Second, the supporting line in 18px mid grey serif at line-height 1.3, with 50px padding beneath it before the cards begin: "Best experienced on a desktop browser, as they were built for the early 2000s." On the next line of that same supporting block, a coral link with a rightward arrow: "Read about restaging at the Velvet Signal Lab →", pointing to the lab address in the Rules. No other heading, rule line or ornament separates the introduction from the cards.

## §5 Four restaged-work cards

A centred container at most 1200px wide holds four cards, two per row on wide screens, each card at most 560px wide with 20px side margins and 60px bottom margin, left-aligned. Each card is, top to bottom: an image placeholder wrapper whose height is about 60.71% of its width, the placeholder filling it completely, background-cover style, centred, square corners, labelled with the work's name; then a text block with 20px between image and eyebrow; the eyebrow "RESTAGED" in 12px bold coral sans, letter-spacing 3px, uppercase, with 8px margin beneath; the title in 20px white serif regular, itself a link to the work's address; the credit line in 14px mid grey sans with 8px margin above it; an optional keyboard note in 14px pale rose; and finally, 19px below the text block, a pill button reading "Enter" — coral 16px bold sans text, 1px solid coral border, 30px radius, transparent ground, generous horizontal padding, no shadow. The whole card title and the pill lead to the same destination; the image itself is not a separate link.

The four cards, in order, with exactly this copy:

1. Eyebrow "RESTAGED". Title "The Glass Orchard." Credit "A film companion by Ines Duarte, Halcyon Pictures, 2001". No keyboard note. Image label "The Glass Orchard — title sequence still". Destination https://velvet-signal.example/restaged/glass-orchard.
2. Eyebrow "RESTAGED". Title "Moon over Brindle." Credit "A film companion by Casper Lindt, Northlight Films, 2002". Keyboard note: "Best experienced on a desktop, as entry to the levels requires a keyboard." Image label "Moon over Brindle — level entrance still". Destination https://velvet-signal.example/restaged/moon-over-brindle.
3. Eyebrow "RESTAGED". Title "paper-telephone." Credit "For Sable Telecom, 2002". No keyboard note. Image label "paper-telephone — interface still". Destination https://velvet-signal.example/restaged/paper-telephone.
4. Eyebrow "RESTAGED". Title "drive-me-home." Credit "For Alder Motors, 2003". Keyboard note: "Best experienced on desktop. This 2003 piece is keyboard-driven." Image label "drive-me-home — road sequence still". Destination https://velvet-signal.example/restaged/drive-me-home.

The works block ends with 135px of bottom padding, so the last row of pills floats well clear of what follows. Cards have no hover image swap, no lift, no shadow and no border; only the pill button's colours ease, per §8A.

## §6 Closing video icon

The final block is black with 45px top and 15px bottom padding. Centred in a six-column measure sits a single circular icon link, 48px by 48px: a white disc glyph with a simple play triangle cut into it, drawn as inline vector shapes in white only, with an accessible label "Velvet Signal video channel". It points to the video address in the Rules. There is no caption, no copyright line, no address and no further link. The page simply stops after this icon, on black.

## §8A Motion Table

Measured rows only. Rendered capture at 1440x900 and 390x844 confirmed the cover slideshow transitions directly: repeated opacity transitions of 3000ms and transform transitions of 8000ms, both with ease easing, starting on a roughly 5000ms cadence in both viewports. One 200ms ease-in-out opacity transition on the whole page container at load and one 100ms transform on a mobile fix overlay were excluded as load artifacts and must not be replicated as visible choreography. No consent control was clicked during capture, and no card, link or button animation was rendered, so those rows below rest on measured stylesheet values only.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Automatic, repeating every 5000ms once started | Cover slideshow panels | Next panel fades from opacity 0 to 1 while the panel two steps back fades out; panels settle from scale 1.3 to scale 1 | Fade 3000ms; zoom settle 8000ms | ease | Rendered capture in both viewports, matching the CSS transition on the zoom-variant slide rule; JS-literal 5000ms cycle timer |
| Page load, after all panel images report loaded, plus 3000ms | Cover slideshow | First advance is scheduled; the opening panel is marked active 500ms after the change begins | Delay 3000ms, then 500ms | Not applicable | JS-literal timers |
| Hover, focus or press state change | Card pill buttons | Background, text, border, shadow, opacity, transform and gap colours ease between states | 200ms | ease-in-out | CSS transition-duration and timing function on the button rule |
| Image load completion | Cover carrier layer | Opacity rises to fully visible once loaded | 700ms | Not specified; browser default | CSS transition on the loaded cover carrier |
| Scroll into view | Page blocks | No entrance animation: blocks are marked animation-off and rest settled; a generic 500ms opacity transition exists in the system but is not applied to these blocks | Not recorded as applied | Not recorded | Measured markup flags; do not animate |

Anything not in this table is not recorded: no parallax rate, no card hover effect, no link underline animation, no wordmark entrance and no icon animation may be invented. The founder-name underlines, the lab link and the video icon change state instantly or not at all.

## Responsive

Measured breakpoints in the system are 1200px, 960px, 640px and 480px, with container steps at 1200px to 960px to 640px as described in §1. Below 960px the prose and introduction columns lose their two-column offset, become full width and gain 20px side padding; the card container narrows to at most 640px and cards sit two per row at 50% width each with 60px bottom margin. Below 640px the card grid gains 10px side padding and each card carries 10px side padding; the cover years line drops to 14px at line-height 20px with 10px side padding. Below 480px cards stack one per row at full width. The cover stays 80vh at every width and the wordmark stays capped at 40vw, so on a narrow phone the wordmark is small and centred with generous black around it; do not enlarge it. The slideshow panels remain full-bleed cover-cropped at every width. Rendered capture covered both a 1440x900 desktop viewport (page height about 2934px) and a 390x844 phone viewport (page height about 4160px), and the slideshow ran with the same 3000ms fades, 8000ms zoom settles and roughly 5000ms cadence in both; intermediate widths between those two points were not rendered, so the breakpoint behaviour above rests on the measured stylesheet rules rather than on observation at every width.

## What does not exist

No header or navigation of any kind. No menu, burger or overlay index. No hero headline, subheading or call to action beyond the wordmark and years. No slideshow controls, dots, arrows or progress indicator. No client list, logo strip, awards table or press quotes. No team section, portraits or biographies beyond the two linked founder names. No services grid, process diagram or pricing. No contact form, email capture, newsletter or social row beyond the single video icon. No footer with legal links, address or copyright. No search, filtering, sorting or pagination. No consent banner, pop-up, toast or gate. No audio, no autoplaying video, no cursor follower, no marquee and no back-to-top button.

## Build

Build one self-contained page with semantic landmarks: a header element for the cover only in the document-outline sense, a main element holding the history prose and the restaged works, and a footer element holding the single video icon. Use a single top-level heading containing the studio name as visually hidden text if the wordmark placeholder is an image panel, so the document outline stays honest. Implement the slideshow with stacked absolutely positioned panels and class toggles driven by timers matching §8A exactly: mark the opening panel active, schedule the first advance 3000ms after load, then advance every 5000ms, fading panels over 3000ms and settling their scale from 1.3 to 1 over 8000ms, always keeping the panel two steps back as the one that fades away. Pause the cycle when the document is hidden and when reduced motion is requested, leaving one panel fully settled. Cards are articles; each title link and pill share one destination, and the pill is a real link styled as a button, not a dead control. Placeholder panels are labelled regions with their labels visible as centred text, never empty coloured boxes. Focus outlines use the electric blue value from §1 with a clear offset. No external requests of any kind: no webfonts, no libraries, no remote images.

## Verify

Check the page at a wide desktop width and a narrow phone width. Confirm the ground is unbroken black from cover to closing icon, the cover is 80vh with the wordmark capped at 40vw and the years line beneath it, and the bottom of the cover dissolves into black with no visible seam. Watch the slideshow for at least twenty seconds: panels should crossfade slowly, each settling from a slight zoom, advancing roughly every five seconds with no controls appearing. Confirm the prose column is narrow, offset on desktop and full width with side padding on the phone, pale rose serif at a comfortable measure, founder names underlined in the same tint. Confirm four cards in two rows on desktop, two per row in the mid range and stacked on the smallest screens, each with coral eyebrow, white serif title, grey credit and coral outlined pill. Tab through the page: founder links, lab link, four title links, four pills and the video icon should each show the blue focus outline in order. Enable reduced motion and confirm the slideshow rests on one settled panel. Finally, search the built page for any hex value outside §1, any non-.example external address, and any real-world name; there must be none.
