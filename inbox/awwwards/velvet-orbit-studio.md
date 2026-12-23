---
title: Velvet Orbit Studio
sourceUrl: https://tps.world
siteType: Agency & Studio
author: tole
tags: agency, branding, dark, portfolio, editorial
---

# Velvet Orbit Studio

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional independent brand and digital design studio. Work as if handing over a polished, production-ready page: semantic markup, responsive layout, accessible controls, and motion that feels deliberate rather than decorative. Every name, project, client, date, and line of copy in this specification is invented for the build. Use labelled placeholder boxes for all photography, film stills, logos, and artwork; do not fetch or embed real media.

## Goal

Recreate the feeling of a confident, dark, editorial studio homepage. The page should open with a compact navigation bar and a large statement of intent, move into a full-bleed featured-work carousel with a counter, explain who the studio is, show a restrained row of client wordmarks, present recent projects, list studio news as dated rows, expand into a wider project index, and close with a bold invitation to start a conversation plus a newsletter sign-up in the footer. The visitor should understand within seconds that this studio makes identities and websites for ambitious cultural and commercial brands, and should be able to scan the work quickly without the page ever feeling like a generic template.

## Rules

- Build one self-contained page. No external images, fonts, scripts, or stylesheets are required; system font stacks described by character below are enough.
- All media are labelled placeholder boxes with a short caption inside, for example "Placeholder — featured project film still, 16:9". Give each box a subtle tonal fill, a thin outline, and centred small mono text so the layout reads clearly without artwork.
- Use only the measured colours listed in §1. Do not introduce extra hues for buttons, badges, charts, or hover states.
- Describe and implement type by character only: a clean grotesque sans for headlines and body, and a mono for labels, counters, dates, and buttons. Do not name or load a proprietary typeface.
- Fictional content only. Contact details, if shown, use the .example domain, for example hello@velvetorbit.example. Internal links may point to in-page anchors such as #work, #about, #news, and #contact.
- Do not add a cookie banner, consent dialog, pop-up, chat widget, pricing table, testimonial carousel, or any section that is not specified here.
- Motion must follow §8A exactly. Where a duration is marked "not recorded", either leave the change instant or use a plain state change with no invented timing claim in comments or copy.
- Keep interactive elements keyboard reachable, with visible focus outlines in the electric blue, and honour reduced-motion preferences by removing non-essential animation.
- The featured carousel must work with previous and next buttons, update its counter and caption, and never trap scroll or autoplay with sound.

# Replica Specification

## §1 Palette and type

The page is near-black throughout, with white text and one saturated electric-blue accent used sparingly for the closing panel, the active navigation pill, focus rings, and small highlights. Measured colours, and the only colours permitted in the build, are:

- Page background, near black: #141414
- Raised panel, very dark grey: #181818
- Card and footer surface: #222222
- Translucent bar surface, used at reduced opacity over media: #242424
- Primary text and light surfaces: #fff
- Electric blue accent: #0104f1
- Muted grey for secondary labels and hairlines on dark: #878787

White at low opacity over the near-black background may be used for hairline dividers, inactive pills, and placeholder fills; that is a tint of #fff, not a new colour. The blue panel in the closing section is solid #0104f1 with white text. Project placeholder boxes alternate between #181818, #222222, and #242424 fills so the grid has rhythm without new hues. Small category labels sit in #878787 or white; never use the blue for body copy, because contrast and hierarchy both suffer.

Type character: headlines use a tight, neutral grotesque sans with regular to medium weight, slightly tightened letter-spacing, and sentence case rather than shouting capitals. The hero statement is the largest text on the page, roughly 40 to 52 pixels on desktop and scaling down fluidly on small screens, with a line-height near 1.05. Section headings sit around 26 to 34 pixels. Body copy is 15 to 18 pixels with a line-height near 1.4. Labels, counters, dates, navigation items, and buttons use a mono character at 10 to 12 pixels, uppercase or small-caps in feel, with letter-spacing around 0.08em. Project titles are grotesque at about 20 to 26 pixels; their one-line descriptions are smaller, muted, and never longer than two lines. Corner radii are small and consistent: about 10 pixels on media cards, 5 pixels on pills and small panels, and 2 to 4 pixels on compact controls. Avoid pill-shaped everything; the look is squared and editorial, with only the navigation highlight and small tags fully rounded.

