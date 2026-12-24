---
title: Vesperine — Five Tales in Silver
sourceUrl: https://indigo-laboratory.it/
siteType: Fashion & Beauty
author: agot
tags: jewellery, editorial storytelling, scroll chapters, silver craft, sound motif
---

# Vesperine — Five Tales in Silver

## Role

You are a senior front-end developer and interaction designer building a long, cinematic, single-page brand site for a one-maker silver jewellery atelier. You treat every millisecond, easing curve, hex value, breakpoint, and chapter order in this specification as a requirement, not as decoration, and you never add a product, claim, price, or section that the specification does not describe.

## Goal

Build one very long homepage for Vesperine, a fictional atelier where a single maker hand-forges and lost-wax casts sterling silver jewellery. The page is organised as five numbered tales, each tale built from the same repeating chapter anatomy: a full-height cover, a tale head with a giant split headline, a lookbook pairing, a featured product overview with material notes, a story and crafting editorial block, a sound block with a play control and an equaliser-like bar motif, a six-piece collection rail, and an outro invitation.

All brand names, people, tale names, product names, places, and copy in this specification are fictional placeholders invented for this build. Every photograph and moving image is a labelled placeholder box or a hand-drawn inline SVG; do not hotlink, embed, or reproduce any real photograph, logo, film, or artwork. No price appears anywhere on the page; pieces are introduced by name and material only, with a request-information route instead of a checkout.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step and no network request of any kind; any animation library you use must be inlined or replaced by the free alternatives named in the motion table.
- Fictional identity only. The brand is Vesperine and the maker is Mara. Never write any real company, product, publication, city, customer, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image or film area is a labelled box with a dashed inner border and a short caption such as "Placeholder: ring on stone" or "Placeholder: hero film, hands at the bench". Nothing loads or imitates a real media file, and the hero film area is an animated gradient-and-grain placeholder, never an actual video element pointing at a file.
- Icons are inline SVG drawn by hand: a ring mark, sound arcs, arrows, a play triangle, and simple geometric marks. No icon font and no icon library.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Sound is a visual motif only. The play controls toggle an animated bar motif and a progress bar with a timer; the page never loads, synthesises, or plays real audio.
- Accessibility is part of the design: a skip link, visible focus rings in the violet accent, aria-expanded on menu buttons, aria-labels on icon-only controls, alt text on every placeholder figure, keyboard-operable chapter navigation, and a prefers-reduced-motion block that stills every reveal, parallax, and loop.
- Forms are inert demonstrations. Contact routes are links, not a working form; nothing on the page sends data anywhere.
- Keep the page honest about scope: no shop grid with prices, no cart, no checkout, no account area, and no product detail page. Those destinations exist only as links pointing at inert fragment identifiers.

## Honest caveats

This specification was reconstructed from served HTML, CSS, and JavaScript plus a headless rendered-motion capture, without a live visual browser session. Layout proportions, chapter order, copy structure, palette, type scale, and breakpoints come from the served code. Motion values are labelled by source in section 8A: rendered capture first, then CSS measurement, then JavaScript literals. Mobile behaviour is partly derived from media queries and a narrow-viewport pass that reported no horizontal overflow and a 50px hero heading at 390px wide; fine mobile spacing is therefore specified as a faithful interpretation, not as a pixel-verified measurement.

# Replica Specification

## §1 Palette and type

Define these custom properties on the root element and use them everywhere; never hard-code a near-miss colour in a component.

- Paper background: #f4f3eb, the warm bone colour that carries almost the whole page.
- Ink: #030303, used for text, hairlines, and the dark splash and footer fields. Its alpha steps are #030303b3 at seventy percent, #03030380 at fifty percent, and #0303034d at thirty percent, used for secondary text, placeholder captions, and soft shadows.
- White: #ffffff, with #ffffff4d at thirty percent for text and hairlines on dark fields.
- Muted periwinkle grey: #b1b3c3, the quiet secondary surface used behind some lookbook and collection areas.
- Violet accent: #6a15ff, with #6a15ff4d at thirty percent, reserved for focus rings, the active chapter marker, the sound motif, and small interactive highlights. It is an accent, never a background wash.
- Signal colours, used only inside tiny status dots and form-message placeholders: error #f7323f, success #6ae66f, warning #feee38. They never colour a heading, a button, or a section.

