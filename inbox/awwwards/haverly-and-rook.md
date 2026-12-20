---
title: Haverly & Rook
sourceUrl: https://fiasco.design/
siteType: Agency & Studio
author: tole
tags: agency, brand, yellow, portfolio, editorial
---

# Haverly & Rook

## Role

You are a front-end developer building the website of Haverly & Rook, a brand and digital studio. The site has two views in one page. The homepage opens in its final visible state on a pale grey-green field: a top bar with a heavy black wordmark on the left, six small navigation links and a static clock on the right, then a very large, light, centred headline, then a wide dark showreel panel. Below that come a selected-works section with four large project cards, a centred statement about brands and connection, a concept-to-craft section with a short paragraph and an approach link, a related-insights section with seven article cards, and a footer that asks about the visitor's next project. The second view is a project page for Voltmere, a home-energy brand: the same top bar, a pale warm hero holding a centred logo-construction graphic of black lines and orange squares with a pill at its centre, the project name, four tags and a one-line summary, then four short headed sections, an inert case-study button, and a quiet footer with two policy links. The first project card on the homepage switches to the project view; the wordmark switches back. Every other link and button is inert, because where it leads was never verified. No real photography, video, or audio is loaded anywhere: every image and film area is a labelled placeholder panel in a flat measured colour or a tone described in words.

## Goal

The site should feel calm, confident, and quietly emotional, like a studio that believes feeling is a business tool. Most of the homepage is pale and spacious, with black text set very large and very light, so the words themselves are the visual event. Against that calm, two saturated colours do the shouting in small doses: a bright, almost fluorescent yellow that belongs to the opening moment and to small accents, and a strong orange that belongs to the energy project and its construction marks. A soft lemon and a warm peach soften those two poles for card grounds and the project hero. The dark showreel panel is the one heavy block on the homepage, a wide black rectangle that anchors the pale hero above it. Type carries the personality: a heavy, tight wordmark, a thin oversized headline, and small plain labels for navigation, tags, and metadata. Motion is quiet and brief: project-card overlays fade over 200 ms, placeholder image panels fade in over 1,000 ms, and lazily revealed panels follow over 800 ms after a 200 ms delay, all exactly as recorded in the motion table. Several of the reference site's larger moving parts are deliberately held still in this build, so the finished page should feel settled and readable, with nothing looping, ticking, or autoplaying.

## Rules

- Use only the fictional studio, projects, articles, people, and copy in this prompt. Invent no further projects, clients, articles, dates, statistics, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a named colour word, or one of the seven at partial opacity.
- Motion must follow the motion table exactly: the 200 ms project-card overlay fade, the 1,000 ms image-panel fade, and the 800 ms lazy-panel fade after its 200 ms delay are built; where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier.
- The page opens in its final visible state. No full-screen intro, loading screen, curtain, or rising shape is built, even though an opening sequence exists in the reference.
- The showreel is a still dark panel. No video element, autoplay, play button behaviour, or sound exists anywhere.
- The logo-construction graphic on the project view is static in its final state: black lines, orange squares, and the central pill, with no drawing, drifting, or looping.
- The clock in the top bar is static text. It does not tick, update, or read the visitor's time.
- No ticker or marquee strip is built, even though a ticking list exists in the reference styles; nothing on the finished page scrolls sideways on its own.
- Every navigation link, footer link, policy link, and button other than the first project card and the wordmark is inert. They are real, focusable controls that simply do nothing when activated.
- Every photograph and film area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact-style text allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, in either view.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#1d1e19` — off-black, a very dark grey-green. All main text, the wordmark, the dark showreel panel, the construction lines, and the footer ground where a dark ground is used.
- `#f8f9f3` — off-white, a barely warm white. Card grounds, the lightest page ground, and text reversed out of the dark panel.
- `#e9eae2` — pale grey-green. The homepage hero field and the main page ground behind the pale sections.
- `#fff714` — bright yellow, almost fluorescent. Small accents only: a tag, a rule, a hover wash where specified, and the memory of the opening moment; never a full screen.
- `#ecf662` — soft lemon. A gentler yellow-green for one project card ground and small highlights that should feel warm rather than electric.
- `#fd6b01` — strong orange. The construction squares on the project view, the energy project's accent, and small markers.
- `#ff9e57` — warm peach. The project hero wash and soft placeholder fills where a tan or beige tone is needed.

