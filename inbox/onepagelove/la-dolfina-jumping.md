---
title: Ostara Meadow Stud — Show Jumping Bloodlines, Events and Rider Craft
sourceUrl: https://www.ladolfinajumping.com/
siteType: Games & Sports
author: agot
tags: equestrian, breeding, show jumping, dark editorial, video hero
---

# Ostara Meadow Stud — Show Jumping Bloodlines, Events and Rider Craft

## Role

You are a senior front-end engineer and motion designer building a single-page, cinematic marketing site for a fictional elite show-jumping breeding programme. You work from this specification alone. Every brand name, person, horse, place, event, product, price, and sentence of copy in this document is invented for the build; use exactly the fictional material given here and do not substitute real-world names, logos, photographs, or text from any existing organisation.

## Goal

Build one long, dark, editorial page that presents a breeding programme, its stallions and mares, a tour and championship event, press coverage, a small line of saddles and bridles, design awards, and a contact footer. The page should feel like a printed luxury annual crossed with a film trailer: full-viewport video, oversized serif display type in cream and gold on deep navy, fine hairline rules, circular rotating badges, horse cards that reveal moving imagery on hover, and detail overlays that open like dossiers. A visitor should be able to scan the whole story in one scroll, open any horse record, watch a film in an overlay player, and reach the contact block without ever leaving the page.

## Rules

- Single page, single scroll. Navigation items smooth-scroll to sections on the same page; they never load another document.
- All media are labelled placeholders: every video, photograph, portrait, product shot, and logo position is a styled box carrying a short text label describing what belongs there. Never hotlink, embed, or imitate real photography or film.
- No currency symbols and no currency codes anywhere. Where a fee or price would normally appear, write the amount in words, for example "stud fee on application" or "priced at one thousand two hundred units, confirmed on enquiry".
- Contact addresses use the reserved example domain and are never the final token of a sentence; always follow an address with further words, for example "write to hello@ostarameadow.example for the current catalogue".
- Motion is specified, not improvised. Implement every row of the motion table in section 8A with its stated duration, delay, stagger, and easing. Where a row is labelled as measured in code but not observed rendering, implement it as written and keep the honest caveat in your delivery notes.
- Respect reduced-motion preferences globally: when the visitor prefers reduced motion, disable parallax, smooth scrolling, rotating badges, autoplay video, and reveal translations, and show all content in its final state immediately.
- Keyboard and focus behaviour are part of the design: every card, button, and overlay close control is reachable by keyboard, overlays trap focus while open, Escape closes them, and focus returns to the element that opened the overlay.
- Do not add sections, claims, statistics, sponsors, or social proof that are not in this specification. The "What does not exist" section is binding.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and to be used exactly:

- Deep navy, primary background: #0a1b2e
- Darker navy, footer and panels: #162638
- Near-black navy, strongest dark: #0d1620
- Cream, primary display text and hairlines: #fbe0b6
- Gold, accent, badges, and interactive highlights: #be7e21
- Warm taupe, secondary text on dark: #c7bcac
- Slate, body copy on light panels: #475768
- Pale parchment, form borders and light section tint: #efe7dc
- White: #ffffff, used for the light jumping and footer areas and for text over video
- Black: #000000, used for overlays and the video player backdrop
- Light grey, card borders and disabled states: #dddddd
- Soft warm highlight, occasional gradient stop: #f3f3f3

Translucent variants measured in code: navy at eighty percent over the fixed navigation, near-black navy at eighty percent for submenu panels, white at fifty percent and twenty-five percent for borders and veils over imagery, taupe at fifty percent for quiet rules, and black at ten percent for scrollbar tracks. A blue multiply veil appears over horse-card video on hover; approximate it with a mid blue at low opacity and label the approximation in code comments, since its exact rendered strength was not isolated.

