---
title: Loamledger — Climate Capital, Moved Sooner
sourceUrl: https://www.terrasetclimate.org/
siteType: Landing Page
author: tole
tags: nonprofit, climate, editorial, sidebar, slider
---

# Loamledger — Climate Capital, Moved Sooner

## Role

You are a front-end builder recreating a single long-form nonprofit landing page as a faithful visual and behavioural replica, with entirely fictional branding, people, organisations, projects, quotations, news items, and copy. Build one self-contained page. Do not copy any real organisation's name, logo, photography, partner marks, staff identities, or article titles; every visible word and image in your build is invented for this exercise and supplied or described below.

## Goal

Produce a warm, editorial, print-like landing page for "Loamledger", a fictional nonprofit that moves donated money into under-funded climate projects earlier than conventional markets would. The page should feel calm, confident, and quietly urgent: a narrow sticky side rail on desktop, very large light-weight sans-serif headlines on a warm bone background, hairline charcoal rules everywhere, square bordered cards that invert to charcoal on hover, a dark testimonial slider, a slow logo marquee, people lists, news cards, and a split dark/light closing call to action above a large footer. A visitor should understand within one screen that this is a giving vehicle, and should be able to reach a "Give today" action from the side rail, the hero, the middle of the page, and the footer.

## Rules

- Fictionalise everything: brand, people, roles, partners, projects, quotes, dates, and contact details are invented. Use only `.example` addresses for email and links (for example `hello@loamledger.example`); never use a real domain for a fictional link.
- Media are labelled placeholder boxes, never real photographs or real logos. Each placeholder states what it stands in for, such as `[Placeholder: aerial photograph of a restored wetland at dawn]` or `[Placeholder: partner wordmark]`. Keep placeholder boxes in the same proportions and positions as the layout describes.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values, gradients, or coloured shadows. Where a tint is needed, reuse a listed colour at reduced opacity.
- Typography is described by character only. Do not name or load any proprietary typeface; pick a neutral grotesque sans with light, regular, and medium weights, plus an optional quiet serif for occasional emphasis if needed.
- Corners are square throughout. Buttons, cards, inputs, and image frames have no border radius except the small circular people portraits.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind.
- Motion must follow §8A exactly. Timings marked "not recorded" must not be given invented millisecond values; implement them as simple, tasteful state changes or leave them static.
- Keep the page fully responsive and keyboard accessible: visible focus states, a skip-to-content link, semantic headings in order, and alt text on every placeholder treated as an image.
- Respect `prefers-reduced-motion`: stop the marquee and the testimonial autoplay, and remove hover transitions.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Warm bone page background: `#eeebe6`. This is the dominant field colour for the whole page, the side rail, light cards, and light call-to-action blocks.
- Charcoal ink: `#2c2c2c`. Body text, hairline borders, dark buttons, dark cards on hover, the testimonial panel, and the dark half of the closing call to action.
- Fired clay accent: `#c36622`. Used sparingly: text selection in one variant, small eyebrow markers, focus emphasis, and the occasional underlined link hover. Never use it as a large background field.
- Pale stone: `#e5e3de`. Quiet fills behind news thumbnails, portrait placeholders, and inactive slider pagination bars.
- Mid stone: `#d9d7d2`. Secondary rules, inactive pagination, and placeholder box borders where charcoal would be too strong.
- White: `#fff`. Text on the darkest buttons and selection text; used sparingly so the bone background stays dominant.
- Near-black selection ink: `#252525`. Text-selection background, paired with white selection text.

Type character: a neutral, slightly humanist grotesque sans-serif throughout, set light for display sizes. Headline 1 is about 4em, weight 300, line-height 1.0–1.1, letter-spacing about -0.025em. Headline 2 is about 2.5em, weight 300, line-height 1.1, letter-spacing about -0.02em. Body text is 1rem, weight 400, line-height 1.5, in charcoal on bone. Eyebrow labels are 1rem, uppercase, letter-spacing about 0.05em, underlined with a thin underline offset close under the text, with generous space below. Buttons are uppercase, letter-spacing about 0.02em, small, with padding around 1em by 1.5em. Links use a thin underline (about 0.07em thick) positioned under the text. Antialiased text rendering throughout. The overall impression is a printed annual report translated to the web: lots of air, hairlines instead of shadows, and hierarchy carried by size and weight rather than colour.

