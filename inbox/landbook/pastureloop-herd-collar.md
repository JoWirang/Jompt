---
title: Pastureloop — Herd Guidance Collar and App
sourceUrl: https://www.collie.eu/
siteType: Landing Page
author: tole
tags: agriculture, agtech, landing-page, slider, scroll-animation
---

# Pastureloop — Herd Guidance Collar and App

## Role

You are a front-end developer building a single-page marketing site for a fictional agricultural technology company. The company sells a smart livestock collar paired with a phone app: farmers draw virtual pasture boundaries on a map, animals roam freely inside the zone, and the herd can be guided back to the barn remotely. Build the page as one self-contained HTML file with inline CSS and JavaScript. Use only the fictional brand, people, copy, and contact details given in this specification. Every photograph, video, logo, and portrait is a labelled placeholder box — never hotlink or invent a real asset URL.

## Goal

Recreate the structure, visual rhythm, and measured motion of a bright, friendly agtech landing page: a slim announcement bar, a floating pill navigation over a full-viewport photographic hero, a press-logo strip, a bento grid of benefit statistics, four full-bleed expanding video chapters explaining how the system works, an auto-advancing testimonial slider with coloured cards and progress dots, and a closing call-to-action with a founder callback card, a newsletter form, and a photographic footer. The page should feel calm and spacious, with soft milky backgrounds, deep navy ink, and lime and mint accents.

## Rules

- Fictional content only: the brand is "Pastureloop"; all farmer names, quotes, statistics, and press names below are invented for this build.
- Contact details use reserved example addresses only, for example hello@pastureloop.example and https://pastureloop.example/pricing.
- Media are labelled placeholder boxes with descriptive text inside, for example "[Placeholder: aerial photo of cattle grazing in a green pasture at dawn]". Keep the aspect ratios and corner radii specified so layout matches even without real media.
- Do not build any cookie, consent, or privacy banner, popup, or preferences dialog.
- Use only the seven measured colours listed in §1. Do not introduce additional hex colours; derive tints with opacity of those colours if needed.
- Motion durations and easings must match §8A exactly where a value is given. Where §8A says "not recorded", keep the interaction static or use a plain state change — do not invent a duration.
- Buttons are fully rounded pills. Cards use large soft radii. Nothing on the page has sharp square corners except full-bleed media edges.
- The announcement bar, navigation, and hero must work without JavaScript libraries; small vanilla scripts handle the slider, menu, nav state, and scroll-linked chapters.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, use no others):

- Deep navy ink: #101e30 — primary text, dark surfaces, footer text on light areas.
- Milky cream: #f6f1ee — page background, bento card surface, one testimonial card.
- Lime: #e7fa86 — primary accent, call-to-action fill, one testimonial card, highlight chips.
- Mint: #9addbc — secondary accent, one testimonial card, icon chips.
- Pale sky: #d4edfe — testimonial card surface and soft information panels.
- White: #fff — text on photography, pill navigation surface at partial opacity, form fields.
- Grass green: #3c6a3c — sparing use for small nature-related labels and icon strokes.

Typography character: a clean, geometric humanist sans-serif throughout, with semibold (600) used for navigation links, buttons, and headings' emphasis, and regular weight for body copy. Headings are tight (line-height about 1.2) with no letter-spacing. Fluid root sizing: the base font size scales gently with viewport width on desktop, then locks to a fixed size at and below the tablet breakpoint and again at very wide screens. Indicative scale: hero heading about 4rem on desktop, section headings about 3.5rem, card headings about 2.25–3rem, large body text 1.125–1.25rem, body 1rem with line-height 1.5, small text 0.875rem, navigation links 0.875rem semibold, button text 1rem semibold. On small phones the hero heading drops to about 2rem and section headings to about 1.5rem. A monospace face appears only for tiny technical labels if needed; do not make it a feature.

Shape language: card radius about 1.5rem on desktop (1.25rem on smaller screens), image radius matching cards, medium radius 0.75rem for form fields, and fully rounded pills for buttons, navigation container, language switch, and dots. Buttons have generous horizontal padding (about 2rem) and 0.75rem vertical padding.