Layout rhythm: a narrow page gutter of about 12 pixels on mobile growing to 20 to 40 pixels on desktop, sections separated by generous vertical padding of 64 to 96 pixels, and hairline dividers between news rows. Content is full-bleed rather than boxed into a narrow column, except the client wordmark block, which is centred in a column of roughly 380 to 500 pixels.

## §2 Header and navigation

A slim header sits at the top of the page over the near-black background. On the left is the fictional wordmark "Velvet Orbit" in the grotesque sans, compact and unadorned, acting as the home link. On desktop, the centre or right carries five mono navigation links in a row: Work, About, Journal, News, and Contact. The links sit inside or beside a translucent #242424 bar with a slight backdrop blur and a 5-pixel radius, so the bar feels like a floating control rather than a traditional menu strip. One link at a time may carry a solid #0104f1 pill highlight behind it; the highlight slides between links on hover or focus, following the timing in §8A, and the text above it stays white.

On mobile the five links collapse behind a single "Menu" button, at least 84 pixels wide and 36 pixels tall, in mono uppercase. Tapping it opens a stacked list of the same five links with hairline dividers between rows; tapping again, choosing a link, or pressing Escape closes it. The header remains visible and legible at 390 pixels wide with no horizontal scrolling, and the wordmark never wraps onto two lines.

## §3 Hero statement

Directly below the header, the hero is mostly type. A large grotesque statement reads: "Velvet Orbit is a design studio building distinctive brands and digital experiences that pair cultural relevance with commercial ambition." Set it in white on #141414, left-aligned, occupying most of the viewport width on desktop and wrapping to four or five lines on mobile. There is no hero photograph, no gradient, and no call-to-action button competing with the sentence; the confidence of the layout is the point. A small mono eyebrow above or below the statement may read "Brand identity — Websites — Digital direction". The statement fades and settles in on load using the 800 millisecond ease-out motion recorded in §8A. Keep generous empty space around it so the following carousel feels like a deliberate second act.

## §4 Featured work carousel

The featured section is a tall, immersive block, at least one viewport high on desktop and extending beyond it as the visitor scrolls, giving a pinned, chapter-like feeling without scroll-jacking. Each slide is a full-width media placeholder box with a 10-pixel radius, labelled for example "Placeholder — featured project film, Harborline Films". Overlaid on or directly beneath the media are three elements in mono: the label "Featured Work", a counter in the form "1 / 4", and the project title with a one-line description in the grotesque sans, for example "Harborline Films — an identity that makes a growing production house impossible to overlook."

Provide four fictional featured projects: Harborline Films, Paper Garden Theatre, Bramble Table, and Kindred Rooms, each with its own one-line description and placeholder label. Previous and next controls are invisible-looking but real buttons occupying the left and right edges of the media area on desktop, with accessible names "Previous featured project" and "Next featured project", plus visible arrow glyphs in small translucent circles so sighted visitors can find them. Changing slide crossfades the media placeholder and caption, updates the counter, and moves a thin progress indicator; use the 800 millisecond opacity timing for the media crossfade and the 500 millisecond timing for the indicator, as recorded in §8A. On mobile the counter and label stack above the media, the caption sits below it, and the edge buttons remain tappable without covering the caption text. The carousel must not auto-advance on a timer that the visitor cannot pause; if any auto-advance is added, it needs a visible pause control, and its interval is not recorded, so the safer choice is manual navigation only.

## §5 Who we are

