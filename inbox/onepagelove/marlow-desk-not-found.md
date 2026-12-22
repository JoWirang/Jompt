---
title: Marlow Desk — Page Not Found
sourceUrl: https://www.heyquin.io/connector-archetypes
siteType: SaaS & Technology
author: tole
tags: not-found page, saas, paper palette, sticky nav, bold footer
---

# Marlow Desk — Page Not Found

## Role

You are a front-end developer building a single, self-contained web page that recreates the structure, layout, typography character, colour system, and motion behaviour described below. All brand names, people, products, prices, and copy in this specification are fictional placeholders; build exactly what is described here and do not substitute real-world brands, logos, or assets.

## Goal

Build a complete "page not found" experience for a fictional AI desk-assistant product called Marlow Desk. The requested address does not exist, so the page must do three jobs at once: (1) tell the visitor plainly, in the middle of the page, that the page they asked for is missing or has moved, with one clear button back home; (2) keep the full marketing chrome around that message — a sticky top navigation with two large dropdown menus, pricing and login links, and a trial call to action; and (3) close with a bold conversion banner and a dense, link-rich dark footer so a lost visitor still lands inside the product story. The overall feeling is warm paper, near-black ink, one confident yellow band, hairline borders everywhere, square corners, and small uppercase mono labels set against a clean humanist sans.

## Rules

- One page only. No routing, no extra screens, no account area, no checkout.
- Every name, price, link label, and sentence is fictional copy supplied in this specification. Contact-style links use the `.example` suffix only (for example `hello@marlowdesk.example`); never use a real domain.
- Media is represented by labelled placeholder boxes (for example a box labelled "Logo mark placeholder" or "Footer device illustration placeholder"). Do not hotlink, embed, or imitate any real logo, photograph, icon font, or illustration.
- Square corners throughout: buttons, cards, menus, and bands have no border radius except where a fully round pill or circle is explicitly described.
- Hairline borders do the structural work. Sections sit inside bordered containers; do not replace those borders with drop shadows.
- Motion must follow the measured timings in §8A exactly. Anything marked "not recorded" must be built static or with an instant state change — never invent a duration.
- No cookie or consent banner of any kind.
- The page must remain fully readable with JavaScript disabled: the not-found message, navigation labels, banner headline, and footer links are plain content, not script-injected.

# Replica Specification

## §1 Palette and type

Measured colours (use only these; at most these seven distinct hex values appear anywhere in the build):

- Paper cream `#fffcf2` — page background, navigation background, light text on dark bands.
- Warm paper `#f0ecdf` — hairline borders, secondary panels, the quiet paper button.
- Near-black ink `#141414` — primary text, dark footer and banner bands, primary buttons.
- Graphite `#545454` — secondary text and muted link colour.
- Signal yellow `#f7cf49` — the full-width conversion band and yellow buttons and cubes.
- Pale sky blue `#a9e1ff` — the blue footer button and blue cubes.
- Deep wood brown `#492812` — the brown footer button.

Any other tone needed (hover states, faded text on dark, translucent borders) is derived from these seven with opacity, not with new hex values. The dark bands use cream text at reduced opacity for secondary lines; borders on dark use the warm paper tone at reduced opacity.

Type character (describe, do not name proprietary faces):

- Display and body: a clean humanist sans-serif with slightly rounded terminals, regular weight for body, medium weight for headlines, tight line-height on large headings (around 100–110%), and comfortable 150% line-height on paragraphs. Fall back to a generic system sans.
- Labels, buttons, and eyebrows: a monospace face, uppercase, letter-spacing around 0.075rem, small sizes (0.75rem–0.875rem). Buttons are set in this mono, uppercase, 0.875rem.
- Scale observed: small labels 0.75rem; body and buttons 0.875rem–1rem; lead text 1.125rem–1.25rem; section headings 2rem–3.5rem; the closing banner headline reaches about 5rem on desktop and about 4rem at smaller widths. The not-found heading is a modest heading (around 2rem), deliberately smaller than the closing banner headline — the sales message, not the error, is the loudest type on the page.
- Antialiased rendering throughout; smooth scrolling for in-page anchors.

Layout constants:

- Content container: full width up to 80rem, centred, with a 1px warm-paper border on its sides, so the page reads as a bordered column on the cream background.
- Sections: horizontal padding 32px on desktop, 16px on small screens, slight negative top margin so adjacent hairline borders collapse into one line.
- Buttons: generous padding (about 1.5rem, wider horizontally on desktop; about 1rem by 1.25rem on small screens), square corners, centred mono uppercase label, optional small arrow glyph after the label.
- Decorative cubes: small solid squares (48px desktop, 32px mid, 16px small) in yellow, blue, and near-black, arranged in a two-by-two grid pinned to a corner of a band.
- Decorative bar strips: full-width bands 4rem tall (large variant 10rem desktop, 6rem smaller) filled with a repeating vertical-bar pattern in ink on paper or paper on ink, used as dividers between major regions.

