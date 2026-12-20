---
title: Opaline Works Agency
sourceUrl: https://milkagency.com/
siteType: Agency & Studio
author: tole
tags: full-screen-hero, featured-work-grid, services-accordion, philosophy-orbiters, mega-menu
---

# Opaline Works Agency

## Role

You are a front-end developer building a two-view site for Opaline Works, a fictional creative agency in the invented harbour city of Port Sable that builds brands together with the people who use them. The homepage is one long scroll: a slim header bar floating over a full-screen photographic hero, a featured-work grid with one large card beside smaller ones, a stacked services accordion, a short agency introduction, a philosophy section whose three labelled discs slowly orbit and counter-rotate, a three-column news row, a horizontal team strip, a newsletter block, and a dark footer. The second view is an about page reached from the menu: a large opening statement, three values, the same three-part philosophy in words, a leadership accordion, and a join-the-team closing section. Build exactly that shape and nothing beyond it: no pricing table, no shop, no blog index, no chat widget, and no third page.

## Goal

One self-contained build that feels like a gallery wall that learned to move. The ground is white, the text is black, and colour arrives in photographs and in two measured accents — a red-orange and an electric lime — used sparingly enough that each appearance feels deliberate. A refined serif carries the headlines and body copy, while project titles and the featured-work heading switch to a bold, plain sans-serif, so the work reads like labelling on an exhibition wall. Motion is exact where rendered capture measured it: photographs fade in over a full second as they load, link arrows slide and underlines sweep on hover, the header quietly compacts as the page scrolls, the mega menu's items rise in a measured stagger, and the three philosophy discs turn on a slow ten-second linear loop with their headings counter-rotating to stay readable. Where a timing was not recorded, the element rests in its final readable state rather than performing an invented animation. Load nothing external, embed no real photography, and play no audio.

## Rules

- Use only the fictional agency name, client names, people, figures, and copy written in this prompt. No real brand, company, person, or place name appears anywhere in the build.
- Keep colour to the seven measured hex values in the palette section. Do not introduce further hex values anywhere, including shadows, gradients, borders, and placeholder fills; mix the measured colours at partial opacity when a tonal step is needed.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the hero image, for the services accordion panels, or for a newsletter submission.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and sharp at once, hold the philosophy discs still at their resting angles, and disable the custom cursor.
- All links point to in-page anchors, to the about view, or to addresses ending in .example. The contact address is hello@opaline-works.example.
- Any panel that stands in for imagery carries a short label naming what belongs there, for example "Placeholder: extreme close-up photograph of a person's eyes, full frame".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The page must never sit blank or white waiting for content: everything is present and readable from the first frame, and every entrance is a refinement, not a gate.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000000: primary text, the header bar's dark state, the philosophy discs, and the footer ground.
- White #ffffff: the page ground, text on dark surfaces, and the resting fill of the outlined contact button.
- Pale grey-green #dbded5: quiet panel fills behind the agency introduction and the newsletter block.
- Light grey #f4f4f4: placeholder panels standing in for photographs before, or instead of, imagery.
- Dark grey #262626: secondary text, captions, and hairline dividers at full or partial opacity.
- Red-orange #fd4d46: a measured accent for small, deliberate moments — the scribble through the wordmark, the active philosophy disc's marker, and keyboard focus outlines.
- Electric lime #d5ff00: a measured accent reserved for the newsletter submit button and the hover fill of the outlined contact button, always with black text on top so the label stays legible.

Do not convert any other colour description in this prompt into an invented hex value in a comment or a token name; pick restrained values in code that honour the words, mix the seven measured colours at partial opacity for tonal steps, and keep those seven as the only literal hex in the stylesheet. Project cards are colour photographs in spirit, so their placeholder panels may use the measured accents and pale fills at varied opacity to suggest varied imagery without inventing new hues.