A two-part editorial section headed "Who we are" in the grotesque sans. The main paragraph, set larger than body copy at roughly 22 to 26 pixels, reads in invented copy along these lines: "Rooted where design, strategy, and technology meet, we partner with a global client base to deliver brand and digital projects with creativity, pace, and commercial insight. Shaped by more than a decade of execution, our approach balances obsessive attention to detail with commercial pragmatism — we design with intent, and build to scale." A mono text link beneath it reads "More about us" with a small arrow, pointing to #about. On desktop the heading sits in a left column and the paragraph in a wider right column; on mobile they stack with the heading first. No photograph is needed here; if a placeholder is used, keep it small, labelled, and secondary to the text. The section fades in as it enters the viewport using the 500 millisecond opacity timing in §8A.

## §6 Trusted by wordmarks

A quiet centred block headed, in small mono, "Trusted by" followed by a short line such as "Major labels, venues, and growing companies". Beneath it, a grid of eight fictional client wordmarks rendered as plain text in the grotesque or mono, for example Northloop, Songbird, Maple & Main, Fieldnote, Bramble, Kindred, Harborline, and Paper Garden. Wordmarks are white at reduced opacity, evenly spaced in two columns on mobile and four on desktop, inside a centred column about 380 to 500 pixels wide. They are not links and carry no logos or images; small placeholder boxes are unnecessary here because the wordmarks themselves are the content. The whole block fades in on scroll with the 500 millisecond opacity timing. Keep this section visually calm — it is a credibility pause between the studio statement and the project lists, not a logo wall competing for attention.

## §7 Latest projects

Headed "Latest projects" with a mono "View all" link aligned to the right of the heading on desktop and beneath it on mobile. Show three large project cards in a row on desktop, stacking vertically on mobile. Each card is a media placeholder box with a 10-pixel radius and a label such as "Placeholder — project film still, Bramble Table", followed by the project title in the grotesque sans and a one-line muted description. Use invented entries: "Harborline Films — building a brand to match the ambition of a growing production company", "Archive Ledger — making the value of a content library impossible to miss", and "Bramble Table — making a complex food business easier to understand". Cards are links to #work. On hover or focus, the placeholder media fades slightly and the title gains the electric-blue underline or colour shift; the media opacity change uses the 300 millisecond timing recorded for video placeholders in §8A. Titles and descriptions must not shift layout on hover.

## §8 Latest news

Headed "Latest news". Below the heading, a list of eight dated rows separated by hairlines in white at low opacity. Each row contains a small mono category label such as "Studio news", "Project launch", or "Client news", a date in the form "05 . 11" in mono, a grotesque headline, and a mono "View article" link with an arrow. Invented headlines might include "A new site, a sharper voice", "Harborline Films — repositioning a fast-growing production house", "Songbird Records joins the roster", "Bramble Table — a new site with the same appetite for growth", "Fieldnote — a website launch", "A new digital home for Maple & Main Publishing", "Kindred Rooms — identity design", and "Northloop Systems — website design". On desktop the category, date, headline, and link sit on one baseline row with the headline taking the flexible middle space; on mobile each row stacks category and date on one line, headline below, and the link beneath that, still separated by hairlines. Hovering a row lightens its background to #181818 and nudges the arrow; the background change timing is not recorded beyond the general colour transition in §8A, so keep it subtle. Every row is a single link target for keyboard users, not four separate tab stops.

## §9 Project index

A wider index headed "More projects" or repeating "Latest projects" as a grid of eight smaller cards, two columns on desktop and one column on mobile, each with a placeholder media box, title, and one-line description. Invented entries: Harborline Films, Paper Garden Theatre, Bramble Table, Kindred Rooms, Northloop Systems, Fieldnote Studio, Songbird Collective, and Maple & Main Records, each described in one plain sentence about the identity or website made for them, for example "Introducing a beloved cultural venue to a new stage" or "Helping a fast-growing technology company make sense of an expanding ecosystem". Alternate placeholder fills among #181818, #222222, and #242424. Small image or wordmark tiles inside cards, if used, settle in with the 420 millisecond ease-out motion and the small right-aligned label with the 245 millisecond ease-out motion, both from §8A. This grid is the browsing heart of the page, so keep card heights even within a row and descriptions to two lines maximum with graceful truncation.

