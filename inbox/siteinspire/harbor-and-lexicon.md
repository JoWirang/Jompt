---
title: Harbor & Lexicon
sourceUrl: https://smith-diction.com/
siteType: Agency & Studio
author: tole
tags: branding, logo design, dark, marquee, minimal
---

# Harbor & Lexicon

## Role

You are a front-end developer and brand designer building a single-page studio homepage for Harbor & Lexicon, a fictional identity-and-copy studio. The page is a bold, near-empty black canvas: a wordmark, two endless rows of client logo marks drifting in opposite directions, one enormous centred statement, and two oversized pill-shaped contact buttons outlined in electric green. There is almost no body copy, no case-study grid, no services list, and no imagery beyond logo marks. The restraint is the design. Reproduce that restraint exactly: if you find yourself adding sections, cards, testimonials, or explanatory paragraphs, stop — the reference page deliberately withholds all of that and lets the logo wall and the statement do the persuading.

## Goal

Build a responsive one-page homepage that, in a single scroll, (1) establishes the studio name at architectural scale, (2) proves range through two counter-scrolling marquee rows of fictional client logo placeholders, (3) states the studio's promise in one huge centred sentence, and (4) converts with two giant green-outline pill buttons — one an email address, one a process-document link — separated by the single word "or". Navigation offers five destinations (Work, Marks, Journal, Contact, Shop) and the footer is a single quiet line with a copyright note and a social link. The whole page should feel like a poster that happens to be a website: black ground, white type, one acid-green accent, generous empty space, and motion that is slow, smooth, and confident rather than busy.

## Rules

- Use only the fictional brand, people, clients, and copy given in this specification. Every client logo is a labelled placeholder box; never draw, trace, or approximate a real company's logo, and never use real client names.
- Colours come only from the measured palette in §1. Do not introduce additional hues, gradients, shadows, or tinted panels.
- Type is described by character only. Use a clean humanist grotesque sans-serif with tight letter-spacing at display sizes; do not load or name any proprietary typeface.
- All email addresses and links use `.example` domains (for example `hello@harbor-lexicon.example`). Never use a real address or a reserved documentation domain.
- Media is placeholder boxes with visible labels such as `[Logo placeholder: fictional bakery mark]`. No stock photography, no generated imagery, no external image URLs.
- Do not replicate any cookie banner, consent dialog, age gate, newsletter popup, chat widget, or loading-screen branding beyond the brief black fade described in §8A.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", either omit the animation or use an un-timed instant state change; never invent a duration.
- Keep the page to one scrollable document. Work, Marks, Journal, Contact, and Shop are navigation labels pointing at `.example` placeholder destinations; do not build those sub-pages.
- Respect `prefers-reduced-motion`: stop both marquee rows, remove entrance translations, and show all content at full opacity immediately.
- Interactive elements must be real links or buttons with visible focus states. The green pill buttons must remain fully legible and tappable at 390px wide, wrapping their label if necessary rather than shrinking below a readable size.

# Replica Specification

## §1 Palette and type

Measured palette (six colours, used exactly as written):

- Page ground and deepest ink: `#000000` — the entire page background, the mobile menu overlay base, and the text colour inside a filled pill button on hover.
- Primary text and wordmark: `#ffffff` — the giant statement, navigation labels, the "or" separator, and the contact prompt line.
- Warm off-white: `#eeede6` — body-copy tint where copy sits on black at smaller sizes, the hamburger bars, and a thin spacer rule tone. It reads as paper against the black and keeps small text from vibrating.
- Electric green accent: `#0cee72` — the only chromatic colour on the page. It outlines both pill buttons, fills them on hover, colours navigation labels on hover, and colours inline links on hover. Nothing else is green; that scarcity is what makes it electric.
- Mid grey: `#7f7f7f` — resting colour of inline text links inside copy blocks.
- Soft grey: `#999999` — secondary meta text such as category-style captions and de-emphasised footer-adjacent labels.

No other colours. In particular there are no card backgrounds, no section bands, no hairline dividers in a contrasting tone, and no drop shadows; separation is achieved with empty black space alone.

