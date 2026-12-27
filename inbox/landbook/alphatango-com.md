---
title: Northvale Studio
sourceUrl: https://alphatango.com/
siteType: Agency & Studio
author: tole
tags: portfolio, agency, dark, scroll-animation, stacked-cards
style: dark editorial studio, giant wordmark, bottom pill navigation
category: Agency & Studio
---

# Northvale Studio

## Role

You are a front-end developer and interaction designer rebuilding the homepage of a fictional digital experience studio from this specification alone. Every colour, size, and timing below was measured from the reference page's own markup, stylesheet, embedded page data, and scripts, or observed in a rendered capture. Where a value could not be measured it is explicitly marked "not recorded" — never invent a duration, easing, or hex value to fill a gap, and never present a sensible default of your own as if it were measured.

## Goal

Produce one long, dark, scroll-driven studio homepage whose whole personality comes from three devices: a giant full-width wordmark fixed at the top that dissolves letter by letter into a small centred logo as soon as the visitor scrolls a little; a floating pill navigation anchored to the bottom centre of the viewport, with a tiny travelling dot under the links and a soft glow that follows the cursor inside the pill; and a stack of three enormous rounded project cards that pin, shrink, and blur one behind the next while the page background quietly changes colour to match each card. Between the wordmark and the cards sits a single centred uppercase statement of what the studio does. Below the cards, a quiet three-column footer carries a collaboration pitch, two studio addresses, and contact details. There is no hero image, no headline-and-button block, no services grid, no testimonial, and no call-to-action band — the work itself, presented at near-full-screen scale, is the argument. The page should feel calm, confident, and expensive: near-black ground, white type, generous empty space, and motion that is slow, soft, and continuous rather than snappy.

## Rules

- Fictionalise everything: the studio name above, the three project names, slogans, addresses, contact details, and all copy in this specification are invented. Never use any real brand, client, domain, logo, person, or place name anywhere in the build.
- All imagery and video are labelled placeholder boxes: a coloured block with a caption naming what belongs there, for example "Placeholder: pale studio photograph of a wind-assisted city car, three-quarter front view". No external image URLs, no stock photography, no real logos, no embedded third-party media.
- Contact details use `.example` addresses only, for example `hello@northvale.example`, and any outbound social links point to `.example` destinations.
- Do not build a cookie or consent banner, an award ribbon, a chat widget, a newsletter popup, or any third-party overlay of any kind.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" may receive a tasteful default in code, but it must not be described or commented as measured.
- Respect `prefers-reduced-motion`: the wordmark starts in its small centred form, the statement and footer appear without rising, cards do not pin, scale, or blur, the background colour changes instantly or not at all, and the autoplaying card video is paused on its poster frame.
- The page is a single homepage. The navigation labels and project cards may link to placeholder routes, but no other page needs to be built; the route-change strip transition in §4 is specified so the homepage behaves correctly when those routes exist.
- Keep the initial hidden states honest: several elements start at opacity 0 in the reference and are revealed by script. If scripting fails, content must still become visible — do not ship a permanently blank page.

# Replica Specification

## §1 Palette and type

Measured palette — use only these hex values, and do not add others:

- Studio black — `#222222` (page background at rest, and the dark text colour used on the first card at desktop widths)
- White — `#ffffff` (primary text, wordmark fill, navigation labels, tag text, the travelling dot, menu lines, cursor glow)
- Transition black — `#111111` (the nine full-height strips of the route-change overlay)
- Card-one backdrop — `#131313` (page background while the first project card is centred)
- Deep signal blue — `#001d79` (page background while the second project card is centred; the only saturated colour on the page)
- Card-three backdrop — `#1e1e1e` (page background while the third project card is centred and through the footer)
- Faded grey — `#979797` (muted secondary text and fills where a quieter tone is needed)

