---
title: Looplet
sourceUrl: https://www.letsjive.io/
siteType: Landing Page
author: tole
tags: qr-contact, networking, landing-page, playful, saas
---

# Looplet

## Role

You are a front-end developer building a single-page marketing site for Looplet, a fictional service that lets people exchange contact details at events by showing a personal QR code instead of handing over a paper card. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript only where an interaction below actually needs it. Every brand name, person, company, price, address, and line of copy in this specification is fictional and must be used as written; do not substitute real companies, real people, or real contact details anywhere on the page.

## Goal

The page has exactly one job: persuade a visitor who has just come from a conference, meetup, or trade show to create a free account. It does this in three beats and nothing more. First, a centred headline names the small social pain of swapping details, with one large pill-shaped call to action directly beneath it and a wide image of two phones below that. Second, a three-step explanation shows the whole product in one glance: scan a code, send a pre-written message, then follow up from an ordinary email inbox. Third, a quiet footer repeats the wordmark, one short tagline, and four small links. There is no pricing table, no testimonial wall, no feature grid beyond the three steps, no blog, and no second marketing page. The restraint is the design: generous white space, one very dark ink colour for text and primary buttons, and a handful of candy-bright accent colours that appear mainly in the background artwork and in hover states, so the page feels cheerful without ever looking busy.

## Rules

- Use only the fictional copy supplied in this specification. Do not invent statistics, customer logos, testimonials, press mentions, star ratings, download counts, or awards.
- Every image is a labelled placeholder box drawn with CSS or inline SVG shapes. Do not hotlink photographs, do not use stock-photo services, and do not embed any external image file. Each placeholder carries a visible text label describing what would sit there, for example "Placeholder: two phones showing a QR code and a message thread".
- All email addresses and outbound links must use the reserved `.example` ending, for example `hello@looplet.example` and `https://looplet.example/signup`. Never write a real domain.
- Do not add a cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, exit-intent overlay, or app-install prompt. None of these belong on the page.
- Do not add a hamburger menu. The header contains only a log-in pill, the centred wordmark, and a sign-up pill, at every viewport width.
- Buttons and links must keep visible keyboard focus rings. Colour is never the only signal that something is interactive; every control also has a text label.
- Respect `prefers-reduced-motion`: when it is set, hover colour changes become instant and no element animates.
- The page must work with JavaScript disabled. JavaScript may enhance the logo hover swap, but the static page must already be complete and readable.
- Keep the layout centred and narrow. Body copy never stretches wider than a comfortable reading measure, even on a very wide monitor.
- Write alt text for every placeholder that conveys the same information as its visible label.

# Replica Specification

## §1 Palette and type

The palette is a near-black ink on white, warmed and brightened by five playful accents. Use exactly these seven measured colours and no others; where a softer tint is needed, use the accent at reduced opacity over white rather than introducing a new hue.

- Paper white `#FFFFFF` — page background, the log-in pill, and text on dark buttons.
- Ink `#181818` — headlines, body-adjacent emphasis, the primary call-to-action background, and the sign-up pill.
- Marigold `#F9C558` — hover fill for the log-in pill and one footer-link hover colour.
- Lagoon `#7DE2F2` — focus-ring tint at low opacity and one footer-link hover colour.
- Blossom `#FFC7C7` — hover fill for the second call to action and one footer-link hover colour.
- Violet `#8B7FFF` — one footer-link hover colour and a shape colour in the background artwork.
- Meadow `#00B99A` — hover fill for the first call to action and one footer-link hover colour.

Muted paragraph text is the ink colour at roughly sixty percent opacity over white, and hairline borders are the ink colour at roughly ten percent opacity; do not add separate grey swatches. The background artwork behind the hero is a loose scatter of large, soft geometric shapes — arcs, blobs, rings, and rounded triangles — drawn in the five accent colours at full or half strength, cropped by the edges of the viewport so the composition feels like confetti that has drifted in from off-screen. The shapes sit behind the text, never overlap the headline glyphs in a way that harms contrast, and are decorative only.

Typography is a single humanist geometric sans-serif family throughout, with a clean, slightly rounded character, generous x-height, and no serifs anywhere. Headlines use the heaviest weight of that family, tight letter-spacing, and a line-height close to one. Body copy uses the regular weight at a comfortable size with relaxed leading. Buttons use a semibold weight. There is no display serif, no monospace, no script face, and no second family for accents; hierarchy comes only from size, weight, and spacing.