Typography, by character: a single humanist grotesque sans-serif family throughout, regular weight for almost everything, with tight negative letter-spacing that increases in magnitude as size grows. The display statement is set at roughly 7.1rem on desktop with a line-height near 6.4rem — deliberately tighter than the font size, so multi-line statements stack like a poster — and letter-spacing around −0.15rem to −0.18rem. Navigation labels are large for nav text, about 1.5rem to 1.67rem, also tightly tracked (about −0.06rem to −0.11rem). The contact prompt and the word "or" sit near 1.67rem with about −0.044rem tracking. Pill-button labels are display-sized, about 2.44rem on desktop with −0.083rem tracking, because the buttons are the call to action and are meant to be read across the room. Footer and meta text drop to roughly 0.72rem–1rem. Everything is left-aligned except the hero statement, the contact prompt, the "or", and the pill buttons, which are centred. Sentence case everywhere; no uppercase eyebrow labels, no small-caps, no italics.

Corner radius: the pill buttons use a fully rounded 2.5rem radius. Logo placeholders and the wordmark block are square-cornered (radius 0). The mobile menu overlay is square. Nothing on the page uses a small 4px–8px card radius.

## §2 Header and navigation

A transparent header sits over the black ground with generous padding: roughly 2.78rem top and bottom, and about 3.06rem from each side on desktop. On the left is the studio wordmark as a labelled placeholder box, `[Wordmark placeholder: Harbor & Lexicon]`, rendered in white at a scale that reads as a logo rather than a text link; it links to the homepage (`https://harbor-lexicon.example/`). On the right, five navigation labels in a horizontal row with wide gaps: Work, Marks, Journal, Contact, Shop. Labels are white at about 1.5rem; on hover a label turns `#0cee72` (timing in §8A). There is no header background, no bottom border, and no shrink-on-scroll behaviour recorded; the header simply sits at the top of the document. On narrow screens the five labels are replaced by a hamburger control at the top right whose bars are `#eeede6`; opening it reveals a full-screen overlay based on `#000000` at high opacity with a strong backdrop blur (about 20px), containing the same five labels stacked at a much larger size, roughly 2.33rem, white, turning `#0cee72` on hover or focus. The overlay's open/close timing is not recorded — implement it as an instant toggle or a simple opacity change without inventing a duration, and make sure focus is trapped sensibly and the control is labelled for assistive technology.

## §3 Wordmark hero block

Directly below the header, the studio name appears again at architectural scale as a full-width wordmark placeholder: `[Hero wordmark placeholder: Harbor & Lexicon, spanning the content width]`. Treat this as a typographic poster element, not an image with a caption: white letterforms on black, edge-to-edge within the page's side padding, no border, no background panel, no accompanying tagline in this block. It is the first thing a visitor reads and it should dominate the first viewport together with the top of the marquee rows below it. Keep its aspect ratio wide and short so the marquee is at least hinted at before scrolling on desktop. This block has no hover state and is not a link.

## §4 Logo marquee rows

Two horizontal marquee rows of fictional client logo placeholders, one directly under the other, each row drifting continuously and seamlessly. The first row moves left-to-right; the second row moves right-to-left, so the two rows pass each other like traffic. Each row contains many distinct marks — plan for roughly seventeen placeholders in the first row and nineteen in the second, duplicated as a cloned set so the loop never shows a seam or a gap. Each placeholder is a square-ish box, about 11% of the row width on desktop, with roughly 3.33rem of space after it, containing a centred label such as `[Logo placeholder: fictional ferry company]`, `[Logo placeholder: fictional coffee roaster]`, `[Logo placeholder: fictional trail-running club]`, `[Logo placeholder: fictional architecture practice]`, `[Logo placeholder: fictional children's publisher]`, `[Logo placeholder: fictional vineyard]`, `[Logo placeholder: fictional garden centre]`, `[Logo placeholder: fictional ceramics studio]`, `[Logo placeholder: fictional health platform]`, `[Logo placeholder: fictional jazz festival]`, and so on, inventing a varied, plausible client mix across food, sport, culture, technology, retail, and civic work. Placeholder boxes are transparent on the black ground with white or `#eeede6` label text; do not give them filled backgrounds, borders, or shadows, because the marks should appear to float on the black. The rows are decorative proof, not navigation: placeholders are not links, have no hover zoom, no tooltip, and no caption underneath. Both rows fade in slowly on load (see §8A) and then drift at a constant, unhurried speed; the drift speed value is recorded in §8A as a configuration figure rather than a millisecond duration, so tune the loop so a single mark takes several seconds to cross the viewport and never accelerates, eases, or pauses on hover unless reduced-motion is requested, in which case both rows are static and fully visible. Rows must not cause horizontal page scrolling: clip them inside a full-width overflow-hidden band.

