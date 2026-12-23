---
title: Fernburrow Hosting — A Rhyming Welcome
sourceUrl: https://www.hostwithclark.com/
siteType: Tech & SaaS
author: tole
tags: hosting, illustration, poem, collage, minimal
---

# Fernburrow Hosting — A Rhyming Welcome

## Role

You are a front-end developer building a single, self-contained marketing homepage for a small managed website-hosting service. The page sells personality before it sells plans: one full-height illustrated hero, one long centred rhyming poem that explains the service in couplets, and a quiet credits footer. There is no pricing table, no feature grid, no testimonial carousel and no signup form on this page. Restraint is the design. If you add conventional SaaS sections, you have built the wrong page.

## Goal

Recreate the structure, proportions, typography, colour discipline and motion character described below, using entirely fictional branding and copy supplied in this specification. A visitor should understand within one screen that this is a friendly, expert-handled hosting service with a storybook mascot, then be invited to keep scrolling through a poem rather than through product claims. Navigation leads away to separate pages (About, Packages, Questions, Contact, Terms); those destination pages are out of scope and must exist only as links.

## Rules

- Use only the fictional brand, people, places and copy given here. Do not import real names, logos, illustrations, photographs or text from any existing site.
- Every image is a labelled placeholder box that states what illustration belongs there, its aspect ratio and its placement. Do not hotlink stock imagery and do not generate a substitute logo that pretends to be final artwork.
- Colour is limited to the measured palette in §1. The illustrations themselves may be full-colour collage, but the interface around them stays white, black and one deep green.
- No cookie or consent banner, no chat widget, no newsletter modal, no exit-intent overlay and no autoplaying media of any kind.
- Links that leave the page use fictional `.example` destinations or plain relative paths such as `/packages`. Never link to a real billing portal.
- Motion must respect `prefers-reduced-motion`: with reduced motion requested, the hero is static, the poem is simply readable, and menu state changes are instant.
- The page must remain fully readable with JavaScript disabled, except that the mobile menu may then be shown expanded rather than hidden. Content must never depend on an animation completing in order to become visible in the no-script case.
- Keep the document to one `h1`. The poem is body text, not a stack of headings.

# Replica Specification

## §1 Palette and type

### Palette (measured, homepage only)

Use at most these seven interface colours. They were measured from the homepage's own stylesheet; where the source expressed a colour as an `rgba()` triplet, the hex below is the exact arithmetic equivalent of that triplet.

| Role | Value | Where it appears |
| --- | --- | --- |
| Page background | `#ffffff` | The whole page; also the translucent mobile-menu wash at 85% opacity |
| Primary text | `#000000` | Headline, poem, menu labels, credits |
| Brand green | `#0d7823` | Current-page menu item, text-selection background, small accent details |
| Soft ink | `#333333` | Secondary text and hairline-adjacent details |
| Mid grey | `#909090` | De-emphasised labels |
| Pale grey | `#bcbcbc` | Borders and quiet dividers |
| Placeholder grey | `#a1a1aa` | Form placeholder text, if a form ever appears elsewhere |

Text selection is inverted against the brand green with white selected text. Shadows, where they exist at all, are soft neutral black at roughly 25% opacity with a wide blur; there are no coloured glows, gradients or glass panels in the interface. The collage illustrations carry all of the page's colour energy — torn-paper greens, warm skin tones, sky washes — and the chrome deliberately refuses to compete with them.

### Type

Two type voices, described by character rather than by name:

1. **Display serif** — a light, elegant, slightly old-style serif with delicate bracketed serifs and a calm, bookish rhythm. Used for the `h1`, all menu labels (desktop and mobile) and the expanded sub-menu items. It should feel like the title page of a children's book, not like a corporate headline face. Line-height is tight, about 1.1.
2. **Text sans** — a warm humanist sans-serif, regular weight, with an italic companion. Used for the poem, credits and small interface text. Line-height is about 1.25 in the poem and 1.3 in the credits.

The root font size is fluid: on small screens it scales with viewport width (about 2.667vw, with a landscape-phone adjustment near 1.25vw), and from the 768px breakpoint upward it becomes the smaller of about 0.694vw and 10px, so `rem` values below behave like a gently scaling 10px-based system on desktop. Side padding is a constant 2rem token used by the headline, menus and poem.

Measured sizes to reproduce:

- `h1`: 2.8rem on mobile, 3.8rem from 768px, line-height 1.1, serif.
- Menu labels: 2.8rem mobile, 3.8rem desktop, line-height 1.1, serif. Sub-menu items: 2.4rem mobile, 3rem desktop.
- Poem: 1.7rem on mobile, 2rem on desktop, line-height 1.25, sans, centred.
- Credits: 1.2rem, line-height 1.3, sans, centred, inside a 40rem maximum measure.
- Mobile menu button label: 1.6rem, line-height 1.

There is no uppercase eyebrow text, no letter-spaced micro-label system and no bold display weight anywhere on the page. Emphasis comes from scale, whitespace and the green current-item colour.

### Shape language

Corners are essentially square. The only fully rounded shapes in the wider system are pill buttons (9999px radius) and circular badges (50% radius); neither appears as a prominent element on this homepage. Do not round the illustration placeholders, do not add card borders, and do not introduce drop-shadow cards. The layout is flat paper.

## §2 Desktop header and menu (768px and wider)

On desktop there is no conventional top bar. Instead, three elements float over the hero:

- **Centred wordmark.** A collage-style wordmark placeholder, 21.5rem wide by 6.115rem tall (aspect ratio about 3.52), centred horizontally and sitting 2rem from the top of the viewport. It is a link to the home page. Label the placeholder: "Placeholder: torn-paper collage wordmark reading Fernburrow, wide 3.52:1". Its text alternative is the brand name.
- **Headline block, top-left.** The `h1` is positioned absolutely at the top-left, inset by the 2rem side padding, in a 50rem-wide column, left-aligned, transform-origin at its top-left corner (this matters for the scroll shrink in §8A).
- **Menu column, top-right.** A fixed menu, 32rem wide, anchored to the right edge with 2rem padding, transform-origin top-left. On this homepage its logo slot is present in the layout but fully transparent and non-interactive, because the centred wordmark already does that job; the menu list itself starts at the top with no extra top margin on the home page.

The menu is a plain vertical list in the display serif: About, Packages, Questions, Contact, and a Terms item that expands in place. Each link reserves 3rem of right padding at rest. On hover, the link slides so that the 3rem space moves to its left side, and a small illustrated marker — a 2.8rem square placeholder, "Placeholder: small collage arrow or paw marker" — fades in at the left, vertically centred. The current-page item is permanently in the slid position, coloured brand green `#0d7823`, with its marker visible in a filled variant. This hover slide is the page's signature micro-interaction; keep it.

The Terms item is a button, not a link, with `aria-expanded` and `aria-controls`. Expanding it reveals two sub-items, Terms of Service and Privacy Policy, indented by the same 3rem token, in the smaller serif size. Only one expander exists in this menu, so no accordion exclusivity logic is needed beyond toggling this one panel and updating its ARIA state.

## §3 Mobile header and menu (below 768px)

Below 768px the desktop furniture disappears and a fixed mobile header takes over:

- The header is full-width, fixed to the top, with the collage wordmark placeholder centred (12rem wide, 3.4rem tall, inside 1.6rem padding) and a text menu button pinned to the right edge, vertically centred. The button label reads "Menu" when closed and "Close" when open; the two labels swap instantly, with no icon morph. The button is rotated 45 degrees as a whole in the source layout — reproduce the label swap and placement, and only reproduce the rotation if it does not harm legibility in your build; the label must remain readable and tappable.
- When the page is scrolled and the browser chrome resizes, the header can minimise by translating up by its full height; it returns when the scroll position is back at the top. This is a transform transition, specified in §8A.
- Opening the menu locks body scrolling and shows a full-height, full-width overlay: white at 85% opacity with a 1rem backdrop blur, content pushed to the bottom, 2rem padding. The same five serif items appear at 2.8rem, with the same hover/focus slide-and-marker behaviour where pointer hover exists, and the same expandable Terms sub-list at 2.4rem.
- The overlay is a menu, not a page: choosing a link closes it and navigates; the Close label returns to Menu.

Focus management: when the overlay opens, focus moves to the first menu item or stays on the toggle with a clear visible focus ring; when it closes, focus returns to the toggle. Escape closes the overlay. These behaviours are required even though they are not visible in a static capture.

## §4 Hero

The hero occupies the full viewport height (100vh) and the full viewport width, with 10rem of top padding on mobile. It contains exactly three things: the headline, the wordmark/menu furniture from §2 or §3, and one large illustration. There is no sub-headline, no call-to-action button, no pricing teaser and no scroll indicator.

Headline copy, fictional and final:

> Hop into hassle-free managed hosting.

