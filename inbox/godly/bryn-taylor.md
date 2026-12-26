---
title: Ellis Rowan — Freelance Product and Website Designer
sourceUrl: https://www.bryntaylor.co.uk
siteType: Portfolio
author: tole
tags: portfolio, product design, web design, templates, freelance
---

# Ellis Rowan — Freelance Product and Website Designer

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page portfolio homepage for a fictional freelance product and website designer. Work from this specification alone. The result must read, at a glance, as the calm, confident personal site of an experienced independent designer: a slim announcement banner, a simple text navigation, an oversized name-and-role hero on a slowly colour-cycling pastel wash, a scrolling row of client wordmarks, a filterable grid of case-study cards, a short list of side ventures, a horizontally scrolling wall of testimonials, an arrowed services list, a row of purchasable website-template cards, a friendly contact block, a writing index with a sticky heading, an email-list signup, and a dense directory-style footer. Every person, company, product, price, quotation, and sentence in the build is invented for this replica; nothing is copied from any real designer or client.

## Goal

Produce one self-contained, responsive homepage that lets a prospective client understand three things within a minute: this designer designs websites and digital products for established technology companies, also builds sites in popular no-code tools and sells ready-made templates, and can be contacted by copying one email address. The page must feel editorial and unhurried rather than salesy: black text on white, one soft pastel family reserved for the hero and announcement areas, hairline rules above each section title, generous side padding, medium-weight grotesque type at large sizes, small pill tags and arrow links, rounded image cards, and restrained motion that is mostly a slow pastel background cycle, a logo marquee, a choreographed page-load entrance, and quick hover transitions. Success is a page that looks finished at desktop and mobile widths, has working filters, copy-email buttons, sliders, and forms as front-end interactions, and never implies that a real person, real client work, or a real shop exists behind it.

## Rules

- Build only the homepage described here. Do not add case-study pages, an about page, a blog article page, a checkout, a login, or any second route; every outward link is a fictional example address.
- Use the fictional designer name Ellis Rowan everywhere. Invent all copy, client names, project titles, testimonials, template names, prices, dates, and subscriber counts in the same spirit and approximate shape as the sections below, with different wording and different numbers from any real portfolio.
- Use only the measured palette in §1. Do not introduce additional brand colours; describe any other colour need in words and map it to the nearest palette colour or to black or white at reduced opacity.
- All imagery is labelled placeholder boxes with descriptive captions, for example "[Placeholder: mobile banking app screens on a pastel backdrop]". Do not hotlink photographs, logos, avatars, or icons from elsewhere, and do not draw a real company's logo. Client wordmarks are plain invented text set in the page typeface. Simple inline geometric marks you draw yourself (arrows, carets, a copy icon) are allowed.
- Every link points to a fictional example address such as https://ellisrowan.example/work or to an in-page anchor. The contact email shown and copied is hello@ellisrowan.example.
- Do not replicate any cookie or consent banner, privacy-preferences dialog, chat widget, or tracking notice.
- Motion must follow §8A exactly where a duration is given. Where §8A says "not recorded", either omit the animation or use a plain instant state change; do not invent a timing and present it as measured.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, stop the pastel cycle on its first colour, stop the marquee, skip the entrance choreography, and show final states immediately.
- Keep the page accessible: one top-level heading, logical heading order, visible focus states, sufficient contrast for body text on its background, real buttons for filters and copy actions, a keyboard-operable testimonial slider, and alt-style captions for every placeholder.
- The copy-email buttons copy the fictional address and briefly change their label to confirm; they never open a mail client. The email-list form validates the address shape locally and shows an inline confirmation without sending anything. Template prices are display text only; nothing can be bought.

## Replica Specification

The page is a single long scrolling document in this order: announcement banner; header navigation; hero with name, role, introduction, and actions; client wordmark marquee; selected work with category filter; ventures; testimonials slider; services list; popular templates; contact block; writing index; email-list signup; directory footer. The hero and header share one pastel surface whose background slowly cycles through five pale tints; everything below sits on white. Each major section opens with a thick-ish black hairline rule (about two pixels) and a section title row, sometimes with a "View all" arrow link on the right. The container is wide, roughly eighty rem (about 1280 pixels) at desktop, inside side padding that steps down from four rem through three and a half and three to two and a half rem as the viewport narrows. Cards are image-first with a title-and-arrow line and a one-line subtitle beneath; testimonial cards are text-first with a round avatar placeholder and an attribution; service and writing rows are full-width list items separated by hairlines. On mobile the navigation collapses, grids stack or become swipeable rows, the writing heading stops being sticky, and the footer directory wraps into fewer columns.

