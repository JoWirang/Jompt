---
title: Marlowe Finch Hospitality Interiors
sourceUrl: https://avroko.com
siteType: Agency & Studio
author: tole
tags: hospitality, interiors, editorial, slider, studio
---

# Marlowe Finch Hospitality Interiors

## Role
You are a front-end builder recreating a refined hospitality interior-design studio homepage as a single self-contained page. Build the layout, typography, imagery placeholders, sliders, navigation, and motion described below with fictional content only.

## Goal
The page should feel like a quiet, confident design practice: warm ivory paper, deep espresso ink, muted brass accents, oversized editorial serif headlines, small letter-spaced overlines, and large photographic panels of hotels, restaurants, bars, and members' rooms. A visitor should understand within one screen that this studio designs emotionally warm hospitality spaces, then be led through press recognition, a studio introduction, a family of sister companies, selected work by category, a featured project, and a newsletter invitation before a dense, orderly footer.

## Rules
- Use only the fictional brand, people, projects, places, and copy in this specification. Do not add real company names, real project names, real press outlets, or real contact details.
- Every email and link target must use a `.example` address, for example `studio@marlowefinch.example` and `https://marlowefinch.example/work`. Never use a real domain.
- Media are labelled placeholder boxes only. Each placeholder states its subject, for example `[Photo: candlelit hotel lobby with arched niches]`. Do not fetch stock photography and do not leave empty grey boxes without labels.
- Do not build a cookie banner, consent dialog, age gate, login wall, checkout, booking engine, or chat widget.
- Keep the page to one long scrolling homepage. Navigation items may be inert anchors to sections on the same page.
- Motion must follow the motion table. Where a duration is marked not recorded, use a tasteful equivalent without claiming it was measured, and keep it subtle.
- Respect reduced-motion preferences: disable smooth-scroll easing, parallax zoom, and slider drift when the visitor prefers reduced motion.
- Text must remain readable at every width; no headline may overlap its photograph caption, counter, or navigation.

# Replica Specification

## §1 Palette and type
Measured colours, seven at most, are the whole palette; do not introduce other hues:
- Warm ivory paper `#f7f5ef` — the page background and light panels.
- Espresso ink `#2d2926` — headlines, body text, and footer type on light ground.
- Deep near-black `#0e0e0e` — the darkest photographic overlays and the loader counter ground where needed.
- Brass `#9a8760` — overlines, rules, slider arrows, link underlines, and small labels.
- Pale brass `#bdae8f` — hover states, page-transition wash, and soft gold fills.
- Sand `#cec3ac` — text selection background and quiet divider fields.
- Pure white `#ffffff` — type reversed out of photographs and the newsletter field.
Selection colour is espresso ink on sand. Type is described by character, not by proprietary name: display headlines use a high-contrast editorial serif with narrow, elegant letterforms, tight line-height near 1.0, and sizes that scale with viewport width so the hero headline spans most of the screen. Body copy, navigation, captions, and buttons use a clean grotesque sans with even stroke weight; overlines and category labels use a wider, letter-spaced sans in uppercase at small size. Italic serif is reserved for pull-quotes. Numbers in counters use the grotesque sans. Avoid rounded, geometric, or condensed display faces; the mood is printed matter, not software.

## §2 Loader and page frame
On first load a brief loader may cover the page: a centred percentage counter counting from 0 to 100 with a percent sign, small overline type above it, and a short quoted line of praise beneath, attributed to a fictional travel magazine. The loader ground is ivory, the counter is espresso serif at large size, and the quote is italic serif. The loader must dismiss itself without a click and must never trap the visitor if scripts fail; content is present underneath. Behind it, the whole page sits inside a smooth-scrolling container with the native scrollbar hidden. A thin custom scrollbar thumb may appear at the right edge while scrolling, semi-transparent espresso with rounded ends, fading when idle. Page-transition washes in pale brass are permitted between sections only as a brief full-screen sweep; do not add a persistent overlay.

