---
title: Keyhaven — Rental Deposits, Simplified
sourceUrl: https://www.flatfair.co.uk
siteType: SaaS
author: tole
tags: proptech, deposits, landlords, tenants, b2b
---

# Keyhaven — Rental Deposits, Simplified

## Role

You are a senior front-end engineer recreating a calm, trustworthy B2B proptech homepage as one self-contained page. Work from this specification only. Every brand, person, company, figure and testimonial below is fictional placeholder content; keep the structure, proportions, colour discipline and interaction behaviour, and use the fictional copy as given. Verification note, stated honestly: a rendered motion capture of the reference was completed at 1440×900 and 390×844; its one genuine site-motion finding (a link colour transition on hover, mobile pass) is recorded in §8A, and every other timing there comes from measured stylesheet values or script literals only, anything else marked "not recorded". The responsive behaviour described here is inferred from stylesheet breakpoints, not verified visually in the rendered pass.

## Goal

Build a long marketing homepage for a tenancy-deposit platform that serves letting agents, build-to-rent operators, landlords and renters from one product. The page sells one promise — simpler deposits, more choice for renters, stronger protection for landlords, no extra cost to the agency — through a serif-led hero, a scrolling partner-logo strip, a three-audience explainer, a video "how it works" panel, a three-column benefits block, a testimonial slider and a repeated demo call to action, closing with a dense multi-column footer. The mood is institutional and reassuring: deep navy on white, generous whitespace, small rounded corners, no gradients, no theatrics.

## Rules

- One page, no routing, no backend, no real data. All links point to `https://keyhaven.example/...` paths or `#` anchors; any email uses the `.example` domain, for example `hello@keyhaven.example`.
- Media are labelled placeholder boxes only: a solid or softly graded rectangle with a centred caption such as `[Placeholder: hero illustration of a renter receiving keys, 4:3]`. Never hotlink, embed or imitate real photography, logos, badges or review-platform widgets.
- Colour discipline is absolute: deep navy, one bright blue accent, white, and blue-grey neutrals from §1 only. No other hues, no gradients except the soft white fade at the edges of the logo strip.
- Headlines are a warm, bookish serif; interface and body text are a clean humanist sans. Never use a proprietary or named commercial font; approximate by character only.
- Motion is quiet and functional: colour transitions on controls, a slow linear logo drift, a one-at-a-time testimonial slider. No bounce, no parallax, no scroll-jacking, and respect `prefers-reduced-motion` by stopping the logo drift and slider transitions.
- Do not build any cookie banner, consent dialog, chat widget or newsletter pop-up. The demo form is a simple inline panel or modal with fictional fields only.
- Every interactive element is keyboard reachable with a visible focus outline in the bright blue accent, offset from the element.

# Replica Specification

## §1 Palette and type

Measured palette, used exactly and nowhere exceeded:

- Deep navy `#1E437D` — primary text, headlines, primary buttons, testimonial panel border, active slider dot, footer text.
- Bright blue `#496AF0` — accent call-to-action buttons, play button, small section sub-headings, focus outlines.
- Darker navy `#1A334E` — primary-button hover ground.
- Slate ink `#3C4155` — secondary body text where pure navy would be too heavy.
- Pale blue-grey `#CAD1DD` — footer ground and soft panel washes.
- Hairline grey `#EAEDF1` — rules, dividers and card borders on white.
- White `#FFFFFF` — page ground, text on navy and bright blue, logo-strip edge fades.

That is the whole system. If a component seems to need another colour, solve it with navy, bright blue, white or the blue-greys.

Type, described by character: headlines use a warm transitional serif with sturdy brackets and a slightly old-style feel, always bold, navy, sentence case. Body and interface text use a clean humanist sans with open apertures, regular weight for paragraphs and bold for labels and buttons. Scale from the measured stylesheet: hero headline about 50px, section headlines about 38px, card headlines about 30px, body text large and airy at roughly 20–24px with line-height near 1.4, button text about 22px, small print and footer links 14–16px. Corner radius is small and consistent: about 6px on buttons, about 10px on cards and panels, fully round on avatars, slider dots and arrow buttons.

