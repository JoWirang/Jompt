---
title: Switchback Sole Collective — Community Sneaker Drop
sourceUrl: https://www.permianworld.com/
siteType: E-commerce
author: tole
tags: sneakers, community, drop, editorial, social-grid
---

# Switchback Sole Collective — Community Sneaker Drop

## Role

You are a front-end builder recreating a one-page, culture-led sneaker launch site for a fictional community footwear label. Build the experience described below as a polished, responsive single-page site with a framed editorial layout, a sticky full-viewport hero, a community social grid, and a large-type footer. All brand names, product names, people, handles, coordinates, and copy in this specification are invented for the replica; use them as written rather than substituting real-world brands or real social accounts.

## Goal

The page should feel like a poster that happens to sell a shoe. A visitor lands inside a thin ruled frame, watches a percentage counter finish, sees one huge photographic hero held in a sticky frame with corner dots and hairline rules, reads a two-word product name set very large, and is pushed toward one action: shop the drop. Scrolling then reveals a community section built from square social tiles, followed by a footer that repeats the navigation, states the label's slogan in large type, and closes with a giant wordmark, a city coordinate line, and a worldwide sign-off. The whole page is restrained — white, black, and one electric blue — so photography, scale, and motion carry the energy.

## Rules

- Use only the fictional copy, names, handles, and prices given in this specification. Do not invent additional real brands, retailers, athletes, or publications.
- Media must be labelled placeholder boxes with descriptive captions (for example, "[Placeholder: trail runner mid-stride on wet rock, square crop]"). Do not hotlink stock photography or real campaign imagery.
- Links that leave the page must use `.example` destinations (for example `https://social.example/switchbacksole`) or in-page anchors. Never use a real social profile URL.
- Do not build a cookie banner, consent bar, newsletter pop-up, age gate, or marketing modal. None of those belong in the replica, even as decoration.
- Do not add a cart drawer, checkout, account system, search, size selector, or product catalogue to the homepage. The homepage sells the idea and routes to the drop; it does not transact.
- Keep the palette to the measured colours in §1. Do not introduce gradients, drop shadows in colour, or extra accent hues.
- Respect `prefers-reduced-motion`: when it is set, disable the counter roll, hero overlay movement, text reveals, and hover rolls, and show all content in its final state immediately.
- Every interactive element needs a visible keyboard focus state that does not rely on colour alone.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven colours maximum)

- Paper white `#fff` — page background, header background once solid, text on blue and black surfaces, the page-reveal overlay.
- Electric blue `#1f35f9` — the single brand accent: primary button fills and hover states, the social-grid overlay tint family, active link colour, selection and focus accents.
- Deep blue `#0016de` — a darker step of the accent used sparingly for pressed or deep-hover states.
- Ink black `#000` — body text, hairline frame rules, the solid black hero call-to-action, footer text.
- Pale blue wash `#f2f4ff` — the lightest tinted surface, used behind community tiles and quiet panels.
- Mist blue `#dde1fe` — mid-pale tint for tile overlays, dividers on tinted surfaces, and disabled-looking states that must still read as intentional.
- Periwinkle `#b1b8fd` — the strongest tint, reserved for hover washes on pale surfaces and secondary markers.

Photography placeholders may be shown as neutral grey boxes with a caption; that grey is a placeholder treatment, not an eighth brand colour, and must disappear once real commissioned photography is dropped in.

### Type

Two type voices only, described by character rather than by proprietary name:

- A condensed, grotesque display sans with tight letterforms and a slightly industrial feel for headlines, the giant footer wordmark, navigation labels, and buttons. Set headlines in sentence case or title case with tight leading (around 0.94–1.0) and slight negative tracking at large sizes. Observed scale steps include very large display sizes in the 8rem–13.5rem range on desktop, stepping down through 6.4rem and 4.8rem, with 3.8rem, 3.2rem, 2.4rem, and 2.1rem for secondary headings.
- A monospace with a technical, typewriter-adjacent character for small labels, tags, coordinates, percentages, and meta lines. Small text sits around 1.2rem–1.5rem with 1.3 line-height. Use the mono voice for anything that should read like a stamp, a coordinate, or a catalogue entry.

