---
title: Rhea Iqbal
sourceUrl: https://amnajaved.com/
siteType: Portfolio
author: agot
tags: portfolio, web-design, landing-pages, pricing, templates
---

# Rhea Iqbal

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page personal portfolio for a fictional freelance web designer. Work from this specification alone. Every duration, easing curve, colour, breakpoint, and count below was measured from served code, rendered animation capture, or direct live observation, and each motion row names its source. This reference page is unusual: its stylesheet contains zero keyframe blocks and zero CSS animation declarations, so almost all movement is script-driven entrance choreography captured at render time. Where a value could not be measured, this specification says so plainly instead of inventing a number.

## Goal

Build one long, playful, conversion-focused portfolio page that sells landing-page and website design services. The page opens with a sticky header and a menu button, a giant oversized name headline with a typing subline and a circular looping video medallion, a scrolling services marquee, a selected-work section, an about section with a tools strip, two pricing cards, a grid of video testimonials, a template shop row, a contact section with a form, and a bold footer call to action. The mood is warm cream, deep green, black, and soft pink and yellow accents, with condensed uppercase display type, pill buttons, and springy entrances that overshoot slightly before settling.

## Rules

- Fictionalise everything: the designer is Rhea Iqbal, the featured client project, template names, testimonial attributions, and every link are invented. No real person, client, platform account, or brand name from the reference page may appear in the finished build. Generic tool categories may be described, but do not reproduce a real stack logo row with real product names; use invented tool names in the same slots.
- No photographs of people. The hero medallion is a labelled looping animation placeholder of a cat at a keyboard, testimonial tiles are labelled video placeholders with invented names, and the header avatar is an initials monogram, never a face.
- Write to hello@rheaiqbal.example for project enquiries and expect a reply within two working days; that address pattern, with the placeholder domain kept mid-sentence, is the only email pattern allowed.
- Prices are written out in words, never as numerals with a currency symbol, and no currency code appears anywhere. The two service prices and their per-project billing period are given in the pricing section.
- Keep exactly one `h1`, the giant name headline. Section headings are `h2` and card titles are `h3`.
- The reference stylesheet contains no reduced-motion block at all. The replica must still honour `prefers-reduced-motion: reduce` by collapsing every entrance, the marquee, the typing effect, and the looping medallion to static states; note in a comment that this is an accessibility improvement over the reference, not a measured behaviour.
- Do not submit the contact form anywhere. It validates locally and shows a thank-you state only.
- Motion values come only from the table in section 8A. Rows marked not recorded ship without a timed transition rather than with a guessed number.

# Replica Specification

## §1 Palette and type

Measured colour tokens from the inline stylesheets, most frequent first. The page is built on a deep green and warm cream pairing with black text and pastel accents.

- Deep green: `#1d322d`, forty-seven occurrences, the dominant brand colour used for large section backgrounds, the footer, and primary surfaces.
- Black: `#000000`, forty occurrences, for text, pill buttons, and borders; a softer near-black `#0f0f0f` appears four times for secondary text.
- Warm cream: `#fefae7`, five occurrences, the main light background; a related pale yellow `#fafabf` and off-white `#fffef5` appear once each for card fills.
- Deep plum-brown: `#3b001b`, five occurrences, used for dark accent panels and shadow tints, with a near twin `#3d001b` once.
- Pale mint: `#c0ecbf`, four occurrences, for badges, highlights, and success states.
- Bright blue: `#0099ff`, written in the source as `#09f`, four occurrences, reserved for links and small interactive accents.
- Dark olive-black: `#181a12`, two occurrences, for muted text on cream.
- Soft pink: `#f09fa8`, two occurrences, and pale apricot `#fae0be`, two occurrences; together with a lavender `#f6c2f4`, a periwinkle `#c7caff`, and a lilac `#cdabeb` at one occurrence each, these form the pastel accent set behind the hero medallion arcs, template cards, and badges. The concentric pink and yellow arcs behind the hero medallion were observed live; their exact hex values were not isolated from the stylesheet, so build them from the pink and apricot tokens above and note the substitution.
- Transparent black `#000000` at low alpha and `#0006` handle scrims and shadows.

