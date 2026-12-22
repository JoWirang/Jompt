---
title: Kestrel Ridge Guiding
sourceUrl: https://www.alpineguides.co.nz
siteType: Business & Services
author: tole
tags: mountain guiding, dark editorial, mega menu, glacier trips, scroll motion
---

# Kestrel Ridge Guiding

## Role

You are a front-end developer and visual designer building a single, self-contained marketing homepage for a fictional mountain-guiding company. Work from this specification alone. Every brand, person, place, trip, price, statistic, and line of copy below is invented for the build; use the fictional content given here rather than substituting real-world names.

## Goal

Build a dark, cinematic, editorial homepage for "Kestrel Ridge Guiding", a fictional guided-mountaineering company based in the invented village of Brannock Vale beneath the fictional Valmere Range. The page should feel like a premium expedition outfitter: near-black surfaces, warm gold accents, huge light-weight condensed headlines, full-bleed mountain imagery, a two-trigger mega-menu navigation, a video hero, a statistics-led introduction, a featured-trips gallery, an interactive region map, a split approach gallery, testimonials with a partner-logo marquee, and a dense contact footer. The visitor journey is: be impressed by scale and heritage, browse trip categories through the mega menu, scan featured trips, explore regions on the map, absorb the guiding philosophy, read social proof, and reach a contact form or footer contact details.

## Rules

- One page only. Do not build trip detail pages, a booking checkout, a member area, or a shop; links that would leave the homepage point to in-page anchors or to fictional `.example` addresses.
- All media are labelled placeholder boxes: a framed box with a short caption such as "Placeholder: glacier rope team at dawn". Do not hotlink photographs, videos, maps, or logos from anywhere. The hero "video" is a placeholder panel with a subtle slow zoom so the layout reads as motion media without any external asset.
- No cookie banner, consent bar, age gate, newsletter pop-up, chat widget, or loading-screen gate. The page is usable immediately.
- No real brand names, real place names, real certification bodies, or real contact details anywhere. Email addresses end in `.example`; the phone number is clearly fictional, for example +00 555 014 2200.
- Colour discipline: use only the seven measured hex values listed in §1. Everything else is described in words (for example "a slightly lifted graphite panel") and derived by opacity over those colours, never by introducing new hex values.
- Type discipline: describe and implement type by character only — a tall, condensed, light-weight grotesque for headlines and a narrower condensed sans for body and labels. Do not name or load any proprietary typeface; a system condensed sans stack is acceptable.
- Motion discipline: use only the durations and easings in the §8A Motion Table. Anything marked "not recorded" must either be omitted or implemented as an instant state change; never invent a millisecond value.
- Keep every interactive control keyboard reachable, with visible focus states, and respect reduced-motion preferences by disabling the marquee, hero zoom, and reveal transforms.
- The contact form is front-end only: validate name, email, and message locally, then show an inline success or error message. Nothing is transmitted anywhere.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- `#191919` — page background, the deepest near-black.
- `#1e1e1e` — carbon panel surface, one step above the background.
- `#343435` — graphite: nav pills, borders, faint dividing lines, hover fills.
- `#f2f2f3` — off-white primary text and light button fills.
- `#dad9d9` — cloud: secondary light fill for main buttons before hover.
- `#fcb124` — warm gold accent: eyebrows, offset button shadows, the gold panel of the page-wipe motif, focus emphasis.
- `#888` — ash grey: muted links, captions, secondary labels.

Do not add further hex values. Scrims over imagery are the near-black at partial opacity; hairlines are graphite; disabled states are ash at reduced opacity.