Translucent layers sit on top of that palette without introducing new hues: the bottom navigation pill is black at 40% opacity with a large backdrop blur, the collapsed highlight pill is the studio black at 50% opacity with the same blur, project tags are black at 30% opacity, and the mobile gradient at the foot of each card runs from transparent to black at 50% opacity. The cursor glow inside the navigation is white at 50% opacity, heavily blurred. Text selection, scrollbar styling, and focus-ring colours were not recorded; keep them quiet and within the palette.

Type character (describe by character, never by proprietary name): two closely related humanist sans-serif voices. The primary voice, used for navigation, tags, card titles, footer headings, and the uppercase statement, is a clean, slightly warm grotesque offered in light, regular, and medium weights. The title voice, used for card slogans and footer body copy, is a lighter companion face at weight 300, giving slogans and paragraphs a softer, more editorial register than the labels around them. Fallbacks are a Helvetica-like sans stack. Nothing is set in a serif, a mono, or a display face — the giant wordmark is drawn letterforms, not live type, and in the rebuild it should be an inline vector wordmark spelling the fictional studio name in tall, condensed, even-weight capitals that fill the container width.

Measured type scale: the fluid scale is clamp-based between a 20rem and a 96rem viewport. Extra-small text runs about 0.87–0.89rem at line-height 1.3; base text 1.125–1.25rem at line-height 1.4; large text about 1.27–1.5rem at line-height 1.3; extra-large about 1.42–1.8rem at line-height 1.2; the largest fluid step about 2.03–3.11rem at line-height 1.1, with still larger display steps reaching roughly 5.37rem and 6.45rem at line-height 1 on medium and large screens. Fixed sizes that matter on this page: navigation labels 14px; project tags 12px, uppercase, letter-spacing 0.5px, inside a 25px-tall pill; the collapsed highlight subtitle 13px; the uppercase statement uses base size on mobile and large size from the medium breakpoint, centred, with no extra letter-spacing recorded. Card titles are uppercase in the primary voice; card slogans sit directly beside or beneath them in the light title voice at default size. Footer headings are uppercase primary voice; footer body is large title-voice text with a 12px gap under each heading.

Shape and layout language: the container is full width with 32px side padding, capped at 2600px. The underlying grid is 6 columns on small screens and 12 columns from 768px, with a 1.25rem gutter. Corners are either fully round (navigation pill, tags, dot, round menu button, highlight thumbnail) or a single generous 20px radius (project cards). There are no hairline rules, no bordered boxes, and no drop shadows recorded on the homepage; separation comes from space, scale, blur, and background colour alone. The body hides horizontal overflow.

## §2 Fixed giant wordmark header

A fixed header spans the full width at the very top of the viewport, above the page content, and ignores pointer events except on the small logo link itself. It carries two versions of the same vector wordmark, both filled white and both blended with the difference blend mode so the letterforms invert against whatever scrolls beneath them — over the near-black ground they read white, over a pale card image they read dark.

The large version sits inside the standard container, pushed down by a 40px vertical offset, transform origin at its top edge, and initially transparent. Its letterforms are individual vector paths so each letter can move independently. On load, after a short 300ms beat, the header becomes opaque and the letters rise into place from 105% below their resting position, staggered from the centre of the word outward (see §8A). The effect is a wave: the middle letters land first and the ends settle last, so the name seems to surface rather than slide.

The small version is a 100px-wide copy of the same wordmark, absolutely positioned with its top 40px from the viewport top and centred horizontally, wrapped in a home link with an accessible label naming the fictional studio. Its letters start pushed 105% below their resting position, hidden inside the header's clipping, and it is the only pointer-active element in the header. Hovering it fades it to 50% opacity over 500ms.

The two versions trade places on scroll, scrubbed directly to scroll position over a short 230px window that begins 20px into the scroll and ends at 250px. As the visitor scrolls through that window, the large letters exit upward to −105% with a centre-out stagger while the small letters rise from 105% into place, their entrance overlapping the large exit. Scrolling back to the top reverses the exchange exactly, because it is scrubbed rather than triggered. Past 250px only the small centred logo remains, floating over the cards and footer for the rest of the page. A visually hidden top-level heading carries the studio name for assistive technology; the wordmarks themselves are decorative vectors.