Black and white may be used plainly, and any other tone — a mid grey for hairlines, a tan for a placeholder, a muted green for a card — is described in words and mixed from the seven above or from black and white at partial opacity. Add no further hex for any of them.

Type has three characters. The wordmark uses a heavy, bold, tight sans-serif, set compact and lowercase-feeling even where the letters are mixed case, with almost no letter-spacing. Headlines use a light, thin, large sans-serif with tight line-height: the hero headline is oversized and centred, section headings are large but calmer, and the project name on the second view is large and confident. Navigation, body copy, tags, metadata, and buttons use a small, plain, neutral sans-serif at a comfortable reading size, with tags and eyebrows sometimes uppercase and lightly letter-spaced. No proprietary font name is specified; choose freely available faces with those three characters — heavy and tight for the mark, light and large for headlines, plain and small for everything else.

## Header

A slim top bar sits at the very top of both views, on the same pale ground as the hero below it, with no shadow and no dividing rule heavier than a hairline. On the left is the wordmark "Haverly & Rook" in the heavy tight sans-serif, black, compact. On the right, six small plain links in this order on the homepage: "Work", "Services", "Approach", "Studio", "Insights", "Contact". Beside or after them sits the clock, reading exactly "18:54 UK" in the same small plain type; it is static text and never changes. A small "Menu" label also belongs to the header area; on a wide screen the six links are simply visible, and the menu label is the narrow-screen way into the same six links. All six links are inert and lead nowhere. The wordmark is the one working header control: from the project view it returns to the homepage. Hovering the "Work" link spreads its letters apart with wider letter-spacing, fast, well under half a second; the exact duration was not recorded, so the change may be instant or use the shortest transition the browser gives, inventing no number. No hover change is specified for the other five links, the clock, or the wordmark; keep them visually still on hover apart from the cursor.

## Hero

The hero is a tall pale grey-green field with a single centred headline in the light thin sans-serif, set very large across several lines with tight line-height and generous empty space above and below: "A brand and digital studio blending strategy and creative craft to move businesses forward with feeling". There is no subheading, no button, no image, and no scroll cue in the hero; the headline is the whole event. The page is already in this final state when it opens: no yellow screen, no huge wordmark, no rising shape, and no fade or reveal precedes it. The headline does not animate on load, on scroll, or on hover; it is simply there, black on the pale field, readable at once. On a narrow screen the same headline wraps into more, shorter lines, still centred, still light, and still the only element in the field.

## Showreel panel

Directly below the hero sits a wide dark panel, off-black, spanning most of the page width with pale margins at its sides, in a broad cinematic proportion. It stands for the studio's showreel film and is rendered as a still placeholder: a flat dark rectangle with a centred caption in off-white small type reading "Showreel: a fast-cut film of brand work, product screens, and studio moments". There is no video element, no play or pause control that does anything, no progress bar, no sound, and no movement inside the panel at any time. The panel does not expand, open a lightbox, or react to hover or click. It is the heaviest block on the homepage and should stay that way: one quiet dark rectangle between the pale hero and the pale work section.

## Selected works

