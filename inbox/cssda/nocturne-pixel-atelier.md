---
title: Nocturne Pixel Atelier
sourceUrl: https://anthracitestudio.be/en/
siteType: Agency & Studio
author: tole
tags: dark portfolio, web design studio, pixel hero, serif display, project grid
---

# Nocturne Pixel Atelier

## Role

You are a senior front-end designer-developer building a single-page marketing site for a one-person web design and development studio. Work as if handing over a polished, production-ready homepage: semantic structure, careful typography, restrained colour, and motion that feels deliberate rather than decorative. Every name, person, project, quote, award, and address in this specification is fictional placeholder content; keep it fictional and do not substitute any real brand, client, or person.

## Goal

Recreate the feel and structure of a dark, editorial studio homepage that sells custom websites optimised for search engines and AI answer engines. The page must read, in order, as: a floating bottom navigation bar, a full-viewport pixel-lens hero with a huge serif headline, a client logo wall, a word-by-word manifesto, a four-column services index, a featured-projects section switchable between grid and list, an awards ledger, a tabbed testimonials wall, and a dense expertise footer. A visitor should understand within one screen that one named practitioner designs, builds, and promotes the whole site personally, with no middlemen.

## Rules

- Build one self-contained page; no external images, fonts, or libraries are required. Use labelled placeholder boxes wherever photography, project artwork, logos, or portraits would sit, each box carrying a short text label describing the missing media.
- Do not add a cookie banner, consent bar, newsletter modal, chat widget, pricing table, blog feed, or e-commerce cart. None of those belong on this homepage.
- Keep all copy fictional. Contact links use the `.example` domain only, for example `hello@nocturne-pixel.example`. Never use a real domain or a real person's name.
- Motion must respect `prefers-reduced-motion`: when reduced motion is requested, reveal content immediately with no translation, scaling, or bar wipes.
- Interactive controls must be real buttons or links with visible focus states and accessible names. The grid/list switch, the testimonial tabs, the logo-wall pause control, and the mobile menu toggle must all work with keyboard alone.
- Do not invent animation timings beyond the Motion Table in §8A. Where the table says "not recorded", keep the effect static or use a plain instant state change.

# Replica Specification

## §1 Palette and type

The page is a near-black blue-tinted dark theme with white text, punctuated by one saturated electric blue and one soft peach. Measured colours, and the only hex values to use, are: deep ink background `#04040e`, pure white `#fff`, off-white panel `#fafafa`, primary electric blue `#0004eb`, bright electric accent `#3d4bff`, pale periwinkle `#838dff`, and soft peach `#f6beb1`. Muted text and hairlines are white at reduced opacity rather than extra hues; derive them with alpha over the ink background so no new hex values appear. The peach is a rare warm counterpoint, suitable for a highlighted word, an error note, or one testimonial accent, never as a large fill. The electric blue carries links, active states, reveal bars, and the scramble/hover accent on labels.

Typography uses three voices by character. Headlines use an elegant, high-contrast serif with soft bracketed serifs and a true italic, set large with tight leading and slightly tightened letter-spacing; italic words inside a headline are a signature device, so mix roman and italic within the same line. Body copy uses a clean, friendly humanist sans with variable weight, set around 15–18px with generous line-height. Labels, eyebrows, navigation, tags, dates, and the oversized display numerals use a monospace, typewriter-character face, usually uppercase at 11–12px with wide letter-spacing. Section titles clamp roughly between 48px and 104px; secondary headings clamp between about 22px and 40px; small meta text sits at 11–13px. Keep the hierarchy stark: huge serif statements, small mono labels, quiet sans paragraphs.

Corners are mostly square or gently rounded: cards and panels around 8–12px radius, pills and toggle tracks fully rounded at 999px, avatars and dots circular, and an occasional asymmetric speech-bubble corner treatment on testimonial cards. Hairline borders in translucent white separate almost every block; the design is a ledger of ruled rows as much as a gallery.

## §2 Floating bottom navigation

