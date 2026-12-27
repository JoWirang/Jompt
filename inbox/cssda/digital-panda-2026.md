---
title: Velvet Badger Studio
sourceUrl: https://www.digitalpanda.com
siteType: Agency & Studio
author: tole
tags: creative-agency, violet-editorial, case-studies, team-carousel, playful-motion
---

# Velvet Badger Studio — Creative Agency Homepage

## Role

You are a senior front-end engineer and motion designer rebuilding, from scratch, the homepage of a fictional independent creative agency called **Velvet Badger Studio**. The reference character is a playful, award-calibre agency homepage: a near-black violet ink on a soft off-white lilac canvas, an oversized serif-and-sans statement hero with a voxel-style mascot head rendered as a labelled placeholder canvas, a scrolling row of client wordmarks, a two-part manifesto chapter that flips between a retro pixel-screen treatment and a clean modern treatment, three large featured case studies with pill-shaped discipline tags, three expanding service rows, a rotating disc carousel of team portrait cards with a running sentence of after-hours hobbies, three journal article rows, and a tall footer opened by a huge invitation line. Every brand, client, person, hobby, address and sentence in your build is the fictional copy supplied in this specification. Do not copy any real studio name, client name, person, email, phone number or sentence from anywhere else; if a detail is not specified here, invent neutral placeholder content in the same register or omit it.

## Goal

Produce one self-contained, production-quality homepage that reproduces the structure, proportions, palette, typography scale and motion character described below at desktop (1440×900), tablet and mobile (390×844) sizes. The page must feel warm, witty and precise at once: huge confident statement type, tiny uppercase micro-labels, hairline rules, rounded pill tags and buttons, generous vertical rhythm, and scroll choreography in which headlines reveal line by line, case-study thumbnails wipe open with a clip-path, and the team disc rotates through portrait cards. Smooth scrolling, a full-screen menu overlay, an expanding contact panel with a real form, hover colour shifts on every nav link, and a client-logo marquee are all part of the goal, not optional decoration. All imagery is labelled placeholder boxes; no external image, video or font file is required to complete the build.

## Rules

- Use only the fictional copy in this specification. Invented clients, invented people, invented hobbies, invented contact details on the `.example` domain only.
- Media are labelled placeholder boxes with visible captions such as `[Placeholder: voxel mascot head, three-quarter view]`; never hotlink a real photograph, logo or video.
- No cookie banner, no consent wall, no marketing popup, no newsletter modal, no chat widget.
- Keep the palette to the seven measured values in §1. Do not introduce additional hex colours; derive tints with opacity over those values instead.
- Describe type by character only and use system font stacks that match that character; do not load or name proprietary typefaces.
- Motion timings come only from the §8A Motion Table. Where the table says `not recorded`, either omit the animation or use a plain fade and label the duration as your own choice in code comments; never present an invented number as measured.
- The contact form is front-end only: validate required fields, show the success and error states described below, and never submit anywhere.
- Respect `prefers-reduced-motion`: stop the marquee, the disc rotation and all scroll reveals, and show every section in its final state.
- Every interactive element is reachable by keyboard, has a visible focus ring in the violet accent, and keeps its label readable at 390px wide.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Ink, near-black violet, for body text, dark panels and the footer ground: `#05010e`
- Canvas, soft off-white lilac, for the page ground and light text on dark: `#fcfbff`
- Accent violet, for links on hover, focus rings, active tags and small highlights: `#7a27f8`
- Deep violet, for primary buttons and the contact panel ground: `#641ed2`
- Darkest violet, for the menu overlay ground and gradient depth behind the mascot: `#3b188e`
- Signal green, used sparingly for availability dots, success states and one tag family: `#39c539`
- Pale lilac wash, for card fills, tag pills and alternating section grounds: `#f6efff`

Type character, three voices plus a novelty voice. First, a warm humanist sans for body copy, nav links and buttons, set tight with slightly rounded terminals; body sizes step from 14px small text through 16px regular text. Second, an elegant high-contrast editorial serif for the giant statement lines, section headlines and italic accent words inside sans headlines; serif sizes step from 32px pull-quotes through 48px and 56px display lines, always with tight leading near 1.0 and slight negative tracking. Third, a chunky geometric display sans for the wordmark and the largest footer invitation, heavy weight, uppercase where noted. Fourth, a pixel monospace novelty face used only inside the retro-screen manifesto treatment and for tiny coordinate-style labels, uppercase, letterspaced. Micro-labels everywhere are 12px uppercase sans with wide tracking. Buttons and tags are 12px uppercase sans. Headline hierarchy: one hero statement, then section titles in mixed serif italic and sans, then 28px sans card titles, then 14px body.