The section opens with the label "Selected works" in small plain type, then a grid of four large project cards, two across on a wide screen. Each card is a large placeholder panel in a flat measured colour or a tone described in words, with the project name in large type, a one-line summary beneath it, and small tags. The four cards, in order, are these. First, "Voltmere" — "A new brand and digital experience that brings better energy closer to home", tagged "Technology", "Climate", "Brand", and "Brand & Digital", its panel washed warm peach with orange accents; this card is the one working card and switches to the project view. Second, "Ledgerline" — "Launching a new era of agentic planning for a global business platform", tagged "Technology" and "Brand & Digital", its panel a muted blue-grey described in words. Third, "Havenhire" — "A new digital-first identity for a global hiring platform that offers peace-of-mind employment", tagged "Technology" and "Brand & Digital", its panel soft lemon. Fourth, "Marigold Music & Arts Festival" — "An identity and digital experience that captures the emotional energy of performance, place, and community", tagged "Culture" and "Brand & Digital", its panel a warm pink described in words. Each placeholder panel carries a centred caption naming the film or photograph it stands for, for example "Project film: a home-energy app glowing on a kitchen wall" on the first card. The last three cards are inert. Hovering or focusing a card fades its placeholder panel's overlay — a soft wash carrying the caption — in or out over 200 ms with cubic-bezier(0, 0, 0, 1) easing and no delay; that opacity fade is the cards' only movement. There is no hover lift, image zoom, or cursor change beyond the ordinary pointer on the first card. Their colours and layout beyond this description were not verified in the reference, so keep them plain, large, and readable rather than inventing further effects.

## Statement

Below the work grid, a centred statement in the light large sans-serif, on the pale ground, reading in full: "Brands thrive by forging deeper connections with their audience. What we create matters — but what we make possible matters more." Nothing else belongs to this section: no button, no image, no attribution, and no animation. Give it generous empty space above and below so it reads as a pause between the work and the approach sections. The statement is complete as written; do not shorten it, split it, or add a second sentence.

## From concept to craft

This section is headed, in large light type across two lines, "From concept to craft". Beneath the heading, one paragraph in plain body type: "From concept to craft, our dedicated team transforms emotion into expression, distilling bold ideas into standout strategies that elevate brands to new heights." Beneath the paragraph, a single quiet link reading "Our Approach". The link is inert and leads nowhere. A strip of placeholder image panels may sit beside or below the text, each a flat measured colour or a tone described in words with a centred caption such as "Studio photograph: designers pinning brand work to a wall"; the strip does not scroll, slide, or parallax, and carries no captions beyond those placeholder labels; its panels simply fade in over 1,000 ms with cubic-bezier(0, 0, 0, 1) easing as they become ready, the standard image-panel fade of the site. No other reveal or hover effect is specified for this section.

## Related insights

The section opens with the label "Related Insights" and a quiet "View all" link at its edge; the link is inert. Below is a grid of seven article cards. Each card holds a placeholder image panel with a centred caption, the article title in clear medium type, small category tags, and a reading time. The seven cards, in order, are these. "Building tomorrow, together: a new kind of partnership" — tagged "Culture" and "News", "7 mins". "The only rational choice: why emotion is the engine of brand growth" — tagged "Insight", "7 mins". "Introducing Mara: Creative Director" — tagged "Culture" and "News", "9 mins". "Our new showreel: a manifesto in motion" — tagged "News", "4 mins". "Building what's next: our focus for the year ahead" — tagged "News", "6 mins". "Introducing June: Senior Client Partner" — tagged "Culture" and "News", "9 mins". "The emotional edge: why feeling is the future of design" — tagged "Insight", "6 mins". The cards are inert: they open no article, and no article page exists in this build. No hover effect or filtering behaviour is specified. The placeholder panels fade in as they become ready — 1,000 ms with cubic-bezier(0, 0, 0, 1) easing for the standard panels, and 800 ms with an ease curve after a 200 ms delay for the lazily revealed ones — then the grid sits settled, its panels in flat measured colours or tones described in words, varied gently from card to card so the grid feels editorial rather than uniform.

## Footer

The footer opens with a large light heading: "Let's move forward with your next project". Beneath or beside it, two quiet links: "Drop us a line" and "Book a chat". Both are inert; they open no form, calendar, mail client, or chat. If a contact address is shown at all, it is exactly "hello@haverlyandrook.example" and nothing else. Below, the same six navigation words repeat in small plain type — "Work", "Services", "Approach", "Studio", "Insights", "Contact" — all inert, followed by two social labels, "Instagram" and "LinkedIn", also inert, and a "Policies" label, also inert. The last line reads "© Copyright Haverly & Rook 2026". The footer ground may be the pale grey-green of the page or the off-black with off-white text; either way it is quiet, with no newsletter form, no address block, no phone number, and no map. Nothing in the footer animates.