Type pairs a condensed uppercase display face with a neutral sans. The measured stacks name Oswald for display and Inter and Inter Display for interface and body copy, all freely available, so use those exact families. The hero name is set in Oswald, uppercase, at a scale that nearly fills the viewport width; rendered mobile capture measured the `h1` at one hundred fifty-eight point nine pixels inside a three-hundred-ninety-pixel viewport with no horizontal overflow and a total page height near eleven thousand two hundred seventy-one pixels, so the headline is fluid and viewport-scaled rather than fixed. Section headings are Oswald uppercase at forty-eight to seventy-two pixels on desktop. Body copy is Inter at sixteen to eighteen pixels. Buttons are pill-shaped, fourteen to sixteen pixels, medium weight, black on cream or cream on deep green. Cards use twenty-four to thirty-two-pixel corner radius, and the pricing cards carry a thick black border with a hard offset shadow for a sticker-like feel.

## §2 Header and menu

The header is sticky, cream, and slim. On the left, an initials monogram in a circle sits beside two stacked lines of text: Rhea Iqbal in semibold and Web Designer in smaller grey type, the whole lockup linking back to the top. On the right, a single pill button reads MENU. Hovering the button or the lockup produced no visible change in live observation, so add no hover wash. Clicking MENU opens a dropdown panel in saturated yellow containing four large links: Portfolio, Testimonials, Services, and Hire Me. Choosing Services closes the panel and smooth-scrolls to the pricing section, which was operated live and confirmed; the other links scroll to their matching sections. The panel opening timing was not recorded as a discrete measured value, so ship an instant disclosure under reduced motion and reuse the measured four-hundred-fifty-millisecond spring entrance from section 8A for the panel items otherwise, noting the reuse in a comment. On mobile the same header and menu pattern applies with no separate hamburger icon.

## §3 Hero

The hero fills the first viewport on cream. The single `h1` reads RHEA IQBAL in giant Oswald capitals, so large that during its entrance it is clipped by the viewport edges before settling fully readable; reproduce that entrance with the spring timings in section 8A rather than shrinking the type. Beneath or beside the name, a typing line animates the phrase zero-to-one landing page expert character by character, observed mid-typing on first load and complete on return to the hero anchor. The typing speed per character was not measured, so implement a steady typewriter that completes within the entrance window and mark the rate as unrecorded in a comment. Two buttons follow: a solid black pill reading Work with me that scrolls to pricing, and an outlined See My Work button with a small arrow that scrolls to the projects section.

The hero visual is a circular medallion holding a short looping video of a black cat typing at a laptop keyboard, set against concentric pink and yellow arcs with a small cat sticker overlapping the rim. Served markup contains nine video elements across four unique files; the hero file is a square clip of about one second, specifically one thousand forty-five milliseconds, muted, looping, inline, with cover fitting and no autoplay attribute in markup because playback is started by script. For the replica, use a labelled animated placeholder of the same square proportions inside the circular mask, muted and looping, paused under reduced motion and when off-screen. Two small badges sit at the lower left of the hero: one naming a site-builder partner status and one naming an enterprise expert status, both fictionalised to generic wording such as Certified Partner and Enterprise Expert. A two-second pixel comparison of the hero showed one point one seven percent of sampled pixels changing, entirely inside the medallion and typing line, confirming the headline, layout, and background are static after entrance.

## §4 Marquee and selected work

Directly under the hero, a full-width marquee strip on deep green scrolls an endless repeating sequence of service words separated by bullet points: Site Builder, Web Design, Development, Landing Pages, Search Optimisation, Branding. It was observed running live, but the stylesheet contains no keyframes and no duration for it, so its speed was not recorded. Implement a seamless CSS marquee at a calm readable pace, duplicate the sequence for a clean loop, pause it under reduced motion, and comment that the speed is unrecorded. Rendered capture did record a ten-second linear Web Animation on one hero container and several one-second linear animations with staggered delays of one thousand, one thousand two hundred, and one thousand four hundred milliseconds on sibling containers; those belong to the entrance system in section 8A, not to the marquee, and must not be reassigned to it.