Typography is specified by character only, never by name. Two voices carry the whole site. The first is an elegant, high-contrast serif with a fashion-editorial temperament, used for the hero headline, section headings, the agency introduction, the about statement, and body copy; it is set large, tightly leaded, and left-aligned, with sentence case doing the work that shouting does elsewhere. The second voice is a bold, plain, neutral sans-serif used for the "Featured Work" heading, project titles, service names, buttons, and small uppercase labels; labels in that voice carry calm letter-spacing. The wordmark mixes the two: a serif name with a hand-drawn scribble crossing out the word "AGENCY" beside it. Corners are mostly square; the contact button is a full pill, the philosophy discs are true circles, and nothing else is rounded. There is no script and no monospace anywhere.

## Header

A slim header bar sits across the top of the page, transparent over the hero, carrying three things and nothing else: the wordmark at the left, a pill-shaped outlined button labelled "CONTACT US" toward the right, and a hamburger menu button at the far right. The wordmark reads "Opaline" in the serif voice with the word "AGENCY" beside it in small sans-serif capitals, crossed out by a loose hand-drawn scribble in the red-orange accent — the joke being that the studio refuses the label while wearing it. The contact button rests as a white outline with dark text; under the pointer its background and text colour cross-fade over a measured 300 milliseconds, the fill arriving in electric lime. The hamburger is two plain lines; when the menu opens, the lines shift and rotate into a close mark over a measured 200 milliseconds. As the visitor scrolls away from the hero, the header compacts: its background colour transitions over a measured 200 milliseconds and its top and bottom padding ease over a measured 300 milliseconds, so the bar becomes a slimmer dark strip that stays legible over the white sections below. The contact button also fades with a quick measured 100-millisecond opacity transition as the header changes state. On narrow screens the same three elements keep their positions — wordmark left, contact pill and hamburger right — and remain comfortably tappable; nothing collapses into a different arrangement. A custom cursor ring follows the pointer on desktop, its opacity, outline colour, and background colour each transitioning over a measured 200 milliseconds linear as it passes over interactive elements; it never appears on touch devices and is disabled under reduced-motion preferences.

## Mega menu

Activating the hamburger opens a full-screen mega menu over the page. The menu panel itself transforms into place over a measured 400 milliseconds, its inner content fades in over a measured 300 milliseconds linear after a 550-millisecond delay, and the navigation items then arrive one by one in a stagger: each item rises with a 360-millisecond ease-in-out transform while fading with a 550-millisecond linear opacity transition, the four items delayed at 650, 750, 850, and 950 milliseconds respectively. The items are large serif links labelled "Work", "Services", "About", and "Contact", pointing to the corresponding homepage sections and the about view. The menu closes with the same hamburger-turned-close-mark, returning the visitor to exactly where they were on the page. Keyboard focus is trapped inside the open menu, the close control is reachable first, and pressing Escape closes it. No social icons, search field, or secondary link columns were recorded inside the menu, so none are built.

## Hero

The hero fills the first viewport exactly: full width, full height, one photographic panel edge to edge. The image is an extreme close-up of a person's eyes, cropped so the gaze fills the frame and meets the visitor's. In this build the photograph is a labelled placeholder panel in pale grey-green and light grey tones reading "Placeholder: extreme close-up photograph of a person's eyes, full frame", with a subtle dark gradient at the lower left so the headline stays legible over it. The headline sits at the bottom left in the large serif voice, sentence case, stacked over two or three lines: "Tomorrow belongs to the brands that make it with people." Nothing else competes with it — no subheading paragraph, no badge, no scroll indicator, and no call-to-action button in the hero itself; the header's contact pill is the only action above the fold. The main content arrives with a measured entrance: a 400-millisecond ease-out animation after a 600-millisecond delay, applied to the page's main region as one family rather than element by element. Whether the hero image itself moves, zooms, or cross-fades was not recorded, so the panel is static; do not invent a slow zoom or a video treatment for it. The hero must be readable from the first frame, with the headline present before any entrance completes.

## Featured Work