Layout system: a 12-column grid with 8px gutters and 20px page margins on desktop, shrinking margins on smaller screens. Corner radii step 4px, 8px, 14px and 20px; pills are fully rounded. Vertical section spacing steps through 80px, 120px, 160px and 200px at the largest breaks. Hairline rules separate almost every row and column group.

## §2 Header, menu overlay and contact panel

A fixed header sits over the hero: left, four small uppercase nav links — Work, Studio, Services, Journal; centre or left-of-centre, the Velvet Badger wordmark lockup with a small square mascot glyph placeholder; right, a pill button reading "Let's talk". Nav links shift colour to the accent violet on hover (timing in §8A). On narrower screens the four links collapse behind a Menu control with a nine-dot grid icon; the pill button remains visible.

Opening Menu reveals a full-screen overlay on the darkest violet ground. Inside, four large accordion rows — Work, Studio, Services, Journal — each expanding to sub-links with a one-line description and a small media placeholder at the side: for example Work expands to Case Studies ("A close look at selected projects") and Gallery ("A wall of recent frames"); Services expands to Design, Development and Motion, each with its own short description. A Close control sits at the top right. Rows expand and collapse with the measured accordion timing in §8A.

"Let's talk" opens a contact panel, deep violet ground, headed "Tell us about the project" with the line "Book a short discovery call and start the conversation." The form asks, in order: "What can we do for you?" as selectable chips — Web design, App design, Branding, Motion, Other; "Project timeline" as radio chips — 3 months, 6 months, 12 months, Longer, Not sure yet; then Name, Email, Phone number, Company and Message fields, each labelled, each required, each showing "This field is required" in the signal colour family when submitted empty. The submit pill reads "Send message" with a right arrow. On valid submit, replace the form with "Thank you — your note is with the studio." On a simulated failure state, show "Something went wrong. Please try again." A Close control returns to the page. No data leaves the browser.

## §3 Hero statement and client marquee

The first viewport is the canvas colour with a soft violet radial glow behind a large voxel-style mascot head placeholder, labelled `[Placeholder: voxel mascot head, gently turning]`, positioned right of centre on desktop and above the headline on mobile. The single hero headline, set in large serif with italic accent words, reads: "We are the creative partner for brands that love their customers — and we make the moments that prove it." Words reveal in staggered lines on load; the exact reveal duration is `not recorded`, so keep it gentle and honour reduced motion. Under the headline, a micro-label reads "Trusted by:" followed by a horizontally scrolling marquee of eight fictional client wordmarks as text placeholders: Northwind Bank, Helio Health, Cartwheel, Fernway, Alto Labs, Brightline, Kite & Co, Meadowpay. The marquee loops seamlessly with the measured 30000ms linear timing in §8A and pauses on hover and under reduced motion. A small scroll cue sits at the bottom edge.

## §4 Manifesto: retro screen, then clean screen

Two stacked statement chapters present the same content twice, first as a playful retro treatment, then clean. The retro version sits inside a pixel-screen frame: dark ground, pixel monospace labels, scanline texture drawn with repeating gradients, and stat lines such as "9 YEARS AND COUNTING", "412 YEARS OF COMBINED EXPERIENCE", "ONLINE ACROSS 4 TIME ZONES — EAST, CENTRAL, PACIFIC, CENTRAL EUROPEAN" and "FLUENT IN 11 LANGUAGES, INCLUDING HTML AND JAVASCRIPT". The clean version repeats those stats in the editorial serif and humanist sans on the pale lilac wash, each stat separated by hairlines, followed by the three-line manifesto in large serif: "Good design solves problems. Great design moves hearts. We do both." with "moves hearts" in italic accent violet. Stats count or fade in on scroll; that duration is `not recorded`. On mobile both chapters stack in one column and the pixel frame keeps its border but loses side decorations.

## §5 Featured case studies

Section head: micro-label and title "Featured case studies", with a "See more of our work" pill link and arrow at the right. Three large case rows follow, alternating thumbnail and text sides on desktop, stacking on mobile. Each row has a wide thumbnail placeholder with a hover clip-path wipe (measured timing in §8A), pill discipline tags above the title, a 28px title, a two-to-three-line summary and a "View project" text link with arrow. Fictional entries:

1. "A calmer banking app for Northwind Bank" — tags: UX design, UI design, Illustration, Motion, Strategy. Summary: "As design leads on a full rebuild of the bank's web and mobile platform, we shaped one accessible, modern experience from user-tested flows, a consistent visual language and careful detail."
2. "A motion system for Helio Health" — tags: Motion, Design system, 3D. Summary: "A health platform needed its identity to move as confidently as it reads. We delivered a toolkit of animated assets, templates and guidance the in-house team still uses daily."
3. "A bolder identity for Cartwheel" — tags: UX design, UI design, Illustration, Animation. Summary: "Refreshing a fast-growing marketplace meant a visual identity as bold as it is clear — industry-leading on the shelf, friendly in the hand."

