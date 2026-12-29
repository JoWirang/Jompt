---
title: Mara Ellison — Creative Director Portfolio
sourceUrl: https://davidsizemoredesign.com
siteType: Portfolio
author: tole
tags: portfolio, creative-director, carousel, color-sections, custom-cursor
---

# Mara Ellison — Creative Director Portfolio

## Role

You are a front-end developer building a one-page portfolio for a fictional creative director, Mara Ellison, who works where brand identity meets technology. Everything is invented: the person, the employers, the projects, the quotations, and the contact details. Use only the fictional copy and placeholder media described here; do not name or imitate any real person, company, product, or publication.

## Goal

Build a single long scrolling page: a short white introduction, five project chapters, and a white contact close. Each chapter owns a full-page background and foreground colour pair, so scrolling feels like walking through five differently painted rooms. Every chapter carries a heading block and one full-bleed horizontal media carousel of stills, ambient video tiles, and occasional pull-quote tiles. The page is quiet, typographic, and confident; the media and the colour changes do the showing off.

## Rules

- One page only. No navigation bar, no footer menu, no blog, no shop, no form, no newsletter field, and no cookie or consent banner of any kind.
- Fictional copy only, exactly in the spirit below. Placeholder panels stand in for all photography and video; label them by subject, never with a real brand name.
- External links use `.example` addresses only, and the contact button uses a `hello@maraellison.example` mail link.
- Respect `prefers-reduced-motion`: colour, carousel, cursor, and dialog transitions all switch off and carousels stop auto-advancing.
- Keyboard users get visible focus rings and previous/next carousel controls that appear on focus; every media tile that opens something is a real button with a descriptive label.

# Replica Specification

## §1 Palette and type

Measured section colours (the only hex values to use): paper white `#ffffff`, ink black `#000000`, deep moss `#273311`, midnight blue `#000833`, signal yellow `#ffe01a`, lime accent `#b5ff3e`, and pale lime `#cbff57` for one chapter's cursor pill. Other chapters' cursor pills are described in words only: a saturated royal blue, a soft violet, and a strong red, each with black or white text as contrast requires. Placeholder tiles sit on a light neutral grey; quote tiles take their chapter's colours or an inverted pair. Type is a tight neo-grotesque sans in two cuts, display for headings and text for body, with Helvetica/Arial fallbacks; do not load a named commercial face. Body is medium weight at about 16/24px with tight negative tracking; headings are bold, about 28/32px, also tightly tracked. Small uppercase bold role labels sit above descriptions. Captions are tiny, 10px on phones and 12px from tablet width up. Corners are gently rounded, about 6px on media and pills.

## Introduction

White background, black text. A bold statement headline, at most about 720px wide: "Mara Ellison is a design-focused creative director working at the intersection of brand and technology." Beneath it, two short paragraphs side by side on wider screens and stacked on phones: one about agency work for very large clients and in-house work at technology companies that later sold for very large sums; one saying she cares more about ideas than typefaces and is a strong strategic collaborator who delivers organisational impact. Generous top padding, no portrait, no logo, no menu — the sentence is the hero.

## Chapter pattern (all five projects)

Each chapter is a heading block followed by its carousel, with a large gap between chapters (about 120px on phones, 240px from 768px up). The heading block is at most about 720px wide on the left: project name as a bold heading, an uppercase role line, a one-sentence description of the fictional employer, and a short responsibilities paragraph. From 768px up the name and role sit in the left column and the two paragraphs in the right, bottom-aligned. When a chapter reaches the middle of the viewport, the whole page background and text colour cross-fade to that chapter's pair; the introduction and contact chapters return the page to white and black.

## Chapter one — Fernlight (deep moss, white text)

Role: "Head of the Art Department". Fernlight is an invented conversational video-editing startup. Responsibilities touched strategy, concepting, copywriting, design, and site development. Its carousel holds about eight tiles: product stills, a landing-page tile, an alternate branding direction, and ambient video tiles, several captioned "Creative Direction and Development" with a "Visit" action and an arrow icon.

## Chapter two — Northbeam Video (midnight blue, white text)

Role: "Art Director". An invented video platform for business, with hosting, webinars, recording, editing, automation, and analytics. The longest carousel, roughly eighteen tiles: set-design stills, trade-show booth photography, key art, and video tiles with "Play" actions. Some tiles carry a "View More" action opening the dialog gallery. One tile is a pull-quote on a contrasting panel praising the director's gift for making collaborators better designers, attributed to an invented head of user experience.

## Chapter three — Fieldnotes Press (black, white text)

Role: "Creative Director". A pro-bono invented art-publishing studio distributing non-commercial projects. About ten tiles: a logo presentation, a small desktop-app tile, philosophy and album-cover tiles, a digital archive, and artist-curation stills, mostly with "Visit" actions. One quote tile thanks the studio for its enthusiasm and respect, attributed to an invented musician and activist.

## Chapter four — Alder & Co. (white, black text)

Role: "Design Director". An invented branding firm helping businesses state their ambitions clearly in the market. A shorter carousel of about eight tiles alternating square logo marks — angular monogram, shield, interlocking mark, woven star, each on its own tinted ground — with wide case-study stills, all captioned "Design Director" with "Visit" actions.

## Chapter five — Postmark (signal yellow, black text)

Role: "Art Director". An invented email and marketing-automation platform that believed in the transforming power of creativity. The second-longest carousel, roughly twenty tiles: annual-report covers, homepage evolutions, a vinyl mascot figure photographed as a bookend and in advertisements, poster and tattoo stills, and video tiles. One quote tile praises the director's kindness and standard-setting, attributed to an invented vice-president of brand marketing. This chapter's dialog close button inverts to black with white text.

