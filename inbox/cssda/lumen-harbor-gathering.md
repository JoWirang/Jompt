---
title: Lumen Harbor Gathering
sourceUrl: https://itripsummit.com/
siteType: Landing Page
author: tole
tags: conference, event, hero, sponsors, registration
---

# Lumen Harbor Gathering

## Role

You are a front-end builder recreating a single-page event landing experience from the specification below. Build only what is described here. The page is a quiet, image-led announcement for an annual owners-and-partners conference: a transparent header over a full-bleed photographic hero, one centred date-and-place statement, one agenda call to action, a short sponsor strip, a small award-badge block, and a minimal footer. There is no catalogue, no pricing grid, no speaker directory, and no long editorial body on this homepage. Restraint is the design. If a detail is not specified, choose the simplest treatment that keeps the hero dominant and the text centred, rather than inventing extra sections.

All names, organisations, dates, places, and copy in this specification are fictional placeholders for the rebuild. Use them as written. Do not substitute real organisations, real venues, real sponsor marks, or real photography. Every image is a labelled placeholder box with its intended aspect and subject described in text inside the box, so a reviewer can see exactly where artwork belongs without any external asset being required.

## Goal

Produce one responsive page that a visitor understands in under five seconds: what the gathering is, when it happens, where it happens, and where to tap next. The primary action is viewing the agenda. Secondary actions in the header lead to registration, lodging, the agenda, and sponsor enquiries. The sponsor strip and award badge provide social proof without competing with the hero. The page should feel like a printed invitation placed over a dusk harbour photograph: white lettering, generous empty space, one wide wordmark image, and almost nothing else above the fold.

Success looks like this: at desktop width the header sits transparently over the hero image with the wordmark on the left and four uppercase links on the right; the hero fills at least the first screen; the eyebrow line, wordmark artwork, date, venue line, and agenda button form one centred vertical stack; scrolling reveals only the sponsor block, the badge block, and the footer. At phone width the same stack remains centred and legible, the header wordmark shrinks, and a dedicated portrait hero image replaces the landscape one.

## Rules

- Use only the fictional brand, event name, venue, dates, and copy given in this specification. Invent no additional real-world names.
- Contact details, if shown at all, use the reserved placeholder domain only, for example hello@lumenharbor.example. Internal links may point to in-page anchors such as #agenda, #register, #lodging, and #sponsors.
- Media are labelled placeholder boxes. Do not hotlink photographs, logos, badges, or background images from anywhere. Each placeholder states its role and aspect ratio in visible text.
- Colour values given as hex in section 1 are measured values and are the only hex values to use. Every other colour is described in words or as a translucent white or black overlay.
- Type is described by character only. Choose freely licensed or system typefaces that match the character notes; do not chase a proprietary face.
- Never add a cookie notice, consent banner, consent dialog, or any similar overlay. None is part of this design.
- Motion timings in section 8A are measured. Use those durations and easings exactly where stated. Where a row says not recorded, do not invent a duration; either omit that motion or keep it effectively instant.
- Keep the page to the sections listed. Do not add testimonials, countdown timers, ticket tiers, maps, forms, galleries, or frequently-asked-question blocks, because none of those belong to this homepage.
- Text stays centred in the hero and sponsor areas. Left-aligned body copy does not appear on this page.
- The header must remain transparent over the hero. Do not give it a filled bar, shadow, or border in its resting state.

# Replica Specification

## §1 Palette and type

Measured palette, kept deliberately tiny:

- Pure white #ffffff for primary hero lettering, header links, the agenda button label, and sponsor headings.
- Pure black #000000 for the mobile menu panel background and as the base of translucent dark overlays.
- Translucent white at roughly seventy percent opacity for secondary hero lines: the eyebrow above the wordmark and the venue line below the date. This softens those lines against the photograph without introducing a second hue.
- Translucent black at roughly forty percent opacity, blended in a darkening mode, for the agenda button hover state.
- The hero photograph itself supplies all remaining colour. In the placeholder, describe it as a deep blue-teal dusk scene with warm points of light, darkest at the edges, so white lettering stays readable in the centre. Do not add accent-coloured buttons, rules, icons, or highlights elsewhere; the absence of an accent colour is part of the look.

Type character:

- Eyebrow and date lines use a narrow, hand-finished grotesque character: tall letterforms, slightly irregular terminals, regular weight, sentence case for the eyebrow as written in uppercase copy, centred, around 30px on desktop. The effect is closer to painted signage than to corporate sans.
- The venue line uses a clean humanist sans, regular weight, uppercase, centred, around 26px on desktop, in translucent white.
- Header links use the same clean humanist sans character at about 18px, white, with a tight line height of one. They read as plain uppercase labels, not as buttons.
- The agenda button label uses a geometric-humanist sans character, uppercase, white, about 20px, centred inside its painted panel.
- Sponsor headings are small uppercase sans labels, white on the page background treatment described below, centred.
- Footer copy is small sans text, centred or left within its row, quiet against the background.

Sizing rhythm: hero eyebrow and date share the 30px step; the venue steps down to 26px; the button label steps down again to 20px; header links sit at 18px. Nothing on the page is set in large display type as live text, because the largest lettering is part of the wordmark artwork placeholder. Preserve that relationship. Do not replace the wordmark artwork with a giant live-text headline.

Corner treatment is nearly square. The agenda button panel has a 2px radius. Placeholder boxes may use the same 2px radius or square corners. Avoid pill buttons, large rounded cards, and soft shadows throughout.

## §2 Header

The header is a single row, 80px tall, transparent, laid over the top of the hero image. Content is vertically centred within that row. There is no bottom border, no background fill, and no shadow in the resting state.

On the left sits the event wordmark placeholder: a wide, short labelled box, about 350px wide on desktop, left aligned, vertically centred, with the text "Wordmark artwork placeholder — wide horizontal lockup" inside it. The artwork it stands for is a horizontal lockup, roughly seven times wider than tall, in white so it reads over the photograph. Keep clear space around it; it should not touch the viewport edge, sitting inside the same page padding as the rest of the row.

On the right, right-aligned, are four uppercase text links in one line: Register, Lodging, Agenda, and Become a Sponsor. Each is plain white 18px text with comfortable horizontal spacing between items. They are not enclosed in buttons and carry no icons, underlines, or dividers in the resting state. On hover, a link fades in opacity; the measured timing for that fade is recorded in section 8A. Keep the hover subtle: a partial fade toward translucent white, never a colour change.

There is no search icon, cart icon, language switcher, or secondary utility row in the visible header. Do not add one.

At narrower widths the wordmark placeholder shrinks in steps: about 300px and centred at tablet widths, then about 200px, left aligned again with extra top and left padding, at phone widths. The link list gives way to a mobile menu control whose glyph is white and about 32px. When opened, the mobile menu panel is pure black #000000 with white link text. The open and close timing of that panel was not recorded; see section 8A. The header row itself stays transparent over the hero in every state except the opened black menu panel.

## §3 Hero

The hero is the page. It is a full-bleed section with a cover-sized background image, no repeat, centred, with a minimum height of 900px on desktop and a height that can stretch to fill its container. At an intermediate width the minimum height steps down to 760px. At phone width a different, portrait-oriented background image is used and the minimum height returns to 900px, so the phone hero is tall and the centred stack has room to breathe.

In the rebuild, the background is one large labelled placeholder area filling the whole section, captioned "Hero background placeholder — dusk harbour photograph, landscape on desktop, portrait on phone, darkest at edges". The caption should be small and unobtrusive, placed so it does not fight the centred stack, for example in a lower corner at low opacity. The placeholder fill should be a deep blue-teal gradient in words: near-black blue at the corners, slightly lighter teal-blue toward the centre, with a hint of warm light. That gradient is a stand-in for photography, not a brand gradient to be reused elsewhere.

Inside the hero, one centred column, maximum width about 960px for the eyebrow line, with automatic side margins. From top to bottom:

1. Eyebrow line, centred, translucent white, about 30px, narrow grotesque character: "ANNUAL OWNERS AND PARTNERS CONFERENCE". It sits well below the header, with generous space above it, so the top third of the hero is mostly photograph.
2. Wordmark artwork placeholder, centred, wide and short, captioned "Event wordmark artwork placeholder — large glowing lettering". This is the visual centre of the page. It should be substantially wider than the date line below it and clearly the largest element in the stack. Because the lettering lives in artwork, keep live text out of this box apart from its caption.
3. Date line, centred, pure white #ffffff, about 30px, same narrow character as the eyebrow, with a small top margin and padding separating it from the artwork: "MARCH 14 AND 15, 2027". Keep the fictional date exactly as written here and do not add a year range, weekday, or time.
4. Venue line, centred, translucent white, uppercase, about 26px, regular weight: "HARBORLIGHT RESORT | PORT AURELIA". The separator is a spaced vertical bar. This line appears in two responsive variants in the original layout, one hidden on phones; in the rebuild a single line that wraps gracefully is acceptable, provided it stays centred and never collides with the button.
5. Agenda button, centred, described in section 4.