The work section heading is My Best Work with a subline reading Selected Projects followed by the count three in parentheses. One large featured project card dominates: a wide media placeholder with cover fitting, the invented project title Thumbnail Studio with a subtitle about video thumbnails for top creators, a Website Design category tag, and two links, See Live Site and See Case Study, both pointing at placeholder routes. A View Portfolio link closes the section. The featured media is one of the longer looping preview videos in served markup, between roughly twenty-one and twenty-nine and a half seconds, muted and inline; use a labelled placeholder of the same wide aspect and do not autoplay sound. Only one project card is shown even though the count says three, so do not invent two more cards.

## §5 About and tools strip

The about section has no visible heading in extracted text and is a single centred paragraph block on cream: a self-taught web designer with a bachelor degree in computer science who turned a passion for design into a full-time career, discovered a visual site builder in the year two thousand twenty-three, and now specialises in websites and landing pages that look beautiful and convert visitors into customers. Fictionalise the biography in the same shape without copying sentences. Beneath it, a strip headed My Stack shows eight tool slots in a row. The reference names real products; the replica must use eight invented tool names in the same visual slots, set as wordmarks in the display face with small generic glyphs, wrapping to two rows on tablet and a two-column grid on mobile. No proficiency bars, percentages, or years-of-experience counters exist, so add none.

## §6 Services and pricing

The services section heading is Services I Offer, anchored as the pricing target for the header menu and hero button. Its intro paragraph offers help standing out whether starting from zero or revamping an existing site. Two pricing cards sit side by side on desktop and stack on mobile.

The first card is Landing Page. Its price, rendered as an image in the reference and read from the accessibility tree, is written here in words as required: starting at one thousand four hundred ninety-nine, billed per project. The second card is Website Pro, starting at two thousand nine hundred ninety-nine, billed per project. No currency symbol or code accompanies either figure in this specification or in the build; present the amount in words with the Starting at qualifier above it and the per-project period beneath it. Each card lists a short set of deliverables in the same spirit as a landing page versus a fuller website engagement, and each ends with a black pill Get Started button pointing at a placeholder social route rather than a checkout. There is no billing toggle, no monthly option, no discount badge, and no comparison table. Hover motion on the cards was not measured; the only measured transition on the whole page is a one-hundred-fifty-millisecond colour transition on a form clear control, so keep card hover to an instant shadow shift or none at all.

## §7 Testimonials, templates, and contact

The testimonials section heading is What Clients Say, with a secondary line about what people say about the work. It is a grid of eight embedded video tiles, not a carousel, and there are no carousel controls to build. Each tile is a sixteen-to-nine labelled video placeholder with an invented creator name and role beneath it; no real creator names, channel names, or faces may appear. Served markup carries sixteen iframes, eight of them testimonial embeds, so lazy-load the placeholder tiles and never autoplay them.

The templates section heading is A Few Of My Recent Templates. Four cards follow, for an artificial-intelligence template, a software-as-a-service template, an agency template, and a portfolio template, the last carrying a New Launch badge. Each card shows a cover placeholder, a title, a View link to a placeholder route, and a price area. Template prices in the reference are images whose accessibility labels were not fully readable, so they are unverified and must not be stated as figures; write price on request in words on each card instead. The remaining looping preview videos in served markup belong to this section and the featured project, in desktop and mobile duplicates, so one placeholder per card is enough.

The contact section heading is Get In Touch, with the line asking whether the visitor has a project in mind and inviting them to build something amazing together. Two buttons follow, Get In Touch and Send an Email, the latter using the placeholder email pattern kept mid-sentence in any surrounding copy. A form with Name, Email, and Message fields and a Submit button sits beside or below the buttons. The form input wrapper carries a focus transition whose value is an unresolved custom property in served code, so its duration was not recorded; ship a clear focus ring in deep green with no timed transition, and give the clear control the measured one-hundred-fifty-millisecond colour transition. Validate locally, show inline errors, and end at a thank-you state without sending anything.

