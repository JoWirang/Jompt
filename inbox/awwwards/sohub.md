---
title: Storyforge Studio — Your Next Chapter, Built Digitally
sourceUrl: https://sohub.digital/
siteType: Agency & Studio
author: agot
tags: agency homepage, giant wordmark, project grid, pill buttons, gradient headline
---
# Storyforge Studio — Your Next Chapter, Built Digitally

## Role
You are a senior front-end engineer building a one-page agency homepage for a fictional digital studio. The page is bold and quiet at the same time: a pale blue-grey field, a giant wordmark filling the hero width, oversized pill buttons, a two-column project grid, four enormous service headings, and a closing call to action with a floating render. Your craft shows in exact type scale, generous whitespace, springy hover states, and slow ambient floating motion. You write semantic HTML, one stylesheet, and vanilla JavaScript; a free animation library may be used for scroll reveals, but every measured timing in the motion table must match exactly.

## Goal
Recreate the reference homepage's structure, palette, typography, spacing, and motion as closely as possible while every brand name, project name, sentence, and link is fictional. The fictional studio is Storyforge Studio, a small team that builds brand identities, websites, campaigns, and 3D visuals. A visitor should feel the studio's confidence before reading a single paragraph: the name is the hero, the work is shown large, the services are named in type bigger than most headlines, and the invitation to talk is repeated as a pill button in the header, the closing section, and the footer. The page is long (about 7093px at a 1920 by 1000 viewport) but has only four movements: hero, work, services, invitation plus footer.

## Rules
- One homepage only. Internal links point to fictional example addresses such as https://storyforge.example/studio, https://storyforge.example/work, and https://storyforge.example/contact. Social links point to https://storyforge.example/social-a, https://storyforge.example/social-b, and https://storyforge.example/social-c. Nothing navigates to a real studio or a real client.
- Every photograph and render is a labelled placeholder box: a flat tinted rectangle with a centred caption such as "Placeholder — hero render, abstract chrome ribbon". No external image URLs, no stock photography, no client screenshots, no real logos.
- Copy is fictional and written for Storyforge Studio. Project names are invented. There are no prices anywhere on this page.
- Motion values in the motion table are measured values. Implement them exactly: do not round 5000ms to 4800ms, do not swap the overshoot curve cubic-bezier(0.22, 0.68, 0, 1.5) for a plain ease-out, and do not add looping animations beyond the ones listed.
- Respect prefers-reduced-motion: the reference collapses all transition and animation durations to 0.01ms with a single iteration under reduced motion; replicate that global rule.
- No analytics, no trackers, no embedded video, no chat widget, no cookie banner. The chat-labelled pill is a plain link.
- Text selection is styled: white text on a black selection background.

# Replica Specification