## §3 Fixed navigation
A fixed top bar spans the full width on the ivory ground, with generous side padding of about four percent of viewport width and vertical padding near two percent. Left: the fictional wordmark `Marlowe Finch` in small serif capitals, linking to the top. Centre or right: six grotesque links in a row — About, Work, Services, Awards & Press, Culture, Contact — each small, uppercase or title case consistently, with a hairline underline that grows on hover. Far right, a compact language selector may sit as plain text, for example `EN`, without a dropdown panel. On downward scroll the bar slides up out of view; on upward scroll it returns. The hide/show transition is measured at 400 ms with a cubic-bezier(0.65, 0, 0.35, 1) curve, moving the bar to about negative six percent of viewport width. On narrow screens the link row collapses behind a menu button; opening it reveals a full-height ivory menu with the same six links stacked large in serif, social links beneath, and a clear close control. The menu must be keyboard reachable and must close on Escape.

## §4 Hero
The hero fills most of the first viewport, roughly three quarters of the viewport width in height on desktop. At top, a small brass overline reads `Interior design · Hospitality · Concept`. Below it, a two-line serif headline at about five percent of viewport width reads `Celebrating excellence and innovation in hospitality design`, set left, with the second line indented or allowed to run wider than the first. A quiet text link `Explore Projects` with a brass underline sits beneath the headline. The lower two thirds of the hero are a full-bleed photographic slider: one large interior photograph at a time, edge to edge, with a caption block overlaid at lower left naming a fictional project and place, for example `The Wren Hotel — Port Ellery`, in white serif with a brass overline above it. Circular outline arrow buttons in brass sit at the sides or lower right; each is a thin ring containing a horizontal arrow. A counter in the form `1 / 8` sits near the arrows. Slides advance by arrow click and by horizontal drag; dragging shows a grab cursor and the image follows the pointer with slight resistance before settling. Placeholder labels rotate through subjects such as a marble hotel bar, a vaulted restaurant, a members' library, and a rooftop terrace at dusk. Captions cross-fade with their slide; do not slide text in from off-screen.

## §5 Press quote and awards strip
Directly after the hero, on ivory, a large italic serif pull-quote occupies the left two thirds: `No other studio marries concept and atmosphere with as much depth and personality; their rooms feel old, new and timeless all at once.` Beneath it, a small brass attribution names a fictional design magazine. To the right or below, an `Awards & Press` heading in serif is paired with a `View All` text link. Two award rows follow, each a hairline-separated line with a brass overline naming a fictional awards programme, a serif title such as `Design Idols`, and a right-aligned year or arrow. Rows highlight softly on hover. A `View All Press` link closes the strip. Keep this section airy: large vertical padding, no cards, no shadows, no coloured panels.

## §6 Announcements
Two announcement items sit side by side on desktop, stacked on mobile. Each has a brass overline `Announcements`, a serif headline, and two or three lines of grotesque body copy. Fictional examples: `Founding partners named to a national creative honours list` with copy about four partners being recognised for shaping the country's hospitality landscape; and `Harbourlight Hotel wins five regional design awards` with copy listing best new build, guestrooms, lobby, bar, and hotel of the year. A small arrow link may sit under each item. Hairline rules separate the items from the sections around them. No thumbnails are required here; if a thumbnail is added it must be a labelled placeholder no wider than one third of the column.

## §7 Studio introduction
A wide introduction block presents the four fictional founding partners' names in uppercase grotesque as an overline, for example `Elena Marlowe, Tomas Finch, Priya Anand, and Jonas Feld`. The lead paragraph is large serif, about two percent of viewport width, stating that the studio is an award-winning interior design practice crafting extraordinary hospitality experiences. Two columns of smaller grotesque copy follow: the left describes studios in four fictional cities — Port Ellery, Northhaven, Kingsmere, and Taluna — and two decades of hotels, restaurants, bars, and food-and-beverage spaces guided by a human-centred philosophy with a fictional name such as `Welcoming by Design`. The right column extends the practice to residential, mixed-use, wellness, and retail work, arguing that a hospitality lens helps clients evolve their own industries. A `Read More` text link and a `Meet Our Leadership` link sit beneath, brass-underlined. Beside or below the text, a tall labelled placeholder shows `[Photo: four partners in a studio among material samples]`.

