---
title: Fenmore Frame Studio
sourceUrl: https://cedarcreative.net/
siteType: Agency & Studio
author: agot
tags: film studio, work grid, video hero, logo marquee, scroll reveals
---

# Fenmore Frame Studio

## Role

You are a senior front-end engineer building a complete, self-contained homepage for a fictional film studio. Exact pixel sizes, hex colours, millisecond timings and one shared easing curve are measured and given throughout; reproduce them rather than approximating a similar mood.

## Goal

Build one long scrolling homepage for a studio that partners with clients to make brand films, short films, documentaries, commercials, explainers and music videos. The page opens with a full-viewport background film and a small statement block in the bottom-left corner, then a very large filterable work grid of sixty-five project cards, an insight section with three value cards, a yellow partner band with an endless logo marquee, and a deep-green footer. Motion is quiet and expensive-feeling: one easing curve everywhere, generous 800ms scroll reveals with a 90ms stagger ladder, a hiding fixed nav, smooth scrolling, hover film previews inside work cards on desktop, and a filter panel plus expanding search over the grid.

## Rules

- Fictional content only. The studio is Fenmore Frame Studio, invented for this build. Every client, project title, person, place and sentence of copy below is fictional; use them as written.
- No currency symbols or codes anywhere. Any amount is written in words.
- Media are labelled placeholder boxes: a flat colour panel with a centred caption naming the intended film still or logo, its aspect ratio and subject. No external media files.
- Contact links use the reserved example domain, for example hello@fenmore.example, and such an address never ends a sentence.
- One self-contained page. Libraries named in the motion table may be swapped for their stated free alternatives.
- Honesty caveat: measured from served HTML, CSS and JavaScript plus rendered motion capture in a headless browser at 1920 by 1000 and a mobile pass at 390 by 844. No live human browsing session was available. The hero film embed and tracker requests were blocked in the successful capture variant, so hero playback itself is unverified; everything else in the motion table is labelled by source.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet custom properties and the experience script constants:

- Deep studio green, footer and dark surfaces: #29341a.
- Light sage green, accents, hairlines and hover states: #9fb18f.
- Signal yellow, filter pills, filter panel and partner band: #ffd900.
- Charcoal brown ink: #29221b.
- Warm grey, loader background and mobile menu: #dad3cd, with a slightly lighter loader variant #dddad7.
- Off-white page surface and light text: #f4f4f2.
- White card surface: #ffffff.
- Card image scrim: black at twenty percent opacity over the still, plus a bottom label zone with no extra gradient in the base stylesheet.
- Modal and lightbox scrims: rgba(20, 15, 10, 0.78) and rgba(20, 15, 10, 0.82) with 14px to 16px backdrop blur.

Type system:

- One grotesque sans family throughout, regular weight 400 for headings, medium 500 for eyebrows. Free substitute: Inter or Helvetica Now style grotesque at matching weights; the measured stack falls back to Arial, sans-serif.
- A mono companion family for small labels where noted, falling back to Arial, sans-serif in the measured stack; substitute IBM Plex Mono.
- Heading one: 58px, weight 400, line-height 1.05.
- Heading two: 36px, weight 400, line-height 1.05, letter-spacing minus 0.5px, charcoal.
- Eyebrow: 12px, weight 500, letter-spacing 0.32px, line-height 1.2.
- Nav links: 14px, uppercase, letter-spacing 0.5px.
- Pill buttons: 14px, letter-spacing 0.7px, padding 6px by 12px, radius 12px, background white at twenty percent opacity over imagery, charcoal text.
- Captions and card labels: 12px, line-height 1.1.
- Body small: 14px, line-height 1.2, letter-spacing 0.84px in the measured class, width seventy percent where used in the insight intro.
- Subhead: 16px, line-height 1.1, with a 1px top border in off-white and 10px top padding inside value cards.
- The single shared easing curve for the whole experience layer: cubic-bezier(0.16, 1, 0.3, 1). Every duration in §8A uses it unless a row says otherwise. The base stylesheet is almost motionless (five transition declarations, one spin keyframe); nearly all motion is injected by the experience script, so build the motion as a script-driven layer over static markup, exactly as measured.

## §2 Loader