Navigation is not a top header. A fixed pill-shaped bar floats at the bottom centre of the viewport, above all content, with a dark translucent background, a hairline border, and a soft shadow. Inside, left to right: a small square logo placeholder labelled "Logo", the studio name in mono uppercase, a divider, then links Home, Services, About, News, and FAQ, followed by a "See the projects" link, a filled electric-blue "Contact me" pill button, and a two-item language switch showing FR and EN with EN active. On narrow screens the bar collapses: the link list hides behind a two-bar menu toggle, and opening it expands the bar upward into a panel containing the same links stacked in large serif rows, plus the language switch. The bar width is capped so it never touches the viewport edges, leaving a small margin on mobile. A visually hidden "Skip to content" link is the first focusable element. The bar stays visible while scrolling; it is the page's only persistent chrome.

## §3 Pixel-lens hero

The hero fills the first viewport on the ink background. Behind the text sits an abstract pixel-field artwork: a grid of small squares whose brightness and size respond to the pointer like a lens, brightest near the cursor and dissolving toward the edges, rendered as a labelled placeholder panel reading "Pixel lens artwork — pointer-reactive dot field" if canvas work is out of scope. Over it, a mono eyebrow reads "Independent web designer & developer", then the headline in huge serif across three lines: "Custom websites," / "built for search" / "and *AI answers*." with the final phrase in italic and one word optionally underlined by a hand-drawn-feeling stroke. Under the headline, a sans paragraph of two or three lines explains that the studio builds fast, easy-to-manage sites and automates repetitive tasks, based in a fictional town and working remotely anywhere. Two calls to action follow: a filled blue pill "Email me" and an outlined pill "See the projects", each with a small arrow glyph. Headline lines reveal one after another behind sweeping blue bars on load, as specified in §8A; the paragraph and buttons fade and rise after the headline.

## §4 Client logo wall

Directly under the hero, a ruled strip holds a wall of thirteen client logo placeholders in a single row on desktop, each a labelled box such as "Logo — Harbour Bakery" in muted white. The row drifts slowly sideways in a loop, or sits static if motion is reduced, and a small mono button labelled "Pause the logos" toggles the drift, changing its label to "Play the logos". Logos brighten from muted to full white on hover. On mobile the wall wraps to two rows or continues its drift at a smaller size; keep the pause control reachable. Above or beside the wall, a tiny mono caption reads "Trusted by small teams and partner agencies".

## §5 Manifesto

The manifesto section opens with a mono eyebrow "Manifesto" and a large serif statement of about twenty-five words, for example: "I design and build websites that are fast, findable, and made to convert. From first sketch to final line of code, every detail serves your goals." The statement is typeset word by word so each word can brighten in sequence as the section scrolls into view, starting dim and ending full white, with three words carrying a blue highlight mark behind them. Below, two columns: a sans paragraph introducing the fictional founder, Mara Veld, explaining she founded the studio to see projects through personally with no subcontracting, and a pair of links, "Let's talk about your project" as a blue pill and "More about me" as an underlined text link. Generous vertical padding separates this section; it should feel like a printed statement page.

## §6 Services index

A section titled, in serif, "From design to code, all the way to AI." with an "All services" link at the right. Four columns, each headed by a small geometric icon placeholder, a mono number, a serif or strong sans heading, a one-line pitch, and a ruled list of three sub-service links ending in a diagonal arrow. The columns are: "Design & content" (interface design, visual identity, web animation), "Web development" (custom business site, custom theme build, site redesign), "Search & AI visibility" (technical SEO, AI-answer visibility, performance audit), and "Artificial intelligence" (workflow automation, team training, AI strategy). Rows brighten and the arrow slides on hover. On tablet the columns pair into two-by-two; on mobile they stack, each list still ruled. Hairlines above each column keep the ledger feeling.

## §7 Featured projects

