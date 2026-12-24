---
title: Mossroot Haven — Forest Cabins Where Calm Takes Root
sourceUrl: https://ankrahebergement.ca
siteType: Travel & Hotels
author: agot
tags: forest cabins, nature retreat, slow travel, editorial landing, parallax
---

# Mossroot Haven — Forest Cabins Where Calm Takes Root

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional forest lodging retreat. Work from this specification alone. Every brand name, place name, person, business, address, and sentence of copy in this document is invented for the build; reproduce the invented copy exactly where quoted, and do not substitute real-world names, logos, photographs, or contact details. Media are labelled placeholder boxes with the exact aspect ratios and captions given, never stock-photo URLs and never images of people.

## Goal

Build one long, quiet, scroll-driven page that sells slowness: a full-viewport forest hero, an introduction to the cabins, a cabin showcase with an image counter, an amenities list, a welcome pavilion section, a three-chapter story about slowing down, a grid of nearby attractions, and a closing booking call with a footer. The page should feel like exhaling. Motion is gentle and expensive-feeling: words rise one by one in headings, blocks fade up as they enter, masked photographs drift with a soft parallax, and the header politely hides while scrolling down and returns while scrolling up. Nothing bounces, spins, or flashes. A visitor should understand the offer within five seconds, feel the calm within fifteen, and reach a booking button without ever hunting for it.

## Rules

- One page, semantic landmarks: header, main, six to eight sections, footer. No routing, no account system, no real booking engine; booking buttons link to the contact anchor on the same page.
- All copy is the fictional English copy supplied here. Do not add testimonials, star ratings, prices, discount badges, or urgency timers; none exist in this design.
- Placeholder media only: rounded rectangles with a soft green-grey fill, a centred label naming the intended photograph, and the aspect ratio stated in each section. No external image requests.
- Contact details use the reserved example domain, for instance stay@mossroot-haven.example, and links point to mossroot-haven.example paths. Never invent a telephone number.
- Motion values in the motion table are measured, not decorative guesses. Implement them as written, including delays and stagger steps, and label each row's evidence source in code comments.
- Honour reduced-motion preferences globally: every entrance becomes an instant state change, parallax stops, and the header stays visible.
- Keyboard and screen-reader access are part of the design: visible focus rings in deep green, a skip link, aria labels on icon-only controls, and counters announced politely.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheets and utility classes:

- Deep forest green, primary text and dark surfaces: #2D3C2C
- Moss green, headings and icons on light ground: #3E5038
- Pine green, filled panels and buttons: #3F5F45
- Sage, secondary text and borders: #5C6E56
- Pale lichen, soft section ground and card fill: #DDE0BA
- Lighter lichen tint, hover ground: #E7EAC5
- Warm cream, page ground: #F7F2EC
- Deeper cream, alternate section ground: #F1EBE5
- Near-black ink, body copy on cream: #111111
- Charcoal, footer ground: #1F1F1F
- Mid grey, captions and disabled states: #9CA3AF
- Pure white, header pill and text on green: #FFFFFF
- Error red, form validation only: #DC2626 on #FEF2F2 with a #FECACA border

Use cream as the default page ground, lichen for the amenities band, deep forest for the closing band, and charcoal for the footer. Green text sits on cream or lichen; cream or white text sits on green or charcoal. Never place sage body text on lichen; contrast fails.

Typography: a humanist grotesque in the spirit of a rounded neo-grotesque, weight 500 for display, 400 for body, 600 for labels. Fallback stack: Helvetica, Arial, sans-serif. Display heading: 40px on small screens, 50px from 768px, 70px from 1280px, line-height 1.05, letter-spacing minus 0.01em. Section heading: 32px rising to 48px. Card heading: 20px to 24px. Body: 16px to 18px, line-height 1.6. Eyebrow labels: 12px, uppercase, letter-spacing 0.18em, sage. Buttons: 15px, weight 600. Counters such as a slide position: 13px tabular numerals.