## §2 Global chrome — header and navigation

A white header, not fixed in any dramatic way, in two rows. Top row, right-aligned: four small audience links — `Agents`, `Build-to-Rent`, `Landlords`, `Renters` — in the sans at small size, navy, with a quiet colour change on hover. Main row: left, the wordmark `keyhaven` in lowercase bold sans with a small keyhole mark in bright blue; centre/right, three dropdown triggers — `Our Products`, `Company`, `Help & Support` — each opening a wide white panel with hairline border and soft shadow. The products panel lists six entries, each with a small placeholder icon box, a bold name and a one-line description: `No Deposit` (rent the next home without paying a deposit), `Renter Guarantor` (secure a home without a traditional guarantor), `Unlock Deposits` (release cash deposits and offer extended protection), `Deposits` (streamline the whole deposits process), `Referencing` (faster checks, stronger security), `Deposit Boost` (extra damage cover on top of a cash deposit). The company panel lists `About`, `Reviews`, `Marketing`, `Blog`, `Careers`; the help panel lists `FAQs`, `Help Centre`, `Contact`, each with a short descriptor line. Far right: a plain `Login` link and a bright-blue `Request a demo` button with white text and about 6px radius. On narrow screens the rows collapse behind a hamburger toggle that opens a stacked panel repeating the audience links, the three groups as expandable lists, `Login` and the demo button.

## §3 Hero — "Simplifying deposits, providing choice"

A white, generously padded opening section, text-led and centred or left-aligned within a wide container. Headline in the serif at about 50px, navy: `Simplifying deposits, providing choice`. Beneath it, a lead paragraph in slate at about 22px, two to three lines: "Streamline your tenancy deposits with our all-in-one platform — less admin for your team, more choice for your renters, and double protection for your landlords, at no additional cost." Below, one primary navy button, `Request a demo`, with generous padding (about 15px vertical, 53px horizontal), white text, 6px radius; hover darkens the ground. Beside or beneath the text, a large labelled placeholder box `[Placeholder: product dashboard beside a smiling renter with keys, 4:3]` and a small award-badge placeholder `[Placeholder: industry award badge]`. Clicking the demo button opens a simple modal panel: heading `See how Keyhaven Deposits can elevate your letting agency`, a short fictional form (name, work email, agency, a choice between "Talk to sales" and "Self sign-up"), a submit button, and a close cross in a navy circle at the top-right. No other hero clutter, no background photography, no gradient.

## §4 Trust strip — scrolling partner logos

Directly under the hero, a centred line in navy sans: `Our deposit solution is trusted by more than 850 agents and build-to-rent operators` (fictional figure, keep the pattern). Beneath it, a horizontal logo strip: a row of fourteen fictional partner wordmarks rendered as small grey placeholder boxes `[Placeholder: partner logo]`, duplicated once so the strip loops seamlessly, drifting slowly and linearly to the left and resetting at the halfway point. Soft white gradient fades mask both edges of the strip. The drift is constant, unhurried and never pauses for hover in the reference behaviour; under reduced-motion it stands still. A quiet `Subscribe to our newsletter` text link may sit under the strip, linking to `https://keyhaven.example/newsletter`; no input field and no pop-up.

## §5 What is Keyhaven — three audiences

A white section with a serif headline `What is Keyhaven?` and an intro paragraph: "Keyhaven gives agents an all-in-one tenancy deposit platform that offers traditional deposits alongside a deposit alternative, so agents, renters and landlords all get a better deal when securing a new home." Below, three columns, each with a small placeholder icon box, a bold navy sub-heading and a short paragraph. `Agents` — "Stand out from competitors by offering a market-leading deposit alternative while generating additional revenue and saving time on deposit administration." `Landlords` — "Receive an unrivalled end-of-tenancy protection service, including handling of disputes, recovery and admin." `Renters` — "Lower your upfront move-in costs by paying a small non-refundable fee instead of a traditional five-week deposit." Columns are separated by whitespace rather than heavy cards; on mobile they stack in the same order.

## §6 How it works — video panel