The projects section is headed "They trusted me with their image." in serif, with an intro paragraph about small businesses, industrial groups, and partner agencies over several years. At the right of the header sits a two-button view switch, "Grid" and "List", in a pill track with the active option filled. Four fictional projects are shown. In grid view each project is a card: a large artwork placeholder labelled with the project name, tag chips in mono uppercase (for example "Web design", "Development", "SEO"), a serif title, and a one-line description. The four projects are: a summer racket-sports camp site with online enrolment, a multidisciplinary therapy centre with appointment booking, a charity foundation site telling one family's story, and a social launch campaign for the studio itself. In list view the same four projects become ruled rows: index number, project name in large serif, category meta in mono, and a circular arrow button; hovering a row reveals a floating artwork thumbnail that follows the row or fades in at its right edge. Below the projects, a centred outlined pill reads "See all projects". Switching views animates rows in with a short stagger; the chosen view persists only for the session.

## §8 Awards ledger

A dark section titled "Noticed by the juries." lists fictional honours as a ledger grouped by awarding body. Five groups, each with the body name in mono uppercase at the left and ruled rows to the right: each row holds an award label such as "Honourable Mention", "Site of the Day", "Best Interface", or "Best Innovation", and a mono date at the far right. Ten rows in total is the right density. Rows fade from muted to white on hover, and the date column stays right-aligned in tabular mono. No trophy imagery; typography and rules carry the section. Keep award names generic and fictional.

## §9 Testimonials

The testimonials section is headed "They say it better than I do." with a tab switch between "Clients" and "Collaborators", each tab showing a count badge (five clients, three collaborators). Eight quote cards in total sit in a masonry-like column layout on desktop and a single column on mobile. Each card holds a large serif quote, the fictional speaker's name in sans, their role in mono muted text, and a small portrait placeholder labelled with initials. One or two cards may invert to the off-white panel with ink text for rhythm. Switching tabs cross-fades and re-staggers the cards; quotes themselves never auto-rotate. All speakers, roles, and organisations are invented; keep praise specific but plausible, mentioning responsiveness, speed of launch, and attention to type.

## §10 Footer

The footer is dense and editorial. Top area: a large serif line "Web design, development, search & AI" beside the studio name, then contact details in mono — `hello@nocturne-pixel.example`, "Based in Brume-sur-Lys (fictional), working remotely anywhere". Middle: three columns — an expertise index of about seventeen mono links grouped under design, development, search, and AI; a site navigation column (Home, Projects, Services, About, News, FAQ, Contact); and a social column (LinkedIn, Instagram, Facebook, and a design-gallery profile) as text links with arrows. Bottom row: copyright line with the current year, "All rights reserved", a playful mono line "made with love — passion — smile", and legal links Legal notice, Privacy policy, and Cookies. The footer background may lift slightly from the page ink with a hairline top border, and the oversized studio wordmark can span the full width at the very bottom in outlined or very muted serif.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Headline line bars | Blue bar sweeps across, line appears behind it, lines staggered by line index | 1200ms, plus 80ms per line | cubic-bezier(.77, 0, .18, 1) | CDP rendered |
| Page load | Hero paragraph and buttons | Fade in while rising | 800ms opacity, 1000ms translate | cubic-bezier(.25, 1, .5, 1) | CDP rendered |
| Page load | Section title bars | Bar sweep then title show, delayed | 1900ms bar, show at 750ms and 1350ms | cubic-bezier(.77, 0, .18, 1) | CSS measured |
| Scroll into view | Project card bars | Bar sweep, content shows after delay | 1100ms bar, 440ms show delay | cubic-bezier(.77, 0, .18, 1) | CDP rendered |
| Scroll into view | Project rows (list view) | Row rises and fades in, staggered | 700ms | cubic-bezier(.25, 1, .5, 1) | CDP rendered |
| Scroll into view | Manifesto words | Words brighten one by one (27 words observed) | 350ms opacity | ease | CDP rendered |
| Hover | Service and footer links | Colour and background shift | 300ms | ease | CDP rendered |
| Hover | Project card artwork | Scale and clip reveal with slight delay | 500ms scale, 500ms clip-path, 100ms delay | cubic-bezier(.34, 1.56, .64, 1) for scale | CDP rendered |
| Hover | Arrow icons in rows | Translate diagonally | 230–350ms | cubic-bezier(.5, 1, .89, 1) | CDP rendered |
| Click | Grid/List switch | Rows re-enter with stagger of 75ms per row | 350ms translate | cubic-bezier(.5, 1, .89, 1) | CDP rendered |
| Click | Testimonial tabs | Cards cross-fade and rise | 350–600ms | cubic-bezier(.25, 1, .5, 1) | CDP rendered |
| Click | Mobile menu toggle | Panel expands, links stagger in | 500ms translate, 300ms opacity | cubic-bezier(.25, 1, .5, 1) | CSS measured |
| Idle | Logo wall drift | Continuous sideways loop, pausable | not recorded | linear | JS literal |
| Idle | Footer wordmark cycle | Slow ambient cycle | 4600ms | not recorded | JS literal |
| Pointer move | Hero pixel lens | Dot field brightens near cursor | not recorded | not recorded | JS literal |
| Hover | Mono labels | Character scramble resolving to label text | 250–650ms | not recorded | JS literal |