## §2 Announcement bar and navigation

At the very top sits a slim announcement bar in deep navy or lime with one centred sentence — "Want to see Pastureloop working on a real farm? Join a live field demonstration." — followed by a small pill link labelled "Sign up", and a close (×) control at the right edge. Clicking the close control hides the bar immediately (display none); no exit animation is recorded.

Below it, a sticky navigation floats over the hero. Layout is a three-column grid: left, a pill-shaped link list (Product, About us, Research, Our Farmers, FAQ, Events) on a translucent white surface with backdrop softness; centre, the wordmark placeholder "[Logo: Pastureloop wordmark]" about 7.5rem wide; right, a language switch pill showing "en / nl" and a lime pill button "Request Pricing". Navigation links have about 0.8125rem padding and semibold 0.875rem text in navy. A highlight pill sits behind the link list and glides to whichever link is hovered, matching that link's width, height, and x-position; when the pointer leaves, it returns to the current-page link or fades out if there is none. The language switch reveals its options on hover with an opacity fade.

On scroll, the navigation reacts to direction: scrolling down slides the bar up out of view, scrolling up brings it back, and once the page is scrolled at all the pill surfaces become filled/opaque rather than translucent over the hero. The top padding of the nav layout also tightens slightly after scrolling. On mobile the link list collapses behind a two-line menu button at the right; the wordmark shrinks to a small square logo mark. Opening the menu expands a full overlay panel with large links (about 1.25–2rem) and locks body scroll while open; the two menu lines rotate/translate into a close glyph.

## §3 Hero

The hero is a full-viewport-height (100dvh) photographic section: a wide placeholder "[Placeholder video: cattle walking through morning mist toward a pasture gate]" fills the frame edge to edge, with a soft dark gradient overlay rising from the bottom so white text stays legible. Content is anchored to the bottom-left inside a container with about 48px side padding on desktop. The headline, in white at about 4rem, reads "Guide your herd with just a collar and an app", wrapping over two lines with a maximum text width around 55rem. Beneath it, a subheading in white at large body size: "Save time, cut costs, and grow more grass — while improving soil health, biodiversity, and animal wellbeing." There is no hero button pair; the navigation's pricing button carries the conversion action. The hero media is a muted, looping, autoplaying background video with a poster frame; represent it with the labelled placeholder and a subtle slow scale only if you can do so without inventing timing — otherwise keep it static, because no hero media motion timing was recorded.

## §4 Press logo strip

Directly under the hero, on the milky background, a centred small heading reads "Seen in the farming press, trusted by farmers". Below it, a single row of five muted press-logo placeholders, each labelled with a fictional publication name such as "[Logo: Meadow Weekly]", "[Logo: The Grazing Journal]", "[Logo: Field & Fodder]", "[Logo: Dairy Times]", and "[Logo: Pasture Review]". Logos are greyscale, evenly spaced with about 40px gaps, vertically centred, and the row is duplicated so it can loop. On desktop the row is static and centred. On mobile (767px and below) the row becomes an infinite marquee translating from 0 to -100% on the x-axis; see §8A for the measured duration. Duplicate the logo set enough times that the loop has no visible gap, and pause nothing on hover — no hover pause was recorded.

## §5 Introduction and benefit bento grid

The next section opens with a small eyebrow-style heading "A regional first" followed by a large heading "More than a virtual fence: bring your herd home from your phone." Two short paragraphs explain the idea in fictional copy: the system combines virtual fencing with virtual herding, so the farmer decides in the app where animals graze and when they return, with no wires to move and no animals to fetch; grazing more lowers emissions and supports biodiversity. Keep paragraphs at a readable measure, large body size, navy on milky.

Below the introduction is a bento grid of five benefit cards on milky/white surfaces with 1.5rem radius, about 32px padding, and a minimum height around 18.5rem. Each card has a small round icon chip (44px icon) at the top, a bold statistic heading, and one or two lines of supporting text. Two cards include a photographic placeholder area. Fictional card contents:

1. "€210 saved per cow" — per year on feed and silage, adding up for an average-sized farm. Icon: coins. Includes a photo placeholder of a feed store.
2. "2.5 hours saved a day" — by removing physical fencing and manual herding from the routine. Icon: clock/speed.
3. "14% more grass grown" — through rotational grazing planned in the app. Icon: growth sprout.
4. "Up to 28% less ammonia" — by keeping animals outdoors longer, supporting wellbeing and soil health. Icon: leaf.
5. "100% remote" — guide animals to the barn from anywhere and monitor the herd in the app. Icon: signal. This card is wider, spans more of the grid, and includes a photo placeholder of a farmer checking a phone at a field gate.

Arrange the grid so card sizes vary (one double-height or double-width card) rather than a uniform row; on mobile everything stacks in one column with full-width cards.

## §6 How it works — expanding chapters

A section heading reads "How Pastureloop works" with a supporting line "A simple system for fencing and herding". Then four full-width chapters stack vertically, each a masked media panel with a large white title overlaid. Each chapter's media is a muted looping video placeholder:

1. "Draw your virtual fence in the app" — "[Placeholder video: phone map with a boundary line drawn around a pasture]".
2. "Animals roam freely inside the zone" — "[Placeholder video: cattle grazing inside an invisible boundary]".
3. "Select your herd from anywhere" — "[Placeholder video: herd list selected on a phone screen]".
4. "Guide them gently back to the barn" — "[Placeholder video: cattle walking calmly toward the barn at dusk]".

Scroll behaviour is the signature interaction: as each chapter travels from the centre of the viewport upward, its mask expands from an inset, rounded rectangle to full bleed. On desktop the clip starts at inset 10% with 24px rounding and ends at inset 0% with 16px rounding; on smaller screens it starts at inset 5% with 20px rounding and ends at inset 0% with 12px rounding. Simultaneously the chapter title moves to vertical centre (top 50%, translated up by half its height). The animation is scrubbed to scroll position with smoothing (scrub factor 0.85) between "chapter top at viewport centre" and "chapter centre at viewport centre" — it is not a timed tween, so do not assign it a millisecond duration. Chapter media keeps a screen-like aspect ratio, object-fit cover, width just inside the viewport (viewport width minus about 32px, capped on very wide screens). Videos play only while their chapter is in view on desktop widths (992px and above) and pause when scrolled away; on smaller screens they remain poster placeholders. After the four chapters, a centred lime pill button reads "See the collar".

## §7 Testimonials slider

Heading: "Trusted by farmers, backed by research". The slider shows one large coloured card at a time, cycling through four fictional farmer testimonials. Each card has 1.5rem radius, about 40px padding, a large quotation-mark glyph, the quote in large text (about 1.75rem), then the farmer's name in semibold and role "Dairy farmer" beneath, plus a portrait placeholder on the card. Card background colours cycle through the measured set: milky cream, lime, mint, and pale sky; text on lime and mint cards is deep navy. Fictional quotes, in order:

1. "Our cows spend more time outside, where they belong. Fresh pasture every day is simply better for them." — Bram Verhoeven, dairy farmer.
2. "We graze more efficiently and the animals are calmer. Better results, and less work for us." — Sanne de Vries, dairy farmer.
3. "This farm has been in our family for generations. Tools like this let me keep that tradition going, sustainably." — Joris Bakker, dairy farmer.
4. "From the first conversation, they understood what a working farm actually needs." — Marieke Jansen, dairy farmer.

The slider auto-advances every 8 seconds and loops. Under the card sit previous/next arrow buttons, a row of progress dots, and a screen-reader-only pause control. The active dot is wider than inactive dots and fills with a navy progress bar over the 8-second interval. When a slide becomes active, its text blocks slide in from the left while fading in; outgoing text slides right and fades out. Only one card's text is fully visible at a time; inactive slides are transparent. Arrows and dots are clickable to move manually, and manual navigation restarts the autoplay interval. Represent portraits as labelled placeholders, for example "[Portrait placeholder: smiling dairy farmer in a field]".

## §8 Get started, newsletter, and footer