Layout rhythm: content column max-width 1280px, side padding 20px on mobile, 40px from 768px, 64px from 1280px. Section vertical padding 80px mobile, 120px desktop. Corner radius is generous: 18px on buttons and pills, 24px on cards, 32px on large media masks. Shadows are almost absent; depth comes from colour blocking and overlap.

## §2 Header and navigation

A fixed header floats over the hero. Left: the wordmark Mossroot Haven in weight 600, cream over the hero photograph, switching to deep forest once the page scrolls past the hero. Right on desktop: two text links, Welcome Pavilion and Cabins, then a white pill cluster containing a Book button in pine green and a round burger button. On mobile only the wordmark, a compact Book pill, and the burger remain.

The burger opens a full-screen overlay in deep forest green with three large links: Welcome Pavilion, Cabins, Contact, plus a privacy link in small type at the bottom. Overlay links are 40px cream text, staggered in. The burger icon is two horizontal bars that rotate into a cross. The header hides on scroll down beyond 160px and returns on any upward scroll; the measured transition is transform 800ms ease with opacity 500ms ease, recorded live in the browser. Keep the header visible while the overlay is open and while keyboard focus is inside it.

## §3 Hero

Full viewport height, minimum 640px. A masked photograph placeholder fills the frame, labelled Forest clearing at dawn, wide photograph placeholder, with a deep green gradient overlay darkening the lower third. Centred lower-left, an eyebrow reads Nature lodging in the Alder Valley, then the display heading in two lines: Where calm, then takes root. Beneath, one sentence: Forest cabins and a welcome pavilion for people who need the noise to stop. A white pill Book button sits under the copy.

Heading words animate individually: each word is wrapped in an overflow-hidden mask and rises from translateY 110 percent to 0 over 800ms ease, staggered by 60ms between words, delays measured live at 0, 60, 120, 180, 240, 300, 360, and 420ms across the heading words. The eyebrow, sentence, and button fade up 24px over 700ms ease. The hero photograph carries the parallax treatment described in the motion table: its inner image translates slowly against scroll, with a 500ms cubic-bezier(0, 0, 0, 1) smoothing transition recorded on twenty-two masked images across the page.

## §4 Introduction

On cream, centred, max-width 760px. Eyebrow: A refuge in the forest. Heading: Between comfort and simplicity. Paragraph: Places designed for settling in, breathing out, and letting simple moments take their full place, in a fair balance between nature and comfort. A pine Book button and a text link, Explore the cabins, sit side by side. The whole block fades up 24px over 700ms ease when it enters the viewport, once only.

## §5 Cabin showcase

A two-column editorial split on desktop, stacked on mobile. Left: a large masked photograph placeholder, aspect ratio 4 by 5, labelled Cabin exterior among tall pines, photograph placeholder, with a small counter pill reading 1 / 6 at its lower corner and previous and next arrow buttons. Right: eyebrow Cabins, heading A refuge in nature, paragraph: Soothing spaces designed for settling in and enjoying the stay fully, in a natural balance between simplicity and comfort. Two buttons: Book, filled pine, and Explore, outlined.

The counter implies a six-image gallery; implement the arrows cycling six labelled placeholders with a crossfade of opacity 500ms ease and a slight scale from 1.04 to 1 over 800ms ease, matching the paired opacity and transform timings measured in the stylesheet. Update the counter text on each change and announce it with aria-live polite. Autoplay is off; the visitor drives.

## §6 Amenities

A lichen band, #DDE0BA, containing a grid of eight amenities, four columns on desktop, two on tablet, one on small phones. Each item is a small line icon in moss green above a 16px label: Queen bed and double bed; Bedding and pillows; Full kitchen and dining corner; Bathroom with shower; Indoor fireplace; Outdoor grill; Private outdoor spa; Outdoor fireplace; plus a ninth, Furnished terrace, completing the set in a final wide cell. Items fade up in a stagger of 60ms when the band enters. Icons are simple inline strokes, never emoji.