## §10 Closing invitation

A full-width panel in solid #0104f1 with white text, rounded at about 6 to 10 pixels, padded generously, and at least 60 percent of the viewport height on desktop. Inside, a large grotesque headline reads "Ready to make something memorable?" followed by one sentence: "Whether you are launching something new or evolving what exists, we would love to hear from you." A mono link or button labelled "Let's talk" points to #contact or to hello@velvetorbit.example. Align the text block toward the lower part of the panel on desktop, leaving confident empty blue above it; on mobile the panel stacks naturally with the headline first. No image, pattern, or gradient is added to the blue. The button is white text on a translucent dark pill or plain underlined mono text — either is acceptable, but it must remain clearly visible against the blue and reachable by keyboard with a white focus outline.

## §11 Footer

The footer returns to #141414 or #222222 and contains three zones. First, a short repeat of recent work: a mono heading "Latest projects", two or three project names with one-line descriptions, and an "All projects" link. Second, a newsletter block headed "Subscribe to our newsletter" with one sentence explaining that it covers new work and studio notes, an email input with a visible label, and a subscribe button; submitting shows an inline confirmation message in place of the form, with no page reload and no real data sent anywhere. Third, a bottom row with the wordmark, a "Privacy policy" link, and a fictional copyright line such as "© 2026 Velvet Orbit Studio". The newsletter panel may expand from a compact bar of roughly 55 pixels tall to reveal the form, using the 1000 millisecond max-height timing on desktop and 400 millisecond timing on mobile recorded in §8A; if that expansion is not implemented, show the form open by default rather than inventing a different timing. Footer text is small, muted #878787 for secondary lines, and never smaller than 11 pixels.

## §8A Motion Table

All timings below come from rendered observation of the reference page at desktop 1440 by 900 and mobile 390 by 844, supported by its own stylesheet. Priority was given to rendered events over stylesheet values. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero statement and supporting text | Fade and settle into place | 800ms | ease-out | Rendered, desktop and mobile |
| Page load / scroll into view | Small image and wordmark tiles inside cards | Fade and settle | 420ms | ease-out | Rendered, desktop and mobile |
| Page load / slide change | Small right-aligned label on featured media | Fade and settle | 245ms | ease-out | Rendered, desktop and mobile |
| Featured slide change | Featured media placeholder layers | Opacity crossfade between slides | 800ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop |
| Featured slide change / navigation hover | Progress indicator and navigation pill highlight | Slide and resize via left, width, and opacity | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop |
| Scroll into view | Section blocks, wordmark block, project links | Opacity fade-in | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop and mobile |
| Hover / focus on project card | Video-style media placeholder | Opacity shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop and mobile |
| Menu open, mobile | Stacked navigation list rows | Rows settle in | 250ms | ease-in | Rendered, mobile |
| Newsletter panel expand, desktop | Footer subscribe panel | Max-height expansion from a compact bar | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop |
| Newsletter panel expand, mobile | Footer subscribe panel | Max-height expansion from a compact bar | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, mobile |
| Hover on text link | Link colour | Colour transition | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet and rendered colour events |
| Slideshow loading indicator | Progress fill inside featured area | Background-size fill from empty to full | 4000ms | linear | Stylesheet keyframes |
| Carousel spinner, if shown | Loading spinner | Continuous rotation | 1000ms | linear, infinite | Stylesheet keyframes |
| Hero text fallback | Hero text if scripted entrance fails | Opacity fade after a delay | 500ms after 4000ms delay | forwards fill | Stylesheet keyframes |
| Page scroll | Whole page | Smooth or eased scrolling behaviour | not recorded | not recorded | Not observed as a timed event |
| Carousel auto-advance | Featured slides | Automatic rotation interval | not recorded | not recorded | Not observed; manual navigation only |
| News row hover | Row background and arrow | Background lightens, arrow nudges | not recorded | not recorded | State change only |