A centred section, serif headline `How does Keyhaven work?`, followed by a wide video panel: a labelled placeholder box `[Placeholder: explainer video poster, 16:9]` with a translucent white overlay, a bright-blue circular play button (about 60px) centred, and a caption line above the button in bold navy sans, `How Keyhaven Deposits works`. Clicking toggles play/pause in the replica using a placeholder state: the overlay and play button hide while "playing" and return on pause or end; no real video file is required, a labelled animated placeholder is acceptable. A small review-summary placeholder `[Placeholder: review score summary]` may sit beneath the panel. Keep the panel corners at about 8–10px radius and the whole block centred with a maximum width near 900px.

## §7 Why choose us — three benefits

A pale-wash section (white or the palest blue-grey) with serif headline `Why agents and build-to-rent operators choose Keyhaven`. Three columns, each with a placeholder icon box, bold sub-heading and paragraph. `Enhanced efficiency` — "Save an hour per tenancy as we administer all traditional deposits for you in your preferred scheme, completely free." `Attract more landlords` — "Offer extended protection for damages and rent arrears, with reduced void periods." `Improved compliance` — "Remove human error and missed deadlines from the deposit registration process." Same column rhythm as §5 so the page reads as one system; stack on mobile.

## §8 Testimonials — partner slider

A white section, serif headline `Our partners say it best`. One testimonial visible at a time inside a centred panel, maximum width about 600px, white ground, 2px navy border, square corners, soft shadow, with an offset outline echo behind it. Inside: a circular avatar placeholder `[Placeholder: portrait]` with a 3px navy ring, the quote in centred navy text at about 20px, then the fictional attribution in bold, for example "Maya Hart, Hartley & Grey Lettings", "Tom Ellery, Northgate Living", "Priya Shah, Shah Property Group" — three slides in that pattern, quotes praising free traditional-deposit administration, smooth integrations and renter choice. Circular outline arrow buttons (32px, navy border, chevron inside) sit at the left and right mid-height of the panel; below, a row of small 8px dots, grey when inactive, navy when active. Arrows and dots move one slide at a time; no autoplay is specified. On mobile the panel gains side margins and quote text steps down to about 16px.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. A rendered CDP capture ran at 1440×900 (desktop) and 390×844 (mobile). Excluding loader/spinner, cookie-consent banner and third-party widget/launcher artifacts, the desktop pass produced no genuine site-motion events and the mobile pass produced eight identical link colour transitions on hover, recorded in the table below; all other rows rest on measured stylesheet values or script literals. Anything not measured is written as "not recorded" — do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Primary and standard buttons | Background and border colour shift navy → darker navy; active state shifts to a mid blue | 150ms | linear | measured stylesheet |
| Hover / focus | Bright-blue accent call-to-action | Colour transition on the accent button | 300ms | ease-in-out | measured stylesheet |
| Hover | Testimonial arrow buttons | Colour/border transition on the circular arrows | 200ms | ease-in-out | measured stylesheet |
| Slide change | Testimonial dots | Active dot fills navy, inactive dots grey; dot state transitions | 300ms | ease-in-out | measured stylesheet |
| Click arrow / dot | Testimonial slider | One slide replaces another (single-slide carousel, dots and arrows enabled) | not recorded | not recorded | script literal (configuration only, no speed value present) |
| Idle / page load | Partner logo strip | Duplicated logo list drifts left continuously, resetting at half its width; script advances it 0.75px per animation frame | continuous, frame-driven | linear | script literal |
| Hover | Links | Colour transition on hovered links | 200ms | ease-in-out | measured CDP capture, mobile pass (8 identical transition events; no genuine desktop event observed) |
| Hover | Header dropdown triggers | Dropdown panels show/hide | not recorded | not recorded | script behaviour observed in markup, no timing measured |
| Click | Mobile menu toggle | Stacked navigation panel opens/closes via class toggle | not recorded | not recorded | script literal, no timing measured |
| Click | Video play overlay | Overlay hides while playing, returns on pause/end | not recorded | not recorded | script literal, no timing measured |
| Click | Demo button / modal close | Demo modal shows/hides | not recorded | not recorded | markup and script presence only |
| Scroll | Page sections | No scroll-triggered reveal was measured | not recorded | not recorded | not observed |

