---
title: Mailnest
sourceUrl: https://usehelo.com/
siteType: SaaS & Tools
author: tole
tags: email testing, developer tools, desktop app, landing page, debugging
---

# Mailnest

## Role

You are a front-end developer building a faithful one-page marketing site for a fictional desktop application. Work from this specification alone: every colour, size, layout decision, interaction, and line of copy needed for the build is stated here. Where this specification says a value was not recorded, choose a restrained equivalent and do not present the choice as measured fact.

## Goal

Recreate a bright, developer-focused product landing page for **Mailnest**, a fictional desktop app that catches outgoing mail on a local machine so a developer can inspect, check, and share test messages before anything reaches a real recipient. The page must read, top to bottom, as: a slim announcement bar, a deep-navy hero with navigation and a large illustrated shape cluster, a tabbed feature showcase with product screenshots, an eight-item feature grid, a testimonial band on a pale lavender ground, a single centred pricing card, a two-column frequently-asked-questions block, and a quiet footer. The finished page should feel friendly and slightly playful — rounded cards, floating geometric shapes, generous white space — while remaining a serious tool page with clear calls to action.

## Rules

- Build one self-contained page. No account system, checkout, download, documentation, or video destination needs to function; every link may point at an in-page anchor or at a placeholder address on a `.example` domain.
- Every brand, person, product, place, price, and quotation on the page is fictional and must stay exactly as written in this specification. Do not substitute real company names, real people, or real social handles.
- All imagery is a labelled placeholder box: a flat tinted rectangle or circle carrying a short centred caption that names what the artwork would show, for example `[Placeholder: app window showing a caught message]`. Never hotlink stock photography and never draw a fake screenshot with invented interface text past the captions given here.
- Do not add a cookie banner, consent bar, newsletter modal, chat widget, or exit-intent overlay. None belongs on this page.
- Keep the palette to the measured colours listed in §1. Do not introduce extra accent hues for icons, charts, or states.
- Motion is limited to the measured rows in §8A. Anything not listed there either does not move or moves with a plain, unmeasured state change; do not invent durations for it in code comments or documentation.
- Copy must remain in English throughout, including button labels, captions, and footer text.

# Replica Specification

## §1 Palette and type

### Colour

The page is built on white sections interrupted by one deep-navy hero and one pale lavender testimonial band. Measured colours, and the only hex values permitted anywhere in the build, are:

- Deep navy `#153a82` — hero background, headline ink on light sections, navigation wordmark underline family, and the faint oversized quotation marks on testimonial cards.
- Vivid indigo `#3f3bff` — primary accent: highlighted words inside headlines, check-mark discs in the pricing list, the pricing figure, the filled buy button, the active progress segment under the feature showcase on small screens, and the announcement bar ground sits in this same indigo family.
- Pale cyan `#7bffff` — the hero's primary button fill and the underline beneath the wordmark; it reads almost white-cyan against the navy.
- Mid sky blue `#5cc4d9` — active-state tint for links and dividers in the accent family; keep it sparing, as a hover or active wash rather than a large field.
- Pale lavender `#d9e0f5` — testimonial band background, and the soft tint behind placeholder artwork panels.
- White `#fff` — section grounds, cards, and text on navy or indigo.
- Slate grey `#4a5568` — body copy on light sections; lighter greys for secondary text, hairline dividers, and small print should be derived as tints of this slate or plain grey words in code, never as additional hex values.

No other hex value may appear in the finished page. Gradients, if needed inside placeholder artwork, must blend only between the colours above.

### Type

Headlines and the wordmark share one character: a sturdy, slightly condensed grotesque with tight, confident letterforms, set in medium-to-bold weights with compact line-height. It should feel like a product wordmark face rather than an editorial serif — no serifs anywhere on the page. Body copy, navigation, buttons, and card text sit in a clean humanist sans-serif of the ordinary system kind, regular weight for paragraphs and medium weight for labels, links, and buttons. Small technical labels inside placeholder captions may take a monospace character. Type scale, measured from the layout rhythm: hero headline and section headlines run large, roughly two-and-a-quarter to three rem, stepping up at the medium breakpoint; feature-card titles sit near one-and-a-quarter rem; body copy sits at one rem with relaxed leading; navigation and testimonial attribution sit at small sizes near seven-eighths of a rem; the pricing figure is the largest numeral on the page, around three-and-three-quarter rem on desktop and larger still on small screens. Headlines on light sections are navy, with one highlighted word or phrase per headline switched to indigo.

### Shape and spacing

