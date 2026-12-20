---
title: Fernwick Digital
sourceUrl: https://madebyshape.co.uk
siteType: Agency & Studio
author: agot
tags: web design agency, branding, lime accent, dark mode, showreel
---

# Fernwick Digital

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional independent web design and branding agency called Fernwick Digital. Everything you need is in this document: layout, copy, palette, type, motion values, responsive behaviour and the list of things that must not appear. Do not fetch, copy or imitate any real website, logo, photograph, video or text beyond what is written here. Where this specification gives a measured millisecond value or an easing curve, use that exact value; where it says "not recorded", choose a sensible implementation and keep it subtle rather than inventing a showy effect.

## Goal

Build one self-contained homepage that feels like a confident, friendly northern-English digital studio: a huge grotesque headline with a waving-hand glyph, a looping showreel, an oversized project index split across two staggered columns, an expertise list, a testimonial video card, a blog carousel, a playful "ask an AI about us" strip, and a footer with a giant call to action. The page must support a light theme and a dark theme with a toggle, a mega-menu header that hides and returns with scroll direction, a rotating sticky contact badge, a custom drag cursor over carousels, and buttery transform-based hover states driven by one signature easing curve. The result should read as a real agency homepage a visitor could browse end to end, not a wireframe.

## Rules

- Fictional everything: the agency is Fernwick Digital, based in the fictional city of Millchester. Every person, client, project, address and statistic in this document is invented; keep them invented. Contact details use the reserved example domain in mid-sentence, for example write to hello@fernwick.example and the link still reads naturally.
- No real brand names, no real client names, no real photographs of people. Team and testimonial portraits are labelled placeholder panels (initials on a tinted ground), never stock faces presented as real staff.
- Amounts, years and counts that appear in copy are written as words where they are quantities in prose (for example "ten people", "four weeks"); calendar years and read-times may stay numeric because they are labels, not amounts.
- No currency symbols and no prices anywhere. This is an agency brochure page, not a shop.
- One signature easing curve, cubic-bezier(0.135, 0.9, 0.15, 1), drives almost every transition. Do not substitute generic ease curves for it where this specification names it.
- Motion must respect prefers-reduced-motion: looping rotation, waving, bouncing and autoplay video all stop, and reveal states land instantly at their final values.
- The page is a single self-contained build: no external fonts, images or scripts are required. Use system font stacks and CSS-drawn or inline-SVG media placeholders with descriptive labels.
- Accessibility is part of the build, not polish: visible focus rings, aria labels on icon buttons, a skip link, sufficient contrast in both themes, and keyboard-operable menus and carousels.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and used exactly:

- Ink: #010202 (near-black body text on light ground).
- Paper: #f5f5f5 (light section ground) and pure white #ffffff for cards.
- Lime primary: #d9ff8d (primary-500), deepening to #d0ff71 (primary-600, the hover and cursor-disc colour) and #a6cc5a (primary-700 for pressed states). Lime is the single accent; it appears on pill buttons, the drag cursor disc, tag chips, hover fills and the rotating contact badge.
- Dark grounds: #0e0f11 and #1a1b1e (dark-theme section and card grounds), with #343535 as the raised dark surface.
- Greys: #e2e2e2 hairlines and chip grounds, #999a9a muted text, #676767 secondary text on light ground.
- A blue #2563eb exists only as a focus-ring colour; it is never a decorative fill.

Dark theme is a first-class theme, not an inversion filter: grounds swap to #0e0f11 / #1a1b1e, text swaps to white and #e2e2e2, hairlines darken, and the lime accent stays identical so the brand colour survives the toggle. The toggle persists for the session and respects the operating-system preference on first load.

Type: a warm grotesque sans in the spirit of a licensed studio grotesk, falling back to ui-sans-serif, system-ui, "Segoe UI", Roboto, Helvetica, Arial. Body letter-spacing is -0.025em, antialiased, line-height about 1.5. Headlines are the same family at weight 500 to 600, tight leading (1.02 to 1.1), sizes fluid with clamp(): the hero headline runs from about 40px on a phone to about 88px on desktop; section headlines from 32px to 64px; the footer call to action up to about 96px. Eyebrow labels are 12px to 13px, uppercase, letter-spacing 0.08em, in #676767. Buttons are 15px to 16px, weight 500. Project titles are 28px to 40px. Body copy is 16px to 18px, never below 14px for real content. Numbers in the project index (years, read-times) use tabular figures where the stack allows.