Type character: headlines use a tall condensed grotesque at very light weight (around 200–300) with tight, slightly negative letter-spacing and sentence-case or title-case setting; the largest headline is enormous relative to the viewport. Eyebrows are tiny uppercase labels with wide tracking, often gold. Body copy is a condensed sans at a generous size with comfortable line-height, light weight, off-white on dark. Buttons and nav labels are small uppercase condensed text with modest tracking. Measured scale anchors: hero headline about 7rem on desktop stepping down through 6rem, 5rem, and 3rem at narrower widths; section headings about 3rem stepping to 2rem and 1.8rem; body text about 1.4rem stepping to 1.3rem; small paragraph text about 1rem to 0.9rem; eyebrow and button text about 0.7rem to 0.9rem. Heading letter-spacing is strongly negative on desktop (about -0.2rem) and relaxes to about -0.05rem on small screens; eyebrow tracking is wide. Corner radius is small and consistent: about 7px on desktop, 5px on small screens, applied to buttons, cards, nav pills, and image frames. Section vertical padding is generous, about 7rem on desktop, 5rem at tablet width, 3rem on phones; horizontal page padding is about 1rem, tightening to 0.5rem on phones.

## §2 Page frame and page-wipe motif

The page sits on the near-black background with a slim outer wrapper gutter. A decorative two-panel page-wipe motif exists in the design language: one gold panel and one dark panel that would sweep across on page transitions. On this single page, render it only as a brief, non-blocking entrance accent if at all; it must never cover content for more than a moment, never trap clicks, and its timing is not recorded, so the safest faithful choice is to omit the sweep and keep the gold/dark pairing as a static design accent in section dividers. A curtain-reveal treatment is used on selected imagery: images are uncovered by a panel sliding away as they enter the viewport; where exact timing is not recorded, tie the reveal to the recorded 900ms transform easing in §8A or show the image statically under reduced motion.

## §3 Header navigation

A fixed top bar, transparent over the hero, in three zones. Left: two pill-shaped nav triggers labelled "Explore with the experts" and "Prepare", set in graphite pills with off-white uppercase text. Centre: the fictional wordmark "Kestrel Ridge" with a simple geometric ridge-line logomark drawn as inline shapes, centred absolutely. Right: a main contact button, cloud-filled with dark text, labelled "Contact us". On hover, nav pills invert to off-white fill with graphite text; the contact button brightens to off-white and gains a hard offset gold shadow (about 3px by 3px, no blur), the signature hover treatment repeated across the site. All of these colour and shadow changes use the recorded 300ms ease transition.

Each left trigger opens a full-width mega menu panel beneath the bar. "Explore with the experts" reveals seven category columns or rows: "Glacier adventures", "Mountain hiking", "Learn the ropes", "Private guiding and bespoke trips", "Guided ascents", "Ski the high range", and "International courses and expeditions". Choosing a category swaps the panel content to a list of named trips in that category, with a "Back" control and an "All options" entry; trip entries are plain text rows with a small arrow, highlighting to a graphite fill on hover. Invent three to eight fictional trip names per category, for example "Brannock Glacier Heli-Hike", "Sable Icefall Climbing Day", "Mount Corvath Guided Ascent", "Valmere Skills Course", and "Three Cols Ski Traverse". "Prepare" reveals a simpler list: "About", "Our team", "FAQ", "Gear guide", "Gift vouchers", "Terms and conditions", "Cancellation policy", "Live mountain webcam", and "Member login". Only one mega panel is open at a time; opening one closes the other; Escape closes both and returns focus to the trigger. Panel open and close uses the recorded 300ms ease for opacity and transform, with the panel content items staggering in — the per-item stagger interval itself is not recorded, so keep any stagger subtle and derived from the same 300ms transition, or omit staggering entirely.

On mobile the bar collapses to logomark left and a single menu button right. Tapping it opens a full-screen overlay menu: the two triggers become large rows, drilling into category lists and then trip lists, each level with a "Back" row, mirroring the desktop hierarchy. A contact button sits at the foot of the overlay. The overlay must be scrollable, trap focus while open, and close with an obvious control.

## §4 Contact overlay and form