## Project view — header and hero

The project view keeps the same top bar: the heavy wordmark on the left, and six small links on the right in this order: "Work", "Approach", "Studio", "Services", "Insights", "Contact". All six are inert. The wordmark returns to the homepage. Below the bar, the hero is a pale warm field, washed with the measured peach at low strength over off-white so it reads as pale tan or beige, with black and orange accents. At its centre sits a logo-construction graphic: a set of thin black construction lines — circles, cross-lines, and measured guides of the kind used to draw a logo — with several small orange squares placed on the lines, and at the very centre a small pill, outlined or filled, reading "The Link". The graphic is static in its final state; the lines do not draw themselves and the squares do not move. The project name "Voltmere" appears in large confident type, with four small tags — "Brand & Digital", "Technology", "Climate", "Brand" — and the summary line "A new brand and digital experience that brings better energy closer to home". No button, video, or photograph belongs to this hero beyond the construction graphic itself.

## Project view — story sections

Below the hero, four short sections follow in order, each headed in large light type and each accompanied by a large placeholder panel in a flat measured colour or a tone described in words, with a centred caption naming the brand photograph or screen it stands for. The headings, in order, are: "Delivering energy where it's needed"; "A name from nature"; "A brand that captures the movement of energy"; and "A complete kit of parts". The captions may read, for example, "Brand photograph: a family home at dusk, windows warm", "Naming board: river, reed, and current studies", "Motion still: orange current lines sweeping across a dark ground", and "Kit of parts: logo, type, colour, and icon sheets laid out in a grid". No body paragraphs are specified for these four sections beyond their headings and panels; do not invent case-study copy, statistics, testimonials, or results. The panels fade in once over 1,000 ms with cubic-bezier(0, 0, 0, 1) easing as they become ready and are still thereafter; the headings do not reveal or move on scroll, and nothing in these sections is a link or a button.

## Project view — closing

After the fourth story section, a single button reads "View Case Study". It is inert: it opens nothing, downloads nothing, and leads nowhere. Below it, a quiet footer repeats the two policy links "Privacy Policy" and "Terms and Conditions", both inert, and may repeat the copyright line "© Copyright Haverly & Rook 2026" in small plain type. There is no next-project card, no related-work grid, no contact form, and no newsletter block on the project view. Switching back to the homepage happens only through the wordmark.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Opening sequence | Load | Full-screen bright yellow field with a huge black wordmark and a dark shape rising from the bottom | Recorded from observation only; not built — the page opens in its final visible state | not recorded | not recorded | not recorded | not recorded |
| Showreel playback | Load | Dark showreel panel below the hero | Recorded from observation only; not built — the panel is a still placeholder with no video element | not recorded | not recorded | not recorded | not recorded |
| Navigation letter spread | Hover | The "Work" navigation link | Letters spread apart with wider letter-spacing, fast, well under half a second | not recorded | not recorded | not recorded | not recorded |
| Construction graphic | Load | Black lines and orange squares in the project hero | Recorded from observation only; not built — the graphic is static in its final state | not recorded | not recorded | not recorded | not recorded |
| Ticking list | Load / ambient | A ticking list in the reference styles | Recorded from measured stylesheet values only; never seen in use, so no ticker is built | 3,000 ms | not recorded | linear | list-ticker (infinite); vertical variant on wide screens |
| Clock | Time | The "18:54 UK" clock in the header | Static text; ticking was not verified and no live clock is built | not recorded | not recorded | not recorded | not recorded |
| Project-card overlay fade | Hover / focus | The four project cards in Selected works | The placeholder panel's overlay wash and caption fade in on hover or focus and out again on leave; opacity only, no lift or zoom | 200 ms | 0 ms | cubic-bezier(0, 0, 0, 1) | opacity transition |
| Image-panel fade | Load / becoming ready | Placeholder image panels in the concept strip, insight cards, and project story sections | Panels fade from transparent to full opacity once, then sit still | 1,000 ms | 0 ms | cubic-bezier(0, 0, 0, 1) | opacity transition |
| Lazy panel fade | Load / becoming ready | Lazily revealed placeholder panels among the insight and project imagery | Panels fade in after a short wait, once, then sit still | 800 ms | 200 ms | ease | opacity transition |
| Circular loader | Load | A small circular loading mark in the reference | Recorded from rendered capture only; not built — no spinner appears, because no film or media loads | 2,000 ms rotation; 1,500 ms dash | 250 ms | linear | rotate; dash |
| Scroll reveal | Scroll | Lower homepage section headings and text | Not verified beyond the panel fades above; headings and text render settled in their final visible state | not recorded | not recorded | not recorded | not recorded |
| View switch | Click | First project card and wordmark | Homepage and project view swap with no transition; the new view appears settled | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come first from rendered capture at desktop and phone widths — the 200 ms project-card overlay fade, the 1,000 ms image-panel fade, and the 800 ms lazy-panel fade with its 200 ms delay held at both widths — and only then from measured stylesheet values, which supply the 3,000 ms ticking list that is deliberately not built because no ticker was ever seen on the page. The circular loader's rotation and dash were likewise captured running and are recorded only, since nothing in this build loads media. The opening sequence, the playing showreel, and the moving construction graphic were observed in the reference and are deliberately held still here, so the finished page has no looping, autoplaying, or ambient motion. The "Work" letter spread is built with its duration honestly not recorded.

