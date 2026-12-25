---
title: Dario Lume — Identity and Web Design That Delivers Results
sourceUrl: https://miguelrecio.es/
siteType: Portfolio
author: agot
tags: portfolio, brand identity, web design, marquee, dark mode
---

# Dario Lume — Identity and Web Design That Delivers Results

## Role

You are a senior front-end engineer and motion designer rebuilding the one-page portfolio of a fictional freelance identity and web designer. Work from this specification alone. The designer, clients, projects, reviews, prices and places below are invented for the replica; never substitute real people, real businesses or real testimonials. Where this document says placeholder, render a labelled placeholder box instead of photography.

## Goal

Build one long, confident portfolio page that sells a single pair of hands: the same person designs the brand and builds the website. The page moves through a giant display hero, scrolling service marquees, a filterable selected-work grid, services, a website-audit offer with two priced tiers written in words, an about section with a career timeline, client reviews, frequently asked questions and a closing call-to-action band, under a compact floating header and above a structured footer. The visual character is editorial and slightly industrial: cool paper grey, near-black ink, a condensed uppercase display face at enormous sizes, mono labels everywhere, hairline rules, square corners, and a full dark theme that inverts the paper and ink tokens. Motion is everywhere but disciplined: lines of display type rise out of masks, pills fill on hover, marquees drift at different speeds, and the header itself reshapes as the page scrolls.

## Rules

- One page only. Links are in-page anchors or inert links to a fictional address such as https://dario-lume.example/work and never to a real domain. The contact address is written as studio at dario-lume.example in running text.
- Fictional content only: the designer is Dario Lume, based in the invented town of Valderra; every client, project and reviewer is invented.
- No currency symbols or currency codes anywhere. Prices are written in words with no unit attached, for example "a fixed fee agreed in writing" or "four ninety for the express audit". Never use a symbol or a three-letter code.
- Media are labelled placeholder boxes with mono captions, for example "Placeholder — project cover, hotel identity". No photographs of people, no hot-linked images, no real logos; client wordmarks are plain styled text.
- Motion values come from the motion table. The house easing is cubic-bezier(0.16, 1, 0.3, 1); the interface easing is cubic-bezier(0.43, 0.195, 0.02, 1); page transitions use cubic-bezier(0.65, 0, 0.35, 1).
- A light and dark theme toggle is mandatory and must swap the full token set, persist the choice for the session, and animate the swap.
- Respect prefers-reduced-motion: marquees stop, masked lines appear at rest, loops halt, and view transitions become instant fades or nothing.
- Self-contained single file: named fictional font families with system fallbacks, one style block, vanilla script, no external requests.
- Keyboard access throughout: filter chips, accordion questions, theme toggle, menu and the quote dialog all work without a pointer, with visible focus rings.

## Replica Specification

The page is a stack of full-width bands separated by hairlines, each band carrying a mono eyebrow label and a huge display headline whose lines rise from masks on entry. A floating pill-shaped header sits over the top, shrinking and gaining a background as scrolling begins. The hero is typographic, not photographic: three stacked lines of condensed uppercase type with a small portrait placeholder and a rotating word slot. Marquee strips punctuate the page between sections. Work cards are square-cornered with placeholder covers, mono metadata and a hover state that fills the card. The audit band and the closing band invert to ink. Everything aligns to a strict left edge with mono annotations in the margins, like a spec sheet.

## §1 Palette and type

Light theme tokens, measured and renamed:

- Paper: #EDEEF1, page ground. Paper two: #DFE1E6 for alternating bands. Paper light: #F4F5F7 for raised surfaces.
- Ink: #161618, text and inverted bands. Ink foreground on dark: #EDEEF1.
- Muted on paper: #5B6074. Muted two: #4F5468. Muted on ink: #A2A6B4.
- Hairline on paper: ink at about sixteen percent opacity. Hairline on ink: paper at about eighteen percent opacity.
- Availability green: #1DB954 for the status dot only. Alert red: #FF3A3A reserved for form errors.