Typography uses three families. Display headings use an elegant high-contrast serif in the spirit of Marcellus, falling back to a classical serif stack; set display lines in uppercase with tight leading near 1.0 to 1.1 and letter spacing near zero. Body and interface text use a humanist sans in the spirit of Noto Sans Display. A script accent face, in the spirit of Alpine Script, appears sparingly for handwritten-feeling annotations such as a signature-style founder name and small flourishes; never set body copy in it. Measured sizes: navigation items 14px, language pill 10px semibold, buttons 14.5px bold with letter spacing, record titles 12.5px bold uppercase with 0.125em tracking, body copy commonly 16px to 18px, section headings fluid between 32px and 60px using viewport-relative clamps, hero display larger still and fluid. On a 390px-wide phone the rendered hero heading measured 22.5px in capture, so scale display type down aggressively rather than letting it overflow; the captured phone layout showed no horizontal overflow at 390px.

Layout: content caps near 1680px, generous vertical padding, hairline rules, 100px pill buttons, circular badges, square-cornered cards, dark sections alternating with one white section.

## §2 Loader and entry

On first load a full-screen loader covers the page: deep navy background with a subtle noise texture placeholder, a centred emblem placeholder labelled "Ostara Meadow emblem placeholder", the wordmark placeholder beneath it, and a thin progress track whose fill runs a measured progress animation described in the motion table. Behind or within the loader a muted, looping, autoplaying film placeholder labelled "Loader film placeholder: a horse turning in slow motion" may play; it is decorative, carries no audio, and must be removed from the accessibility tree. The loader is an entry artefact, not content: it must dismiss itself once the hero is ready, never block scrolling for more than a few seconds, and never reappear during the session. Under reduced motion, skip the loader film and progress animation and reveal the page immediately. Loader artefacts do not count as genuine motion; the genuine captured motion is the rotating badges.

## §3 Fixed navigation

A fixed navigation bar spans the top of the viewport, translucent deep navy with a strong backdrop blur near 60px, transitioning all properties over 750ms when its state changes. Left: a wordmark placeholder labelled "Ostara Meadow wordmark placeholder". Centre or right: menu items Breeding, Tour and Championship, Equipment, and Contact, each 14px, uppercase, cream, with an underline that scales from zero to full width over 350ms ease-in-out on hover and focus, transform origin at centre. Equipment carries a submenu with Saddles and Bridles; the submenu panel is near-black navy at eighty percent opacity, its items fade and shift in with the slide-in animation described in the motion table, and hovering the parent deepens the panel background over 750ms. Rightmost: a language pill, 10px semibold, bordered in white at fifty percent, 99px radius, minimum width 50px, transitioning over 350ms on hover; it toggles between two language labels but, in this fictional build, switching it only swaps the pill's active state and a small set of heading labels you define, never loading external content. On viewports below 1024px the inline menu is replaced by a fixed menu trigger at top right, 90px by 70px, labelled Menu in the serif face, bold, uppercase, 0.125em tracking, cream; opening it reveals a full-screen overlay menu whose links slide in from 80px to the right while fading, 400ms duration with a 200ms delay, backwards fill, staggered per link. A dim overlay behind menus and dialogs fades opacity and visibility over 500ms. The trigger's two bars rotate into a close cross over 500ms when the menu is open.

## §4 Hero

The hero occupies 92vh with a 600px minimum height on small screens and a full 100vh from 1024px upward. A muted, looping, autoplaying full-bleed film placeholder fills it, labelled "Hero film placeholder: a show jumper clearing an oxer at dawn", with a poster placeholder shown before playback. Two gradient veils darken it: a vertical veil from black at twenty-five percent to black at ten percent, and a diagonal veil from black at fifty percent, so cream type stays legible. The headline reads "Delivering access to exceptional bloodlines" across two lines in the display serif, uppercase, cream, fluid sized. Near the bottom, a scroll cue: a small circular rotating badge placeholder labelled "Scroll for more information" whose ring text rotates continuously, plus a thin arrow that drifts and fades in a loop as specified in the motion table. The hero film pauses when scrolled out of view and never autoplays under reduced motion; in that case the poster placeholder remains with its label visible. No buttons compete with the headline; the scroll cue is the only call to action, and activating it smooth-scrolls to the brand section.

## §5 Brand story