On mobile the headline is centred with 1rem vertical and 2rem horizontal padding, above the illustration. The mobile illustration placeholder fills the remaining height, with 1rem side padding, image contained and centred, aspect ratio about 0.92 (taller than wide). Label it: "Placeholder: full-height collage illustration, a long-eared rabbit hero in a cape standing over a small city of rooftops and server towers, portrait 0.92:1".

On desktop the hero aligns its content to the bottom centre. The desktop illustration placeholder is 110rem wide, full hero height, sitting behind the headline and menu (negative stacking), image contained, anchored to the bottom centre, aspect ratio about 1.07. Label it: "Placeholder: wide collage illustration, rabbit hero leaping across a paper-cut cityscape with gardens, chimneys and cable lines, 1.07:1". The headline and menu float over its upper corners, and the centred wordmark floats over its top centre. The composition should feel like a picture-book cover with the title and contents printed over the artwork.

The hero container itself does not capture pointer events except on the headline and menu, so the illustration never blocks text selection or menu interaction.

## §5 The poem

Below the hero, the entire pitch is a centred rhyming poem in the text sans. Two renderings of the same poem exist: a desktop rendering with two lines per couplet, and a mobile rendering with each line broken into two shorter lines (four short lines per couplet). Only one rendering is visible at a time, switched at the 768px breakpoint. Both must contain identical words; only the line breaks differ. Screen readers should encounter the poem once — hide the inactive rendering from assistive technology as well as visually.

Desktop poem layout: 2rem type, line-height 1.25, 14rem of top padding, 2rem bottom padding, each couplet paragraph separated by 4rem vertical margins, the final couplet followed by 10rem of bottom margin. Mobile poem layout: 1.7rem type, 4rem padding on all sides (2rem horizontally via the side-padding token), couplet paragraphs separated by 3rem.

Two small illustrations interrupt the poem at fixed points:

1. After the second couplet: a slow-animal placeholder, centred, maximum height 14rem on desktop and 7rem on mobile, with very generous vertical margins (12rem on desktop, 6rem on mobile). Label: "Placeholder: small collage tortoise ambling across the page, landscape".
2. After the sixth couplet: a hero-emblem placeholder with the same sizing and margins. Label: "Placeholder: small collage shield emblem with long ears, portrait".

After the final couplet, the collage wordmark placeholder appears again, centred, 12rem by 3.4rem on mobile and 21.5rem by 6.115rem on desktop, with 2rem margins above and below. It is a sign-off, like a signature under a letter.

Poem copy, fictional and final. Desktop line breaks shown; on mobile, break each line near its middle as described above:

> In a world where websites should sparkle and sing,
> Does your slow little homepage do no such thing?
>
> When pages are neglected and loading is late,
> Like a tortoise in slippers, ambling to the gate.
>
> [tortoise placeholder]
>
> When builders and hosts start a blame-passing song,
> Each pointing and crying, "The fault isn't mine, it's long gone!"
>
> When invoices puzzle and settings look wrong,
> And patches sit waiting, unpatched for too long.
>
> And when trouble arrives and support will not stay,
> It is keyboards and chaos, and help far away.
>
> Feeling small in the wires, unsure where to start,
> Wanting answers and guidance, a map and a chart?
>
> [emblem placeholder]
>
> By day I'm a coder; by night, ears held high,
> A rabbit in a cape, keeping watch on the sky.
>
> For speed I am famous — I only know fast,
> Your orphaned old website is safe now at last.
>
> Alert and attentive, I guard while you sleep,
> To update, to protect, and your visitors keep.
>
> So choose a plan kindly, or write — I won't bark —
> Your bunny, your coder, your friend in the dark,

Note the trailing comma on the final line: the poem deliberately ends mid-sentence and the wordmark sign-off completes it. Keep that punctuation.

The poem section does not capture pointer events on its container; text remains selectable. There are no links inside the poem. "Choose a plan" is a phrase, not a button — the Packages menu item is the route to plans.

## §6 Credits footer

The footer is a centred credits block, not a sitemap. Vertical padding is 4rem on mobile and 8rem on desktop. It contains:

- A cityscape placeholder, centred, 25rem wide on mobile and 45rem on desktop, aspect ratio about 1.92. Label: "Placeholder: wide collage cityscape at dusk, rooftops, gardens and a small moon, 1.92:1".
- Below it, centred credits text in 1.2rem sans, line-height 1.3, maximum measure 40rem, paragraphs separated by 1rem top margins:
  - Line one, with 1.5 line-height: "Fernburrow Hosting Pty Ltd © 2026" then "Site by Paper Lantern Studio" then "Illustrations by June Alvarez" then "Hosted with Fernburrow", each on its own line. The studio, illustrator and brand names are links to `https://studio.fernburrow.example/`, `https://illustrator.fernburrow.example/` and `/` respectively.
  - Line two: "Born in Bramble Bay," then "Serving Bramble Bay, Northhaven," then "Port Ellery and the Green Isles." All place names are fictional.
  - Line three: a single "Manage Billing" link to `https://billing.fernburrow.example/`.

