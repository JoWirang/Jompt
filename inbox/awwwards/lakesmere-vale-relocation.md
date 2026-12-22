---
title: Lakesmere Vale
sourceUrl: https://www.town.fukui-wakasa.lg.jp/section/iju-teiju/
siteType: Nonprofit
author: tole
tags: relocation, town, lakes, community, support
---

# Lakesmere Vale — Live Between the Lakes and the Sea

## Role

You are a senior front-end developer and interaction designer building a single, long-form promotional page for a fictional lakeside town that wants families, returners, and first-time movers to consider relocating there. You care about warmth, clarity, and gentle motion: this is a public-information page that should feel like a holiday brochure, not a government form. Every number, name, place, price, and quotation in this specification is invented for the build; use them as written and do not substitute real-world equivalents.

## Goal

Build one self-contained page that walks a prospective resident through a complete argument in order: an immersive opening scene, an introduction to the town, six reasons daily life works there, ways to work, ways to find a home, three worked examples of relocation support for three different household types, resident interviews, and finally a friendly contact invitation. The visitor should finish feeling that moving is imaginable, supported, and reversible to explore — a first conversation costs nothing. The page is long and scroll-driven, with carousels, looping photo columns, a persistent contact button, and a header that politely gets out of the way.

## Rules

- One page only. In-page anchor navigation; no routing, no accounts, no forms that submit anywhere. The contact actions are mail links to a `.example` address and a fictional telephone number shown as text.
- All copy is the fictional English copy supplied below. Do not invent additional claims, statistics, or endorsements beyond small connective labels.
- Media are labelled placeholder boxes with the exact aspect ratios and subject labels given. Do not fetch stock photography and do not leave empty grey rectangles without labels.
- No cookie banner, consent wall, newsletter modal, chat widget, or pop-up of any kind.
- Motion must follow the measured timings in §8A exactly. Where a duration is marked "not recorded", use a plain, unanimated state change rather than inventing a timing.
- Respect `prefers-reduced-motion`: stop the looping columns, tickers, idle slide drift, and the jumping contact button; show carousels as static first slides with manual controls where they exist.
- Every interactive element is reachable by keyboard, focus is visible, carousels pause on focus where they autoplay, and text contrast stays readable over photography by using scrims or solid panels, never bare text on busy images.
- Links that would leave the page use `https://lakesmere-vale.example/...` placeholder destinations. Never use a real domain.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as the entire colour system:

- Sky primary `#71cbf9` — hero accents, badges, large decorative arcs, primary buttons on light ground.
- Deep sky `#2b9df2` — links, active states, button hover, small caps labels.
- Pale lake wash `#dff0f7` — alternating section backgrounds and card fills.
- Blossom pink `#f1acbe` — support-section accents, speech balloons, secondary badges.
- Meadow yellow `#f4ffab` — highlight chips and the second support pathway accent.
- Spring green `#b7f5c6` — third support pathway accent and check-list markers.
- Ink `#2d2d2d` — body text and headings on light ground.

White is the default page ground and the text colour on photography and on the ink footer band; describe it in words rather than adding another swatch. Soft pastel tints for the remaining decorative arcs are derived by lightening the sky, pink, yellow, and green above; do not introduce unrelated hues. The overall impression is bright, airy, and slightly storybook: lots of white, pale blue washes, and candy-pastel rainbow arcs used as decoration behind photographs.

Type is set in two characters only. Display and English label type is a rounded, friendly geometric sans with soft terminals, medium weight for headings and bold for the largest display words, used for the huge section words (LIFE, WORK, LIVE, SUPPORT, INTERVIEW), eyebrow labels, and numerals. Body type is a clean humanist sans, regular weight, generous line height around 1.8, slight letter spacing around 0.08em on labels. Heading scale on desktop: display words up to about 160px, section titles about 48px, sub-headings about 40px, card titles about 32px down to 20px, body 16–18px, small text 14px. On mobile the same scale compresses to roughly display 80px, section titles 28px, sub-headings 24px, body 14–16px. Headings break into short stacked lines with deliberate line breaks; never let a heading orphan a single word.