The closing section heading reads "Get started" with the line "Start your journey to smarter, calmer farming today". A callback card (white surface, 1.5rem radius) contains a round portrait placeholder of a fictional co-founder, a quote — "Every farm is different. We take time to listen, answer your questions, and show you what the system can do on your land. Happy to arrange a live demonstration." — attributed to "Tomas Lindqvist, co-founder", and a lime pill button "Request a callback from Tomas".

Below, a newsletter block headed "Get our latest updates" has two pill/rounded fields — "First name" and "Email address" — and a submit button. On submit, show an inline success message "Thank you for subscribing. Stay tuned for updates!" without navigating away; an error state reads "Oops! Something went wrong while submitting the form." Focused fields get a visible 2px outline offset inside the field edge. The submit button shows a loading spinner state with the text "Please wait..." while submitting; the spinner rotation timing is listed in §8A as a generic loader, and the exact submit latency is not recorded.

The footer sits over a full-width photographic placeholder "[Placeholder photo: a cow in a misty meadow at dawn]" with a fade from the page background at its top edge. A large white wordmark placeholder (about 15.75rem wide) is centred, with generous space below it (the footer layout uses a large vertical gap, around 160px). The bottom row, in white small text, has three groups: contact links (LinkedIn, hello@pastureloop.example, and a fictional phone number such as +31 20 240 0000), legal links (Privacy policy), and a credit line "Pastureloop BV © 2026" plus "Designed by Studio Meadow". On mobile the bottom row stacks.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Autoplay, looping | Testimonial progress dot fill | Navy bar fills the active dot from 0 to full width | 8000ms | linear | Rendered |
| Autoplay interval | Testimonial slider | Advances to next slide, loops after the last | 8000ms interval | n/a | Rendered + script literal |
| Slide becomes active | Quote, name, and role text blocks | Translate from -50% x and opacity 0 to x 0, opacity 1, fill forwards | 500ms | ease (per keyframe) | Rendered |
| Slide becomes inactive | Same text blocks | Translate to +50% x, opacity 0, fill forwards | 500ms | ease | Measured stylesheet |
| Slide change | Whole slide container | Opacity crossfade | 300ms | not recorded | Rendered |
| Dot activation/deactivation | Progress dots | Width grows/shrinks between inactive and active sizes | 200ms | not recorded | Rendered |
| Hover | Pill buttons (fill layer) | Inner fill layer transforms across the button | 300ms | not recorded | Rendered |
| Hover | Navigation link list highlight pill | Pill width, height, and opacity move to hovered link | 300ms | not recorded | Rendered |
| Hover | Language switch | Options fade in (opacity) and surface colour changes | 300ms | ease | Measured stylesheet |
| Scroll direction change | Navigation background | Transform slides bar up on scroll down, back on scroll up | 300ms | not recorded | Rendered |
| First scroll | Navigation pill surfaces | Background colour fills from translucent to opaque | 200ms | not recorded | Rendered |
| First scroll | Navigation layout | Top padding tightens | 200ms | not recorded | Rendered |
| First scroll | Wordmark | Filter changes between inverted (over hero) and normal | 200ms | not recorded | Rendered |
| Page load / mobile only | Press logo row | Marquee translate x 0 to -100%, infinite loop, only at 767px and below | 20000ms | linear | Rendered |
| Scroll (scrubbed) | Expanding chapter mask | Clip-path inset 10% round 24px to inset 0% round 16px (desktop); inset 5% round 20px to inset 0% round 12px (small screens); scrub smoothing 0.85 between chapter-top-centre and chapter-centre-centre | scrubbed, no ms duration | n/a | Script literal |
| Scroll (scrubbed) | Expanding chapter title | Moves to top 50% with -50% y translation, same scrub range | scrubbed, no ms duration | n/a | Script literal |
| Chapter enters/leaves viewport (992px and above) | Chapter videos | Play while in view, pause when out of view | not recorded | n/a | Script literal |
| Tap (mobile) | Menu overlay panel | Transform opens/closes the full-screen menu | 500ms | not recorded | Rendered |
| Tap (mobile) | Menu button lines | Two lines transform into close glyph | 200ms | not recorded | Rendered |
| Hover/focus | Buttons and links generally | Colour and background-colour transitions | 200ms | not recorded | Measured stylesheet |
| Hover | Cards and icon chips | Transform and background-colour transitions where present | 200–300ms | ease-out on one measured transform rule | Measured stylesheet |
| Form submit | Submit button spinner | Rotating loader while submitting | 800ms rotation, infinite | linear | Measured stylesheet |
| Click | Announcement bar close | Bar hides immediately | not recorded | n/a | Script literal |
| Page load | Hero headline/subheading entrance | No entrance animation observed | not recorded | n/a | Not observed |
| Scroll | Bento cards, section headings | No reveal animation observed | not recorded | n/a | Not observed |