On first load a fixed full-screen loader covers the page: warm grey #dddad7 background, column layout with space-between, padding 40px vertical and 20px horizontal, z-index above everything. Top and bottom lines are 11px uppercase, letter-spacing 1.1px, charcoal, centred, minimum height 36px. The centre holds a rotating three-dimensional wireframe chevron mark (the studio logo mark rendered as a small WebGL wireframe, with an SVG fallback) and a typewriter line that types short sayings character by character at 34ms per character with a 260ms pause between sayings. Fictional sayings, cycled in order: "Lightbulb moments", "a distinct perspective", "cool stuff", "carefully crafted narratives", "compelling stories", "narrative and documentary films", "things that last", "tender loving care", "a surprising amount of work", "pictures plus sound", "the beginning of a beautiful friendship", "something fresh", "transformative films and inspiring ideas". The loader exits when the hero film reports it is playing, with a 4000ms fallback if no report arrives and a hard cap near 7000ms; it fades out over 600ms with the shared curve and is then removed. Rendered capture recorded that 600ms opacity fade. This is a loader, excluded from the genuine motion count, but build it because it gates every reveal. Reduced motion: skip the loader entirely and show the page.

## §3 Fixed nav

Fixed top bar, full width, padding 22px vertical and 20px horizontal, flex row space-between, z-index 100, transparent over the hero. Left: wordmark "Fenmore" as a masked logo whose ink follows the background (off-white over the film, charcoal over light sections, sage #9fb18f mark over light backgrounds while wordmark and links stay charcoal), colour transitions 450ms. Right: links Work, Post, About, Contact, 14px uppercase, colour transition 450ms; rendered capture recorded four nav-link colour transitions at 450ms with the shared curve. The nav hides on scroll down past the hero and returns on scroll up: transform translateY(0) to translateY(-100 percent) over 550ms, background colour over 350ms; capture recorded the 550ms transform on the hidden state. A soft blur veil sits behind the nav when it floats over content. On mobile at 767px and below the wordmark and links disappear, a compact mark sits at left 20px vertically centred, and a text menu button at right 20px opens a full-screen warm-grey #dad3cd menu that clip-path wipes from inset(0 0 100 percent 0) to inset(0) over 550ms; menu links are 36px, line-height 1.15, each rising from translateY(22px) and opacity 0 over 500ms with a short stagger. The mobile menu was not opened during capture; timings are stylesheet-measured from the injected experience styles.

## §4 Hero film and statement

Hero media block: width 100 percent, height 100vh, charcoal background, relative, overflow hidden. Inside, a background film embed filling the frame, autoplay, muted, looped, no controls, cover-cropped to true 16 to 9 width-first so no pillarbox bars appear. In this build use a labelled placeholder box captioned "Hero film, 16 to 9 cover, crew filming a harbour at dawn" with a slow scale stand-in described in the motion table. Bottom-left overlay, absolute, left 19px, bottom 28px, max-width 240px, column with 12px gaps: eyebrow "Who We Are" in off-white, then the statement in 14px off-white: "We partner with clients to create films built around what drives people, what keeps them up at night, and what makes them lean in." Below it a pill button "About Fenmore" whose background transitions over 350ms; capture recorded that 350ms background transition. A "Play with sound" pill sits bottom-right, 22px from each edge, radius 12px, padding 6px by 12px, 12px text with 0.7px letter-spacing, off-white on rgba(20, 15, 10, 0.45) with 8px backdrop blur, background transition 250ms; clicking opens the lightbox in §9 with sound and controls. The statement block is also the first scroll-reveal element: it rises and fades in over 800ms after the loader, recorded in capture at delay 0ms.

## §5 Work section and filter row

Work section padding 32px top and 40px bottom, off-white background. Heading block: heading two at 36px, "Every project here made an impact." then a paragraph: "A fundraising goal. An enrollment number. The way an audience thinks about an organization. View a case study below to see the power a film can have." The heading fades in over 900ms once armed, and in capture the work heading reveal ran 800ms with a 90ms stagger delay as part of the reveal ladder.

Sticky filter row under the heading, sticky top 20px, z-index 70, dropping 10px lower whenever the nav is visible, top position transitioning over 550ms. Left: a yellow filter pill, radius 5px, padding 7px by 12px, 12px text, funnel icon 13px, label "Filter: All". Clicking opens a yellow panel below it: absolute, top 100 percent, margin-top 10px, radius 14px, padding 14px by 16px by 12px, minimum width 236px, shadow 0 16px 40px rgba(41, 34, 27, 0.20), opening from opacity 0, translateY(-6px) scale(0.98), transform-origin top left, over 320ms. Inside, a 10px uppercase heading with 1.1px letter-spacing at fifty-five percent opacity, then category chips: 12px text, 1px border rgba(41, 34, 27, 0.35), radius 20px, padding 5px by 11px, hover lift translateY(-1px), transitions background, colour and border 250ms and transform 180ms. Categories: All Work, Brand Film, Short Film, Commercial, Documentary, Explainer, Music Video. A clear action under the chips, 11px underlined at fifty-five percent opacity, opacity transition 200ms. Selecting categories filters the grid with the FLIP animation in the motion table; the pill label updates and gains a small clear cross, 15px, opacity 0.6. The panel closes 200ms after the pointer leaves the controls. Beside the pill, an expanding search: a square button that grows in width over 500ms to reveal a 12px input fading in over 250ms, focus after 160ms, filtering debounced at 140ms per keystroke, collapsing 150ms after blur when empty. Right side of the row: an "All Work" pill link. The filter panel and search were not operated during capture; all values are measured from the injected styles and script constants, labelled honestly as untriggered.

## §6 Work grid and cards

The grid is a wrapping flex row, column gap 15px, row gap 14px, inside 20px page padding. Sixty-five project cards. Each card: charcoal background, radius 2px, height 380px on desktop, flex-grow 1 with flex-basis 0 so rows stretch to fill, relative, overflow hidden. A cover still fills the card (object-fit cover), darkened by the twenty percent black overlay. Bottom-left label block, absolute, left 16px, bottom 16px, max-width 280px, column with 4px gaps, off-white: project title at 12px caption size scaled up by the card title treatment, then tag pills listing its categories. Hovering a card on desktop expands it within its row while siblings shrink, all with identical duration and curve so the row width sum stays constant, and crossfades the still into a muted looping film preview: the film layer fades in over 550ms to 600ms once frames are actually rendering, never showing a black card while buffering; leaving the card collapses it after a 130ms grace delay, entering waits 80ms before activating. On touch devices the film preview instead starts when the card reaches mid-screen and crossfades from the still over roughly 500ms. Clicking a card opens its case-study page in the original; here the click opens the project modal in §9. Cards reveal on scroll as part of the ladder in §8A: opacity 0 and translateY(44px) to full over 800ms, delays stepping 90ms per element in reveal order; capture recorded card reveals at delays 180, 270, 360, 450, 540 and 630ms, each as paired opacity and transform transitions at 800ms.

Fictional project slate, title then categories; repeat the pattern with invented variants until sixty-five cards exist, keeping the first twenty-four exactly as listed:

1. "Harbourlight Children's Village | To Be" — Brand Film, Short Film.
2. "Little Light | Northgate Children's Hospital" — Short Film, Brand Film, Commercial.
3. "Alder Brothers" — Brand Film, Short Film, Documentary.
4. "Westbrook Online | What If" — Commercial, Short Film.
5. "Brightpath Got Talent" — Commercial, Brand Film, Short Film.
6. "Breakneck" — Short Film.
7. "Westbrook University | Apply Boldly" — Commercial, Brand Film.
8. "Loss for Words | Westbrook University" — Short Film, Commercial, Brand Film.
9. "Promised Land | Wren Hartley" — Music Video.
10. "Shine Northgate" — Short Film.
11. "Wildsparq Leadership" — Commercial, Explainer.
12. "Brightpath" — Brand Film, Explainer, Documentary, Short Film.
13. "Northgate Power | Workforce" — Documentary, Brand Film.
14. "Created for a Purpose | Twentieth Anniversary Film" — Short Film, Brand Film.
15. "Hartline Logistics | Stories that Move Us" — Documentary, Brand Film.
16. "Crossgates Family Fitness" — Commercial, Explainer.
17. "French Camp Academy" — Documentary, Brand Film, Short Film, Explainer.
18. "Westbrook University | Doors" — Commercial, Short Film.
19. "Children's Hospital | Worth Fighting For" — Commercial, Short Film, Brand Film.
20. "Signworks Fortieth Anniversary Documentary" — Documentary.
21. "City Hardwoods | Process Stories" — Short Film, Brand Film, Documentary.
22. "Harbourlight Children's Home | Open Door" — Short Film, Brand Film.
23. "Northgate Power | Utility Tree Trimming Program" — Brand Film, Short Film, Documentary.
24. "Alpha Metallurgical Services" — Commercial, Brand Film.

Each card also carries a one-to-three sentence case summary in the original; write fictional equivalents in the same register, for example for card one: "A children's village challenged us with a new brief: instead of raising funds, they wanted to raise people, inspiring individuals to consider becoming house parents, one of the most difficult and rewarding roles in their organization." Keep every summary free of real organisations and places.

## §7 Insight section and value cards

Insight section: minimum height 100vh, padding 20px, column layout. Heading two, left-padded: "What makes Fenmore different from the others?" In capture this heading revealed at 800ms with a 6030ms ladder delay because the stagger counter runs across the whole page reveal order; reproduce the ladder as a global counter, not per-section, so late elements carry large delays exactly as measured. Three value cards in a row, each aspect-ratio 3 to 4, 1px solid charcoal border on all sides, light sage treatment on the measured cards, padding inside, an icon slot at top with a line icon scaled to ninety-two percent so edge strokes never clip, a subhead with 1px off-white top border, and body text. Card copy: "Vision. At Fenmore, ideas overflow naturally; the creative is the easy part. That ease is the product of deep talent, relentless curiosity, and a team that never stops sharpening its craft." with a link labelled About. "Quality. Every frame is thoughtfully considered. We obsess over the details that everyone feels, because that is where trust and craft live." with a link labelled Work. "Sustainability. We build relationships and processes meant to last, partnering with teams over years, not one-off projects, so the work builds over time." with a link labelled Post. Value cards cascade in from translate(52px, 25px) and opacity 0 over 850ms, stagger 130ms; capture recorded three cards at delays 0, 130 and 260ms, paired opacity and transform at 850ms. Award rows may sit under the cards: flex rows, 10px gaps, padding 10px top and sides, small award mark placeholders; twenty-four award items exist in markup across sixteen rows, so include a compact awards strip of placeholder marks with fictional festival names and years.

## §8 Partner band and logo marquee

Partner band: signal yellow #ffd900 background, height 60vh, no padding, content vertically centred. Heading one at 58px: "Our Partners", revealing at 800ms with a 6120ms ladder delay in capture, again from the global counter. Under it, a full-viewport-width marquee: the track is flex, width max-content, vertically centred, translating from 0 to minus fifty percent, linear, infinite, with the track content duplicated so the loop is seamless. Fourteen partner logo slots per set; logos render 50px tall on desktop and 64px tall at 767px and below, width auto, object-fit contain, gap 80px between logos. Duration is recomputed in script from track width for a constant crawl speed; capture recorded a single cycle of 1312000ms at desktop width, which is the honest measured figure, with a 60s pre-measure fallback in the stylesheet. Logos load eagerly so the strip never crawls with empty stretches, and the strip re-measures as images arrive and only rebuilds when viewport width actually changes. Use fourteen labelled placeholder wordmarks with fictional partner names. Hover does not pause the marquee in the measured build. Reduced motion: marquee animation removed, logos shown as a static wrapped row.

## §9 Modal, lightbox and cursor pill

Project modal: fixed overlay, backdrop rgba(244, 244, 242, 0.45) with 14px blur fading in over 600ms; panel white, radius 14px, width min(560px, 92vw), max-height 86vh, padding 28px by 26px by 26px, shadow 0 18px 60px rgba(41, 34, 27, 0.18), entering from opacity 0 and translateY(14px) scale(0.985) over 600ms. It contains the project title, summary, category tags and a play button: 54px circle, background rgba(244, 244, 242, 0.88), 15px glyph, hover scale 1.08, transform transition 300ms. Modal scrolling is exempted from the smooth-scroll layer. Closing reverses over 620ms before removal.

Film lightbox: fixed, padding 3vh by 3vw, background rgba(20, 15, 10, 0.72) with 14px blur, opacity transition 300ms; stage width min(1600px, 94vw), aspect-ratio 16 to 9, max-height 92vh, radius 14px, black, shadow 0 30px 80px rgba(0, 0, 0, 0.5), rising from translateY(12px) over 400ms. Close button top-right, 44px circle, background rgba(255, 255, 255, 0.14), background transition 250ms. While the film buffers, a white wireframe chevron spinner rotates over the black stage, fading out over 550ms when playback starts; that spinner is loading chrome, excluded from the motion count. A cursor-following pill appears over work cards on desktop: fixed, off-white background, radius 999px, padding 12px by 18px, 12px uppercase text with 0.9px letter-spacing, scaling from 0.35 to 1 and fading in over 250ms opacity and 300ms transform, shrinking to scale 0.88 while the pointer is down, label such as "Watch Film". None of modal, lightbox or cursor pill were triggered during capture; values are measured from the injected styles.

## §10 Footer

Footer: deep green #29341a background, full width, padding 17px top, 20px sides, 24px bottom, relative, overflow hidden. Top row: large wordmark "Fenmore Frame" with the line "Partner with a team that makes the most of every opportunity. Say hello." and a call-to-action pill in sage #9fb18f with deep-green text, radius 12px, padding 12px by 22px, 14px text, opacity transition 250ms on hover. Link columns Home, Work, Post, About, Contact: sage text, 16px, letter-spacing 0.3px, opacity 0.85, transitions opacity 250ms and transform 350ms, sliding slightly on hover. Bottom row: "Copyright Fenmore Frame 2026" left, a built-by credit right at 12px, fifty percent opacity, sage, opacity transition 250ms, on the same baseline. Contact address for the build: hello@fenmore.example, placed mid-sentence wherever it appears. Hairline dividers in the footer draw themselves with the line animation in §8A: stroke-dashoffset over 1100ms with the shared curve, from the measured draw duration token.

## §8A Motion Table

Source labels: CDP-rendered means recorded by rendered motion capture; CSS-measured means read from the served stylesheet or the injected experience styles; JS-literal means read from the served experience script. Capture totals: thirty-four animation events in the successful lean variant (film embed and trackers blocked, domcontentloaded navigation with long wait, hover steps, twelve scroll steps, mobile pass). Thirty-three are genuine site motion; one is the loader fade, excluded. The load and plain domcontentloaded variants timed out on navigation because of the film embed, which is why the lean variant is the reference. Mobile pass: 390px wide, no horizontal overflow, page height 25490px, no h1 element exists on the page so no mobile heading size was rendered.

1. Section reveal ladder. Trigger: element enters the viewport after the loader. Element: opacity 0 to 1 and transform translateY(44px) to none. Duration 800ms, delay from a global counter stepping 90ms per revealed element in order, easing cubic-bezier(0.16, 1, 0.3, 1). Scroll behaviour: once per element; reveal classes are stripped after landing so later hover transitions are not rubber-banded. Library: none, intersection observer plus CSS; free alternative identical. Reduced motion: elements render visible with no offset, transitions removed. Source: CDP-rendered, paired opacity and transform events at delays 0, 90, 180, 270, 360, 450, 540, 630, 6030 and 6120ms.
2. Value card cascade. Trigger: insight section enters view. Element: opacity 0 to 1, transform translate(52px, 25px) to none. Duration 850ms, stagger 130ms, shared curve. Library: none. Reduced motion: static cards. Source: CDP-rendered, three cards at delays 0, 130, 260ms.
3. Nav hide and show. Trigger: scroll direction change past the hero. Element: nav transform translateY(0) to translateY(-100 percent), 550ms; background colour 350ms; link and logo ink colour 450ms. Shared curve throughout. Scroll behaviour: hides scrolling down, returns scrolling up, sticky filter row offset follows nav visibility over 550ms. Library: none. Reduced motion: nav always visible. Source: CDP-rendered for the 550ms transform and four 450ms link colours; CSS-measured for the rest.
4. Pill button hover. Trigger: pointer hover. Element: background colour. Duration 350ms, shared curve; the transform lift is a separate script-driven hover and must not fight a CSS transform transition, so transition background only. Library: none. Reduced motion: instant swap. Source: CDP-rendered once on the hero pill.
5. Partner logo marquee. Trigger: continuous. Element: track transform translateX(0) to translateX(-50 percent), linear, infinite, duration recomputed from width for constant speed; measured cycle 1312000ms at 1920px, stylesheet fallback 60000ms. Logos 50px tall desktop, 64px mobile, 80px gaps. Library: none, CSS keyframes plus a measuring script; free alternative identical. Reduced motion: animation removed, static row. Source: CDP-rendered, one animation event.
6. Smooth scrolling. Trigger: wheel input. Element: page scroll position, duration 1000ms, easing ease-out cubic defined as 1 minus (1 minus t) cubed, wheel multiplier at the measured default in the current tuning. Library: Lenis; free alternative: native scroll with scroll-behavior smooth, accepting a different feel. Reduced motion: smooth scrolling disabled entirely. Source: JS-literal (duration 1.0 seconds and the easing function in the experience script).
7. Work card hover expand. Trigger: pointer enters a card, 80ms intent delay; leaves after 130ms grace. Element: card flex-basis grows while siblings shrink, identical duration and curve on all so the row sum stays constant; film preview layer opacity 0 to 1 over 550ms to 600ms once frames render. Duration for the expand: the shared transition constant in script, in the 500ms to 620ms band used by neighbouring grid animations; label the exact expand figure as script-measured within that band rather than a single rendered number. Library: none. Reduced motion: no expansion, still image only. Source: JS-literal and CSS-measured; hover during capture did not surface the expand event because film requests were blocked, so this row is honestly untriggered in rendered capture.
8. Filter grid FLIP. Trigger: category selection or search input (140ms debounce). Element: leaving cards opacity and scale(0.96) out over 300ms; staying cards transform from their old position to none over 550ms; entering cards opacity 0 and scale(0.97) to full over 500ms; cleanup after 620ms. Shared curve. A simpler fade path runs opacity out 300ms, in 500ms, cleanup 520ms. Library: none, hand-rolled FLIP; free alternative: the fade path only. Reduced motion: instant filtering. Source: JS-literal, not triggered in capture.
9. Filter panel and chips. Trigger: pill click; closes 200ms after pointer leaves. Element: panel opacity and translateY(-6px) scale(0.98) to rest over 320ms, origin top left; chips lift translateY(-1px) with transform 180ms and colour, background, border 250ms. Shared curve. Library: none. Reduced motion: panel appears instantly. Source: CSS-measured, untriggered in capture.
10. Expanding search. Trigger: search button click. Element: container width over 500ms; input opacity over 250ms; focus at 160ms; collapse 150ms after blur when empty. Shared curve. Library: none. Reduced motion: input always visible. Source: CSS-measured and JS-literal, untriggered in capture.
11. Mobile menu wipe. Trigger: menu button at 767px and below. Element: clip-path inset(0 0 100 percent 0) to inset(0) over 550ms; links opacity and translateY(22px) to rest over 500ms staggered. Shared curve. Library: none. Reduced motion: menu appears without wipe. Source: CSS-measured, untriggered in capture.
12. Project modal. Trigger: card click or read-more pill. Element: backdrop opacity 600ms; panel opacity and translateY(14px) scale(0.985) to rest 600ms; close reverses, removal after 620ms. Shared curve. Library: none. Reduced motion: instant open and close. Source: CSS-measured, untriggered in capture.
13. Film lightbox. Trigger: play with sound pill or modal play button. Element: overlay opacity 300ms; stage translateY(12px) to rest 400ms; close button background 250ms. Shared curve. Library: none. Reduced motion: instant. Source: CSS-measured, untriggered in capture.
14. Cursor pill. Trigger: pointer over a work card on desktop. Element: pill follows the pointer, opacity 250ms, transform scale 0.35 to 1 over 300ms, scale 0.88 while pressed. Shared curve. Library: none. Reduced motion: pill hidden, native cursor only. Source: CSS-measured, untriggered in capture.
15. Hairline draw. Trigger: divider enters view. Element: SVG line stroke-dashoffset to 0. Duration 1100ms, delay 0ms, easing cubic-bezier(0.16, 1, 0.3, 1) from the draw tokens. Library: none. Reduced motion: lines fully drawn, transition none, per the measured reduced-motion rule. Source: CSS-measured; the two present line elements are the horizontal and vertical dividers.
16. Character reveal headings. Trigger: heading enters view. Element: per-character spans from opacity 0 and translateY(0.55em) to rest, duration 1200ms, shared curve, small per-character stagger in script. Library: none. Reduced motion: characters visible, no transform. Source: CSS-measured from the injected styles; no character event surfaced in capture, so treat as untriggered there.
17. Work heading fade. Trigger: work section armed after loader. Element: heading opacity 0 to 1 over 900ms, shared curve, in addition to its ladder reveal. Library: none. Reduced motion: visible immediately. Source: CSS-measured.
18. Accordion rows. Trigger: click on an accordion header where present. Element: body grid-template-rows 0fr to 1fr and padding over 550ms; inner opacity over 450ms; plus icon bars rotate over 400ms. Shared curve. Library: none. Reduced motion: instant open. Source: CSS-measured; no accordion exists on the measured homepage markup, so include the pattern only if a frequently-asked-questions block is added, and label it absent otherwise.
19. Hero film stand-in. Trigger: load. Element: placeholder box scale 1.0 to 1.06 over 12000ms linear alternate, as a substitute for the muted looping background film; the original has no CSS transition on the film itself. Library: native embed in the original; free alternative: a muted looping video element with cover crop. Reduced motion: static placeholder. Source: markup-measured; playback unverified because the embed was blocked in capture.
20. Loader typewriter and fade. Trigger: load. Element: sayings typed at 34ms per character, 260ms between sayings; loader opacity fade 600ms shared curve on exit, gated by film-playing signal with 4000ms fallback and near 7000ms hard cap. Excluded from the genuine count as loading chrome, specified in §2. Reduced motion: no loader. Source: JS-literal plus CDP-rendered fade.

Excluded from the count: the loader fade above, lightbox and grid buffering spinners, and the base stylesheet spin keyframe (800ms linear infinite) used by vendor-style loading indicators. Do not build spinners as decoration.

## Responsive

Breakpoints measured: 479px, 767px, 991px, 1440px and 1920px, plus a min-width 768px band. At 767px and below: nav collapses to mark plus menu button, marquee logos grow to 64px tall, work cards stack with the film preview triggered at mid-screen instead of hover, and the grid hover expansion is disabled in favour of the stacked layout. The work grid is two-up on the homepage at desktop widths within the flex-wrap system, cards 380px tall; on phones cards become full-width rows. Partner band stays 60vh. Insight cards stack vertically. Rendered mobile pass at 390 by 844: no horizontal overflow (scroll width equals inner width at 390px), page height 25490px, and no h1 exists to measure. Verify the phone layout against these rules and report deviations.

## What does not exist

No h1 element on the homepage; the hero statement is a paragraph and section titles are h2. No pricing, no services list with rates, no team grid on the homepage, no testimonials carousel, no blog index (Post is a nav destination only), no contact form on the homepage, no cookie banner in the design, no dark-mode toggle, no search results page. The photo slider, accordion, bio cards and gallery view patterns exist in the experience script for other pages; on the homepage they are dormant or absent, so do not invent homepage sections for them beyond the labelled patterns in §8A. There is no canvas in the served homepage markup; the only WebGL is the loader and spinner chevron created by script.

## Build

Build one self-contained page: static semantic markup for nav, hero, work, insight, partner band and footer, plus a script layer that injects the motion styles and behaviours exactly as measured. The script must: run the loader with typewriter sayings and gated exit; initialise smooth scrolling at 1000ms ease-out cubic; arm the reveal ladder with a global 90ms counter and strip reveal classes after landing; hide and show the nav on scroll direction; build the marquee by duplicating the logo set and recomputing duration from width; implement filter panel, chips, expanding search and FLIP grid filtering; implement desktop card hover expansion with film-preview crossfade and the touch mid-screen variant; and wire modal, lightbox and cursor pill. Generate the sixty-five cards from a data array using the fictional slate in §6. All media are labelled placeholder boxes. Honour prefers-reduced-motion in script and stylesheet: no loader, no smooth scroll, no marquee, reveals rendered in final state, transitions removed for the listed components.

## Verify

Verify at 1920 by 1000 and 390 by 844: loader sayings type at 34ms per character and the loader fades over 600ms; hero fills 100vh with the statement block at left 19px, bottom 28px, max-width 240px; nav hides on scroll down over 550ms and link colours shift over 450ms; work heading 36px; filter pill yellow radius 5px and panel opening over 320ms from translateY(-6px) scale(0.98); sixty-five cards at 380px tall with 15px column and 14px row gaps; reveals at 800ms with 90ms ladder delays and value cards at 850ms with 130ms stagger from translate(52px, 25px); partner band yellow at 60vh with 50px logos, 80px gaps and a seamless linear marquee; footer deep green #29341a with sage links. Confirm the shared curve cubic-bezier(0.16, 1, 0.3, 1) everywhere it is specified, no currency symbols, the only email uses the example domain mid-sentence, mobile shows no horizontal overflow, and reduced-motion emulation yields a static readable page. Report deviations instead of silently approximating.