Geometry: cards and photographs use a primary corner radius of about 16px on desktop (8px mobile), secondary elements about 8px (4px mobile), pills and circular badges fully rounded. The footer and the interview panel use much larger radii, around 80px and 32px respectively on desktop, giving the page its soft, inflated feel. Section padding is generous: about 120px vertical on desktop, 60px on mobile. Content columns cap around 1440px with wider decorative layers bleeding to about 1700px.

## Header and persistent contact button

A fixed header, about 160px tall on desktop, holds a wide wordmark lockup on the left — a small round emblem placeholder beside two lines of text, "Lakesmere Vale" over "Relocation & Settlement Guide" — and, on the right, a horizontal navigation: "About the town", "Living", "Working & homes", "Relocation support", "Resident stories", then a "Follow us" label with two circular social icon placeholders. The header background is transparent over the hero. On scroll it first shrinks to about 100px, slides up out of view while scrolling continues, and reappears after scrolling pauses; see §8A for timings. At widths of 1080px and below the navigation becomes a full-screen translucent white overlay opened by a 64px square hamburger button fixed at the top right; the two hamburger lines morph into a close cross, and tapping any anchor link closes the overlay and smooth-scrolls to the section.

A persistent contact button is fixed at the lower right, partially cropped by the viewport edge so it reads as a rounded tab peeking in: a small mascot illustration placeholder above vertical-feeling stacked text "Ask about moving" and "CONTACT". Its mascot gently hops on a loop. It fades out when the final contact section arrives, and fades back in when scrolling away from it. On mobile it becomes a full-width bottom bar with the same label in a row.

## Hero — scroll-expanded opening scene

The hero occupies a tall scroll region, roughly four viewport heights, over a pale illustrated backdrop placeholder labelled "Illustrated backdrop: lakes, low hills, rooftops". The opening frame is deliberately small: a centred rectangular window, roughly 680px wide on a 1440px screen (about 350px on a 390px phone), clipped with rounded corners, showing a photographic placeholder labelled "Hero photograph: family on a lakeside path". Above it sits a hand-lettered style catchphrase placeholder reading "Live where the water slows you down", and a small circular emblem. A vertical "Follow us" rail with two social icons runs down the right edge on desktop, and a "Scroll" indicator with a thin animated line sits at the bottom centre.

As the visitor scrolls through the tall hero region, the clipped window expands in a scrubbed sequence: first it recentres vertically, then its clip insets shrink to zero so the photograph fills the whole viewport, the image scales down from slightly enlarged to natural size, the catchphrase fades in, and the initial emblem frame fades out. Only after this expansion completes does the hero become a slideshow: five full-bleed photographic placeholders (lakeside path, harbour at dawn, rice-green fields, old post-town street, children by a stream), each with its own short catchphrase line in the lower left, crossfading and sliding very slowly, each image drifting sideways a short distance during its turn. A large translucent display word may sit behind the catchphrase. The sequence is scroll-scrubbed, not time-based; do not add a timed intro that plays without scrolling, beyond the initial fade-in of the hero elements on load.

## About the town

Directly after the hero, an introduction section on white with a faint map illustration placeholder anchored to the lower right and two large pastel rainbow arcs sweeping behind the content. Eyebrow: "About Lakesmere Vale". Headline, stacked: "Ninety minutes from the capital. / Between sea and lakes, / where a trip becomes everyday life." Body copy, three short paragraphs in a narrow column: the town sits between a chain of five lakes and a sheltered bay; protected wetlands and a quasi-national park frame the view; fresh seafood and spring water are part of ordinary shopping, not special occasions; the feeling visitors travel for quietly becomes the background of a Tuesday. Beside the text, a fading slideshow of three photographic placeholders (wetland boardwalk, harbour boats, historic street) crossfades automatically with no visible controls. Two smaller decorative photograph placeholders overlap the arcs at the section edges, drifting slightly with scroll parallax.

## Life — six reasons