Dark theme tokens: paper becomes #161618, paper two #1E1E21, paper light #1B1B1E, ink band #0C0C0E, foreground #E8E9EC, muted #A2A6B4 and #A9ADBA. The swap is a token change on the root element, transitioned over 350 milliseconds on the body background.

Type:

- Display stack: "Lume Display", Impact, "Arial Narrow Bold", sans-serif; condensed, uppercase, weight 400, tight leading. Hero size clamp(76px, min(12.2vw, 16.5svh), 190px); section headline clamp(60px, 8.6vw, 136px); sub-headline clamp(48px, 6.4vw, 104px); card headline clamp(40px, 5.2vw, 84px); lead clamp(30px, 3.6vw, 40px).
- Body stack: "Lume Sans", system-ui, sans-serif, weight 500, 17 pixels, line-height about 1.5.
- Mono stack: "Lume Mono", ui-monospace, monospace for eyebrows, metadata, buttons and form labels at 12 to 13 pixels, uppercase eyebrows with tracking.
- Small print 12 pixels mono; form controls 16 pixels mono so phone browsers do not zoom.

Corners are square everywhere except pills, chips, the floating header and the status dot. Borders are one pixel hairlines. Shadows appear only on the floating header, the quote dialog and the page-transition sheet.

## §2 Floating header and menu

A fixed header floats 16 pixels from the top, centred, as a pill with hairline border and translucent paper background. Left: the wordmark "Dario Lume" in mono uppercase. Centre: nav items Work, Services, Templates, About, Contact, each with an underline that sweeps in on hover and a small chevron on Services and Templates opening dropdown panels. The Services panel lists Web design with sub-items, Brand identity with sub-items, and an agency white-label block. The Templates panel lists template counts and starting prices written in words. Right: an availability pill with a pulsing green dot and the text "Available for projects", a language switch with two options, a theme toggle with sun and moon icons and a sliding knob, and a filled pill button "Book a call". As the page scrolls past the hero, the header compresses: its height, padding, icon sizes and font size transition down over 450 milliseconds, and the availability pill collapses to just the dot. On phone widths the nav hides behind a Menu button opening a full-screen sheet with the same items at display size, the availability line, and two closing actions, "Book a call" and "Let us talk now". The sheet enters with the page-transition rise described in the motion table.

## §3 Hero

Eyebrow row: mono labels "Identity and web designer" and "Valderra, working worldwide" with figure captions "Fig. 01 — Mono" and "Fig. 01 — Colour" beside a portrait placeholder box. The headline is three masked lines of display type: "Design", "that delivers", "results." One word slot in the third line cycles through alternatives — results, bookings, enquiries, sales — stepping upward every few seconds inside a one-line mask. Under the headline, a lead paragraph: "Brand and websites for hotels, restaurants, event venues and gourmet producers. One designer from logo to launch, with more than ten years of experience, working for agencies and directly for businesses." Two actions: a filled pill "Book a call" with a sub-label "Free, thirty minutes", and a text link "Or get a website audit". A rotating trio of short client quotes sits at the hero foot, cross-fading, each with an invented attribution. The hero background is paper; a very large outlined display word sits behind the type at low opacity.

## §4 Marquees

Two marquee strips follow the hero. The first scrolls service words leftward — Web design, Brand identity, Site development, Online shops, Virtual walkthrough, Interface design, Website audits — separated by asterisks, display type at about 40 pixels, looping seamlessly over 34 seconds. The second scrolls client sectors rightward — Boutique hotels, Restaurants, Event venues, Gourmet producers, Country houses, Law firms — over 40 seconds in the opposite direction. Both strips pause on hover, stop under reduced motion, and duplicate their content exactly twice for a seamless wrap. A third, slower strip of client wordmarks in plain text appears above the reviews, drifting left over 59 seconds.

## §5 Selected work

