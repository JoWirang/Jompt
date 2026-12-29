---
title: Protohaven Design Platform Landing Page
sourceUrl: https://marvelapp.com
siteType: SaaS
author: tole
tags: saas, prototyping, design-tools, landing-page, collaboration
---

# Protohaven Design Platform Landing Page

## Role

You are a front-end developer building a single, polished marketing homepage for a fictional collaborative design platform. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the header state, mobile navigation, and dropdown menus. Do not use a framework unless the host project already requires one, and do not load external images, fonts, logos, or scripts.

## Goal

Recreate the structure, rhythm, and interaction character of a mature software-as-a-service homepage for product-design teams: a slim announcement bar, a fixed header with grouped navigation, a centred hero with an email sign-up form and a large product visual, a process section, a customer-proof section, an enterprise section, an integrations section, and a dense multi-column footer. All brand names, people, companies, copy, prices, and contact details in the build must be the fictional ones specified below.

## Rules

- Use only the fictional brand name Protohaven and the fictional copy in this specification. Do not introduce any real company, product, customer, or social-network name anywhere in visible copy, alt text, metadata, or code comments.
- Every image, screenshot, logo, avatar, and illustration is a labelled placeholder box drawn with CSS. Give each placeholder a visible label such as "Product canvas placeholder" or "Customer logo placeholder" and an accessible name. Never hot-link media.
- Email addresses and links must use the reserved `.example` suffix only, for example `hello@protohaven.example` and `https://protohaven.example/pricing`. Never use a real domain.
- Do not build a cookie banner, consent dialog, chat widget, exit-intent popup, or newsletter modal. None of those belong in this replica.
- Keep the page readable with JavaScript disabled: all copy and placeholder boxes must be present in the initial HTML, and navigation links must remain ordinary anchors.
- Respect `prefers-reduced-motion` by disabling looping and entrance motion while keeping state changes instant and legible.
- Buttons and links need visible focus states, sufficient contrast, and touch targets of at least 44 by 44 pixels on small screens.

# Replica Specification

## §1 Palette and type

Use a bright, friendly product palette on a near-white ground. The measured colours to use, and the only hex values allowed in the build, are: sky blue `#1fb6ff` for primary actions and links, deep ink `#222d39` for headings and body text, soft off-white `#f9fafb` for alternating section backgrounds, near-black `#0c1014` for the footer ground, fresh green `#60d956` for positive accents and small status dots, warm amber `#ffae30` for secondary highlights and announcement emphasis, and muted slate `#8792a1` for secondary text, captions, and hairline-adjacent labels. Derive tints and shades from these seven colours with opacity or `color-mix` rather than adding new hex values. White surfaces may be expressed through the off-white above lightened with transparency over the page ground; keep the visual result clean white in the header and hero.

Typography is a humanist geometric sans-serif with slightly rounded letterforms, similar in character to a friendly grotesque: generous x-height, open apertures, and medium-weight headlines rather than extra-bold display type. Use a system sans stack only; do not name or load a proprietary typeface. Headlines are sentence case, tightly leaded at roughly 1.1 to 1.2 line-height, with modest negative letter-spacing. Body copy sits around 17 to 18 pixels on desktop with 1.55 line-height. Eyebrow labels and footer column headings are small, semibold, and sentence case or lightly tracked uppercase. Buttons are semibold, never uppercase, with fully rounded or generously rounded corners.

Layout uses a centred container of roughly 1180 pixels with side padding that grows at larger widths. Sections breathe with large vertical padding, alternating white and off-white grounds, and centred text blocks for the major marketing beats. Cards and media placeholders use soft shadows, thin borders, and corner radii in the 8 to 16 pixel range. The overall impression is light, airy, and optimistic, with colour used as cheerful accent rather than decoration everywhere.

## Announcement bar

At the very top, above the header, place a slim full-width announcement strip on the deep ink ground with white text. Centred copy reads: "User testing for interactive prototypes and short surveys is now available in Protohaven Research." Follow it with an inline underlined link, "Try it free", pointing to `https://protohaven.example/research`. The strip is one line on desktop and wraps to two centred lines on narrow screens. It scrolls away with the page; only the header below it is fixed. Keep its height compact, around 40 pixels on desktop, with 14-pixel text.

## Header and navigation

The header is fixed to the top of the viewport, full width, initially transparent or white over the hero, and it gains a white background, a subtle shadow, and slightly reduced vertical padding once the visitor scrolls. That scrolled-state change animates background colour, top and bottom padding, and box shadow together over 150 milliseconds with an ease curve; this timing was observed in the rendered page on both desktop and mobile widths, so reproduce it exactly.