Typography uses three voices. The display and body voice is a humanist grotesque in the spirit of a free grotesque such as Hanken Grotesk, falling back to Arial and then sans-serif; do not load a font file. The mosaic voice is a decorative, slightly irregular display face used only for oversized tale words and the closing statement, falling back to system-ui. The mono voice is a typewriter mono in the spirit of IBM Plex Mono, falling back to monospace, used for chapter labels, material notes, and footer links, always uppercase with letter-spacing between 0.08em and 0.14em.

The type scale is fluid. Body text sits at clamp(16px, 1.111vw, 19.111px) with line-height 1.45. Small text is clamp(14px, 0.972vw, 16.722px). Lead paragraphs are clamp(18px, 1.25vw, 21.5px). Sub-headings are clamp(30px, 2.083vw, 35.833px). Chapter headings are clamp(50px, 3.472vw, 59.722px) with line-height 1.02. Giant tale words reach clamp(100px, 6.944vw, 119.444px), and the single largest cover word reaches clamp(240px, 16.667vw, 286.667px) with line-height 0.9, uppercase, tightly tracked. The hero heading is 50px on a 390px phone and grows with the chapter scale on wider screens.

The grid uses a maximum width of 1920px, side margins of 16px on phones, 20px on small tablets, and clamp(24px, 1.667vw, 28.667px) on desktop, with a 16px gutter that becomes clamp(16px, 1.111vw, 19.111px) on wide screens. Corners are almost square: a 5px radius is the only rounded value in the system, used on small chips and the scrollbar thumb.

Timing tokens are shared by every component: fast 250ms, default 400ms, mid 500ms, slow 750ms, slowest 1200ms. Easing tokens are ease-in cubic-bezier(0.55, 0.06, 0.68, 0.19), ease-in-out cubic-bezier(0.65, 0.05, 0.36, 1), and ease-out cubic-bezier(0.16, 1, 0.3, 1).

## §2 Splash gate and fixed header

The page opens behind a splash gate that fills the viewport with the ink colour. At its centre sits a thin ring mark, drawn as an inline SVG circle, rotating as a loading motif, with the wordmark beneath it and a sound choice: two pill buttons labelled "Sound on" and "Sound off", plus a small mono note explaining that each tale carries a short sound sketch. Choosing either option dismisses the gate with the fade described in section 8A and reveals the hero; the choice only sets whether the sound motifs start in a playing visual state, because no real audio exists.

Above everything sits a fixed header with three zones. On the left, a text link "The maker". In the centre, the ring mark and wordmark, which shrink and fade as the visitor scrolls into the tales, driven by the header-centre transition in section 8A. On the right, a "Contact" link and a sound toggle button whose label collapses to an icon once the page is scrolled. The header background is transparent over the hero and gains the paper colour with a hairline bottom border after the first viewport. A chapter progress rail is fixed to the right edge on desktop: five small mono labels, one per tale, with a thin fill bar whose scaleX tracks progress through the current tale; on phones the rail collapses to a single current-chapter label under the header. A custom scrollbar thumb, 4px wide in ink at fifty percent, sits at the extreme right edge and widens with full opacity while scrolling or hovering, per section 8A.

## §3 Hero and intro chapter

The hero fills the viewport. Its background is the animated film placeholder: layered radial gradients in ink, periwinkle grey, and a whisper of violet, slowly drifting, with a fine grain overlay and the caption "Placeholder: hero film, hands at the bench" in a corner. Over it, a mono index line reads "[Intro]" beside a short list of the five tale names, each name a link that smooth-scrolls to its chapter. The headline "THE UNHEARD ECHO" stands in the chapter heading scale, uppercase, split into lines that rise from clipped masks on load. Beneath it, a lead paragraph of two or three sentences introduces the atelier: before the gesture there is a sound, before the form an echo, and five tales follow matter, time, and intimacy. A second short line invites the visitor to listen to the silence that still resonates. At the bottom centre, a scroll indicator shows a thin vertical track with a fill segment travelling from top to bottom on a loop, beside the mono word "Scroll".

The intro chapter that follows is quieter: paper background, a two-column editorial layout with a tall portrait placeholder of the maker at the bench on one side and, on the other, three short paragraphs about handcraft, living materials that change over time, and pieces made one at a time. The chapter ends with the five tale names repeated as a large index list, each row a full-width link with its ordinal in mono, such as "[first]" and "[TALE]", and a hairline separator.