## Responsive

Two widths were exercised in rendered capture, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the recorded fade timings held at both; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing identical across widths. On a wide screen, the header shows the wordmark, all six links, and the clock in one row; the hero headline is centred across a few large lines; the showreel panel is a wide cinematic rectangle; project cards sit two across; insight cards sit in a multi-column grid; and the project hero centres its construction graphic with the pill at its middle. On a narrow, phone-width screen, the six links collapse behind the "Menu" label, which opens and closes a simple panel listing the same six inert links; the clock may sit beside the wordmark or drop away, but if shown it still reads "18:54 UK" and still does not tick. The hero headline wraps into more, shorter centred lines at a smaller but still large size; the showreel panel keeps its broad proportion at full width; project and insight cards stack into one column; the statement and concept sections keep their generous spacing; the footer heading, links, and copyright stack; and on the project view the construction graphic scales down whole, keeping its lines, orange squares, and central pill legible, with the tags wrapping beneath the project name. The 200 ms card overlay fade, 1,000 ms panel fade, and 800 ms lazy fade with its 200 ms delay run identically on the narrow screen, nothing gains further animation there, and no banner, prompt, or overlay appears at any width.

## What does not exist

- No opening or intro screen: no full-screen yellow field, no huge wordmark moment, no rising dark shape, and no loading state of any kind.
- No cookie, consent, privacy, or age banner or prompt, in either view, at any width.
- No video, audio, sound toggle, autoplay media, or working play button; the showreel is a still labelled panel.
- No ticker, marquee, or sideways-scrolling strip, despite the measured ticking-list values recorded in the motion table.
- No live clock; "18:54 UK" is static text.
- No animated construction graphic; the project hero lines and orange squares are still.
- No scroll reveals beyond the recorded panel fades, and no parallax, card hover lifts, image zooms, or cursor effects; headings and text render settled.
- No loading spinner, despite the circular loader recorded in the motion table.
- No working navigation: "Work", "Services", "Approach", "Studio", "Insights", and "Contact" lead nowhere in either view, and the footer repeats are equally inert.
- No article pages behind the insight cards, no "View all" destination, and no approach page behind "Our Approach".
- No contact form, booking calendar, chat widget, or mail link behind "Drop us a line" and "Book a chat".
- No case-study document or page behind "View Case Study", and no policy pages behind "Privacy Policy", "Terms and Conditions", or "Policies".
- No social destinations behind "Instagram" and "LinkedIn".
- No newsletter signup, search, account area, or shop anywhere.
- No invented case-study body copy, statistics, testimonials, client logos, or results on the project view.
- No real photography, film, logo files, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address, and no address, phone number, or map.
- No colours beyond the seven measured hex values, black, white, and tones described in words.

