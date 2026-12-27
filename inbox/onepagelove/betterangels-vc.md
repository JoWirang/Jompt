---
title: Halcyon Circle
sourceUrl: https://betterangels.vc/
siteType: Finance
author: tole
tags: venture fund, dark editorial, huge condensed type, portfolio slider, marquee
---

# Halcyon Circle

## Role

You are a senior front-end developer and motion designer rebuilding a single-page venture-fund website as a faithful, self-contained replica. Work from this specification only. The brand, people, companies, copy and contact details below are fictional stand-ins: use them exactly as written and do not substitute any real organisation, founder, portfolio company or address.

## Goal

Build one long, dark, editorial homepage for Halcyon Circle, a fictional early-stage investment fund run by a circle of friends. The page must feel like a poster that learned to scroll: near-black fields, one pale sky-blue accent, off-white text, and enormous condensed uppercase display type that repeatedly breaks the comfortable reading width. A visitor should understand, in order, that this is a fund of friends, that it backs companies from the first cheque onward, that its portfolio is broad and people-led, that founders praise it in their own words, and that there are two quiet ways in — a newsletter and a contact form.

## Rules

- One page only. In-page anchors may scroll to sections; every other link points to a fictional `.example` address or is a clearly inert button. Never link to a real company.
- Use only the fictional names and copy given here. Do not invent additional portfolio companies beyond the seventeen listed, and do not add statistics, fund sizes, returns, or performance claims.
- Media are labelled placeholder boxes with the exact captions specified. No stock photography, no external images, no video files, no icon fonts fetched from elsewhere.
- No cookie banner, consent dialog, privacy pop-up, chat widget, exit-intent modal, or newsletter pop-up of any kind, at any scroll depth, on any viewport.
- No horizontal page scrollbar. Sliders and the marquee may overflow inside their own clipped tracks only.
- The custom cursor is optional and pointer-only: never hide the native cursor on touch devices, never block clicks, and remove it under reduced motion.
- Respect `prefers-reduced-motion`: stop the marquee, hero title loop, testimonial autoplay and all parallax; show revealed elements in their final state immediately.
- All interactive elements are real links or buttons with visible focus states, aria labels on slider controls, and readable form labels.
- Forms are front-end only. Submitting shows an inline fictional confirmation; nothing is transmitted.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately tiny. Page background and darkest ink are near-black `#050505`; primary text on dark fields is off-white `#f5f5f5`; the single accent is pale sky blue `#95e0ea`, used for the second line of the big section title, slider arrow discs, the whole footer field, the loading pane, and small target-like marks. Mid light grey `#d9d9d9` appears only for quiet secondary borders. Signal red `#e11736` is reserved exclusively for form errors — never decoration. That is the complete measured set; every other colour should be one of these, a transparent version of one of these, or a colour inside a labelled placeholder described in words (for example "warm orange placeholder"). Do not introduce a second brand accent. The one permitted gradient is the header scrim: near-black at the top fading to transparent.

Sections alternate fields rather than cards on a neutral ground. Hero, mission, companies introduction, portfolio slider, testimonials and subscribe sit on near-black with off-white text. The marquee band inverts to off-white with near-black text. The footer is entirely the sky-blue field with near-black text and logo and off-white pill inputs. Portfolio cards are the exception inside the dark field: each card's resting face is off-white with near-black text, and a full-bleed image placeholder layer sits over it, fading away on hover to reveal the text face.

Typography does most of the visual work, in two voices. Display type is a very tall, narrow, condensed sans in the spirit of a grotesque poster face: uppercase, line-height around 0.78–0.8, slight positive letter-spacing, used for the hero title, marquee, section titles, subscribe title, footer title, mobile menu items, and the loading counter. It is fluid between a 420px and a 1440px viewport: hero title about 140–300px, companies title about 130–288px, subscribe title about 100–168px, footer title about 140–410px, marquee about 52–90px. Body and UI type is a clean geometric-humanist sans: light (300) for paragraphs, regular (400) for labels and navigation, medium (500) for testimonial quotes. Base size 16px; hero description scales roughly 16–20px at line-height 1.4, maximum width near 395px; navigation and button labels about 13–15px uppercase; testimonial quotes roughly 24–32px uppercase, line-height 1.0.