## §3 Bottom pill navigation, travelling dot, and cursor glow

Navigation lives at the bottom of the viewport, not the top. A fixed, horizontally centred pill, 64px tall, sits 24px from the bottom edge on small screens and 48px from the bottom from the medium breakpoint upward. It starts invisible and transparent, and is revealed by script shortly after load. The pill's ground is black at 40% opacity, fully rounded, with a large backdrop blur, so project imagery smears softly behind the labels as cards pass underneath.

Inside, a horizontal nav row with 32px side padding holds four labels — Home, Work, Profile, Journal — each in the primary voice at 14px, white, with 16px horizontal padding per link. Hovering a label fades it to 50% opacity over 500ms. Beneath the labels, near the bottom of the pill, sits a single 4px white dot. The dot marks the current section: on the homepage it rests at 12% of the pill width, with the other resting positions measured at 31%, 50%, 69%, and 88% across the four labels and the highlight state. Hovering a label sends the dot gliding to that label's position over 800ms; leaving the label sends it back to the current section's position, also over 800ms, with later hovers overwriting an in-flight glide rather than queueing behind it.

Entrance choreography: about a second after load the pill ground sweeps in from the left (from −101% horizontal offset to rest over 1000ms), the four labels fade and rise 10px into place with a 100ms stagger overlapping the sweep, and finally the dot scales up from zero with a slight back-easing overshoot. The dot's own duration was not recorded as a literal; keep it in the same slow family as the rest of the entrance.

Cursor glow: on viewports at least 768px wide, a 32px white circle at 50% opacity with a large blur lives inside the pill, initially scaled to zero. When the cursor enters the pill it scales up and fades in over 500ms, then follows the cursor with a lazy trailing lag — each animation frame it closes 15% of the remaining distance to the pointer, offset so its centre sits on the cursor. When the cursor leaves, it shrinks to 60% scale and fades out over 500ms. The glow never intercepts clicks. Below 768px it is not rendered and no tracking runs.

Collapsed state: the pill has a second form. When a highlight item is supplied to it — a current-project summary with a round 45px thumbnail, a title line, and a 13px subtitle line — the label row fades and drops 10px away with a reverse stagger, the dot shrinks away, the pill ground slides left and narrows, and a round 64px menu button appears in its place: four short white lines, each 10px wide and 1px tall, stacked with 3px gaps and centred, which draw in by scaling horizontally from zero with a reverse stagger. Simultaneously the highlight summary slides in from the right inside its own translucent blurred pill; its thumbnail and text fade and rise with a 100ms stagger after a 300ms delay. Tapping the round button reverses the whole sequence and restores the label row. On the homepage as measured, no highlight item is supplied, so the pill rests in its expanded label form and the round button stays hidden; build the collapsed form so it works when a highlight is provided, but do not invent a homepage trigger for it — the trigger was not recorded on this page.

## §4 Route-change strip overlay

A full-viewport overlay of nine equal vertical strips, each filled with the transition black, sits above everything else, ignores pointer events, and starts transparent. It exists purely for navigation between the site's main sections. When a visitor follows an internal link, the overlay becomes opaque and the nine strips sweep in horizontally from off-screen — from the left or the right depending on whether the destination sits before or after the current section in the order Home, Work, Profile, Journal — each strip taking 500ms with a stagger spread of 200ms from the centre strip outward, so the screen closes like a set of blinds gathering at the middle. Only once the screen is covered does the route actually change. On arrival, the strips sweep back out to the opposite side over 500ms with the same centre-out stagger, revealing the new page. External links and links opening in a new tab bypass the overlay entirely. If the rebuild is a single static page, implement the overlay and the direction logic anyway and let placeholder routes demonstrate it; do not replace it with a simple fade.