Body copy uses the grotesque at a comfortable reading size with 1.3 line-height. Never set long paragraphs in the mono face, and never set the giant wordmark in anything but the display grotesque.

### Layout constants

- A 12-column grid on desktop collapsing to 4 columns on small screens, with a 2rem gutter and 2rem page margin on desktop, tightening to a 1.6rem gutter and 1.6rem margin on mobile.
- A maximum wrapper width of 144rem, centred, with the ruled frame inset by the page margin.
- Header height around 6.8rem on desktop and 6.4rem on mobile. Footer height is generous — roughly 38rem–46rem depending on breakpoint — because the footer is a poster, not a sitemap strip.
- Corner dots of about 1rem (0.8rem on mobile) mark the hero frame corners, with a small safe-zone offset so content never touches them.

## §2 Loading counter and page reveal

On first load, before the hero settles, a loading layer covers the viewport in paper white. Two columns structure it: one column carries a small square marker that scales and fades as loading progresses, the other carries a percentage counter. The counter steps through a fixed ladder of values — 0%, 9%, 17%, 25%, 34%, 42%, 50%, 59%, 67%, 75%, 84%, 92%, 100% — rolling vertically like an odometer rather than counting smoothly one by one. The brand word sits quietly in the loading layer so the visitor knows whose page is arriving. When the counter completes, the loading layer lifts and a white page-reveal overlay fades away over the hero (see §8A), leaving the header transparent over photography.

Implementation notes: the counter is decorative progress theatre, not a real asset meter; drive it from actual readiness where practical, but never block content for longer than the animation needs. If JavaScript is unavailable, the hero and all copy must be visible without the loading layer. Screen readers should not be forced to listen to every percentage; expose a single polite "Loading" status and then the page heading.

## §3 Header and navigation

The header is fixed inside the frame at the top of the viewport. On the left sits the wordmark "Switchback" as a text logo, with a compact version on mobile. The centre/right navigation carries exactly three destinations as pill-like text buttons: "Shop the drop", "Our story", and "Chat to us", plus a "Home" link on the logo itself. The header starts transparent over the hero photograph with white text, then transitions its background colour to solid paper white with ink text once the visitor scrolls past the hero threshold (timing in §8A). A hairline rule separates the header from content in its solid state.

Each navigation label is built as a rolling pair: the visible label and an identical duplicate stacked beneath it inside an overflow-hidden mask. On hover or keyboard focus, the pair rolls upward so the duplicate takes the visible slot, while the button's colour shifts toward electric blue. This roll is the site's signature micro-interaction and is reused on buttons and footer links.

On mobile the three destinations collapse behind a "Menu" toggle at the top right. The toggle label itself cross-fades between "Menu" and "Close" and its container animates width as the word changes. Opening the menu slides a full-height navigation panel in over a dimmed backdrop; the panel contains the same three destinations set large, a row of social links with small icons (Instagram, Twitter, Discord, WhatsApp — all pointing at `.example` destinations), and quiet links to "Privacy policy" and "Cookie policy" pages. Closing reverses the motion. The menu must trap focus while open, close on Escape, and return focus to the toggle.

External links carry a small diagonal arrow glyph after the label. On hover the arrow performs a masked hop — sliding up-right out of its mask and re-entering from the lower-left — rather than simply changing colour.

## §4 Hero — sticky framed photograph with overlay

The hero occupies the full viewport height inside the ruled frame. Its structure is a sticky visual layer: as the visitor begins to scroll, the hero photograph stays pinned while an overlay panel and then the following section move over or past it, so the image feels held in place by the frame. Four hairlines (top, bottom, left, right) and four corner dots draw the frame over the photograph; the lines and dots stay visible above the image at all times.