Measured type scale, converted from the source stylesheet's rem values at a 16px root: hero headline 48px on small screens rising to 72px from the medium breakpoint up; section headline 36px; step titles 24px; lead paragraph 18px rising to 20px; step body copy 18px; call-to-action labels 20px; header pills 14px rising to 16px; footer links 16px; footer legal line 14px. Headline tracking is tight (about −0.025em), body tracking is normal, and no text is set in all caps except, optionally, nothing at all — keep every label in sentence case.

Corner radii are pill-shaped for every button (fully rounded ends), gently rounded (about 8px) for the placeholder phone image frame if a frame is drawn, and fully circular for the small step icons' background discs if discs are used. Shadows are essentially absent: the page is flat, separated by space and hairlines rather than elevation. If a shadow is needed under the phone placeholder to ground it, keep it extremely soft and diffuse, in ink at under ten percent opacity, and remove it entirely under reduced-motion or high-contrast settings.

## §2 Header

The header is a slim bar with a hairline bottom border in ink at low opacity, sitting above the background artwork. Inside, a three-column grid keeps the composition perfectly symmetrical: the left column holds a log-in pill, the centre column holds the wordmark, and the right column holds a second log-in pill plus a sign-up pill. On narrow screens only the left log-in pill and the centred wordmark and the right sign-up pill are visible, so the bar never wraps and never needs a menu button; from the medium breakpoint up, the left pill disappears and the right-hand pair (log-in, then sign-up) carries the actions, keeping the wordmark optically centred at all times.

The wordmark is the word "Looplet" set in the heavy weight of the sans family at about 32px on small screens and 40px from the medium breakpoint, in ink. It is a link back to the top of the page. On hover or keyboard focus, the wordmark swaps to a multicoloured version of itself — each letter taking one of the accent colours in sequence — and swaps back the moment the pointer leaves. The swap is an instant display toggle between two stacked wordmarks, not a fade; its timing is recorded in the motion table as an instant change with no measured duration. Provide the same swap on focus so keyboard users see the same delight, and make sure the accessible name stays simply "Looplet" in both states.

The log-in pill is white with an ink label, a hairline ink border, fully rounded ends, and horizontal padding roughly one and a half times its vertical padding. On hover its fill becomes marigold. The sign-up pill is ink with a white label and the same pill geometry; on hover its fill becomes a saturated sky blue drawn from the lagoon accent deepened with ink, or, if that risks a new hue, the meadow accent — the important behaviour is a clear, cheerful colour change, not the exact destination hue. Both pills show a soft lagoon focus ring at low opacity, offset from the pill edge, when reached by keyboard. Header vertical padding is about 16px, and the inner container is capped at 1280px wide with 16px side padding on small screens and 24px from the large breakpoint.

## §3 Hero

The hero occupies the first screenful. Behind everything, the confetti-shape artwork spans the full width and height of the page's upper region, centred and cropped, with three compositions: a wide scatter for large screens, a medium scatter for tablet widths, and a compact scatter for phones, so shapes never crowd the headline on a narrow viewport. The artwork is absolutely positioned, ignores pointer events, and is hidden from assistive technology.

Centred in front of it, inside a column no wider than about 576px, sits the headline: "Never fumble a hello again." Set it in the heavy weight, tight tracking, line-height one, ink coloured, centred, 48px on small screens and 72px from the medium breakpoint, with about 24px of space beneath it. The headline wraps naturally to two or three lines on a phone and should not be forced with manual line breaks; let the measure decide.

Beneath the headline, the lead paragraph, centred, muted ink, 18px rising to 20px, reads: "No more digging for a paper card or losing a name in a notes app after the event. Looplet lets you swap details in seconds and keep the conversation going from the inbox you already check." Give it about 16px of space above and 24px below on small screens, widening to 40px below from the medium breakpoint, and cap its width so lines stay short and readable.