Unobserved behaviours — exact logo-drift period, pixel-lens falloff curve, and screensaver timing after inactivity — are not recorded; implement them plainly or omit them rather than inventing values. A screensaver-style overlay after long inactivity may exist but is not required for this replica.

## Responsive

The dominant breakpoint is 809px: below it, multi-column sections stack, the bottom bar collapses behind its toggle, headline sizes drop to their clamp minimums, and the logo wall compresses. Secondary breakpoints near 1099px, 1024px, 991px, 767px, 679px, and 600px refine column counts and paddings. Hover-only effects (floating list thumbnails, logo brightening, arrow slides) are disabled where hover is unavailable, and touch targets stay at least 44px. The container is fluid at about 92vw with no hard maximum on very wide screens, so ruled rows stretch edge to edge with consistent side gutters around 20–25px. Test at 1440×900 and 390×844; at the small size the hero headline must still fit three lines without horizontal scrolling, and the floating bar must not cover the footer legal row — add bottom padding to the page equal to the bar height plus margin.

## What does not exist

There is no top header, no hero photograph of a person, no pricing, no booking calendar, no blog grid on the homepage, no newsletter form, no chat bubble, no cookie or consent banner, no language other than the FR/EN switch labels, and no real client logos or portraits — every visual is a labelled placeholder. Do not add a light-mode toggle; the page is dark throughout, with at most one inverted off-white testimonial card and off-white panels inside project artwork placeholders.

## Build

Build a single HTML page with embedded CSS and a small amount of vanilla JavaScript for the view switch, testimonial tabs, logo pause, mobile menu, manifesto word brightening, and the optional pixel-lens canvas. Use CSS custom properties for the seven palette colours, the three type voices, and the shared easings from §8A. Structure the document with landmarks: skip link, main containing hero, logo wall, manifesto, services, projects, awards, and testimonials sections in that order, then the footer, with the bottom navigation as a fixed nav element after the footer in source order but visually floating. Reveal-on-scroll can use an intersection observer adding a class that triggers the bar-sweep and rise transitions; content must remain visible if JavaScript fails, so apply hidden initial states only from script. Keep the whole build dependency-free and readable.

## Verify

Check that: the page renders dark with the seven-colour palette and no extra hues; the bottom bar floats, collapses on mobile, and never overlaps footer text; the hero headline mixes roman and italic serif and reveals line by line; the logo wall pauses and resumes; manifesto words brighten in order; services show four columns collapsing correctly; projects switch between grid and list with working keyboard focus; awards read as a ruled ledger with right-aligned dates; testimonial tabs show five client and three collaborator cards; every image area is a labelled placeholder; all links use `.example` or in-page anchors; reduced-motion mode shows all content instantly; and no cookie banner, modal, or chat widget appears anywhere.