## §8 Sister companies
A section headed by a brass overline `An ecosystem of hospitality companies` and a large serif title `The Marlowe Finch Family` introduces three sister divisions. An introductory paragraph explains that the design studio is one part of a suite of complementary companies, that any division may be engaged alone, and that projects benefit most when every arm contributes. A short italic pull-quote with fictional attribution breaks the text. The three divisions are presented as full-width rows or three columns, each with a serif name, a brass category overline, a paragraph, and `Website` and `Instagram` text links pointing to `.example` targets:
- `Atelier Bureau` — Creative Agency: inventing and interpreting brands for global organisations and start-ups across hospitality, residential, mixed-use, and retail, with strategists and designers thinking about a brand from every angle.
- `Harbour Hospitality Group` — Hospitality Licensing: strategy and planning, food-and-beverage concept, operational development and management, and marketing programming for restaurateurs, chefs, mixologists, sommeliers, brands, operators, and developers.
- `The Howard Rooms` — Gallery & Gathering Space: a love letter to hospitality hosting salons and gatherings, with custom furniture and lighting.
Each row may carry a small labelled placeholder image at one side. Rows are separated by hairlines and reveal a brass arrow on hover.

## §9 Selected work by category
A `Selected Work` serif heading with a `View All` link introduces three large category panels. Each panel is a tall photographic placeholder with a brass overline naming the category, a serif project name, and a place label:
- Food & Beverage — `Copperline Bistro`, Port Ellery — `[Photo: bistro with copper counters and banquettes]`.
- Hotels & Residential — `The Wren Hotel`, Kingsmere — `[Photo: hotel facade and garden court]`.
- Members Clubs & Workplace — `Chief & Co.`, Northhaven — `[Photo: panelled members' club lounge]`.
A fourth, narrower panel labelled `& More` in large serif invites exploration of the full archive. Panels sit in an asymmetric editorial grid: heights differ, one panel may start lower than its neighbour, and captions sit below or overlaid at lower left in white where the image is dark. On hover, a panel image scales very slightly and a brass underline grows under its title. Clicking a panel is inert or anchors to the featured project; it must not open a real external site.

## §10 Featured work slider
A second, draggable horizontal slider presents featured projects as wide cards, roughly half the viewport wide on desktop, separated by a gap near two percent of viewport width, each about sixty to sixty-eight percent of viewport height. Cards show a full-bleed interior placeholder, a place overline, and a serif project title, for example `Taluna — Lantern Room` with `[Photo: lantern-lit restaurant interior]`. The strip is drag-driven with momentum: pointer speed is amplified, movement eases toward its target with a small lerp factor, and cards skew or stretch very slightly with velocity before settling flat. Arrow buttons and a counter mirror the hero controls. On touch devices the strip uses native-feeling swipe with the same easing. The slider must not hijack vertical page scroll; vertical gestures continue scrolling the page.

## §11 Newsletter and footer
A closing invitation on ivory: serif heading `Join Our Community`, one line inviting subscription for studio news, openings, opportunities, and announcements, and an inline form with a single email field and a brass text button `Subscribe`. Submitting shows a fictional confirmation line, `Thank you — an update will reach you shortly`, without sending anything; an invalid address shows a gentle error line. The footer follows on a slightly deeper sand-ivory ground. Its top row lists the four studio cities in serif. Below, columns organise links: a sitemap column (About, Work, Services, Awards & Press, Culture, Contact), a social column (Instagram, Facebook, LinkedIn, Newsletter), a family column naming the three sister divisions plus two further fictional ventures, and a venues column naming four fictional bars and restaurants. A `Privacy Policy` link sits with the sitemap. The final line carries a fictional copyright notice with the current year and the studio name. Footer links are small grotesque, espresso on light ground, brass on hover, and all targets are `.example` addresses or same-page anchors.