## §1 Palette and type

Measured palette, seven colours maximum, used for everything:

- Black `#000` — all primary text, rules, buttons, footer text, and the darkest accents.
- White `#fff` — page background below the hero, cards, and text on black.
- Pale mint `#f2fce2` — first and resting colour of the hero pastel cycle, announcement and highlight washes.
- Pale cyan `#eafbfc` — second colour of the hero pastel cycle.
- Pale lavender `#eff0fc` — third colour of the hero pastel cycle.
- Pale pink `#fcedf6` — fourth colour of the hero pastel cycle.
- Pale peach `#fcf2ed` — fifth colour of the hero pastel cycle.

No other hex values may appear. Secondary and tertiary text, hairline borders, and faint card fills are black at reduced opacity (roughly two-thirds opacity for secondary text, just over half for tertiary text, and under a tenth for borders and faint fills); placeholder artwork tints are described in words ("a deeper wash of the pale mint") and implemented with opacity over these colours rather than new hex values. The five pastels appear together only in the cycling hero surface; elsewhere, if a pastel is needed, use the pale mint alone.

Typography character: one clean neo-grotesque sans-serif for everything, regular and medium weights only, with a system monospace reserved for any tiny technical label if needed at all. The hero name-and-role heading is extra-large — the measured scale tops out around five rem (about eighty pixels) at desktop, stepping down through three and a half rem toward two and three-quarter rem on small screens — set medium weight, tight line-height, sentence case, black on pastel. The introduction paragraph is large text, about one and seven-eighth rem at desktop stepping down to one and three-eighth rem, line-height near 1.4, with inline underlined links for client names and services. Section titles sit around one and a half to one and three-quarter rem, medium weight. Card titles are about one and a quarter rem medium; card subtitles and body copy about one to one and an eighth rem, line-height near 1.5, secondary text at reduced opacity. Testimonial quotations are one and a quarter rem. Small labels, tags, dates, and read-times are seven-eighths rem medium; the smallest footer and caption text is three-quarter rem. Buttons and navigation links are around one rem, medium weight. Breakpoints measured in the stylesheet are 480, 768, and 1024 pixels (max-width companions at 479, 767, and 1023); use 1024 as the main collapse point for two-column areas and the sticky writing heading, 768 for card grids, and 480 for the tightest padding and type steps. Corner radii: small controls about a quarter rem, tags and image cards about three-quarter rem, larger cards one rem, pills and avatars fully rounded.

## §2 Announcement banner and header navigation

At the very top sits a slim announcement banner on the pastel surface: a small black pill labelled "New", a short fictional announcement such as "Unlimited access to all of my website templates", a centred dot separator, and a "Get the bundle" link ending in a right arrow. It is one centred line on desktop and wraps gracefully on mobile; it does not dismiss and contains no close button in this replica.

Below it, the header carries a simple text navigation: Work, Writing, About, Services, Templates, Contact — plain medium-weight links, no logo image, no dropdown menus — with a "Copy email" pill button on the right, black or white with a small copy glyph, duplicated in the mobile menu. A "Browse templates" arrow link may sit at the header's edge or directly under the hero actions. The header shares the hero's cycling pastel background so banner, navigation, and hero read as one continuous coloured block. On mobile the links collapse behind a menu button into a simple stacked panel; the panel's entrance timing is not recorded, so keep it instant or near-instant, operable by keyboard, closable with Escape, and returning focus to the menu button. A skip-to-content link is the first focusable element.

## §3 Hero and client wordmark marquee

The hero sits on the cycling pastel wash. The single top-level heading presents the designer's name and role as two stacked lines or one flowing statement, for example "Ellis Rowan" over "Freelance product and website designer", set extra-large in black. Beneath it, the large introduction paragraph, invented in the same cadence: a senior freelance designer with over a decade of experience who has worked for dozens of leading technology companies — naming four fictional clients as inline underlined links — and who designs websites, digital products, and custom icon sets, and builds websites in two named fictional no-code tools, each also an inline link. Under the paragraph, two actions side by side: a black "Copy email" pill button and a "Browse templates" arrow link; a secondary "Templates" arrow link may repeat nearby. To one side or below the text, a strip of work-image placeholders — labelled boxes such as "[Placeholder: fintech onboarding screens]", "[Placeholder: marketing site hero]" — hints at recent projects without claiming to be them.