Layout system: a 90%-wide centred container with a very generous maximum width, sections padded about 5% top and bottom on desktop (about 4rem at smaller widths), and a twelve-column-feeling grid with wide gutters. On desktop the page is offset by a sticky left rail roughly 107px wide and full viewport height, separated from the content by a 1px charcoal right border, on the bone background. Content scrolls beside it; the rail does not.

## §2 Side rail and navigation

Desktop: a sticky vertical rail pinned to the left edge, full viewport height, bone background, 1px charcoal right border, padding about 1.5rem, contents spaced between top and bottom and centred horizontally. At the top sits a compact fictional wordmark placeholder, `[Placeholder: Loamledger wordmark, stacked]`, linking to the top of the page with an accessible label such as "Loamledger home". Below it, a square outlined button labelled "Donate" is rotated 90 degrees so it reads bottom-to-top along the rail; it has a minimum width around 8rem, a charcoal border, bone background, and charcoal uppercase text, and it inverts on hover (see §8A). Keep enough bottom margin on the rotated button that it never collides with the wordmark. A skip-to-content link is the first focusable element and moves focus to the main region.

There is no conventional top menu bar with many links on desktop; the rail plus in-page calls to action carry navigation. Where a menu button appears at smaller widths, opening it locks body scroll while it is open and restores scrolling when closed; the open/close animation timing is not recorded, so use a plain show/hide with the standard 300ms colour transition on the button itself only.

Mobile and tablet: the rail becomes a static horizontal bar across the top, full width, auto height, with a 1px charcoal bottom border instead of a right border, padding about 1.5rem vertically. The wordmark sits left, the Donate button sits right and is no longer rotated. Nothing is sticky in this arrangement.

## §3 Hero

The first section is a hero with reduced top padding (about 3% desktop, 5% at smaller widths), arranged as a column that centres its content. A wide image frame dominates: full container width, aspect created with roughly 57% top padding, overflow hidden, with a labelled placeholder inside: `[Placeholder: wide photograph of young mangrove shoots in shallow coastal water, soft morning light]`. Overlaid at the bottom of the frame, inside about 3rem of padding, sits the hero copy block above the image layer: a small underlined eyebrow such as "A giving vehicle for climate repair", then the single H1, "Climate repair, funded sooner." in the light 4em display style, then a short supporting line, then a square dark button labelled "GIVE TODAY" (charcoal background, bone text, charcoal border) that inverts on hover. If the placeholder image is light, keep the copy on the bone field below the frame rather than forcing white text over imagery; legibility wins. A slim downward arrow motif may sit at the frame's edge as a scroll hint; its animation is not recorded, so keep it static.

Immediately under the hero, a statement section carries one large H2: "We move donated capital into high-impact, under-funded climate repair." Set it across roughly eight of twelve columns, light weight, with an underlined eyebrow above it reading "What we do". No card, no border; just type and air.

## §4 The problem

Next section, eyebrow "Why now", H2: "A changing climate threatens the places we love most." Body copy in two short paragraphs, fictional and plain-spoken, for example: "Our health, our coasts, our farms, and our children's futures are all exposed. Yet the connection feels abstract, and it is hard to know where to begin — so most of us do nothing. Only a small share of global giving reaches climate work at all." Then a short emphasised line: "Loamledger breaks the paralysis." followed by "We connect people to the impact they care about, and move capital where it is needed most." Keep the measure comfortable, roughly 60–75 characters per line, and let the section breathe with the standard 5% vertical padding. A hairline charcoal rule may separate this section from the next.

## §5 What we fund — feature cards

Eyebrow "Portfolio", H2: "We fund early, under-resourced climate solutions with outsized potential." Supporting line: "We back young projects that conventional markets are not ready to touch, in three areas." Then a vertical stack (not a multi-column grid) of three full-width bordered feature cards, each separated by about 1.5rem, the stack beginning about 4rem below the heading (2.5rem in the tighter variant).

Each card: 1px charcoal border, square corners, padding about 1.25rem, flex column with space between a top row and a paragraph. The top row aligns its items to the bottom edge, spaced apart: a card title in a medium heading size on the left and a small square icon placeholder about 2.5rem on the right, `[Placeholder: line icon]`. The paragraph below is about 80% of the card width on desktop (85% at mid widths, 100% on small screens). On hover the whole card inverts: background becomes charcoal and text becomes bone, over 300ms with the easing in §8A. The three fictional cards are:

1. "Greenhouse-gas removal" — "Drawing carbon dioxide back out of the air and storing it for centuries, from mineral weathering to ocean alkalinity pilots."
2. "Super-pollutant elimination" — "Stopping methane leaks and refrigerant losses at the source, for the fastest near-term cooling available anywhere."
3. "Emerging ideas" — "New pathways that need early capital to prove themselves before conventional funders will engage."

Under the stack, a quiet underlined text link: "Submit your project", pointing to a `.example` address. It is a text link, not a button.

## §6 How the money works — mechanism cards

Eyebrow "Mechanisms", H2: "We design financial tools that multiply every donated dollar." A second stack of three feature cards in exactly the same bordered, inverting style as §5:

1. "Advance purchase commitments" — "We commit capital to projects upfront, giving them the revenue to build, hire, and scale before market funding arrives."
2. "A revolving fund" — "A donated fund that pre-purchases verified removal credits, sells them on to corporate buyers, and reinvests the proceeds into new commitments."
3. "Recoverable grants" — "We structure capital that unlocks funders who need a return but can accept more risk than traditional investors."

Below the cards, a dark square button "Give today" and, beside or beneath it, an underlined text link "Explore our impact". Keep both in the same row on desktop, stacked on mobile.

## §7 Who it is for — donor cards

Eyebrow "For donors", H2: "For people who want to give with purpose." Three more inverting feature cards, same construction:

1. "Personal impact" — "Our lives leave a footprint. We connect people to climate solutions that directly address the emissions they feel responsible for."
2. "Local impact" — "Climate change hits close to home. From a watershed to a coastline to a heat-stressed neighbourhood, our projects restore the places people care about."
3. "Systemic impact" — "The solutions that will stabilise the climate already exist; they are simply not market-ready. Early catalytic capital gets whole sectors moving."

A single underlined link "Explore our impact" closes the section. The repetition of the card pattern across §5–§7 is intentional: one component, three uses, identical hover behaviour.

## §8 People

Eyebrow "Team", H2: "A lean team, backed by a coalition of climate experts." Three subsections, each introduced by an H3: "Staff", "Board", and "Advisory council". The advisory subsection carries one supporting sentence: "Climate leaders and experts in science, technology, and finance who help us move donated capital toward high-impact solutions."

People are presented as a list of compact cards. Each card is a link (to a `.example` profile address) containing a small circular portrait placeholder about 65px across (50px on small screens), `[Placeholder: portrait]`, the person's fictional name in a medium weight, and their fictional role beneath in smaller text. Cards have about 1.5rem of vertical padding and hairline separation; in the compact variant the name/role block and a small arrow or "Profile" label sit on one baseline row, spaced apart. Invent five staff, three board members, and a longer advisory list of about fifteen names with plausible fictional affiliations such as "Director of Estuary Science, Northlight Institute" — never real people or real employers. On narrow screens (479px and below) each list shows only the first five people, with a "Show all" button beneath; activating it reveals the rest of that list and hides the button. If a list has five or fewer people, no button is shown. The reveal timing is not recorded; make it an immediate display change. Hovering a person card transitions its text colour over 300ms per §8A; do not lift, scale, or shadow the card.

## §9 Testimonial slider

A full-width dark panel: charcoal background, bone text, padding about 3rem (about 1.9rem and slightly smaller type on small screens), overflow hidden. Inside, a one-slide-at-a-time slider with 24px space between slides, looping, keyboard navigable, auto-height so the panel grows or shrinks with each quote. Each slide holds one large fictional quotation in the light display style at a reduced size, the speaker's fictional name, and their fictional descriptor, for example: "The tax-efficient structure means our gift goes further, and the projects it funds are exactly the ones the market was ignoring." — "Maren and Jules Okafor, Loamledger donors". Write four such quotes from invented donors, founders, and programme leads. Beneath or beside the slider, a row of pagination bars: inactive bars in pale stone, the active bar in bone; the pagination strip itself is horizontally scrollable with auto-width items and free-mode dragging. Slide changes animate transform and height over 800ms with plain ease; autoplay advances every 8000ms and stops permanently once the visitor interacts. Both timings are specified in §8A. Provide visible previous/next controls or rely on pagination plus keyboard, but ensure the slider is operable without a pointer and that autoplay pauses on hover and focus.

## §10 News