Below the hero, the section heading "Featured Work" stands in the bold plain sans-serif voice, large and left-aligned on the white ground. Beneath it, six project cards form an asymmetric two-column grid: one large card occupies the left column at roughly twice the height of its neighbours, while smaller cards stack and offset in the right column, so the grid feels editorial rather than tiled. Each card is a photographic placeholder panel with the project title in bold sans-serif beneath or overlaid at its lower edge, and a short descriptor line in smaller type where one is given. The six fictional projects, in order, are: "Northfield Rovers" with the descriptor "Community, Connection, Class of '92"; "Kova Fizz" with "Brand Design, Packaging"; "Maison Verre" with "The Art of Gifting"; "Aster Motors" with "Crafted Experiences"; "Lumen Cosmetics" with no descriptor; and "The Meridian" with no descriptor. Do not invent further descriptors, dates, categories, or case-study copy for these cards; the title and the given descriptor are the whole label. As each card's imagery loads, it fades in over a measured 1000 milliseconds with an ease curve — the single most repeated motion on the page, recorded dozens of times — rising from a light grey placeholder rectangle to the full panel. Under the pointer, a card's arrow icon slides with a measured 400-millisecond ease transform while an underline sweeps beneath the title with a measured 300-millisecond ease transform; the pair always travel together. Cards are links to in-page anchors only, since no case-study pages are part of this build.

## Our Services

The next section carries the heading "Our Services" in the serif voice, large and left-aligned, followed by a stacked accordion list of seven services, each row separated by a hairline divider in dark grey at low opacity. The seven rows, in order, are: "Strategy", "Brand Identity", "Campaigns", "Social & Content", "Experiences", "Digital", and "Commerce". Each row shows its name in the bold sans-serif voice at a generous size, with a small plus or arrow marker at the right edge, and each row expands and collapses on activation to reveal a short paragraph. Because no service descriptions were recorded, each panel holds one plain fictional sentence in the same spirit — for example, under "Strategy": "We find the sharpest true thing about your brand, then build everything else on it." Write one such sentence per service, no lists, no deliverable grids, and no pricing. Only one panel needs to be open at a time, the first may start closed, and every row is a real button with an expanded state announced to assistive technology. The accordion's own expand and collapse timing was not recorded in capture, so panels change state plainly with no invented duration; if a transition is used for comfort, it must not be presented as measured. The arrow marker on each row may join the same measured 400-millisecond ease transform as the work-card arrows when its row opens, since that pairing is the site's established arrow behaviour.

## Agency introduction

A quieter band follows, on a pale grey-green panel, carrying one large serif line: "We're an agency for brands shaping what's next." Beneath it sits a single link, "Meet Opaline Works", with the same arrow-and-underline hover pairing as the work cards — the arrow sliding over a measured 400 milliseconds ease, the underline sweeping over a measured 300 milliseconds ease. The link leads to the about view. Nothing else lives in this band: no statistics, no client logos, no portrait, and no second paragraph. The restraint is deliberate; the line and the invitation are the whole section, with generous empty space around them so the sentence lands like a manifesto rather than a caption.

## Philosophy orbiters

The philosophy section presents the studio's three-part method as three dark circular discs arranged across the section, each disc carrying a heading in white serif type: "Be", "Say", and "Do", with a short line beneath each — "Be: Branding & Consulting", "Say: Campaigns & Media", and "Do: Products & Experiences". The discs rest at three distinct tilt angles, measured at 1 degree, 20 degrees, and 224 degrees, and the whole arrangement turns on a slow ambient loop: each disc rotates through its cycle over a measured 10000 milliseconds, linear, repeating forever, while its heading counter-rotates over the same 10000 milliseconds linear so the words stay readable as the disc turns beneath them. One disc is marked active with the red-orange accent; the others rest in plain black with white text. This loop was recorded identically on desktop and mobile, so it runs at both sizes, scaled to fit the column. Under reduced-motion preferences the discs hold still at their resting angles with every heading legible. The discs are presentation, not controls: they do not respond to clicks, and no timing for switching the active disc was recorded, so the active marker does not cycle on an invented schedule.

## News