Corners are consistently soft: cards, buttons, and screenshot panels carry a large radius near half a rem, small controls nearer three-eighths of a rem, avatars and check discs are full circles, and progress segments are pill-shaped. Content sits in a centred column capped near eighty rem with side padding that grows from two rem on small screens to four rem from the medium breakpoint upward. Vertical rhythm is airy: section top padding commonly runs six rem, headline blocks carry two-and-a-half rem of bottom padding, and cards breathe with one to one-and-a-half rem of internal padding. Shadows are soft and diffuse under cards, never hard-edged.

## §2 Announcement bar

A full-width indigo bar caps the page, above the navy hero. Centred inside it, one line of white medium-weight text reads: "**Working in a typed language?** Good news — the fictional Northwind runtime now ships with its own local mail catcher." The opening phrase is bold. A bold underlined white link follows on the same line on wider screens and wraps beneath on narrow ones: "Learn more →", pointing at `https://northwind.example/`. The bar has modest vertical padding, near one rem, and no close button, icon, or countdown.

## §3 Header and hero

### Navigation

The hero ground is deep navy `#153a82` and the navigation sits inside the centred content column with generous top padding. On the left, the wordmark "MAILNEST" appears in the headline face at roughly one-and-seven-eighths rem, white, underlined by a two-pixel pale cyan `#7bffff` rule. Beside it on large screens, small grey text reads "A product by" followed by a small white placeholder box captioned `[Placeholder: studio logo]`. On the right, a row of medium-weight white links: "Features", "Download", "Pricing", "FAQ", "Docs", and finally "Buy" picked out in pale cyan. "Features" and "FAQ" remain visible at every width; "Download", "Pricing", "Docs", and "Buy" appear only from the medium breakpoint upward. There is no hamburger button and no dropdown menu at any width. Anchor targets: "Features" scrolls to §4, "Pricing" and "Buy" scroll to §7, "FAQ" scrolls to §8, while "Download" and "Docs" point at `https://docs.mailnest.example/` style placeholder addresses on a `.example` domain.

### Hero copy and actions

Below the navigation, after a tall top gap that is larger on small screens than on large ones, the hero text block occupies the left portion of the column, capped near forty-two rem. On screens below the large breakpoint, a small "A product by" line with the studio placeholder appears above the headline instead of in the navigation. The headline, white, in the headline face, reads: "Painless local mail testing for web developers." Beneath it, a paragraph in a pale blue-grey tint of the palette, capped near thirty-six rem, reads: "Mailnest is a desktop application that will change the way you test your mail. No more broken links, missing images, and customer complaints." A forced line break before "No more" applies from the medium breakpoint upward only.

Two actions sit in a wrapping row beneath the paragraph. The primary action is a full-width-on-mobile, auto-width-from-medium button labelled "Buy now", filled pale cyan `#7bffff`, navy text, medium weight, large radius, with a two-pixel navy border; its hover state washes toward the mid sky blue family. The secondary action is a plain white text link, "Watch the video tour", with left padding separating it from the button on wide screens and stacking full-width beneath it on narrow ones. Both point at in-page or `.example` placeholder destinations; no video player is embedded.

### Hero artwork

On extra-large screens only, a large illustrated cluster occupies the right side of the hero, overlapping the headline block's empty space: an oversized rounded blob panel in indigo and navy tones carrying abstract geometric shapes — circles, a square, a tube-like form — in cyan, sky blue, and white, with a labelled placeholder caption `[Placeholder: abstract mail artwork]`. A large pale circle placeholder overlaps the hero's bottom-left corner from the medium breakpoint upward, half-clipped by the section edge. Below the extra-large breakpoint the cluster disappears entirely rather than shrinking, and the hero becomes text-only over navy. Decorative shapes in and around the hero drift gently; their measured motion is specified in §8A.

## §4 Feature showcase

The showcase sits on white, headed by a centred-on-desktop, left-aligned-on-mobile headline in navy with an indigo highlight: "The **all-in-one toolkit** of mail testing and debugging." A manual line break before "mail testing" applies on large screens only. Beneath the headline, a two-part layout pairs a text column with a large screenshot panel. On desktop the text column takes two-fifths of the width on the left and the screenshot panel fills the rest; on mobile the order reverses, screenshot first, text beneath.

Five features rotate through this showcase. Each state shows a title, one paragraph, and a matching screenshot placeholder panel — a rounded, soft-shadowed rectangle captioned for its state:

1. **Debug Views** — "Mailnest runs a local mail server and catches the outgoing messages from your application instead of sending them to their actual recipient." Caption: `[Placeholder: app window with message list and preview]`.
2. **Broken Link Checker** — "The automated link check verifies that every link in a message is valid and answers successfully. Never send mail with broken links again." Caption: `[Placeholder: link report with pass and fail rows]`.
3. **Spam Report** — "When switched on, Mailnest checks each caught message against a spam-scoring engine. Never lose a message in a spam folder again." Caption: `[Placeholder: spam score panel]`.
4. **Sharing** — "Share several messages with all the information you see in Mailnest. Test every message your application sends, and share them with your client easily." Caption: `[Placeholder: shared message page]`.
5. **Remote Mailboxes** — "Mailnest lets you create publicly reachable mail addresses. Send any message to those addresses and it will appear inside the app." Caption: `[Placeholder: remote mailbox list]`.

On desktop, the five titles behave as a selectable list: the active feature's title and paragraph are shown in full while the others wait as quieter entries, and selecting a title swaps the screenshot panel to match. The exact swap animation was not recorded; make it a plain state change with no invented timing. On small screens the showcase becomes a timed carousel: a row of five thin progress segments sits above the text, the active segment filling with indigo as its timer runs, completed segments staying indigo, upcoming segments pale grey. Tapping a segment jumps straight to that feature and restarts its timer. The measured timing for this carousel is given in §8A. A large floating square placeholder overlaps the showcase's bottom-right corner, drifting as specified in §8A, with a smaller variant substituted below the large breakpoint.

## §5 Feature grid

A white section opens with the headline "A completely refreshing new way to test mail." — navy, headline face, with the same indigo highlight treatment on one phrase. Beneath it, eight feature entries arrange in a responsive grid: one column on small screens, widening through two columns to a fuller multi-column arrangement on desktop, each entry pairing a small indigo line-icon placeholder in a tinted disc with a title and a short paragraph in slate grey. The eight entries, in order:

1. **Catch local mail** — "Mailnest runs a local mail server and catches the outgoing messages from your application instead of sending them to their actual recipient."
2. **Unlimited Inboxes** — "Receive mail in a dedicated inbox per application by setting a unique name per project. There is no limit on the number of inboxes."
3. **Simple Content Review** — "Rendered view, plain text, source, raw message, headers — every representation is covered. Check your mail before you deploy to production."
4. **View Inspector** — "Install the open-source helper package to debug your templates, or build your own helpers for your favourite framework."
5. **Link Checker** — "The automated link check verifies that every link in a message is valid and answers successfully. Never send mail with broken links again."
6. **Spam Report** — "When switched on, Mailnest checks each caught message against a spam-scoring engine. Never lose a message in a spam folder again."
7. **Forward Messages** — "Forward messages from Mailnest to team-mates or clients for review, or send them to a testing service to see how they render in different mail clients." A small indigo note beneath this entry reads "This feature requires Mailnest Cloud".
8. **Share Messages and Inboxes** — "Share several messages with all the information you see in Mailnest. Test every message your application sends, and share them with clients and colleagues easily."

Icons are simple geometric placeholder marks — envelope, stacked trays, document, magnifier, chain link, shield, arrow, share nodes — drawn as labelled placeholder discs, not as a borrowed icon font. No card borders or hover lifts are required; the grid reads as open text with icon discs.

## §6 Testimonials

A pale lavender `#d9e0f5` band carries the headline "What people are saying about **Mailnest**", centred, navy with the brand word in indigo, wrapping to two lines on small screens. Six fictional quotations populate the band. On large screens they arrange as a static multi-column masonry of white cards; below the large breakpoint they become a one-at-a-time carousel showing a single card, advancing automatically on the measured timer in §8A, with no visible arrows or dots required. Each card is white, large radius, soft shadow, roughly twenty-four rem maximum width, with the quotation in dark text above a hairline divider, a faint oversized navy quotation mark at the card's lower right, and an attribution row: a circular avatar placeholder, the person's name in near-black, and their handle in grey beneath it. The six entries:

1. "I tried a preview build of this and really dug it." — Mara Ellison, `@mara_builds`.
2. "An amazing piece of quality software! The team has done it again — if you have not already, make sure you check this out!" — Jonas Feld, `@jonasfeld`.
3. "Got a chance to try Mailnest today. A great solution for testing mail on your local machine." — Priya Nair, `@priya_codes`.
4. "Mailnest is worth more than the amount I pay for the licence. Good work." — Tomás Ribeiro, `@tomasr`.
5. "Just got my copy. Amazing work by the whole team!" — Lena Hoffmann, `@lena_ships`.
6. "Another bit of Mailnest magic. Developers, just buy this already." — Sam Okafor, `@samokafor`.

Avatar placeholders are tinted circles captioned with initials only; no photographs of people appear anywhere on the page.