Section header pattern used throughout: an enormous display word with a smaller line beneath, e.g. "LIFE / in Lakesmere Vale", then a bold sub-headline "Safe, unhurried days for children, / and a table worth coming home to." On desktop the header column is sticky on the left while content flows on the right; on mobile it stacks.

Six numbered cards, each with a photograph placeholder, a circular numbered badge overlapping the photo corner, a category label in English display type, a two-line headline, a short paragraph, and a pill link where listed:

1. Childcare support — "Room to breathe / while raising children." Medical care free to age eighteen, free school lunches, pregnancy and at-home childcare allowances. Link: "About childcare support".
2. Education — "Senses grow up / close to nature." Outdoor nursery days in forest and shore settings, strong local schools. Link: "About outdoor nursery".
3. Food — "Fresh fish and local rice / on the everyday table." A fishmonger inside the supermarket, rice from neighbouring farms at ordinary prices.
4. Shopping — "Easy by car, / just enough of everything." Supermarkets, convenience stores, and pharmacies in daily range; the capital an easy drive.
5. Climate — "Between lake and sea, / a gentler season." Mild averages, four clear seasons, water on both sides.
6. Medical care — "Your own doctor nearby, / help when it matters." Eight clinics and a hospital in town, bookable shared taxis for appointments.

Below the cards, a draggable horizontal carousel of the same six photographs as tall slides; off-centre slides sit at reduced opacity, arrows sit at the sides on desktop, and on mobile the first and last slides are inset by a small viewport margin so the row feels swipeable. It does not autoplay.

## Work

Display header "WORK / in Lakesmere Vale", sub-headline "Farm, or keep your city job / from a lakeside desk." Two-column text: a residential farming school for career changers, local employers in food processing, care, and tourism, and full-remote work supported by the ninety-minute capital link and a three-hour rail link to the largest city. One wide photograph placeholder labelled "Trainees in a vegetable field" with two smaller overlapping decorative placeholders at the lower left, parallax-drifting. A single pill link: "The Lakesmere Farming School". The section has extra bottom padding so the decorative photographs can overlap into the next section's space.

## Live — finding a home

Display header "LIVE / in Lakesmere Vale", sub-headline "Choose an empty house, / renovate it, live spaciously." Text explains a vacant-house bank with listings published online, serviced plots, and municipal housing, plus renovation grants and accompanied viewing trips; support continues after the move, not just before it. Two pill links: "About the vacant-house bank" and "Homes for new residents". Decorative photograph placeholders (a renovated farmhouse exterior, a bright wooden interior) sit at the right edge, overlapping the section boundary. The background is the pale lake wash.

## Support — three worked examples

The support section sits on a soft patterned background with a scalloped top edge and a photographic band at the bottom. Header: "SUPPORT", sub-headline "Families, returners, / and first-timers alike — / a generous support system." An index row of three anchor chips — "Families with children", "Returning home", "Moving in fresh" — jumps to the three pathways.

Each pathway is a large rounded panel with its own pastel accent (pink, yellow, green), a speech-balloon introduction naming a fictional household, and a checklist of support grouped by life stage, each item with a bold lead line and a smaller explanatory line, marked with a circular check:

- Families with children (pink): "Mina and Theo, both in their thirties, with a baby — moving from the capital so their child can grow up unhurried." Groups: Moving in (scouting-trip travel and lodging subsidy; household grant plus a per-child addition), Childcare (medical care free to eighteen; nursery fees free from the second child; occasional day care at a small daily rate), Education (outdoor nursery; twelve years of free school lunches; after-school club).
- Returning home (yellow): "Aya, in her twenties — coming back after university, weighing student-loan repayments and a life plan." Groups: Moving in (scouting subsidy; single-person grant), Work (a regional jobs board; student-loan repayment support scaled by where you work, highest for in-town care roles), Marriage (new-life grant by age band, with an early-marriage top-up), Pregnancy (support payments at pregnancy and birth; fertility-treatment subsidy).
- Moving in fresh (green): "Ren, in his thirties — leaving a city job to learn farming from zero." Groups: Moving in (scouting subsidy; single-person grant), Training (up to two years at the farming school, private room, no rent, monthly stipend; short internships from one week), Going independent (subsidised starter housing for graduates; vacant-house bank and renovation grant).