The hero media itself is a layered composition: a full-bleed background photograph placeholder ("[Placeholder: lone runner crossing a blue-hour ridge, wide crop]") and a smaller inset media box floating within the overlay ("[Placeholder: close crop of the Ridgeline One shoe on stone]"). Both images fade in on load (timing in §8A); video, if used in the inset, settles from a very slight scale-up as it fades in. An engagement toast card may appear in a corner of the hero — a small white card with a title, one line of description, and a thumbnail placeholder, for example "Trail notes, weekly" / "Route sketches and restock warnings, every Friday." — fading in and out gently. Keep at most one toast, dismissible, and never let it cover the call-to-action.

Hero copy sits low in the frame, left-aligned to the grid: a mono tag line such as "Drop 04 — Ridgeline One", then the product name set enormous across two lines, "Ridgeline" / "One", then one supporting sentence: "A trail shoe built with the people who will actually wear it out." The primary call-to-action is a solid black pill button labelled "Shop the drop" with the rolling-label hover; on hover its fill shifts toward electric blue and its text to white. A secondary quiet link, "Read our story", sits beside it with an underline that draws in from the left on hover.

Do not add price, size options, star ratings, countdown timers, or stock indicators to the hero. The hero is a poster: image, name, one sentence, one button.

## §5 Community social grid

Below the hero, a bordered section introduces the community. Its header row pairs a mono tag ("The community") with a large headline, "Our community is open to anyone with creative ideas", set with a line-by-line text reveal as it enters the viewport. To the right of the headline, two platform links — "Instagram" and "Tik Tok" — appear as text links with the external-arrow treatment, both pointing at `.example` destinations. A follow line reads "Follow @switchback.sole & join us." with the handle as a link.

The grid itself is six square tiles in three columns on desktop (two columns on tablet, one to two on mobile, preserving square crops): five media tiles and one text tile. Each media tile is a square placeholder — alternating stills and muted looping video placeholders — captioned for the builder, for example "[Placeholder: square video, laces being tied on a train platform]", "[Placeholder: square photo, muddy shoes beside a café door]", "[Placeholder: square video, night run under street lights]", "[Placeholder: square photo, sketchbook of sole patterns]", "[Placeholder: square video, river crossing in slow motion]". On hover or focus, each media tile shows an overlay: a dark wash rising over the image with a banner strip and a "View more" label, signalling that the tile leads to the social profile. The overlay must also be reachable by keyboard, with the tile itself as the link.

The sixth tile is a text tile on the pale blue wash: a short statement in the display grotesque, "Designed in the open. Tested on wet rock, bus stops, and last trains home.", with a mono footnote "Est. by runners, walkers, and sketchers." This tile has no overlay and no link; it is the grid's breathing space.

Under the grid, a quiet stats line in mono may read "12,400 members · 38 cities · 1 shoe at a time" — invented figures, presented as copy, not as live counters. Do not animate these numbers counting up; they are type, not telemetry.

## §6 Footer — slogan, links, giant wordmark

The footer is a full poster section separated from the grid by the frame rule. At its top, a slogan in large display type across two lines: "Driven by culture." / "Telling untold stories — sole by sole." Beneath it, link columns: a "Links" column (Home, Shop the drop, Our story, Chat to us), a "Social media" column (Instagram, Twitter, Discord, WhatsApp with small icons that swap to text labels on hover where space allows), and a quiet column with "Privacy policy" and "Cookie policy". Column headings are mono, small, and uppercase-leaning; the links themselves use the rolling-label hover.

