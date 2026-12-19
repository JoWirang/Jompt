---
title: Copperline Estates
sourceUrl: https://equitifyasset.com/
siteType: Real Estate & Architecture
author: tole
tags: commercial-property, investment, dark-hero, portfolio, counters
---

# Copperline Estates

## Role

You are a front-end developer building a one-page homepage, with a second About view presented below the footer, for Copperline Estates, a fictional commercial property investment firm that sources off-market buildings for private buyers who want to own the whole asset rather than a share of a syndicate. The page opens with a dark pill-shaped navigation bar floating over a full-screen hero, then moves through a white two-column ownership section, a tenant name strip, a black four-step strategy section with a coin-like emblem, a black record section with three large figures, a white divisions section, a portfolio carousel row, a black closing call to action, and a black footer with a newsletter block and an oversized glowing initial. Below the footer, the About view carries a headline, one intro sentence, three labelled blocks, and a nine-person team list. Add nothing beyond this specification: no pricing table, no property search, no map, no testimonial carousel, no blog index, and no login.

## Goal

One self-contained page that feels like a confident investment brochure: black and white fields alternating in long bands, a single burnt-orange accent reserved for labels, icons, arrows, and the glowing initial, very large tight headline type, and small quiet grey body copy. The first viewport must communicate ownership before anything else: a huge headline low on the left, a short supporting paragraph low on the right, and one clear call to action. Every photograph is a labelled placeholder box; load nothing external, embed no video, and play no audio. Where the reference rotated hero phrases and background imagery, cycle the fictional phrases specified here over still placeholder panels, and where figures counted up, either animate them as specified or show the final values under reduced motion.

## Rules

- Use only the fictional company, tenant names, property names, places, people, figures, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic warmth beyond those colours is described in words and mixed from them.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a tenant-strip marquee, a page-change wipe timing, or a hover effect that is not listed.
- Respect reduced-motion preferences: when reduced motion is requested, show the first hero phrase settled, show every section in place at once, show the three record figures at their final values, and make links, cards, and buttons change state instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@copperline-estates.example and the telephone number is the fictional +1 555 014 8820.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: city skyline at dusk, warm windows".
- No banner, popup, chat widget, or floating consent icon appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The newsletter form is a front-end artefact only: submitting it shows a plain confirmation line in place and sends nothing anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Ink black #050505: the hero ground, the strategy and record bands, the closing call to action, the footer, and primary text on white fields.
- Soft panel black #121212: the floating navigation pill, raised dark cards, and secondary dark surfaces.
- Pale paper #f5f5f5: white section grounds, the About view ground, and primary text on black fields.
- Light line #e2e2e2: hairline rules, card borders, and dividers on pale fields.
- Mid grey #686868: secondary body text, captions, inactive labels, and quiet metadata on both dark and pale fields.
- Burnt orange #d14217: the contact pill, small capital labels, icons, round arrows, the coin rim, and the glowing footer initial.
- Deep ember #c83e07: pressed and deeper accent states, the darker edge of the coin emblem, and emphasis inside placeholder imagery.

Photographs lean warm against deep shadow: a dusk skyline with amber windows, an orange-lit boardroom, and sunlit retail frontages. Describe that cast in words and mix it from burnt orange, deep ember, ink black, and pale paper rather than introducing new values. Muted text on dark fields is pale paper at reduced opacity, and dimming veils over imagery are ink black at partial opacity.

Typography by character only, never by name. One clean geometric sans carries the whole page. The hero headline is very large, bold, and tightly tracked, set in pale paper and allowed to wrap to two short lines at the lower left of the hero. Section headings are large and bold with tight tracking and a line height near 1.1. Small labels above headings are uppercase, semibold, widely tracked, and burnt orange, at roughly 11 to 13 px. Body copy is small and calm, roughly 15 to 17 px with generous line height, in mid grey on pale fields and softened pale paper on dark fields. Navigation labels are small, medium weight, and uppercase. Step numbers, division names, and portfolio card titles are semibold. Buttons are fully rounded pills with comfortable horizontal padding and small semibold uppercase text; the round arrow buttons are perfect circles. Cards carry a hairline border and generously rounded corners. The three record figures are very large bold numerals with small uppercase labels beneath them.

## Floating navigation

