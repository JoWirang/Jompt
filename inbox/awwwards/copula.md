---
title: Bondline
sourceUrl: https://copula.agency/
siteType: Agency & Studio
author: agot
tags: agency, branding, orange, accordion, rotating-headline
---

# Bondline — Digital and Branding Agency Site

## Role

You are a senior front-end engineer and motion designer. Build a complete, polished, single-page agency homepage with supporting sub-page shells, matching the layout, rhythm, colour blocking, typography scale, and motion behaviour described below as closely as possible, while using only the fictional brand, fictional clients, and fictional copy supplied in this prompt.

## Goal

Recreate a bold orange-led branding agency homepage whose hero headline rotates one word letter by letter, followed by a pinned diagonal manifesto, single-open service and work accordions, a client-logo strip with a rating badge, an about teaser with word-by-word scroll highlighting, a three-card news row, and a large dictionary-style footer. Include a working pill navigation menu, a cookie-consent banner, a custom cursor follower on the main call to action, fullscreen page-transition panels, and contact, work, blog, and about page shells reachable from the navigation.

## Rules

- Use only the fictional name Bondline and the fictional clients, people, and copy in this prompt. Never use a real agency, client, product, or person name.
- Every image, logo, portrait, and video is a labelled placeholder box with a caption such as "Placeholder: campaign still, cheese brand launch". Do not hotlink stock photography and do not reproduce any real logo artwork; client logos are plain fictional wordmarks in text.
- Contact details use a reserved example domain placed mid-sentence, for example write to hello@bondline.example for new work, and keep that pattern whenever an address appears.
- No prices appear anywhere on this site. Do not invent pricing, currency, or checkout behaviour.
- Motion values in the motion table are measured values. Where a row says "not recorded", implement a sensible equivalent and label it in code comments as an estimate; never present an estimate as measured.
- Respect keyboard focus visibility, semantic landmarks, alt text on placeholders, and a single logical heading order, except for the deliberate two-H1 hero described below.
- The site language is English only. There is no language switcher and no theme switcher.

# Replica Specification

## §1 Palette and type

Measured palette, sampled from the served stylesheet:

- Signal orange `#FC5100` — hero background, manifesto panel, primary colour blocks, scribble accents. A darker pressed shade `#EB4C00` appears once.
- Electric blue `#0501DE` — asterisk mark, blob call-to-action button, page-transition panel, blue feature panels with white text.
- Cream `#F4EFE9` — headline text on orange, pill navigation background, light section background.
- Pale blue `#AEB8FF` — cursor follower disc and soft highlights.
- Ink `#000000`, near-black `#1F1F1F` and `#242424` — body text and dark panels.
- Warm grey `#464645` — secondary text. Stone `#C0B6AC` — hairlines and muted labels. White `#FFFFFF` — text on blue and card surfaces.

Typography: display headings in a tall condensed sans in the Bebas Neue family, uppercase, line-height about 85 to 86 percent, letter-spacing about -0.68px at 68px. The hero H1 steps through line-heights of 85px on small screens, 100px at the medium breakpoint, 145px at extra-large, and 85 percent at the widest breakpoint; rendered mobile H1 size measured 100px at a 390px viewport. Body and interface text in a humanist sans in the Mulish family at 15px, 16px, 20px, and 22px steps, with 10px micro-labels for badges. Section eyebrows are small uppercase labels with wide tracking. Buttons are pill or blob shaped with uppercase condensed labels. Corner radius is generous on pills and cards, square on full-bleed colour panels.

## §2 Header and navigation

A slim header sits over the hero: fictional wordmark "bondline" in lowercase condensed type at the left, and a circular "+" button labelled "Open navigation menu" at the right. Activating it changes the glyph to "×", relabels it "Close navigation menu", and reveals a row of cream pill links: About, Blog, Work, Contact. On first load the pills may already be visible in the header capture; on later loads only the logo and "+" show until opened — replicate the closed-by-default behaviour with the pills sliding in. A small note in the header area reads "New name, same studio DNA". There is no search, no account link, and no language control. Navigation clicks trigger the fullscreen page transition described in §11 before the destination shell renders.