A dark section introduces the programme. Eyebrow: "An exclusive brand", with the word exclusive set in the script accent face. Body copy, written for this build: "Ostara Meadow Stud is a breeding programme founded by the fictional rider and horseman Tomas Vale and the Ostara Meadow team. The programme is dedicated to producing show-jumping horses of uncommon quality, to a small line of rider clothing and tack, and to jumping events held in landmark arenas across the southern plains." Beside the copy, a portrait placeholder labelled "Portrait placeholder: the founder beside a grey mare", a smaller offset photograph placeholder that translates further as the viewport widens, and the founder name "Tomas Vale" set large with the surname in script. A rotating circular badge placeholder labelled "World-class genetics, raised on the southern plains" overlaps the imagery and turns continuously. Parallax: imagery drifts at a slower rate than the scroll, implemented with a scroll-linked transform; the exact parallax rate was not isolated in capture, so choose a gentle rate, keep text static, and record the choice honestly rather than claiming a measured value.

## §6 Breeding

The breeding section opens with the heading "Breeding" and a script annotation, followed by the line "Setting the highest standards for excellence in the industry" and a paragraph explaining that the programme imports proven genetics from leading studbooks and raises foals on open pasture. A highlighted announcement block reads "First auction, Ostara Meadow Stud, twenty twenty-six jumping stud" with a pill button labelled "Request the catalogue". Then two card groups.

Stallions: seven cards in a grid. Each card shows a still placeholder of the horse, the horse's fictional name, and on hover or focus the still fades over 350ms to reveal a muted looping film placeholder of the horse jumping, veiled with the blue multiply tint fading in over 500ms. Fictional stallion names: Aldercrest, Brackenford, Cinder Vale, Dunsmore, Emberline, Fennwick, and Goldharbour. Mares: three cards in the same treatment, named Ostara Cinder Rose, Ostara Belluna, and Ostara Conthara. Every card is a button that opens that horse's record overlay, described in section 9. Card imagery scales slightly on hover in the press variant of this pattern; for horse cards keep the scale at rest and let the film reveal carry the interaction, matching the measured opacity transitions. Below the grids, a paragraph states that the programme is built on exceptional bloodlines sourced internationally, laying foundations for elite jumping horses. All horse names, pedigrees, heights, colours, and fees in this build are invented; fees are written in words or as "on application", never with currency symbols or codes.

## §7 Tour and championship

A dark section headed "Tour and Championship" with the strapline "The most visible jumping event for riders and fans alike". A large film placeholder labelled "Event film placeholder: a championship round under lights" carries a circular play button; activating it opens the overlay video player in section 10. Copy explains, in invented terms, that the final is held in a landmark arena in the fictional capital of the southern plains at the end of November, with hospitality for professionals and fans, easy access for amateur and professional international riders, and a qualifying round at the home grounds in October that earns places in the final. A download pill button labelled "Download the event guide" sits under the copy; in this build it triggers a polite notice that the guide is available on request, rather than downloading a real file. The button background is white at roughly thirteen percent opacity, radius 99px, padding 16px, transitioning over 350ms on hover. Dates are written in words or as month names; do not invent a real venue, sponsor, or governing body.

## §8 Press

A light section headed "Press" presents three editorial cards. Each card: an image placeholder labelled with its invented story, a headline, and a short standfirst. Invented stories: "Mara Ellison and Ines Duarte, young horsewomen at a jumping competition", "The young aristocrat of the triplets: a family steeped in horses", and "Lila Vale, horsewoman, jumping at a home competition". Card images rest at scale 1.1 with transform origin at centre top and settle as the card is hovered, the image and link transitioning over 500ms. Cards are links but, in this single-page build, activating one opens a simple reading overlay with two invented paragraphs, or scrolls to contact if you prefer; whichever you choose, do not link to any real publication. Keep the press grid on white so it contrasts with the dark sections around it.

## §8A Motion Table