Layout rhythm: content wrappers pad horizontally about 80px on wide desktop, 40px in the mid range, about 20px on small screens. Vertical padding is large and uneven: testimonials begin with roughly 190px top padding, subscribe runs about 165px top and 105px bottom, the footer about 154px top and 50px bottom, the hero at least one full viewport tall with about 88px bottom padding. Radii are pill-or-nothing: 70px pills for portfolio tags, 40px pills for inputs and buttons, 50% discs for slider arrows and the cursor, 15–20px rounding on media placeholders and the inline video chip in the subscribe title, sharp square corners on section fields and cards. Borders are hairlines: 1px on tags, a 1px translucent divider in the footer, and 1px outlined display text (transparent fill, off-white stroke) for the second line of the subscribe title and the mobile-menu numbers.

## Preloader

On first load, a full-viewport loading pane in the sky-blue field covers the page, pointer-events disabled so it can never trap the visitor. A gigantic condensed counter numeral sits at the bottom-left, offset roughly 65px from each edge, scaling about 250–500px, line-height 0.7, near-black. The counter is a flourish, not a gate: content beneath is already laid out, scrolling is locked only while the pane is present, and the pane leaves by collapsing upward to reveal the hero. It must clear within a few seconds even if assets stall, and never reappear on in-page navigation. With reduced motion, skip it entirely. No logo, spinner, progress bar, or explanatory text — the numeral alone carries it.

## Header and navigation

The header is fixed to the top, full width, roughly 40px top padding, maximum height about 160px on desktop and 120px below the tablet breakpoint, with the near-black-to-transparent scrim and no solid bar, border, or shadow. Left: the wordmark "HALCYON CIRCLE" as a compact horizontal lockup about 160px wide, off-white, smooth-scrolling to the top. Right: a horizontal menu — Mission, Our Companies, Testimonials, Newsletter — in 14px type with about 30–36px gaps, followed by a pill button "Contact us". Menu links smooth-scroll to their sections; Our Companies points to the companies section on this page, as there is no separate companies page in this build.

Below about 1023px the inline menu disappears and a hamburger appears. Tapping it opens a full-screen near-black mobile menu sliding in from the left with an exaggerated curved leading edge — a huge elliptical corner radius that settles to square as it arrives. Items stack with large gaps: each row shows an outlined condensed number (01, 02, 03, 04) beside a huge condensed uppercase label scaling roughly 75–160px, line-height 0.75. The rows are Mission, Our Companies, Testimonials, Newsletter; below them the same "Contact us" pill. A close icon at the top-right rotates into place as the panel opens. Choosing an item closes the menu and smooth-scrolls to the section; Escape closes it; body scroll locks while open; the toggle carries `aria-expanded`.

## Buttons and links

Primary buttons are pills about 42px tall with an uppercase 14px label and a circular arrow disc at the right end. On hover a filled layer sweeps across the pill, the label colour inverts, and the arrow disc shifts with it; on leave the sweep reverses. Inline text links such as "Visit website" and "Scroll & discover" are small uppercase labels with a tiny glyph; hover grows a 1px underline from the right. Slider arrows are 42px sky-blue discs with a bold near-black chevron, beside a thin progress bar that fills as the slider advances — progress bar, not dots, in both sliders.

## Hero

The hero fills at least the full viewport height, content anchored to the bottom with about 88px bottom padding, over a full-bleed muted looping video placeholder labelled "Hero video placeholder — friends laughing in a sunlit studio, slow push-in". The placeholder covers the hero and is dimmed so off-white type stays legible; no controls, no sound. Bottom-left, overlapping the hero's lower edge so its baseline is cropped by the section boundary, sits the giant condensed title alternating between two states that crossfade character by character in a loop: "A FUND OF FRIENDS", then "BEING HALCYON", then back. Each state is two lines, fluid about 140–300px, line-height 0.78. Characters fade in random order rather than left-to-right, hold for several seconds, then dissolve into the other phrase in the same box so nothing else moves.