## §3 Hero

Full-viewport orange `#FC5100` panel. Two H1 elements, deliberately: H1 number one reads "Your" followed by a rotating middle word, and H1 number two reads "agency", so the rendered headline reads "YOUR BRANDING AGENCY" in cream condensed capitals across stacked lines. The rotating word cycles through at least branding, digital, all-in-one, and creative; the complete rotation list was not recorded, so use exactly those four words. Each letter of the rotating word is its own inline-block span whose resting start state is opacity 0 and translateY(50px); letters rise into place one by one. A large blue asterisk mark sits beside the headline and rotates extremely slowly (see motion table). A blue blob-shaped button labelled "LET'S BOND" links to the contact page; hovering it reveals a pale-blue circular cursor follower disc over the blob with no visible colour change to the blob itself. An awards-style badge reading "W. Honors" is pinned to the right edge of the hero; its destination was not recorded, so make it a non-navigating badge. The only moving hero element observed was the rotating word; the asterisk, blob, and orange background otherwise stay constant, apart from the slow asterisk rotation captured in the motion table. First load shows a brief blank white frame, then the hero letters animate in; there is no separate loader graphic.

## §4 Manifesto

Eyebrow "OUR MANIFESTO" and the positioning line "THE BOND BEHIND BRAND SUCCESS". The main statement is a large H2: "WE BRING STRATEGY, CREATIVITY, AND AN AGILE APPROACH TOGETHER TO HELP BRANDS CONNECT WITH PEOPLE, AND TURN THAT CONNECTION INTO REAL RESULTS." The section is pinned while scrolling and the statement slides diagonally across the panel as scroll progresses, so the homepage needs several scroll steps to pass it. Implement pinning with a scroll-linked transform; the exact diagonal distance and scrub easing were not recorded. Keep the text fully readable at the end of the pin and release the pin cleanly into the services section.

## §5 Services accordions

Eyebrow "SERVICES" with three single-open accordions; opening one closes the others, and the first is open by default. Each expanded panel shows a short paragraph, a row of service pills, and a labelled image placeholder.

1. Performance and Growth — "We track, measure, and optimize to ensure lasting results." Pills: Digital advertising strategy, Analytics and reporting, Campaign tracking and optimization, Conversion rate optimization, SEO, Email marketing, Web design and development.
2. Creative Solutions — "We are here to make brands impossible to ignore." Pills: Creative campaigns, Branding, Social media, Influencer marketing, Copywriting, Graphic design.
3. Digital Presence — "We build websites and platforms that look good and work hard." Pills: Web design and development, UI/UX, Web analytics and data, CMS platforms.

Below the accordions, a call-to-action band reads "Ready when you are. Reach out and see what happens when the right minds connect" with a "Let's bond / Contact us" link to the contact page. Accordion height animation uses the measured 200ms ease-out open and close values in the motion table; the rendered capture also showed a linear timing on one open event, so prefer ease-out and note the variance in a code comment.

## §6 Featured work accordions

Eyebrow "FEATURED WORK" with three single-open work accordions for fictional clients, each expanding to a paragraph, service pills, a labelled campaign placeholder, and a "See more" link.

1. Northfield Cheese — launching the brand meant creating more than awareness; it meant building a social identity people could instantly recognise, through bold visuals, witty storytelling, and carefully selected creator collaborations. Pills: Social Media, Influencer Marketing, Creative Concepts, Digital Advertising, Creative Campaigns, Copywriting, Graphic Design. The served page also references campaign video files for this case; use a labelled video placeholder with a play affordance, muted and looping, with no real footage.
2. Kindred Circle — following a rebrand, an awareness campaign made kindness visible and volunteering feel deeply personal, through digital storytelling, media amplification, and outdoor presence that turned quiet acts of humanity into a message strong enough to move a whole community. A labelled video placeholder belongs in this panel too.
3. Harbor Drugstores — a retail campaign case; this panel was not opened during observation, so write a short fictional paragraph in the same voice and mark its detailed contents as not recorded in a code comment.

