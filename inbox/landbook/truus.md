---
title: Confetti Parade
sourceUrl: https://truus.co
siteType: Agency & Studio
author: agot
tags: advertising agency, draggable work cards, stickers, wiggle hover, logo marquee
---

# Confetti Parade

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Confetti Parade, a fictional advertising agency for the new mainstream. You reproduce layout, rhythm, colour, typography, and motion behaviour with measured precision, while every brand, person, client, project, place, and sentence of copy is invented for this build. Media is never a real photograph of a person and never a real client asset: every image and film is a labelled placeholder box with a short caption describing what belongs there, for example "Placeholder: supermarket shelf film still, bright retail colours, 4:5 crop".

## Goal

Build one long, playful, confident homepage on a warm off-white ground. A visitor lands under a fixed pill navigation and meets an enormous lowercase headline whose words arrive one by one, decorated with rotating sticker badges. A horizontal word band and a manifesto section follow, then four slogan cards, then the centrepiece: a draggable row of fifteen tall work cards, each with a cover that fades to reveal a muted film placeholder, a type tag, and a sticker. After that come a team section with cycling image cards, five service cards with hand-drawn bullet marks, a double counter-scrolling client logo marquee, and a footer with sticker badges, office details, and a chat call to action that opens a modal with a QR-style placeholder. A custom cursor pill follows the pointer over interactive areas, reading "Drag" over the work row and "Click" over cards. The feel is young, loud, and precise underneath: bounce easings, wiggle hovers, elastic entrances, and exact measured timings.

## Rules

- Fictionalise everything. The agency is Confetti Parade. Clients, people, projects, and places are invented names written for this page. No real company, person, city, street, or product name appears anywhere in the build.
- No prices, fees, budgets, or funding figures appear on the page at all. Numbers are plain counts only, such as team size and service counts.
- Contact details are fictional. The only email address is hello@confetti-parade.example and it must never sit at the end of a sentence. There is no telephone number anywhere; the chat call to action opens a modal instead of dialling.
- Every photograph and film is a labelled placeholder box. Never use a portrait of a real person, never hot-link stock imagery, and never leave an empty grey rectangle without its caption.
- Honour the measured values in this specification exactly: durations, delays, staggers, and easing curves are given in milliseconds and cubic-bezier form. Do not substitute vague words such as smooth or snappy for a measured value.
- Respect prefers-reduced-motion in full, as detailed in the motion table. The reference contains no reduced-motion rules, so the fallback in this specification is a requirement you add, not a behaviour you copy.
- States that could not be observed are labelled "not recorded" in the motion table. Build them to the stated values and do not invent extra choreography for them.
- Keep the page self-contained: one HTML document, embedded styles, embedded scripts, a system sans fallback stack plus one italic serif accent, and no build step.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet, are the only colours allowed:

- Off-white: #f0ebe6, page background and light surfaces.
- Black: #000000, primary text, dark cards, footer ground accents.
- Pink primary: #f0befa, hero accents, stickers, active tags.
- Pastel pink: #ffe1f0, soft card tints.
- Orange: #f5693c, sticker and call-to-action accent.
- Light green: #e6fab9, service and team card tint.
- Dark blue: #4b69f0, tag and link accent.
- Blue: #82a0ff, secondary tag accent.
- Green: #2d7864, deep accent for text on light tints.
- Maroon red: #a0325a, rare deep accent.
- Dark grey: #2d2d2d, secondary text.
- White: #ffffff, card surfaces and text on black.

Typography is lowercase-led and oversized. The hero headline is 6em, line-height 0.95, letter-spacing -0.03em, lowercase, centre-aligned, in a heavy grotesque; section headings are 4em, line-height 1.1, letter-spacing -0.02em, lowercase, stepping to 2em on small screens. One italic serif accent voice appears inside headings at inherited size for single emphasised words. Body text is a neutral grotesque at a fluid base size, line-height 1.4. Tags, eyebrows, and metadata are small uppercase labels inside pill outlines. The layout container is fluid between 992px and 1920px with side padding 6.75em at large widths, 2.5em at medium, and 0.75em at small; section padding is 12em vertical at desktop. Corner radius is generous: large cards 1.25em, medium 0.75em, small 0.5em, pills fully rounded. Work cards are 23.75em wide at desktop and 14em on small screens.

