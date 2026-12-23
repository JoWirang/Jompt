---
title: Marlowe Quay Address Notice
sourceUrl: https://www.heropack.me/
siteType: Landing Page
author: tole
tags: notice, minimal, banner, link-list, dark
---
# Marlowe Quay Address Notice

## Role

You are a front-end developer building a single, self-contained web page that reproduces the structure, layout, and behaviour described below. The page is a spare address-availability notice: a visitor arrives at a bare address, is forwarded immediately to a notice view, and there finds one bright announcement banner, a short vertical list of related-topic links, and two small footer links on a dark background. Everything else about the page is absence. Your job is to reproduce that spareness faithfully rather than to improve it into a fuller site. Use only the fictional name, fictional wording, and fictional destinations given in this specification. Do not add navigation, imagery, forms, prices, or marketing sections that are not described here.

## Goal

Build one page, viewable at a wide desktop size and at a narrow phone size, that:

- forwards the visitor from the bare entry address to the notice view as soon as the entry document finishes loading, with no visible intermediate screen worth designing;
- shows a full-width lime-green announcement banner at the very top, carrying one centred line of dark text that says the fictional address may be available and invites an inquiry;
- presents five evenly spaced, centred related-topic links in a single column below the banner, each link occupying its own generous row;
- ends with two small footer links set toward the lower right of the composition;
- keeps the whole composition within a single viewport height at both sizes, on a flat dark slate background, with no scrolling required and no decorative media anywhere;
- animates exactly one thing: the banner gently growing taller and then settling back as the pointer enters and leaves it, over 400 milliseconds with an ease curve.

Success is a page that feels like a placeholder that knows it is a placeholder: quiet, dark, mostly empty, with a single loud green strip at the top doing all of the talking.

## Rules

- Use only fictional content. The fictional address is `marlowequay.example`. Every link destination you show must use a `.example` address, such as `https://marlowequay.example/inquire`. Never use a real domain, a real registrar name, a real company name, or a real person's name anywhere in the build.
- Do not reproduce any cookie banner, consent dialog, privacy notice bar, or similar overlay. None is part of this specification.
- Do not add a logo, wordmark, navigation menu, search box, sign-up form, contact form, price, countdown, testimonial, or social-media row. None of these was observed, and the section titled "What does not exist" lists the absences explicitly.
- Media: there is no photography, illustration, icon set, or video to reproduce. If you feel a visual placeholder is unavoidable, use a plain labelled box; the preferred build uses no media at all.
- Colour values are described in words in §1 because no measured colour value is available for the entry document itself. Match the described colours by eye: lime green, dark slate, white, and near-black. Do not invent a precise-looking palette of your own and present it as measured.
- Type is a plain, neutral sans-serif throughout. Do not load a display face, a serif, or a monospace face for decoration.
- Motion is limited to the single banner behaviour in §8A. Do not add entrance animations, scroll reveals, parallax, hover lifts, or link underlines that slide in. Anything not listed in §8A is not recorded and must not be invented.
- Keep the page to one document with no routing, no tabs, and no modal. The only navigation is following one of the links.
- Accessibility basics still apply: real anchor elements for every link, a visible focus outline when tabbing, sufficient contrast for the banner text against the green, and a document title that names the fictional address.

# Replica Specification

## §1 Palette and type

The palette is four colours described in words, because the entry document carries no styling of its own and no measured colour value is available for it:

- **Lime green** — a saturated, yellow-leaning green used for exactly one thing: the background of the announcement banner at the top. It is the brightest element on the page by a wide margin and should read as a flat signal colour, not a gradient. No other element uses it.
- **Dark slate** — a deep blue-grey, close to charcoal with a cool cast, used as the flat background of the whole page below and around the banner. It is uniform edge to edge with no gradient, texture, vignette, or pattern.
- **White** — used for the related-topic links and the footer links against the dark slate. The links are plain white text with no underline at rest.
- **Near-black** — used for the banner text against the lime green, with a very subtle soft shadow beneath the letters that slightly lifts them from the green. The shadow is barely perceptible; if in doubt, make it fainter rather than stronger.

No accent colour beyond the lime exists. Buttons, badges, dividers, and borders in other hues must not be introduced. If a divider is needed between footer links, use white text itself rather than a coloured rule.

Type character:

- One neutral, humanist-leaning sans-serif family for everything: banner, links, and footer. Letterforms are ordinary and unbranded; nothing about the type should suggest a logo or a campaign.
- The banner text is light in weight — noticeably lighter than regular — at a modest size of roughly fifteen pixels, centred, on one line at desktop width. It is sentence case, not uppercase, with no letter-spacing flourish.
- The related-topic links are larger and bolder than the banner text, set as short phrases, centred in their rows. Their exact size is not recorded; choose a size that reads clearly as the main content of the page without approaching headline scale, and keep all five identical.
- The footer links are small, regular weight, and quiet; they should be findable but never compete with the link list.
- Line height is comfortable and unremarkable. There are no paragraphs of body copy anywhere on the page, so no measure or leading system beyond the single lines above is required.

## §2 Entry redirect

The entry address itself renders nothing. Its document is a bare shell whose only behaviour is to forward the visitor to the notice view the moment loading completes.

- Implement this as an immediate client-side forward on load from the entry route to the notice route, for example from `/` to `/notice` within your fictional build, or simply serve the notice as the single page if your environment has only one route. The observable behaviour is what matters: no splash screen, no spinner, no "please wait" message, and no visible flash of styled content before the notice appears.
- The browser tab title during the forward may briefly read as a loading message naming the destination; this is incidental. The settled notice view should carry a plain title naming the fictional address, for example "marlowequay.example".
- Do not add a manual "continue" link, a countdown, or a fallback message on the entry document. If scripting is unavailable the entry is simply blank; that edge case is part of the observed spareness and needs no designed fallback, though a plain anchor to the notice view as a no-script fallback is acceptable if it is unstyled and unobtrusive.
- The forward happens once. There is no loop, no query-string handling, and no choice of destination offered to the visitor.

## §3 Announcement banner

The first and loudest element of the notice view is a full-width banner strip flush against the top edge of the viewport.

- **Geometry:** the strip spans the entire width of the viewport from edge to edge with square corners. Inside it, the text column is centred, at most about ninety-five percent of the width and capped at a comfortable reading width of roughly nine hundred and sixty pixels, so on very wide screens the line stays centred rather than stretching.
- **Content:** one centred line of near-black, light-weight text reading, in fictional form: "marlowequay.example may be available — click to inquire". The whole line is a single link to a fictional inquiry destination, for example `https://marlowequay.example/inquire`. There is no separate button, arrow, icon, or second line.
- **Spacing:** the strip's height comes from the text plus modest vertical padding of about half the text size above and below. A margin below the banner separates it from the link list; the gap is a noticeable band of dark slate, roughly five percent of the page height, so the banner feels attached to the top edge and detached from everything beneath it.
- **Appearance:** flat lime green, no border, no shadow under the strip, no rounded corners, no underline on the link. The text carries only the faintest soft shadow.
- **Behaviour:** when the pointer enters the banner, its vertical padding grows smoothly from about half the text size to about seven-tenths of the text size, making the strip taller and pushing nothing else around in a jumpy way — the growth is a smooth 400-millisecond ease, specified fully in §8A. When the pointer leaves, the padding eases back over the same duration. The text itself does not move sideways, change colour, or gain an underline. Clicking anywhere on the line follows the inquiry link. There is no close control and no way to dismiss the banner.
- **Wording discipline:** keep the announcement to that single sentence. Do not add a price, a deadline, a broker name, a phone number, or a second link inside the banner.

## §4 Related-topic link list

Below the banner, occupying the middle of the viewport, is a single column of five related-topic links.

- **Count and rhythm:** five links, each centred horizontally, spaced at strikingly even vertical intervals. On a desktop viewport the rows sit at regular steps of roughly one hundred and forty pixels from centre to centre, beginning well below the banner and ending well above the footer, so the list feels like a ladder of evenly spaced rungs with dark slate showing between them. On a phone viewport the same five rows compress to steps of roughly one hundred and thirty pixels. Reproduce the evenness: identical row heights, identical gaps, no grouping, no subheadings.
- **Content:** short fictional topic phrases, for example: "Harbor lighting guides", "Marina mooring fees compared", "Tide tables for the south quay", "Boat storage near the harbour", and "Sailing lessons for beginners". Each phrase is a single link to a fictional destination such as `https://marlowequay.example/topics/harbor-lighting`. The phrases are plain topic labels, not sentences, with no descriptions, dates, or prices beneath them.
- **Appearance:** white, bold-leaning sans-serif text, centred, no underline at rest, no bullet, number, card, border, background panel, or chevron. Each row is text on flat dark slate and nothing else. The clickable area may be the text itself; do not draw a visible box around it.
- **Behaviour:** following a link leaves the page. No hover colour change, underline animation, background fill, or movement for these links is recorded, so the safest faithful build gives them no hover effect beyond the browser's own pointer cursor and a visible keyboard focus outline. Do not add a slide, fade, or stagger when the list first appears; it is simply there.
- **Order:** the list order is fixed as written. There is no sorting, filtering, searching, or "show more" control.