On the left sits the Protohaven wordmark: a simple geometric placeholder mark, a rounded square divided by a diagonal in sky blue and green, followed by the word "Protohaven" in semibold ink. The centre-left navigation contains four items: "Features", "Examples", "Blog and more", and "Enterprise", then "Pricing". On the right are a quiet "Sign in" link and a solid sky-blue pill button labelled "Sign up free".

"Features" and "Blog and more" open dropdown panels on hover and on keyboard focus. The Features panel is a wide white card with a soft shadow, organised into a small grey eyebrow, "Core features", above four entries, each with a small coloured icon placeholder, a semibold title, and a one-line description: "Prototyping — Create interactive mockups", "User testing — Validate designs at speed", "Developer handoff — Automatic design specs", and "Integrations — Power up your workflow". Below a hairline, a second eyebrow, "More", introduces text links: "Wireframing", "Design", "Collaboration", "Protohaven Research", "Desktop companion", and "Take the platform tour". The Blog and more panel mirrors this shape: an eyebrow "Community", entries "Blog — Explore the best articles in design, updated daily" and "Case studies — See how customers ship faster with Protohaven", then a "Free resources" group with "eBooks", "Webinars", and "Product updates", and a "Protohaven Academy" group with "Overview" and "Prototyping basics".

Dropdown panels appear with a short fade-and-rise: they start slightly lowered and scaled down, then settle into place. The measured stylesheet timing for this popover pattern is 300 milliseconds; the exact easing was not separately recorded, so use a gentle ease-out and note that choice in code comments only if needed. Panels must close on Escape, must not trap focus, and must remain reachable by keyboard tab order. On mobile the centre navigation collapses behind a hamburger button; opening it reveals a full-height white panel with large stacked links — Features, Examples, Blog and more, Enterprise, Pricing, Sign in — and a full-width "Sign up free" button at the bottom. The mobile panel links are large, around 28 pixels, with generous row spacing.

## Hero

The hero is centred, on white, with generous top padding to clear the fixed header. A single large headline, around 56 to 64 pixels on desktop and 36 to 40 on mobile, reads: "Rapid prototyping, testing and handoff for modern design teams". Beneath it, a two-line supporting paragraph in slate, constrained to roughly 720 pixels: "Protohaven has everything you need to bring ideas to life and transform how you create digital products with your team, placing the power of design in everyone's hands."

Below the paragraph sits an email capture row: a rounded email input with the placeholder "Work email" and an attached or adjacent sky-blue button labelled "Sign up free with email". Under the form, a small slate caption reads: "Free plan included · No credit card required". Submitting the form does nothing networked; prevent the default action and show an inline confirmation message, "Thanks — check your inbox to finish setting up your workspace." Validate a basic email shape and show an inline error, "Please enter a valid work email.", when it fails. Both messages appear in place without shifting the layout more than one line.

Under the form, present a large product visual: a wide browser-chrome placeholder card, roughly 16 by 9, with a top bar containing three dots and a pill showing `protohaven.example/canvas`, and inside it a labelled placeholder area reading "Product canvas placeholder — phone and desktop prototype frames with comment pins". Decorate the placeholder interior with CSS-drawn phone and browser frames, coloured sticky-note rectangles in sky blue, green, and amber at low opacity, and small circular avatar placeholders with initials such as "AR", "JM", and "KT" for fictional teammates Ana Ruiz, Jon Meyer, and Kemi Taiwo. The card carries a soft, deep shadow and slightly overlaps the section below on desktop. Images and media placeholders fade in over 500 milliseconds with an ease curve as they load or enter the viewport; this duration was observed in the rendered page for image elements on both viewports, so apply it to hero and section media alike.

## Process section

On the off-white ground, centre a section headline: "Your design process, in one place". The supporting paragraph reads: "Wireframe, design and prototype fast with intuitive tools. Instantly generate design specs and connect integrations that power up your workflow. From low to high fidelity, Protohaven supports you every step of the way." A text link with a right arrow, "Find out more", points to `https://protohaven.example/features`.

Below, lay out three feature cards in a row on desktop, stacking on mobile. Each card is white with a thin border, rounded corners, an icon placeholder in a tinted circle, a semibold title, two sentences of copy, and a small "Learn more" link. Card one, sky-blue accent: "Wireframe and design" — "Draw flows on an infinite canvas, then refine them with shared components and styles your whole team can reuse." Card two, green accent: "Prototype and test" — "Link screens into clickable prototypes and run moderated or unmoderated tests without leaving your workspace." Card three, amber accent: "Hand off with confidence" — "Generate measurements, assets, and design tokens automatically so engineers build exactly what you designed." Hovering a card lifts it slightly with a deeper shadow; the measured stylesheet gives card-style transforms a 600-millisecond duration with a strong ease-out curve, `cubic-bezier(0.23, 1, 0.32, 1)`, so use that for the lift and keep the movement small, around 4 pixels.

## Customer proof section