## §7 Welcome pavilion

Mirror of the cabin split: text left, media right. Eyebrow: Welcome Pavilion. Heading: A place to settle in. A small badge reads Opening January 2027. Paragraph: A bright, warm space for settling in, sharing a moment, or simply enjoying the atmosphere. A short list follows: Shared living area; Board games; Coffee and relaxation corner; Stay information. Media is a masked placeholder, aspect ratio 4 by 3, labelled Pavilion interior with long table, photograph placeholder, counter reading 1 / 3, arrows cycling three placeholders with the same 500ms and 800ms crossfade pairing as the cabins. An Explore button anchors to the story section.

## §8 Story chapters

Three alternating chapters on cream, each with a numbered eyebrow, a heading, two short paragraphs, and a masked photograph placeholder. Chapter one, The need to slow down: Mossroot Haven was born from a deep need to slow down. When everything moved too fast and silence grew rare, the wish to return to the essential became impossible to ignore. Slowing down is not a luxury; it is a necessity. This is a soothing place where time finds its rhythm again. Chapter two, Nature as a source of inspiration: Over stays in nature, the founder discovered the strength of simple places. Forests, rivers, silence: minimalism becomes real comfort there. The idea took shape naturally, lodging woven into its surroundings, a discreet luxury, a pared-back design made to do good. Chapter three, Taking root in the Alder Valley: The valley imposed itself as an obvious choice, an authentic, preserved territory where nature wraps around you without crushing you. Everything here leaves room for calm, light, and silence.

Chapter headings use the same word-rise treatment as the hero, 800ms ease, 60ms stagger, triggered on entry. Photographs use the masked parallax. Paragraphs fade up 700ms ease.

## §9 Nearby attractions

Eyebrow: Nearby. Heading: A region full of discoveries. A grid of cards, three columns desktop, two tablet, one mobile, eighteen cards in the full set. Each card: category eyebrow in sage, such as Restaurant, Activity, or Shop; a 22px heading; two sentences; a Learn more text link with an arrow. Invented examples to seed the grid: Alderberry Farm, a lively gourmet stop in season with pick-your-own berries, a dairy bar, local produce, and wood-fired pizza; Copper Kettle Brewery, a small brewery in open nature serving local beer facing the hills; Orchard of the Two Pines, a seasonal orchard with house-made products and family music afternoons; Valley Wildlife Park, trails meeting animals from here and elsewhere in an educational setting; Riverbend Cycle Path, a family-friendly trail following the slow river; Lakeside Thermal Spa, hot and cold baths, saunas, and rest spaces at the water edge; Marsh Boardwalk Reserve, walkways over wetlands with peaceful viewpoints; Lanternwood Park, a family theme park whose worlds change with the seasons; Willow Lake Water Park, slides, beach, and water activities for summer days; Grey Peak Outdoor Station, skiing in winter, hiking and cycling in summer; Treetop Village, aerial trails and zip lines open all year; South Massif Park, vast backcountry with impressive natural scenery; Haskap Berry Fields, pick-your-own fruit in a bucolic setting between river and terrace; Fairway Pines Club, a careful eighteen-hole course with a warm restaurant; Canopy Adventure Park, aerial courses and zip lines in open nature; Blueberry Hollow, a seasonal stop for picking or tasting berries with a dairy bar and play area. That is sixteen; add two more in the same voice to reach eighteen. Cards lift 4px and deepen their border on hover over 250ms ease; the Learn more arrow slides 4px right over 250ms ease.

## §10 Closing call and footer

A deep forest band repeats the display heading, Where calm takes root, with the word-rise animation, a cream Book button, and a small note: Concept visual for guidance only. Final result subject to variation. Below, the charcoal footer: invented address, 128 Alder Valley Road, Pine Hollow; email stay@mossroot-haven.example; social links labelled Facebook and Instagram pointing to mossroot-haven.example paths; a privacy policy link; and the line Copyright 2027 Mossroot Haven. All rights reserved. A credit line reads Digital experience by Studio Fernlight, an invented studio. No telephone number appears anywhere.