## §5 Footer links

Near the bottom of the composition, set toward the right of centre, are two small footer links.

- **Content:** two short fictional labels, for example "Terms" and "Privacy", linking to `https://marlowequay.example/terms` and `https://marlowequay.example/privacy`. Keep the labels to one word each.
- **Placement:** on desktop the pair sits in the lower portion of the viewport, right of the centre line, with the second link close beneath or beside the first in the same right-of-centre zone; on a phone they sit in the same relative zone, nearer the right edge. They are not centred, not spread to opposite corners, and not attached to a footer bar — there is no footer background, border, or rule. They float on the same dark slate as everything else.
- **Appearance:** small white regular-weight text, no underline at rest, no icons. They should read as legal small print, the quietest text on the page.
- **Behaviour:** plain links. No hover effect is recorded; keep them still, with only the pointer cursor and keyboard focus outline as feedback.

## §6 Overall layout and spacing

- The page is one viewport tall at both observed sizes. Nothing requires scrolling: banner at the top, five link rows through the middle, footer links low and right of centre, and dark slate filling every remaining pixel.
- The horizontal composition is centred except for the footer links. Banner text, and each of the five topic links, sit on the centre line of the viewport.
- Vertical rhythm is dominated by the even spacing of the link rows. The gap between the banner and the first link is larger than the gaps between links, and the gap between the last link and the footer zone is larger still, so the list reads as one block suspended in the middle of the page.
- There are no columns, sidebars, grids of cards, or split sections. A single centred column plus the offset footer pair is the entire layout system.
- Margins: the page background runs to every edge. No inset frame, border, or rounded page container exists. On a phone, the banner text and link phrases must fit within the width with a small margin to spare; allow the banner line to wrap to two centred lines rather than shrinking it, and let the banner grow taller to fit.
- The emptiness is deliberate. Do not fill the dark space with decoration, watermarks, gradients, or additional copy to make the page feel finished.

## §7 States and interaction summary

- **Arrival:** entry forwards immediately; notice appears complete, with no entrance animation recorded for any element.
- **Banner hover:** padding grows and shrinks smoothly as specified in §3 and §8A. This is the only animated state on the page.
- **Link hover:** no recorded change for topic or footer links. Pointer cursor only.
- **Keyboard:** tab order follows reading order — banner link first, then the five topic links top to bottom, then the two footer links. Focus outlines must be visible against both the lime and the dark slate.
- **Activation:** every link navigates away to its fictional destination. There are no in-page actions, toggles, accordions, menus, dialogs, or form submissions.
- **Loading and error states:** none are designed. There is no spinner, skeleton, empty-state message, or error panel in this specification.

## §8A Motion Table

Evidence priority used here: rendered observation first, then measured style values, then script literals, then general impression. Anything not observed is marked "not recorded" and must not be invented.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Announcement banner, pointer enters | Vertical padding grows from about 0.5em to about 0.7em top and bottom; strip becomes taller | 400 ms | ease | Rendered at both desktop and phone sizes; padding-top and padding-bottom transitions observed starting together |
| 2 | Announcement banner, pointer leaves | Vertical padding returns from about 0.7em to about 0.5em; strip settles to resting height | 400 ms | ease | Rendered at both sizes; the return transition pair observed after the entry pair was interrupted |
| 3 | Page arrival / entry forward | Immediate forward to the notice view; no designed transition | not recorded | not recorded | Entry document forwards on load; no animation observed |
| 4 | Topic links, hover | No colour, underline, background, or movement change | not recorded | not recorded | Hovered during observation; no animation events produced |
| 5 | Footer links, hover | No change | not recorded | not recorded | Hovered during observation; no animation events produced |
| 6 | Scroll behaviour | Page fits one viewport; no scroll-driven effect | not recorded | not recorded | Page height equalled viewport height at both sizes |
| 7 | Entrance / reveal of banner, list, or footer | Elements are present immediately | not recorded | not recorded | No entrance animation observed at either size |
| 8 | Looping or ambient animation | None | not recorded | not recorded | No repeating animation observed |

Notes on the banner motion: the two padding transitions (top and bottom) run as a pair with identical timing, so the strip grows symmetrically and the text stays vertically centred throughout. Interrupting the hover mid-growth reverses smoothly from the current padding rather than snapping. No other property animates: not the background colour, not the text, not the width. Implement it as a transition on vertical padding only, 400 milliseconds, ease, triggered by hover on the banner strip. On touch devices there is no hover, so the banner simply rests at its normal height; do not simulate the growth on tap.