Return to a white ground. Centre the headline: "The world's most innovative companies use Protohaven every day to scale design". Two short paragraphs follow: "The digital products people know and love, from around the world, have been built with Protohaven." and "Our customers range from large enterprises to startups and schools, all using our online design platform to ideate fast, collaborate, and optimise prototypes before development." A sky-blue text link, "Read customer stories", points to `https://protohaven.example/customers`.

Beneath the copy, show two horizontally drifting rows of customer logo placeholders moving in opposite directions, like a slow marquee. Each row contains eight pill-shaped placeholder boxes labelled with fictional company names: Northwind Bank, Helio Health, Cartwheel, Fernway Travel, Atlas Fitness, Beacon Insurance, Loopwire, and Papertrail on the first row; Studio Marigold, Quickcart, Northbeam Air, Fieldnotes, Copperline, Waveform Music, Brightpath Education, and Harbor & Co. on the second. The measured stylesheet animates these rows with a 60-second linear infinite loop, the second row reversed; reproduce that duration and direction, pause the drift on hover and when reduced motion is preferred, and duplicate each row's content so the loop is seamless. Fade the row edges with a gradient mask. These rows are decorative proof, so mark the duplicated copies `aria-hidden`.

Add one centred testimonial beneath the rows: a large quote, "We cut our prototype review cycle from two weeks to two days. Everyone, from product to engineering, finally works from the same source of truth." Attribute it to "Priya Nair, Head of Product Design at Northwind Bank", with a circular avatar placeholder labelled "PN". Keep the quote in ink at around 24 pixels with comfortable line-height.

## Enterprise section

On the off-white ground, use a two-column split: copy on the left, media on the right, stacking copy-first on mobile. An eyebrow in sky blue reads "Protohaven Enterprise". The headline reads: "Scale design with Protohaven Enterprise". The paragraph reads: "Built to help large teams create amazing products at scale, with fast performance and features that focus on making design more productive across every squad." Add a short checklist with green tick marks: "Single sign-on and advanced permissions", "Shared libraries across every team", "Private workspaces and audit logs", and "Priority support with a named success manager". Finish with a solid ink button, "Learn more", linking to `https://protohaven.example/enterprise`, and a quiet secondary link, "Talk to sales", linking to `mailto:sales@protohaven.example`.

The right column is a tall placeholder card labelled "Enterprise workspace placeholder — team library and permissions panel", decorated with CSS rows suggesting a member list, role pills reading "Admin", "Editor", and "Viewer", and a small amber badge reading "SSO enabled". Give the card the same soft shadow and rounded corners as the hero visual.

## Integrations section

On white, centre the headline: "Power up your workflow with integrations into your favourite tools". A supporting line reads: "Connect the tools your team already uses and keep every file, comment, and spec in sync." Below, show a grid of twelve integration tiles, four across on desktop, three on tablet, two on mobile. Each tile is a bordered rounded card with an icon placeholder, a fictional tool name, and a one-line category: "Taskboard — Project tracking", "Chatline — Team messaging", "Filevault — Cloud storage", "Codeforge — Version control", "Whiteboardly — Workshops", "Surveynest — Research surveys", "Analytics Hub — Product analytics", "Docsphere — Documents", "Calendarly — Scheduling", "Supportdesk — Help centre", "Assetbay — Brand assets", and "Translatego — Localisation". Hovering a tile deepens its border and shadow using a 300-millisecond ease with the same strong ease-out curve noted for cards. A centred outline button below the grid reads "Explore integrations" and links to `https://protohaven.example/integrations`.

Close the main content with a final call-to-action band on the sky-blue ground: white headline "Start designing together today", a short line "Create your free workspace in minutes. Invite your team when you are ready.", and a white pill button with ink text labelled "Sign up free", linking to `https://protohaven.example/signup`.

## Footer

The footer sits on the near-black ground with light text and generous top padding. The top area is a grid of link columns. Column one, "Platform": Why Protohaven, Enterprise, Protohaven Research, Mobile apps, Pricing, Developer API, Protohaven for finance, Protohaven for agencies. Column two, "Features": Design, Wireframing, Prototyping, Handoff, User testing, Collaboration, Integrations. Column three, "Support": Help centre, Terms of service, Privacy, Status, Security, Design glossary. Column four, "Company": Blog, About us, Jobs, Contact us, Customer stories, Labs, Careers. Column five, "Follow": Community forum, Video channel, Design social, Code community, Professional network — as text links to `https://protohaven.example/community` style addresses, never to real networks.

