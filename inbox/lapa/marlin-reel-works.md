---
title: Marlin Reel Works
sourceUrl: https://www.accordion.net.au/
siteType: Agency & Studio
author: tole
tags: production company, film, photography, portfolio, motion
---

# Marlin Reel Works

## Role

You are a senior front-end developer and motion designer building a single-page marketing site for a fictional film and photography production company. You work with semantic HTML, modern CSS, and vanilla JavaScript with a scroll-animation library of your choice. You care about oversized typography, choreographed entrances, and media that fills the frame edge to edge.

## Goal

Build the homepage for Marlin Reel Works, a fictional collective of directors, photographers, and producers. The page must feel like a showreel that happens to contain text: a full-viewport video hero introduced by an expanding-strip loader, a short manifesto, a pinned motion-work showcase with ten campaign slides and expandable credit panels, a photography grid, a roster of artists grouped by discipline, and a closing call to action above a minimal footer. Every brand, person, client, project, place, and statistic named below is invented; use them exactly as written and invent no real-world references.

## Rules

- Fictional content only: use the invented names, projects, and copy in this specification. Do not reference any real company, person, client, or place.
- Media is placeholder only: every photograph and video is a labelled placeholder box (for example, a dark rectangle captioned "Hero showreel video placeholder"). Do not hotlink stock imagery or external media files.
- Links are inert: internal navigation points to in-page anchors; any email address uses a .example domain, for example hello@marlinreel.example. Never use a real domain.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- Respect prefers-reduced-motion: when set, skip the loader choreography, show all content in its final state, and disable scrubbed scroll effects.
- Keep the palette to the measured colours in section 1. Do not introduce accent colours, gradients, or shadows beyond what is specified.
- Type is set by character, not by named proprietary fonts: a tight grotesque sans for display and UI, and a light serif-flavoured sans for large paragraph text, as described in section 1.
- The page must remain fully readable with JavaScript disabled: content starts visible in markup, and animation only enhances it.

# Replica Specification

## §1 Palette and type