## §1 Palette and type
Palette, measured from the reference theme tokens:
- --paper: #F0F6F8 (page background, light text on dark cards)
- --ink: #0C1016 (primary near-black: wordmark, headings, dark pills)
- --ink-soft: #1E232C (dark grey: menu links, social circles, secondary dark surfaces)
- --mist: #D9E0E3 (soft grey: light pill backgrounds)
- --grey: #A5ABAD (muted labels such as the small section eyebrows)
- --gradient-mid: #808384 (middle stop of the animated headline gradient)
- --social-hover: #434F65 (social circle hover background)
- --white: #FFFFFF (selection text, icons on dark)
The animated headline gradient runs linear-gradient(90deg, #0C1016, #808384, #0C1016) at background-size 200% 200%, clipped to the text. Placeholder artwork should stay inside this blue-grey family: use flat tints between #D9E0E3 and #1E232C with white captions, so the page never gains a hue the reference does not have.

Typography: body and interface text use Inter with system sans fallbacks; the closing call-to-action headline uses a display serif-flavoured face (the reference loads a custom display font; substitute any elegant display face and note the substitution in a comment). Measured sizes at a 1920px viewport:
- Hero tagline words: large semibold text with tight tracking (letter-spacing about -0.05em at display sizes), gradient-clipped.
- Section eyebrows ("Selected work", "What we do"): 24px, weight 600, line-height 32px, letter-spacing -0.6px, colour #A5ABAD.
- Project card titles: 48px, weight 600, line-height 48px, letter-spacing -2.4px, colour #F0F6F8, shifted left by 36px over the card edge on large screens.
- Service headings: 128px, weight 400, line-height 128px, letter-spacing -6.4px, colour near-black, two lines each.
- Closing headline: 192px display face, line-height 0.9 (about 173px), letter-spacing -4.8px, two lines.
- Pill button labels: 14px to 16px, weight 600, uppercase, letter-spacing about 0.05em.
- Body copy: 16px, line-height 24px.
- Menu panel links: 48px, weight 600, letter-spacing -3.6px, colour #1E232C.
Tracking utilities in the reference resolve to negative em values; the pixel equivalents above are what rendered, so match those at desktop width and scale proportionally below it.

Layout constants: page side padding is 16px on small screens, 32px at medium, 48px at large, and 80px at extra-large, so content is 1760px wide on a 1920px viewport. Sections stack in normal flow: hero 1000px tall (full viewport height on large screens), work section starting after a 96px top margin, services, then a full-height closing section, then the footer. The header is fixed, full width, pointer-events none except on its interactive children, padding 16px sides and 24px vertical on small screens, 48px sides and 40px vertical on large screens, z-index just below 1000.

## §2 Header — logo, chat pill, menu
The fixed header holds three groups. Left: the studio wordmark as a text or inline SVG logo, 80px wide on small screens and 144px wide by 40px tall on large screens, colour #0C1016, linking to https://storyforge.example/home. Right: two pill controls side by side with a small gap:
- A chat pill link, about 287px wide and 58px tall on desktop, border-radius 9999px, background #D9E0E3, padding 4.8px around an inner row, uppercase fictional label "Chat with Storyforge" plus a small circular arrow badge. The arrow badge carries the sliding-arrow hover described in the motion section.
- A menu button, about 182px wide and 58px tall, border-radius 9999px, background #0C1016, light label that swaps between "Menu" and "Close".
Both pills scale to 1.10 on hover over 500ms with cubic-bezier(0.22, 0.68, 0, 1). The menu opens a panel anchored to the right side below the header, about 440px wide on desktop, holding four large links (Home, Studio, Work, Contact) at 48px, each row about 80px tall with 24px horizontal padding and 16px border-radius, plus the social circles. Menu links point to the fictional example addresses. A skip-to-content link is present for keyboard users: visually hidden until focused, then fixed at the top-left with a pill background #F0F6F8, padding 12px 20px, border-radius 9999px.

## §3 Hero — giant wordmark and floating render
The hero section is position relative, full width, height 40vh on small screens and 100vh on large screens. Three layers:
- A floating placeholder render, absolutely positioned, width 26vw (about 499px wide and 674px tall at 1920px), right 31% and bottom 5% on extra-large screens (right 20% on large, right 5% and bottom 8% on small), z-index 1, pointer-events none. Caption: "Placeholder — hero render, abstract chrome ribbon". It floats continuously: translateY 0 to -16px to 0 over 5000ms, linear, infinite.
- A tagline block above the wordmark with fictional copy such as "Your next chapter builds our story." Each word is an inline element with the animated gradient text treatment: gradient #0C1016 to #808384 to #0C1016, background-size 200% 200%, background-clip text, transparent text colour, background-position animating 10% 0% to 91% 100% to 10% 0% over 5000ms, linear, infinite. Six word elements were captured running this animation simultaneously; keep the words as separate spans so the gradient phase reads per word. Add a small "Scroll" cue under the tagline.
- The giant wordmark: an inline SVG or styled text spanning 93vw on large screens (85vw on small), anchored to the bottom of the hero, shifted right so it slightly overflows the right edge (the container sits at right -13%), fill #0C1016, letterforms about 135 units tall in a 485-unit viewBox proportion. Draw the fictional name in a heavy grotesque; do not trace any real logo. The wordmark letters carry an entrance treatment on load (they rise into place); the exact entrance timing is script-driven and was not captured as a CSS or Web Animation event, so implement a tasteful rise of about 1200ms with an ease-out curve and label it in a comment as an approximation, not a measured value.
A visually hidden h1 names the fictional studio and its offer for assistive technology; the visible hero type is decorative by comparison.

## §4 Work — project grid
The work section has a 96px top margin, side padding per the layout constants, and 128px bottom padding on large screens. It opens with the eyebrow "Selected work" and one intro sentence in fictional copy, for example: "We are a small, stubborn team that turns rough ideas into digital things people remember." The eyebrow starts at opacity 0 translated down 64px and reveals on scroll; that reveal is script-driven (see the caveat in the motion section).

Below, a two-column grid with a 40px column gap and 40px row gap holds six project cards. Each card is a link, aspect-ratio 16 / 9, about 860px by 484px at desktop, border-radius 16px, overflow hidden, position relative. Inside: a placeholder artwork filling the card (object-cover behaviour, radius 16px, caption naming the fictional project, for example "Placeholder — project artwork, harbour booking platform"), and the project title in 48px semibold #F0F6F8 positioned over the lower-left, shifted 36px left of the card's padding edge on large screens. Fictional project names, two per row: "Harbourline", "Northbeam", "Velvet Atlas", "Team Aurora", "Cinder Works", "Paper Saloon". Cards link to https://storyforge.example/work/harbourline and siblings. On hover the whole card scales to 1.02 over 300ms with the overshoot spring curve cubic-bezier(0.22, 0.68, 0, 1.5). Nothing else changes on hover: no overlay fade, no title slide.

## §5 Services — four enormous headings
The services section uses the same side padding. It opens with the eyebrow "What we do" (same style and scroll reveal as the work eyebrow) and an intro sentence, fictional copy: "An unusual little agency, focused on turning your vision into a digital experience people can feel."

Then four service blocks. Each block pairs a two-line heading at 128px with a row of small pill tags and one paragraph. The headings, in fictional but equivalent wording: "Brand Identities", "Smart Development", "Marketing Campaigns", "3D Visualization". Tag pills are small rounded-full chips with 16px horizontal padding, 8px vertical padding, 14px text, on a translucent grey background. Tag sets: identity tags (Logo, Typography, Colour Palette, Voice and Tone, Guidelines); development tags (Web Development, App Development, Interface Design, Interactions, Content Systems); marketing tags (Digital Marketing, Search, Social Media, Content Creation, Email); visualisation tags (Architecture, Engineering, Construction, Interior Design, Product Design). Each block carries one short paragraph of fictional copy explaining the service in two or three sentences; write your own, in the same calm confident tone, without borrowing sentences from any real agency. Blocks are separated by generous vertical space; the whole services section is about 1361px tall at desktop. On smaller screens the headings step down (48px base, 96px at large, 128px at extra-large) and the tag rows wrap.

## §6 Closing invitation and footer
The closing section is full viewport height on large screens, position relative, flex column, justify-content center, with 128px top padding and a negative bottom margin of 96px so the footer artwork overlaps it. Contents:
- A floating placeholder render on the right, width 50% on large screens (about 960px by 720px), absolutely positioned, pointer-events none, caption "Placeholder — studio chair render, soft shadows". It floats with translateY 0 to -16px to 0 over 6000ms, linear, infinite.
- The closing headline in the display face at 192px, two lines, fictional copy: "Say" / "hello". It is not selectable.
- Two pills under the headline: a dark chat pill (background #0C1016, light label "Chat with Storyforge", about 287px by 58px) and a light meeting pill (background #D9E0E3, label "Book a meeting", about 265px by 58px), both with the sliding-arrow badge and the 500ms hover scale to 1.10.

The footer is a centred flex column, content width 1760px at desktop, about 1393px tall including artwork. At its top, a wide placeholder artwork (full content width, about 616px tall, pulled up by a negative top margin of 15%) floats with translateY 0 to -32px to 0 over 6000ms, linear, infinite; caption: "Placeholder — footer artwork, folded paper landscape". Below it: a copyright line with fictional wording such as "© Storyforge Studio — an award-winning digital agency", three social circles (about 56px diameter, background #1E232C, white icon, hover background #434F65 and scale 1.10 over 200ms), and a final pill row: Studio, Work, Contact on the left in light pills, Chat with Storyforge and a dark "Go up" button on the right, all 58px tall with the standard pill hover. "Go up" smooth-scrolls to the top.

## §7 Pill button anatomy and sliding arrows
Every pill shares one anatomy: outer element border-radius 9999px, padding 4.8px, will-change transform, transition transform 500ms cubic-bezier(0.22, 0.68, 0, 1), hover scale 1.10. Inside, a row with the uppercase label and a circular badge containing two copies of an arrow glyph stacked or side by side. On group hover the visible arrow translates out by 250% of its width while its twin translates in from -250% to 0, both over 500ms with the overshoot curve cubic-bezier(0.22, 0.68, 0, 1.5); direction variants exist (up, right, left) depending on the pill's role: chat and meeting pills slide the arrow up-right, footer navigation pills slide it right, "Go up" slides it up. A second hover layer exists on some buttons: an oversized background disc, width 120%, height 120%, left 50%, starting at translate(-50%, 100%) and rising to translate(-50%, 0) on hover over 400ms with cubic-bezier(0.19, 1, 0.22, 1), clipped by the pill's overflow hidden and full radius. Implement both layers; together they produce the reference's juicy but controlled hover feel. Magnetic hover (the pill leaning toward the cursor) is present in the reference script; if you implement it, keep the offset under 8px and return to rest with the same 500ms curve, and label it an approximation.

## §8 Motion inventory
Ambient loops: the gradient headline words (5000ms), the hero render float (5000ms), the closing render float (6000ms), and the footer artwork float (6000ms). Hover motion: pill scale (500ms), sliding arrows (500ms), rising hover disc (400ms), project card scale (300ms), social circle scale and colour (200ms). Script-driven motion: hero letter entrance, eyebrow and section reveals on scroll, smooth scrolling, and magnetic pills. The reference script bundle contains a scroll-trigger library and a smooth-scroll library, with literal values such as durations of 0.4s, 0.5s, 1.1s, and 1.2s, elastic easings, and staggers of 0.08s and 0.1s; however, those literals could not be mapped to specific elements from outside, and requestAnimationFrame-driven tweens do not surface as CDP animation events. Honest caveat: implement scroll reveals as opacity 0 and translateY 64px to rest over about 1200ms with an ease-out curve and a 80ms stagger between siblings, and mark every such value in code comments as approximated from script literals, never as measured. A marquee keyframe (translateX 0 to calc(-100% - 6rem), 32000ms linear infinite) exists in the stylesheet but no marquee element was present on the captured homepage, so do not add a marquee to the page.

## §8A Motion table
Source priority: CDP rendered capture first, then measured CSS, then script literals. Rows marked CDP were observed as real animation events across standard, long-wait, and hover-interaction captures; the counts were identical in every variant (nine events), which is why the ambient loops are stated with confidence.

| # | Element / trigger | Property, from to | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| 1 | Hero tagline words (six spans), ambient | background-position 10% 0% to 91% 100% to 10% 0%, gradient text | 5000ms / 0ms, infinite | linear | CDP CSSAnimation |
| 2 | Hero placeholder render, ambient | translateY 0 to -16px to 0 | 5000ms / 0ms, infinite | linear | CDP CSSAnimation |
| 3 | Closing placeholder render, ambient | translateY 0 to -16px to 0 | 6000ms / 0ms, infinite | linear | CDP CSSAnimation |
| 4 | Footer artwork, ambient | translateY 0 to -32px to 0 | 6000ms / 0ms, infinite | linear | CDP CSSAnimation |
| 5 | Pill buttons, hover | scale 1 to 1.10 | 500ms / 0ms | cubic-bezier(0.22, 0.68, 0, 1) | CSS measured |
| 6 | Pill arrow badge, group hover | translate 0 to 250%, twin -250% to 0 | 500ms / 0ms | cubic-bezier(0.22, 0.68, 0, 1.5) | CSS measured |
| 7 | Pill hover disc, hover | translate(-50%, 100%) to translate(-50%, 0) | 400ms / 0ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 8 | Project cards, hover | scale 1 to 1.02 | 300ms / 0ms | cubic-bezier(0.22, 0.68, 0, 1.5) | CSS measured |
| 9 | Social circles, hover | scale 1 to 1.10, background #1E232C to #434F65 | 200ms / 0ms | ease | CSS measured |
| 10 | Eyebrows and section reveals, scroll into view | opacity 0 to 1, translateY 64px to 0 | about 1200ms, stagger about 80ms | ease-out family | script literals, approximated |
| 11 | Hero wordmark letters, load | rise into place | about 1200ms | ease-out family | script behaviour, approximated |

Filled rows: 9 of 11 carry measured durations (four CDP-confirmed loops, five CSS-measured hovers); rows 10 and 11 are honest approximations because the reference drives them with requestAnimationFrame tweens that produce no CDP events. Reduced motion: under prefers-reduced-motion reduce, a global rule forces scroll-behavior auto, transition-duration 0.01ms, animation-duration 0.01ms, and animation-iteration-count 1 on every element and pseudo-element. Replicate that rule verbatim in effect; the page must remain fully readable and every hover state must still change instantly.

## §9 Responsive behaviour
Breakpoints follow the usual ladder: small below 640px, medium 768px, large 1024px, extra-large 1280px, and wider steps at 1600px and 1900px for the largest type. At 390 by 844 the captured page is about 5894px tall with no horizontal overflow. Hero height drops to 40vh, the wordmark spans 85vw, the hero render sits right 5% and bottom 8%, and the header padding shrinks to 16px sides and 24px vertical with an 80px logo. Project cards stack in one column, titles step down to 24px, service headings to 48px, and the closing headline to 96px. Side padding steps 16px, 32px, 48px, 80px as width grows. Pill labels stay uppercase and pills keep their 58px height on desktop; on small screens allow the header pills to shrink but keep tap targets at least 44px tall. The floating renders keep their loop timings at every width; only their size and anchoring change. Test at 390 by 844 and 1920 by 1000: no horizontal scrollbar at either, wordmark never clipped on the left, cards never overlap the section eyebrow.

## §10 What does not exist
Do not invent any of the following; the reference homepage has none of them: pricing table, testimonials, client logo strip, blog or news section, newsletter form, contact form, map, cookie banner, chat widget (the chat pill is only a link), video background, canvas or WebGL scene, marquee strip on the homepage, breadcrumbs, or pagination. There are exactly six project cards, four services, and one closing invitation. The menu panel contains four links and social circles, nothing more. Placeholder captions must remain visible in the replica; do not replace them with decorative gradients alone, because the captions are how a reviewer knows the artwork is intentionally fictional.

## §11 Build order
1. Static shell: pale background, fixed header, hero with wordmark and tagline, work grid with six placeholder cards, services, closing section, footer. Verify section heights and type sizes at 1920 by 1000 before adding motion.
2. Ambient loops: gradient words at 5000ms, hero float at 5000ms, closing and footer floats at 6000ms, all linear infinite.
3. Hover system: pill scale and sliding arrows at 500ms, rising disc at 400ms, card scale at 300ms, social circles at 200ms.
4. Menu panel open and close, skip link, smooth scroll for "Go up", and the scroll reveals with the approximated values clearly commented.
5. Reduced-motion global rule, selection colours, responsive pass at 390px, and a final fictionalisation sweep.

Free alternatives: plain CSS transitions and keyframes cover every measured row; the Web Animations API or any free tween library can drive the approximated reveals. No paid library, font, or image service is required. If a utility CSS framework is used, the rendered pixel values must still match this specification; class names are not part of the deliverable.

## §12 Verify
- Load the page and watch the tagline gradient complete a full cycle in 5000ms; hero render bobs 16px over 5000ms; closing render and footer artwork bob over 6000ms, the footer travelling 32px.
- Hover a header pill: it scales to 1.10 over 500ms, the arrow slides out and its twin slides in over 500ms with a slight overshoot, and the hover disc rises over 400ms.
- Hover a project card: scale reaches 1.02 over 300ms with the spring overshoot, and nothing else moves.
- Hover a social circle: background shifts #1E232C to #434F65 and scale reaches 1.10 over 200ms.
- Open and close the menu; tab to the skip link and confirm it appears at the top-left.
- Scroll the full page: eyebrows and sections reveal once, smoothly, with no element left at opacity 0.
- Emulate prefers-reduced-motion: all loops and transitions collapse to instant state changes and the page stays readable.
- Resize to 390 by 844: no horizontal overflow, hero 40vh, cards stacked, headings stepped down.
- Search the finished file for any real studio name, real client name, real link, or price; there must be none. Every outbound address is a fictional example address and every artwork box carries its placeholder caption.