All amounts are written as fictional round figures in the copy, for example "household grant 10,000 credits, plus 10,000 per child"; keep them clearly illustrative. The section closes with a wide banner panel: "Learn about relocation support", a paragraph warning cheerfully not to miss out through not knowing, and a prominent pill button "See grants and subsidies" linking to a `.example` destination, flanked by two small decorative illustration placeholders.

## Interview — resident stories

A large rounded panel, white over a faint photographic backdrop, containing the header "INTERVIEW / People of Lakesmere Vale", sub-headline "Drawn here, / living each day their own way.", and a paragraph quoting three motivations: raising children freely, trying farming, and combining nature with convenience. A pill link reads "Read resident interviews". To the right, two vertical columns of portrait photograph placeholders (eight fictional residents, labelled "Resident portrait 1" through "Resident portrait 8") loop continuously upward in opposite phases, masked by the panel's rounded corners; on mobile the columns move below the text. The loop is seamless: duplicated content, constant speed, no pause on hover required, but it must stop under reduced-motion settings.

## Contact and footer

The closing section is a full-viewport scene: a slowly crossfading slideshow of five photographic placeholders behind a centred panel. Eyebrow "Contact Us", headline "Talk to us first", and copy inviting anything from a vague first question to a serious plan. Two large action cards: "Online consultation" explaining that choosing it opens a mail message with a short questionnaire (preferred format, address, name, telephone, current area, household, age band, reason for considering a move, and free text), addressed to `relocation@lakesmere-vale.example`; and "Telephone" showing the fictional number 000-000-0000, hours "Weekdays 9:00–17:00", and the office name "Lakesmere Vale Relocation Desk". A huge translucent ticker line, "Together with the lakes that invite happiness.", scrolls horizontally behind the panel.

The footer is an ink-dark band with very large top corner radii, containing the wordmark lockup again, the social row, two banner placeholders (a town guide banner and a photo-diary banner), a mascot illustration placeholder with a caption naming the fictional mascot "Kuma the post-town bear", the office address as invented text ("1-1 Central, Lakesmere Vale"), a privacy link to a `.example` destination, a "PAGE TOP" control that smooth-scrolls to the top, and a copyright line for the fictional town office.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero frame | Opacity 0 to 1 | 800ms, delay 0ms | ease-out |
| Page load | Hero catchphrase | Opacity 0 to 1 | 800ms, delay 400ms | ease-out |
| Page load | Scroll indicator area | Opacity 0 to 1 | 800ms, delay 800ms | ease-out |
| Page load | Header inner, scroll line, contact tab | Opacity 0 to 1 | 800ms, delay 1200ms | ease-out |
| Scroll through tall hero | Clipped hero window | Clip insets shrink to full viewport; image scales to natural size; emblem fades out; catchphrase fades in | Scroll-scrubbed; duration not recorded | Linear with scroll position |
| After hero expansion | Hero slideshow | Slide change with crossfade; autoplay delay 6000ms; first advance after 3000ms | 3000ms per change | ease |
| Hero slide active | Hero photograph | Slow sideways idle drift of about 50px | 10000ms | linear |
| Autoplay | About slideshow | Crossfade between three photographs; interval 5000ms | 1000ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Drag / arrows | Life carousel | Slide translation; off-centre slides at 30% opacity | not recorded | not recorded |
| Autoplay | Contact backdrop slideshow | Slide change; autoplay delay 6000ms | 3000ms per change | ease |
| Continuous | Interview portrait columns | Vertical loop, duplicated columns, second column offset by half a cycle | 80000ms per cycle | linear |
| Continuous | Footer ticker line | Horizontal loop at about 50px/s desktop, 30px/s mobile; cycle length depends on text width | Width-dependent; not a fixed duration | linear |
| Continuous | Contact tab mascot | Hop: up 6px at 30%, settle, up 3px at 65%, settle | 2000ms, infinite | ease-in-out |
| Continuous | Scroll indicator line | Vertical sweep through its track | 2000ms, infinite | linear |
| Scroll | Header | Shrink, slide up out of view while scrolling, reappear 500ms after scrolling pauses | 400ms | ease-out |
| Scroll into contact section | Contact tab | Fade out; fade back in on leaving | 400ms | ease |
| Hover / focus | Links, buttons, icons, cards | Colour, opacity, arrow rotation, and background changes | 400ms | ease-out |
| Click | Anchor navigation and PAGE TOP | Smooth scroll to target | not recorded | not recorded |
| Scroll | Decorative photographs | Parallax drift at a factor of about −0.2 of scroll distance | Scroll-scrubbed; duration not recorded | Linear with scroll position |
| Click (≤1080px) | Hamburger / nav link | Full-screen nav overlay fades and toggles pointer events; lines morph to a cross | 400ms | ease-out |