## §2 Header, cursor, and overlays

The header is a fixed, full-viewport, pointer-events none layer at z-index 150 holding three pill elements: a Work button top-left, the agency wordmark top-centre, and a chat button top-right. Each pill is black text on off-white with a hairline border, or inverted over dark sections; theme is driven by the section beneath, and colour swaps transition over 200ms ease. On load the three pills drop in with transform 800ms cubic-bezier(0.625, 0.05, 0, 1), delays 0ms, 75ms, and 150ms across work button, wordmark, and chat button; these rendered values were captured directly. A custom cursor pill, z-index 400, opacity 0 at rest, transform translate(-48%, -75%), follows the pointer with lerp smoothing and fades in over 200ms ease when hovering interactive zones, reading "Drag" over the work row, "Click" over work cards, and "to Home" over the wordmark. The Work button opens a full-screen overlay listing three featured projects with large titles and an "All our work" link, plus a close control. The chat button opens a modal headed "Chat with us", with copy in the shape of "Scan the QR code to chat with us via your smartphone", a QR-style placeholder box, and a "Chat via desktop" link. Overlay and modal open choreography beyond the fade values in the motion table was not recorded; build to the stated values only. On touch devices the custom cursor never appears.

## §3 Hero

The hero section is full-viewport height on off-white. The headline is seven words, invented copy in the shape of "We make advertising for the new mainstream", each word wrapped so it can rise and rotate in separately with an elastic ease, centre-aligned, max-width 72em. Two sticker badges, circular rotating text rings with a small icon centre, sit at the headline corners, tilted a few degrees, and wiggle on hover. Under the headline, a subheading in the shape of "We want to be where the people are" and a paragraph explaining that audiences are more scattered and more reachable than ever, and that the agency helps brands become leaders on the channels of the new mainstream. A scroll hint sits at the bottom edge. The hero background may carry a very soft pink radial tint behind the headline; keep it subtle enough that black text stays at full contrast. Word entrance values are in the motion table; if scripting is unavailable the headline simply appears complete.

## §4 Horizontal words and manifesto

Below the hero, a horizontal band of oversized outline words scrolls sideways as the visitor scrolls vertically, scrubbed to scroll position, words in the shape of "mainstream", "audience", "channels", and "culture" repeated. Then a manifesto section headed "An agency built for the future" with an italic serif tail in the shape of "from television to short-video", followed by a paragraph describing a full-spectrum agency working from short-form content to broadcast spots and from creator collaborations to out-of-home spectaculars. Four slogan cards sit in a row, each tilted slightly, with invented slogans in the shape of "fun is a strategy", "mainstream is not a dirty word", "arrogance is old fashioned", and "made to be shared". Cards enter with the bounce transition in the motion table and straighten on hover. A row of client name chips with discipline tags (360, Social, Activation, Design) sits under the manifesto as a quick index; invent fourteen client names and tag each with one discipline.

## §5 Draggable work cards

The centrepiece section is a draggable horizontal row of fifteen work cards. Each card is 23.75em wide, tall portrait ratio, radius 1.25em, black ground, with a cover placeholder image, a type tag pill at the top (360, Social, Activation, or Design), a sticker badge, and below the cover an info block with the client name, project title, and a "View project" link with a hand-drawn circle arrow that draws itself on hover. Invent fifteen projects in this shape: a supermarket carnival campaign, a coffee brand chat stunt, a back-to-school retail film, retail socials, a snack-bar launch, a streaming series activation, a chicken wings stunt, a travel story campaign, supermarket socials, two brand campaigns, streaming socials, a smoothie brand design, fast-food socials, and a ferry activation. Hovering a card fades its cover out over 500ms ease to reveal a muted looping film placeholder beneath, with a loading spinner ring (rotate 2000ms linear, dash 1500ms linear, delay 250ms) while the film prepares; leaving restores the cover after a 500ms delay. These cover fade values were captured rendered across all fifteen cards. Dragging the row uses inertia with elastic settle; cards tilt slightly with drag velocity. The info items under each card enter with transform 600ms cubic-bezier(0.35, 1.75, 0.6, 1). Keyboard users can tab to each card and scroll the row with arrow keys; the row is also natively scrollable with scroll-snap as a fallback.