## §4 The five tales: shared anatomy

Each tale is a chapter with the same anatomy, in this order, and the build must implement it once as a repeating pattern with per-tale content, not as five hand-built copies.

First, the cover: a full-height field, alternating paper, periwinkle grey, and ink between tales, carrying the tale ordinal and the word "[TALE]" in mono, the tale name as a chapter heading, a one-sentence promise, and a giant mosaic-voice word split across two lines with a hyphen, for example "WANDERING-" over "-CADENCE", repeated once as a ghost outline behind itself. A cover image placeholder occupies roughly half the field and parallaxes gently against the scroll.

Second, the tale head: a manifesto paragraph in lead size, first person, three to five sentences, set in a narrow column, with a side image placeholder that slides in from the right edge.

Third, the lookbook: two image placeholders, one large and one smaller offset below it, sliding in from opposite sides, with a short caption under each naming the piece worn and the setting, such as "Placeholder: ring worn, harbour steps".

Fourth, the featured product overview: the piece name as a sub-heading, a specification list in mono type covering metal, technique, finish, and fit, a "Request info" pill button, and a large product placeholder that a cursor-following label trails on desktop, reading "View piece". The label scales and fades per section 8A and never appears on touch devices.

Fifth, the story and crafting editorial block: two labelled columns, "[STORY]" and "[CRAFTING]", each with a heading and two short paragraphs, beside main and side image placeholders that enter from opposite edges. A full-bleed image band with a slow height reveal may close this block in some tales.

Sixth, the sound block: the heading "The sound within", a poetic line in uppercase naming the tale's sound, a circular play button, and a row of thin vertical bars of varying heights that rise in a staggered wave when the block scrolls into view and keep a gentle idle motion while the visual player is playing. A progress bar under the bars fills over the stated duration of the sketch, and a mono time readout counts up. Pressing play again pauses the bars and the progress where they are.

Seventh, the collection rail: the heading "THE COLLECTION", a "Shop online" text link, and six piece cards in a horizontal rail on desktop that becomes a two-column grid on phones. Each card is a square placeholder, the piece name in mono uppercase, and a "Shop online" micro-link that fades in on hover or focus. Cards lift their imagery placeholder to the hover scale token and the whole card is a link to an inert fragment.

Eighth, the outro: a personal closing paragraph in lead size, then three pill links, "THE MAKER", "SHOP ONLINE", and "LET'S TALK", and a small portrait placeholder captioned with the maker's name.

## §5 Tale content

Tale one, Wandering Cadence, is about freedom and irregular rhythm. Its promise speaks of dancing beyond boundaries and details for people who live by their own rules. The featured piece is the Moonrise Ring: sterling silver, handcrafted and hand-forged, mirror-polished with burnished details, an adjustable open band carrying a hammered crescent on one side and a polished sphere on the other. Its sound line is "A DANCE OF LIGHT AND SHADOW". The collection rail lists Broken Heart Ring, Thinker Ring, Moonrise Orbit, Moonrise Ring, Halo Earrings, and Link Ring, all fictional.

Tale two, Sacred Beat, is about a mark that vibrates on the skin and shimmering surfaces that stretch silence. The featured piece is the Metamorph Ring: sterling silver, lost-wax cast from a deconstructed beetle form, mirror polish, an open fragmented structure that reads as an eye or a void. Its sound line is "THE BEAUTY OF BECOMING". The rail lists Column Ring, Delta Pendant, Lava Ring, Metamorph Ring, Link Ring, and one further fictional piece, Ember Ring, so every rail holds six cards.

Tale three, Forest Murmur, is about a whisper brushing the air and elegance that exists only in details. The featured piece is the Fulcrum Ring: sterling silver, lost-wax cast, mirror polish, an adjustable open band whose flat and inclined ends hold stability and tension in dialogue. Its sound line is "A SHARP SIGN, SUSPENDED BETWEEN STABILITY AND TENSION". The rail lists Dangle Earrings, Layer Ring, Balance Pendant, Petal Earrings, Fulcrum Ring, and Link Ring.

Tale four, City Echo, is about echoes multiplying through neon and concrete in an unnamed night city. The featured piece is the Quarry Ring: sterling silver, lost-wax cast, mirror polish with an oxidised finish, a marked surface speaking of erosion, one side strong and the other crossed by fissures. Its sound line is "EVERY CRACK IS AN ECHO, EVERY MARK A MEMORY". The rail lists Fulcrum Ring, Quarry Ring, Rough Pendant, Link Ring, Raw Ring, and Ember Ring.