## §7 Clients strip

Heading "When the Connection is real, it shows", with an orange hand-drawn scribble stroke across the word "CONNECTION". A badge reads "OVERALL CLIENT RATING SCORE 9.6". Below, a grid or strip of twenty fictional client wordmarks as plain text placeholders labelled Client Logo 1 through Client Logo 20 in accessible names, with invented wordmarks such as Northfield, Harbor, Kindred, Alpine Dairy, and fifteen further neutral invented names. Do not draw real brand marks. Clicking the strip was not tested; make the logos non-interactive.

## §8 About teaser and news

About teaser: eyebrow "ABOUT US", H2 "Nice to bond with you", and a paragraph whose words highlight one by one as the reader scrolls: "We are thinkers, makers, and doers, coffee lovers mostly, food obsessed, curious by nature, strategic by choice. We explore, question, and connect until the answer fits. Every project is a journey, and we are here for the ride." A "BOND MORE WITH US" link leads to the about shell. The word-highlight is scroll-driven; its per-word timing was not recorded.

Latest news: eyebrow "LATEST NEWS", H2 "We create, but we also reflect. Explore what we have been thinking about lately." Three article cards with labelled image placeholders, category pills, and fictional headlines: "Peak Season Starts in October: What Our Data Taught Us" (Blog, Digital Advertising, AI); "Navigating New AI Labelling Rules for Marketing" (Blog, Marketing, AI); "From Intern to Chief Executive: A Fifteen-Year Path" (Blog, Marketing). A "View all blog posts" link leads to the blog shell.

## §9 Footer

A large lowercase "bondline" wordmark, then a dictionary note: "[bond-line] noun, from the idea of a bond — a link, connection, or tie that joins two different things." Big text links: About, Blog, Work, Contact, plus a "LET'S BOND" link to contact. A credit line reads "Designed and developed by a partner studio, 2026. All rights reserved by Bondline." Social icons for four networks link to placeholder profiles under the example domain pattern, for example https://social.bondline.example/profile in the href. Legal links: Terms and Conditions, Privacy Policy, and a Cookie policy button that reopens the consent banner. No email address, phone number, or street address appears anywhere; the contact form is the only contact route, with the example-domain address pattern from the rules used only if an address must be shown in the replica.

## §10 Sub-page shells

Build lightweight shells so every navigation target resolves, each with exactly one H1: About "GET TO KNOW US" with an intro paragraph, four values (Curious Beings, Diverse Bunch, Built to Matter, Together We Click), an open-application careers card with a "Lets connect" button keeping that spelling, a three-quote testimonial slider with "Go to slide 1/2/3" buttons, and a photo strip of nineteen labelled placeholders closing with "Agile, creative, slightly unhinged." Work "OUR WORK" with filter pills All, Digital Presence, Performance and Growth and the same three fictional projects. Blog "KEEPING YOU IN THE LOOP" with filter pills All, Marketing, Digital Advertising, Social Media, AI, one featured post, six older fictional posts, and a LOAD MORE button. Contact "Let's tie ideas together" with a form only: Name and Surname, Email, Phone, and Message fields, all required, a privacy checkbox, a SEND button, and the note "We will get back to you soon." Never submit the form anywhere; validate locally and show a thank-you state. One case-study shell for Kindred Circle shows fictional results in European number format: Clicks 2.728, Impressions 1.601.632, CTR 0,17 percent, year 2025, and a bronze festival award line.

## §11 Overlays, consent, and page transitions

Cookie banner on first load: heading "We Care About Your Privacy" with Accept all, Customize, and Essential only buttons. Choosing Essential only dismisses it and persists across reloads; the footer Cookie policy button reopens it. Accept all and Customize were not operated during observation, so implement them as a simple accept and a two-toggle preferences panel, labelled as estimates in code comments. Page transitions: clicking a navigation link plays a fullscreen panel in orange or blue with giant animated letters sweeping across before the new page renders; duration and easing were not recorded. Custom cursor: a fixed pale-blue disc follows the pointer over the hero blob button; its stylesheet sets transition none, so it tracks the pointer directly with a scale transform centred on the pointer. No modal dialogs, sliders with autoplay, theme switch, language switch, or search exist on the homepage.