## §6 Team

A section headed in the shape of "We are a young, future-proof team of" followed by a large animated count and "digitally native wunderkinder", with a small "not to brag" sticker. The count animates from zero to the invented team size when scrolled into view. Seven team cards sit in a loose grid, each a placeholder image box with a caption describing a studio moment, never a portrait, and each card cycles through three placeholder images on a timer with a cross-fade, staggered so cards do not change in unison. Cards are tilted at small alternating angles with offset positions, and straighten and lift on hover. A remove-and-return interaction lets a card be flicked away and spring back; its exact throw values were not recorded, so build it with the elastic values in the motion table. Under the grid, a hiring line reads in the shape of "Looking for a job? We are not hiring at the moment", updated only by editing copy.

## §7 Services

A section headed "call us if you need:" with five service cards in a row, wrapping on smaller screens. The cards are Brand, Social, Activations, Video production, and With partners, each with a hand-drawn underline stroke that draws in on scroll entry, and a list of offerings with small hand-drawn bullet marks. Brand lists strategy, full-circle creative, art direction, copywriting, editing, motion graphics, and print production. Social lists strategy, creative, short-video shoots, creator campaigns, scheduling support, community management, and social listening. Activations lists strategy, event planning, art direction, and production. Video production lists campaign film, branded content, social content, and marketing materials. With partners lists public relations and journalism, 3D and visual effects, food styling, and photography. Each card has its own tint from the palette: pink, light green, pastel pink, blue tint, and off-white. List items stagger in at 50ms intervals. Hovering a card lifts it and wiggles its title.

## §8 Client logo marquee

A section headed "Proud to have worked with:" followed by two counter-scrolling marquee rows of client logo placeholders, ten per row, each a labelled box with an invented wordmark. Rows use a vertical-translate keyframe adapted to horizontal travel: 30s linear infinite, play-state paused until the section enters the viewport, then running; the second row is flipped so it travels the opposite way and its logos are counter-flipped to stay readable. Hovering a row pauses it. Duplicate lists for a seamless loop and mark duplicates aria-hidden. Logos are black at opacity 0.6, full opacity on hover over 200ms ease.

## §9 Footer

The footer is black with off-white text, decorated with six sticker badges tilted at varied angles. Columns: Office with an invented street address in a fictional city and a "Maps" link; Contact with the email hello@confetti-parade.example mid-sentence, for example "Write to hello@confetti-parade.example any time", a "send us a chat message" action opening the chat modal, and a footnote in the shape of "we are millennials and gen-z: please do not call us"; and credits in the shape of "Design by" an invented name and "code by" an invented name. A giant wordmark spans the footer bottom edge, partially cropped, in the display face at about 18vw, lowercase. Footer stickers wiggle on hover with the stepped wiggle keyframes. No telephone number, no real address, no social icons beyond text links.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page; CSS measured means read from the stylesheet; JS literal means read from script code; not recorded means the state exists but its timing could not be observed, so the stated value is the build requirement. The two house curves are cubic-bezier(0.625, 0.05, 0, 1) for default motion (800ms, fast variant 400ms) and cubic-bezier(0.35, 1.75, 0.6, 1) for bounce motion (800ms, fast variant 600ms); the ease token is 200ms ease. Reduced-motion fallback applies to every row: with prefers-reduced-motion reduce, remove transforms, rotations, wiggle, marquee travel, cursor following, and elastic overshoot, show final states immediately, keep opacity changes at 1ms or none, and make the work row a plain scrollable row.

| # | Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Header pills, transform | translateY(-120%) to 0 | 800 / 0, 75, 150 / 75 | cubic-bezier(0.625, 0.05, 0, 1) | CDP rendered |
| 2 | Page load | Hero headline words, transform and opacity | translateY(60%) rotate(4deg) opacity 0 to none opacity 1 | 800 / 0 / 50 | elastic.out(1, 0.6) | JS literal |
| 3 | Hover | Sticker badges, transform wiggle | rotate(2deg) to rotate(-2deg) stepped loop | 300 / 0 / 0 | steps(2, end) infinite | CSS measured |
| 4 | Hover | Strong wiggle variant, transform | rotate(7deg) to rotate(-7deg) stepped loop | 300 / 0 / 0 | steps(2, end) infinite | CSS measured |
| 5 | Pointer move | Custom cursor pill, opacity and position | opacity 0 to 1, lerp follow | 200 / 0 / 0 | ease | CDP rendered |
| 6 | Scroll | Horizontal word band, transform | translateX(0) to translateX(-30%) scrubbed | scrub 500 smoothing / 0 / 0 | none (linear scrub) | JS literal |
| 7 | Scroll entry | Slogan cards, transform and opacity | translateY(48px) rotate(-3deg) opacity 0 to rest tilt opacity 1 | 600 / 0 / 80 | cubic-bezier(0.35, 1.75, 0.6, 1); opacity 400 cubic-bezier(0.625, 0.05, 0, 1) | CDP rendered |
| 8 | Hover | Work card cover, opacity | 1 to 0 revealing film placeholder | 500 / 0 / 0 | ease | CDP rendered |
| 9 | Pointer leave | Work card cover, opacity | 0 to 1 | 500 / 500 / 0 | ease | CDP rendered |
| 10 | Film loading | Spinner ring, transform and stroke | rotate 0 to 360deg; dash offset loop | 2000 rotate, 1500 dash / 250 / 0 | linear | CDP rendered |
| 11 | Scroll entry | Work card info items, transform and opacity | translateY(24px) opacity 0 to none opacity 1 | 600 / 0 / 60 | cubic-bezier(0.35, 1.75, 0.6, 1) | CDP rendered |
| 12 | Drag | Work row, transform with inertia | pointer follow to elastic settle | 800 settle / 0 / 0 | elastic.out(1.2, 0.5) | JS literal |
| 13 | Hover | View project arrow, stroke draw | dash offset full to 0 | 800 / 0 / 0 | cubic-bezier(0.625, 0.05, 0, 1) | JS literal |
| 14 | Scroll entry | Team count, text content | 0 to invented team size | 1500 / 0 / 0 | power2.inOut | JS literal |
| 15 | Interval | Team card images, opacity cross-fade | opacity 1 to 0 to 1, three frames | 400 / staggered per card / 400 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| 16 | Scroll entry | Service list items, transform and opacity | translateY(16px) opacity 0 to none opacity 1 | 800 / 0 / 50 | cubic-bezier(0.625, 0.05, 0, 1) | JS literal |
| 17 | Scroll entry | Service underline stroke, dash draw | dash offset full to 0 | 1000 / 100 / 0 | power2.inOut | JS literal |
| 18 | Always in view | Logo marquee rows, transform | translateX(0) to translateX(-100%) loop, second row reversed | 30000 / 0 / 0 | linear | CSS measured |
| 19 | Hover | Nav pills and tags, colour | black on off-white to inverted | 200 / 0 / 0 | ease | CDP rendered |
| 20 | Modal open | Chat modal and work overlay, opacity and transform | opacity 0 translateY(24px) to opacity 1 none | 400 / 0 / 0 | cubic-bezier(0.625, 0.05, 0, 1) | not recorded |
| 21 | Scroll entry | Section headings, split lines transform | translateY(110%) to 0 masked | 1000 / 0 / 50 | expo.out | JS literal |
| 22 | Hover | Work card media frame, transform scale | 1 to 1.03 | 250 / 0 / 0 | cubic-bezier(0.425, 1, 0.6, 1) | CSS measured |