## §7 Pricing

On white, beneath generous top padding, a centred navy headline reads "One simple pricing model". Below it, a single pricing card is centred in the column: white, large radius, pronounced soft shadow, wide horizontal padding that grows at the large breakpoint, text centred. At the top of the card, one large indigo figure in the headline face: "$49". Beneath it, a left-aligned checklist of twelve included items, each row pairing a small indigo disc with a white tick against slate-grey text, rows spaced with even vertical padding:

- Catch local mail
- Spam report
- Unlimited inboxes
- Simple content review
- View Inspector
- Link checker
- Forward messages via mail server
- Share your local messages and inboxes
- Unlimited remote mailboxes
- Activate on 2 computers
- Includes updates for one year
- Mailnest Cloud for one year

A full-width indigo `#3f3bff` button with white medium-weight text, large radius, and a fixed height near three rem reads "Buy now" and points at a `.example` placeholder checkout address. Beneath it, small grey print reads "Local taxes may be added". There is exactly one tier: no toggle, no comparison table, no struck-through anchor price, and no per-month framing. A faint oversized circle placeholder sits behind the card area on large screens, clipped by the section, echoing the hero's circle motif.

## §8 Frequently asked questions

On white, a centred navy headline reads "Frequently asked questions", wrapping after "asked" on small screens. Beneath it, six question-and-answer pairs arrange in one column on mobile and two columns with wide gutters from the medium breakpoint upward. Each question is medium-weight navy text with bottom padding; each answer is slate-grey body text, with occasional underlined links to `.example` placeholder documentation. The six pairs:

1. **What are concurrent activations?** — "One activation is connected to one machine. You can remove an activation to activate it on a different machine at any time."
2. **What is Mailnest Cloud?** — "Mailnest Cloud is the service you interact with when you share your local messages or work with remote mailboxes." The phrases "share your local messages" and "remote mailboxes" are underlined links.
3. **What happens if I do not renew after one year?** — "You can keep the app for local testing, but updates stop arriving and Mailnest Cloud features switch off."
4. **Where can I download Mailnest?** — "The latest version of Mailnest lives in the licensing area." The words "licensing area" form an underlined link.
5. **How do I set Mailnest up with my stack?** — "Please check the Mailnest documentation." The word "documentation" is an underlined link.
6. **How does a given feature work?** — "Please check the Mailnest documentation." Again, "documentation" is an underlined link.

The questions are static text: no accordion, no expand-and-collapse behaviour, no chevrons.

## §9 Footer

A quiet footer closes the page on white, separated from the questions by generous space. A row of medium-weight navy links reads, in order: "Docs", "About", "Open Source", "Other Products", "Imprint", "Licence", "Support". The support link is a mail link to `support@mailnest.example`; the rest point at `.example` placeholder addresses. Beneath or beside the links, small grey text reads "© 2026 Mailnest Studio. All rights reserved." A small studio logo placeholder may sit with the footer row. No social icons, newsletter field, language switcher, or sitemap columns appear.

## §8A Motion Table

Only measured motion is listed. Durations are milliseconds; easing names are as measured. Anything absent from this table was not recorded and must not be assigned an invented duration.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, continuous | Floating decorative shapes in hero and showcase | Gentle vertical drift, rising about twenty pixels at mid-cycle and returning | 5500 ms and 6000 ms per shape, repeating indefinitely (desktop capture: one shape at 5500 ms, three at 6000 ms; mobile capture: one shape at 6000 ms) | ease-in-out keyframe easing |
| Timer, small screens only | Feature showcase progress segment fill | Indigo fill width grows across the active segment as its feature timer runs; the fill transition itself is a short all-property transition | 75 ms width transition (mobile capture); fill advances in steps on a 100 ms tick, reaching full at 10000 ms, then the next feature activates | cubic-bezier(0.4, 0, 0.2, 1) (ease-in-out) |
| Timer, below large breakpoint | Testimonial carousel | Advances to the next quotation card, wrapping from the sixth back to the first; selecting a card manually restarts the timer | 5000 ms interval | not recorded |
| Hover | Hero primary button | Background washes from pale cyan toward the sky-blue family | not recorded | not recorded |
| Click or tap | Feature showcase title or progress segment | Active feature, paragraph, and screenshot placeholder swap; progress resets to zero | not recorded | not recorded |

Scroll-triggered reveals, parallax, page-load entrance sequences, and navigation state changes were not recorded; the page should render fully formed without them. The floating drift is the only continuous ambient motion.

## Responsive