The news section opens with the heading "News" in the serif voice and a three-column row of article cards. Each card is a photographic placeholder panel with a headline beneath it in the serif voice. Two headlines are given: "How Northfield Rovers tapped into the class of '92…" and "Opaline Works is making the leap…". The third column holds a matching card whose headline is "Inside the studio: a year of making it with people…", written in the same trailing-ellipsis style. Do not invent article bodies, dates, authors, or reading times; the headline and the panel are the whole card, and the cards link to in-page anchors only. Card imagery joins the same measured 1000-millisecond ease fade-in as the work cards, and the arrow-and-underline hover pairing applies here too. On narrow screens the three columns stack into one, keeping the headline under its panel.

## Our Team

The team section carries the heading "Our Team" in the serif voice above a horizontal strip of four portrait placeholder panels, each labelled with a fictional name beneath it: "Mara Voss", "June Hartley", "Reynaldo Pires", and "Daniel Croxford". No roles, biographies, or social links were recorded, so none are built; the name under the portrait is the whole caption. The strip may scroll horizontally on narrow screens or wrap into a two-by-two grid, but the four portraits stay in the given order and at equal size. Portrait panels fade in with the measured 1000-millisecond ease imagery treatment, and they carry no hover transformation beyond that.

## Newsletter

Near the foot of the homepage, on a pale grey-green panel, sits the newsletter block: the heading "Let's stay in touch" in the serif voice, a single email field with a plain label, and a submit button labelled "SUBMIT THE FORM" in small sans-serif capitals on the electric lime accent with black text. The form fields arrive with a measured 200-millisecond ease-out entrance. Submission behaviour was never observed, so the form is inert in this build: activating the button performs no network request, shows no success message, and invents no validation copy beyond the browser's native email checking. No checkbox, no frequency selector, and no privacy microcopy beyond a single quiet line, "One email a month. No noise.", accompany it.

## Footer

The footer is a dark band in black with white text, arriving with a measured 400-millisecond ease-out entrance after a 1000-millisecond delay. It carries three things: the line "Call us (555) 014-2200", a "Privacy Policy" link pointing to an in-page anchor, and the credit line "Site by Studio Fern". The contact address hello@opaline-works.example also appears here as a mail link in the small plain voice. No footer columns, social row, map, or back-to-top button were recorded, so none appear. The page ends in this dark band, echoing the header's compact state, with the wordmark repeated small at the left if space allows and nothing after the credit line.

## About view