Library note: the reference behaviour is consistent with a GSAP-style tween engine with scroll triggering, split-text masking, draggable inertia, a flick carousel, and a smooth-scroll wrapper, plus a QR generator for the chat modal. Build with GSAP plus ScrollTrigger and Draggable if available, or with the free Web Animations API plus IntersectionObserver and a small inertia loop; either route must reproduce the table values exactly. The QR placeholder is a drawn pattern in a labelled box, not a scannable code. Smooth scrolling, if added, must not hijack keyboard scrolling and must disable itself under reduced motion.

## Responsive

Breakpoints measured from the stylesheet: 992px and above is desktop; 991px and below is tablet; 767px and below is large phone; 479px and below is small phone, with hover-capability queries separating fine-pointer hover behaviour from coarse-pointer touch behaviour. At 991px and below container side padding becomes 2.5em, section padding halves, service cards wrap to two per row, and the team grid becomes two columns. At 767px and below the hero headline steps down toward 3.5em, section headings step to 2em, work cards narrow to 14em wide with a 0.25em border treatment, the custom cursor is disabled, and header pills shrink to icon-plus-label. At 479px and below container side padding becomes 0.75em, slogan cards stack, service cards stack full width, and the footer columns stack with the giant wordmark at 22vw. A mobile viewport check at 390 by 844 showed no horizontal overflow and a 40px hero heading; keep overflow-x hidden on the body and test the word band, work row, and marquees for sideways scroll leaks. Touch targets are at least 44px; dragging the work row must still allow vertical page scroll on touch.

## What does not exist

- No pricing table, rate card, or budget selector anywhere.
- No contact form on the homepage; contact is email plus the chat modal.
- No blog, news index, or article list on the homepage.
- No portrait photography or named staff directory; team cards are placeholder scenes.
- No cookie banner, newsletter signup, or search field in the observed homepage.
- No dark-mode toggle; section themes are fixed by design.
- No filter bar on the homepage work row; filtering lives on the work index page.
- No video controls on card films; they are muted, looping, and decorative.
- No telephone number anywhere, by stated preference.

## Build

Build one self-contained HTML document with embedded styles and scripts. Structure: fixed header layer, custom cursor, work overlay, chat modal, main containing hero, horizontal word band, manifesto with slogan cards and client chips, draggable work row, team, services, logo marquee, and footer. Use semantic landmarks, one h1, section headings in order, alt text on every placeholder box describing the intended image, and aria-hidden on duplicated marquee content. Implement the motion table with a tween engine or the Web Animations API, scroll triggers with IntersectionObserver or a scroll-linked library, drag with pointer events and inertia, modal and overlay with focus trapping and escape-to-close, and the team count with a one-shot counter. Card films are labelled placeholder boxes with a loading ring state; if real muted loops are supplied later they must keep the cover fade, delay, and reduced-motion behaviour described above. All copy is invented in the shapes described; do not copy sentences from any real site.

## Verify

- Header pills, hero, word band, manifesto, work row, team, services, logo marquee, and footer appear in that order with no extra sections.
- Every colour on the page matches a section 1 token; no other hex values appear.
- Header drop-in delays, cover fades, wiggle steps, marquee duration, and bounce curves match the motion table when measured in browser tooling.
- With prefers-reduced-motion reduce, marquees and word band are static, stickers do not wiggle, the cursor pill never appears, and no element is left invisible.
- At 390 by 844 there is no horizontal overflow, the work overlay and chat modal open and close, and all touch targets are at least 44px.
- Keyboard only: header pills, overlay links, work cards, service cards, and footer links are reachable with a visible focus ring, and escape closes overlays.
- No real brand, person, client, city, street, price, telephone number, or external image appears; the only email is the fictional example address mid-sentence.
- The page works with scripts disabled: all copy, cards, and footer links remain readable in document order.