Tale five, Deep Current, is about the sea holding its breath and submerged currents shaping forms that shimmer on skin. The featured piece is the Kelp Ring: sterling silver, lost-wax cast, oxidised surface with polished details, an adjustable open band climbing the finger like seaweed defying gravity. Its sound line is "A BREATH SUSPENDED BENEATH THE WAVES". The rail lists Cage Ear Cuff, Coral Pendant, Kelp Ring, Island Earrings, Link Ring, and Halo Earrings.

Every tale's story and crafting columns must be written fresh in the same voice: the story column explains the image or memory behind the piece, the crafting column explains bench technique, surface, and fit. Do not copy sentences between tales, and keep each column between sixty and one hundred ten words.

## §6 Chapter navigation, gallery overlay, and cursor label

The right-edge chapter rail doubles as navigation: selecting a tale name smooth-scrolls to that chapter over about sixteen hundred milliseconds, and selecting the wordmark returns to the top over about two thousand milliseconds, both with the smooth-scroll easing in section 8A. As chapters pass, the rail label cross-fades and slides vertically, the incoming label rising from below and the outgoing label leaving upward, while the progress fill rescales. A chapters menu, opened from the header on phones, slides up as a full-screen paper panel listing the five tales with ordinals; it closes with the reverse motion and returns focus to its button.

Selecting a collection card or the featured piece opens a gallery overlay: a dark backdrop fades in while a side panel slides from the right, holding a large placeholder, the piece name, its material notes, and previous and next controls. Inside the panel, a one-slide-at-a-time carousel with grab cursor and keyboard arrows moves between the tale's six pieces at a six hundred millisecond slide speed. The overlay content fades and rises with a short delay after the backdrop, per section 8A, and Escape or the close button reverses the sequence.

On desktop, a small circular cursor label follows the pointer over product and gallery areas, offset sixteen pixels from the pointer, flipping to the other side near viewport edges, scaling from 0.7 to 1 as it fades in. A magnetic hover effect applies to primary pill buttons: the button leans toward the pointer by up to eight pixels, twenty-five on the largest calls to action, and springs back over four hundred milliseconds when the pointer leaves.

## §7 Closing statement and footer

After the fifth outro, a closing field in ink carries the mosaic-voice statement "FROM FIVE, EVERYTHING BEGINS." at giant scale, split into lines that rise on scroll, with a single pill link "LET'S TALK" beneath it. The footer follows on paper: three large contact rows labelled "MESSAGE", "EMAIL", and "SOCIAL", each row a full-width link with an arrow that slides on hover, the email row pointing to hello@vesperine.example and the other rows to inert fragments. Below, a link row lists "PRIVACY POLICY", "COOKIE POLICY", and "BACK TO TOP", a small line credits the atelier with the current year, and a mono note states that every piece is made to order at one bench.

## §8A Motion Table