A dark pill-shaped bar floats centred near the top of the viewport, inset from both edges, over the hero and remaining visible as the visitor scrolls. Inside the soft panel black pill, the wordmark "Copperline Estates" sits at the left in bold pale type. In the centre, four uppercase links in a row: HOME, HOW WE WORK, PROPERTIES, and ABOUT US, each an in-page anchor to its section. At the right, a burnt-orange pill button reading "CONTACT US" anchors to the footer contact block. Link labels rest in softened pale paper and change colour on hover and focus at the measured colour timing in the motion table; the contact pill keeps its resting fill unless the measured button timing applies. On narrow screens the centre links disappear and the bar holds the wordmark and the contact pill only, without overlap and without horizontal scrolling; the exact collapse width was not recorded, so choose a conservative width that preserves that hierarchy. No menu overlay, search field, or language switcher exists in the bar.

## Hero

The hero fills the first viewport on an ink-black ground. A full-bleed labelled placeholder fills the panel: "Placeholder: city skyline at dusk, warm windows, deep shadow in the foreground". A soft ink-black veil deepens the lower half so pale type stays legible. Low on the left, the headline cycles through three short phrases in sequence: "100% Ownership", then "100% Tax Benefits", then "Steady Cash Flow". Each phrase arrives letter by letter with the measured staggered timing in the motion table, settles, holds, and is replaced by the next phrase while the placeholder description alternates between the dusk skyline and a warm boardroom panel labelled "Placeholder: boardroom in orange evening light". The long rendered cycle recorded for the hero container is listed in the motion table; do not shorten it into a rapid slideshow. Low on the right, a short paragraph reads "Copperline Estates sources off-market commercial properties built around your vision." followed by a second line, "We run the deal end to end. You keep 100%." Beneath it, a call to action reading "START INVESTING" sits beside a burnt-orange circular button holding a plain arrow glyph; the pair anchors to the strategy section. On narrow screens the headline stacks above the paragraph and call to action, both left-aligned, with the pill navigation still floating above. Under reduced motion, show "100% Ownership" settled over the skyline placeholder and do not cycle.

## Where capital becomes ownership

A pale-paper section with ink-black text opens the body. The heading reads "Where Capital Becomes Ownership" in large bold type. Beneath it, two columns stand side by side on desktop, each led by a number, a small burnt-orange icon drawn as a simple geometric shape, and a semibold title. The first column is numbered 01 and titled "Exclusive Access", with the paragraph "Through our network, you gain priority access to high-value commercial assets across the country, before they reach the open market." The second column is numbered 02 and titled "Institutional Terms", with the paragraph "We negotiate institutional-grade terms and structure the deal around what matters most to you: cash flow, control, and long-term value." The exact form of the two icons was not pinned down, so keep them as small abstract orange marks rather than detailed illustrations. Heading and columns reveal on scroll with the measured long fade-and-rise timing. On narrow screens the columns stack in order, 01 above 02, with the icons retained.

## Tenant strip

A pale section headed "Our Tenants" presents eight tenant names as plain text labels in varied weights and cases, suggesting logos without reproducing any real mark: Northgate Logistics, Burger Barn, Golden Arches Diner, Petroline Energy, Rapid Lube Co, Quickstop Markets, Hartley Paints, and Country Table Restaurants. The labels sit in a single quiet row on desktop, evenly spaced in mid grey and ink black, with generous whitespace above and below. The strip is static: no marquee, rotation, or hover change was verified, so none is built. On narrow screens the labels wrap into two or three centred rows while keeping every name legible; the exact wrapping widths were not recorded.

## Investment strategy

A black section carries a small burnt-orange uppercase label reading "INVESTMENT STRATEGY" above the heading "Invest With Strategy, Own With Confidence" in large pale type. Beneath the heading, four steps stand in a row on desktop, each with a pale number, a semibold title, and one or two short sentences in softened pale type. Step 01, "You Share Your Vision": "Tell us your goals, your budget, and the returns you are looking for. We will take it from there." Step 02, "We Find the Asset": "Our team sources and underwrites a property that matches your strategy and your returns." Step 03, "We Close the Deal": "We negotiate and close the transaction for you, handling every detail." Step 04, "You Own": "Your acquisition is complete. You own the asset and collect the returns." Beside the fourth step sits a coin-like emblem: a dark disc with a burnt-orange rim and a deep-ember edge, presented as a labelled placeholder reading "Placeholder: three-dimensional coin with a glowing orange rim". Steps reveal on scroll in sequence at the measured timings. On narrow screens the four steps stack vertically with the coin emblem after step 04, never overlapping the text.