The "Contact us" button opens a contact overlay panel rather than navigating away. The panel presents a short fictional company summary ("Kestrel Ridge Guiding is the Valmere Range's longest-running mountain guiding company, leading journeys from Brannock Vale since 1971. Our certified guides deliver safe, unforgettable mountain experiences, from skills courses and glacier travel to ascents and ski touring."), a fictional address ("14 Tarnwick Road, Brannock Vale, Valmere"), and a form with Name, Email address, and Message fields plus a Submit button. The submit button uses the cloud fill and the gold offset-shadow hover. On submit, validate locally: empty fields or a malformed email show an inline error line ("Something went wrong — please check the highlighted fields."); a valid submission swaps the form area to a thank-you line ("Thank you — your message has been received."). Below the form, show the fictional email `hello@kestrelridge.example` and phone +00 555 014 2200. The overlay closes via a close control and Escape; its entrance timing is not recorded, so use the recorded 300ms opacity transition or appear instantly.

## §5 Hero

A full-viewport hero. Background: a labelled placeholder panel for looping muted mountain footage ("Placeholder: aerial footage over a crevassed glacier at first light") with a slow, subtle scale drift and a dark scrim so text stays legible; the drift duration is not recorded, so keep it very slow and disable it under reduced motion, or keep the panel static. Foreground, lower-left aligned within the page padding: a gold eyebrow ("Guided mountain journeys since 1971"), then the huge light condensed headline "Expert mountain adventures since 1971", split across lines with tight leading. Beneath it a supporting line: "From glaciers to legendary ascents, our certified guides have been leading mountain journeys for over five decades." A main button ("Explore trips") with the cloud fill and gold offset-shadow hover anchors to the featured-trips section. Headline words reveal with a masked line/word rise on load; the recorded evidence supports transform and opacity transitions at 300ms ease for headline-adjacent elements, while any finer per-word timing is not recorded — implement a simple masked rise using the recorded values or present the headline statically. On mobile, a separate stacked hero variant uses a portrait placeholder image ("Placeholder: guide and guest celebrating on a summit ridge") with the same headline and supporting line beneath or overlaid, sized so the headline remains the dominant element at about 3rem.

## §6 Introduction and statistics

Below the hero, an introduction section on the near-black background. Layout: a two-column grid. One column carries an eyebrow ("Mountains define us"), a large heading ("Your journey starts here"), and two paragraphs of fictional copy explaining unmatched access to the fictional range: twenty-six of the region's twenty-seven peaks over 3,000 metres on the doorstep, professionally guided trips spanning climbing and mountaineering instruction, glacier heli-hikes, and backcountry ski touring, from the highest fictional summit to granite towers in a fictional fiord district. The other column carries layered placeholder imagery: a tall main image ("Placeholder: rope team crossing a snow bridge") with a smaller overlapping image ("Placeholder: guide cutting steps in blue ice") offset over one corner, plus an empty outlined frame as a deliberate graphic device. The images use the curtain-reveal treatment; the recorded 900ms cubic-bezier transform applies to intro imagery.

Beneath, a statistics band of four blocks in a row (two by two on small screens), each with a huge light numeral, a short label, and one supporting sentence, separated by graphite hairlines: "55+ — Years guiding in the Valmere — The region's longest-running mountain guiding company."; "38,000+ — Guests guided safely — Climbers, skiers, and adventurers from all over the world."; "12,000,000+ — Vertical metres climbed — Training, courses, and ascents across glaciers, ridges, and peaks."; "100% — Love and respect for the mountains — Our work begins and ends with deep respect for the range we guide in every day." Numerals may count up when scrolled into view; count-up duration is not recorded, so either show final values immediately or count using a plain, non-decorative approach that ends on the exact figures, and always show final values under reduced motion.

## §7 Featured trips gallery