Below the columns, the wordmark "Switchback." is set at the largest size on the page, spanning the frame width, in ink black. Under it, a closing line in the grotesque: "Join us to co-create the sneaker brand of the future." A mono coordinate line anchors the bottom-left: "United Kingdom: Bristol 51° 27′ 12.0″ N / 2° 35′ 24.0″ W" followed by "> Worldwide" — invented coordinates for the fictional label, set as a stamp, not a map link. A contact email, `hello@switchbacksole.example`, may sit at the bottom-right in mono. No copyright paragraph, no payment icons, no app-store badges.

## §7 Linked destinations (labels only)

The header and footer promise three destinations beyond the homepage. This specification covers the homepage only; build the destinations as simple stub pages or anchors so no link is dead, but do not elaborate them into full commerce flows:

- "Shop the drop" — a stub announcing "Ridgeline One — £145" with a single placeholder image and a note that sizes open with the drop. The price is invented copy for the stub; do not build size selection, quantity, or checkout.
- "Our story" — a stub with the headline "Built by the people who wear it" and two short invented paragraphs about open design sessions.
- "Chat to us" — a stub with the `.example` email above and a plain message form (name, email, message) that validates in the browser and shows a thank-you state without sending anything anywhere real.
- "Privacy policy" and "Cookie policy" — plain text stubs with a heading and a few generic paragraphs. No consent tooling of any kind.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given invented timings. Loading-counter and consent-bar motion are excluded from the genuine counts and are not to be replicated beyond the counter described in §2.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | White reveal overlay | Fades from opaque to transparent, then is removed | 600 ms after a 100 ms delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured CSS |
| Image load | Hero and tile images | Fade from transparent to opaque | 1200 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture, desktop and mobile |
| Video load | Square tile videos | Fade in while settling from scale 1.0125 to scale 1 | 1500 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured CSS (not separately rendered) |
| Scroll past hero threshold | Header | Background colour transitions transparent to solid; header rule fades in | 600 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, desktop and mobile |
| Hover / focus | Navigation and button labels | Label pair rolls upward inside its mask; duplicate takes the visible slot | 500 ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture, desktop |
| Hover / focus | Button surface | Text colour shifts toward accent; fill shifts on solid buttons | 500 ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture, desktop |
| Hover / focus | Underlined text links | Underline pseudo-element transforms (draws in from the left) | 300 ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture, desktop |
| Hover / focus | External-link arrow | Masked hop: arrow exits up-right, re-enters from lower-left | 500 ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS |
| Timed appearance | Hero engagement toast card | Opacity fade in (and out on dismiss) | 400 ms | ease | Rendered capture, desktop and mobile |
| Tap "Menu" (mobile) | Navigation panel and list | Panel inner and list transform into place | 900 ms | cubic-bezier(0.3, 0.3, 0.1, 1) | Rendered capture, mobile |
| Tap "Menu" (mobile) | Menu backdrop | Opacity fade | 200 ms | ease | Rendered capture, mobile |
| Tap "Menu" (mobile) | Toggle label "Menu"/"Close" | Cross-fade with visibility swap; container width animates | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, mobile |
| Tap "Menu" (mobile) | Header actions row | Opacity fade as menu opens | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, mobile |
| Scroll into view | Section headlines | Line-by-line text reveal | not recorded | not recorded | Structure observed; timing not recorded |
| Scroll | Sticky hero overlay | Overlay panel moves over the pinned hero image | not recorded | not recorded | Structure observed; timing not recorded |
| Hover / focus | Social tile overlay | Dark wash and "View more" banner rise over the tile | not recorded | not recorded | Structure observed; timing not recorded |
| Page transition | Between homepage and stubs | Any shared-element or fade transition | not recorded | not recorded | Not observed |

Script-side motion literals were also present in the page's bundles (durations in the 300–1300 ms range with power-style easings), consistent with the table above, but no additional distinct effect could be attributed confidently, so none is specified from script evidence alone.

## Responsive