General transition character from the stylesheet: most interactive transitions are 200ms, larger surface changes are 300ms, and the only long motions are the 8-second slider cycle and the 20-second mobile logo marquee. Keep all other movement within that vocabulary.

## Responsive

Breakpoints measured in the stylesheet: 1440px (fluid type locks), 991px (tablet — navigation collapses to menu button, fluid type locks to fixed, chapter mask insets shrink, videos stop auto-playing), 767px (small tablet/large phone — logo marquee starts, grids stack), and 479px (small phone — smallest type scale, tighter button padding). Both a desktop viewport (1440×900) and a mobile viewport (390×844) were rendered and measured; intermediate widths are inferred from the breakpoint rules rather than directly rendered, so treat exact tablet layout as approximate. Key responsive behaviours: hero text container padding reduces on mobile and the headline drops to about 2rem; the nav wordmark becomes a compact logo mark and links move into the overlay menu; bento cards stack full-width; testimonial card padding and quote size reduce; the footer bottom row stacks vertically; chapter titles remain centred over media at all sizes. Touch targets (arrows, dots, menu button) must remain at least about 40px.

## What does not exist

- No cookie, consent, or privacy banner, popup, or settings dialog of any kind.
- No pricing table, checkout, cart, or account/login area on this page — pricing is a single outbound button.
- No blog, news list, or article cards.
- No map embed, live chat widget, or social feed.
- No dark-mode toggle; the navy footer area is a photographic section, not a theme switch.
- No hero entrance animation, parallax background, or scroll-jacking beyond the scrubbed chapter masks.
- No real photography, logos, or video files — every visual is a labelled placeholder.

## Build

Build one self-contained HTML file with semantic sections in this order: announcement bar, sticky nav, hero, logo strip, introduction with bento grid, how-it-works chapters, testimonial slider, get-started callback card, newsletter form, footer. Define the seven palette colours as CSS custom properties and reference them everywhere. Implement the slider with a small script: an 8-second interval, dot fill synchronised to the same interval, arrow/dot navigation resetting the timer, and the 500ms text slide-in on activation. Implement the expanding chapters with a scroll listener or IntersectionObserver-driven progress calculation that interpolates clip-path inset and title position across the specified scroll range with light smoothing. Implement nav hide-on-scroll-down, filled surfaces after first scroll, hover highlight pill, language switch reveal, and the mobile overlay menu with body scroll lock. The newsletter form prevents default submission and toggles success/error messages inline. All placeholder media are divs with the specified aspect ratios, radii, background tints from the palette, and centred descriptive labels.

## Verify

- Page renders correctly at 1440×900 and 390×844 with no horizontal scrolling.
- Only the seven listed hex colours appear in the stylesheet.
- Slider auto-advances every 8 seconds, dot fill matches, arrows and dots work, and slide text animates in over 500ms.
- Mobile logo row marquees over 20 seconds linearly; desktop logo row is static.
- Each chapter mask expands from inset/rounded to full bleed as it scrolls through the centre of the viewport, with the title settling at vertical centre.
- Nav hides on scroll down, returns on scroll up, fills after first scroll, highlight pill follows hovered links, and the mobile menu opens over 500ms with scroll locked.
- Announcement bar closes on click; newsletter shows success message inline.
- No consent banner, no real brand names, no real contact details, and no external asset URLs anywhere in the file.