Vertical rhythm matters more than exact pixel positions. The stack should sit slightly above the optical centre of the hero, leaving a larger expanse of photograph below the button than above the eyebrow. Do not stretch the stack to fill the hero, do not add scroll indicators, arrows, or a secondary button, and do not place any text in the hero corners.

A duplicate large heading exists in the underlying layout but is hidden at smaller widths and rendered transparent where present; it contributes nothing visible. Do not recreate a hidden or transparent headline. The visible hierarchy is eyebrow, artwork, date, venue, button, in that order, once each.

## §4 Agenda button

The single call to action is a centred panel, 245px wide, with 24px of top padding and 14px of bottom padding, a 2px corner radius, and overflow hidden. Its background is a painted panel image shown at contain size, no repeat, centred. In the rebuild that background is a labelled placeholder fill captioned within the specification only; on the page the panel should read as a textured, light-catching plaque behind white uppercase text. A deep teal-blue fill with a subtle lighter centre is an acceptable stand-in, described in words rather than new hex values.

The label is "SEE AGENDA", uppercase, white #ffffff, about 20px, centred. The whole panel is the link, pointing to #agenda. It has no border, no arrow glyph, no icon, and no secondary line.

On hover, the panel darkens: a translucent black overlay at about forty percent opacity is blended over the background in a darkening mode, while the label stays white and unmoved. The measured transition for that darkening is 300ms with an ease timing and no delay, covering background colour and background size. On entry into view, the panel fades in from transparent to fully opaque over a measured 1000ms; see section 8A for the exact easing notes. That fade happens once. It does not loop, slide, scale, or bounce.

Keyboard focus should be visible. Because the resting design has no outline, add a clear white outline offset from the panel on focus-visible only, so mouse users see the original quiet design and keyboard users still get a locator.

## §5 Sponsor strip

Below the hero, a short centred sponsor section. It contains three elements in a centred row or stacked centred column depending on width: a small uppercase heading "SPONSORED BY", one square sponsor logo placeholder, and a text link "VIEW ALL SPONSORS" pointing to #sponsors.

The logo placeholder is square, captioned "Sponsor logo placeholder — square mark". In the original proportions the source mark is square, displayed far smaller than its source size; in the rebuild display it at a modest size, roughly 160 to 220px square on desktop, centred, with generous white or dark space around it depending on the section background. Keep the section background plain and quiet so the mark carries the area. Do not build a logo wall, carousel, marquee, or grid of many sponsors; one mark plus the view-all link is the whole statement.

The heading and link are small uppercase sans labels, centred. The link is plain text, not a button. Its hover treatment follows the same opacity fade family as the header links, with timing as recorded in section 8A. There is no sponsor description, tier label, or call to action beyond the view-all link.

Spacing: give this section clear separation from the hero above and the badge block below, so it reads as a footnote to the invitation rather than a second hero. If the section background is light, switch heading and link text to a near-black described in words; if dark, keep white #ffffff. Either is acceptable provided contrast is strong and no new accent colour appears. State the choice in a code comment.

## §6 Award badge block

A small centred block containing one square badge placeholder, 120px by 120px, captioned "Award badge placeholder — site-of-the-week style rosette", with a short line of text beside or beneath it reading "Awarded by Harbor Design Awards · Site of the Week" and a smaller line "harbordesignawards.example" as a link. The badge does not shrink awkwardly: it keeps its 120px size, does not flex-shrink, and its height adjusts automatically to the square aspect.

This block is deliberately minor. It sits below the sponsor strip, centred, with modest padding. Do not enlarge the badge, animate it, add stars, laurel graphics beyond the placeholder caption, or turn it into a testimonial. The accompanying text is small sans, quiet, and links as one unit. A second, visually hidden or duplicated badge link exists in the underlying layout for assistive and metadata purposes; in the rebuild, one visible badge link with a clear accessible name is enough.