Reduced-motion handling: when the visitor prefers reduced motion, remove the load fades, slide crossfades, pill sliding, and panel expansion, and show all content in its final state immediately. The stylesheet evidence includes a reduced-motion media query, so this behaviour is part of the design, not an optional extra.

## Responsive

Breakpoints observed in the stylesheet include 640, 768, 900, 1024, 1280, 1440, 1600, 1700, and 1920 pixels, with mobile-specific rules below 768 and 900 pixels and hover-only rules guarded by hover-capable, fine-pointer media queries. Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered successfully, so the layout claims below cover both ends; intermediate widths follow the breakpoint list but were not individually rendered, and that limit should be kept in mind rather than papered over.

On mobile, navigation collapses behind the Menu button, the hero statement wraps to several lines at a reduced size, the featured counter and label stack above the media, project cards and the index grid become a single column, news rows stack their meta above the headline, the blue closing panel keeps its headline and link with reduced padding, and the footer zones stack vertically with the newsletter form full width. Touch targets stay at least 36 pixels tall. On desktop, the navigation bar shows all five links, latest projects sit three across, the index sits two across, news rows align on one baseline, and the closing panel text anchors toward its lower edge. At very wide screens above 1600 pixels, type and the centred wordmark column scale up modestly rather than stretching lines to unreadable lengths. No horizontal scrolling occurs at either rendered viewport, and placeholder boxes keep their aspect ratios so content below never jumps as the page settles.

## What does not exist

There is no pricing section, no services price list, no testimonial slider, no team member grid with portraits, no client logo images, no search box, no language switcher, no dark-mode toggle, no chat widget, no pop-up, and no consent or cookie banner of any kind. There are no real photographs, films, or logos; every visual is a labelled placeholder. There is no blog article body on this page, only news headlines linking onward, and no contact form beyond the newsletter email field and the "Let's talk" link. Do not add social media icon rows, award badges, statistics counters, or a map. If a feature is not described in the sections above, it does not belong in the build.

## Build

Build a single HTML page with embedded styles and a small amount of script for the mobile menu, the featured carousel, scroll fade-ins, and the newsletter confirmation. Use semantic landmarks: header, nav, main, section elements with headings in order, and footer. Give every placeholder box a role of img with an aria-label matching its visible label, or mark it decorative where the caption already conveys the meaning. Implement the carousel with four slides in the DOM, toggling visibility and aria-hidden so screen readers announce the current project title and counter through a polite live region. Implement scroll fade-ins with an intersection observer that adds a visible class once, falling back to fully visible content if scripting is unavailable, mirroring the stylesheet fallback noted in §8A. Keep the colour palette to the seven measured values in §1, type to the grotesque and mono characters described, and radii to the small values specified. Links use in-page anchors or the .example domain only. The finished page should work opened directly as a file, with no build step, no network requests, and no console errors.

## Verify

Check the finished page against this list before handing it over. The header shows the wordmark and five links on desktop and a working Menu button on mobile. The hero statement is the largest text and animates in once. The featured carousel shows four projects, a correct counter, working previous and next buttons, and the crossfade and indicator timings from §8A. The who-we-are paragraph, wordmark block, three latest projects, eight news rows, eight index cards, blue closing panel, and footer with newsletter are all present in that order. Only the seven measured colours appear; searching the file for colour values returns no others. No real brand, project, or person names from any reference appear anywhere, and every email or external-looking link uses .example or an in-page anchor. At 390 pixels wide there is no horizontal scroll, tap targets are comfortable, and news rows stack cleanly; at 1440 pixels wide the three-across and two-across grids align. Keyboard tabbing reaches every control with a visible focus outline, reduced-motion removes non-essential animation, and the newsletter form confirms inline without reloading. Finally, confirm there is no cookie banner, pop-up, pricing, testimonial, or other section listed under "What does not exist".