## Build

Build one self-contained page with two views switched by plain scripting and no page reload: the homepage view and the Voltmere project view. The "Voltmere" project card opens the project view; the wordmark returns home; switching scrolls to the top and plays no transition, so each view appears settled in its final visible state. Keep the header, clock text, and footer copy identical in spirit across both views, with the link order differing on the project view exactly as specified. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming the photograph or film it stands for, and they never load real media. The construction graphic is drawn with plain shapes — thin black lines and circles, small orange squares, and the central "The Link" pill — and is completely static. Implement the recorded fades exactly: project-card overlays fade over 200 ms with cubic-bezier(0, 0, 0, 1) on hover and focus, image panels fade in once over 1,000 ms with the same easing as they become ready, and lazily revealed panels fade over 800 ms with an ease curve after a 200 ms delay; panels start transparent only when scripting is active, so with scripting disabled everything is simply visible. The only other movement is the "Work" link's letter-spacing spread on hover, fast and without an invented duration; under a reduced-motion preference the fades and the letter spread all become instant and every panel is simply visible. All inert links and buttons are real, focusable controls with visible focus states; they simply do nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the seven measured hex values as the only hex in the stylesheet. With scripting disabled, the homepage still reads completely in its final state.

## Verify

- The page opens directly on the pale grey-green hero with the centred light headline "A brand and digital studio blending strategy and creative craft to move businesses forward with feeling"; no yellow intro, loading screen, or reveal precedes it.
- The header shows the heavy wordmark, the six links in homepage order, and the static clock "18:54 UK", which never changes; hovering "Work" spreads its letters apart quickly, and the other links stay still and inert.
- The showreel is one wide still off-black panel with its centred caption; no video plays, no control works, and no sound exists.
- "Selected works" shows four cards in order — "Voltmere", "Ledgerline", "Havenhire", and "Marigold Music & Arts Festival" — with their summaries and tags; only the first card does anything, opening the project view.
- The statement reads in full, "Brands thrive by forging deeper connections with their audience. What we create matters — but what we make possible matters more.", with nothing added.
- "From concept to craft" shows its heading, its one paragraph, and the inert "Our Approach" link.
- "Related Insights" shows seven cards in order with their tags and reading times, an inert "View all", and no article opens from any card.
- The footer shows "Let's move forward with your next project", inert "Drop us a line" and "Book a chat", the repeated navigation words, inert social and policy labels, and "© Copyright Haverly & Rook 2026".
- The project view shows the reordered six links, the pale warm hero with the static black-and-orange construction graphic and central "The Link" pill, "Voltmere", its four tags, and its summary line.
- The four story headings appear in order — "Delivering energy where it's needed", "A name from nature", "A brand that captures the movement of energy", "A complete kit of parts" — each with a still placeholder panel and no invented body copy.
- "View Case Study", "Privacy Policy", and "Terms and Conditions" are present and inert; the wordmark returns to the homepage with no transition.
- Hovering or focusing a project card fades its overlay over 200 ms with cubic-bezier(0, 0, 0, 1); image panels fade in once over 1,000 ms with the same easing, and lazily revealed panels over 800 ms after a 200 ms delay, at both widths.
- At a phone width of 390 by 844 the links collapse behind "Menu", cards stack in one column, the headline wraps centred, and the construction graphic scales down whole; at 1,440 by 900 the two-across work grid and multi-column insight grid hold.
- No banner, ticker, live clock, video, spinner, parallax, card lift or zoom, real media, or extra colour appears anywhere, and the only hex values in the build are the seven measured ones.