## §7 Footer

The footer is a single quiet row. Its only visible copy is a copyright line in small sans text: "COPYRIGHT © 2012 - 2027 LUMEN HARBOR GATHERING". Keep the fictional years and name exactly as written. There are no footer columns, no social icons, no newsletter field, no address block, and no secondary navigation in the visible footer. Do not add any.

The footer background is plain, continuing the page background treatment chosen for the sponsor and badge sections, with enough padding that the line does not crowd the badge block. Alignment may be centred or left within the page padding; centred matches the rest of the page and is preferred. The line should remain on one line at desktop width and may wrap to two centred lines on a narrow phone.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals, then impression. Live manual browsing was not available for this specification, so anything not captured or measured is marked not recorded rather than described from memory. No consent or loader artefacts were observed, and none are included in the counts below. The capture recorded, on desktop, five genuine started animations or transitions across seven raw events including cancellations, and on mobile three genuine started animations or transitions across four raw events including one cancellation. No click targets and no gate controls were recorded on either viewport; hover targets were the header wordmark, header links, hero artwork, agenda panel, and sponsor elements.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scroll into view / page load | Agenda button panel | Fade from transparent to fully opaque, fill both, one iteration, no transform | 1000ms | Linear at effect level with ease-in-out on the final keyframe | Rendered capture on desktop and mobile; sampled opacity rose from about 0.33 to 1 |
| Hover | Agenda button panel | Background darkens with a translucent black overlay, blend darkening | 300ms | ease | Rendered capture on mobile, twice; measured stylesheet transition on background colour and size, 300ms, ease, 0ms delay |
| Hover | Header and text links | Opacity fades partway toward translucent white, sampled minimum about 0.7 | 400ms | ease-in-out | Rendered capture on desktop, four link transitions |
| Resize / sticky state change | Header wordmark | Width transitions between its size steps | 300ms | ease | Measured stylesheet transition on width, 300ms, ease, 0ms delay; not separately rendered |
| Hover | Generic buttons and form controls in shared styles | Background and shadow shifts | 300ms | Not recorded per element | Measured shared stylesheet values only; no such control is visible on this homepage, so do not add motion for it |
| Tap | Mobile menu control | Black menu panel opens or closes | Not recorded | Not recorded | Panel styling measured; opening motion not captured |
| Load | Hero background, eyebrow, date, venue | Any entrance movement | Not recorded | Not recorded | No rendered event and no page-specific measured rule; keep static |
| Scroll | Sponsor strip and badge block | Any reveal movement | Not recorded | Not recorded | No rendered event recorded for these elements |
| Idle / loop | Any element | Looping, pulsing, or ambient motion | Not recorded | Not recorded | No infinite animation was rendered; shared library keyframes exist but are unused here |

Implementation notes: the agenda fade is the only entrance animation to build. Start the panel transparent only when scripting is available, so no-script visitors still see the button. Respect reduced-motion preferences by showing the panel fully opaque immediately and removing the hover transitions. Do not add parallax to the hero background, Ken Burns scaling, marquee sponsors, or scroll-triggered reveals for the headings, because none was recorded.

## Responsive

Measured breakpoints in the page styles cluster at 980px, 767px, and 479px, with additional shared-library breakpoints that do not change this layout. Design to those three steps.

Above 980px: header row 80px, wordmark placeholder about 350px left, four links right on one line, hero minimum height 900px with the landscape background, eyebrow and date at 30px, venue at 26px, agenda panel 245px wide. The centred stack maximum width is about 960px.

Between 768px and 980px: hero minimum height steps down to 760px. The wordmark placeholder shrinks to about 300px and centres. Header links may tighten their spacing; if they cannot fit beside the wordmark, move to the mobile menu control rather than wrapping links onto two lines. Hero text sizes hold at 30px and 26px; the eyebrow container narrows to about ninety percent width.

At and below 767px: the portrait hero background replaces the landscape one and hero minimum height returns to 900px. The wordmark placeholder is about 200px, left aligned, with about 20px top and left padding. The mobile menu control appears, white, about 32px glyph. The duplicated venue variant is hidden; show one venue line. The agenda panel stays 245px wide and centred, which fits a 390px viewport with margin to spare. Sponsor heading, square mark, and view-all link stack centred. The badge stays 120px square.