Spacing rhythm: page gutters 20px on mobile, 40px at tablet, 64px and up on desktop, with content capped near 1600px. Sections breathe with 96px to 160px of vertical padding on desktop, 64px on mobile. Corner radii are generous: cards 16px to 24px, media 16px, pills fully rounded, the drag cursor a perfect circle.

## §2 Header, mega menu and sticky contact badge

The header is fixed, transparent over the hero, and gains a paper (or dark-ground) background with a hairline once the page scrolls. Left: the wordmark "Fernwick" with a small lime disc dotting the final letter. Centre-right on desktop: Services, Work, About, Blog, Contact, then a dark-mode toggle icon button and a lime pill button "Start a project". A small superscript count, thirteen, sits beside Services to hint at the service list length.

Services and About open mega-menu panels on hover or focus: a wide rounded panel dropping from the header with two columns of links, each link a bold title over a one-line description ("Web Design — Deliver your business to a wider audience", "Content Management — The most reliable way to build a website", "Branding — Creating brands you are proud of", "Search Optimisation — Get your brand seen online", "Commerce Builds — A custom store in four weeks"), plus a footer row "View all services" with the line "We do not stop there — check out everything we offer". The About panel lists About us, Meet the team, Culture and Testimonials with the same title-plus-description pattern, and a showreel teaser card ("Watch our showreel — a snippet of our work in under a minute"). Panel entrance is a transform and opacity transition over 900ms on the signature curve, from translateY(-16px) and opacity 0 to rest; measured rendered values confirm 900ms cubic-bezier(0.135, 0.9, 0.15, 1) for these panels.

Header hide-and-return: scrolling down past about 400px slides the header up out of view; scrolling up, or returning near the top, slides it back. The slide is a transform transition on the signature curve; the exact header duration was not separately recorded, so use 500ms and keep it smooth rather than snappy.

On mobile the nav collapses to a hamburger that opens a full-screen menu: big stacked links (Services, Work, About, Blog, Contact), the count thirteen beside Services, a "Start a project" pill, and a close button. The menu panel slides and fades; exact timing not recorded, use the 900ms signature curve for the panel and stagger the links by about 60ms each.

Sticky contact badge: fixed bottom-right, a circular badge with rotating circular text "Have a look around" around an eye glyph, visible only after the visitor scrolls past roughly the first third of the viewport height, and hidden again within the final thousand pixels before the footer so it never collides with the footer call to action. The circular text rotates in direct proportion to scroll position (rotation in degrees equals scrollY divided by ten), so it is scroll-linked, not time-based. The badge container fades and scales between opacity 0 with pointer-events none and opacity 1 over 900ms on the signature curve, as measured in rendered capture. It is hidden below the medium breakpoint.

## §3 Hero

The hero opens with a small greeting line, "Hiya, we are Fernwick" followed by a waving-hand glyph that actually waves: a 2000ms linear infinite keyframe rotation, transform-origin bottom right, rotating through 0deg, 14deg, -8deg, 14deg, -4deg, 10deg, 0deg across the cycle with pauses implied by the keyframe spacing. This waving animation was confirmed in rendered capture at 2000ms linear.

Below it, the H1 in three stacked lines: "A web design and / branding agency / in Millchester", each line ending with a small inline visual chip — a rounded media pill (about 1.6em wide, 0.9em tall) holding a looping muted video placeholder or a team-photo placeholder — so the headline reads as type interrupted by moving pictures. The chips are decorative; the H1 text remains clean for screen readers. Under the headline, two buttons: a lime pill "View our work" and an outline pill "Meet the team". A portrait-format showreel video panel sits to the right or below on mobile, autoplaying muted and looping with playsinline, object-fit cover, rounded 16px, with a play/pause and mute/unmute control pair appearing on hover or focus. If video cannot autoplay, the poster placeholder and a play button show instead.

Hero entrance choreography beyond the waving glyph was not recorded frame by frame; implement a restrained staggered rise (opacity 0 and translateY(24px) to rest, 900ms signature curve, 90ms stagger per line) and label it in code as an interpretation, not a measurement.

## §4 Who we are

A two-column intro: left, an eyebrow "Who are we?" and a large statement headline, "An independent web design and branding agency in Millchester, set up in 2010, who care, build relationships, have industry experience, and win awards." Selected phrases ("web design", "branding agency") carry a lime underline highlight. Right, a short paragraph and two text links with arrow glyphs, "About Fernwick" and "Meet the team". A wide studio photograph placeholder (labelled, no real people) spans the section width below, rounded 24px, with a slow scale on scroll into view; the exact parallax amount was not recorded, keep it under six percent.

## §5 Project index, two staggered columns