Column headings are small, semibold, and white; links are slate-light, around 15 pixels, with a colour transition of 150 milliseconds ease-in-out on hover to white, matching the measured link timing. The bottom bar contains the Protohaven wordmark placeholder on the left, a line reading "© 2026 Protohaven Studio. A fictional company for demonstration." and a right-aligned contact link, `hello@protohaven.example`. On mobile the columns collapse to two across, then one, and the bottom bar stacks centred.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is marked "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scroll past top | Fixed header | Background colour, top/bottom padding, and box shadow change to the scrolled state | 150 ms | ease | Rendered capture, desktop and mobile |
| Scroll back to top | Fixed header | Same properties return to the resting state | 150 ms | ease | Rendered capture, desktop and mobile |
| Image load / enter viewport | Section and hero images | Opacity fade-in | 500 ms | ease | Rendered capture, desktop and mobile |
| Hover / focus | Header dropdown panel | Fade and rise from slightly lowered, scaled-down state | 300 ms | not recorded | Measured stylesheet |
| Hover | Feature card | Small upward lift with deeper shadow | 600 ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Hover | Integration tile | Border and shadow emphasis | 300 ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Hover | Text and footer links | Colour change | 150 ms | ease-in-out | Measured stylesheet |
| Continuous | Customer logo row one | Horizontal drift loop | 60000 ms | linear | Measured stylesheet |
| Continuous | Customer logo row two | Horizontal drift loop, reversed | 60000 ms | linear | Measured stylesheet |
| Continuous | Loading spinner utility | Full rotation loop | 800 ms | linear | Measured stylesheet utility; not observed rendered |
| Continuous | Bounce utility | Vertical bounce, peaks at -15 px then -5 px | 1800 ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Measured stylesheet utility; not observed rendered |
| Click | Mobile menu button | Panel open/close | not recorded | not recorded | Not observed |
| Submit | Hero email form | Inline confirmation appearance | not recorded | not recorded | Not observed |
| Scroll | Section headlines and cards | Entrance reveal | not recorded | not recorded | Not observed; only image opacity was captured |

No script-literal timing values for page motion were found in the homepage scripts, so no duration above comes from script evidence. Do not add parallax, scroll-jacking, cursor followers, or page-transition effects; none were observed.

## Responsive

The page was captured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both rendered the full homepage with the header, hero, and sections described above; the mobile page is substantially taller because columns stack. Measured stylesheet breakpoints cluster around 480, 770, 940, 1040, 1180, and 1450 pixels, with 770 pixels as the main navigation and layout switch. Implement: below 770 pixels, hide the centre navigation behind the hamburger, stack the enterprise split and feature cards, shrink the hero headline, and make the email form full width with the button below the input if space is tight. Between 770 and 1040 pixels, keep three feature cards but tighten gaps, and show integration tiles three across. Above 1180 pixels, cap the container and increase section padding. Intermediate widths between the two captured viewports were not individually rendered, so treat the tablet behaviour above as a faithful interpolation from the measured breakpoints rather than a verified capture. Text must never overflow its container, placeholder labels must wrap, and the logo marquee must not cause horizontal page scroll at any width.

## What does not exist

There is no pricing table, checkout, login form, dashboard, search field, language switcher, dark-mode toggle, video player, carousel with controls, FAQ accordion, blog article grid, or map on this homepage. There is no cookie or consent banner in the replica, no chat bubble, and no popup of any kind. The only form is the hero email capture. Navigation dropdowns and the mobile menu are the only disclosure widgets. Do not invent additional sections, statistics counters, award badges, or app-store buttons.

## Build

Build one page with semantic landmarks: announcement region, header with nav, main with labelled sections, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere. Implement the header scrolled state with a scroll listener toggling one class, throttled with `requestAnimationFrame`. Implement dropdowns with CSS hover and `:focus-within`, plus Escape-to-close in script. Implement the mobile menu as a button with `aria-expanded` controlling a panel. Implement the email form validation and inline messages in script with an `aria-live` region. Build the logo marquee with duplicated lists and a CSS keyframe translation of minus fifty percent, paused on hover and under reduced motion. Use IntersectionObserver only to add the 500-millisecond opacity fade to media placeholders as they enter; content must be visible if the observer never fires. Keep all placeholder artwork in CSS shapes and labels.

## Verify

Check the finished page at 1440 by 900 and 390 by 844: the announcement bar, fixed header, hero form, product placeholder, process cards, logo rows, enterprise split, integration grid, call-to-action band, and footer all appear in order with no horizontal scroll. Scroll and confirm the header gains its white background, shadow, and reduced padding over 150 milliseconds, and returns at the top. Hover and keyboard-focus the Features and Blog and more items and confirm both panels open, close on Escape, and contain every listed entry. Submit the hero form empty, with an invalid address, and with `ana@protohaven.example`, confirming the error and success messages. Confirm media placeholders fade in over 500 milliseconds, logo rows drift in opposite directions over 60 seconds and pause on hover, and reduced-motion settings stop the drift. Finally, search the build output to confirm no real brand or product names appear, every link and email uses the `.example` suffix, and only the seven specified hex colours are present.