Bottom-right, on the same baseline zone, a narrow column with about 45px gaps: a light-weight paragraph, maximum width about 395px — "Halcyon Circle is a group of friends committed to investing differently in early-stage companies." Beneath it, the "Scroll & discover" link with a small down-arrow, uppercase 13px, smooth-scrolling to the mission section. On small screens the column stacks under the title with about 35px gaps, hero bottom padding drops to about 35px, and the title lifts so paragraph and link stay fully visible.

## Marquee band

Directly under the hero, an off-white band with about 21px vertical padding carries one repeating phrase in condensed uppercase, fluid roughly 52–90px, line-height 1: "• First cheque. Seed. Series A. And forward." The phrase repeats at least seven times in a clipped track and translates continuously left in a seamless linear loop, the bullet part of every copy. Mark repeats aria-hidden and expose the phrase once to assistive technology. It does not pause on hover and stops under reduced motion with the first copy fully visible.

## Mission — text over drifting images

Back on near-black. Two large statements in light geometric sans, maximum width about 910px, sit above and between three absolutely positioned image placeholders that drift at a slightly different rate than the scroll, each dimmed to about 70% brightness. First: "Halcyon Circle is a 'fund of friends' focused on investing in and contributing value to early-stage companies." Second: "As founders and executives, we devote our experience and expertise to every company in which we invest. We partner with daring, mission-driven people in building companies that make us all proud." Placeholders: upper-right, roughly 326×211px, "Placeholder — a smiling founder mid-leap in an empty street, paper wings on her back"; mid-left, roughly 324×307px, "Placeholder — a founder in a yellow cardigan and paper crown before a bright mural"; lower-right, roughly 373×502px, "Placeholder — a pink neon sign shaped like a pair of wings in a dark room". On hover a placeholder scales to about 95% and tilts by a small random angle within about ten degrees, returning on leave. The statements reveal line by line on entry — lines start transparent and about 20px low, then rise and fade with a long slow stagger; this is the slowest reveal on the page and should feel deliberate.

## Our Companies — introduction

Still near-black, pulled up with a large negative top margin so it overlaps the tail of the mission imagery. Giant condensed title on two lines: "OUR" off-white, "COMPANIES" sky-blue, fluid roughly 130–288px, line-height 0.8, stacked hard against the left edge. A hairline rule under the title. Below, two columns: left, a small sky-blue target mark — circle with crosshair lines, about 17px; right, two light-weight paragraphs. First: "We don't focus on a specific sector. We focus on what drives us as entrepreneurs: remarkable people, disruptive concepts, important problems that need solving, and long-term impact." Second: "Currently, a tiny slice of seed and venture capital goes to startups founded by under-represented people. This needs to change, and we actively seek under-represented founders and teams." Title, rule, mark and paragraphs reveal as a staggered group when the section top reaches about 90% of the viewport height.

## Portfolio slider

A draggable horizontal slider of seventeen company cards on near-black, slides sized to card width, about 18px gaps on mobile and 38px from tablet up, grab cursor on desktop, rewind rather than infinite loop. Each card is a tall rectangle, minimum height about 556px, padding about 30px, off-white resting face. Inside: left edge, the company name set vertically reading bottom-to-top in condensed uppercase; right side, a description, a "Visit website" link to a fictional `.example` address, and a wrapping row of pill tags (1px border, 70px radius, uppercase) naming sector, each funding stage joined, and year. Over the whole card sits the image-placeholder layer: full-bleed, captioned per company, dimmed to about 70% brightness, opaque at rest so the card first reads as a photograph with the vertical name over it. On hover the placeholder fades out to reveal the text face and the name turns near-black. On touch, tapping a card toggles the same reveal and the link stays tappable. Acquired companies carry a filled near-black exit tag with sky-blue text, for example "Acquired 2026".

The seventeen fictional companies, in slider order, with description, tags, and placeholder caption:

1. Pellucid — "The clearest view of marketing spend. Pellucid connects campaign activity to new business and revenue, showing what is actually working across the whole media mix." Tags: Martech, Seed 2021, Seed+ 2023, Series A 2024. Placeholder: "Portrait against a bright blue backdrop, wraparound sunglasses".
2. Fern & Flow — "Making the world better for people with periods. High-quality, sustainable period products and dispensers for schools and workplaces." Tags: Menstrual Tech, Series A 2022, Series A2 2023. Placeholder: "Founder grinning against a bright orange backdrop, holding product boxes".
3. Tripplet — "A travel-planning companion built by product leads for their own trips. Build itineraries from trusted sources and share them effortlessly." Tags: AI / Travel Tech, Seed 2025. Placeholder: "Phone showing a shared itinerary for a coastal trip".
4. Teamkind — "Share how you work and who you are at work, authentically. A professional network where people find culture-aligned teams." Tags: Future of Work, Seed 2022, Acquired 2026 (exit tag). Placeholder: "App screens showing a member profile and core values".
5. Starforge Supply — "Supply chain as a service for advanced machining in space, robotics and beyond, connecting specialised industries to manufacturers worldwide." Tags: Supply Chain Tech, Seed 2022, Acquired 2024 (exit tag). Placeholder: "Rocket engine firing on a test stand".
6. Diarylab — "A versatile suite of research tools for teams that need powerful human insight, from video diaries to live interviews." Tags: Insights Tech, Series C 2022. Placeholder: "Grid of video-diary clips, participants talking to camera".
7. Marketlane — "Empowering local merchants, globally. A store-management platform that helps traditional shops compete digitally." Tags: Fintech, Seed+ 2022. Placeholder: "Three team members seated in a stockroom lined with boxes".
8. Loomleaf — "The fabric of our future. Luxury plant-based textiles that are non-toxic, planet-friendly, ethically made, and feel incredible." Tags: Textiles / Sustainability, Seed+ 2023. Placeholder: "Two founders seated together in a softly lit room".
9. Hundred Years — "A proactive approach to long-term health, with over a hundred lab markers tested, tracked and interpreted. The goal: a hundred healthy years." Tags: Healthcare, Seed 2022. Placeholder: "Portrait against a warm beige backdrop, white blouse".
10. Earlysignal — "A breast-cancer risk assessment and early-detection service delivering immediate, accurate results for women of all backgrounds, with a dedicated care concierge." Tags: Healthcare, Seed 2022. Placeholder: "Founder in a white T-shirt with a simple line drawing".
11. Tabletop Realms — "Bringing the power and storytelling of tabletop games to a persistent online world of campaigns, heroes and shared quests." Tags: Gaming, Seed 2022. Placeholder: "Illustrated adventurers at a glowing stone portal under a full moon".
12. Factorymind — "Tech-driven manufacturing and job creation. Factories run on an AI platform that interprets legacy designs and automates machining and inspection." Tags: Manufacturing / AI, Series B 2024. Placeholder: "Aerial view of a long blue-roofed factory on a desert plain".
13. Answerpool — "The business of human answers. A research-sample platform that changed how companies hear from real people." Tags: Insights Tech, Seed, Series A/B, Acquired 2021 (exit tag). Placeholder: "Researcher in headphones working on a laptop in low blue light".
14. Stagepartner — "The platform behind favourite brand-to-music partnerships, helping brands find the right artists and artists build new revenue." Tags: Martech / Music, Series B 2023. Placeholder: "Packed concert crowd under red and orange stage lights".
15. Strawloop — "Regenerative plant resources reimagined, turning unusable waste cellulose into high-performance materials for textile innovation." Tags: Textiles / Sustainability, Seed+ 2023. Placeholder: "Ears of wheat against a pale background with translucent circles".
16. Squadboard — "Flexible athletics management software for collegiate and earlier programmes: compliance, scheduling and everything in between, powered by AI." Tags: Sports Tech, Seed 2023. Placeholder: "Portrait in an olive sweater against a plain light background".
17. Livewire Events — "The power of live: a real-time operating system and orchestration layer for premium live experiences across media, entertainment and sport." Tags: AI / Event Tech, Seed 2025. Placeholder: "Phone screens showing an awards entry pass and nominee list".