## §2 Sticky navigation

A sticky bar pinned to the top of the viewport, cream background, 1px warm-paper bottom border, horizontal padding 2rem desktop and 1rem on small screens, minimum height about 4rem on small screens. Left: a logo lockup placeholder box (mark plus wordmark "Marlow") linking home. Centre-left: two dropdown triggers labelled "Product" and "Resources", each with a small chevron. Right: a "Pricing" link, a "Login" link, and a quiet paper button (warm-paper background, ink text, thin border) reading "Try Marlow free". On narrow screens the menu collapses behind a hamburger toggle (two horizontal lines) and the trial button moves inside the opened menu.

The Product dropdown is a wide panel listing eight fictional capabilities, each row pairing a small labelled icon placeholder box with a title and a one-line description:

- "In your inbox" — "Every message handled before you open it"
- "After your meeting" — "Follow-up finished before you close the laptop"
- "In your documents" — "Your files, organised and acted on"
- "Quick search" — "Find anything, then do something with it"
- "In your ledger" — "Every record updated without lifting a finger"
- "Heading into your day" — "Start every morning already ahead"
- "On your calendar" — "Your schedule managed, not just tracked"
- "Custom automations" — "Your workflows, running on autopilot"

Below those rows, a pricing strip inside the panel reads "Get started for only $39/mo" with a "Get started" button. The Resources dropdown lists seven rows in the same icon-plus-title-plus-description pattern: "Learning hub", "Customer stories", "Webinars", "Product videos", "Blog", "Workflows library", and "Help", each with a short fictional descriptor line. Dropdown panels are cream with hairline borders and square corners; rows highlight with the warm-paper tone on hover.

## §3 Not-found message

Directly under the navigation, a tall centred block: vertical padding about 10rem top and bottom, horizontal padding 1.25rem, content column at most 24rem wide, centred text. It contains exactly three elements in a vertical stack with about 1rem gaps: a heading "Page Not Found", one sentence "The page you are looking for doesn't exist or has been moved", and a single primary button (near-black background, cream mono uppercase label) reading "Go Home". There is no search box, no illustration, no error code numeral, and no list of suggested links in this block — the emptiness around the small centred column is the design. The cream page background and the bordered container continue through this block uninterrupted.

## §4 Bar-strip divider

Below the not-found block, a large decorative bar strip (10rem tall on desktop, 6rem at smaller widths) with a hairline border, filled with the repeating vertical-bar pattern. It is purely decorative, contains no text or controls, and acts as the visual hinge between the quiet error message and the loud conversion band that follows.

## §5 Yellow conversion banner

A full-width signal-yellow band. Inside the bordered container, a centred header block: a very large headline (about 5rem desktop) reading "Let Marlow handle" on the first line and "what comes next" on the second, followed by two side-by-side buttons — a near-black button "Get Demo" and a cream/paper button "Try Marlow Free". Small decorative cubes (yellow, blue, near-black) sit in a two-by-two grid pinned to one corner of the band. The headline words animate in with the blur-fade described in §8A when the band scrolls into view. Yellow spacer strips of the same band colour pad the region above and below the main banner content, and a second bar-strip divider in the banner's tones closes the region.

## §6 Dark footer

A near-black footer region with cream text, inside the same bordered container (borders here in warm paper at reduced opacity). Top area: a large footer headline area with a white logo placeholder lockup, then three full-width stacked action buttons in a row or column depending on width — a pale-blue button, a deep-wood-brown button, and a yellow button labelled for downloading a fictional mobile app ("Download the Marlow app" with a small phone glyph placeholder). A device illustration placeholder box sits in the footer header area.

Below, dense link columns separated by hairline dividers, each column headed by a small uppercase mono label and listing fictional links separated in the rendered page by slash-like spacing:

- "Product": Integrations, Skills, Pricing, Login, Sign up.
- "How Marlow works": In Your Inbox, Custom Automations, After Your Meeting, In Your Documents, Quick Search, In Your Ledger, Heading Into Your Day, On Your Calendar.
- "Who uses Marlow": Sales, Financial Advisors, Executives, Recruiters, Assistants, Real Estate, Insurance, Legal, Accountants.
- "Resources": Learning Hub, Help, Customer Stories, Product Videos, Webinars, Workflows Library, Blog.
- "Legal": Privacy, Terms, Security.

Footer links are cream at reduced opacity, brightening on hover. The bottom row carries a copyright line "© 2026 Marlow by Fictional Ventures" on the left and social link labels "LinkedIn / X / YouTube / Instagram" as plain text links (no real destinations; point them at `.example` addresses). A final large bar-strip divider in paper-on-ink tones closes the page below the footer.

## §8A Motion Table