Trust order used here: rendered capture first, then measured stylesheet values, then script literals. Rendered capture on the reference page produced seven animation events in the standard load-and-scroll pass: six genuine rotating-badge animations and one loader progress animation, which is excluded as an entry artefact. That thin genuine count is honest: most of this page's motion is script-driven reveal and parallax work that does not surface as browser animation events, so rows below are labelled by source and the script-driven rows must be implemented from their measured literals, not treated as observed rendering. Where capture reported linear easing for an animation whose stylesheet declares a cubic curve, both values are recorded.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, continuous | Rotating circular badges, transform rotate | 0deg to -359deg, looping | 9000ms, delay 0ms, six instances captured | Linear in capture; stylesheet declares the rotation keyframes with a linear utility class | Runs regardless of scroll position | Plain CSS keyframes; no library needed | Stop rotation, show badge static | CDP rendered, 6 events |
| 2 | Page load | Loader progress fill, margins | Margin-left 0 and margin-right 100 percent, through 33.33 percent and 10 percent at midpoint, to margin-left 100 percent and margin-right 0 | 2500ms, infinite while loading | Stylesheet declares cubic-bezier(0.4, 0, 0.2, 1); capture reported linear | None; entry artefact, excluded from genuine count | Plain CSS keyframes | Hide loader immediately | CDP rendered, excluded; CSS declared |
| 3 | Hover and focus | Navigation link underline, transform scaleX | 0 to 1, origin centre | 350ms, delay 0ms | Ease-in-out | None | Plain CSS transition | Instant underline | CSS measured |
| 4 | Hover and focus | Navigation link label, transform and colour | Resting to shifted and brightened | 350ms, delay 0ms | Ease-in-out | None | Plain CSS transition | Instant change | CSS measured |
| 5 | Scroll and state change | Fixed navigation bar, all properties including background and padding | Transparent-leaning to solid translucent navy | 750ms, delay 0ms | Default ease, not otherwise declared | Triggered by scroll position and menu state | Plain CSS transition; scroll listener in vanilla script | Instant state change | CSS measured |
| 6 | Hover | Submenu panel and items, background colour | Translucent navy to near-black navy at eighty percent | 750ms, delay 0ms | Default ease | None | Plain CSS transition | Instant change | CSS measured |
| 7 | Menu open | Overlay menu links, opacity and transform translateX | Opacity 0 and translateX 80px to opacity 1 and translateX 0 | 400ms, delay 200ms, backwards fill, stagger per link in script | Default ease in stylesheet | None; overlay is fixed | CSS keyframes; free alternative is the Web Animations API | Links appear instantly | CSS measured |
| 8 | Menu open and close | Dim overlay, opacity and visibility | Hidden to visible | 500ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 9 | Menu toggle | Trigger bars, transform rotate | Parallel bars to close cross at 45deg | 500ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 10 | Hover and focus | Pill buttons, arrow pseudo-element and background | Arrow marker hidden to visible, background deepening | 350ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 11 | Hover and focus | Language pill, all properties | Resting border and fill to highlighted | 350ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 12 | Hover and focus | Horse card still image, opacity | Opacity 1 to 0, revealing film beneath | 350ms, delay 0ms | Default ease | None | Plain CSS transition; film is a labelled placeholder | Still remains; film does not autoplay | CSS measured |
| 13 | Hover and focus | Horse card film veil, opacity | Opacity 0 to full blue multiply veil | 500ms, delay 0ms | Default ease | None | Plain CSS transition | Veil shown statically on focus only | CSS measured |
| 14 | Hover and focus | Press card image, transform scale and opacity | Scale 1.1 resting toward settled framing | 500ms, delay 0ms | Default ease | None | Plain CSS transition | No scale change | CSS measured |
| 15 | Hover and focus | Press card link, colour and underline | Resting to accent | 500ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 16 | Hover | Event guide download button, background | White at thirteen percent to brighter | 350ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 17 | Hover and focus | Footer social circles, background and colour | Outlined circle to filled | 350ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 18 | Pointer move | Custom cursor dot and outline, opacity and transform | Hidden to visible, following pointer with lag | 300ms, delay 0ms | Ease-in-out | Follows pointer anywhere on page | Vanilla script plus CSS transition; hide entirely on touch | No custom cursor; native pointer only | CSS measured |
| 19 | Pointer hover over labelled targets | Cursor label text, opacity | Opacity 0 to 1 | 3000ms, delay 0ms | Ease | None | Plain CSS transition | Label never appears | CSS measured |
| 20 | Record overlay open and close | Horse record modal, opacity and visibility | Hidden to visible, content scrollable | 500ms, delay 0ms | Default ease | Overlay scrolls internally; page scroll locked | Plain CSS transition plus focus trap in vanilla script | Instant open and close | CSS measured |
| 21 | Video player open and close | Player overlay, opacity | Opacity 0 to 1 over black at ninety percent | 500ms open; active wrapper opacity 350ms with transform 0ms | Default ease; note the active-state declaration is malformed in the reference and browsers may drop part of it, so implement cleanly as opacity 350ms | Fixed overlay; page scroll locked | Plain CSS transition | Instant; film placeholder static with label | CSS measured |
| 22 | Overlay close hover | Close button cross strokes, transform rotate | Resting cross to rotated cross | 500ms, delay 0ms | Default ease | None | Plain CSS transition | Instant | CSS measured |
| 23 | Carousel interaction | Record gallery pagination bullets, all properties | Inactive ring to active filled bullet, 8px circles | 500ms, delay 0ms | Default ease | None | Swiper in the reference; free alternative is a small vanilla carousel or scroll-snap track with buttons | Instant bullet change; no auto-advance | CSS measured |
| 24 | Carousel slide change | Pagination container, opacity | Fading between states | 300ms, delay 0ms | Default ease | None | Swiper or vanilla equivalent | Instant | CSS measured |
| 25 | Carousel bullet dynamics | Dynamic bullets, transform and position | Scaling and shifting along the bullet track | 200ms, delay 0ms | Default ease | None | Swiper or vanilla equivalent | Instant | CSS measured |
| 26 | Scroll into view | Section headings and paragraphs, opacity and translateY reveal | Hidden and offset to settled | Script literals measured at 500ms, 750ms, 1000ms, 1250ms, 1500ms, 1750ms, and 2500ms across the reveal family; assign shorter values to small text and longer to display lines | Script easings measured: power2.out, power3.inOut, power4.inOut, expo.out, and none for scrubbed items | Scroll-triggered, once per element | GSAP with ScrollTrigger in the reference; free alternative is IntersectionObserver plus CSS transitions, or the Web Animations API | Content visible immediately, no offset | JS literals measured, not CDP-observed |
| 27 | Scroll | Parallax imagery, transform translateY | Drifting slower than scroll | Continuous, scrubbed to scroll position; related script durations include 875ms and 375ms for short moves | None, linear scrub | Scroll-linked throughout brand, breeding, and equipment sections | GSAP ScrollTrigger scrub; free alternative is a requestAnimationFrame scroll handler | No parallax | JS literals measured, not CDP-observed |
| 28 | Scroll into view | Card groups, opacity and translateY with stagger | Hidden and offset to settled, item by item | Stagger literals measured at 20ms, 40ms, 80ms per item in one group, 150ms, and 200ms; base durations from row 26 | Power2.out family | Scroll-triggered once | GSAP stagger; free alternative is per-item transition delay | All cards visible at once | JS literals measured, not CDP-observed |
| 29 | Page load | Hero headline lines, opacity and translateY | Hidden and offset to settled, line by line | Within the 750ms to 1500ms script family, small stagger near 40ms to 80ms | Power4.inOut or expo.out family | None; runs after loader dismissal | GSAP timeline; free alternative is CSS keyframes with delays | Headline visible immediately | JS literals measured, not CDP-observed |
| 30 | Smooth scrolling | Whole page scroll position | Native jump to eased glide | Continuous; inertia tuned by the smooth-scroll library | Library default | All wheel and anchor scrolling | Lenis in the reference; free alternative is CSS scroll-behavior smooth for anchors only | Native scrolling, no smoothing | JS library measured in code |
| 31 | Continuous | Scroll cue arrow, opacity and translateY | Opacity 0 at translateY -100px, opacity 1 at rest near seventy percent, fading out at rest | Keyframes measured; duration not isolated in the stylesheet excerpt, so choose 2000ms and label it as chosen, not measured | Default ease | Hero only | Plain CSS keyframes | Static arrow | CSS keyframes measured, duration chosen |
| 32 | Carousel loading | Slide preloader spinner, transform rotate | 0deg to 360deg | 1000ms, infinite | Linear | None | Swiper default; free alternative is a CSS spinner | No spinner; labelled placeholder instead | CSS measured, artefact |