Under the slider: a thin progress bar, sky-blue arrow discs, and a "View All Companies" pill button. Dragging shows a "Drag me" label inside the custom cursor on pointer devices.

## Testimonials

About 190px top padding on near-black. Two synchronised sliders side by side: left, a tall portrait placeholder (roughly 4:5, greyscale, captioned per person); right, the quote block. Both crossfade rather than slide, loop continuously, and advance together. The quote is uppercase medium-weight, fluid roughly 24–32px, line-height 1.0, with an oversized opening quote mark hanging to its left. Under it, the speaker's name and small pill tags for role and company. Controls sit with the quote column: sky-blue arrow discs and a thin progress bar. Autoplay advances every four seconds, pauses on hover, and stops permanently once the visitor uses the arrows. Clicking the portrait also advances. The portrait column drifts slightly against the scroll on tablet and desktop, disabled on small phones.

Six fictional testimonials, in order:

1. "Halcyon Circle brings enormous value to any young company. The partners were essential to our growth, branding and positioning." — Mara Ellison, Founder & CEO, Answerpool (Acquired). Portrait: "Black-and-white portrait, studio light".
2. "By far one of the most helpful cheques on the cap table. They can look at half-baked work, strategise on fringe ideas, and bring real strategic capital to the table." — June Okafor, Founder & CEO, Fern & Flow. Portrait: "Laughing, holding product boxes beside her head".
3. "Much more than a cheque. The team brings real industry experience and is always willing to roll up its sleeves to find the solution that works best for us." — Theo Marchetti, Chief Dreamer, Squadboard. Portrait: "Olive sweater against a plain light background".
4. "Exactly the kind of investors you want on your side — direct, generous, and impossible to rattle." — Priya Nair, Founder & CEO, Earlysignal. Portrait: "Smiling portrait, plain backdrop".
5. "Values-aligned and seasoned. They share decades of experience freely, and every introduction they make actually lands." — Sofia Lindqvist, Founder & CEO, Teamkind (Acquired). Portrait: "Portrait against a plain light background".
6. "They show up for founders in a big way: recruiting support, key introductions, and sharp feedback on product, pricing and go-to-market." — Daniel Reyes, CEO, Tabletop Realms. Portrait: "Outdoors in front of a flower bed".

## Subscribe — newsletter

About 165px top and 105px bottom padding on near-black. Left, the giant condensed title on two lines, fluid roughly 100–168px, line-height 0.8: "INBOX ZERO." solid off-white, then "ALMOST." as outlined text with a small rounded inline video placeholder chip embedded in the line — roughly 140×125px, 20px radius, captioned "Inline video placeholder — envelopes fluttering", sitting between the letters as if it were a character. Right, a column: "We hate spam as much as you do. We respect your privacy and will never share your information. Sign up for infrequent and (hopefully) interesting updates on our portfolio companies and our thoughts on the state of business. You can also apply to join our syndication network." Below, the form: a pill email input with placeholder "Email Address", two interest checkboxes labelled "Join Mailing List" and "Join Syndicate" as selectable pill rows, and a sky-blue pill submit. An empty or malformed email shows the error-red message under the field and keeps the typed value; a valid submit replaces the form with "You're in. First update lands when there's something worth saying."

## Footer — contact

The sky-blue field, about 154px top and 50px bottom padding, near-black text. Left, the enormous condensed title "LET'S TALK", fluid roughly 140–410px, line-height 0.8. Right, a narrow column (maximum about 360px) at the bottom of the row: "If you'd like to invest with us, or have a great investment proposition to discuss, please shoot us a note." Then the contact form: Name, Email address, and Message fields, each an off-white pill (message a taller rounded rectangle, four rows) with near-black text and placeholder repeating the label. A honeypot field labelled "Leave this field empty" is visually hidden and out of tab order. The "Send" pill sits under the fields. Errors appear in error red under the offending field; success swaps the form for "Thanks — your note is on its way to hello@halcyoncircle.example." A hairline translucent divider, then the bottom row: wordmark in near-black linking to the top, and small light-weight text "© 2026 Halcyon Circle. All rights reserved."

