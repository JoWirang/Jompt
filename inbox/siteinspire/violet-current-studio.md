---
title: Violet Current Studio
sourceUrl: https://www.razorfish.com/
siteType: Agency & Studio
author: tole
tags: agency, violet, carousel, editorial, bold
---

# Violet Current Studio

## Role

You are a senior front-end designer and developer building a single-page marketing site for Violet Current Studio, a fictional digital agency that helps ambitious brands read customer signals and turn them into loyalty. Work as if handing the finished page to a small studio team: clean semantic markup, a restrained component system, and motion that feels deliberate rather than decorative. Every name, headline, case study, article, address, and contact detail in this brief is invented for the build. Use labelled placeholder boxes for all photography and video; do not fetch stock imagery, do not embed third-party media, and do not reproduce any real campaign artwork.

## Goal

Create a bold, high-contrast agency homepage that opens with a full-viewport showcase carousel of three fictional case stories, moves into a manifesto about listening to customers, then presents a grid of selected work, a thought-leadership section with one featured report and two latest articles, and a large contact footer. The page should feel confident and editorial: black, white, and saturated violet fields; oversized serif-flavoured display headlines paired with a neutral grotesque sans for body copy and controls; pill-shaped calls to action; and slow, cinematic reveals in the hero. A visitor should understand within one screen that this studio pairs data intelligence with creative instinct, and should always have an obvious next step — read a case, explore the work, or start a conversation.

## Rules

- Build one self-contained page. No external fonts, no external images, no analytics, no embedded maps, and no social widgets.
- Use only the measured palette in §1. Do not introduce additional accent hues, gradients borrowed from elsewhere, or tinted shadows.
- Every email address and outbound link must use a `.example` address, for example `hello@violetcurrent.example` and `https://violetcurrent.example/work`. Never use a real domain.
- Media is always a labelled placeholder box with a visible caption such as “Placeholder — hero film, commuter platform at dawn”. Keep the aspect ratio the layout needs even though no real asset loads.
- Do not build a cookie or consent banner, a newsletter pop-up, a chat widget, or an age gate. None of those belong in this replica.
- Motion must use only the measured durations and easings in §8A. Where this brief says a timing is not recorded, do not invent one; use an instant state change or the nearest measured value already listed for the same component family, and note the choice in a code comment.
- Respect `prefers-reduced-motion`: disable the looping call-to-action pulse, the hero clip-path reveal, and image zoom, and show final states immediately.
- Keyboard access is mandatory: carousel previous/next controls, the menu toggle, every card link, and every pill button must be reachable, visibly focused, and operable without a pointer.
- Copy is fictional throughout. Do not reuse real client names, real article titles, real addresses, or real slogans anywhere in the page, its metadata, or its alt text.

## Replica Specification

The page is a single vertical document with five major movements: (1) a slim header with wordmark and menu toggle overlaid on the hero, (2) a full-height showcase carousel with three slides, (3) a manifesto block, (4) a selected-work grid of six case cards, (5) a thought-leadership block, followed by a contact footer with an oversized “Let’s talk” moment. Sections alternate between near-black, white, pale blue-grey, and violet fields so the scroll rhythm is unmistakable even with placeholder media. Content sits inside a wide container with generous edge insets; headlines are left-aligned except for the centred hero lockups and the centred footer call to action. Horizontal rules separate the work and articles sections from what precedes them. The overall impression is a large-agency homepage: minimal chrome, huge type, very few words per screen, and colour doing the persuading.

## §1 Palette and type

Measured colours, and the only colours allowed:

- Ink black `#000` — header text on light fields, footer field, body copy on white.
- Paper white `#fff` — light fields, text on black and violet.
- Signal violet `#9743ff` — primary accent field, hover background for dark pills, link hover colour.
- Deep violet `#841fff` — focus-state background and the darker end of the call-to-action pulse.
- Ultraviolet `#6e00f5` — focus foreground for text links on light fields.
- Mist grey `#e6e6e6` — quiet panel fills and the pale end of light focus states.
- Pale blue-grey `#e9eff2` — the manifesto / article panel field and its matching button background.

That is seven distinct values; use no others. Disabled text may use black at reduced opacity rather than a new grey. Borders are either black, white, or one of the violets at full strength; hairlines should not introduce a separate grey.