## §9 Horse record overlays

Activating any stallion or mare card opens a full-screen record overlay on white: a close button fixed top right, 55px circle, gold border and cross, rotating its strokes over 500ms on hover; a header with the horse's fictional name in display serif and a one-line strapline such as "A young son of a grand prix star" rewritten in invented terms; a film placeholder labelled "Record film placeholder: the horse jumping a course" with a play control that swaps to the overlay player; a data grid listing born year, colour, height in hands, status, and approvals, all invented, with any fee written in words; two or three paragraphs of invented career notes; and a pedigree table of invented sire and dam lines across three generations. A small gallery with pagination bullets, 8px gold-ringed circles transitioning over 500ms, cycles three labelled still placeholders per horse. The overlay fades over 500ms, locks page scroll, traps focus, closes on Escape or the close button, and returns focus to the card. One record template serves all ten horses with per-horse invented data; do not write ten bespoke layouts.

## §10 Video player overlay

A fixed full-screen player on black at ninety percent opacity, fading in over 500ms, centres a sixteen-by-nine film placeholder labelled with the film's invented title, for example "Championship final film placeholder". A close button matching the record close sits top right. The placeholder includes a large play glyph and a caption line; pressing play toggles a simple progress bar animation and a pause glyph, since no real film exists in this build. Escape and backdrop activation close the player and return focus to the invoking control. Under reduced motion the player opens instantly and the progress bar does not animate unless the visitor explicitly presses play.