Credit links carry a 1px underline that sits under the text at rest and retracts to zero width on hover, anchored so it shrinks toward the right; the timing is in §8A. There is no social icon row, no address block, no phone number and no secondary navigation in the footer.

## §7 States and edge cases

- **Page entrance.** The page content wrapper starts at opacity 0 in the stylesheet and is faded in by script on load (timing in §8A). Implement this so that no-script visitors still see content: apply the hidden starting state from script, or override it when scripting is unavailable. A permanently blank page is a failure.
- **Current page.** On this homepage, no menu item is the current page, so none is green at rest. The green current-item style must still exist for reuse on other pages.
- **Expanded Terms.** The sub-list container starts at height 0 with hidden overflow; expanding animates height and opacity together. `aria-expanded` flips between false and true, and the panel is labelled by its button.
- **Menu open (mobile).** Body scrolling is locked, the toggle label reads Close, and the overlay sits below the fixed header in stacking order so the toggle remains visible and tappable above the blur.
- **Header minimised (mobile).** The header translates fully upward out of view; it must not leave an invisible tap target over the hero.
- **Reduced motion.** Disable the scroll-scrubbed hero transform, the blink hover effect and all slide/fade transitions; state changes become instant and the hero illustration stays fully opaque.
- **Narrow landscape phones.** The fluid root size drops to about 1.25vw so the hero composition still fits; the headline remains centred and the illustration contained.
- **Long words and zoom.** At 200% zoom the menu column and headline column must not overlap the centred wordmark illegibly; allow the hero to grow beyond 100vh rather than clipping the illustration.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are only those actually measured; anything not observed is marked not recorded rather than estimated. Scroll-scrubbed motion has no fixed millisecond duration — it is bound to scroll position — so it is described by its trigger range and end states, with the script's internal timeline units noted where measured.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Page content wrapper | Opacity 0 to 1 fade-in | 500ms | ease-out | Script literal |
| 2 | Scroll, desktop | Centred wordmark | Fades to opacity 0 while hero is pinned | Scrubbed; timeline unit 1 of 5 | Linear (none) | Script literal |
| 3 | Scroll, desktop | Headline and menu column | Scale from 1 to 0.6, transform-origin top-left | Scrubbed; timeline unit 5 of 5 | Linear (none) | Script literal |
| 4 | Scroll, desktop | Desktop hero illustration | Moves up 25%, fades to opacity 0, blurs to 2rem | Scrubbed; timeline unit 1 of 5 | Linear (none) | Script literal |
| 5 | Scroll, mobile | Mobile hero illustration | Moves down 25%, fades to opacity 0, blurs to 2rem | Scrubbed | Not recorded | Script literal |
| 6 | Hover / focus | Menu link | Padding-left and padding-right swap the 3rem space; marker pseudo-element fades in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, repeated on desktop hover |
| 7 | Click | Terms expander panel | Height 0 to auto with opacity 0 to 1 (reverse on close) | 500ms | ease-in-out | Script literal |
| 8 | Scroll / resize, mobile | Mobile header minimise | Translates up by 100% of its height, and back | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured CSS |
| 9 | Hover | Credits link underline | Underline pseudo-element width 100% to 0, shrinking toward the right | 200ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture on mobile hover; measured CSS |
| 10 | Hover | Blinking link style (wider system) | Opacity blinks, 50% keyframe at opacity 0, infinite | 1000ms per cycle | Not recorded | Measured CSS |

Scroll-scrub details for rows 2–5: the timeline trigger is the hero section, starting when the hero top hits the viewport top and ending when the document bottom reaches 500px above the viewport bottom. On non-mobile widths the hero is pinned during the scrub with no added pin spacing; on mobile it is not pinned. Because the end point is tied to total document height, the shrink and fade unfold across the whole poem scroll, not just across the hero. Implement with a scroll-driven animation or a scroll listener that maps progress linearly; do not substitute a timed animation.