The second view opens with the same header — wordmark, contact pill, hamburger — over a white ground. Its opening statement stands large in the serif voice: "Born from a studio in Port Sable, we understand brands because we are one…" Beneath it, three values are listed as plain serif lines: "We are committed to diversity", "We lead with curiosity", and "We are super collaborators". A following section carries the line "We partner with you using the Be–Say–Do philosophy." with the three parts spelled out: "Be: Branding & Consulting", "Say: Campaigns & Media", and "Do: Products & Experiences", presented as three columns or stacked rows in the same disc-and-heading spirit as the homepage orbiters, though whether the discs themselves appear on this view was not recorded, so static labelled panels are the honest build here. Next, a "Leadership Team" section holds accordion rows for the four named team members; no accordion contents were recorded, so each panel holds one plain fictional sentence about that person's remit, written without inventing credentials or history. The view closes with a "Join the team" section: one serif line, "Make it with people, starting with us.", and a mail link to careers@opaline-works.example. The about view's exact visual layout was never verified, so it follows the homepage's type, palette, and spacing system conservatively, and its motion is limited to the shared header, menu, and imagery treatments already measured; no about-specific timing is claimed.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 475 animation events, of which 378 were starts, on a page roughly sixteen thousand four hundred pixels tall, with no errors and no intro gate to click through. The mobile capture at 390 by 844 recorded 21 events, of which 17 were starts, on a page roughly fifteen thousand seven hundred pixels tall, also with no errors. The headline findings replace any static reading of this site: imagery genuinely fades in over a full second, the philosophy discs genuinely turn on a ten-second linear loop at both sizes, the mega menu items genuinely stagger in at measured delays, and hover is a paired arrow-slide and underline-sweep rather than a colour change alone. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Main region entrance | The page's main content arrives as one family after a delay | 400 ms, delay 600 ms | ease-out |
| Load / scroll | Photographic imagery across work, news, and team cards | Fades in from a light grey placeholder rectangle, recorded dozens of times on desktop | 1000 ms | ease |
| Ambient | Philosophy discs, resting at 1, 20, and 224 degrees | Rotate through their cycle, repeating forever, on desktop and mobile alike | 10000 ms per loop | linear |
| Ambient | Philosophy disc headings | Counter-rotate so the words stay readable while the discs turn | 10000 ms per loop | linear |
| Hover | Link and card arrow icons | Slide sideways as part of the hover pairing | 400 ms | ease |
| Hover | Link and card underlines | Sweep beneath the title as the other half of the pairing | 300 ms | ease |
| Hover | Outlined contact button | Background fill and text colour cross-fade | 300 ms | ease |
| Scroll | Header bar | Background colour transitions as the bar compacts away from the hero | 200 ms | ease |
| Scroll | Header bar padding | Top and bottom padding ease as the bar becomes slimmer | 300 ms | ease |
| Scroll | Contact button | Opacity fades as the header changes state | 100 ms | ease |
| Click | Hamburger lines | Shift and rotate into a close mark | 200 ms | ease |
| Click | Mega menu panel | Transforms into place over the page | 400 ms | ease |
| Click | Mega menu content | Fades in after a delay | 300 ms, delay 550 ms | linear |
| Click | Mega menu navigation items, four of them | Rise and fade in a stagger, delays 650, 750, 850, and 950 ms | 360 ms transform, 550 ms opacity | ease-in-out transform, linear opacity |
| Load | Newsletter form fields | Short entrance as the block arrives | 200 ms | ease-out |
| Load | Footer | Arrives last, after a long delay | 400 ms, delay 1000 ms | ease-out |
| Pointer | Custom cursor ring, desktop only | Opacity, outline colour, and background colour respond over interactive elements | 200 ms | linear |
| Load | Hero image | No zoom, cross-fade, or video motion was recorded; keep the panel static | not recorded | not recorded |
| Click | Services accordion panels | Expand and collapse; no panel timing was captured, so change state plainly | not recorded | not recorded |
| Click | Leadership accordion panels on the about view | Expand and collapse; timing not recorded | not recorded | not recorded |
| Submit | Newsletter form | Never submitted during observation; the form stays inert | not recorded | not recorded |
| Ambient | Active philosophy disc switching | No schedule for moving the active marker was recorded; it does not cycle | not recorded | not recorded |
| Scroll | Section headings below the hero | No per-section scroll animation was pinned beyond the imagery fade; headings rest visible | not recorded | not recorded |

Measured stylesheet values stand behind the rendered ones as a cross-check: shorthand durations of 100, 200, 300, 400, 550, 600, 1000, 2000, and 10000 milliseconds, a longhand of 800 milliseconds, and easings including cubic-bezier(0.65, 0, 0.35, 1), cubic-bezier(0.76, 0, 0.24, 1), and cubic-bezier(0.87, 0, 0.13, 1) were found in the homepage styles, consistent with the rendered families above. Keyframe names measured in the stylesheet include fade, pulse, slide, and the rotate family behind the philosophy discs; only the rotate loop and the transitions in the table were confirmed rendered, so the remaining keyframes are not assigned to elements in this build.

## Responsive