All timings below are measured; anything not listed is static or instant — do not invent durations for it.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Banner headline scrolls into view | Each word of the yellow-band headline (six words) | Opacity 0 → 1, blur 10px → 0, vertical offset 10px → 0, fill forwards, runs once | 800ms | 0ms, 100ms, 200ms, 300ms, 400ms, 500ms by word order | ease-out |
| Hover / focus on navigation links, logo lockup, and buttons | Link, logo, and button surfaces | Background colour, opacity, and outline width transition together | 200ms | 0ms | ease |
| Hover on footer links and footer buttons | Footer link text and coloured footer buttons | Opacity, colour, background colour, and outline width transition | 200ms | 0ms | ease |
| Mobile menu toggle tapped | Collapsed navigation menu panel | Transform slide of the menu panel | 400ms | 0ms | ease |
| Page load | Not-found heading, sentence, and button | No entrance animation observed — appears immediately | not recorded | not recorded | not recorded |
| Dropdown open / close | Product and Resources panels | Panel appears; no measured panel animation beyond the 200ms hover transitions on its rows | not recorded | not recorded | not recorded |
| Scroll | Bar strips and decorative cubes | Static; no parallax, marquee, or loop observed | not recorded | not recorded | not recorded |

Notes: the headline reveal fires once when the headline first enters the viewport and does not replay on later scrolls; words start hidden (opacity 0, 10px blur) only when scripting is available, so no-script and reduced-motion visitors see the headline immediately. Smooth scrolling applies to in-page anchors. No looping, ambient, or auto-playing animation exists anywhere on the page.

## Responsive

Measured breakpoints in the stylesheet: 1440px (large-desktop adjustments), 991px (tablet: navigation collapses, some elements hide), 767px (mobile landscape: further hiding and stacking), and 479px (small mobile). Behaviour by width:

- Desktop (above 991px): full sticky navigation with both dropdowns, bordered 80rem container, 32px section padding, banner headline about 5rem, cubes 48px, large bar strips 10rem.
- Tablet (991px and below): navigation collapses to the hamburger toggle; multi-column footer and banner button rows begin stacking; banner headline steps down toward 4rem; cubes 32px. This range is breakpoint-inferred from the stylesheet rather than directly observed at a tablet viewport — build it as a faithful interpolation between the desktop and mobile layouts.
- Mobile (767px and below, tightening again at 479px): section padding 16px, navigation padding 1rem with 4rem minimum height, buttons at 1rem by 1.25rem padding, cubes 16px, large bar strips 6rem, footer link columns stack full width, banner buttons stack vertically, and the not-found column stays centred at most 24rem wide with its tall vertical padding reduced proportionally so the message remains reachable without excessive scrolling.

Both desktop (1440×900) and mobile (390×844) layouts were directly observed: page height about 2861px desktop and 2674px mobile, the headline reveal and 200ms hover transitions fire identically at both widths, and the mobile menu panel slides with a 400ms transform. The tablet range between them is breakpoint-inferred as stated above.

## What does not exist

- No hero section, product screenshot, testimonial, pricing table, FAQ, or feature grid — this is an error page, and the only marketing content is the navigation, the yellow banner, and the footer.
- No search field, suggested-links list, or error-code numeral in the not-found block.
- No form of any kind: no email capture, no login form, no demo-booking form (buttons are links only).
- No cookie or consent banner, no chat widget, no pop-up modal in the visible page flow.
- No rounded cards, drop shadows, gradients, or photographic imagery; decoration is limited to bar strips and solid cubes.
- No second page: every link is a placeholder destination (`.example` where an address is needed).

## Build

Build one self-contained page (semantic HTML, one stylesheet, a small script only for the dropdown toggles, the mobile menu, and the headline word reveal). Order of regions: sticky navigation, not-found block, bar-strip divider, yellow conversion banner with its spacer strips, dark footer, closing bar strip. Use the seven measured hex values and no others; derive tints with opacity. Set buttons and labels in an uppercase monospace stack and everything else in a humanist sans stack. Implement the headline reveal exactly as timed in §8A: split the banner headline into word spans, start each at opacity 0 with a 10px blur and 10px downward offset, and when the headline enters the viewport animate each word to full opacity, no blur, no offset, staggered by word index. Respect `prefers-reduced-motion` by showing the headline immediately with no blur or offset. All placeholder media are labelled boxes with hairline borders and centred mono captions.

## Verify

- The not-found heading, sentence, and single "Go Home" button are centred in a column no wider than 24rem with generous vertical padding, and nothing else competes in that block.
- Navigation is sticky, cream, hairline-bottomed; both dropdowns open with eight and seven rows respectively; the pricing strip inside the Product panel reads $39/mo.
- Only the seven listed hex values appear in the stylesheet; corners are square except explicit pills/circles.
- The yellow band headline is the largest type on the page and reveals word by word at the §8A timings; with reduced motion it appears instantly.
- Footer contains all five link columns, the three coloured action buttons, the copyright line, and the closing bar strip.
- At 390px wide there is no horizontal scrolling, the hamburger menu opens, and the banner buttons stack; at 1440px the bordered container is centred at most 80rem wide.
- No real brand name, logo, domain, or asset appears anywhere; every address ends in `.example`.