## §11 Equipment: saddles and bridles

A dark section headed "Equipment" explains that the programme partners with fictional Italian-trained designers on a custom line of riding clothing and tack combining current European trends with technical materials; keep the claim generic and invented, naming no real designer or brand. Saddles subsection: a large product placeholder labelled "Saddle placeholder: handcrafted jumping saddle in full-grain leather", copy describing each piece as handcrafted from premium materials with attention to environmental sustainability, and a feature list: a locator tile inside the saddle for tracking activity through a companion application, one hundred percent bovine leather, and custom details in steel and glass carrying the stud emblem. A pill button labelled "Consult" scrolls to contact. Bridles subsection: a product placeholder labelled "Bridle placeholder: classic training bridle with wide noseband", copy introducing a classic training bridle with a wide noseband and an efficient mouth closure, and the same Consult button. Layout alternates image and copy sides between the two subsections, with parallax drift on the imagery per motion row 27.

## §12 Awards

A compact dark band headed "Design awards and recognitions" lists three invented honours in a hairline-ruled table: a fictional equestrian design prize for the saddle line, a fictional digital craft award for the event site, and a fictional heritage brand commendation. Each row shows the invented award name, the invented year written as a numeral, and the category. No real awarding body, jury, or ceremony is named. Rows brighten on hover over 350ms, matching the credits transition measured in code.

## §13 Contact and footer

A contact section headed "Contact us for more information" offers a short form: name, email, subject select with Breeding, Events, Equipment, and Press options, message area, and a pill submit button. Form borders use the parchment tint at 2px; fields sit on navy with cream labels. Submitting validates in the browser, then shows a polite confirmation line; nothing is sent anywhere, and the confirmation must say so honestly. Beside the form, direct contact copy reads "Prefer email? Write to hello@ostarameadow.example for breeding enquiries" so the address is never sentence-final. The footer, on the darker navy, repeats the section links, the language pill, circular social buttons labelled with invented network initials in the serif face, 54px circles transitioning over 350ms, a copyright line with an invented year and the fictional stud name, and a design credit line naming a fictional studio. Social buttons are placeholders that announce they are decorative in this build rather than linking out.

## §14 Custom cursor

On fine-pointer devices a custom cursor replaces the native one over interactive areas: a small gold dot and a larger outlined ring, both centred on the pointer, fading and scaling over 300ms ease-in-out, the ring lagging behind the dot. Over horse cards and film placeholders the ring expands and shows an 11px uppercase serif label such as "View record" or "Play film", the label fading in over 3000ms ease as measured, which is slow by design; keep it, but ensure the same information is available to keyboard and touch users through visible card titles. The custom cursor never appears on touch devices, under reduced motion, or when the pointer leaves the window, and the native cursor remains available as a fallback if scripting fails.