Eyebrow "Journal", H2: "News from Loamledger." A row of three news cards on desktop, stacking on mobile. Each card: a thumbnail placeholder in pale stone, `[Placeholder: article thumbnail]`, a date line and a small category label such as "Blog", an H3 headline, and an underlined "Read more" link to a `.example` address. Fictional examples: "How we unstuck climate capital this year", "A shared opportunity fund for coastal repair", and "Partnering to scale biochar with smallholder farmers". Dates are invented and formatted like "15 December 2026". Under the row, an underlined link "All news". Card hover is a 300ms colour/opacity change only, per §8A; no image zoom is recorded, so do not add one.

## §11 Portfolio marquee and partners

Eyebrow "Portfolio", H2: "Putting donated dollars behind high-quality carbon removal projects." Beneath, a full-width marquee strip of project logo placeholders, `[Placeholder: project wordmark]`, in a single flex row with a consistent gap. The strip is duplicated enough times to fill the width plus one extra copy, then translated left by exactly one copy's width plus the gap, looping seamlessly. One full cycle takes 30 seconds, linear, repeating forever (see §8A). Logos are monochrome charcoal on bone, vertically centred, each no taller than about 70px. An underlined "Learn more" link follows.

Then a partners block: a bordered light panel (bone background, charcoal text, centred, generous bottom padding around 3.5rem) with an uppercase eyebrow "Partners" and a grid of partner logo placeholders. Each logo link centres its placeholder, pads it slightly, and fades to 70% opacity on hover over 300ms. All partner names are fictional placeholders; never reproduce a real foundation or company mark.

## §12 Closing calls to action

Two side-by-side blocks, each at least about 22rem tall, padding about 2.5rem, 1px borders, flex column with content spaced between top and bottom. Left block is dark: charcoal background, bone text, H2 "Donate." and the line "Make a tax-deductible gift and pull carbon out of the atmosphere." with a light square button. Right block is light: bone background, charcoal text, H2 "Stay connected." and the line "Subscribe for the latest news from Loamledger." containing an email input and a dark subscribe button; the input is square-cornered with native appearance removed, and its placeholder text changes colour when the block is hovered. On submit, show a success message "Thanks, we'll be in touch!" and an error message "Oops! Something went wrong while submitting the form." for failures; the success state is triggered after a 1000ms delay (see §8A). Above these blocks, a centred prompt may appear: "Know a project we should support?" with an underlined "Submit your project" link. On mobile the two blocks stack, each keeping its full border.

## §13 Footer

Generous top spacing (about 8em desktop, 6em mid, 3em small). A large fictional wordmark placeholder about 16em wide, `[Placeholder: Loamledger wordmark, large]`. A prominent email link in a large size (clamped roughly between 2em and 3.5em), `hello@loamledger.example`, underlined thinly. A row of small social icon placeholders about 1.5rem each with 1rem gaps, each an accessible link to a `.example` address. A legal line: "Loamledger is a fictional registered nonprofit." plus a short disclaimer paragraph explaining that using the site means agreeing to the privacy policy, with an underlined "Privacy Policy" link, and a line offering the most recent annual filing via an underlined "Click here" link. A bottom row, spaced between and aligned to the baseline, holds the copyright line with an automatically updating year on the left and a credit such as "Design and build by Studio Fernwood" (fictional) on the right. Footer link hovers follow the standard 300ms colour transition.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must not be assigned invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Feature card (§5–§7) | Background bone to charcoal; text charcoal to bone | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Rendered capture, both viewports |
| Hover / focus | Buttons, including rotated rail Donate and dark buttons | Colour and background-colour invert | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Rendered capture, both viewports |
| Hover | Text links, people cards, news links | Text colour change | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, both viewports |
| Hover | Partner logo links | Opacity to 0.7 | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, both viewports |
| Autoplay / pagination / keyboard | Testimonial slider track | Transform slide change | 800ms | ease | Rendered capture, both viewports |
| Slide change | Testimonial slider container | Height adjusts to new slide (auto-height) | 800ms | ease | Rendered capture, both viewports |
| Idle | Testimonial slider | Autoplay advance; stops after first interaction | 8000ms delay | n/a | Script literal |
| Page load, continuous | Portfolio logo marquee | Translate left by one copy width plus gap, loop forever | 30000ms per cycle | linear (none) | Script literal and duration attribute |
| Form submit | Subscribe form success state | Success message triggered after delay | 1000ms delay | n/a | Script literal |
| Click | Mobile menu button | Body scroll locks while open, restores on close | not recorded | not recorded | Script behaviour only |
| Click | "Show all" people button (small screens) | Remaining people revealed, button hidden | not recorded | not recorded | Script behaviour only |
| Scroll into view | Section headings and cards | Any entrance reveal | not recorded | not recorded | Not observed in capture |
| Page load | Hero image and headline entrance | Any intro animation | not recorded | not recorded | Not observed in capture |