At and below 479px: keep the same structure. Allow the eyebrow and venue lines to wrap to two centred lines rather than shrinking below legibility. Keep the date on one line if possible. Footer copy may wrap to two lines. Do not introduce horizontal scrolling at any width; the 245px button and 200px wordmark are the widest fixed elements and both fit a 320px viewport.

Honest limits: rendered evidence covers a 1440 by 900 desktop viewport and a 390 by 844 phone viewport. Intermediate widths are inferred from measured stylesheet breakpoints, not separately rendered. Subpages for registration, lodging, agenda, and sponsors were not part of this homepage specification and their layouts are not described here.

## What does not exist

- No countdown timer is visible on the homepage, despite shared countdown assets being present in the page payload. Do not add one.
- No registration form, ticket pricing, or payment element on the homepage. Registration is a header link only.
- No speaker list, session schedule, agenda table, map, directions, or lodging details on the homepage. Those live behind header links and are out of scope.
- No testimonial, quote, statistics band, photo gallery, video, or social feed.
- No search box, cart, account menu, or language switcher in the header.
- No accent-coloured buttons, icon set, illustrated characters, or decorative shapes beyond the hero photograph and wordmark artwork placeholders.
- No cookie or consent overlay of any kind.
- No looping or ambient animation, parallax, or scroll-jacking.
- No footer navigation, social icons, or newsletter signup.

## Build

Build a single static page with semantic landmarks: header, main, and footer. Use one h1 for the eyebrow line or, preferably, mark the wordmark artwork placeholder with an accessible name and use the eyebrow as the h1 text, keeping the visual order unchanged. Date and venue are paragraphs styled as display lines, not headings, so the outline stays honest. The agenda panel is a single anchor. Sponsor and badge blocks are sections with small headings.

Structure the hero as a section with the background placeholder as an absolutely positioned layer and the centred stack in normal flow above it. Give the section the measured minimum heights per breakpoint. Keep the header positioned over the hero, transparent, with the wordmark and navigation in a flex row, space between, vertically centred.

Placeholder boxes should be visibly labelled, with a dashed or fine outline and centred caption text at small size, on a fill that approximates the intended artwork: deep blue-teal for the hero, white lettering area for wordmarks, neutral light grey in words for the sponsor mark and badge. Captions must not be mistaken for final copy; prefix each with its role, as in the section descriptions.

Implement motion exactly as section 8A: one 1000ms fade for the agenda panel on entry, 300ms ease darkening on its hover, 400ms ease-in-out opacity fade on text links, and a 300ms ease width transition on the header wordmark. Gate the initial transparent state behind a scripting-available class and honour reduced-motion preferences. No other animation.

Keep dependencies at zero. System font stacks matching the character notes are sufficient. The page must work opened as a local file, with no network requests, no external images, and no external fonts.

## Verify

- Header: transparent, 80px row, wordmark placeholder left at about 350px on desktop, four uppercase links right, no icons or search.
- Hero: full-bleed background placeholder, minimum height 900px desktop, 760px intermediate, 900px phone with portrait treatment; centred stack in the order eyebrow, wordmark artwork, date, venue, agenda button.
- Copy: eyebrow, date, venue, button label, sponsor heading, view-all link, badge line, and footer line match this specification character for character, including the fictional date and venue.
- Colour: only #ffffff and #000000 appear as hex values; secondary lines are translucent white, hover darkening is translucent black, and no accent colour has crept in.
- Button: 245px wide, 24px top and 14px bottom padding, 2px radius, label 20px uppercase white, hover darkens over 300ms ease, entry fade runs once over 1000ms.
- Links: hover opacity fade runs 400ms ease-in-out; focus-visible outline is clear on every interactive element.
- Sponsor strip: one square mark placeholder, heading, and view-all link only; no logo wall.
- Badge: 120px square, does not shrink, with its two text lines.
- Footer: one copyright line only.
- Responsive: check 1440, 980, 767, 479, 390, and 320px widths for centred alignment, no horizontal scroll, wordmark size steps, and the black mobile menu panel.
- Motion: with reduced motion enabled, the agenda panel is visible immediately and transitions are removed; with scripting disabled, all content is visible.
- Absences: confirm no countdown, form, pricing, speaker list, gallery, consent overlay, or footer navigation was added.
- Contact and link hygiene: any email uses the .example placeholder domain, and internal links use in-page anchors.