## §5 Uppercase statement

The first content section is almost empty, and that emptiness is the design. On mobile it occupies 65% of the viewport height with its single paragraph resting at the bottom; from the medium breakpoint it becomes auto-height with padding of 12vw above and 12vw below. The paragraph sits in the middle of the grid — spanning all 6 columns on small screens, and from 768px starting at column 4 and spanning 6 of the 12 columns — centred, uppercase, in the primary voice. Above it, the giant wordmark occupies the visual field; the statement reads as a caption to the name.

Invented copy in the same spirit, set as one unbroken block: "Northvale is a digital experience studio and a committed partner for ambitious digital products. We care about the planet, our craft, and your business in equal measure. We combine design and engineering, bring large-agency experience, and keep the attention of a small studio." Do not add a heading, a button, a scroll indicator, or supporting imagery to this section; none was measured.

Entrance: the statement is split into its rendered lines, and each line rises 25px while fading in, over 1200ms with a strong ease-out, staggered by 100ms per line, beginning after a 700ms delay. The sequence restarts when the section re-enters the viewport and reverses when it leaves, so scrolling away and back replays the rise. The paragraph container starts transparent and is switched on as the timeline begins, so there is no flash of unstyled text before the lines move.

## §6 Stacked project cards

Three project cards fill the container width, one after another, each a single large link wrapping the whole card. Every card has the 20px radius, hidden overflow, transform origin at its top edge, and a portrait 2:3 aspect ratio on small and medium screens that becomes 16:9 video aspect from the large breakpoint (1024px) upward. The whole stack fades in as a group over 1200ms after an 800ms delay when the page loads.

Card anatomy, identical for all three: a full-bleed media layer (placeholder box) sits at the back; above it, a non-interactive overlay row carries the project title in uppercase primary voice with the slogan beside it in the light title voice, and a cluster of tag pills at the opposite end. On desktop the overlay is a horizontal row pinned to the top of the card with 48px padding on all sides, title and slogan on the left, tags on the right. On mobile the overlay becomes a full-height reversed column: tags at the top (hidden below the medium breakpoint, in fact — they render at zero opacity on small screens and full opacity from 768px), and the title block at the bottom over a transparent-to-black gradient, with 20px side padding and 24px vertical padding, the title given extra top padding so it clears the gradient. Tags are 25px tall, fully rounded, black at 30% opacity, white 12px uppercase text with 0.5px letter-spacing and 16px side padding, separated by 8px gaps.

The three fictional projects, in order:

1. Aurelia Motors — slogan "The first wind-assisted city car" — tags: design, ux. Media placeholder: a pale, bright studio photograph of a sleek fictional electric car, which is why this card's title and slogan switch to the dark studio-black colour from the medium breakpoint upward while staying white on mobile over the gradient. Page backdrop while centred: the card-one backdrop colour.
2. Petalpost — slogan "A bold rebrand for a creator-first publishing platform" — tags: branding, design, development, ux. Media placeholder: a deep blue brand board with a large pale wordmark and floating interface fragments. Title and slogan stay white at every width. Page backdrop while centred: the deep signal blue — the page visibly floods blue as this card takes over, the single saturated moment of the homepage.
3. Fablecard — slogan "A make-your-own storybook app" — tags: design, ux. Media placeholder: a muted, looping, autoplaying inline video of illustrated storybook pages turning, with a poster frame and no controls, no sound, and no text overlay. Title and slogan stay white. Page backdrop while centred: the card-three backdrop colour.