No other motion is specified. In particular there is no page-transition, no cursor follower, no preloader animation beyond the load fades above, and no scroll-triggered reveal for body sections — content below the hero is simply present as it scrolls into view, apart from parallax decoration and the carousels.

## Responsive

Two main breakpoints govern the layout. At 1080px and below, the header navigation collapses into the hamburger overlay and the header shrinks to about 64px. At 767px and below, the page switches to its mobile composition: single-column stacking everywhere, section padding roughly halved, type scale reduced as described in §1, the hero window starts at about 350px wide on a 390px screen, the sticky Life header un-sticks, support panels stack their checklist groups, interview portrait columns move under the text, and the contact tab becomes a bottom bar. Between 768px and 1080px the desktop composition holds with a minimum content width, so tablet widths may scroll horizontally in the widest decorative layers; that behaviour was observed in the reference layout and may be kept or tidied, but the 390px and 1440px compositions must match this specification. Touch dragging works on the Life carousel; the autoplaying slideshows ignore touch input and keep cycling. Honest limit: intermediate widths between the two captured compositions were not separately verified, so use fluid spacing between the stated breakpoints rather than inventing additional layout states.

## What does not exist

There is no search, no listing database, no application form, no account, no map widget, no video, no comments, no language switcher, no cookie or consent banner, no newsletter signup, no chat, and no e-commerce. The vacant-house bank, jobs board, and grants pages are outbound placeholder links only; do not build them. Resident interviews are represented by portrait placeholders and one link, not by article pages. Nothing on the page collects personal data; the consultation action only opens the visitor's own mail client with a prefilled questionnaire.

## Build

Build as a single HTML page with embedded styles and scripts, or a small static site with one page; no build tooling is required. Use semantic landmarks: header, nav, main, section per chapter with aria-labelledby pointing at its display heading, footer. Carousels need labelled regions, visible focus, and pause-on-focus for autoplay. The hero expansion should be implemented with a tall scroll container and a sticky stage, mapping scroll progress to clip-path insets, image scale, and opacity; the slideshow starts only once expansion completes and pauses if the visitor scrolls back above it. Looping columns and the ticker use duplicated content translated by exactly one copy width or height for a seamless wrap. Placeholder media are divs with role="img", an aria-label, the subject label visible, and the correct aspect ratio via CSS. Keep total motion code modest: CSS transitions for the 400ms and 800ms timings, CSS keyframes for the hop, scroll line, idle drift, and loops, and a small scroll handler for header state, parallax, and hero scrubbing.

## Verify

Check at 1440×900 and 390×844: the hero starts as a small centred window and expands to full bleed only through scrolling, then begins its five-slide cycle; load fades run in the 0/400/800/1200ms stagger; the header shrinks, hides while scrolling, and returns after a pause; the contact tab hops, then disappears over the contact section; the About slideshow crossfades every five seconds; the Life carousel drags without autoplay; interview columns loop seamlessly; the ticker moves at constant speed; support index chips jump to the correct panels; the mobile nav overlay opens, closes on link tap, and the hamburger morphs; reduced-motion settings still all loops; keyboard focus is visible everywhere; no placeholder link leaves the `.example` domain; and no consent banner or modal appears at any point.