## §8A Motion Table

Evidence labels: CDP means the animation was recorded running in a real browser engine during capture; CSS means measured in the served stylesheet but not triggered during capture; JS means a literal measured in the served script bundle. Rendered CDP values win over declared ones where they differ.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Page load | Hero heading words, transform inside masks | translateY 110 percent to 0, opacity 0 to 1 | 800ms, delays 0 to 420ms, stagger 60ms | ease | Plays once on load | Web Animations API; free alternative is the same native API, no library needed | Words appear instantly in place | CDP, thirty-four word events recorded |
| Page load and scroll into view | Fade blocks: header links, booking pill, intro copy, section wrappers, transform and opacity | translateY 24px and opacity 0 to natural position and opacity 1 | 700ms, no delay | ease | IntersectionObserver threshold near 0.15, once only | Web Animations API; free alternative IntersectionObserver plus CSS transitions | Instant appearance, no translation | CDP, twenty events recorded |
| Scroll | Masked photograph inner image, transform | Slow counter-translation against scroll, roughly plus or minus 6 percent of frame height | 500ms smoothing on each scroll update | cubic-bezier(0, 0, 0, 1) | Continuous while the mask is in view | Simple parallax helper; free alternative is a scroll listener writing transform with the same smoothing transition | Parallax disabled, image static | CDP, twenty-two events recorded |
| Scroll direction change | Header, transform and opacity | Visible to translateY minus 100 percent and opacity 0 when scrolling down past 160px; reverse on scroll up | Transform 800ms, opacity 500ms | ease | Direction-aware, suppressed while overlay open | Vanilla scroll handler; free alternative is the same handler, no library | Header always visible | CDP, four events recorded |
| Gallery arrow click | Cabin and pavilion slides, opacity and transform | Outgoing opacity 1 to 0; incoming scale 1.04 to 1 with opacity 0 to 1 | Opacity 500ms, transform 800ms | ease | Not scroll linked | Vanilla class toggle; free alternative Swiper with fade effect | Instant swap | CSS, paired declarations measured; click state not triggered during capture |
| Hover | Buttons, label track transform | Label rolls up, clone label rolls in, translateY 0 to minus 100 percent | 350ms | ease | Not scroll linked | CSS only; free alternative is the same CSS | Label swaps instantly | CSS |
| Hover | Cards and links, transform, colour, border | Card translateY 0 to minus 4px; arrow translateX 0 to 4px | 250ms | ease | Not scroll linked | CSS only | No lift, colour change only | CSS |
| Menu open | Overlay panel and links, opacity, transform, clip | Panel fades and slides; links rise 16px staggered | Panel 350ms, links 500ms with 60ms stagger | ease-out | Locks body scroll while open | Vanilla toggle; free alternative CSS classes plus focus trap | Instant open, focus still trapped | CSS and JS duration literals near 0.35 to 0.5 seconds |
| Scroll into view | Story headings, word masks | Same word rise as hero | 800ms, stagger 60ms | ease | Once on entry | Web Animations API | Instant | CDP pattern, same word component recorded lower on the page |
| Ambient | Marquee strip if used in footer credit area, transform | translateX 0 to minus 50 percent, loop | Long linear loop, declared keyframes present | linear | Continuous | CSS keyframes; free alternative is the same keyframes | Static, no loop | CSS keyframes measured, element not confirmed on the homepage |
| Smooth scrolling | Whole page scroll position | Eased wheel scrolling with inertia | Continuous, lerp driven | Library default | Replaces native wheel feel, anchor jumps animated | Lenis style smooth scroll; free alternative is native scrolling with scroll-behavior smooth | Native scrolling only | JS, library detected in bundle |
| Scripted reveals | Assorted section elements, opacity and transform | Varied entrances | JS literals measured at 0.85, 0.95, 1.05, 1.35, and 1.5 seconds with stagger 0.06 seconds in one sequence | Library defaults, ease family | Scroll triggered | GSAP with ScrollTrigger; free alternative IntersectionObserver plus Web Animations API | Instant states | JS literals; individual mapping to elements not fully resolved |