Thumbnail placeholders are labelled with the fictional client and scene, for example `[Placeholder: phone in hand showing a route map]`. Tag pills use the pale lilac wash with ink text; the first tag in each row may use the signal green wash.

## §6 Services

Section title "What we do". Three full-width expanding rows — Design, Development, Motion — each with a large title, a one-line promise, a list of sub-disciplines as small pills or a two-column list, and a media placeholder showing a mascot scene. Fictional copy: Design — "We design intuitive, engaging web experiences, mobile apps and visual identities." Sub-items: Brand design, Experiential design, Web experiences, App design, Design systems, Illustration and 3D, Visual identity. Development — "We push the technology to its edge, then build experiences that feel effortless, secure and fast." Sub-items: Web development, App development, Front-end, Back-end, Immersive 3D. Motion — "We tell stories through animation, bringing flat, dimensional and web experiences to life." Sub-items: Explainer and promo films, Content creation, Motion graphics. Rows expand on click and on keyboard activation with the measured accordion timing; only one row needs to be open at a time, and the first starts open. Below the rows, a centred pill reads "Let's discuss your needs" with an arrow, opening the contact panel from §2.

## §7 Team disc and journal

Team chapter on the ink ground with light text. Title in mixed serif: "Proud to be a whole burrow." with a supporting line "Yes — that really is the collective noun we chose for ourselves." Below, a large rotating disc carousel: portrait placeholder cards arranged around a circular track, one card emphasised at the front, with previous and next arrow buttons at the sides. Each card shows a labelled portrait placeholder, a fictional name, a role and an after-hours hobby. Use at least eight invented people, for example: Mara Ellison, Lead 3D, "Lifting weights six days a week"; Tomas Reyes, Graphic Designer, "Building scale models with tweezers"; Ines Kova, Staff Designer, "Touring as a roadie for a metal band"; June Hartley, Lead Product Designer, "Sewing entire outfits from scratch"; Priya Nair, Content Writer, "Churning small-batch ice cream"; Leo Martins, Marketing Strategist, "Running a weekend makeup studio"; Ana Petrova, Senior Designer, "Trail running before sunrise"; Sam Whitfield, Lead Developer, "Making beats instead of sleeping". Under the disc, a running sentence updates with the active card: "When we are not in the studio, we are …" followed by the active hobby, then a rotating list of the other hobbies separated by commas and ending "etc." The front portrait fades with the measured opacity timing in §8A; the disc rotation duration itself is `not recorded`, so advance on button press and on a slow, pausable interval only if reduced motion is off. Disabled arrow states fade with the measured 200ms opacity timing.

Journal chapter back on the canvas ground. Title "Our latest thoughts", previous/next arrows, and three article rows, each with a date, a serif title, a two-line excerpt, tag pills and a "Read more" link. Fictional entries: "4 December 2026 — Is sameness flattening the web?" with tags AI, Industry trends, Branding; "6 October 2026 — Meaning and machines: AI in design" with tags AI, Industry trends; "6 September 2026 — Better client experiences start with stronger project management" with tags Business, Industry trends, Founder tips. Excerpts are two invented sentences each, in the studio voice, never copied from a real publication.

## §8 Footer

Footer on the ink ground. It opens with a huge invitation in the display sans and serif italic mix: "Love your customers? Get in touch." Beneath it, contact lines in large type: `hello@velvetbadger.example` and `+1 555 014 2288`. Then a multi-column link grid with hairline separators: Work (Case studies, Gallery), Studio (About us, Journal, Contact), Industries (Fintech, Web3, Healthcare), Design (Design discovery, Web experiences, Design systems, Illustration and 3D, Visual identity), Development (Web development, Ecommerce, Immersive 3D), Motion (Explainer and promo films, Content creation), Social (LinkedIn-style, Behance-style, Dribbble-style and Instagram-style text links, all pointing to `#`), and Elsewhere (two award-directory text links and a partner-network line, all fictional). Two small badge placeholders sit near the bottom, labelled `[Placeholder: partner badge]` and `[Placeholder: network badge]`. The very bottom row carries the wordmark again at large scale, a copyright line with the fictional studio name and year, and a "Back to top" link. Footer links shift to accent violet on hover with the nav timing in §8A.

## §8A Motion Table