Type character, described without proprietary names: display headlines use a high-contrast, slightly old-style serif with tight leading — think editorial poster type rather than a book serif. Body copy, navigation, buttons, and captions use a neutral humanist-grotesque sans with open apertures. Headline scale is fluid: the largest display size runs from about 40px on small screens through a viewport-relative ramp to 70px with 80px leading at wide desktop widths. Secondary headlines sit near 30px ramping upward; card headlines are roughly 18px ramping to 24px with 28px leading at wide widths. Body copy is 16–18px. Small labels and legal text are 12–14px. Buttons are sentence-case sans, never tracked-out uppercase. Letter-spacing stays at normal values; the confidence comes from size and weight contrast, not tracking.

Shape language: calls to action are full pills with a 999px radius. Cards and media frames are essentially square-cornered; do not round image corners. The menu toggle is a bare two-line icon with no surrounding box. Focus rings are 2px outlines in deep violet on light fields and white on violet fields, offset so they never touch the glyphs.

## Header and navigation

The header is a slim bar laid over the top of the hero: the fictional wordmark “Violet Current” at the left as a text lockup (no logo image), and a two-line menu toggle at the right. On the opening slide the header furniture is white; when the page scrolls onto light sections it switches to black, and a violet variant is used where the header sits on the pale field. The toggle’s two strokes animate into an × when the menu opens (see §8A). Opening the menu reveals a full-screen overlay panel in ink black with large serif links — Work, Thinking, Studio, Careers, Contact — each row separated by a hairline, plus a small footer row inside the overlay with the fictional email `hello@violetcurrent.example` and three text-only social links pointing at `.example` addresses. The overlay must trap focus while open, close on Escape, and return focus to the toggle. No secondary mega-menu, no search field, and no language switcher: the chrome stays deliberately spare. A thin notification strip above the header is not part of this build.

## Hero showcase carousel

The hero fills the viewport height. Three slides rotate through fictional case stories; each slide is a full-bleed placeholder media field (labelled, with a duotone wash in one of the palette violets or black so slides are distinguishable without photography), a centred content lockup near the bottom of the frame, and a pill “Learn more” button. Slide headlines, all fictional:

1. “The Rebrand That Learned to Laugh” — supporting line: “How does an identity wobble become a content engine?” Media label: “Placeholder — hero film, mascot costume fitting”.
2. “Nostalgia, Recut for Confidence” — supporting line: “How do you show up for a generation when beauty culture steps backwards?” Media label: “Placeholder — hero film, retro photo booth”.
3. “Business-to-Business, Minus the Beige” — supporting line: “How does a modest sparkle scale to a global stage?” Media label: “Placeholder — hero film, warehouse light show”.

Each slide’s media begins clipped to a centred inset window (roughly 20vh vertical and 15vw horizontal inset) with the inner media scaled to 1.3, then the clip expands to full frame while the media settles to scale 1 and the lockup rises from below; measured timings are in §8A. Previous and Next arrow buttons sit at the left and right edges, vertically centred, with accessible labels “Previous” and “Next”. A small slide indicator (three dashes, the active one elongated and violet) sits under the lockup. Autoplay, if implemented at all, must pause on hover, on focus within, and under reduced motion; the autoplay interval itself is not recorded, so prefer manual-only navigation rather than inventing a cadence. Slides must not shift layout as they change: the hero keeps a fixed height and the lockup zone is reserved.

## Manifesto

Directly under the hero, on the pale blue-grey field `#e9eff2`, a wide manifesto block carries a large serif statement: “Every customer interaction tells a story. We help brands listen.” The final word may sit on its own line with a violet full stop for emphasis. Beneath it, two short paragraphs in the sans at 18px, constrained to a readable measure: the first explains that the studio combines first-party intelligence, creative instinct, and deep customer understanding to turn engagement into loyalty, and that the relationship deepens rather than merely holding; the second notes that predictive intelligence shaped the studio’s work in the internet era and that the current wave of machine intelligence is no different, closing with the line “We are fluent in what is next.” Keep the block airy — large top and bottom padding, no cards, no icons, no statistics row. A hairline rule in black closes the section.

## Selected work

On white, a section headed “Our Work” in the large serif, followed by one intro paragraph: since the early web, the studio has helped well-known fictional brands move first, and this grid shows predictive intelligence, cultural instinct, and creative precision working together. Below, six case cards in a grid — three columns on wide desktop, two on tablet, one on phones. Each card is a single link containing a 4:3 placeholder media box with a caption label, then a serif card headline beneath. Fictional cases:

1. “From Fan Club to Brand Club on Short Video” — placeholder: stadium crowd, violet wash.
2. “Hauling Into the Future With an Electric Pickup” — placeholder: desert highway at dusk.
3. “Passing the Sniff Test in Social” — placeholder: perfume counter, macro bottle.
4. “Wellness, Pocket-Sized” — placeholder: phone in a coat pocket.
5. “Banking on the Heart of the Islands” — placeholder: harbour branch interior.
6. “The Launch That Took the Auto Show Skyward” — placeholder: car on a rooftop platform.

Card media zooms gently on hover and on keyboard focus (measured in §8A); the headline colour shifts to signal violet on hover. Under the grid, a centred outlined pill button reads “Explore our work” and links to `https://violetcurrent.example/work`. No filter bar, no category chips, and no load-more button — six cards and one exit.

## Thought leadership

A section headed “Our Thought Leadership” with two sub-blocks. First, a “Featured” label in small sans, then one wide feature row: a large placeholder media box on one side and, on the other, the serif headline “Getting to Know the Next Generation” with a one-sentence summary about research preparing brands for a landmark cohort, the whole row acting as one link. Second, a “Latest” label and two article cards side by side on desktop, stacked on phones, each with placeholder media, a serif headline, and a one-line summary: “Trust Has Never Mattered More” (as choice widens, trust earns the next purchase) and “The 2027 Trend Report” (the tensions that will shape the year ahead for brands and marketers). Article media uses the same hover zoom as work cards. A centred pill button under the block reads “See more articles” and links to `https://violetcurrent.example/articles`. Dates, author names, and reading times are not shown; keep the cards as spare as the work grid.

## Contact footer

The footer is an ink-black field. At its top centre, an oversized serif “Let’s talk” sits with “Let’s” and “talk” stacked or split across two lines, overlapping the boundary from the previous section slightly, with a violet pill button “Get in touch” beneath it linking to `mailto:hello@violetcurrent.example`. Below, three columns on desktop (stacked on phones): “Headquarters” with the fictional address “48 Lantern Row, Northbridge, NB 10014”; “Say hi” with the email address as a text link; and “Social” with the line “You can always find us on social.” plus three text links — Facebook, LinkedIn, Instagram — each pointing at a `.example` address and labelled with an accessible name. A bottom legal row carries “© 2026 Violet Current Studio · All rights reserved” and text links for Privacy, Cookies, and Terms & Conditions, all pointing at `.example` pages. The legal links are plain text with a small arrow that nudges right on hover. No sitemap columns, no newsletter form, no back-to-top button.

## §8A Motion Table

Only measured values appear here. Anything not listed is not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Slide becomes active | Hero media frame | Clip-path expands from inset(20vh 15vw) to full frame | 1000ms | default ease, 150ms delay |
| Slide becomes active | Hero inner media | Scale settles from 1.3 to 1 | 500ms | default ease, 150ms delay |
| Slide becomes active | Hero content lockup | Rises from translateY(50vh) to place | 1000ms | ease-out, 150ms delay |
| Hover / focus | Pill and text calls to action | Background and colour cross-fade | 350ms | default ease |
| Hover / focus | Call-to-action arrow | Slides right by 4px | 300ms | ease-out |
| Hover / focus | Work and article card media | Scale zooms to 1.1 | 1000ms | default ease |
| Menu toggle | Top stroke | Moves down 2px, then rotates −45deg into an × | 500ms | default ease |
| Menu toggle | Bottom stroke | Moves up 2px, then rotates 45deg into an × | 500ms | default ease |
| Focus / emphasis loop | Primary pill | Background pulses between deep violet `#841fff` and black `#000`, holding the first colour for the first quarter | 1000ms | infinite alternate |
| Focus / emphasis loop | Secondary / text call to action | Colour pulses between its focus foreground values, holding for the first quarter | 1000ms | infinite alternate |
| Focus / emphasis loop | Play-style round button | Background pulses from signal violet `#9743ff` to deep violet `#841fff` | 1000ms | infinite alternate |
| Page / panel entry | Fading panel | Opacity holds at 0 until 99%, then snaps to 1 | 500ms | forwards |
| Overlay show / hide | Menu overlay | Visibility and opacity cross-fade | 1000ms | default ease |
| Generic component state | Assorted panels | All-property transition | 500ms | ease-in-out |
| Generic component state | Transform-only updates | Transform transition | 300ms | ease-out |
| Scroll into view | Work / article cards and list items | Fade in while rising (opacity + transform together) | 750ms | default ease, staggered delays of 0ms, 75ms, 100ms, 150ms, 225ms, 300ms, and 375ms across siblings |
| Panel state change | Clipped panel | Clip-path transition | 500ms | ease-in-out |