## §8 Footer

The footer is deep green with cream text. It repeats the call to action as a large heading, Let us Work Together, with the same project invitation line, then Book a Call and Send an Email pill buttons. A footer navigation row lists Home, Portfolio, Testimonials, and Services as anchor links. The legal line names Rhea Iqbal with all rights reserved, and a small credit line notes the visual builder in generic fictionalised wording. No postal address, telephone number, or social icon row beyond the call buttons appears, so add none. The footer heading entrance, if any, reuses the spring entrance from section 8A; no separate footer timing was measured.

## §8A Motion Table

Trust order applied throughout: rendered capture first, then measured stylesheet values, then script literals, then live impression. The stylesheet census is stark: zero keyframe blocks, zero CSS animation declarations, three transition declarations, and no reduced-motion block. Script literals in the main module include durations of two hundred, three hundred, four hundred, and five hundred milliseconds, easing arrays cubic-bezier(0.44, 0, 0.56, 1) and cubic-bezier(0.27, 0, 0.51, 1), and spring stiffness values of four hundred and five hundred, but they could not be mapped to named elements, so they are recorded as unmapped. Rendered capture, by contrast, gives exact entrance timings, including two sampled spring curves that overshoot past one before settling, which is the signature motion of this page.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load | Two hero containers, transform and opacity | Offset and transparent to rest, slight overshoot | 450ms, delay 100ms, paired | Sampled spring linear curve peaking near 1.028 at about 52 percent, settling to 1 | CDP rendered |
| Page load | Two hero containers, secondary property | Entrance state to rest | 460ms, delay 100ms, paired | linear | CDP rendered |
| Page load | Hero container group one | Entrance state to rest | 1000ms, delay 1000ms | linear | CDP rendered |
| Page load | Hero container group two | Entrance state to rest | 1000ms, delay 1200ms, two containers share this delay | linear | CDP rendered |
| Page load | Hero container group three | Entrance state to rest | 1000ms, delay 1400ms | linear | CDP rendered |
| Page load | One hero container, long ambient cycle | Cycle start to end | 10000ms, delay 0ms | linear | CDP rendered, purpose unrecorded |
| Scroll into view | Section container entrance | Offset and transparent to rest, gentle overshoot-free spring | 650ms, delay 0ms | Sampled spring linear curve rising to 1 without overshoot | CDP rendered |
| Page load | Giant name headline | Clipped by viewport edges mid-entrance to fully readable | not recorded as a discrete value, inside the entrance window above | spring, exact curve unrecorded | Live observed |
| Page load | Typing subline | Empty to full phrase, character by character | per-character rate not recorded | stepped typing | Live observed |
| Continuous | Services marquee strip | Sequence translating left, seamless loop | speed not recorded, no CSS keyframes exist | linear by construction | Live observed |
| Continuous | Hero medallion looping video | Square clip looping, muted, inline | clip length 1045ms, loop | none | Served markup plus file probe |
| Continuous | Project and template preview videos | Wide clips looping, muted, inline | clip lengths about 20967ms, 21733ms, and 29500ms across three files | none | Served markup plus file probe |
| Click MENU | Yellow dropdown panel with four links | Hidden to visible, Services choice scrolls to pricing and closes panel | not recorded | not recorded | Live operated |
| Hover header controls | Menu button and logo lockup | No visible change | none | none | Live observed |
| Focus form input | Input wrapper and its pseudo-element ring | Resting ring to focused ring | not recorded, custom property unresolved in served code | not recorded | CSS measured, value unresolved |
| Hover or focus form clear control | Clear control colour | Resting colour to active colour | 150ms, delay 0ms | not stated in source | CSS measured, element absent from shell |