## Proven record

The black field continues into a record section with a small label reading "Proven Record" and the heading "The Numbers Behind Our Process". Three large figures stand in a row, each counting up when the section first enters view and settling at its final value: "$1.8B" labelled "In Transactions Completed"; "$820M" labelled "Targeted Transaction Amount in 2027"; and "$465M" labelled "Pre-Vetted Investments in Our Pipeline". The count-up itself was observed but its exact duration was not recorded, so animate the numerals plainly without claiming a measured timing, and under reduced motion show the final values immediately. A supporting line beneath the figures reads "More than $1.8 billion in transactions across the country shaped the process we use today." On narrow screens the three figures stack with their labels, keeping the numerals large and left-aligned.

## Divisions

A pale-paper section carries a small burnt-orange label reading "Our Divisions" above the heading "One Team. Every Division. One Goal." Beneath the heading, six division names stand as a quiet grid of semibold labels separated by hairline rules in the light line colour: Deal Sourcing, Financing and Lending, Legal Counsel, Title Services, Brokerage and Leasing, and Asset Management. There are no descriptions, icons, photographs, or links inside the grid; the six names and the heading are the whole content. Rows reveal on scroll at the measured timings. On narrow screens the grid collapses to a single column of ruled rows.

## Portfolio

A pale section carries a small label reading "Our Portfolio" above the heading "Invest in What Others Can't Access". Three property cards are visible in a row on desktop, each a tall labelled placeholder panel with a hairline border, rounded corners, and a caption bar beneath the imagery. The first card reads "Rapid Lube Co | Cedar Falls, IA" over "Placeholder: drive-through service bays in late sunlight". The second reads "Northgate Coffee | Broken Arrow, OK" over "Placeholder: coffee kiosk with a queue of cars at dawn". The third reads "Hartley Paints | Baytown, TX" over "Placeholder: paint store frontage with wide glass". Each card carries a small "LEARN MORE" text link anchoring to the contact block. Burnt-orange round previous and next arrow buttons sit at the sides of the row; activating them advances the visible set with the measured card-appear timing, cards fading in with a short stagger. A text link reading "Explore Portfolio" sits beneath the row and anchors to the same contact block. Card hover behaviour beyond the measured generic block timing was not pinned down, so keep cards still on hover apart from link colour change. On narrow screens one card shows at a time with the arrows beneath it, and the page never scrolls horizontally.

## Closing call to action

A black section closes the homepage body with two lines of large pale type: "What We Built for Ourselves" followed by "We Now Build for You", the second line carrying the emphasis. Beneath them, the same call-to-action pairing as the hero appears: "START INVESTING" beside a burnt-orange circular arrow button, anchoring to the footer contact block. The section is otherwise empty: no photograph, no form, and no secondary link. Heading lines reveal on scroll at the measured long fade-and-rise timing, the second line delayed behind the first.

## Footer

A black footer closes the page. On the left, a newsletter block carries the heading "Own the Deal, Skip the Syndicate", the line "Subscribe to our newsletter", an email field with the placeholder text "Your email here", and a burnt-orange pill button reading "SUBMIT". Submitting shows a plain confirmation line in place and sends nothing. In the middle, two link columns stand side by side. The first is headed "COMPANY" and lists Home, How we work, Properties, About us, and Contact us as in-page anchors. The second is headed "RESOURCES" and lists Legal Disclaimer, Disclosures, and Privacy Policy as plain anchors. A contact block lists the address hello@copperline-estates.example, the fictional telephone number +1 555 014 8820, and the fictional postal address "1200 Meridian Row, Suite 410". A "FOLLOW US" row names five social destinations as plain text links to .example addresses: LinkedIn, Facebook, Instagram, YouTube, and TikTok. A small credit line reads "Powered by Copperline Studio". At the bottom left, an oversized glowing burnt-orange letter "c" stands as a labelled placeholder reading "Placeholder: large three-dimensional glowing orange letter c", tall enough to anchor the footer's lower edge. Footer text rests in softened pale paper with headings in full pale paper and metadata in mid grey. On narrow screens the newsletter, columns, contact block, and social row stack in that order, with the glowing initial last and never causing horizontal scrolling.