A section headed by a gold eyebrow ("Trips worth checking out") and a large heading ("Featured trips"). Content is a horizontal gallery of five trip cards. Each card: a tall placeholder image with a dark gradient overlay, the trip name in condensed type over or beneath the image, and a one-sentence description. Fictional cards: "Brannock Glacier Heli-Hike — A spectacular heli-hike exploring the white ice of the region's longest glacier with a professional glacier guide."; "Valmere Skills Course — A seven-day intermediate course teaching modern snow, ice, and rock techniques beneath the high peaks."; "Private Guiding — A tailor-made package for bespoke mountaineering and ski touring across the range."; "Sable Icefall Adventure — Heli-accessed ice climbing on a fractured blue icefall, stepping onto the range's ultimate ice playground."; "Mountain Experience Course — Your first step into mountaineering: learn to live, travel, and camp in the high mountains under expert guidance." Cards enter with a staggered rise as the section scrolls into view, using the recorded 300ms ease transform and opacity transitions; the exact stagger interval is not recorded. On desktop the gallery may overflow horizontally with arrow controls (previous/next round outline buttons) or present as a wide multi-column strip; on mobile it becomes a swipeable/scrollable row with one card mostly in view. Hovering a card lifts its overlay and brightens the image frame; colour and shadow changes use 300ms ease. Card links anchor to the contact overlay or a fictional `.example` address, never to a real site.

## §8 Region map

A section with eyebrow ("Where we guide"), heading ("Where we go in the Valmere"), and a sub-heading ("Explore the map") with the instruction "Tap a region to see trips and details." The centrepiece is a large stylised map panel — a labelled placeholder box ("Placeholder: illustrated map of the Valmere Range with region markers") in graphite and carbon tones with gold marker pins for four fictional regions: "Brannock Vale", "Sable Icefall District", "Corvath Highlands", and "Tarnwick Fiords". Selecting a marker highlights it in gold and swaps an adjacent detail card showing the region name, a two-sentence fictional description, and a short list of two or three fictional trips there. Marker and card state changes use the recorded 300ms ease colour transition; any map pan or zoom behaviour is not recorded and should not be invented — keep the map static. On mobile the detail card stacks beneath the map. Markers are real buttons with text labels for accessibility, not bare dots.

## §9 Approach split gallery

A section with eyebrow ("Our way in the mountains") and heading ("Our approach"). A split gallery: one side a stack or crossfading set of four tall placeholder images ("Placeholder: guide checking a client's harness", "Placeholder: dawn patrol on a ski traverse", "Placeholder: crevasse rescue practice", "Placeholder: summit ridge in evening light"), the other side text. Include a small sound-toggle style control labelled "Sound off / Tap for sound" as a visual motif only — it must not actually play audio; toggling it swaps its label and icon state with the recorded 300ms colour transition. Below or beside, a "Guided by experts" block: a paragraph about guardianship of the range, safety, and technical excellence in every mission, plus a "Meet our team" button with the standard hover treatment. If the gallery auto-advances, its interval is not recorded; prefer manual advance via small arrow buttons, or a crossfade using the recorded 300ms opacity transition triggered by the arrows. Do not invent an autoplay interval.

## §10 Testimonials and logo marquee

A section with eyebrow ("Testimonials") and heading ("Hear from those who've joined us"). Present three fictional testimonial cards with a quote, a fictional guest name, and the fictional trip they joined, for example: "The guides read the mountain like a book. We summited at dawn and I never once felt out of my depth." — Mara Ellison, Corvath Ascent. Cards sit on carbon panels with graphite hairline borders and the standard radius; prev/next round outline arrow buttons (ash border, brightening on hover with 300ms ease) page through further testimonials if more are provided. Beneath, an infinite partner-logo marquee: a horizontal track of eight fictional partner wordmarks rendered as styled text placeholders (for example "Valmere Guides Association", "High Peaks Safety Council", "Tarnwick Conservation Trust", "Summit Quality Award"), greyscale and muted, scrolling continuously in one direction and looping seamlessly. The marquee is the one long recorded animation: 100000ms linear, infinite. Pause it on hover and disable it under reduced motion, showing a static row instead.

## §11 Footer