Responsive behaviour was measured at exactly two sizes, and this section claims no more than that. At 1440 by 900 the homepage is a single long column roughly sixteen thousand four hundred pixels tall: full-viewport hero, asymmetric two-column work grid, three-column news row, horizontal team strip, and the header's wordmark, contact pill, and hamburger spread across the top. At 390 by 844 the page is roughly fifteen thousand seven hundred pixels tall, the header keeps the same three elements in the same positions with the contact pill and hamburger still comfortably tappable, the philosophy discs still turn on their ten-second loop, and the header compaction, main entrance, form entrance, and footer entrance all recorded with the same timings as desktop. Hover pairings and the custom cursor are desktop behaviours and simply do not occur on touch. Build conservatively between and beyond those sizes: the hero headline stays bottom-left and scales down without horizontal scrolling, the work grid collapses to one column with the large card first, the news row and philosophy discs stack, the team strip wraps or scrolls sideways, and every accordion row remains a full-width tappable button. Choose breakpoints that preserve that hierarchy, never rely on hover to reveal content, and do not present any breakpoint width as measured, because none was.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No hero video, slow zoom, or cross-fade; the hero panel is static under its headline.
- No case-study pages, article pages, or team profile pages; cards link to in-page anchors only.
- No service deliverable lists, pricing, statistics band, or client logo wall.
- No newsletter submission behaviour, success message, or validation copy beyond native email checking.
- No social icons or link columns inside the mega menu or footer.
- No cycling schedule for the active philosophy disc, and no click behaviour on the discs.
- No blank-first-load gate or preloader; content is readable from the first frame.
- No third page beyond the homepage and the about view.

## Build

One self-contained build with semantic landmarks: a header holding the wordmark, contact pill, and hamburger; a full-screen mega menu dialog; a main element holding the hero, featured work, services, agency introduction, philosophy orbiters, news, team, and newsletter in order; a dark footer; and the about view as a second routed section sharing the same header and footer. Custom properties hold the seven measured colours and nothing else, transform and opacity carry all animation, and the measured durations from the motion table are applied exactly: the 400-millisecond main entrance after 600 milliseconds, the 1000-millisecond imagery fade, the paired 400- and 300-millisecond hover moves, the header's 200- and 300-millisecond compaction, the mega menu stagger at 650, 750, 850, and 950 milliseconds, the ten-second linear orbiter loop with counter-rotating headings, and the footer's 400-millisecond arrival after 1000 milliseconds. Accordions are real buttons with expanded states, the menu traps focus and closes on Escape, every placeholder panel carries a text alternative, keyboard focus shows a visible outline in the red-orange accent, and the page remains fully readable with scripting disabled because every element's final state is its resting state and entrances only refine it. Reduced-motion preferences settle everything at once, hold the discs at their resting angles, and remove the custom cursor.

## Verify

Check the finished build against this prompt: a slim header with the "Opaline" wordmark and its scribbled-out "AGENCY", a pill "CONTACT US" button whose fill cross-fades over 300 milliseconds, and a hamburger whose lines morph over 200 milliseconds; a header that compacts on scroll with a 200-millisecond background transition and 300-millisecond padding ease; a full-viewport hero placeholder of an extreme eye close-up with the headline "Tomorrow belongs to the brands that make it with people." at the bottom left and no invented hero motion; a "Featured Work" asymmetric grid with the six fictional projects in order, imagery fading in over 1000 milliseconds ease, and the arrow-slide and underline-sweep hover pairing at 400 and 300 milliseconds; seven service accordion rows changing state plainly with no invented panel timing; the pale introduction band with "We're an agency for brands shaping what's next." and the "Meet Opaline Works" link; three philosophy discs resting at 1, 20, and 224 degrees, turning on a 10000-millisecond linear loop with counter-rotating headings at both desktop and mobile sizes; a three-column news row and a four-portrait team strip with only the given fictional names; an inert newsletter block with the lime "SUBMIT THE FORM" button; a dark footer arriving over 400 milliseconds after a 1000-millisecond delay with the fictional phone line, the privacy link, and the studio credit; a mega menu whose items stagger in at 650, 750, 850, and 950 milliseconds; an about view with the Port Sable statement, three values, the Be–Say–Do lines, leadership accordions, and the join-the-team closing; only the seven measured hex values anywhere in the stylesheet; no external media, no real names, no addresses other than .example, no banner of any kind; and reduced-motion mode showing everything settled with the discs held still.