## About view

Below the footer, on a pale-paper ground, the About view presents the second page as a settled section. The heading reads "Commercial Real Estate Made Easier to Own" in large bold ink-black type. One intro sentence follows: "Copperline Estates takes private buyers from the first look to full ownership. The work behind the acquisition stays with us while every major decision stays with you." Three labelled blocks follow in order, each with a small burnt-orange uppercase label and a semibold heading, and no body copy beyond the headings: "OUR STORY" with "The Challenge that Shaped Our Firm"; "OUR JOURNEY" with "One Standard Behind Every Transaction"; and "OUR TEAM" with "Who Sets the Standard". Beneath the team heading, nine fictional people stand in a simple grid of names with uppercase roles beneath them: Adrian Vale, FOUNDER; Marcus Hale, CO-PRESIDENT; Daniel Reyes, CO-PRESIDENT; Priya Nair, CHIEF OPERATING OFFICER; Omar Haddad, INVESTMENT SALES ASSOCIATE; Caleb Brooks, INVESTMENT SALES ASSOCIATE; Rohan Mehta, INVESTMENT SALES ASSOCIATE; Jonathan Pierce, GENERAL COUNSEL; and Travis Cole, PROPERTY MANAGER. No portraits are shown; if portrait space is needed, use labelled placeholder boxes reading "Placeholder: team portrait". The story and journey body copy was not recorded, so none is invented here. No page-change wipe is built; the About view is simply present below the footer and reachable from the ABOUT US anchor.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 991 started animations and the mobile capture at 390 by 844 recorded 691, and together they confirm motion that stylesheet inspection alone had left unverified: the staggered letter arrivals, the long fade-and-rise reveals for headings and paragraphs, the staggered portfolio card appearance, link colour changes, and a long hero cycle. The capture process reached its time cap after both result files were written, so the counts above are complete for the passes that ran, but late hover and click exploration may be thinner than a full pass. No consent interaction of any kind is part of this build.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load and cycle | Hero container | Long hero cycle holding the rotating phrase and background pairing | 10000 ms | linear |
| Page load | Hero headline letters | Letters fade and rise into place, staggered with delays stepping from 0 ms to about 550 ms across the phrase | 1375 ms each | cubic-bezier(0.11, 0.72, 0, 1) |
| Scroll | Section headings | Opacity from near zero to full with a rise of about 50 px, delay 200 ms | 1700 ms | spring-like sampled easing, gentle overshoot |
| Scroll | Section paragraphs | Opacity from near zero to full with a rise of about 50 px, delays at 100 ms, 300 ms, and 500 ms | 1700 ms each | spring-like sampled easing, gentle overshoot |
| Page load | Hero supporting containers | Fade and rise of about 51 px into place, delays 300 ms and 600 ms | 760 ms each | linear |
| Page load | Hero supporting containers, spring variant | Same containers settling with a spring curve, delays 300 ms and 600 ms | 700 ms each | spring-like sampled easing |
| Scroll | Content blocks | Blocks settle into place with a spring curve | 700 ms | spring-like sampled easing |
| Hover or tap | Interactive blocks and cards | Block state change with a spring curve | 400 ms | spring-like sampled easing, slight overshoot |
| Scroll, mobile | Content blocks | Blocks settle into place more slowly at small widths | 900 ms | spring-like sampled easing |
| Auto | Portfolio cards | Cards fade from opacity 0 to 1, fill both, staggered at 0 ms, 60 ms, 120 ms, 180 ms, 240 ms, and 300 ms | 400 ms each | cubic-bezier(0.32, 0.72, 0, 1) in the stylesheet; rendered effect easing reported as linear |
| Hover or focus | Text links, desktop | Link colour changes | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover or focus | Text links, mobile | Link colour changes | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Inline label spans | Label colour changes | 300 ms | linear |
| State change | Overlay and panel opacity | Opacity changes on panels and veils | 150 ms | ease |
| Hover or tap, mobile | Round arrow button | Button state change | 200 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Scroll | Record figures | Numerals count up to their final values; exact duration not recorded | not recorded | not recorded |
| Auto | Tenant strip | No marquee or rotation verified; the strip stays static | not recorded | not recorded |
| Click | Page-change wipe to About | No wipe timing recorded; the About view is a settled section | not recorded | not recorded |
| Hover | Portfolio card imagery | No image zoom or veil timing pinned down; keep imagery still | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both captures produced results, with the mobile page substantially taller than the desktop page as columns stack. The mobile capture confirms the same reveal system, the same staggered letter arrivals, the same portfolio card stagger, slower 900 ms block settling, and 600 ms link colour changes at small widths. Exact breakpoint widths, the navigation collapse width, the tenant strip wrapping widths, the portfolio card count at intermediate sizes, and footer column wrapping were not recorded and must not be claimed as verified. Make conservative choices that preserve the hierarchy: wordmark and contact pill on one line without overlap, hero headline above paragraph and call to action, ownership columns stacked, tenant labels wrapped and centred, strategy steps stacked with the coin emblem last, record figures stacked, divisions in one ruled column, one portfolio card at a time with arrows beneath, and footer blocks stacked with the glowing initial last. Hover-only behaviour must degrade to plain tap and focus states on touch screens. Keep every button and link comfortably tappable at 390 px wide, and never allow horizontal scrolling.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholders and text labels only.
- No tenant-strip marquee, page-change wipe, or hover effect beyond those listed in the motion table.
- No property search, map, pricing table, mortgage calculator, or listing detail page.
- No testimonial, case-study, blog, or news section, and no article index.
- No login, account area, checkout, or payment flow.
- No story or journey body copy in the About view beyond the recorded headings, and no team biographies or portrait photographs.
- No additional sections, people, tenant names, properties, or figures beyond the fictional set above.
- No contact route beyond the newsletter form, the .example address, the fictional telephone number, and the .example social links.