Eyebrow "Our work", headline "Take a look at our projects", then a two-column project grid where the right column is offset downward by about 120px on desktop so the columns stagger. Four projects, each a large media card (image or muted looping video placeholder, 4:3, rounded 16px) over a row of tag chips, a year, a client name and a one-line descriptor:

1. Tags Branding, Website, Search; year 2023; "Harlow Vane" — "Refreshing a broadcaster's digital presence".
2. Tags Website, Search, Brand Repositioning; year 2024; "Alder & Co. Studios" — "A workplace consultancy creating inspiring environments".
3. Tags Commerce, Website; year 2024; "Ninth Degree" — "Furniture designed to the greatest extent".
4. Tags Website; year 2024; "Yonder Talent Group" — "Redefining a leading global talent group".

Tag chips are small pills on #e2e2e2 (dark: #343535); when a project has more tags than fit, a final chip reads "+ 1". Between the columns, twice, an interstitial card asks "Like what you see?" with a "Contact us" arrow link. Hovering a project card scales its media to 1.10 over 700ms on the signature curve while an arrow disc rotates 45 degrees and slides in; the card title nudges 12px right. These hover transforms use the utility durations measured in the stylesheet (300ms, 400ms, 500ms, 700ms variants all appear; media scale uses the longest, 700ms). On touch devices the hover states simply do not apply and the whole card is the link.

## §6 Expertise list

Eyebrow "Our expertise", headline "How we take your business to the next level", a supporting sentence about helping businesses take the next step, and a "See all services" link. The services render as a large interactive list — Brand Identity, Websites, Search Optimisation, Content Management, Commerce — each row a huge word (40px to 72px) with an index number. On desktop hover, a floating media preview follows the cursor within the list and swaps per row; the preview is a rounded 16px panel about 320px wide. The follow behaviour was observed in structure but its exact easing was not recorded; implement with a lerped follow (about 0.12 per frame) and a 400ms opacity/scale entrance on the signature curve. Rows also shift their label 12px right and turn lime-underlined on hover over 400ms. On mobile the list is plain stacked rows with small thumbnails, no cursor preview.

Beside the list, a founder video card: portrait placeholder, caption "Hear from Tom" and "Co-founder of Fernwick", with play/pause and mute controls. It opens the same modal video player described in §9.

## §7 Testimonial

A full-width testimonial band: a large quote, "Fernwick created something better than I ever could have imagined", attributed to "Priya Nair, Co-founder, Stoneletter Press", with a portrait placeholder, a "Play video" button that opens the modal player, and a "View more testimonials" link. The quote is set at 40px to 64px, weight 500, with the attribution in 14px muted text. A subtle marquee or crossfade between two copies of the quote was present in structure; exact timing not recorded — implement a gentle 600ms crossfade if rotating, or a single static quote. Do not invent star ratings; a reviews badge placeholder may sit beside the attribution.

## §8 About copy, blog carousel and AI strip

Sharing-the-love section: headline "A web design agency in Millchester that cares about you and your brand, no matter the size or what industry your business is in." Then two paragraphs of honest agency copy: founded in 2010, award-winning, specialising in web design, branding, commerce, digital marketing and organic search; a preferred content management system rather than the usual default, with verified partner status; commerce builds every week on an intuitive platform; and an invitation to get in touch, closing with an "About Fernwick" link. Keep the tone plain and confident, no superlative stuffing.