## §8A Motion Table

Sources are labelled per row. Trust order: CDP rendered, then CSS measured, then JS literal, then live observation. Unobserved values are written as not recorded and must not be guessed.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Rotating headline word, letters in | Word rotation timer and first load | Per-letter inline-block spans, opacity and translateY | opacity 0, translateY(50px) to opacity 1, translateY(0) | 300ms per letter, stagger 50ms per letter, delays 0 to 450ms observed | ease-out | CDP rendered; start state CSS measured |
| 2 | Rotating headline word, letters out | Word rotation timer | Per-letter spans, opacity and translateY | opacity 1 to 0, translateY rising | 200ms per letter, stagger 50ms, delays 0 to 450ms | ease-in | CDP rendered |
| 3 | Rotation interval between words | Timer | Whole middle word | branding, digital, all-in-one, creative | Interval not recorded | Not recorded | Live |
| 4 | Asterisk slow spin | Page load, infinite | Blue asterisk and small size-6 spinner, rotate | 0deg to 360deg | 10000ms per revolution, infinite; this overrides the 1000ms utility default | linear | CDP rendered; CSS measured spin keyframes |
| 5 | Wavy underline | Hover on button links | Button pseudo-element, masked wave background, opacity and transform | translateY(100%) hidden to visible | 1200ms wave loop; opacity and transform transitions 300ms each | linear for wave; transition easing not recorded | CDP rendered and CSS measured |
| 6 | Accordion open | Click service or work header | Panel height | Collapsed to expanded | 200ms, no delay | ease-out in CSS; one rendered open event reported linear | CSS measured and CDP rendered |
| 7 | Accordion close | Click another header, single-open | Panel height | Expanded to collapsed | 200ms, no delay | ease-out | CSS measured |
| 8 | Base interface transitions | Hover, focus, menu open and close | Colour, opacity, and all-property utilities | State A to state B | 150ms default; 300ms and 1000ms variants present on the homepage | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| 9 | Inline hero opacity transition | Load | One hero letter span, opacity | 0 to 1 | 300ms | ease-out | CSS measured |
| 10 | Orange panel sweep | Scroll into section | Full-size orange wavy panel, transform and opacity | Offset to resting | 400ms, repeated 35 times during scroll capture | ease-in-out | CDP rendered |
| 11 | Blue panel entrances | Scroll into section | Blue feature panels, transform and opacity | Offset to resting | 600ms, delays 0ms, 100ms, 200ms stagger | ease-out | CDP rendered |
| 12 | Wide band entrance | Scroll into section | Centred max-width band | Offset to resting | 800ms, delay 300ms | ease-out | CDP rendered |
| 13 | Square media entrances | Scroll into section | Aspect-square media blocks, mobile and desktop variants | Offset to resting | 500ms, delays 0ms and 200ms | ease-out | CDP rendered |
| 14 | Manifesto diagonal slide | Scroll while pinned | Statement block, diagonal translate | Start offset to end offset | Scroll-linked; duration not recorded | Not recorded | Live |
| 15 | About word highlight | Scroll through paragraph | Each word, colour or opacity fill | Muted to full | Scroll-linked; per-word timing not recorded | Not recorded | Live |
| 16 | Page transition | Navigation click | Fullscreen orange or blue panel with giant letters | Covers, then reveals destination | Not recorded | Not recorded | Live |
| 17 | Cursor follower | Pointer move over hero blob | Fixed pale-blue disc, transform | Follows pointer, centred with translate(-50%, -50%) scale(1) | No transition; tracks directly | None, transition none in CSS | CSS measured and live |
| 18 | Menu pill reveal | Click plus button | Cream pill links | Hidden to visible | Uses base 150ms system; exact reveal not recorded | cubic-bezier(0.4, 0, 0.2, 1) assumed from base system, labelled estimate | CSS measured and live |
| 19 | Cookie banner | First load; footer button reopens | Banner panel | Hidden to visible and back | Not recorded | Not recorded | Live |
| 20 | Shift keyframe utility | Rotating word element in script-rendered tree | Shift animation | Keyframe offsets | 800ms infinite in stylesheet; not present in served class attributes | linear | CSS measured, carrier absent from served HTML |