Beneath the paragraph, one large call to action: an ink pill with white semibold 20px text reading "Create your free code", with generous padding — about 48px horizontally and 16px vertically — fully rounded ends, and a meadow fill on hover. It links to `https://looplet.example/signup`. There is no secondary button beside it, no "watch the video" link, and no email capture field; the single pill is the whole ask. Section padding around this block is about 32px vertically on small screens, 64px from the small breakpoint, and 96px from the large breakpoint, with 24px side padding throughout.

## §4 Phone showcase

Directly under the hero text, still inside the first section, a wide placeholder image shows the product in hand. The placeholder is a box no wider than 800px, centred, with the label "Placeholder: two phones side by side — the left phone shows a large personal QR code under the name Priya Nair, the right phone shows a short message thread beginning 'Hi Priya, great to meet you at the Northbridge makers' fair'". Draw simple phone outlines inside the box with CSS or inline SVG: rounded rectangles with a small notch or speaker slit, one containing a QR-style block pattern made of squares, the other containing two or three rounded message bubbles. Keep the drawing flat and friendly, using only the seven palette colours. The block has about 32px of space above it on small screens and 64px from the small breakpoint. It carries no caption, no border card, no drop shadow beyond the optional whisper-soft grounding shadow described earlier, and no carousel controls — it is one static, wide, centred image area, and the page simply continues beneath it.

## §5 How it works

The second and final content section is centred, inside the same 1280px container, with vertical padding matching the hero (32px, then 64px, then 96px at the larger breakpoints) and 24px side padding. Its headline, 36px heavy weight with tight tracking and ink colour, reads "Here is how it works". On a phone the headline measure narrows to about 200px so it stacks into a compact centred block; from the medium breakpoint it runs on one line. Directly beneath it, a muted 18–20px subheading reads "More hellos, less awkward shuffling." with about 16px between headline and subheading.

Below that, three steps sit in a row on medium screens and wider, and stack vertically, centred, on phones. The row is a wrapping flex layout, centred, with gaps of about 32px on small screens and 48px from the medium breakpoint, and vertical margins of about 32px rising to 48px at the large breakpoint. Each step is a centred column no wider than 310px containing three elements in order: a small square icon placeholder about 48px across, a 24px bold step title with about 8px beneath it, and an 18px muted paragraph.

Step one icon placeholder label: "Placeholder icon: a phone camera framing a QR code". Title: "Show your code". Body: "When the moment comes to swap details, your new contact points their phone camera at your personal code. Nothing to install, nothing to type."

Step two icon placeholder label: "Placeholder icon: a speech bubble with a paper plane". Title: "They tap send". Body: "Your code opens a short message you wrote in advance, addressed to you. All they have to do is press send, and you both have the thread."

Step three icon placeholder label: "Placeholder icon: an open inbox tray with a reply arrow". Title: "Follow up from your inbox". Body: "After the event, every hello is waiting in the email inbox you already use. Skim the list, reply to the people you met, and skip the rest."

The three icons should each lean on a different accent colour — for example meadow, violet, and marigold — drawn as simple flat glyphs inside or without a soft disc, but the titles stay ink and the bodies stay muted so the row reads calmly. No numbers, no connecting arrows, no card borders, and no background panels behind the steps; whitespace does the grouping.

Beneath the steps, the call to action repeats: an ink pill, white semibold 20px text, same generous padding as the hero pill, reading "Start looping people in", linking to `https://looplet.example/signup`, with a blossom fill on hover instead of meadow — the two pills deliberately change to different colours, which is part of the page's playful character. Nothing follows it in the section: no pricing hint, no "free forever" footnote, no guarantee badge.

## §6 Footer

The footer is centred, with padding of about 16px on small screens, 32px from the medium breakpoint, and 40px from the large breakpoint. At its top, the wordmark appears again at the same 32–40px size, centred, with the same instant multicolour swap on hover and focus as the header wordmark, linking back to the top of the page.

Beneath it, a muted tagline with about 16px of space above and below (24px from the medium breakpoint): "Get connected, then get back to the conversation."

Beneath the tagline, a centred horizontal list of four links, wrapping if needed, each with about 16px of right margin (24px from the medium breakpoint) and about 16px of space below the list: "About" linking to `https://looplet.example/about`, "Privacy" linking to `https://looplet.example/privacy`, "Terms" linking to `https://looplet.example/terms`, and "Contact" linking to `mailto:hello@looplet.example`. The links are ink at rest. Each one changes to a different accent colour on hover — marigold, meadow, violet, and a coral-leaning blossom respectively — so sweeping a pointer across the footer ripples through the palette. The colour change uses the same measured transition as the buttons.