Sources are labelled per row. Rendered capture means the animation was observed starting in a headless browser capture. CSS measured means the value comes from a stylesheet declaration. JavaScript literal means the value comes from a script tween definition; scroll-triggered library tweens do not surface as rendered animation events, so their absence from the capture is expected and is not evidence they do not run. Where the rendered easing differs from the declared easing, both are recorded and the rendered value governs the build.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, splash visible | Ring spinner, transform rotate | 0deg to 360deg, infinite | 2000ms, no delay | linear, declared and rendered | None, splash only | CSS keyframes; no library needed | Static ring, no rotation | Rendered capture, loader motif, excluded from the genuine count |
| 2 | Page load, hero visible | Scroll indicator fill, transform translateY | -100 percent to 100 percent, infinite | 1400ms, no delay | Declared ease-in-out, rendered linear; build linear | None, loops while hero is on screen | CSS keyframes; no library needed | Fill rests at centre, no loop | Rendered capture |
| 3 | Scrolling or hovering the edge | Scrollbar thumb, opacity and width | Opacity 0.5 to 1, width 4px to 8px | 250ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | Follows scroll position | CSS transition; no library needed | Instant change, thumb always visible | Rendered capture, two events |
| 4 | Sound toggle present | Sound icon arcs, transform scale | Scale 1 to 1.3 to 1, infinite | 1200ms, delays 0ms, 400ms, 800ms across three arcs | linear rendered, none declared | None | CSS keyframes; no library needed | Arcs static at scale 1 | Rendered capture, three events |
| 5 | Splash choice made | Sound choice panel, opacity | 1 to 0 as gate dismisses | 400ms, no delay | cubic-bezier(0.65, 0.05, 0.36, 1) | None | CSS transition; free alternative is a Web Animations API fade | Instant dismissal | Rendered capture |
| 6 | Hover or focus | Pill button and its text and icon, background-color | Paper to ink, text inverts | 400ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant colour swap | CSS measured |
| 7 | Hover or focus | Button icon pseudo-elements, width | 0 to full width underline sweep | 400ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Underline appears instantly | CSS measured |
| 8 | Hover or focus | Plain text link, color | Ink to violet accent | 250ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant | CSS measured |
| 9 | Component enter and leave | Fade variants, opacity | 0 to 1 and reverse | 400ms, no delay | ease-in cubic-bezier(0.55, 0.06, 0.68, 0.19), ease-out cubic-bezier(0.16, 1, 0.3, 1), or ease-in-out cubic-bezier(0.65, 0.05, 0.36, 1) by variant | None | CSS transition classes; free alternative is the Web Animations API | No fade, content present | CSS measured |
| 10 | Chapters menu open and close | Menu panel, transform and opacity | translateY(24px) and opacity 0 to rest, reverse on close | 400ms, no delay | cubic-bezier(0.65, 0.05, 0.36, 1) | Locks background scroll while open | CSS transition | Panel appears instantly | CSS measured |
| 11 | Chapter change while scrolling | Chapter label, transform | Incoming from translateY(100 percent), outgoing to translateY(-100 percent) | 400ms, no delay | cubic-bezier(0.65, 0.05, 0.36, 1) | Driven by chapter intersection | CSS transition | Label swaps instantly | CSS measured |
| 12 | Scroll past first viewport | Header centre, row-gap and transform; logo wrap, max-height, opacity, transform; sound button label, max-width and opacity | Expanded to compact header | 400ms, no delay | cubic-bezier(0.65, 0.05, 0.36, 1) | Triggered once per direction change | CSS transition | Header state swaps instantly | CSS measured |
| 13 | Visual player playing | Sound progress bar, width | Current width to next width step | 500ms per step, no delay | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Bar jumps without easing, time readout still updates | CSS measured |
| 14 | Hover or focus on collection card | Card imagery placeholder, transform | Scale 1 to 1.05 | 750ms, no delay | cubic-bezier(0.55, 0.06, 0.68, 0.19) | None | CSS transition | No scale | CSS measured |
| 15 | Hover or focus on collection card | Shop micro-link, opacity | 0 to 1 | 250ms, no delay | cubic-bezier(0.55, 0.06, 0.68, 0.19) | None | CSS transition, always visible on touch | Link always visible | CSS measured |
| 16 | Overlay slide change | Gallery navigation label, opacity | 0 to 1 | 300ms, no delay | ease | None | CSS transition | Instant | CSS measured |
| 17 | Splash dismissal | Hero index items, transform translateY with per-item delay | Each item exits to 100 percent, resets to -100 percent, returns to 0 | 400ms out and 400ms in, delay 200ms times item index | power2.in then power2.out | None, load sequence | GSAP timeline; free alternative is the Web Animations API with per-item delay | Items simply present | JavaScript literal |
| 18 | Splash dismissal | Hero reveal timeline, transform and colour | Headline and index settle from offset, header colour shifts to ink | 1000ms default, colour step 300ms at 900ms into the timeline | expo.out, colour power2.inOut | None, load sequence | GSAP timeline; free alternative is the Web Animations API | Final state immediately | JavaScript literal |
| 19 | Scroll, element top reaches 85 percent of viewport | Split lines of headings and paragraphs, transform translateY | 100 percent to 0 inside clipped line masks, once | 700ms, stagger 100ms per line | expo.out | Scroll-triggered, plays once | GSAP with SplitText and ScrollTrigger; free alternative is manual line wrapping plus IntersectionObserver and the Web Animations API | Lines present, no rise | JavaScript literal |
| 20 | Scroll, trigger top at 85 percent | Paired editorial images, transform translateX, plus caption opacity | Left image from x offset, right image from negative offset, caption fades at 200ms | 800ms images, 500ms caption | power3.out images, power2.out caption | Scroll-triggered, plays once | GSAP ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Images present | JavaScript literal |
| 21 | Scroll through cover | Cover list, transform translateY | 0 to -25vh scrubbed | 1500ms nominal, scrubbed to scroll | power2.out | Scrubbed parallax | GSAP ScrollTrigger scrub; free alternative is a scroll listener with requestAnimationFrame | No parallax | JavaScript literal |
| 22 | Scroll, image top at 85 percent | Lookbook and editorial images, transform translateX | 100 percent or 102 percent to 0 | 1000ms, no delay | expo.out | Scroll-triggered | GSAP ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Images present | JavaScript literal |
| 23 | Scroll, block top at centre | Full-bleed band, height | 100svh collapse reveal to natural height | 1200ms, no delay | power3.out | Scroll-triggered | GSAP ScrollTrigger; free alternative is a clip-path transition | Band at natural height | JavaScript literal |
| 24 | Scroll, block bottom at viewport bottom | Sound block tags, opacity and transform translateY | Opacity 0 and y 20px to rest | 400ms, stagger 100ms from the end | power3.out | Scroll-triggered, once | GSAP ScrollTrigger; free alternative is IntersectionObserver with staggered CSS transitions | Tags present | JavaScript literal |
| 25 | Scroll, player top at 85 percent | Equaliser bars, height | Height 5px to natural bar heights, then cleared | 700ms, stagger 40ms from the start | power3.out | Scroll-triggered, once | GSAP ScrollTrigger; free alternative is staggered CSS keyframes | Bars at natural height | JavaScript literal |
| 26 | Chapter change | Chapter progress fill, transform scaleX | Previous fraction to chapter fraction of five | 400ms, no delay | power2.inOut | Driven by chapter intersection and rail hover | GSAP tween; free alternative is a CSS transform transition | Fill jumps to fraction | JavaScript literal |
| 27 | Pointer over product area | Cursor label, opacity and scale, with edge flip of xPercent and yPercent | Scale 0.7 and opacity 0 to scale 1 and opacity 1; flip steps 400ms | 400ms in, 300ms out | power3.out in, power2.in out | None, pointer only | GSAP quickTo style tween; free alternative is requestAnimationFrame lerp | Label never appears | JavaScript literal |
| 28 | Gallery overlay open and close | Backdrop opacity and side panel transform translateX | Backdrop 0 to 1, panel 100 percent to 0, reverse on close | 700ms, no delay | power3.out | Locks background scroll | GSAP timeline; free alternative is CSS transitions | Panel appears instantly | JavaScript literal |
| 29 | Gallery overlay opened | Overlay inner content, opacity and transform translateY | Opacity 0 and y 10px to rest | 500ms, delay 150ms, backdrop fade 300ms | expo.out content, power2.out backdrop | None | GSAP tween; free alternative is CSS transitions with delay | Content present | JavaScript literal |
| 30 | Gallery carousel navigation | Slide track, transform translateX | One slide width per step | 600ms slide speed, no delay | Carousel default ease | None, grab cursor and keyboard enabled | Swiper; free alternative is a scroll-snap rail with buttons | Instant slide change | JavaScript literal |
| 31 | Pointer over primary button | Magnetic button, transform translate | Toward pointer up to 8px, 25px on large calls to action, back to 0 on leave | 400ms follow and return, 300ms leave debounce | power3.out | None | GSAP tween; free alternative is requestAnimationFrame lerp | No lean | JavaScript literal |
| 32 | Pointer over hero or cover | Layered parallax elements, transform translate | Offset by pointer fraction times per-layer depth | 400ms follow, 600ms return | power3.out | None, disabled on touch | GSAP tween; free alternative is requestAnimationFrame lerp | Layers static | JavaScript literal |
| 33 | Chapter link selected | Page scroll position | Current position to chapter top; wordmark to top | 1600ms to chapter, 2000ms to top, 600ms for scrollbar drag jumps, 1200ms for logo return | Smooth-scroll library easing, duration based | Animated scroll, wheel multiplier 0.6, touch multiplier 0.6 | Lenis with duration 1000ms base; free alternative is native smooth scrolling with scroll-behavior | Instant jump to target | JavaScript literal |
| 34 | Scroll, outro top at centre | Outro image, transform translateX | 100 percent to 0 | 1000ms, no delay | expo.out | Scroll-triggered | GSAP ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Image present | JavaScript literal |
| 35 | Hover over collection piece in WebGL-style gallery | Piece placeholder scale and heading opacity | Scale to hover factor over 500ms, headings fade to 0 over 400ms, fullscreen expansion 1000ms | 400ms to 1000ms by step | power2.out headings, expo.inOut expansion | None | GSAP tween over a canvas plane; free alternative is a CSS transform on the placeholder | No scale, headings stay | JavaScript literal, canvas layer replaced by placeholder in this build |