Headline "Selected work" over two masked lines, with the standfirst "Brand and web for businesses that sell through their site. Real clients first, concepts labelled as concepts." Filter chips: All projects, Brand, Web, Concepts, Templates, with a mono counter reading "10 / 10" that updates as filters change. The grid holds ten project cards, two columns on desktop, each with a placeholder cover, mono category and year, a display-size project name and a one-line sector note. Invented projects: a translation studio site, a sustainable-energy shop, a law-firm identity, a template collection card, an automotive parts site and its brand guidelines, and four labelled concepts — a winery, a performance-car dealer, a seafood restaurant and a cheesemaker. Filtering animates cards out with a short fade and scale, then the remaining cards settle into place; an empty state reads "No projects in this filter yet" with a View all work button. Below the grid, an NDA band: "Every project — under NDA. More work, shown in private." with a paragraph explaining that most agency work is confidential and can be walked through on a call, plus Book a call and Let us talk now actions.

## §6 Services

Headline "What I do", standfirst "Two things, done by one person: the brand and the website, from the logo to the live site. No hand-offs, nothing lost in between." Three large service rows separated by hairlines, each expanding on hover or focus to reveal detail: Web design, with deliverables list, a note that a landing page takes two to three weeks and a full site one to two months; Brand identity, with logo, colour, typography and guidelines, one to four weeks, and two entry points, Brand starter and Full identity; For agencies, white-label design and build under the agency name. Each row carries a placeholder thumbnail, a mono index number and an arrow that rotates as the row opens. An "All services" pill closes the section.

## §7 Website audit offer

An ink band. Headline "Your website gets visits. It should be getting clients." Copy promises a diagnosis in five working days, in four parts: how the site works today, the customer path with drop-off points, the ten problems costing the most with quick wins, technical and maintenance risks, and a roadmap with costs written in words. Two pricing cards: Express, covering the home page plus up to three pages, fee written as "four ninety"; Full, home page plus up to eight pages with two competitors and wireframes of two key screens, fee written as "nine fifty". Both cards note that tax may apply for local businesses, in words. Actions: "See the audit", "Find the leaks" and "See a sample report", with mono annotations "Sample report, fifteen to twenty-five pages", "Thirty to forty-five minute video call", "Follow-up after fifteen days". The band reveals with the standard masked lines; the pricing cards lift slightly on hover.

## §8 About and timeline

Headline "Designing stories you can navigate." A two-column layout: left, a portrait placeholder and a mono fact list; right, a career timeline with entries such as "Currently, freelance identity and web designer", "Freelance interface designer for an agency", "Studio founder", each with invented dates, followed by three paragraphs of biography in first person, written fresh for the replica, covering training, studio years and the present one-person practice. Inline highlighted phrases in the biography use the ink band treatment in miniature. Actions: "Complete resume" and "More about me". An expandable agency-work row reveals three additional entries.

## §9 Reviews, questions and closing band

Reviews headline "Kind words", standfirst noting sixteen reviews, with text links to review profiles. A grid of review cards, each with a short quote, invented name and role, and a Read more toggle for long quotes; a "Show more reviews" button reveals the remainder with a staggered fade. Questions headline "Your questions answered." with an accordion of six questions — cost, timelines, what is needed to start, working with agencies, revisions, and after launch — each answer two or three sentences, plus a side card "Still not sure? Book a free discovery call." with a Schedule now pill and a note that replies arrive within one working day. The closing band inverts to ink: a rotating circular text badge spinning slowly, a cycling word slot, headline "Let us design incredible work together.", and a large pill "Request a quote" opening the quote dialog. The dialog is a form — name, email, project type chips, budget chips written in words, message, consent checkbox — with square inputs, mono labels, and a submit button that fills on hover; submitting shows a thank-you state inside the dialog. The footer carries the wordmark at display size, columns for Work, Services, Templates and Contact, the availability dot, language and theme controls repeated, and small print with the year and "Designed and built by Dario Lume".

## §8A Motion Table