## Responsive

Breakpoints measured in the stylesheet: 375px, 411px, 480px, 580px, 600px, 768px, 960px, 1024px, 1256px, 1440px, and 1600px, mostly minimum-width steps. Behaviour to implement: below 768px, single-column stacking, hero at 92vh, card grids one per row, press cards stacked, footer links wrapped; from 768px, two-column card grids and the offset small photograph begins translating; from 1024px, hero at 100vh, inline navigation replaces the menu trigger, three-column grids, larger display type, and the small photograph translates further; from 1256px and 1440px, wider gutters and larger headings; from 1600px, content caps near the 1680px wrapper with centred margins. The captured phone pass at 390px by 844px showed no horizontal overflow and a 22.5px hero heading; reproduce that discipline: fluid type, no fixed-width elements wider than the viewport, overlays fully usable at 390px, and tap targets at least 44px. Mobile behaviour beyond that capture is inferred from the media queries, not observed on a physical device, and should be reported as such.

## What does not exist

- No real organisation, person, horse, venue, publication, designer, sponsor, or awarding body; every name here is invented.
- No shop, cart, checkout, booking system, or payment of any kind; Consult and catalogue buttons only scroll or show a notice.
- No real photography, film, logo, or emblem; every media position is a labelled placeholder.
- No currency symbols, currency codes, or numeric prices; amounts appear in words or as on application.
- No blog, news archive, search, account area, or members section beyond the three press cards.
- No map, directions, or address block beyond the fictional region description.
- No cookie banner, consent wall, chat widget, or newsletter popup in this build.
- No second language version with real translated copy; the language pill only toggles its own state and a few labels.
- No canvas or WebGL scene; motion is CSS, scripted reveals, parallax, and placeholder film only.

## Build

Build as a single self-contained page with semantic landmarks: header navigation, main sections in the order hero, brand, breeding, tour, press, equipment, awards, contact, then footer, plus the record overlay, video player overlay, and mobile menu overlay. Use plain CSS custom properties for the palette and type stacks, CSS transitions and keyframes for every measured stylesheet row, and a small script for menu state, overlays with focus trapping, card activation, carousel bullets, cursor, smooth scrolling, and scroll reveals. If you use an animation library, the reference family is GSAP with ScrollTrigger and a Lenis-style smooth scroller; the free, dependency-light alternative is IntersectionObserver reveals plus CSS transitions and native smooth anchor scrolling, which is preferred for this build unless parity demands otherwise. Placeholder media are styled boxes with centred labels, correct aspect ratios, and alt-equivalent text; film placeholders include a play glyph and duration label written in words. Keep all copy in English, keep every invented name consistent across cards, overlays, and footer, and keep the code free of references to any real brand, domain, or asset path outside the source reference in the document header.

## Verify

- Header check: title, source reference, site type, author, and five tags on one line are present and well formed.
- Length and structure: the specification body contains every numbered section, the motion table with source labels, responsive notes, the does-not-exist list, build notes, and this verify list.
- Sanitisation sweep: no real brand, person, horse, place, or publication names anywhere outside the source reference; no currency symbols or codes; example-domain addresses never end a sentence; no non-English copy beyond the language pill labels.
- Palette check: every colour in section 1 appears as a hex value with a leading hash and is used consistently.
- Motion check: rotating badges run 9000ms linear; navigation underline 350ms ease-in-out; overlay fades 500ms; card film reveal 350ms with veil 500ms; script reveal durations and staggers match the measured literal families; reduced motion disables parallax, rotation, autoplay, and reveals.
- Interaction check: menu opens and closes with focus management, every horse card opens its record, the player opens from the tour film and record films, Escape closes overlays, and the form confirms without sending.
- Responsive check: no horizontal overflow at 390px, hero heading near 22.5px there, inline navigation from 1024px, grids reflow at the measured breakpoints.
- Honesty check: delivery notes state that capture produced six genuine rotating-badge events plus one excluded loader artefact, that script-driven reveals were measured in code rather than observed rendering, that no live browser observation beyond rendered capture was used, and that mobile behaviour is inferred from media queries plus one captured phone pass.