## Responsive

Two sizes were observed: a wide desktop viewport of 1440 by 900 and a narrow phone viewport of 390 by 844. The layout is the same single column at both.

- **Desktop (1440 × 900):** banner text on one centred line, its link centre roughly sixteen pixels from the top edge at rest; five topic-link rows centred, spaced about one hundred and forty-three pixels apart, running from roughly one hundred and fifty pixels to roughly seven hundred and twenty pixels down the viewport; footer links right of centre in the lower zone; total page height equal to the viewport height.
- **Phone (390 × 844):** banner text still centred, its link centre roughly thirty-three pixels from the top, consistent with the line wrapping or the strip sitting slightly taller; five topic-link rows centred, spaced about one hundred and thirty-three pixels apart, running from roughly one hundred and thirty-four to roughly six hundred and sixty-six pixels down; footer links toward the right edge in the lower zone; total page height equal to the viewport height.
- **Between and beyond these sizes:** not recorded. The faithful approach is fluid: keep the column centred, keep row spacing even, let the banner text wrap rather than shrink, and let the dark background fill whatever height remains. Do not introduce breakpoints that rearrange the page into columns or hide the footer links.
- **Touch:** targets are the link texts themselves; ensure each topic link's tappable height is generous, using the row spacing rather than visible boxes. No hover-dependent content exists, so nothing is lost on touch.

## What does not exist

The following were not observed and must not be added:

- No logo, wordmark, brand mark, or site name header.
- No navigation menu, hamburger control, breadcrumb, or tab bar.
- No headline, subheading, paragraph of body copy, or explanatory text beyond the banner line and the link labels.
- No search box, filter, sort control, or category chips.
- No form of any kind: no contact form, inquiry form, newsletter field, or offer field. The inquiry is a link, not a form.
- No price, valuation, auction panel, countdown, or deadline.
- No photography, illustration, icon, avatar, map, chart, or video.
- No cards, panels, borders, dividers, or background blocks behind the topic links.
- No footer bar, copyright line, address, phone number, or email address.
- No social-media links or share buttons.
- No cookie banner, consent dialog, or privacy overlay.
- No modal, popover, tooltip, accordion, carousel, or dropdown.
- No entrance animation, scroll reveal, parallax, or ambient looping motion.
- No second page, section, or scrollable content below the fold; the composition is one viewport.

## Build

Build a single static page (plus the trivial entry forward) with semantic structure:

- A header element for the banner containing one anchor; a main element containing an unordered list of five anchors for the topic links; a footer element containing two anchors. No other landmarks are needed.
- Style with plain CSS: dark slate page background, lime banner, white links, near-black banner text, one neutral sans-serif stack, centred text, even row spacing achieved with consistent row padding or margins, and the single padding transition on the banner (400 milliseconds, ease) with the hover state increasing vertical padding from about 0.5em to about 0.7em.
- Keep the banner text column centred with a maximum width near nine hundred and sixty pixels and a width near ninety-five percent.
- Use the fictional destinations given above, all on the `.example` address. Set the document title to the fictional address.
- No JavaScript is required for the notice view itself. The entry forward may be a few lines of script that navigate on load, or a server-level redirect if available; either satisfies the behaviour.
- Do not load external fonts, icon libraries, analytics, or media. The page should work fully offline once delivered.

## Verify

Check the finished build against this list:

1. Visiting the entry address forwards immediately to the notice view with no splash, spinner, or intermediate design.
2. The banner is flush with the top edge, full width, flat lime green, with one centred line of light-weight near-black text naming the fictional address and inviting an inquiry, and the whole line is one link.
3. Hovering the banner grows its vertical padding smoothly over 400 milliseconds with an ease curve, and leaving reverses it over 400 milliseconds; interrupting mid-way reverses from the current height without snapping.
4. Five topic links appear in one centred column at even vertical intervals, white and bold-leaning, with no boxes, bullets, descriptions, or hover effects.
5. Two small footer links sit right of centre in the lower zone, with no footer bar or copyright line.
6. At 1440 by 900 and at 390 by 844 the whole composition fits one viewport height with no scrolling, and the banner text wraps rather than shrinks on the narrow size.
7. No logo, menu, form, price, image, cookie banner, modal, or additional section exists anywhere on the page.
8. Every link destination uses the fictional `.example` address, tab order follows reading order, and focus outlines are visible on both the lime and the dark background.
9. No animation other than the banner padding transition occurs on load, hover, scroll, or idle.