## Build

One self-contained page with semantic landmarks: a floating pill navigation, a main region holding the hero and each section in the order specified, the black footer, and the About view as a final section. Custom properties for the seven measured colours, fluid clamp sizing for the hero headline and section headings, and transform and opacity for all animation. Scroll reveals use an intersection observer that adds a settled class once, honouring the measured durations, easings, and stagger delays; with scripting disabled every section is simply present and settled, the hero shows its first phrase, and the record figures show their final values. The hero phrase cycle pauses under reduced motion and when the hero is off screen. The portfolio arrows advance the visible cards with the measured 400 ms staggered fade and remain keyboard reachable with visible focus outlines. The newsletter form validates its email field natively, shows an in-place confirmation on submit, and sends nothing. Every placeholder carries a text alternative, every control is keyboard reachable, and the page remains fully readable with images absent because placeholders are labelled panels rather than image elements.

## Verify

Check the finished page against this prompt: floating dark pill navigation with wordmark, four uppercase links, and a burnt-orange CONTACT US pill; full-screen hero with dusk skyline placeholder, headline cycling through "100% Ownership", "100% Tax Benefits", and "Steady Cash Flow" with letters arriving over 1375 ms staggered to about 550 ms inside a 10000 ms hero cycle, supporting paragraph and START INVESTING call to action low on the right; white ownership section with 01 Exclusive Access and 02 Institutional Terms; static tenant strip with eight fictional names and no marquee; black strategy section with four steps and the orange-rimmed coin placeholder; black record section counting to $1.8B, $820M, and $465M with final values shown under reduced motion; white divisions section with six ruled names; portfolio row with three fictional property cards fading in at 400 ms staggered in 60 ms steps, round orange arrows, LEARN MORE links, and an Explore Portfolio link; black closing call to action with two headline lines and the repeated START INVESTING pairing; black footer with newsletter block, COMPANY and RESOURCES columns, .example contact details, fictional telephone number, FOLLOW US row, credit line, and the oversized glowing orange letter c placeholder; About view below the footer with headline, intro sentence, three labelled blocks, and nine fictional team members with roles; headings and paragraphs revealing over 1700 ms with a rise of about 50 px and delays at 100 ms to 500 ms; link colour changing at 400 ms on desktop and 600 ms on mobile; only the seven measured hex values anywhere; no external media, no real brand, tenant, property, or people names, and no addresses other than .example; reduced-motion mode showing everything settled with no cycle, stagger, or count-up; and a conservative 390 px layout with no horizontal scrolling and no claim of verified breakpoint fidelity.