A dense footer on carbon, separated from the section above by a graphite hairline. Top area: the wordmark and logomark, a one-line fictional summary ("The Valmere's longest-established mountain guiding company."), the fictional address block ("Kestrel Ridge Guiding, 14 Tarnwick Road, Brannock Vale, Valmere"), and columns of links mirroring the Prepare menu plus "Members login" and "Contact us". Contact column: phone +00 555 014 2200, a messaging line labelled with the same fictional number, email `hello@kestrelridge.example`, and hours copy: "Reservations and enquiries, 8:30am to 5:00pm, 7 days." A small embedded-map placeholder box ("Placeholder: map of Brannock Vale village") may sit in the footer; it is a static labelled box, never a real embedded map. Bottom legal row: "© 2026 Kestrel Ridge Guiding. All rights reserved", a "Privacy and cookies policy" link (anchor only; no banner exists), and a credit line "Website by Tarnwick Studio". Legal-row hover states use a recorded 240ms ease box-shadow transition on small screens and 300ms colour transitions elsewhere. Social icons are simple drawn shapes in round outline buttons with the standard hover brightening.

## §8A Motion Table

Trust order applied: rendered capture evidence first, then measured stylesheet values, then script literals. Script literals on the page recorded no animation durations, easings, delays, or staggers, so nothing below comes from script. Excluded from genuine counts as artifacts: a third-party widget spinner (1000ms) and skeleton loaders (1500ms alternate), zero-duration visibility toggles on the mega-menu panels, and one zero-duration box-shadow no-op. Repeated hover-triggered transitions during capture inflate raw counts; the table lists distinct behaviours, not raw event totals.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / theme settle | Page body | Background colour transition | 450ms | ease |
| Continuous | Partner logo marquee track | Horizontal loop, infinite | 100000ms | linear |
| Hover | Nav pills, main buttons, option rows | Colour and background-colour swap | 300ms | ease |
| Hover | Main and submit buttons | Hard offset gold box-shadow appears | 300ms | ease |
| Hover | Option rows and links (some states) | Colour and background-colour swap | 400ms | ease |
| Mega menu open/close | Menu panels and their items | Opacity and transform reveal | 300ms | ease |
| Scroll into view | Featured trip cards | Staggered rise (transform and opacity) | 300ms | ease |
| Scroll into view | Headline words and lines | Masked rise (transform and opacity) | 300ms | ease |
| Scroll into view | Introduction imagery | Transform reveal | 900ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover (small screens) | Footer legal links | Box-shadow change | 240ms | ease |
| Hover | Round arrow and social buttons | Box-shadow and background-colour change | 300ms | ease |
| Hero background | Placeholder footage panel | Slow zoom drift | not recorded | not recorded |
| Scroll into view | Statistic numerals | Count-up | not recorded | not recorded |
| Gallery advance | Approach split gallery | Crossfade interval | not recorded | not recorded |
| Page transition | Gold/dark page-wipe panels | Sweep across viewport | not recorded | not recorded |
| Contact overlay open | Overlay panel | Entrance | not recorded | not recorded |
| Map interaction | Region markers and detail card | Pan or zoom | not recorded | not recorded |

Measured stylesheet transitions agree with the rendered evidence: colour, background-colour, and box-shadow transitions at 300ms and 400ms with default ease, a 100ms background/colour transition on small slider dots, and a single spinner keyframe that is a loading artifact and excluded. No other keyframe animations were measured in the homepage stylesheet.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px, and 479px maximum widths, with type and spacing variables stepping down at each. Desktop capture at 1440 by 900 and mobile capture at 390 by 844 both rendered the full page, so desktop and mobile behaviour below is evidence-based; tablet behaviour between those widths is breakpoint-inferred from the 991px variable step and is labelled as such.