Two honest notes on this table. First, the rendered capture contained eight animation events, of which the splash ring spinner is a loader motif and is excluded from the genuine count; the remaining seven events, covering the scroll indicator, the scrollbar thumb, the three sound arcs, and the splash choice fade, are the rendered evidence. Second, the great majority of this page's motion is library tweening driven by scroll position, which a rendered animation-event capture cannot see; those rows are specified from script literals and must be built as written, not treated as optional decoration.

## Responsive

Breakpoints follow the served media queries. Below 48em, roughly 768px, the page is single column: header zones compress to wordmark, maker link, and menu button; the chapter rail becomes a single current-chapter label; tale covers stack with the giant word above the image placeholder; lookbook pairs stack with the smaller image offset by one gutter; story and crafting columns stack; the collection rail becomes a two-column grid; footer contact rows keep full width with smaller type. The hero heading is 50px at 390px wide and the page must show no horizontal overflow at that width.

From 48em to just below 64em, roughly 768px to 1023px, editorial blocks may use two columns where the content allows, the collection rail shows three cards per row, and the chapter rail remains collapsed. From 64em, roughly 1024px, the full desktop composition applies: fixed chapter rail on the right, paired lookbook offsets, side-by-side story and crafting columns, and the six-card collection rail. From 80em, roughly 1280px, gutters widen; from 90em, roughly 1440px, the fluid type scale reaches its upper clamps and side margins settle at their widest. Hover-only behaviours, including the cursor label, magnetic buttons, and card micro-links, are gated behind a hover-capable, fine-pointer media query and must have visible equivalents on touch. The hero film placeholder uses the phone framing below 64em and the desktop framing at and above it.