Stacking behaviour is the signature interaction. As the visitor scrolls, each card pins in place when its centre reaches the centre of the viewport, offset by a small step — 20px for the first card, 40px for the second, 60px for the third — so the pinned cards form a slightly stepped deck rather than perfectly overlapping. Pinning adds no extra scroll spacing; the next card scrolls up and covers the pinned one. While a card is being covered, it shrinks and blurs, scrubbed directly to scroll: the first card scales down to 0.80, the second to 0.85, and the third — which is never covered — to 0.90 only in the formula's terms but in practice stays sharp; the first two cards blur to 4px as they recede, the last card's blur stays at 0. The combined effect is a deck of enormous photographs being dealt over one another, each previous card dimming into a soft, smaller backdrop. Reversing the scroll un-deals the deck exactly.

Background colour choreography runs alongside: as each card approaches — beginning when its top is half a viewport above the viewport top and completing by a quarter viewport above — the page background tweens over 1000ms to that card's backdrop colour, and reverses when the card retreats. The easing of this tween was not recorded as a literal. Because the footer follows the third card, the page rests on the card-three backdrop through the footer.

Hover: the media layer inside a hovered card scales to 1.05 over 500ms with a strong in-out curve, clipped by the card's rounded frame, while the title, slogan, and tags stay still. There is no hover overlay, no arrow, no "view case" label, and no cursor change recorded. On touch devices the cards are simply large tap targets; the pin-and-blur stack still applies.

## §7 Footer

The footer is a quiet, spacious three-column block on the card-three backdrop, with 80px top padding and 144px bottom padding on mobile — the extra bottom space keeps content clear of the floating navigation pill — growing to 144px vertical padding from the medium breakpoint and a very generous 384px from the extra-large breakpoint. Inside the container, the columns sit in a grid that is inset by a quarter of the width on medium screens (a 3-of-12 column offset on both sides), and shifts to an 11-column grid with a one-column left offset on extra-large screens. The first column is wider than the other two, spanning 5 of the 11 columns on extra-large screens while the others span 3 each; on mobile each column spans the full 6-column width at four-fifths width for the first, stacking with 40px row gaps, and 64px row gaps on larger screens.

Column one, heading "We work with", body in large title-voice text: invented copy along the lines of "We are open to collaborations with clients and agencies, and we slot into existing design and engineering teams as a quiet accelerator." Column two, heading "Where we are:", two fictional addresses stacked with a blank line between them, for example "14 Lantern Quay, Brindleford" and "8 Foundry Lane, Port Sable", each with a fictional postcode line if desired. Column three, heading "Reach out:", the `.example` email address, a clearly fictional phone number, and two social links labelled generically, for example "Photo Journal - Professional Network", pointing at `.example` destinations. Headings are uppercase primary voice; bodies are large light title-voice text starting 12px below the heading. Links inside the footer fade to 50% opacity on hover over 500ms, matching the navigation links. There is no footer logo, no legal line, no back-to-top button, and no newsletter form recorded.

Entrance: each column's heading and body rise 25px while fading in over 1200ms with a strong ease-out, staggered by 100ms within the column, with each successive column delayed a further 300ms after the previous. Like the statement, the sequence restarts on re-entry and reverses on exit.

## §8A Motion Table

Measured rows only. "CSS" rows are literal stylesheet values, "JS" rows are literal script values, and "rendered" rows were confirmed in a live capture. Durations are given in milliseconds; script values recorded in seconds have been converted. Anything not listed here is not recorded.