Declared versus rendered easing: the stylesheet declares several 500ms and 800ms ease transitions, and the browser rendered exactly ease for word rises, fades, and the header; the parallax smoothing rendered as cubic-bezier(0, 0, 0, 1), a hard ease-out, which is the value to implement even though a casual reading of the CSS might suggest a gentler curve. One reduced-motion block exists in the stylesheet collapsing animation and transition durations to 0.01ms with a single iteration; mirror that behaviour. Form-error colours and a 150ms utility transition exist for a contact form that is not part of this homepage; do not build the form.

## Responsive

Breakpoints measured: 600px, 640px, 768px, 1024px, 1280px, 1536px, and a wide 1950px step, with max-width rules at 639px, 1023px, and 1024px. Below 1024px the header collapses to wordmark, Book pill, and burger; splits stack with media first; the attractions grid drops to two columns, then one below 640px. Amenities go four, two, one. Display type steps 40px, 50px, 70px. A mobile capture pass at 390 by 844 confirmed a 40px display heading and no horizontal overflow; treat finer mobile spacing as derived from the media queries rather than observed, because the mobile pass was brief. Touch targets stay at least 44px; gallery arrows remain visible on touch, never hover-only.

## What does not exist

No prices, no booking calendar, no availability checker, no guest reviews, no star ratings, no newsletter form, no blog, no language switcher in the visible header, no video background, no map embed, no chat widget, no cookie banner in this replica, and no telephone number. The welcome pavilion is announced as opening in January 2027 and must not be presented as bookable today. Attractions link outward in spirit only; every Learn more link points to a mossroot-haven.example path. There is no dark mode toggle; the green bands are fixed design, not a theme.

## Build

Build as a single static page with a small script: an IntersectionObserver adding an in-view class, a word-splitting helper wrapping heading words in masks, a direction-aware header handler, gallery cyclers with counters, an overlay menu with focus trap, and a parallax writer using requestAnimationFrame with the 500ms cubic-bezier(0, 0, 0, 1) smoothing transition on inner images. Smooth scrolling may use a Lenis-style library or native behaviour; if a library is used, disable it under reduced motion and on touch devices where it fights native momentum. Keep the script deferred, keep placeholder media as styled boxes with role img and aria labels, and keep total JavaScript small enough that the hero words animate within the first second on a mid-range phone.

## Verify

Check each item before calling the build done. Header hides scrolling down and returns scrolling up, with transform near 800ms and opacity near 500ms. Hero words rise in order with roughly 60ms between starts and settle by about 1.3 seconds. Fade blocks trigger once, rise about 24px over 700ms, and never re-hide. Parallax images drift smoothly without exposing mask edges at any scroll position. Gallery counters read 1 / 6 and 1 / 3 and update on arrow clicks and keyboard arrows. Overlay menu traps focus, closes on Escape, and returns focus to the burger. At 390px wide there is no horizontal scrollbar and the display heading measures about 40px. With reduced motion emulated, nothing translates, loops, or parallaxes, and all content is visible immediately. Search the built page for any real-world brand, place, or person name and confirm none appears; search for currency symbols and confirm none appears; confirm every email and link uses the example domain and no telephone number exists.

Honest caveats for the builder: this specification was assembled from served code and an automated browser-engine capture, not from a human browsing session, so hover and click states that capture did not trigger are labelled CSS or JS measured rather than observed. The gallery crossfade, overlay menu, and button label roll are therefore measured declarations, not witnessed behaviour. No video exists in the served homepage code, so no video placeholder is specified. Mobile behaviour beyond heading size and overflow is derived from media queries. Copy is a fictional English rendering of a French-language original; no French quotations are retained.