- Above 991px: full three-zone header with mega menus, 7rem hero headline, two-column introduction, four-across statistics, wide featured gallery, side-by-side map and detail card, split approach gallery.
- At or below 991px (tablet, breakpoint-inferred): hero headline about 6rem, section padding about 5rem, introduction columns narrow and may stack earlier than phones, statistics remain four-across or wrap to two, featured gallery scrolls horizontally. The header keeps its triggers until space forces the mobile pattern; exact collapse width for the header is not recorded, so collapse to the mobile overlay menu whenever the three zones would collide.
- At or below 767px: hero headline about 5rem, section headings about 2rem, radius 5px, section padding about 3rem, horizontal padding about 0.5rem, heading letter-spacing relaxes. Introduction stacks with imagery after text; statistics become two by two.
- At or below 479px (includes the 390px mobile capture): hero headline about 3rem using the stacked mobile hero variant, section headings about 1.8rem, full-screen overlay menu with drill-down levels, featured cards one-mostly-in-view in a scrollable row, map detail card beneath the map, footer columns stack into a single column with the legal row wrapping. Nothing may overflow horizontally; long trip names wrap inside their rows.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No real booking flow, checkout, cart, payment form, or price list; gift vouchers and member login are menu labels only.
- No trip detail pages, blog, news section, or search function.
- No real map embed, real video, real photography, or real partner logos — labelled placeholders and styled text only.
- No chat widget, review-platform widget, social feed embed, or third-party skeleton loaders and spinners.
- No audio playback; the sound toggle is a visual state control only.
- No language switcher, currency switcher, or dark/light theme toggle; the design is dark throughout.
- No newsletter signup form; the only form is the contact overlay form.

## Build

Build one self-contained page with semantic landmarks: header with nav, main with one section per specification block, and footer. Implement the mega menu and mobile overlay as button-driven panels with aria-expanded state, Escape-to-close, and focus return. Implement the contact overlay as a dialog with labelled fields and inline validation messages. Implement the map markers as buttons updating one detail card. Implement the logo marquee as a duplicated track translating linearly over 100000ms, pausing on hover and stopping under reduced motion. Use CSS custom properties for the seven palette colours, the radius steps, and the type scale steps at the three breakpoints. Placeholder media are boxes with a subtle diagonal texture or gradient derived from the palette colours, a centred caption, and the standard radius; each caption describes the intended fictional image. Reveal-on-scroll uses an intersection observer adding a class that runs the recorded 300ms ease transform/opacity transition, and 900ms cubic-bezier(0.22, 1, 0.36, 1) for introduction imagery; content must remain visible if scripting fails, so set initial hidden states from script only. All copy is the fictional copy in this specification; do not add real-world names, statistics, or contact details.

## Verify

- Header block matches the required format exactly, with five tags and the single permitted real URL in the sourceUrl line; every other link or email uses an in-page anchor or a `.example` address.
- Only the seven listed hex values appear in the stylesheet; no proprietary font names appear anywhere.
- At 1440 by 900: three-zone header, both mega menus open and drill down, hero headline dominates, statistics four-across, marquee loops seamlessly.
- At 390 by 844: overlay menu drills through categories to trips and back, mobile hero stacks, statistics two by two, featured gallery scrolls without page-level horizontal overflow, footer stacks.
- Hover states: nav pills invert, main buttons gain the hard gold offset shadow, all within the recorded 300ms ease.
- Motion audit against §8A: marquee 100000ms linear infinite; intro imagery 900ms with the recorded cubic-bezier; no invented durations for hero drift, count-ups, gallery advance, page wipe, overlay entrance, or map movement.
- Keyboard-only pass: every trigger, marker, arrow, and form field reachable with visible focus; Escape closes menus and the contact overlay.
- Reduced-motion pass: marquee static, no hero drift, reveals shown in final state, statistics show final values.
- Form pass: empty submit shows the inline error; valid fictional details show the thank-you message; nothing is transmitted.
- No cookie banner, pop-up, chat widget, external asset request, or real-world brand, place, or contact detail appears anywhere on the page.