Source labels rank rendered capture first, then stylesheet measurement, then script. The capture pass recorded 110 genuine animation events on desktop; the mobile pass timed out, so phone behaviour is specified from the stylesheet and labelled CSS where relevant.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Section enters viewport | Masked display lines, transform | translateY 108 percent to 0 | 1100ms, stagger 90ms per line | cubic-bezier(0.16, 1, 0.3, 1) | IntersectionObserver, once | Vanilla CSS; free alternative GSAP | Lines at rest | CSS |
| 2 | Section enters viewport | Reveal blocks, opacity and transform | opacity 0, translateY 24px to rest | 900ms, per-block delay variable in ms | cubic-bezier(0.16, 1, 0.3, 1) | Observer, once | Vanilla CSS | Instant | CSS |
| 3 | Scroll begins | Header shell, height, padding, font size | Tall to compressed | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Scroll position toggle | Vanilla CSS | Instant resize | CDP |
| 4 | Scroll begins | Header icons and knob, width and height | 14px to 24px class sizes | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | With row 3 | Vanilla CSS | Instant | CDP |
| 5 | Theme toggle | Knob transform; body background-colour | Knob slides across; paper to ink tokens | Knob 500ms; background 350ms | cubic-bezier(0.77, 0, 0.175, 1); interface easing cubic-bezier(0.43, 0.195, 0.02, 1) | None | Vanilla CSS variables | Instant swap | CDP |
| 6 | Hover or focus | Nav underline, transform | scaleX 0 to 1 and out the other side | 750ms | cubic-bezier(0.19, 1, 0.22, 1) | None | Vanilla CSS | Underline instant | CSS |
| 7 | Hover | Nav link icon, transform | translate 0 to 2px diagonal | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | None | Vanilla CSS | No move | CSS |
| 8 | Hover or focus | Pill button fill and padding | Fill sweeps, padding grows to reveal arrow | 550ms, settle colour snap at 550ms delay | cubic-bezier(0.16, 1, 0.3, 1) | None | Vanilla CSS | Colour change only | CDP |
| 9 | Always | Availability dot blink and pulse ring | opacity 1 to 0.25 at midpoint; ring scales out | Blink 1600ms step-end loop; pulse 2000ms loop | step-end; declared house easing, rendered linear | None | Vanilla CSS | Steady dot | CDP |
| 10 | Always | Services marquee, transform | translateX 0 to minus 50 percent, loop | 34000ms loop | linear | None, pauses on hover | Vanilla CSS | Static strip | CDP |
| 11 | Always | Sectors marquee, transform | translateX minus 50 percent to 0, loop | 40000ms loop | linear | None | Vanilla CSS | Static strip | CDP |
| 12 | Always | Client wordmark strip, transform | 0 to minus 50 percent, loop | 59000ms loop | linear | None | Vanilla CSS | Static | CDP |
| 13 | Always | Hero word cycle, transform | Steps of 1.2em through four words | 10000ms loop with holds at 0, 28, 58 and 92 percent | Declared cubic-bezier(0.77, 0, 0.175, 1), rendered linear | None | Vanilla CSS keyframes | First word only | CDP |
| 14 | Always | Closing word cycle, transform | Steps of one line through three words | 9000ms loop | Declared cubic-bezier(0.65, 0, 0.35, 1), rendered linear | None | Vanilla CSS | First word only | CDP |
| 15 | Always | Circular badge text, rotate | 0 to 360 degrees, loop | 22000ms loop | linear | None | Vanilla CSS | Static badge | CDP |
| 16 | Filter change | Work cards, opacity and transform | Fade and scale out, remaining cards settle | 600ms out, 800ms settle, 300ms stagger group | cubic-bezier(0.16, 1, 0.3, 1) | None | Vanilla script plus CSS; alternative FLIP helper | Instant swap | CDP |
| 17 | Card hover | Work card background and cover scale | Paper to ink tint; cover scale 1 to 1.04 | 400ms background, 800ms transform | ease for colour; house easing for transform | None | Vanilla CSS | Colour only | CDP |
| 18 | Accordion toggle | Answer panel height and chevron rotate | Height 0 to content; chevron 0 to 180 degrees | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | None | Vanilla script measuring height | Instant open | CDP |
| 19 | Dropdown open | Services and Templates panels, opacity, transform, visibility | opacity 0, translateY 8px to rest; visibility delayed 800ms on close | 250ms in, 300ms out | cubic-bezier(0.55, 0.06, 0.68, 0.19) on exit | None | Vanilla CSS | Instant | CDP |
| 20 | Page or sheet transition | Incoming sheet rise; outgoing sheet sink and dim | translateY 100vh to 0; outgoing translateY minus 6vh scale 0.94 brightness 0.55 | In 750ms; out 380ms | cubic-bezier(0.65, 0, 0.35, 1); in variant cubic-bezier(0.22, 1, 0.36, 1) | None | View Transitions API; free alternative is a fixed sheet with CSS animation | Cross-fade 350ms or instant | CSS |
| 21 | Form focus | Input border colour and shadow; checkbox tick scale | Muted border to ink; tick scale 0 to 1 rotated | 300ms | House easing for tick, ease for border | None | Vanilla CSS | Instant | CSS |
| 22 | Reviews expand | Extra review cards, opacity and transform | opacity 0, translateY 24px to rest | 900ms, stagger by index | cubic-bezier(0.16, 1, 0.3, 1) | None | Vanilla CSS | Instant | CSS |