## §5 Statement

Below the marquee rows, after a large expanse of empty black (top padding on the order of 9.7rem on desktop, bottom padding around 8.3rem), a single centred statement in white at display size:

"Considered identities for curious clients.®"

Set it at about 7.1rem with 6.4rem line-height and tight tracking on desktop, centred, wrapping naturally over two or three lines within a column roughly eight of twelve grid columns wide. The registered-style "®" is part of the sentence's swagger and stays attached to the final word. There is no eyebrow above it, no paragraph below it, no button inside this section, and no supporting image. The emptiness around the sentence is intentional: it should feel like the studio is confident enough to say one thing. On load the statement block rises and fades in (timings in §8A); after that it is completely static — no scroll-triggered re-animation, no word-by-word reveal, no parallax was recorded.

## §6 Contact prompt and pill buttons

Immediately following the statement, a centred contact cluster:

1. A prompt line in white at about 1.67rem: "Reach out with all project & press enquiries to:"
2. A giant pill button whose label is the email address itself: `hello@harbor-lexicon.example`, linking to `mailto:hello@harbor-lexicon.example`.
3. The single word "or" in white at about 1.67rem, centred, with roughly 1.67rem of space below it.
4. A second giant pill button labelled "Read our process doc", linking to `https://harbor-lexicon.example/process`.

Both pills share one style: transparent background, a thin outline (about 0.056rem, effectively a 1px hairline at typical root sizes) in `#0cee72`, label text in `#0cee72` at about 2.44rem with −0.083rem tracking, fully rounded 2.5rem radius, and generous internal padding so the label floats inside the outline with clear space on all sides. The pills are wide — roughly half to two-thirds of the content width on desktop, centred — because they are the page's only conversion mechanism. On hover or keyboard focus, a pill fills completely with `#0cee72` and its label turns `#000000`; the fill transition timing is recorded in §8A from rendered capture. There are no other buttons on the page, no form, no input fields, and no secondary text link under the pills. The email pill must remain a real `mailto:` link and the process pill a real anchor; do not attach click handlers that intercept them.

## §7 Footer

A minimal footer on the same black ground, separated from the contact cluster by empty space rather than a rule. On one side, a copyright line in small white or `#eeede6` text: "© 2026 Harbor & Lexicon". On the other side, a single social link labelled "Social" pointing to `https://social.example/harbor-lexicon`, in the same small size, white at rest and `#0cee72` on hover. That is the entire footer: no address, no sitemap columns, no newsletter signup, no legal links row, no back-to-top control. On mobile the two items stack or sit at opposite ends of one short row; either is acceptable provided both remain legible and tappable.

## §8A Motion Table