Notes: the looping pulses are emphasis states, not idle decoration — apply them on focus or on the single primary action, never to every button at once. Scroll-triggered reveals use the measured 750ms fade-and-rise with sibling stagger above; do not add further reveal styles. Carousel autoplay cadence, drag/swipe physics, and parallax rates are not recorded.

## Responsive

Measured breakpoints cluster at 480px, 640px, 960px, 1280px, and 1440px, with additional very-wide steps beyond 1700px that mainly cap the container and type ramp. Behaviour to implement: below 640px the work grid is one column, article cards stack, footer columns stack, and the hero lockup stays centred with the headline at its fluid minimum near 40px; from 640px the work grid moves to two columns; from 960px the feature article row becomes side-by-side and the footer becomes three columns; from 1280px the work grid reaches three columns; at 1440px display type locks to its maximum (70px / 80px leading for the largest headline, 24px / 28px for card headlines). Edge insets grow with viewport width so text never touches the screen edge on phones and never stretches past a comfortable measure on wide monitors. The menu overlay is full-screen at every size. Hero media uses cover behaviour with centre alignment in both orientations; portrait phones keep the clip-path inset reveal but with the same 1000ms timing. Touch targets for arrows, toggle, and pills are at least 44px tall. Live mobile rendering beyond these measured breakpoints is described from the stylesheet, not from a separate visual pass, so treat fine mobile spacing as a judgement call within the system above.

## What does not exist

No cookie or consent banner. No newsletter signup, pop-up, or exit-intent modal. No search. No language or region switcher. No client logo wall. No statistics or awards row. No team grid or leadership bios. No services accordion or capability list beyond the manifesto prose. No testimonial carousel. No pricing. No blog index beyond the three article cards. No embedded video player chrome — hero media is a labelled placeholder, and any play affordance is a simple round violet button. No chat widget, no back-to-top button, no sticky purchase bar. If a component is not described in this brief, do not add it to fill space; the emptiness is part of the design.

## Build

Build with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. The carousel uses a region with an accessible label, slides grouped and labelled “1 of 3” and so on, and real buttons for Previous and Next. Implement the hero reveal with clip-path and transform transitions exactly as timed in §8A, triggered by an active-slide class. Pill buttons share one component with dark, light, violet, and outlined variants driven by the palette variables. Card zoom is a transform on the inner placeholder box with overflow hidden on the frame, so headlines never move. The menu overlay is a dialog-like panel with focus trapping and Escape handling. Define the seven palette values and the two type stacks as custom properties at the root; every component reads from them. Placeholder boxes carry a visible label and a subtle diagonal hatch or flat palette wash so the layout reads correctly with zero image requests. The page must render completely with scripting disabled except for the carousel rotation and menu overlay, which degrade to showing the first slide and the footer contact links respectively.

## Verify

Check the finished page against this list before calling it done. Palette audit: search the stylesheet and confirm the only hex values present are the seven in §1. Type audit: headlines use the serif stack, everything else the sans stack, and no webfont is requested. Motion audit: every transition and animation duration in the code appears in §8A, and no other millisecond values exist. Carousel: three slides, Previous and Next work by keyboard, the active indicator updates, and the clip-path reveal runs at 1000ms with the 150ms delay. Menu: toggle strokes form an × over 500ms, focus is trapped, Escape closes. Cards: six work cards and three article entries, media zooming to scale 1.1 over 1000ms on hover and focus. Footer: fictional address, `.example` links only, legal row present. Responsive: single column at phone width, two columns from 640px, three from 1280px, type caps at 1440px, and no horizontal scrolling at any width. Reduced motion: pulses, zoom, and clip reveal are disabled. Finally, confirm there is no consent banner, no real brand name, no real client name, and no external asset request anywhere in the page.