The final line is a small 14px muted legal line: "© 2026 Looplet, a fictional project by Harborlight Studio." The words "Looplet" and "Harborlight Studio" may be links to `https://looplet.example/` and `https://harborlight.example/` respectively, hovering to lagoon and blossom. There are no social-media icons, no address block, no sitemap columns, and no language selector. The footer ends the page; nothing is sticky and nothing follows the visitor down the scroll.

## §7 Hidden dialogs

Two modal dialogs exist in the markup but are never visible during ordinary browsing of this page: a confirmation dialog with a headline, a message, and cancel/confirm buttons, and an alert dialog with a headline, a message, and a single acknowledgement button. Both are centred cards on a dimmed backdrop, white with gently rounded corners (about 8px), a header row with a close cross at the right, a body paragraph, and full-width footer buttons. They are part of the underlying application shell rather than this landing page's content. Reproduce them only as hidden, inert markup if at all; do not wire any visible control on the page to open them, do not show them on load, and do not invent a use for them in the copy. If omitting them entirely, the visible page is unchanged — that is the correct outcome.

## §8A Motion Table

Motion on this page is minimal and almost entirely hover-driven. There is no scroll-triggered reveal, no parallax, no marquee, no autoplaying animation, and no entrance choreography recorded for the hero, the phone showcase, the steps, or the footer. Every duration below is either measured from the page's own linked stylesheet or recorded from rendered animation events during capture; anything not measured is written as "not recorded" and must not be replaced with an invented number.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Log-in pill | Background fill changes from white to marigold | not recorded | not recorded | Colour change present in markup; no transition utility on this element, so treat as instant |
| Hover / focus | Sign-up pill | Background fill changes from ink to a bright accent | not recorded | not recorded | Colour change present in markup; no transition utility on this element, so treat as instant unless capture shows otherwise |
| Hover / focus | Hero call to action | Background fill changes from ink to meadow | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured transition utility in the page's own stylesheet, confirmed by rendered desktop hover capture at the same duration and easing |
| Hover / focus | Steps call to action | Background fill changes from ink to blossom | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured transition utility in the page's own stylesheet, confirmed by rendered desktop hover capture at the same duration and easing |
| Hover / focus | Header and footer wordmarks | Monochrome wordmark swaps to multicoloured wordmark and back | Instant display toggle; no duration recorded | None | Two stacked wordmarks toggled by hover state in markup |
| Hover / focus | Footer links and legal-line links | Text colour changes to a per-link accent colour | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured transition utility in the page's own stylesheet, confirmed by rendered desktop hover capture at the same duration and easing |
| Page load | Hero headline, lead paragraph, call to action | Entrance animation | not recorded | not recorded | No entrance animation observed in markup or stylesheet utilities applied to these elements |
| Scroll | Phone showcase and three steps | Reveal on entering the viewport | not recorded | not recorded | No scroll-triggered animation observed; content is simply present |
| Idle | Background confetti shapes | Drift, float, or rotation loop | not recorded | not recorded | Artwork is static; no loop applied to it |

Two cautions for the builder. First, the stylesheet also contains generic utility animations — a one-second fade-in, a one-second fade-out, and a one-second linear infinite spin — but none of those classes are applied to any element on this page, so they must not be added to the hero, the steps, or anywhere else; they are library residue, not page behaviour. Second, the page links two third-party library stylesheets whose animation classes are likewise unused by the homepage markup; ignore them entirely. If a spinner is ever needed for a future form submission, it is out of scope for this page. Under `prefers-reduced-motion`, the 150ms colour transitions become instant and the wordmark swap remains a simple instant toggle.

## Responsive