Evidence hierarchy used here: rendered capture events first, then measured stylesheet values, then embedded configuration literals. Anything not observed is marked "not recorded" and must not be given an invented duration. Loader, spinner, and consent-related artefacts are excluded from these counts; no consent control was clicked during observation.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Statement section block | Fades from transparent and rises from about 3.33rem below its resting position to rest | 1000ms | Expo ease-out (configuration literal) | Embedded motion configuration |
| Page load | Statement headline | Fades in while rising, starting after a short delay | 500ms, delay 100ms | Sine ease-in-out (configuration literal) | Embedded motion configuration |
| Page load | First logo marquee row | Fades from transparent to full opacity | 2000ms | Circ ease-in-out (configuration literal) | Embedded motion configuration |
| Page load | Second logo marquee row | Fades from transparent to full opacity | 2000ms | Circ ease-in-out (configuration literal) | Embedded motion configuration |
| Continuous | First logo marquee row | Drifts left-to-right in a seamless cloned loop; configuration speed value 75 on desktop, 20 at smaller breakpoints (unitless configuration figure, not a millisecond duration) | not recorded as ms | linear drift implied by constant-speed loop; easing not recorded | Embedded marquee configuration |
| Continuous | Second logo marquee row | Drifts right-to-left in a seamless cloned loop; same configuration speed values as the first row | not recorded as ms | not recorded | Embedded marquee configuration |
| Hover | Navigation label and its inner text | Colour changes from `#ffffff` to `#0cee72` (and back on mouse-leave) | 150ms and 300ms variants both rendered, ease-out | ease-out | Rendered capture: repeated colour transitions at 150ms and 300ms on nav anchors and spans, desktop and mobile |
| Hover | Header wordmark link | Colour transition | 150ms and 300ms variants rendered | ease-out | Rendered capture on the header anchor |
| Hover / tap | Pill button (email and process) | Background fills with `#0cee72` while label colour changes to `#000000`; pseudo-element colour transitions accompany it | 700ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture on mobile: paired background-color and color transitions at 700ms; pseudo-element colour at 150ms ease-out |
| Hover | Inline text link in copy | Colour changes from `#7f7f7f` to `#0cee72` | not recorded | not recorded | Stylesheet colour values only; no rendered timing isolated |
| Page transition | Whole page on navigation away/back | Fade through black | configuration values: 1000ms in, 700ms out | Power4 ease-out in, Power4 ease-in out (configuration literals) | Embedded transition configuration; not rendered in capture |
| Scroll | Any section | Scroll-reveal was disabled in configuration for this page; no scroll-triggered entrance is to be added | not recorded | not recorded | Configuration flag plus absence in capture |
| Click | Hamburger / mobile menu overlay | Opens full-screen blurred black overlay with large nav labels | not recorded | not recorded | Stylesheet only; toggle was not exercised in capture |
| Hover | Logo placeholders | No hover effect | not recorded | not recorded | No rendered events on placeholder images |

Rendered-capture summary: desktop produced 66 genuine started transition events (colour transitions on navigation anchors, spans, and the header link at 150ms/300ms ease-out, plus a small number of interrupted shorter variants) with 6 cancellations; mobile produced 20 genuine started events (header colour, pill-button 700ms fill pair, and pseudo-element colour) with 2 cancellations. No keyframe animations, spinners, or loaders were counted as genuine motion. The load-in rises and marquee fades are script-driven and therefore appear as configuration literals rather than rendered transition events; they are included above with that provenance stated, and their durations must be used as written rather than re-timed.

Implementation notes: use CSS transitions for the hover colour and pill-fill effects with the exact durations and easings above. Use a script-driven or CSS keyframe loop for the marquees with duplicated content translating by exactly one set width for a seamless wrap. Entrance fades/rises may be CSS animations or script-driven, provided the durations, delays, and easing characters match the table. Under `prefers-reduced-motion`, all of the above collapses to instant, fully-visible end states.

## Responsive

Breakpoints follow a conventional ladder measured in the stylesheet: up to about 544px (small phones), 544px–768px, 768px–992px, 992px–1170px, and 1170px and above. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were rendered during observation; intermediate widths are inferred from the stylesheet's breakpoint rules rather than separately rendered, so treat mid-range behaviour as stylesheet-derived, not independently verified.