Measured colours (homepage only, from the page's own stylesheet and inline styles):

- Near-black ink and dark-section background: #020202
- Paper white background and light text on dark: #ffffff
- Mid grey for secondary labels and inactive roster rows: #828282
- Hairline grey for borders and empty states: #dddddd
- Soft panel grey for placeholder fills on light sections: #fafafa
- Deep charcoal for body text on white where pure near-black is too strong: #333333

That is the entire palette: essentially black on white, white on black, with greys for hierarchy. Sections invert between the two poles; there is no brand accent colour anywhere. Selection colour inverts with the section (dark selection with light text on light sections, and the reverse on dark sections). Scrollbars are hidden.

Typography character:

- Display face: a compact grotesque sans-serif, tight letter-spacing around -0.05em, line-height between 0.77 and 1.0, used at enormous sizes. The hero wordmark runs to roughly a quarter of the viewport width per line; section display headings are around 9.75em against the fluid root size, and the largest heading style reaches 18.25em. Uppercase display words stack and interlock with the media.
- UI and label face: the same grotesque family at small sizes, weight around 600 for navigation, uppercase eyebrow labels at 0.6875rem with line-height 1.1, and small caps-style metadata at 0.625rem to 0.8125rem.
- Paragraph face: a light, slightly serif-flavoured sans at weight 300, 1.5rem with line-height 1.0 for large statements, stepping down to 0.875rem uppercase for list titles and 0.8125rem on small screens.
- Root sizing is fluid: the body font-size scales with viewport width (about 0.93vw) on desktop so the em-based display sizes grow with the screen, then locks to 16px at and below 991px. Base body text is 14px with 20px line-height before fluid scaling.
- Corners are square almost everywhere. Circular elements (play buttons, avatar-style markers) use 50% radius; small chips may use 3px. Nothing is pill-shaped except fully round icon buttons.

Layout character: full-bleed sections, generous vertical spacing (large spacer blocks between chapters), content padded by roughly 1rem to 2rem at the edges, hairline rules separating list rows, and media that bleeds to the viewport edges while text keeps a narrow measure.

## §2 Navigation

A fixed top bar overlays the hero and stays pinned while scrolling. Left: a small wordmark logo placeholder. Centre or right: four lowercase text links — work, artists, about, contact — each with a square bullet marker option and an underline that draws in on hover (see Motion Table). The bar blends with the section beneath it: light text over the dark hero, switching theme when a light section scrolls under it, and switching back over dark chapters. Links are anchor links to the matching sections of this single page. On small screens the links remain visible in a compact row; there is no hamburger menu in this specification. Nav items start transparent during the loader sequence and fade up into place as it completes; with reduced motion or no JavaScript they are simply present.

## §3 Hero and loader

The page opens with a loader made of vertical strips: a row of narrow full-height panels, the centre one holding a slim vertical video sliver (about 3vw wide, 45vh tall). After a short hold, the centre strip and its video expand to fill the whole viewport (100vw by 100vh) while the neighbouring strips compress to thin columns at the edges, and curved cover panels at the top and bottom slide away vertically. The hero headline and wordmark then rise 2rem and fade in.

Final hero state: a full-viewport looping muted showreel video placeholder (labelled box, dark, with a centred play glyph optional) behind oversized white display type. Top-left eyebrow: "A production company". The giant wordmark "Marlin" spans the width in the display face. Beneath or beside it, three stacked discipline lines with playful invented statistics in parentheses: "Motion / video (98 410 Min)", "photo (412 B px)", "production (1 24 campaigns)". The same three lines repeat once as a duplicated marquee-style row. A large plus-sign motif sits near the hero-to-intro boundary and rotates/scales with scroll (see Motion Table). Hero text is white on the dark video; a slight desaturation filter is applied to some hero media at desktop widths until interaction.

## §4 Introduction

A light section with a small parenthesised eyebrow, "( Introduction )", followed by one large light-weight statement paragraph: "We are a close-knit collective of directors and image-makers crafting distinctive film and photographic work that entertains and engages." The statement is set in the 1.5rem light face with tight leading, occupying roughly two-thirds of the width. Behind or beside the text, a pinned plus-sign graphic travels horizontally and rotates as the reader scrolls through the intro, scrubbed to scroll position. Below the statement, a wide marquee line of discipline words drifts left by about 15% of its width, scrubbed over roughly 800px of scroll. Keep this section airy: big spacers above and below, no cards, no buttons.

## §5 Motion work showcase

A dark section headed by the huge display word "MOTION" with the eyebrow "( Our selection )" and a counter readout showing the current slide index against a total of ten (for example "03 / 10", with a rolling digit treatment). Ten campaign slides follow. Each slide is a full-bleed video placeholder panel with:

- Client eyebrow in uppercase small type.
- Project title in large display type (invented titles below).
- A vertical info strip on the side that is desaturated and partially hidden until hover, when it slides in and colour returns.
- An expandable credits panel listing director, director of photography, edit, grade, photographer, and retoucher roles with invented names, plus a production-notes line (shoot days, crew size, locations, talent counts).
- A small index number ("00" style) and a plus icon that toggles the credits panel.

The ten invented projects, in order:

1. Client: North Pier Tourism. Title: "The Longest Fairway". Notes: Shoot Days: 3 / Crew: 5 / Locations: 6 Courses / Seasons: 2.
2. Client: Harbor Health. Title: "Cover, Done Properly". Notes: Days in Studio: 2 / Talent: 14 / Crew: 19 / Wardrobe: 120+ Outfits.
3. Client: City Health Department. Title: "Make It Matter". Notes: Shoot Days: 2 / Locations: 5 / Crew: 12 / Lead Talent: 3.
4. Client: Falcon Motors x Bayview Football Club. Title: "Forever Falcon". Notes: Shoot Days: 2 / Crew: 4 / Lead Talent: 10.
5. Client: Regional Government. Title: "Skills Made Real". Notes: Shoot Days: 4 / Locations: 7 / Crew: 15 / Lead Talent: 14 / Extras: 30.
6. Client: Jobs Board North Lane. Title: "Backing You Up". Notes: Shoot Days: 4 / Lead Talent: 13 / Extras: 28 / Crew: 22 / Locations: 7.
7. Client: Visit Coral Coast. Title: "Sunlit Moments". Notes: Shoot Days: 3 / Locations: 8 / Crew: 13 / Lead Talent: 13 / Extras: 14.
8. Client: Northgate Institute. Title: "For the Better". Notes: Shoot Days: 2.5 / Crew: 15 / Lead Talent: 4 / Extras: 36.
9. Client: Road Safety Commission x Harbour United. Title: "How Safe Is Your Ride". Notes: Days in Studio: 1 / Talent: 6 / Crew: 12 / Projector: 1.
10. Client: Meridian Fertility. Title: "What It Takes". Notes: Shoot Days: 2 / Talent: 11 / Locations: 2 / Crew: 9.

Credits use invented names only, for example Director: Priya Sandoval, DOP: Marcus Feld, Edit: June Okafor, Grade: Tom Reilly, Photographer: Ana Beltran, Retoucher: Studio Northlight. Vary them per slide; where a role is empty show a muted "No items found." line in hairline grey, mirroring an empty-collection state. Scrolling into this section pins the showcase briefly and auto-advances focus to the section; leaving upward reverses the title animation. Slide titles split into characters that rise into place with stagger. A closing line under the showcase reads "all motion" as a duplicated text link with the draw-in underline, followed by the statement "We connect the finest in the industry to seamlessly produce projects at any scale." and an "about us" link.

## §6 Photography grid

A light section headed by the split display words "PHOTO" and "GRAPHY" on two lines, eyebrow "( Our selection )". Below, a masonry-style grid of still-image placeholder boxes in mixed aspect ratios (wide, square, portrait), each with a caption pair: campaign title and client, for example "Summer Is Here — Drumline Soda", "Earn Your Solo — Fizz Cola", "Always On — Transit Authority", "OnePass Rewards — Retail Group". Around eight to twelve tiles. Hovering a tile reveals an info panel: a background block scales up from the bottom, then the title rises from 250% offset and the eyebrow from 125% offset, with staggered delays (see Motion Table). On touch widths the info is simply shown, no hover required. A duplicated "all stills" text link closes the section, followed by the statement "A national collaboration of directors, photographers, and producers with a commitment to creation through innovation."

## §7 Artists roster

A section headed "ARTISTS" in display type, split into two discipline groups: "Directors" and "photographers". Each artist is a full-width list row: name in the large light face (first and last name may split across two lines or columns), a hairline rule beneath, and a small eyebrow label. Hovering one row dims all sibling rows to grey while the hovered row stays near-black and its eyebrow fades to full opacity; a portrait placeholder preview follows or appears beside the list on desktop. Invented roster — Directors: Lisbeth Marlowe, Ethan Corrigan, Studio Riot, Georgia Hayward, Julian Lucas, Kids of Bram, Tristan Houghton, Patto Vale, Hamish MacAllister, Dane Niels. Photographers: Marija Ivanovic, Andrew Larkspur, Shannyn Higgins, Heather Dines, Thom Rigby, Chris Hillary, Georgia Hayward, Wren Steiner, Scott McAulay, Eric Bilitch, plus two more invented names of your choosing in the same style. A duplicated "our work" text link closes the section.

## §8 Closing call to action and footer

A full-width call-to-action band: huge text link (for example "Start a project") with a background panel that scales up on hover, inverting the text colour, and an arrow glyph that slides left by 75% of its width on hover. The band's colour scheme flips with the section theme (dark band on light, light band on dark). Below, the footer: wordmark placeholder, "Copyright © Marlin Reel Works 2026", and two link columns — work, artists, about, contact, and terms. Contact email, if shown, is hello@marlinreel.example. The footer is quiet: small type, hairlines, no social icon row required, no newsletter form.

## §8A Motion Table

Timings below come from the page's own measured stylesheet transitions and script animation literals; anything not measured is marked not recorded. Easing names describe curve character: the primary curve is a strong ease-out cubic-bezier(0.51, 0, 0.08, 1); the secondary curve is cubic-bezier(0.42, 0, 0.04, 1); a third curve is cubic-bezier(0.48, 0, 0.11, 1).

| Element | Trigger | Effect | Duration | Easing |
|---|---|---|---|---|
| Loader centre strip and hero video | Page load, after 500ms hold | Expand from slim sliver to 100vw x 100vh; side strips compress to 6vw | 1200ms | not recorded |
| Loader top/bottom cover curves | Page load, offset 50ms into loader | Slide out vertically 110%, scale to 1.1 | 1200ms | not recorded |
| Hero headline and wordmark | Loader completion | Fade in while rising 2rem to 0 | 1000ms | primary ease-out |
| Nav links | Loader completion | Fade from transparent to full | not recorded | not recorded |
| Nav/section theme switch | Scroll, section top crosses viewport centre | Section background and text colour cross-fade between #020202 and #ffffff | 500ms | power3.out character |
| Text-link underline | Hover (hover-capable devices) | ScaleX 0 to 1, origin flips left to right | 400ms | cubic-bezier(0.51, 0, 0.08, 1) |
| Underline-link (reverse) | Hover | ScaleX 1 to 0 | 400ms | cubic-bezier(0.51, 0, 0.08, 1) |
| Filter/link square marker | Hover or active | Scale 0 to 1 with 0.25rem shift; padding-left grows to 1rem | 600ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Filter/link opacity | Hover or active | Opacity 0.25 to 0.5 hover, 1 active | 250ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Plus-sign motif | Scroll through intro (pinned, scrubbed) | Travels horizontally, bars rotate -180deg and scale to 1 | scrubbed, no fixed duration | linear |
| Discipline marquee | Scroll, scrubbed over 800px | TranslateX to -15% | scrubbed, smoothing 1.5 | linear |
| Motion title characters | Section enters / leaves upward | Characters rise into place, staggered; reverse on leave-back | 800ms per character group | custom strong ease-out |
| Slide vertical info strip | Hover on inactive slide | Slides in, opacity to 1, background saturates from 0% to 100% | 600ms | cubic-bezier(0.48, 0, 0.11, 1) |
| Slide background saturation | Hover | Filter saturate 0% to 100% | 400ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Credits panel expand | Click plus icon | Panel opens; inner lines rise from 250% offset, staggered 10ms | 450ms | primary ease-out |
| Work list items entrance | Section load | Rise from 50% y-offset, stagger 100ms | 1200ms | cubic-bezier(0.47, 0, 0, 1) |
| Photography tile info background | Hover | Scale 0 to 1 from bottom | 600ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Photography tile title | Hover | Rise from 250% offset, delay 100ms | 600ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Photography tile eyebrow | Hover | Rise from 125% offset, delay 200ms | 600ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Artist row eyebrow | Hover | Opacity to 1; siblings dim | 400ms | cubic-bezier(0.42, 0, 0.04, 1) |
| Call-to-action background | Hover | Scale to 1, text colour inverts | 800ms | cubic-bezier(0.47, 0, 0, 1) |
| Call-to-action arrow | Hover | TranslateX -75% | not recorded | not recorded |
| Generic fade elements | Scroll into view | Opacity transition | 300ms | linear |
| Mobile slide change | Swipe / programmatic | Slide transition | 1200ms | not recorded |
| Smooth scrolling | Wheel / touch scroll | Inertial smooth scroll, lerp about 0.08 to 0.1 on programmatic scrolls | 600ms to 1200ms programmatic | not recorded |

Loader, spinner, and any consent-related artefacts are excluded from genuine motion; none are to be replicated. Character/line splitting is used for display headings (words and chars) and statement lines (lines and words). Scroll-triggered reveals fire once when elements cross roughly 75% to 95% of viewport height.

## Responsive

Measured breakpoints in the page's own stylesheet: 479px, 767px, 991px, plus min-width steps at 480px, 768px, 992px, 1280px, and a hover-capability query. Behaviour:

- At and below 991px the fluid root size locks to 16px, display type steps down (largest headings move from em-based sizes toward vw-based sizes around 8vw to 25.75vw), and photography tile info is shown statically instead of on hover.
- At and below 767px multi-column rows stack, the motion showcase becomes a swipeable slider (about 1.045 slides visible, 8px gaps, thumbnail strip beneath), and artist rows tighten.
- At and below 479px eyebrow and paragraph sizes step down again (artist names about 0.8125rem, small labels about 0.5625rem), square-marker offsets shrink, and square tiles drop their hover transitions entirely.
- Hover effects are gated behind a hover-capable media query; touch devices get the static states.

Honest limits: this specification is based on the homepage's own markup, stylesheet, and scripts, plus rendered capture at desktop 1440x900 and mobile 390x844. Intermediate widths, landscape phones, and very large displays beyond the 1920px step were not directly observed; interpolate using the breakpoints above. Inner pages (work index, artist detail, about, contact) were not captured and are out of scope.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up.
- No newsletter signup, email capture form, or contact form on the homepage.
- No pricing, packages, shop, cart, or checkout.
- No blog, news list, testimonials carousel, client-logo wall, awards strip, or statistics counters beyond the playful hero figures.
- No search, filtering UI on the homepage itself, pagination, or breadcrumbs.
- No chat widget, social feed embeds, map, or office address block.
- No hamburger menu, mega-menu, or dropdown navigation.
- No accent colour, gradient, drop shadow system, or rounded card design language.

## Build

Build a single static page (one HTML file with embedded or linked CSS and JavaScript is fine). Structure: fixed nav, hero with loader strips, introduction, motion showcase, photography grid, artists roster, call-to-action band, footer. Use semantic landmarks (header, nav, main, section, footer), real heading order, and buttons for the credits toggles with aria-expanded. Implement smooth scrolling and scroll-triggered animation with a library or IntersectionObserver plus CSS transitions matching the Motion Table durations and curves; pin the plus motif and motion showcase only on desktop widths. Split display headings into characters in JavaScript for the staggered rise, keeping the accessible name intact via aria-label. All media are labelled placeholder boxes with aspect-ratio set in CSS. Keep total custom CSS organised by section, use CSS variables for the six palette colours, and gate hover rules behind a hover media query. No external fonts, images, or scripts are required; system font stacks matching the described character are acceptable.

## Verify

- Loader expands, hero type rises in, nav fades up; with reduced motion everything is simply present.
- Scrolling flips section themes smoothly and the nav remains legible over both.
- Text-link underlines draw in 400ms; photography tile info rises with 100ms/200ms stagger delays on hover and is static on touch.
- Motion showcase shows ten slides, counter updates, credits panels expand and collapse, inactive slides desaturate until hover.
- Artist roster dims siblings on hover; call-to-action inverts and its arrow slides on hover.
- At 390px wide: no horizontal scroll, slider swipes, type remains legible, tap targets are at least 40px.
- Palette audit: only the six measured hex values appear; no other hex colours in the build.
- Content audit: every name, client, and project is the invented one from this specification; the only email domain is .example; no placeholder box is left unlabelled.