| Element / trigger | Property | Duration | Easing | Source |
|---|---|---|---|---|
| Page root reveal on load | opacity 0 → 1 | not recorded | not recorded | JS |
| Giant wordmark letters, on load (after 300ms beat) | translateY 105% → 0, stagger amount 700ms from centre | 1200ms | Power3 ease-out | JS |
| Wordmark exchange, scroll 20px → 250px, scrubbed | large letters translateY 0 → −105%; small letters 105% → 0 starting 300ms into the large exit; stagger amount 700ms from centre on both | 700ms each, scroll-linked | Power3 ease-in-out | JS |
| Small logo and navigation link hover | opacity 1 → 0.5 | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered + CSS |
| Bottom pill entrance, about 1000ms after load | ground translateX −101% → 0; labels opacity 0 → 1 and translateY 10px → 0, stagger 100ms, overlapping the ground sweep | 1000ms | Power4 ease-in-out | JS |
| Travelling dot entrance | scale 0 → 1 | not recorded | Back ease-in-out, overshoot 1.1 | JS |
| Travelling dot glide on label hover / leave | left to 12% / 31% / 50% / 69% / 88%, overwriting in-flight glides | 800ms | Power4 ease-in-out | JS |
| Footer link hover | opacity 1 → 0.5 | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Cursor glow enter / leave (≥768px only) | scale 0 → 1 and opacity 0 → 1; leave scale → 0.6, opacity → 0 | 500ms | Power1 ease-in-out | JS |
| Cursor glow follow | position closes 15% of remaining distance per frame, centred on pointer | continuous | linear interpolation | JS |
| Pill collapse / expand (highlight supplied, or round button tapped) | labels fade and drop 10px, reverse stagger 100ms; dot scale → 0; ground translateX → −100% plus 64px; menu lines scaleX 0 → 1, reverse stagger 100ms; highlight panel translateX 100% → 0 | 600ms default; highlight panel 800ms | Power3 ease-in-out | JS |
| Highlight summary content entrance | opacity 0 → 1, translateY 10px → 0, stagger 100ms, delay 300ms | 700ms | Power3 ease-in-out | JS |
| Route-change strips cover, then reveal | nine strips translateX ±100% → 0, then out the other side; stagger amount 200ms from centre; direction by section order | 500ms each way | Power1 ease-in covering, Power1 ease-out revealing | JS |
| Statement lines on entering view | translateY 25px → 0, opacity 0 → 1, stagger 100ms per line, delay 700ms; restarts on re-entry, reverses on exit | 1200ms | Power4 ease-out | JS |
| Card stack group fade on load | opacity 0 → 1, delay 800ms | 1200ms | Power3 ease-in-out | JS |
| Card pin and recede, scrubbed | pin at viewport centre plus 20px / 40px / 60px step, no added spacing; scale → 0.80 / 0.85 / 0.90; blur → 4px / 4px / 0 | scroll-linked | scrubbed, no easing recorded | JS |
| Page background per card | background colour to the card's backdrop colour, from card top at −50% viewport height to −25%; reverses on retreat | 1000ms | not recorded | JS |
| Card media hover | scale 1 → 1.05, clipped by card frame | 500ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CSS |
| Footer columns on entering view | heading and body translateY 25px → 0, opacity 0 → 1, stagger 100ms, column delay 300ms per index; restarts on re-entry, reverses on exit | 1200ms | Power4 ease-out | JS |
| Third card video | muted, looping, autoplaying, inline; no controls | continuous | — | markup |
| Generic colour / opacity / transform transitions elsewhere | as applicable | 150ms base, with 300ms and 500ms steps available | cubic-bezier(0.4, 0, 0.2, 1); ease-out variant cubic-bezier(0, 0, 0.2, 1) | CSS |
| Smooth scrolling | — | not recorded | not recorded | — |
| Card title, slogan, or tag entrance | — | not recorded | not recorded | — |
| Highlight trigger on the homepage | — | not recorded | not recorded | — |

## Responsive

Breakpoints measured in the stylesheet: a small-screen guard at max-width 345px, then min-width steps at 768px, 1024px, and 1280px, with the container cap engaging at 2600px. The design is fluid between those steps, driven by the clamp type scale, viewport-relative statement padding, and aspect-ratio cards rather than fixed heights.