## What does not exist

There is no price, no currency amount, and no discount anywhere. There is no cart, checkout, account, wishlist, or order tracking. There is no product detail page, size guide, or stock indicator; pieces are named and described, then routed to a request-information link. There is no blog, journal, press page, or newsletter form. There is no real audio, no audio file, and no volume control beyond the visual sound toggle. There is no map, street address, opening hours, or telephone number. There are no customer reviews, testimonials, ratings, or social follower counts. There is no language switcher and no search. Anything that looks like one of these is a labelled link to an inert fragment identifier.

## Build

Build the page as one HTML document. Structure it as splash gate, header, chapter rail, main with hero, intro, five tale chapters generated from a data array, closing statement, footer, gallery overlay, and cursor label. Drive the five tales from a single content array in script or from repeated semantic markup with identical class structure; either way, the anatomy in section 4 must be identical for every tale. Use CSS custom properties from section 1 for every colour, timing, and easing token. Implement reveals with IntersectionObserver and the Web Animations API if you do not inline a tween library; implement smooth scrolling with a small requestAnimationFrame lerp that honours the durations and multipliers in row 33, and disable it entirely under reduced motion. The gallery overlay traps focus while open and returns focus to the card that opened it.

## Verify

Check the finished page against this list before calling it done. The splash gate dismisses by button and by Escape, and never traps focus. The hero headline lines rise once, the scroll indicator loops, and the five tale links smooth-scroll to the correct chapters. Each tale shows cover, head, lookbook, featured piece, story and crafting, sound block, six-card collection, and outro, in that order, with no copied sentences between tales. The chapter rail label and progress fill track scrolling and rail selection. The sound blocks animate their bars, progress, and readout, and only one plays at a time. The gallery overlay opens, navigates by buttons, keyboard, and grab, and closes by button and Escape with focus returned. Hover states match the durations and easings in section 8A, and the cursor label never appears on touch. At 390px wide there is no horizontal overflow and the hero heading measures about 50px. With reduced motion enabled, no loop, parallax, reveal, or smooth scroll runs, and all content is present. No price, real name, real place, or external request appears anywhere in the document.