Directly beneath the hero text, still on or just below the pastel block, runs the client wordmark marquee: a single clipped row of roughly eighteen invented company names set as plain text wordmarks in black at reduced opacity, duplicated once for a seamless loop, drifting slowly leftward with soft faded edges and pausing on hover, per §8A. The marquee is decorative; the same names should be available to assistive technology as a plain list, and under reduced motion the names wrap into a static centred row with no movement and no duplication visible. The whole hero — heading, introduction, work images, and marquee — participates in the page-load entrance choreography described in §8A: the page slides up into place, the heading un-skews and fades in, the container and images fade in, and each section-title divider grows from the left.

## §4 Selected work and ventures

The work section opens with its hairline rule and the title "Work", followed by a filter row of pill tags — All, Product, Web — with the active tag filled black with white text and the others outlined or faint-filled, and a small status line such as "Showing all 6 projects" that updates when a filter is chosen. Below, a grid of six project cards, two columns at desktop. Each card is a large rounded image placeholder with a descriptive caption, then a title line — fictional project name plus a right arrow — and a one-line subtitle describing the outcome, for example a fictional finance app with "Onboarding new employees in-app", a places-saving app with "Save your favourite places", a studio site with "Marketing site design and build", an expenses product with "Hassle-free allowances", and a banking product with "Credit scores, simplified". Cards link to example addresses. Filtering hides non-matching cards and updates the count text; the filtering animation itself is not recorded, so cards may simply appear and disappear. Hovering a card may shift its arrow or lift the image slightly using the measured hover transition in §8A.

The ventures section follows the same pattern at smaller scale: rule, title "Ventures", and four compact cards in a row or two-by-two grid, each an image placeholder, a name with arrow, and a one-line description — for example a curated gallery of notable websites, a template shop promising to "Launch your new site fast", a weekly newsletter for freelancers, and a curated second-hand clothing list. All names invented, all links example addresses.

## §5 Testimonials slider

The testimonials section opens with its rule, the title "Testimonials", and a "View all" arrow link on the right. Beneath it, a horizontally scrolling slider of testimonial cards with scroll-snapping, hidden scrollbar, and side padding aligned to the page container so the first card lines up with the section title while later cards bleed toward the viewport edge. There are many cards — a dozen or more — each carrying a two-to-four-sentence invented quotation praising communication, organisation, craft, and speed; a round avatar placeholder; and an attribution of invented name, role, and fictional company, for example a co-founder, a product coach, a chief executive, a founding designer. Quotations are set at one and a quarter rem in black; attributions are small, with the company at reduced opacity. The slider must be keyboard-operable and draggable or swipeable; any auto-advance is not recorded and must not be invented — the slider moves only when the visitor moves it. On mobile, cards take most of the viewport width and snap one at a time.

## §6 Services, popular templates, and contact

The services section opens with its rule, the title "Services", and a "View all" arrow link. Below, five full-width list rows separated by hairlines, each a large service name with a right arrow at the row's end: for example "Website design", "Digital product design", two rows naming fictional no-code build tools as "… development", and "Icon design". Rows link to example addresses; hovering a row may nudge its arrow using the measured hover transition.

The popular-templates section opens with its rule, the title "Popular templates", and a "View all" arrow link. Below, a grid of six template cards, three columns at desktop. Each card shows an image placeholder, a price line — a fictional amount such as "$149", one card marked "Free", and the first card an "Unlimited access" bundle at a higher fictional price — then the template name with arrow and a one-line description, for example "A sleek portfolio template for modern creative agencies", "A minimal one-page portfolio — great for product designers", "A dark, clean portfolio for designers", "A premium template for software startups with a blog built in", and "A vibrant, clean blog template for creators". Prices are display text; cards link to example addresses and nothing can be purchased.

The contact block opens with a small "Get in touch" label and the large heading "Have a project in mind?" followed by a paragraph inviting the visitor to send project details to the fictional email address, restating the services offered with inline links, and noting a fictional home city with availability for remote-friendly freelance work. Beneath it, the "Copy email" pill button and "Browse templates" arrow link repeat, followed by a row of plain-text social links — short-video, professional-network, template-platform, and video-channel names rendered generically or as invented handles — all pointing to example addresses.

## §7 Writing, email list, and footer

The writing section uses a twelve-column feel: a sticky title block on the left (rule, "Writing" title, and small category tabs such as Blog posts, Interviews, Side projects) that stays in place while the article list scrolls on the right. The list holds five article rows, each a title at about one and a quarter rem medium, then a small meta line with an invented date, a centred dot, and a read time such as "13 min read". Article titles are invented list-style headlines about choosing templates for consultants, résumés, personal sites, and designers. A "View all writing" arrow link closes the list. Below 1024 pixels the title block stops being sticky and stacks above the list.