Script on the source is small and framework-free in behaviour: an IntersectionObserver for reveals, requestAnimationFrame for header state, and no duration or easing literals of consequence, so timing authority rests with the stylesheet and the rendered capture. Rendered easing for the looping keyframe rows reported as linear even where a curved easing is declared, because the capture samples the animation-level timing; both values are recorded above and the declared value is the one to implement.

## Responsive

At 1920 by 1000 the hero headline approaches its 190 pixel cap, work cards sit two across with wide gutters, and the floating header shows every control. Below 1200 pixels the availability text hides, leaving the dot; below 900 pixels the nav collapses to the Menu button, services rows stack their thumbnails above text, and the audit pricing cards stack. At 390 by 844 the hero headline sits near its 76 pixel floor, marquees keep their speed but smaller type, work cards are one column, filter chips scroll horizontally, the quote dialog becomes a full-screen sheet, and footer columns stack. Display type uses clamp with viewport and small-viewport-height terms so the hero never overflows a short landscape phone. No horizontal scrolling at any width; marquee tracks are clipped by their bands.

## What does not exist

There is no blog, no shop checkout, no booking calendar embed, no chat widget, no real photography, no client logos as images, no map, and no second page; template and service detail pages are inert links. Prices never carry a symbol or code. The quote dialog does not send anything. If a feature is not described above, do not add it.

## Build

Build a single HTML file with embedded style and script. Define both themes as custom-property sets toggled by a data attribute on the root. Script modules: reveal observer adding an in-view class and setting per-line index properties; header compression on scroll with a passive listener; theme toggle persisting to session storage; filter logic updating the counter and animating card visibility; accordion with measured heights; menu sheet and quote dialog with focus trapping and escape to close; marquee duplication guard so content is written once in markup and cloned by script. Use the View Transitions API for the menu sheet where available, falling back to the CSS sheet animation with identical timing. Keep script dependency-free and under about seven hundred lines.

## Verify

Check, in order: hero lines rise at 1100 milliseconds with 90 millisecond stagger, once; the word cycle steps every few seconds and holds; both marquees loop seamlessly in opposite directions and pause on hover; scrolling compresses the header over 450 milliseconds; the theme toggle slides its knob in 500 milliseconds and the whole page inverts without a flash of unstyled colour; filters update the counter and animate cards; the accordion opens smoothly and by keyboard; dropdowns close with the delayed visibility; the menu sheet rises in 750 milliseconds; the quote dialog traps focus and shows its thank-you state; at 390 pixels wide there is no horizontal scroll; with reduced motion emulated, marquees and loops are still and all type is at rest; and a text search finds no currency symbol or code, no real person or business name, and no external address other than fictional example addresses.