## Custom cursor

On fine-pointer devices only, a circular custom cursor follows the pointer with a slight lag, using difference/exclusion blending over headlines and paragraphs. Over links, media placeholders and checkboxes it grows into a filled disc; over "Visit website" links it shows a small arrow glyph; over the portfolio slider it expands to carry the text "Drag me"; over buttons and slider arrows it hides so the native affordance reads clearly. It never intercepts clicks and never appears on touch.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no timing below is invented. The rendered capture recorded 477 started transitions on desktop (1440×900, page height 6292px) and 227 on mobile (390×844, page height 6093px), all CSS transitions, ending on the same page with no navigation away. Excluded as side-effects of `transition: all` rather than designed motion: font-size, line-height and letter-spacing transitions (75 desktop, 71 mobile), leaving 402 genuine desktop and 156 genuine mobile started transitions. No consent, cookie, spinner, loader-veil or marketing-popup artifacts were observed in either viewport, so none are excluded on those grounds and none are replicated. Script-driven animation (hero characters, marquee, scroll reveals, parallax) runs through inline transforms and therefore does not appear as started CSS transitions; its timings below come from script literals and are labelled as such.

| Motion | Trigger | Timing | Evidence |
| --- | --- | --- | --- |
| Hero title character crossfade, two phrases alternating | Load, then looping | Characters fade 200ms each, stagger 60ms in random order, ease in-out; hold 4000ms before dissolving; repeats indefinitely | Script literal |
| Marquee band translation | Load, continuous | One copy width per 14000ms, linear, infinite | Script literal |
| Mission statement line reveal | Section enters viewport | 2400ms duration after 600ms delay, lines rising about 20px while fading, strong ease-out | Script literal (per-section values) |
| Generic section group reveal (companies intro, subscribe, footer, sliders) | Section top reaches 90% of viewport height | 1000ms duration, 1000ms delay, 155ms stagger between children, rise about 20px while fading, strong ease-out | Script literal (defaults) |
| Portfolio card image layer fade revealing text face | Hover, or tap on touch | 300ms ease-in-out opacity | Rendered capture (repeated across cards, both viewports) and measured stylesheet |
| Portfolio slider slide change | Drag, swipe, or arrow | 500ms | Script literal |
| Testimonial crossfade, portrait and quote in sync | Autoplay, arrow, or portrait click | 600ms ease opacity; autoplay every 4000ms, pauses on hover, stops after manual arrow use | Rendered capture (600ms opacity on active slides, both viewports) and script literal for autoplay |
| Slider progress bar fill | Slide change in either slider | 600ms ease transform | Rendered capture |
| Button pill fill sweep | Hover | 500ms, cubic-bezier(0.165, 0.84, 0.44, 1) | Rendered capture and measured stylesheet |
| Link underline grow and link colour shift | Hover | 400ms ease | Rendered capture and measured stylesheet |
| Mission placeholder scale-and-tilt | Hover | 400ms, strong ease-in-out, scale to 0.95, rotation random within ±10 degrees, reverses on leave | Script literal |
| Mobile menu panel slide with curved edge settling square | Hamburger tap | 800ms ease-in-out for panel and corner radius; menu items slide 600ms with 100ms stagger after 100ms delay, fading 400ms; close icon rotates 400ms, fades 400ms after 150ms delay | Script literal |
| Smooth in-page anchor scroll | Menu, hero link, or logo click | 2000ms, long exponential ease | Script literal |
| Page smooth-scroll inertia | Wheel or touch scroll | 1500ms lerp duration | Script literal |
| Custom cursor follow and state changes | Pointer move and hover targets | Follow lag not recorded as a duration; state transitions 250ms ease-out / ease-in-out on transform | Rendered capture for the 250ms transforms; follow timing not recorded |
| Preloader pane collapse and counter | Load | Not recorded — the pane had cleared before capture sampling; do not invent a duration, keep it brief and non-blocking | Not recorded |
| Mission and testimonial parallax drift | Scroll | Rate not recorded as a duration; placeholders drift slightly against scroll, testimonial portrait offset only from tablet width up | Script literal for existence; exact rate not recorded |
| Form error and success swaps | Submit | Not recorded; use an instant swap or a short fade under 300ms | Not recorded |