The email-list block opens with its rule and the label "Email list", a heading such as "Get design insights and articles straight to your inbox", an email input with a fictional placeholder address, and a "Subscribe" arrow button; beneath, a small line with an invented subscriber count and an unsubscribe note. A hidden honeypot field labelled "Website (leave blank)" may be present for shape, invisible and unfocusable. Submitting validates the address shape locally and swaps in an inline thank-you message; nothing is sent.

The footer is a dense directory on white, opened by a short statement line such as "I'm Ellis — a freelance product and website designer based in [fictional city]" with "Email me" and "Copy email" actions. Below, many small link columns with tiny headings: template collections for each fictional platform listing invented template names; an affiliate note with a fictional percentage; component lists; category lists for each platform (Agency, Blog, Small business, Portfolio, Software); a Templates column; a Freelance column (Showcase, Leave a review, Suggest a template, Support); a ventures column repeating the §4 names; an "Ask AI about Ellis" link; a Pages column (Work, Writing, About, Services, Contact, Testimonials, Subscribe, Official info); and a Social column. A copyright line closes the page in the form "© [year] to ∞ Ellis Rowan". Every footer link is an example address. Columns wrap from many-across at desktop to two or three across on mobile.

## §8A Motion Table

Trust order: rendered capture first, then measured stylesheet values, then script literals, each row labelled with its source. Anything not listed here, or marked "not recorded", must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Whole page wrapper | Slide up from translateY(-8rem) to 0 | 1750ms | cubic-bezier(0.86, 0, 0.07, 1) | rendered capture |
| Page load, 600ms delay | Hero heading | Un-skew from skew(10deg) skewY(6deg) to none, with a parallel fade from opacity 0 to 1 | 2000ms skew, 2500ms fade | cubic-bezier(0.23, 1, 0.32, 1) | rendered capture |
| Page load, 500ms delay | Hero container, work images, logo marquee | Fade in, opacity 0 to 1 | 1500ms | cubic-bezier(0.755, 0.05, 0.855, 0.06) | rendered capture |
| Page load, 500ms delay | Header inner padding block | Fade in, opacity 0 to 1 | 500ms | cubic-bezier(0.755, 0.05, 0.855, 0.06) | rendered capture |
| Page load, 500ms delay | Section-title dividers | Grow from scaleX(0) to scaleX(1), origin left | 2000ms | cubic-bezier(0.215, 0.61, 0.355, 1) | rendered capture |
| Continuous | Hero and header pastel background | Cycle pale mint, pale cyan, pale lavender, pale pink, pale peach, back to mint, at 0/20/40/60/80/100 percent stops | 20000ms, infinite | linear overall, ease-out per stop | rendered capture |
| Continuous | Client wordmark marquee track | TranslateX 0 to -50 percent, looped, pauses on hover | 47000ms | linear | rendered capture |
| Hover / focus | Links and underlined text | Box-shadow underline, transform, and opacity change | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | measured CSS |
| Hover | Filter tags and wordmarks | Transform and opacity change | 250ms | cubic-bezier(0.165, 0.84, 0.44, 1) | measured CSS |
| Hover | Card arrows and icons | Rotate, scale, and opacity change | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | measured CSS |
| Image load | Placeholder imagery | Fade in from opacity 0 | 400ms | ease | rendered capture |
| Menu open (desktop panel) | Navigation panel | Fade in while rising six pixels, 50ms delay; exit fade | 150ms enter, 150ms exit | cubic-bezier(0.165, 0.84, 0.44, 1) | measured CSS |
| Filter change | Work cards and count text | Cards show or hide | not recorded | not recorded | — |
| Copy email | Button label confirmation | Label swaps and returns | not recorded | not recorded | — |
| Scroll | Testimonials slider | Native scroll with snap; no auto-advance | not recorded | not recorded | — |
| Scroll into view | Section content reveals below the hero | Any choreographed reveal | not recorded | not recorded | — |
| Menu open (mobile) | Stacked navigation panel | Entrance | not recorded | not recorded | — |

Rendered capture evidence: at desktop width the capture recorded 125 genuine started animations (181 raw events; canceled events and zero-duration transitions excluded), and at mobile width 137 genuine started animations (195 raw events, same exclusions). Both widths recorded the full entrance choreography — the 1750ms page slide-up, the 2000ms heading un-skew with its 2500ms fade at 600ms delay, 1500ms hero and image fades and 2000ms divider grows at 500ms delay — plus the 20000ms pastel background cycle, the 47000ms linear wordmark marquee, dozens of 400ms image opacity fades as imagery loaded during scrolling, and 250ms to 300ms opacity, translate, rotate, transform, and box-shadow transitions during hover and menu interaction. The marquee and pastel cycle therefore run at mobile width too; only reduced-motion preference stops them. No consent-banner animation was observed and none must be replicated.