## §8A Motion Table
| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Page load | Whole page container | Fades from transparent to opaque after a delay | 1000 ms ease-in-out, 1000 ms delay | Measured CDP, desktop and mobile |
| Page load | Loader percentage counter | Counts 0 to 100, then loader dismisses | not recorded | Live impression |
| Scroll down / up | Fixed navigation bar | Slides up out of view on downward scroll, returns on upward scroll | 400 ms cubic-bezier(0.65, 0, 0.35, 1) | Measured CSS |
| Scroll | Photographic panels | Gentle parallax zoom as the page scrolls, growing with scroll progress | not recorded | Script literal, intensity factor 0.3 |
| Hover | Text links and buttons | Colour shifts from brass-dark to pale brass | 200 ms ease-out | Measured CSS |
| Hover | Link underline | Hairline underline pseudo-element transforms across the link | 350 ms ease-out | Measured CDP, desktop hover |
| Click | Slider arrow button | Arrow stroke draws, holds, then redraws back | 1000 ms hold, then 100 ms reset | Script literal |
| Drag | Featured work strip | Cards follow pointer with amplified speed, eased lerp, slight velocity skew | not recorded; ease factor 0.075, speed factor 1.75 | Script literal |
| Click / drag | Hero slider | Slide and caption cross-fade to the next project | not recorded | Live impression |
| Scroll | Custom scrollbar thumb | Fades in while scrolling, scales wider on hover | 300 ms for transform and opacity | Measured CSS |
| Hover | Category panel image | Slight scale-up inside its frame | not recorded | Live impression |
| Load | Spinner, where shown | Rotates continuously | 800 ms linear, infinite | Measured CSS |
No other motion is specified. Do not add marquees, magnetic cursors, text-scramble effects, or scroll-jacking beyond the smooth-scroll container and the parallax described above.

## Responsive
Desktop capture is the reference at 1440 by 900; the layout is fluid in viewport-width units, so headlines, padding, and slider heights scale rather than stepping. Measured breakpoints sit near 991 px, 767 px, and 479 px. Below about 991 px the navigation link row collapses to a menu button, the bar no longer hides on scroll, multi-column text stacks, and category panels go full width. Below about 767 px the hero headline uses its mobile variant, announcement and sister-company rows stack, and slider cards widen toward the full screen. Below about 479 px hero slide height grows taller relative to width, captions shrink, and arrow buttons keep a minimum touch size near 40 px. Mobile behaviour beyond these measured breakpoints is not recorded and must be implemented conservatively: single column, no horizontal overflow, counters and arrows never overlapping captions.

## What does not exist
There is no booking or reservation flow, no room rates, no e-commerce, no pricing table, no client login, no search, no map, no video player, no testimonial carousel beyond the single pull-quotes, no team grid beyond the leadership link, no blog index, and no contact form beyond the newsletter field. Do not invent any of these. There is also no dark mode; the ivory ground is constant from loader to footer.

## Build
Build one static page with semantic landmarks: header navigation, main sections in the order above, and footer. Use CSS custom properties for the seven palette colours. Implement the smooth-scroll container, hide-on-scroll navigation, hero slider with drag and arrows, featured drag strip with momentum easing, loader counter, and newsletter confirmation in vanilla script or a small framework; no build step is required. All imagery is labelled placeholder boxes with descriptive text and a subtle sand or brass-tinted fill so the layout reads correctly without photography. Keep the script resilient: if scripting fails, all copy, captions, and links remain visible and the loader does not block the page.

## Verify
Check at 1440 by 900 and at 390 by 844: the loader dismisses, the navigation hides on downward scroll and returns on upward scroll, both sliders advance by arrow and drag with counters updating, captions never collide with controls, the menu opens and closes on mobile, the newsletter confirms without navigation, and no horizontal scrollbar appears. Confirm every link and email uses a `.example` target, every placeholder is labelled, only the seven palette colours appear, and reduced-motion settings calm the parallax and slider drift. Finally, read the page top to bottom and confirm the section order matches this specification exactly.