## Responsive

Breakpoints that matter: about 420px (small-phone floor, display type at minimum sizes), 479px, 767/768px (tablet: hero stacks, testimonial portrait moves above the quote, portfolio gap widens to 38px), 959/960px, 1023/1024px (header menu collapses to hamburger at and below 1023px; wrapper padding steps between 40px and 80px around 1230/1231px), 1440px (display type reaches maximum sizes), and 1920px (nothing grows further). At 390×844 the page must read as: fixed header with logo and hamburger, hero title at floor size with paragraph and scroll link beneath, marquee looping, mission statements full width with placeholders tucked behind, companies title stacked, portfolio cards nearly full-width and swipeable with progress bar and arrows reachable by thumb, testimonial portrait above quote, subscribe title with inline chip intact, footer title above the form with inputs at least 44px tall. No horizontal scrolling at any width from 320px up; giant titles are clipped by their sections, never by the body. Touch targets stay at least 44px, and hover-only reveals have the tap equivalent described earlier.

## What does not exist

No separate companies page, team page, about page, blog, news feed, or press section. No fund-size, assets-under-management, return, multiple, or performance figures. No partner headshots grid or biography cards. No pricing, plans, or checkout. No search, filtering, sorting, or pagination of the portfolio. No map, office address, phone number, or social-media icons. No cookie or consent banner, chat widget, pop-up, or toast notifications. No light-mode toggle or language switcher. No video controls, audio, or sound. No real company names, real founder names, real email addresses, or real external links — every outbound reference is fictional and `.example`-based. If a component is not described here, do not add it.

## Build

Build as a single self-contained page with semantic landmarks: header with nav, main with one section per block above in the stated order, footer with the contact form. Use CSS custom properties for the five measured colours and the fluid type scale; animate transform and opacity only. Implement smooth scrolling with a lerp-based scroller or native smooth behaviour plus scroll-margin for anchors, matching the two-second exponential ease for in-page jumps; disable it under reduced motion. Sliders need drag, swipe, arrow, keyboard and progress-bar support with the rewind (portfolio) and loop-plus-autoplay (testimonials) behaviours specified. Split-text reveals may be hand-rolled by wrapping lines and characters in spans; keep whole words and sentences available to screen readers, with split fragments aria-hidden. Placeholder boxes are styled figures with visible captions and role="img" aria labels matching those captions. No webfont dependency is required — use local condensed and geometric sans stacks approximating the described voices — and no image or video files at all.

## Verify

Check, in order: the preloader clears and never traps scroll; hero title alternates both phrases without layout shift and the paragraph stays legible; marquee loops seamlessly with no gap or jump; mission lines reveal slowly and placeholders drift without making text illegible; companies title second line is the accent colour; all seventeen portfolio cards are present in order with correct tags, hover and tap reveal the text face, arrows and drag move the slider, the progress bar tracks position, and next-at-end rewinds; testimonials crossfade in sync, autoplay advances and pauses on hover, arrows stop autoplay; subscribe validates email, both interest options toggle, and the success message appears; footer form validates all three fields, the honeypot stays hidden, and the success message shows the fictional address; the mobile menu opens with the curved edge, numbered rows are legible, and Escape and item selection close it; at 390px wide there is no horizontal scrollbar and every control is tappable; with reduced motion nothing loops, drifts, or autoplays and all content is visible immediately; keyboard-only navigation reaches every link, button, slider control and field with a visible focus ring; and a text search of the finished page finds no real brand names, no real domains, and no consent banner.