At phone widths (around 390px): the giant wordmark still fills the container width, its letters proportionally smaller; the statement section is 65vh tall with the paragraph resting at the bottom, spanning the full 6-column grid; cards are portrait 2:3, so each project fills most of the screen, with the title and slogan at the bottom over the dark gradient in white, tags hidden, and the pin-shrink-blur stack still dealing one card over the next; the bottom pill sits 24px from the bottom edge with its four 14px labels and travelling dot, and no cursor glow; the footer stacks its three columns with 144px of bottom padding so nothing hides behind the pill. At desktop widths (around 1440px): the statement gains its 12vw breathing room and narrows to the central 6 of 12 columns; cards turn 16:9 with the overlay row at the top, tags visible, and the first card's title dark against its pale media; the pill floats 48px from the bottom with the cursor glow active; the footer spreads across its inset grid. The wordmark exchange, statement line rise, background colour choreography, and footer rise behave identically at both sizes. Nothing on the page requires horizontal scrolling at any width, and the body clips horizontal overflow throughout.

## What does not exist

No top navigation bar, no hamburger menu in the header, no hero image or hero video, no headline-and-subheading block, no call-to-action button anywhere, no services or capabilities list, no client logo wall, no statistics, no testimonials, no team grid, no pricing, no journal or article cards on the homepage, no contact form, no newsletter signup, no search, no language switcher, no light mode, no cookie or consent banner, no award badge, no chat widget, no social feed embed, no map, no back-to-top control, and no footer legal line were measured. The only interactive elements are the small logo link, the four pill labels, the round menu button in the pill's collapsed form, the three full-card project links, and the footer links. If a component is not described in this specification, do not add it.

## Build

Build a single self-contained page with semantic landmarks: a fixed header containing the hidden heading, the large wordmark, and the small logo link; a main element containing the statement section and the card-stack section; a footer; the fixed bottom navigation; and the nine-strip overlay. Draw the wordmark as inline vector letterforms, one path per letter of the fictional name, reused at both sizes. Use a scroll-animation library with scroll-triggered pinning and scrubbing, or equivalent hand-rolled scroll logic, to implement the wordmark exchange, the card pin-shrink-blur stack, and the per-card background tweens; use line-splitting for the statement rise. Keep every timing, stagger, offset, and easing exactly as tabled in §8A, and treat "not recorded" entries as free but unadvertised choices. Media are labelled placeholder boxes with the captions given in §6, sized by the card aspect ratios and cropped to cover. The third card's placeholder represents a muted looping inline video with a poster frame. Ensure the page is fully legible with scripting disabled after a short grace period, that keyboard focus can reach every link with a visible focus indicator, that the pill navigation remains usable at 390px wide, and that reduced-motion preferences disable pinning, scrubbing, and autoplay as described in the Rules.

## Verify

Check the finished page against this list before calling it done. On load, the giant wordmark letters surface centre-out over about 1.2 seconds, the statement lines rise after them, the card stack fades in, and the bottom pill sweeps in with its labels rising and its dot popping into place under the first label. Scrolling the first 250px trades the giant wordmark for the small centred logo, scrubbed so that scrolling back restores the giant letters exactly; the small logo stays fixed and difference-blended for the rest of the page, inverting over pale media. Hovering each pill label glides the dot beneath it over 800ms and leaving returns it; the blurred glow trails the cursor inside the pill on desktop and is absent on mobile. Each project card pins at the viewport centre with its small stepped offset, shrinks and blurs as the next card covers it — first card to 0.80 scale and 4px blur, second to 0.85 and 4px, third staying sharp — while the page background floods to each card's backdrop colour, including the deep blue behind the second card, and reverses cleanly on the way back up. Card media zooms to 1.05 on hover without moving the title or tags. The footer columns rise in sequence and the last of the content clears the floating pill. At 390px the cards are portrait with bottom titles over a gradient and no tags; at 1440px they are 16:9 with top overlays and visible tags. No real brand, client, place, or person name appears anywhere, every contact detail uses `.example`, every image is a labelled placeholder, and there is no consent banner or third-party widget. Finally, confirm that every duration and easing in the code matches §8A, and that nothing marked "not recorded" is presented as measured.