Breakpoints follow the measured set: small near 640 px, medium near 768 px, large near 1024 px, and extra-large near 1280 px, with the feature carousel's timed mode engaging below roughly 766 px. Behaviour by region:

- Announcement bar: one centred line on wide screens; the link wraps beneath the sentence on narrow screens.
- Navigation: "Features" and "FAQ" always visible; "Download", "Pricing", "Docs", and "Buy" join from the medium breakpoint; the "A product by" credit moves from the navigation (large screens) to above the hero headline (smaller screens). No hamburger exists at any width — this is a deliberate trait of the layout, so keep link labels short enough to fit a 390 px viewport.
- Hero: headline steps from roughly two-and-a-quarter rem to three rem at the medium breakpoint; action buttons stack full-width on mobile and sit side by side from medium upward; the illustrated cluster appears only at extra-large widths, and the overlapping circle only from medium upward.
- Feature showcase: text and screenshot sit side by side from medium upward with text at two-fifths width; below medium they stack screenshot-first, and below roughly 766 px the timed progress-segment carousel engages.
- Feature grid: one column on small screens, widening in steps to a multi-column arrangement on desktop.
- Testimonials: static multi-column cards on large screens; a single auto-advancing card below the large breakpoint.
- Pricing: one centred card at every width, its horizontal padding and the size of the price figure adjusting at medium and large breakpoints; the background circle motif is a large-screen trait.
- Questions: one column on mobile, two columns from medium upward.
- Footer: links wrap as a simple row; nothing collapses into an accordion.

Exact behaviour between the named breakpoints, and any landscape-phone or ultrawide treatment past the centred column cap, was not verified; keep the column capped and centred rather than stretching content.

## What does not exist

- No cookie or consent banner, preferences dialog, or tracking notice.
- No hamburger menu, mobile drawer, or dropdown navigation.
- No sign-up form, email capture field, or newsletter block.
- No real checkout, payment form, licence key flow, or download binary; purchase and download actions are placeholder links.
- No embedded video player; the video tour is a text link only.
- No blog, changelog, comparison table, logo wall of customer companies, or statistics band.
- No accordion behaviour in the questions section and no search field anywhere.
- No dark-mode toggle; the navy hero is the only dark region.
- No photographs of people; avatars are initialled placeholder circles.
- No scroll-triggered reveal system, parallax layers, or page-transition effects past the measured motion in §8A.

## Build

Build a single page with semantic regions in order: announcement bar, header with navigation, hero, feature showcase, feature grid, testimonials, pricing, questions, footer. Keep all state local to the page: the showcase needs an active-feature index plus, on small screens, a progress counter ticking every 100 ms and advancing the feature at 10000 ms; the testimonial carousel below the large breakpoint needs an active-card index advancing every 5000 ms and resetting its timer on manual selection. The floating shapes are pure CSS keyframe drift at the two measured durations, 5500 ms and 6000 ms. Placeholder artwork should be built from flat tinted boxes and circles in the §1 palette with centred captions, sized to hold the layout exactly where real artwork would sit, so the page never shifts when captions are read. Links take in-page anchors for Features, Pricing, Buy, and FAQ, and `.example` addresses for everything external, including the support mail link. Ensure text contrast holds: navy or slate text on white and lavender, white or pale cyan text on navy and indigo. Provide visible focus states on every link and button, alt-equivalent captions for every placeholder, and a logical heading order with one top-level headline in the hero.

## Verify

- The page shows, in order: indigo announcement bar, navy hero with wordmark and five-plus-one navigation links, feature showcase with five rotating states, eight-entry feature grid, lavender testimonial band with six cards, one centred pricing card with twelve checklist rows, six static questions in two desktop columns, and a plain footer.
- Only the seven measured hex values from §1 appear anywhere in the build; no other hex colour is present.
- At a 390 px viewport: navigation shows wordmark, "Features", and "FAQ" without overlap; hero buttons stack full-width; the showcase shows screenshot, progress segments, then text, and auto-advances; testimonials show one card at a time; questions form a single column.
- At a 1440 px viewport: the content column is capped and centred; the hero artwork cluster is visible on the right; the showcase text column sits left of the screenshot panel; testimonials form a static multi-column arrangement; the pricing card is centred with its background circle motif.
- Floating shapes drift on 5500 ms and 6000 ms ease-in-out keyframe cycles; the small-screen progress fill transitions its width at 75 ms with cubic-bezier(0.4, 0, 0.2, 1) easing and completes at 10000 ms; the testimonial carousel advances every 5000 ms below the large breakpoint.
- No cookie banner, hamburger, form, modal, embedded video, real brand name, real person, or non-`.example` external address appears anywhere on the page.