Blog: eyebrow "Blog", headline "The latest from our design studio", a "View the blog" link, and a horizontal carousel of article cards with Previous/Next round buttons. Cards show a media placeholder, a read-time label ("2 min read", "6 min read", "10 min read", "4 min read"), a title and a two-line excerpt. Sample fictional posts: "Why did a rival agency choose Fernwick?", "Our culture, our values and our studio", "Why have we not upscaled our agency?", "Why our studio outside the city works for us", "Types of clients we want to work with", "Why I chose to work for a small design agency". The carousel is a swipeable track; rendered capture measured its wrapper transition at 8000ms linear during an auto-advance, which indicates a slow continuous auto-scroll rather than snappy paging — implement auto-advance that pauses on hover, focus or touch, with manual buttons paging by one card over 500ms on the signature curve. Over the carousel on desktop, a custom drag cursor appears: a 96px lime disc (#d0ff71) with the word "Drag", scaling from 0 to 1 over 600ms on the signature curve (rendered capture measured the disc transition at 900ms base with a 600ms duration utility; use 600ms), following the pointer with pointer-events none, hidden below the extra-large breakpoint. Pagination bullets, where shown, transition opacity over 300ms and transform over 200ms, per the carousel library styles measured in the stylesheet.

AI strip: a playful band, headline "See what AI has to say about us", with four pill buttons naming generic assistant categories ("Assistant One", "Assistant Two", "Assistant Three", "Assistant Four" — do not use real product names) that would open an external chat with a prefilled question. In this build they are inert links to "#" with an explanatory aria label. Below, an oversized repeating wordmark strip and a cheeky back-to-top line, "Gone too far? Send me back up" with an upward-pointing hand glyph that bounces (1000ms infinite bounce keyframe, confirmed in rendered capture) and smooth-scrolls to the top.

## §9 Modal video player

Showreel, founder and testimonial videos open a modal: dark overlay, centred 16:9 player, close button top-right, play/pause and mute/unmute controls. The overlay fades in; exact timing not recorded, use 300ms opacity and a 500ms signature-curve scale from 0.96. Escape closes, focus is trapped while open and returned to the trigger on close, and body scroll locks. Videos themselves are labelled placeholders in this build; the controls must still toggle their pressed states and labels ("Play video" / "Pause video", "Mute video" / "Unmute video").

## §10 Footer

The footer opens with the giant question "Do you like what you see?" and a lime pill "Start a project". Below, three link columns — Learn (About, Culture, Testimonials, Processes, FAQs, Branding FAQs, Blog), Explore (Home, Work, New, Services, Careers, Sectors, Contact) — and a contact column: "Get in touch", a fictional phone number written as words-and-digits placeholder text is not required; instead show "Write to hello@fernwick.example" mid-sentence, the fictional address "One Willowfield Park Avenue, Millchester" (invented street, keep it invented), and the line "Crafting since 2010". A rotating circular badge (the slow spin: 14000ms linear infinite rotation, confirmed in rendered capture) decorates the footer corner. Legal row: copyright line with the current year, "All rights reserved", and a "Privacy policy" link with a wry parenthetical "(you really care?)". Footer link hovers shift colour to lime-700 on light ground and slide 4px right over 300ms.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Waving-hand glyph, rotate | 0deg → 14deg → -8deg → 14deg → -4deg → 10deg → 0deg, origin bottom-right, infinite | 2000ms | linear | CSS keyframes + CDP rendered |
| Always | Footer rotating badge, rotate | 0deg → 360deg, infinite | 14000ms | linear | CSS (.animate-spin-slow) + CDP rendered |
| Always | Back-to-top hand glyph, translateY bounce | rest → -25% → rest, infinite | 1000ms | linear (utility default) | CSS (.animate-bounce) + CDP rendered |
| Hover / focus | Mega-menu panel, transform + opacity | translateY(-16px), opacity 0 → rest, opacity 1 | 900ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CDP rendered + CSS utility |
| Scroll past one-third viewport | Sticky contact badge container, opacity | opacity 0, pointer-events none → opacity 1 | 900ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CDP rendered + inline script logic |
| Scroll (linked) | Sticky badge circular text, rotate | rotation = scrollY / 10 degrees, continuous | scroll-linked | none (direct mapping) | Inline script in HTML |
| Scroll down past 400px / scroll up | Header, translateY | visible → translated up out of view → visible | not recorded (use 500ms) | cubic-bezier(0.135, 0.9, 0.15, 1) | HTML state logic; duration not recorded |
| Hover (desktop) | Project card media, scale | 1 → 1.10 | 700ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CSS utility classes in HTML |
| Hover (desktop) | Project card arrow disc, rotate + translate | rotate 0, offset → rotate 45deg, in place; opacity 0 → 1 | 400ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CSS utility classes in HTML |
| Hover | Buttons and links, background / colour | rest → lime #d0ff71 fill or lime text | 300ms to 500ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CSS utility classes in HTML |
| Carousel auto-advance | Blog carousel wrapper, transform | continuous slow translate | 8000ms | linear | CDP rendered |
| Carousel paging | Pagination bullets, opacity / transform | inactive → active | 300ms opacity, 200ms transform | default | CSS (carousel library styles) |
| Pointer over carousel (xl screens) | Drag cursor disc, scale | scale 0 → 1, 96px lime disc | 600ms | cubic-bezier(0.135, 0.9, 0.15, 1) | CDP rendered + CSS utility |
| Video loading | Carousel / video preloader spinner, rotate | 0deg → 360deg, infinite | 1000ms | linear | CSS keyframes |
| Hover (desktop) | Expertise list floating preview, opacity / scale / position | hidden → visible, lerped cursor follow | 400ms entrance; follow not recorded | cubic-bezier(0.135, 0.9, 0.15, 1) | Structure observed; follow easing not recorded |
| Click play | Modal video overlay, opacity + scale | opacity 0, scale 0.96 → opacity 1, scale 1 | not recorded (use 300ms / 500ms) | cubic-bezier(0.135, 0.9, 0.15, 1) | Controls in HTML; timing not recorded |
| Scroll into view | Section reveals, opacity + translateY | opacity 0, translateY(24px) → rest | not recorded (use 900ms, 90ms stagger) | cubic-bezier(0.135, 0.9, 0.15, 1) | Interpretation; library present in JS bundle, values not recorded |
| Theme toggle | Grounds and text colours | light palette → dark palette | not recorded (use 300ms) | cubic-bezier(0.135, 0.9, 0.15, 1) | Dark-variant classes in HTML |

Library note: the reference bundle includes a scroll-animation library and a carousel library; in this build use IntersectionObserver plus CSS transitions for reveals and a small custom carousel, or the free equivalents (GSAP with ScrollTrigger, Swiper) if preferred. No paid library is required. The autofill background hack present in the reference stylesheet (an effectively infinite background transition on autofilled inputs) is a browser-quirk workaround, not motion design; it may be included silently but must never be visible as animation.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, 1450px, 1800px and 2100px (min-width steps). Rendered mobile capture at 390 by 844 confirmed the H1 at 36px with no horizontal overflow. Below 1024px: single-column project grid without the stagger offset, expertise list without cursor preview, hamburger menu, sticky badge hidden below 768px, drag cursor hidden below 1280px. Hover-only states (media scale, arrow discs, mega menus) must have tap equivalents or simply not be required to reach content. The hero media chips inside the H1 shrink proportionally and never wrap the headline into overflow. Footer columns stack, the giant question scales down with clamp(), and tap targets stay at least 44px.

## What does not exist

- No pricing, no currency, no checkout, no booking form on this homepage; "Start a project" is a link, not an embedded form.
- No real client logos, real testimonials, real staff photographs or real video files; all media is labelled placeholder.
- No cookie banner, chat widget, newsletter popup or exit-intent overlay was recorded; do not add one.
- No search overlay was recorded on the homepage beyond a plain link; do not invent a full-screen search experience.
- No page-transition or preloader sequence was recorded; the page simply loads. Do not add a branded loader.
- No horizontal-scroll section, WebGL scene or canvas effect was recorded; motion is transform, opacity and video only.

## Build

Build a single page with semantic landmarks (header, nav, main, sections with aria-labelledby, footer), the sections in the order given, both themes via CSS custom properties switched by a data attribute on the root element, and the motion table implemented exactly. Keep JavaScript small and dependency-free unless you choose the named free libraries: header hide-on-scroll with direction detection, mega-menu hover/focus with a small close delay, mobile menu, theme toggle with session persistence, sticky badge visibility thresholds (show after one-third viewport, hide within the final thousand pixels) with scroll-linked rotation, expertise cursor preview with lerped follow on fine pointers only, blog carousel with auto-advance pausing on interaction, drag cursor on extra-large screens, modal video player with focus trap, and IntersectionObserver reveals. All copy is the fictional copy in this specification. Media placeholders are CSS/SVG panels with role="img" and descriptive labels such as "Showreel video placeholder" and "Studio photograph placeholder — team at work, no real people".

## Verify

- Signature easing cubic-bezier(0.135, 0.9, 0.15, 1) is the default transition curve; spot-check mega menu (900ms), badge fade (900ms), media scale (700ms), drag disc (600ms).
- Waving glyph loops at 2000ms linear with bottom-right origin; footer badge spins at 14000ms linear; back-to-top glyph bounces at 1000ms.
- Sticky badge appears only after one-third viewport scroll, disappears near the footer, and its text rotation tracks scrollY divided by ten.
- Header hides on scroll down past about 400px and returns on scroll up; mega menus open on hover and keyboard focus and close on Escape.
- Dark theme swaps grounds to #0e0f11 / #1a1b1e while lime #d9ff8d / #d0ff71 stays constant; toggle persists for the session.
- Blog carousel auto-advances slowly, pauses on hover/focus/touch, pages by button, and shows the 96px lime drag disc only on extra-large fine-pointer screens.
- Modal player traps focus, closes on Escape, returns focus, and its controls toggle labels correctly.
- At 390px wide the H1 is about 36px, nothing overflows horizontally, and all content is reachable without hover.
- With prefers-reduced-motion, looping animations and autoplay stop and reveals land instantly.
- No real brand, person, client, photograph, price or currency appears anywhere; contact email uses the example domain mid-sentence.