Notes: no keyframe animation beyond a generic loading spinner was measured in the stylesheet, and no spinner, loader, or consent artefact is part of this replica. Hover transitions that were interrupted mid-flight in capture reported shortened durations; the specified 300ms is the full, uninterrupted value. The marquee and autoplay are script-driven and did not appear as rendered animation events, so their figures rest on script literals alone and are labelled as such.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px, and 479px, with a min-width 768px rule for one component. Above 991px: sticky left rail, 5% section padding, feature-card paragraphs at 80% width, closing blocks side by side, news in a row. At and below 991px: the rail becomes a static top bar with a bottom border, section padding becomes about 4rem, the hero loses any maximum height, and multi-column rows begin stacking. At and below 767px: containers go full width, testimonial padding drops to about 1.9rem with slightly smaller type, footer top spacing reduces, and card top rows stack vertically with the icon above the title. At and below 479px: people lists show only the first five entries with a "Show all" button, portraits shrink to about 50px, feature-card paragraphs take the full width, and footer spacing tightens to about 3em. Both desktop (1440×900) and mobile (390×844) rendered captures completed successfully and showed the same motion system; no viewport was left unverified. Touch targets for buttons and links must remain at least 44px tall on small screens even where the desktop design is tighter.

## What does not exist

- No top navigation bar with section links on desktop; navigation is the side rail plus in-page calls to action.
- No pricing table, checkout, cart, or donation amount selector on this page; giving happens off-page via the Donate buttons.
- No search, no account or login, no comment section, and no live chat.
- No cookie or consent banner, no pop-up, and no exit-intent overlay.
- No dark-mode toggle; the bone-and-charcoal scheme is fixed.
- No video background, parallax scrolling, scroll-jacking, or pinned scroll sequences were observed; do not add them.
- No rounded cards, drop shadows, gradients, or coloured illustration system; placeholders and hairlines carry the design.
- No real photography, real logos, real people, or real article content anywhere in the build.

## Build

Build a single page with semantic landmarks: skip link, header rail, main with one H1 and H2-led sections in the order §3–§12, and a footer. Implement the feature card, people card, news card, and call-to-action block as reusable components so the three card sections share identical markup and hover behaviour. Use CSS custom properties for the seven palette colours and reference them everywhere; audit the final stylesheet so no other hex value appears. The testimonial slider needs looping, 24px slide spacing, auto-height, keyboard support, clickable pagination bars that reflect the active slide, 800ms ease transitions on transform and height, and 8000ms autoplay that disables itself after the first manual interaction and pauses on hover, focus, and reduced-motion preference. The marquee needs enough duplicated copies to cover the container width plus one, a measured copy width plus gap as the translation distance, a 30000ms linear infinite loop, and a pause under reduced-motion. The people "Show all" behaviour applies only at 479px and below. The subscribe form validates an email address, then shows the success message after 1000ms, or the error message on failure, without navigating away. The footer year updates automatically. All fictional links point to `.example` addresses and all media are labelled placeholder boxes with the proportions described.

## Verify

Check the finished page against this list before calling it done: the rail is sticky and full-height on desktop with a rotated Donate button, and becomes a static top bar at tablet width and below; only the seven listed hex colours appear anywhere in the output; headlines are light-weight grotesque at the specified scale with underlined uppercase eyebrows; every feature card inverts to charcoal on hover over 300ms with cubic-bezier(0.165, 0.84, 0.44, 1); partner logos fade to 0.7 opacity over 300ms; the testimonial slider advances every 8000ms, transitions transform and height over 800ms with ease, loops, responds to keyboard and pagination, and stops autoplaying after interaction; the marquee loops seamlessly over 30000ms linear with no visible jump; people lists truncate to five with a working "Show all" at 479px and below; the subscribe form shows success after 1000ms and the error message on failure; no cookie banner, pop-up, rounded card, shadow, gradient, real brand name, real person, or real logo appears; every link and email uses a `.example` address; keyboard focus is visible on every interactive element; and with reduced motion enabled, the marquee and autoplay stop and transitions are removed. Finally, resize through 1440px, 991px, 767px, 479px, and 390px widths and confirm nothing overlaps, the rail never covers content, and the closing blocks stack cleanly.