Library note: the original is a component-framework site with utility CSS and script-driven Web Animations; no scroll-animation library name was verified in the chunks. JS literals found include durations of 0.5, 0.8, 0.3, 0.2, 0.6, and 1.2 seconds, delays of 0.3, 0.05, 0.1, and 0.2 seconds, easing arrays cubic-bezier(0.4, 0, 0.1, 1) and cubic-bezier(0.25, 0.1, 0.35, 1), and spring stiffness values 60, 100, 500, and 550 with damping 2, 10, 15, and 25; these literals are unmapped to specific elements, so treat them as supporting evidence only. A free alternative stack is plain CSS transitions plus the Web Animations API, with an IntersectionObserver for scroll entrances and a small scroll listener for the pinned manifesto; that reproduces every measured row without a paid library. Reduced motion: the served stylesheet contains zero prefers-reduced-motion rules, so no fallback is stated by the original; as a responsible replica, add a reduced-motion query that stops the asterisk spin, wave loop, and word rotation, showing one static word, and label that addition as your own accessibility improvement, not a measured behaviour.

## Responsive

Breakpoints measured in the stylesheet: 40rem, 48rem, 64rem, 80rem, and 96rem minimum widths, with hover-capable and coarse-pointer variants. At a 390 by 844 mobile viewport the rendered page has no horizontal overflow, scroll width equals inner width at 390px, the H1 renders at 100px, and total page height measures about 13257px. Hero headline line-height is 85px on small screens rising to 100px, 145px, then 85 percent. The aspect-square media block has separate mobile and desktop variants, the mobile one capped near 149px and the desktop one near 376px. Stack accordions, logo strip, and news cards in one column on mobile; keep the pill menu reachable and the blob button full-width enough to tap. Mobile behaviour beyond these measured values was not observed live, so do not claim pixel parity there.

## What does not exist

No prices or currency anywhere. No email address, phone number, or street address. No language switcher, theme switcher, search, account area, checkout, or modal dialog. No autoplay slider on the homepage. No reduced-motion handling in the served CSS. No loader graphic beyond a brief blank white frame. The awards badge destination, the full rotating-word list, fifteen of the twenty client identities, and the third work panel contents are not recorded and must stay fictional or unlinked.

## Build

Build a static site with semantic HTML, utility-style CSS custom properties for the palette in §1, and vanilla JavaScript for the rotating word, accordions, menu, consent banner, cursor follower, scroll entrances, pinned manifesto, and page transitions. Use the Web Animations API for letter staggers so the 300ms in, 200ms out, 50ms stagger values are exact. Keep all media as labelled placeholder boxes with aspect ratios preserved. Persist the consent choice in local storage. Ensure the two-H1 hero, the single-open accordion rule, and the footer dictionary note are present. Sub-page shells share the header and footer.

## Verify

Check that the hero rotates through the four words letter by letter with 300ms ease-out entrances, 200ms ease-in exits, and 50ms stagger; the asterisk completes one revolution in 10000ms linear; accordions open and close in 200ms and only one per group stays open; base hovers run at 150ms with cubic-bezier(0.4, 0, 0.2, 1); the wavy underline loops at 1200ms; blue panels enter at 600ms with 0, 100, and 200ms delays; the cookie banner persists after Essential only and reopens from the footer; the contact form validates locally and never submits; at 390px wide there is no horizontal overflow and the H1 is about 100px; and no real brand, client, person, price, or contact detail appears anywhere.