- Desktop (above 1279px): 12-column grid, 2rem margins and gutters, header height about 6.8rem, hero headline at the top of the display scale, social grid in three square columns, footer columns side by side.
- Small desktop / tablet (1024px–1279px, then 768px–1023px): margins and display sizes step down; the social grid holds three columns until space forces two; footer columns begin to wrap. Breakpoints observed in the stylesheet include 1439px, 1279px, 1023px, 767px, and 519px — use them as the responsive ladder rather than inventing a different one.
- Mobile (767px and below): 4-column grid, 1.6rem margins and gutters, header height about 6.4rem with the Menu toggle replacing inline navigation, hero headline stepped well down but still dominant, social grid in two columns collapsing toward one at 519px and below, footer columns stacked, giant wordmark scaled to frame width, corner dots at 0.8rem.
- Hover-only effects (label roll, tile overlay, arrow hop) must have focus equivalents, and on touch devices the tile overlay content ("View more") must not be the only indication that tiles are links — keep a persistent small label or icon on touch.
- Honest limitation: the rendered capture reported a page height equal to one viewport in both desktop (1440×900) and mobile (390×844) passes, because scrolling happens inside the framed scroller rather than on the document body. Hero, header, menu, toast, and image-load motion were therefore rendered and timed directly, while below-the-fold reveals (social grid, footer) are specified from page structure and stylesheet evidence; their scroll-triggered timings are marked "not recorded" in §8A rather than estimated.

## What does not exist

- No cookie banner, consent bar, or preference centre — do not build one.
- No cart, checkout, account, wishlist, search, or size selector on the homepage.
- No price, discount badge, countdown, stock counter, or star rating in the hero or grid.
- No newsletter pop-up, exit-intent modal, or chat widget. The single hero toast is the only floating card.
- No blog feed, press logos, testimonial carousel, or FAQ accordion on the homepage.
- No dark-mode toggle; the white/black/electric-blue scheme is fixed.
- No real social embeds or live follower counts; tiles are placeholders with invented captions.

## Build

Build as a single-page site with semantic landmarks: a header, a main containing the hero section and the community section, and a footer, plus stub routes for the destinations in §7. Keep the frame (hairlines and corner dots) as a fixed overlay layer above media but below the header and menu, with pointer events disabled. Implement the sticky hero with CSS `position: sticky` inside its section rather than scroll-jacking; the page must scroll natively, remain usable with JavaScript disabled (counter and reveal skipped, content visible), and never trap the visitor in the hero. Use the rolling-label pattern as a reusable component for nav items, buttons, and footer links, with the duplicate label hidden from assistive technology. Square tiles use a 1:1 aspect ratio; hero media fills its frame with `object-fit: cover` behaviour on the placeholder boxes. Fonts are loaded by character: any condensed grotesque and any technical monospace with similar proportions are acceptable; do not embed proprietary font files. All motion timings come from §8A exactly; where the table says "not recorded", choose a tasteful implementation and note the choice in a code comment rather than presenting it as measured.

## Verify

- Load the page at 1440×900 and 390×844. Confirm the counter steps through its ladder, the white reveal fades, hero images fade in over about 1200 ms, and the header turns solid after the hero threshold.
- Hover and keyboard-focus every nav item, button, and footer link: labels roll in about 500 ms, underlines draw in about 300 ms, external arrows hop, and focus is always visible.
- On mobile, open and close the menu: panel slides in about 900 ms, backdrop fades in about 200 ms, the Menu/Close label cross-fades in about 300 ms, Escape closes, and focus returns to the toggle.
- Scroll the full page: hero stays pinned while the overlay and community section pass, the six square tiles keep their ratio at every breakpoint, tile overlays appear on hover and focus, and the footer wordmark spans the frame without overflow.
- Check the palette: only the seven measured colours appear; no gradients, no extra accents, no coloured shadows.
- Confirm absences: no cookie banner, no cart, no pop-up, no real brand names, no real social URLs, and every outbound link uses a `.example` destination.
- Enable reduced motion and confirm the page is fully readable with no rolling, revealing, or sliding animation.