- Header: side padding shrinks from about 3.06rem to about 1.39rem and top padding from about 2.78rem to about 1.67rem on small screens; the five nav labels give way to the hamburger and full-screen overlay described in §2. Overlay labels are about 2.33rem.
- Statement: font size steps down through roughly 7.78rem (large), 7.11rem (extra-large baseline), 7rem (medium), 5rem (small), and 3.89rem (extra-small), with line-height staying slightly tighter than the font size at every step and tracking tightening to about −0.144rem on phones. It remains centred and poster-like at every width; never let it shrink into ordinary heading size.
- Contact cluster: prompt and "or" drop from 1.67rem to about 1.33rem on phones. Pill labels step from 2.44rem down through about 1.83rem and 1.67rem to about 1.28rem on the smallest screens, with tracking easing to about −0.056rem; pills widen relative to the viewport so the email address still fits on one line if possible, and may wrap to two lines rather than overflow.
- Marquee rows: each logo placeholder grows from about 11% of row width on desktop to about 20% at medium/small widths and about 25%–26% on phones, the gap after each mark shrinks from 3.33rem to about 1.22rem on phones, and the configuration drift speed drops from 75 to 20 at smaller breakpoints, so the rows feel calmer on a phone. Some marquee-adjacent spacing sections are hidden at small and extra-small widths, compressing the page considerably on mobile; preserve that compression rather than forcing desktop-scale empty space onto a phone.
- Footer: copyright and social link remain a single quiet line or stack with comfortable tap targets; no additional footer content appears at any width.
- No horizontal scrolling at any width; the marquee bands clip their overflow, and the pill buttons never exceed the content width.

## What does not exist

The following are absent from the reference page and must not be added: a services or capabilities section; a case-study or portfolio grid with project thumbnails and titles; client testimonial quotes; team photos or bios; an about paragraph; pricing or engagement models; a blog or journal feed on the homepage; a contact form or any input field; a newsletter signup; a map or studio address block; awards logos or press mentions; statistics or counters; a video hero or background video; photography of any kind; a search box; breadcrumbs; a sticky call-to-action bar; social icons beyond the single text social link in the footer; a cookie or consent banner; a chat widget; and any light-mode or inverted section — the page is black from top to bottom. If a component is not described in §2–§7, it does not belong on this page.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small script only if needed for the marquee loop and mobile menu toggle). Structure: header with wordmark placeholder and nav; main containing the hero wordmark placeholder, the two marquee bands, the statement section, and the contact cluster; footer with copyright and social link. Use CSS custom properties for the six palette colours so no stray hex values creep in. Implement the marquee by duplicating each row's placeholder list once in the markup (or cloning it in script) and translating the track by one set width in a linear infinite loop, opposite directions per row. Entrance motion: apply the §8A load timings to the statement block, headline, and marquee rows, ensuring content is visible even if the script fails — animate from a class added by script, or use CSS animations with backwards fill, never leave content at opacity 0 waiting for a trigger that may not fire. Hover transitions use the exact §8A durations and easings. The mobile menu is a button toggling the overlay with `aria-expanded`, closing on Escape and on link activation. All links point to `.example` destinations except the `mailto:` pill. No external fonts, images, libraries, or trackers are required; a system humanist sans stack with the specified sizes and tracking is the correct type solution.

## Verify

- Header check: title, sourceUrl, siteType, author, and tags present exactly as specified; slug is fictional and unique.
- Palette check: search the built files for hex values; only the six §1 colours appear, and green appears only on pill outlines/fills, nav hover, and link hover.
- Copy check: no real brand, client, person, or domain names anywhere; every email and link uses `.example`; logo placeholders are labelled boxes, not drawn logos.
- Layout check at 1440×900: wordmark dominates the first viewport, both marquee rows drift in opposite directions without seams or horizontal scroll, statement is centred at display size with large empty space around it, both pills are wide, centred, and separated by "or".
- Layout check at 390×844: hamburger replaces nav labels, overlay opens full-screen with large labels, statement remains poster-sized, pill labels fit without overflow, marquee marks are larger relative to width and drift more slowly, footer items are legible and tappable.
- Motion check: nav hover colour transitions feel like 150ms–300ms ease-out; pill fill completes in about 700ms with the specified cubic-bezier; load-in statement rise and marquee fades match §8A durations; nothing animates on scroll; `prefers-reduced-motion` stops the marquees and shows everything immediately.
- Absence check: no cookie banner, form, testimonial, services list, case grid, photography, or extra sections have crept in.
- Accessibility check: focus is visible on every link and pill, the menu button is labelled and reports its expanded state, placeholder boxes have text labels, and colour contrast of white and green on black passes for large text.