Reduced motion: measured stylesheet rules stop the pastel cycle on the pale mint, stop the marquee, cancel the entrance animations and the page slide, and remove transitions under the reduced-motion preference; honour that globally — final states shown at once, pastel resting on mint.

## Responsive

Desktop, 1024 pixels and wider: full text navigation, extra-large hero heading, two-column work grid, three-column template grid, sticky writing title beside the article list, many-column footer directory, side padding up to four rem. Between 768 and 1023 pixels: side padding around three to three and a half rem, hero heading steps down, work cards may stay two-column with tighter gaps, template cards go two-column, the writing title stacks above its list, testimonial cards narrow. Below 768 pixels: navigation collapses behind a menu button, hero actions stack or wrap, work and venture cards go single column (venture cards may become a swipeable row), template cards single column, services rows keep full width with smaller type, footer columns wrap two or three across. Below 480 pixels: side padding two and a half rem, introduction text at its smallest step, announcement banner wraps to two centred lines, testimonial cards near full width. Touch targets stay at least forty-four pixels tall. No horizontal scrolling at any width; the marquee track and testimonial slider are the only elements wider than the viewport and both are clipped or scroll-contained by their wrappers.

Honest limits: the desktop and mobile behaviours above are specified from the measured breakpoints and the rendered captures described in §8A. Any behaviour not observed in capture — exact mobile-menu choreography, filter animation, copy-confirmation timing — is marked "not recorded" rather than guessed, and the build should keep those interactions simple and instant or near-instant.

## What does not exist

- No real designer, client, project, testimonial, template, or shop; no real email address and no working contact channel.
- No case-study, about, services-detail, writing-article, or template-detail pages. Every such link is an example address.
- No checkout, cart, payment, download, or account functionality. Prices are display text only.
- No cookie banner, consent dialog, privacy-preferences centre, chat widget, or tracking prompt.
- No dark-mode toggle, language switcher, currency switcher, or search box.
- No video, audio, autoplaying media, parallax scrolling, or scroll-jacking. The only continuous motions are the pastel cycle and the wordmark marquee.
- No auto-advancing testimonial carousel; the slider moves only under the visitor's control.
- No second page of any kind. The homepage is the whole build.

## Build

Build a single page with semantic landmarks: header with banner and nav, main with one section per §3 to §7 block, and footer. Use one stylesheet built on the §1 palette as custom properties and the measured 480, 768, and 1024 breakpoints. Implement the pastel cycle as a keyframed background on the shared header-and-hero surface using the five pastel stops; the entrance choreography as load-triggered animations matching §8A, gated so content is fully visible if scripting or animation fails; the wordmark marquee as a duplicated list translating to negative fifty percent, paused on hover and focus-within, replaced by a static wrapped row under reduced motion. Implement the work filter with real buttons, aria-pressed state, and a live-region count line; the copy-email buttons with the clipboard where available and a label-swap confirmation either way; the testimonials as a scroll-snap region with keyboard focusability; the email form with local validation and inline confirmation. Placeholder visuals are styled boxes with captions and simple inline geometric shapes in palette colours, labelled with their descriptive text; avatars are round placeholders with initials. Keep JavaScript small and dependency-free; the page must render its full content with JavaScript disabled, with all work cards visible and the marquee names readable as a list.

## Verify

- Palette audit: search the finished files for hex values; only the seven §1 colours appear, and no colour is introduced by an image, icon, or shadow.
- Brand audit: search for any real person, company, platform, or product name; none appears. Every link is an example address or in-page anchor; the only email uses the example domain.
- Structure audit: exactly one top-level heading; sections appear in the §2 to §7 order; six work cards, four ventures, a dozen or more testimonials, five service rows, six template cards, and five writing rows are present; the footer directory and copyright line close the page.
- Motion audit: every duration in the code matches a §8A row with its source; rows marked "not recorded" have no invented timing; the pastel cycle uses the five measured stops; the marquee pauses on hover; reduced motion rests the pastel on mint and stops all movement.
- Responsive audit: check roughly 1440, 1024, 768, and 390 pixel widths for stacking order, collapsed navigation, sticky-writing behaviour, clipped marquee, snap slider, and no horizontal scroll.
- Interaction audit: filter buttons update cards and count and expose pressed state; copy buttons confirm without opening a mail client; the slider is keyboard-operable; the email form confirms inline without sending; focus states are visible everywhere.
- Honesty audit: no cookie banner, no purchasable item, no claim that real client work or a real shop exists, and all names, quotations, prices, and counts are clearly invented.