Breakpoints measured in the page's own stylesheet are 640px, 768px, 1024px, 1280px, and 1536px, all minimum-width. The behaviour that matters is concentrated at 768px and 1024px. Below 768px: the header shows the left log-in pill, centred wordmark, and right sign-up pill; the hero headline is 48px; the lead paragraph is 18px; the background artwork uses its compact composition; the three steps stack vertically, each centred at a maximum of 310px; the section headline measure narrows to about 200px; and section vertical padding is 32px, rising to 64px at 640px. From 768px: the left log-in pill disappears and the right side shows log-in plus sign-up; header pills grow from 14px to 16px text with wider padding; the wordmark grows from 32px to 40px; the hero headline becomes 72px; lead and subheading text become 20px; the artwork uses its medium composition; the steps form a single centred row of three; and the section headline runs full width. From 1024px: the artwork uses its wide composition at up to about 1600px across (the medium composition is about 1200px across), section vertical padding reaches 96px, header and section side padding settle at 24px, and footer padding reaches 40px. The content container caps at 1280px, so beyond that the page simply gains white margin. The phone showcase caps at 800px and scales down fluidly below that, always full width of its container on phones.

Tablet behaviour between 768px and 1024px is inferred from these breakpoint rules in the stylesheet rather than from a separate tablet capture, and should be implemented exactly as the rules above describe: medium artwork, three steps in a row, 72px headline. The rendered desktop pass (1440×900) confirmed the hover transitions in the motion table; the rendered mobile pass left the homepage for a sign-in screen during interaction, so mobile motion is not recorded and the mobile layout above is described from the markup and stylesheet rules rather than from that pass. No element is hidden on mobile except the duplicate log-in pill and the larger artwork compositions, and no content is reordered; the reading order is identical at every width. Touch targets for both header pills and both calls to action stay comfortably above 44px tall at every size.

## What does not exist

There is no navigation menu beyond the header pills, no hamburger button, no search box, no pricing section, no feature comparison, no testimonial or logo strip, no statistics band, no frequently-asked-questions accordion, no blog or news section, no newsletter form, no app-store badges, no QR code that actually encodes anything, no working sign-up form on this page (the pills link away to the fictional sign-up address), no cookie or consent banner, no chat widget, no sticky header, no back-to-top button, no dark-mode toggle (any dark-scheme rules in the source stylesheet are unused residue and should not be implemented), no language switcher, no social icons, and no footer sitemap. If a builder feels the page looks sparse, that sparseness is faithful; do not fill it.

## Build

Build one static page. Structure it as a header, a main element containing the hero section (headline, lead paragraph, call to action, phone placeholder) and the how-it-works section (headline, subheading, three steps, repeated call to action), and a footer. Place the confetti artwork as an absolutely positioned decorative layer behind the main content, with three composition variants switched by breakpoint, drawn as inline SVG shapes in the five accent colours. Implement the wordmark swap with two stacked spans toggled by hover and focus-within, keeping a single accessible name. Implement every hover colour change with the measured 150ms transition and cubic-bezier(0.4, 0, 0.2, 1) easing, except the sign-up pill and wordmark swap, which change instantly. Use the seven palette colours only, deriving muted text and hairlines from ink at reduced opacity and focus rings from lagoon at reduced opacity. Use one humanist geometric sans family with regular, semibold, bold, and extra-bold weights. All links point to `.example` addresses; the only email address is `hello@looplet.example`. Placeholder boxes carry visible labels and matching alt text. No external images, no external fonts are required to be fetched from a real service — a system sans stack with the right character is acceptable — and no JavaScript is required for the page to be complete.

## Verify

Check the finished page against this list. The header is symmetrical with a centred wordmark at 390px, 768px, and 1440px widths, and the correct log-in pill is visible at each width. The hero headline reads "Never fumble a hello again." at 48px on a phone and 72px on desktop, centred, with the lead paragraph and single ink pill beneath it. The phone placeholder is centred, no wider than 800px, and labelled. The three steps stack on a phone and form one row from 768px, with titles "Show your code", "They tap send", and "Follow up from your inbox". Both calls to action are ink pills that change to meadow and blossom respectively on hover over 150ms. The footer shows the wordmark, the tagline, four links each hovering to a different accent, and the 2026 legal line naming Looplet and Harborlight Studio. Only the seven palette colours appear. No cookie banner, modal, menu, pricing, testimonial, or social icon exists anywhere. Every link and email ends in `.example`. Keyboard focus is visible on every control, the wordmark swap also happens on focus, and with reduced motion enabled all colour changes are instant. Finally, confirm the page is fully readable with JavaScript disabled and with images replaced by their labelled placeholders.