## Carousels, captions, and cursor

Each carousel bleeds to both viewport edges while its first tile aligns with the page padding (12px phones, 60px from 768px, 80px from 1920px). Tiles share one height — about 280px phones, 600px from 768px, 800px from 1920px — with widths following each tile's aspect ratio (16:9, 3:2, 1:1, portrait ratios), 18px gaps, rounded corners, and media cropped to fill. Under each tile, a one-line caption: a truncating description on the left and an action word with a small icon on the right — "Visit" with an arrow, "View More" with an eye, "Play" with a triangle. Carousels auto-advance one tile at a time on a slow timer, pause on hover, off-screen, when the tab is hidden, when the dialog is open, and under reduced motion; they loop seamlessly by rotating tiles. On phones a small square pause/play toggle sits under each carousel. On fine pointers, hovering a carousel hides the native cursor and shows a pill label following the pointer, naming the action under it ("Visit", "View More", or "Play") in that chapter's cursor colours; scrolling hides the pill. Ambient video tiles play muted and looping only while visible inside their carousel strip; placeholder stills are acceptable in the build.

## View-more dialog

"View More" and "Play" tiles open a full-screen dialog over a blurred, translucent wash of the current page colour. The clicked tile leads, followed by extra gallery stills and a short text block, centred in a column at most about 1200px wide; a single video tile centres vertically. A sticky pill "Close" button at the top takes the opening chapter's cursor colours (inverted for the yellow chapter). Clicking the backdrop or Close dismisses it; page scroll locks while it is open and carousel auto-advance pauses behind it.

## Contact close

Back on white: a bold heading, "Mara Ellison is always interested in talking to thoughtful, curious people about their work." Below it a large lime pill button, "Get in touch", bold display type, linking to the `.example` mail address. Far beneath, a row of plain text social links — professional-profile, code-host, photo, and short-post labels as fictional `.example` links — and, if contribution data were available, a small seven-row contribution grid in lime-to-deep-green squares whose hover pill names the month; with no data source in the build, omit the grid rather than inventing activity. No form, no address block, no footer legal line.

## §8A Motion Table

Rendered-motion capture was obtained on desktop (1440x900) and mobile (390x844). Counting only started CDP animation/transition events that were not canceled and were not loader, spinner, or consent motion, 50 genuine events were recorded on desktop and 14 on mobile. The page-colour, carousel-track, caption, and cursor-pill durations below are the CDP-measured values (the cursor-pill fade was recorded on desktop only); the dialog duration remains stylesheet-measured only and was not CDP-recorded in this capture, and anything else not measured is marked not recorded.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Chapter reaches viewport middle on scroll | Whole page background and text | Cross-fade to the chapter's colour pair | 600ms, ease cubic-bezier(.65, 0, .35, 1) |
| Carousel auto-advance timer, about every 3000ms | Carousel track | Slides one tile left, then rotates tiles for a seamless loop | 800ms, same easing |
| Caption tile partly off-screen | Caption row | Right padding animates so the action stays visible | 300ms, same easing |
| Pointer enters/leaves an actionable tile (desktop) | Cursor pill | Opacity fades in/out while following the pointer | 150ms, ease |
| Dialog opens | Full-screen dialog | Fades in over the blurred page | 300ms, same easing (stylesheet-measured; not CDP-recorded in this capture) |
| Hover pause, off-screen, hidden tab, dialog open | Carousel | Auto-advance pauses; resumes when clear | not recorded |
| Reduced-motion preference | Page, tracks, cursor, captions, dialog | All transitions and the dialog animation removed | not recorded |

## Responsive

Mobile first. Below 768px: 12px page padding, 120px top padding and chapter gaps, 280px tile height, stacked introduction paragraphs and heading blocks, 10px captions, and the pause/play toggle under each carousel. From 768px: 60px padding, 180px top padding, 240px chapter gaps, 600px tiles, two-column introduction and heading blocks, 12px captions, no toggle. From 1920px: 80px padding and 800px tiles. The contact heading steps from about 32/36px to 36/40px at 768px, and the contact button's radius tightens to match the media radius. Nothing overlaps or scrolls horizontally at 390px or 1440px widths; carousels clip at the viewport edges by design.

## What does not exist

No navigation, logo, hero image, portrait, services list, pricing, testimonials section beyond the in-carousel quote tiles, client-logo wall, blog, case-study subpages, search, form, newsletter, map, footer, or cookie/consent banner. No real names, employers, products, or external destinations anywhere; every link is fictional or `.example`.

## Build

Semantic single page: one `main`, an introduction section, five project sections each with a heading block and carousel, a contact section, one dialog, and one cursor pill element. Drive page colours from per-section background/foreground/cursor data attributes observed at the viewport middle. Implement carousels with a translating track, tile rotation for looping, the pause conditions above, and focus-visible previous/next controls. Use placeholder panels with subject labels in place of all photography and video. Keep the fictional copy and chapter order exactly as specified.

## Verify

Scroll the full page: colours cross-fade chapter by chapter and return to white at the contact close. Watch each carousel advance about every three seconds, pause on hover, and loop without a jump. Hover tiles on a desktop pointer and confirm the pill names Visit, View More, or Play in chapter colours and vanishes on scroll. Open a View More and a Play tile, close by button and backdrop, and confirm scroll locks behind the dialog. Check 390px and 1440px layouts for the padding, tile heights, stacked versus two-column blocks, and the phone-only pause toggle. Enable reduced motion and confirm transitions and auto-advance stop. Confirm no banner, form, navigation, or real-world name appears anywhere.