Implementation guidance: keep micro-interactions at the measured 150–300ms with linear or ease-in-out curves exactly as tabled; the only continuous motion is the slow linear logo drift. Do not add entrance animations, parallax or hover lifts that were not measured.

## §9 Final call to action

A centred closing band, white or pale blue-grey, serif headline `Want to find out how Keyhaven can help your letting agency?`, one primary navy button `Request a demo today` opening the same demo modal as §3. Nothing else in the band — the repetition of the single action is the point.

## §10 Footer

Ground in pale blue-grey, all text navy. Top area: the wordmark again, then link columns. `How it works` — Renters, Landlords, Agents, Build-to-Rent. `Our products` — No Deposit, Deposits, Referencing, Unlock Deposits. `Company` — Reviews, About, Marketing, Careers, Contact. `Resources` — FAQs, Help Centre, Blog, Terms of Use, Privacy Policy, Agent Terms. Above the columns, a row of small accreditation placeholder boxes `[Placeholder: accreditation mark]` separated by a hairline. Social row as plain text links — Facebook, X, LinkedIn, Instagram — each to `https://keyhaven.example/social/name`. Legal small print at the very bottom in the pattern: "© 2026 Keyhaven Limited. Keyhaven Limited is a fictional company registered in England, 1 Example Street, London. Keyhaven is not an insurance company." Contact email, if shown, is `hello@keyhaven.example`. Columns wrap to two per row, then one, on narrow screens.

## Responsive

Responsive behaviour is inferred from measured stylesheet breakpoints, not verified in a rendered pass — treat exact stacking as a faithful approximation. Breakpoints cluster around 600px, 767/768px, 1023/1024px and the 1150–1380px range. Above roughly 1024px: full two-row header with dropdowns, three-column blocks in §5 and §7, testimonial panel centred at about 600px. Between 768px and 1023px: columns tighten, hero type steps down, header spacing compresses. At 767px and below: header collapses to wordmark plus hamburger with the stacked panel from §2; hero headline drops well below 50px and the demo button goes near full-width; the three-column blocks stack vertically; the testimonial panel takes side margins with 16px quote text; the logo strip keeps drifting with narrower edge fades; footer columns wrap. At 600px and below, paddings shrink further and the video panel becomes full-bleed within the page margins. Nothing may scroll horizontally at 390px width.

## What does not exist

No cookie or consent banner, no chat widget, no newsletter pop-up, no pricing table, no search, no cart, no account dashboard, no blog cards on the homepage, no dark mode, no language switcher, no parallax, no scroll-triggered reveal system, no autoplay testimonial rotation, and no real logos, photography, review widgets or accreditation marks — placeholders only.

## Build

Build one self-contained page with semantic landmarks: header with nav, main with one section per §3–§9 block, footer. Use CSS custom properties for the seven palette colours and the radius scale. Implement dropdowns with button triggers, `aria-expanded`, and panels that close on Escape and outside click. The logo strip is a duplicated list translated by a frame-driven loop (0.75px per frame at 60fps, resetting at half width), disabled under `prefers-reduced-motion`. The testimonial slider shows one slide, with arrow and dot controls, keyboard support and an `aria-live` polite region; its transition timing is not recorded, so keep it simple and unobtrusive. The demo modal traps focus while open and returns focus to the invoking button on close. The video panel is a labelled placeholder with a play/pause toggle state. All copy is the fictional copy in this specification; all links use the `.example` domain or `#`.

## Verify

Check at 1440×900 and 390×844: header rows and dropdowns behave, hamburger panel opens and closes, hero headline and demo button are unobstructed, logo strip drifts smoothly and loops without a jump, three-column blocks stack cleanly on mobile, video overlay toggles, testimonial arrows and dots move exactly one slide, final call to action opens the same modal, footer columns wrap without overlap, and there is no horizontal scrolling. Confirm only the seven palette colours appear, headlines are serif and body text sans, every image is a labelled placeholder, no consent banner exists, focus outlines are visible, and reduced-motion stops the logo drift. Timings must match §8A where measured and stay unadorned where marked "not recorded".