Entrance stagger is therefore explicit: a one-hundred-millisecond-delayed spring pair at four hundred fifty to four hundred sixty milliseconds, then one-second linear entrances landing at one thousand, one thousand two hundred, and one thousand four hundred milliseconds of delay. Reproduce that rhythm for hero elements in order: badges and buttons first on the spring pair, medallion and arcs on the one-second groups. Scroll entrances for later sections use the six-hundred-fifty-millisecond spring. Under reduced motion, every row becomes instant, the marquee and typing line render complete and static, and looping placeholders show a single labelled frame.

## Responsive

Measured breakpoints are a tablet band from eight hundred ten to one thousand one hundred ninety-nine pixels and a mobile band at eight hundred nine pixels and below, with desktop at one thousand two hundred pixels and above. At desktop width, pricing cards sit side by side, testimonials form a multi-column grid, templates form a four-card row or two-by-two grid, and the tools strip is one row of eight. In the tablet band, templates become two columns, testimonials two columns, and the hero medallion shrinks while the name stays viewport-scaled. At mobile width, everything stacks in one column, the pricing cards go full width, the tools strip becomes two columns, and the headline remains fluid at the captured one hundred fifty-eight point nine pixels inside a three-hundred-ninety-pixel viewport with no horizontal overflow. The sticky header and menu pattern do not change across bands. Touch targets stay at least forty-four pixels tall, and the marquee keeps a single line at every width with overflow hidden.

## What does not exist

No CSS keyframe animation anywhere in the reference stylesheet. No carousel and no testimonial slider controls. No billing toggle, monthly pricing, checkout, or discount code. No separate pricing, contact, or portfolio page; every destination is an on-page anchor or an external placeholder. No blog, newsletter field, chat widget, or cookie banner. No photographs of people, no real creator names, and no real tool logos. No verified template prices, so no template figure may be stated. No postal address or telephone number. No reduced-motion handling in the reference, which the replica adds as an improvement and labels as such.

## Build

Build a single static page with semantic landmarks and anchor sections for hero, projects, pricing, reviews, and contact. Implement entrances with the Web Animations API or a small spring helper so the four-hundred-fifty-millisecond overshoot curve, the one-second staggered groups, and the six-hundred-fifty-millisecond scroll spring match the table exactly; a free motion library is acceptable but not required. Implement the marquee with duplicated content and a CSS translation loop, the typing line with a stepped script that respects reduced motion, and the menu as a disclosure with aria-expanded, escape-to-close, and focus return. Use CSS custom properties for every token in section one. Lazy-load testimonial and template placeholders, keep all looping media muted and inline, and pause anything off-screen. The form validates locally and never transmits. Alt text describes each placeholder; decorative arcs and stickers get empty alt attributes, matching the complete absence of alt attributes measured in served markup only where decoration is concerned, while meaningful placeholders still receive descriptive text for accessibility.

## Verify

Check exactly one `h1` reading the fictional name, viewport-scaled, near one hundred fifty-eight point nine pixels at three hundred ninety pixels wide with no horizontal overflow. Reload and confirm the entrance rhythm: spring pair at one hundred milliseconds of delay settling near four hundred fifty milliseconds with a slight overshoot, then one-second groups at one thousand, one thousand two hundred, and one thousand four hundred milliseconds. Confirm the typing line completes, the marquee loops seamlessly, and the medallion placeholder loops at about one second. Open the menu, choose Services, and confirm the panel closes and the page scrolls to pricing. Confirm both prices are written in words with starting-at and per-project wording and that no currency symbol or code appears anywhere. Confirm eight testimonial tiles, four template cards with price on request, three counted projects with one featured card, and eight invented tool names. Submit the empty form and confirm inline errors with no network request. Enable reduced motion and confirm static headline, complete typing line, still marquee, and single-frame medallion. Finally, grep the build for real names, currency symbols, and invented durations outside one hundred, one hundred fifty, two hundred, three hundred, four hundred, four hundred fifty, four hundred sixty, five hundred, six hundred fifty, one thousand, and ten thousand milliseconds.