Rendered capture notes: at desktop size the page measured about 3420px tall and repeated menu hovers produced only the 300ms padding and marker-opacity transitions in row 6; at mobile size the page measured about 2975px tall and credits-link hovers produced the 200ms underline-width transition in row 9. The scroll-scrubbed hero transform is driven by script and did not surface as discrete CSS transition events, so its timing stays described by trigger range and timeline units rather than by invented milliseconds. No intro gate was present, and the only non-anchor button activated in capture was the Terms expander on desktop.

Page-transition motion exists in the wider system (wrapper fade-out 500ms ease-in on desktop with menu repositioning over 800–1100ms, and a 300ms ease-in fade on mobile), but a single-page build does not need it; if you implement client-side navigation, those are the measured values to use. Menu overlay open/close animation on mobile was not recorded as a timed transition — the overlay toggles display and body scroll-lock; do not invent a fade for it. Hero entrance stagger for individual headline or illustration elements was not recorded beyond the wrapper fade in row 1.

## Responsive

One breakpoint governs the layout: 768px. Below it, the mobile header, mobile hero illustration and mobile poem rendering are used; at and above it, the desktop menu column, centred wordmark, desktop hero illustration and desktop poem rendering are used. The script's internal device classes distinguish mobile, tablet and desktop ranges, but the stylesheet layout switch measured on the homepage is the single 768px step, plus the narrow-landscape root-size adjustment. Intermediate widths between 768px and a wide desktop are handled by the fluid root size rather than by additional layout breakpoints: the 110rem hero illustration, 50rem headline column and 32rem menu column all scale with the root size. Behaviour at exactly 768px follows the desktop rules. Very wide screens cap the root size at 10px, so the composition stops growing and centres with white space at the edges. Print rendering was not recorded; a sensible print stylesheet would show the poem and credits in black on white with menus hidden.

## What does not exist

- No pricing plans, plan comparison, currency toggle or checkout on this page.
- No feature list, icon grid, statistics band, logo wall or testimonial section.
- No signup, login, search or contact form; no email capture field.
- No call-to-action button in the hero or poem.
- No carousel, slider, tab set, modal, toast or chat widget.
- No blog cards, news list or footer sitemap.
- No dark mode or theme toggle.
- No cookie or consent banner, and none must be added.
- No video, audio, canvas scene or WebGL element; all artwork is static illustration placeholders.
- No secondary heading anywhere; the poem carries the page without sub-headings.

## Build

Build one static page with semantic landmarks: a header for each navigation variant, a main containing the hero section and poem section, and a footer for the credits. Use CSS custom properties for the side-padding token (2rem), the menu slide token (3rem desktop, 2.7rem at the smaller menu size) and the palette. Implement the scroll scrub with a passive scroll listener or scroll-driven CSS, pinning the hero on desktop only, and gate every animation behind a reduced-motion check. The Terms expander and mobile menu are small scripted toggles with correct ARIA wiring. Images are placeholder boxes with visible labels, correct aspect ratios and descriptive alternative text; reserve their space so the layout does not shift when real artwork is dropped in. Keep total interface colour to the seven measured values; illustration placeholders may use a neutral pale fill with a dashed outline so they read as placeholders, using only palette greys. The page should work from a single HTML file with inline or same-folder CSS and JavaScript, with no external fonts, libraries or trackers required — choose local serif and sans stacks that match the character descriptions in §1.

## Verify

- At 1440×900: centred wordmark at top, headline top-left in a 50rem column, menu top-right, hero illustration anchored to the bottom, no scrollbar overlap of menu items, and the first poem couplet below the fold.
- At 390×844: centred small wordmark, Menu toggle at the right, centred headline, portrait hero illustration filling the remaining height, and the mobile poem rendering with four short lines per couplet.
- Scroll the full page on desktop: wordmark fades, headline and menu shrink toward their top-left origins to 0.6 scale, hero illustration rises, fades and blurs, all bound to scroll position and reversible by scrolling back up.
- Scroll on mobile: hero illustration sinks, fades and blurs without pinning; header minimises and returns appropriately; menu overlay opens with blur, locks scrolling, swaps Menu/Close, and closes with Escape.
- Hover and keyboard-focus every menu link: the 3rem slide and marker fade run in 300ms, focus is visible, and the Terms panel expands and collapses in 500ms with correct `aria-expanded` values.
- Hover each credits link: the underline retracts toward the right in 200ms.
- Select text: selection background is the brand green with white text.
- Disable JavaScript: poem, credits and navigation links are all readable and usable.
- Enable reduced motion: no scrub, blink or slide animation; all content is immediately visible.
- Search the finished file for any real brand names, real domains or non-`.example` external links; there must be none. Count distinct hex colours; there must be no more than seven.