Only measured values appear below. Sources are ranked: live animation events first, then stylesheet declarations, then script literals. Anything not observed is written as `not recorded`.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover on / off | Header nav links, desktop | Colour shift to accent violet and back | 200ms | ease |
| Hover on / off | Header nav links and menu links, mobile | Colour shift to accent violet and back | 350ms | ease |
| Scroll into view / hover | Case-study thumbnail frame | Clip-path wipe revealing the thumbnail | 400ms | ease |
| Load / scroll | Mascot head placeholder canvas | Transform settle into place | 1000ms | ease |
| Carousel change | Front team portrait | Opacity crossfade | 600ms | ease |
| Carousel change | Team accent sentence | Colour shift | 350ms | ease |
| State change | Disabled carousel arrow | Opacity fade | 200ms | ease |
| Load | Hero background canvas | Scroll-linked fade-out keyframes | 5ms | linear |
| Continuous | Client wordmark marquee | Horizontal loop, infinite | 30000ms | linear |
| Click | Menu and service accordion rows | Grid-row expansion with padding | 450ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Click | Accordion inner content | Opacity and transform rise, 150ms delay | 600ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Expanding media strip | Width growth with filter change | 350ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page transition | Full-screen cover panels | Cover and uncover keyframes | 600ms | cubic-bezier(.76, 0, .24, 1) |
| Hover | Generic links and buttons | Colour shift | 200ms–350ms | ease |
| Scroll | Headline line reveals | Staggered line rise | not recorded | not recorded |
| Scroll | Manifesto stat entrances | Fade / count-in | not recorded | not recorded |
| Interval / click | Team disc rotation | Card advance around the disc | not recorded | not recorded |
| Script literals | Unmapped timeline tweens | Durations 300ms, 320ms, 500ms, 600ms, 700ms appear in scripts without a confirmed element mapping | not recorded per element | power-style easings, mapping not recorded |

Smooth scrolling is present in character; its exact lerp value is `not recorded`, so use a gentle default and disable it under reduced motion. A loading spinner keyframe of 800ms linear exists in the stylesheet for form submission states only; do not add a page loader.

## Responsive

Measured stylesheet breakpoints are 991px, 767px and 479px, with reduced-motion variants throughout. At and below 991px: the header nav links collapse behind the Menu control, case rows and service rows stack, the team disc shrinks and its arrows move below the disc, and footer columns wrap to two per row. At and below 767px: hero type steps down, the mascot placeholder moves above the headline, manifesto stats become a single column, journal rows stack date over title, and section spacing steps down one level. At and below 479px: page margins narrow, tag pills wrap freely, the contact form chips wrap to two per row, footer columns become one per row, and the giant footer invitation wraps to three lines without horizontal scrolling. The layout was verified in character at 1440×900 and 390×844; intermediate widths between the breakpoints are `not recorded` beyond the stylesheet rules above, so interpolate spacing smoothly rather than inventing new breakpoints. Nothing may overflow horizontally at any width, and tap targets stay at least 44px tall on touch layouts.

## What does not exist

There is no pricing table, no checkout, no account or login, no search, no comment section, no newsletter signup, no chat widget, no cookie banner and no consent wall. There are no real client logos, no real photographs, no real team members and no real contact details; every such element is a labelled placeholder or fictional copy on the `.example` domain. There is no page loader beyond the small form-submit spinner, no autoplay sound, and no video with audio; any motion media is a muted labelled placeholder. Sub-pages such as individual case studies, the journal index and the studio page are linked in character only and are not part of this build.

## Build

Build one self-contained page with semantic landmarks: header, nav, main with one section per chapter above, and footer. Use CSS custom properties for the seven palette values and the spacing and radius steps. Implement the menu overlay and contact panel as accessible dialogs with focus trapping, Escape to close, and focus returned to the opener. Implement accordions with real buttons and `aria-expanded`. Implement the marquee with a duplicated track and `aria-hidden` on the duplicate. Implement the team disc as a list of cards positioned by transform, with buttons for previous and next and an `aria-live` polite region for the running hobby sentence. Use IntersectionObserver for scroll reveals, a clip-path transition for case thumbnails, and requestAnimationFrame only where the disc or mascot needs it. Keep every timing from §8A in named constants so the measured values are auditable in one place. No build step, framework or external asset is required; system font stacks matching the described character are sufficient.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, menu overlay and contact panel open, trap focus and close with Escape; form validation messages appear per field and the success state replaces the form; hero headline, mascot placeholder and marquee render without overlap and the marquee loops seamlessly; both manifesto treatments show identical stats; three case rows show tags, titles, summaries and the clip-path hover; service rows expand one at a time; the team disc advances with both arrows, updates the hobby sentence and disables arrows at the ends if you choose finite travel; journal rows and footer columns wrap without horizontal scrolling. Confirm only the seven palette hex values appear in the stylesheet, no real brand, client, person or contact detail appears anywhere, every image area is a labelled placeholder, reduced-motion mode stills the marquee, disc and reveals, and every duration in code matches §8A or is marked as an unmeasured choice. Finally, tab through the whole page and confirm a visible violet focus ring on every interactive element in a logical order.
