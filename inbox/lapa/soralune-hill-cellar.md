---
title: Soralune Hill Cellar
sourceUrl: https://www.lidiaeamato.com/
siteType: E-commerce
author: tole
tags: winery, editorial, olive, serif, wine-list
---

# Soralune Hill Cellar

## Role

You are a senior front-end engineer and editorial art director rebuilding a single-page winery homepage as a faithful structural replica with entirely fictional branding and copy. Build one self-contained page. Recreate the rhythm, hierarchy, spacing, typography character, colour temperature, and interaction logic described below; do not copy any real brand, place, person, product name, address, or sentence from the reference.

## Goal

Produce a calm, gallery-like winery homepage for the fictional Soralune Hill Cellar: a full-viewport opening statement, a fixed minimal header with a full-screen menu, two alternating image-and-text chapters about family and land, a very large typographic wine index whose rows reveal bottle imagery on hover, a shop call to action, a contact form, and an oversized footer menu. The page should feel printed and architectural rather than commercial: cream paper ground, charcoal ink, muted olive-grey accents, hairline rules, enormous serif words, small uppercase grotesque labels, and generous empty space. Commerce is present only as quiet prompts — a repeating shipping marquee, a registration offer, and shop links — never as product cards with prices.

## Rules

- Use only the fictional brand, people, wines, places, and copy supplied in this specification. Invent nothing that resembles a real winery, appellation, village, or family name.
- Every email address and link target must use a `.example` domain, for example `hello@soralune.example`. Never use a real-looking address or telephone number; write the telephone as a clearly fictional placeholder string.
- All photography, bottle shots, landscape imagery, logos, and the circular rosette emblem are labelled placeholder boxes with a short caption inside, in the exact aspect ratios described. Do not hotlink or generate imagery.
- Do not build any cookie, consent, privacy-preference, or tracking banner, bar, modal, or button anywhere on the page.
- Do not add prices, ratings, reviews, testimonials, awards, star icons, cart drawers, search, breadcrumbs, or a blog section; none of those belong to this homepage.
- Keep the page to one scrolling document. The only overlays are the opening loader, the full-screen menu panel, and the full-screen wine index panel opened from the menu.
- Motion must follow the measured table in §8A. Where a value is marked not recorded, choose a restrained equivalent and do not present it as measured.
- Respect `prefers-reduced-motion`: disable the loader counter animation, character flips, scrubbed reveals, marquee travel, and parallax, and show all content in its final state immediately.
- All interactive rows, menu entries, and buttons must be real links or buttons, keyboard reachable, with a visible focus outline in the olive accent.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and capped at seven values. Use these and no other hex values anywhere in the build:

- Ink charcoal `#1e1e1e` — primary text, hairlines, dark buttons, footer type.
- Paper cream `#f5f5f0` — page ground and light panel ground.
- Pure white `#fff` — image placeholder interiors, text on charcoal, form fields.
- Sage mist `#b2b5a8` — secondary fills, inactive wine rows, rosette strokes.
- Olive grey `#7b7e72` — hover states, captions, secondary labels, focus outline.
- Deep olive `#606255` — darkest accent, active row text, button hover ground.
- Pale stone `#dadbce` — hairline dividers on cream, placeholder box borders, disabled states.

No gradients except a very subtle top-and-bottom fade mask over the wine list column, fading from the paper cream to transparent; implement that fade with the cream colour at varying opacity rather than introducing new colours. No drop shadows except an almost imperceptible lift on the open menu panel; the design is flat and printed.

Typography is a two-voice system, described by character only. Voice one is an elegant, high-contrast serif with fine hairlines, bracketed serifs, and a slightly old-style feel, used light or regular for the huge display lines, chapter titles, wine names, and body copy, with a bold weight reserved for emphasis inside display lines. Voice two is a bold, condensed grotesque in all caps with tight spacing, used for menu entries, buttons, labels, denominations, and the footer index. A third, rough heavy display face appears only as an occasional accent word treatment; approximate it with the condensed grotesque at its heaviest weight and slight letterpress texture via text shadow in the sage mist colour, or omit the texture. Never use a geometric sans, a rounded sans, or a script face.

The type scale is viewport-height driven on landscape screens, which is the single most recognisable trait of the page. Display tier one is about 12.5vh with equal line-height and slightly tightened tracking, used for the largest chapter words. Tier two is about 10.2vh for the full-screen menu voices. Tier three is about 8.3vh with wide 2px tracking for footer menu words. Tier four is about 6.5vh for wine row names and medium titles. Tier five is about 4.6vh for section subtitles and the shop call to action. Body and denomination text sit near 2.8vh with 1.23 line-height and 2px tracking when uppercase. Small labels are about 1.7vh, company data about 1.5vh, and micro labels about 1.1vh, all uppercase in the grotesque voice. In portrait orientation every tier converts to a viewport-width equivalent — roughly 9.3vw for tier one, 16vw for menu voices, 13.3vw for footer words, 5.9vw for wine names, 5.3vw for body, 3.7vw for small labels — so words keep filling the screen width on phones. Body copy is never justified; chapter text is centre aligned in a narrow column.

Layout widths: a wide shell near 1800px for the wine index and footer, a standard shell near 1460px for images, text columns, and the rosette divider, and a narrower shell near 1120px for the contact form. Sections breathe with vertical padding between roughly 6vh and 14vh. Corner radius is essentially zero everywhere except circular elements — the rosette, round buttons, and avatar-like markers use a 50% radius — and a small 5px radius on form fields and minor controls. Buttons are rectangular, uppercase grotesque, either charcoal ground with cream text or transparent with a 1px charcoal border, with generous horizontal padding.

## §2 Opening loader

On first load a full-viewport cream panel covers everything. Centred in it is the circular rosette emblem as a labelled placeholder ring, roughly 46vh in diameter, drawn with thin sage strokes, with three short uppercase lines arranged around it: one above-left reading “Velmara Hills”, one centred reading “One land”, and one below-right reading “Its wines”, all in the serif voice at tier four. A percentage counter in small grotesque type sits near the bottom centre and counts from 0% to 100% as assets settle. When loading completes the whole panel slides upward out of the viewport and is removed, the header fades in, and the hero title characters animate in. The loader must never block content for more than a few seconds; if assets are instant, still show a brief count so the gesture reads. A shortened variant of the same panel, without the counter, is used for internal page transitions and is not needed beyond a simple fade in this single-page build.

## §3 Header and full-screen menu

The header is fixed to the top, transparent over the hero, and contains three zones. Left: a small serif sentence, “History and future from the heart of the Velmara hills”, at about 2.8vh, which may wrap to two lines and quietly disappears or shrinks once the visitor scrolls past the hero. Centre or right of it: language switcher reading “EN / FR” in small uppercase grotesque, the active language in charcoal and the inactive in olive grey. Beside it a plain cart icon with a small quantity numeral showing 0, linking to `https://shop.soralune.example/cart`. Far right: a hamburger control made of three thin charcoal lines of slightly unequal length, with no surrounding box. Below the header line, aligned right, a compact company block in 1.5vh serif lists the fictional estate name, a fictional lane address, a fictional telephone placeholder, and `hello@soralune.example`, followed by three micro uppercase links: “Privacy”, “Terms”, and “Credits”. This block is part of the header composition on desktop and moves into the menu panel on small screens.

Activating the hamburger opens a full-viewport cream menu panel above everything except the loader. Its voices are enormous uppercase condensed grotesque at tier two, left aligned in a column: “About”, “Land”, “Wines”, “Shop”, “Experiences”, “Contact”. Each voice is a link; “Wines” instead opens the wine index panel described in §7. The language switcher reappears inside the panel on mobile. The hamburger lines morph into a close cross while the panel is open. Voices stagger in with a short rise and fade. There is no search field, no social icon row, and no secondary navigation inside the panel.

## §4 Hero

The hero occupies exactly one viewport height and the full width, on the cream ground, with a faint full-bleed landscape placeholder image behind everything at low opacity, captioned “Placeholder — dawn over fictional vineyard rows”. Five large invisible interaction zones are arranged across the hero, corresponding to the five destinations About, Land, Wines, Experiences, and Contact. At rest only the central statement is visible: the serif line “One land, its wines” at tier one, split into individual characters for animation, centred slightly above the vertical middle, with a small uppercase “Scroll” cue and a thin vertical line beneath it near the bottom centre. Hovering or focusing one of the five zones dims the central statement and the other zones to about one tenth opacity and reveals that zone's label as a large serif word with a small circular arrow marker, scaling up from slightly smaller. Moving the pointer across the hero gently shifts the background placeholder a few pixels in opposition, a slow parallax. On touch devices the five labels are shown as a simple stacked list under the statement instead of hover zones. No button, badge, rating, or price appears in the hero. On fine-pointer devices a thin circular cursor ring in olive grey follows the pointer and expands slightly over links and wine rows; it never replaces the native cursor for keyboard or touch users and is removed under reduced motion.

## §5 Promo marquee and registration offer

Directly associated with the top of the page is a repeating horizontal marquee strip, charcoal text on cream with hairline rules above and below, cycling the phrase “Free shipping over €120 — Visit the shop” separated by a small rosette glyph, each repetition a link to `https://shop.soralune.example/`. The strip travels continuously and pauses on hover. Separately, a registration offer panel states “10% off for new members”, explains in one sentence that registering grants ten percent off a first order within ten days and that the discount is applied automatically, and offers a single charcoal “Register” button linking to `https://account.soralune.example/register`. Present the offer as a centred popup panel over a dimmed page shortly after load, with a clear close control; it appears once, is fully dismissible, returns focus to the page on close, and is never a bottom banner. With reduced motion or scripting disabled it does not appear at all, and the same offer text remains reachable from the shop link.

## §6 Two chapters — family and land

The first chapter opens with a full-width image placeholder inside the 1460px shell, landscape ratio near 16:9, captioned “Placeholder — cellar doorway and stone wall”. Below it a centred text column, no wider than about 900px, carries an eyebrow in small uppercase grotesque, “About”, then a tier-one serif title broken across lines word by word: “History and future from the heart of the Velmara hills”. A short paragraph in 2.8vh serif follows: “The story of a family estate that has cared for one singular hillside for more than two centuries. Knowledge handed down, renewed between tradition and a desire for what comes next.” A bordered uppercase button reads “Go to the cellar” and links to `https://soralune.example/cellar`.

A rosette divider follows: the circular emblem placeholder centred, with three serif titles arranged around it — “Velmara Hills” left, “One land” centre, “Its wines” right — mirroring the loader composition, with large vertical margins so it acts as a chapter break.

The second chapter mirrors the first. A 16:9 image placeholder captioned “Placeholder — rows running toward a distant sea line”, then a centred column with eyebrow “The Velmara hills”, tier-one title “Shades of a land where sea and mountain meet”, and paragraph: “A territory with a calling for great wines, the direct expression of a constant dialogue between the softness of the sea and the cold currents of the mountains.” Its button reads “Go to the land” and links to `https://soralune.example/land`. In both chapters the title words are individually wrapped so they can rise and un-flip as the chapter scrolls into view, and the image placeholder scales very slightly from 0.85 with a 50px rise as it enters.

## §7 Wine index

The wine index is the centrepiece and appears twice in the document logic: once as a full-screen panel opened from the menu, and once as an in-page section after the two chapters. Both instances share identical structure and content; build it as one reusable component rendered in both places. The shell is the wide 1800px width. On the left, a title column holds the word “Wines” at tier one in serif, pinned in place while the list scrolls past it on desktop, with a small “Back” control above it in the panel instance. On the right, a list column contains twelve rows, each row a link with a hairline rule beneath, composed of a wine name at tier four in serif and a denomination line beneath it in small uppercase grotesque with 2px tracking. The twelve fictional wines, in order, are: “Alba Bianca — Velmara DOC”, “Pietra Chiara — Velmara DOC”, “Rosé of the Ridge — Velmara DOC”, “Monte Scuro — Velmara DOC”, “Monte Scuro — No added sulphites”, “Monte Scuro — Velmara Reserve”, “Cerasina — Velmara DOC”, “Alba Bianca — Casa Soralune Superior”, “Cerasina — Casa Soralune Superior”, “Pietra Chiara — Casa Soralune”, “Monte Scuro — Casa Soralune”, and “Monte Scuro — Casa Soralune Reserve”. The last five rows carry a small “Casa Soralune” tag at the right edge. Behind the list, a column of bottle placeholder images, one per wine, sits absolutely positioned; hovering or focusing a row fades in that wine's bottle placeholder, tall portrait ratio near 3:7, captioned with the wine name, while the other rows drop to sage mist and the active row turns deep olive. Soft fade masks at the top and bottom of the list column dissolve rows at the edges. Beneath the list, a tier-five serif call to action reads “Buy now from our shop”, with “shop” underlined, linking to `https://shop.soralune.example/`. On mobile the title column unpins and stacks above the list, bottle placeholders appear inline at the right of the active row or are omitted in favour of the colour change, and rows remain full-width tap targets.

## §8 Contact and footer

The contact section uses the narrow 1120px shell. A tier-one serif heading reads “Contact”. The form is a two-column grid of half-width fields — first name, surname, email, city — followed by one full-width message field, each field a white rectangle with 5px radius, a hairline stone border, and an uppercase grotesque placeholder label. Beneath sits a single checkbox with the sentence “I have read and accept the privacy notice”, where “privacy notice” links to `https://soralune.example/privacy`, and a charcoal uppercase submit button reading “Send”. Submitting shows an inline confirmation sentence; no data leaves the page. Beside or beneath the form, the company block repeats: fictional estate name, fictional lane address, fictional telephone placeholder, `hello@soralune.example`, and a fictional VAT-style identifier written as plainly invented text.

The footer sits on the cream ground with generous top padding. It repeats the company block and micro links “Privacy”, “Terms”, “Sales conditions”, and “Credits”, then a giant uppercase grotesque menu at tier three listing “About”, “Land”, “Wines”, “Shop”, “Experiences”, “Contact”, each on its own line or wrapping in two columns on wide screens, with a hover shift to olive grey. A “Back to top” control with an upward arrow sits at the right. A language line reading “English / Français” closes the page. A large wordmark placeholder may anchor to the bottom centre and partially crop, rising slightly on hover; keep it as a labelled outline box, not drawn lettering.

## §8A Motion Table

Only measured values are given as numbers. Evidence order is rendered capture first, then stylesheet measurement, then script literals; anything not observed in any of those is marked not recorded and must be implemented restrainedly without claiming a measured value. Loader, spinner, and consent-related motion is excluded entirely and must not be recreated.

| Trigger and element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hover, focus, and state change on links, buttons, rows, and labels | Colour, background, border, spacing, and opacity transitions | 350ms | ease-in-out | Rendered, mobile viewport; also the dominant stylesheet transition |
| Registration-offer popup panel appearing | Fade and settle into centre | 350ms | ease-in-out | Rendered, mobile viewport |
| Custom cursor ring over interactive elements | Border, colour, radius, and size transition | 300ms | cubic-bezier(0.25, 1, 0.5, 1) | Rendered, mobile viewport; also present in stylesheet |
| Header emblem and icon resizing on scroll | Transform, size, spacing, and visibility transition | 200ms | ease-in-out | Rendered, mobile viewport |
| Promo marquee track | Continuous horizontal travel, one full loop | 142692ms | linear | Rendered, mobile viewport |
| Hero statement characters on entry | From opacity 0, rotationX -90 degrees, and yPercent 50 to rest, staggered 30ms per character | not recorded | power1.inOut | Script literal |
| Hero destination zone hover or focus | Revealed label fades and scales to full; siblings dim to opacity 0.1 | 400ms | not recorded | Script literal |
| Wine row hover or focus | Row colour change and bottle placeholder fade | 500ms | not recorded | Script literal |
| Wine rows entering viewport | Fade from opacity 0, staggered 150ms per row | not recorded | power1.inOut | Script literal |
| Chapter title characters scrubbed by scroll | Un-flip from rotationX -90 degrees and yPercent 50, staggered 30ms per character, scrub smoothing 900ms | scroll-linked | power1.inOut | Script literal |
| Chapter image entering viewport | From scale 0.85 and 50px rise to rest, scrub smoothing 900ms | scroll-linked | not recorded | Script literal |
| Generic fade reveal scrubbed by scroll | From opacity 0 to full, scrub smoothing 900ms | scroll-linked | not recorded | Script literal |
| Wine title column while list scrolls | Pinned in place, then released at list end | scroll-linked | not applicable | Script literal |
| Page background tone between chapters | Background colour scrubbed over 700px of scroll | scroll-linked | not recorded | Script literal |
| Button underline | Line grows beneath label | 350ms | ease-in-out | Rendered, mobile viewport |
| Menu panel opening and voice stagger | Panel reveal with voices rising | not recorded | not recorded | Not observed with a measurable value |
| Loader counter and exit | Percentage count, then panel slides up | not recorded | not recorded | Excluded from evidence; implement briefly |
| Hero background parallax on pointer move | Small opposing translation | not recorded | not recorded | Script presence only |
| Stroke drawing on emblem lines | Stroke transition | 300ms | ease-out | Stylesheet measurement |
| Minor icon and control transitions | Opacity and transform transitions | 250ms | ease | Stylesheet measurement |

## Responsive

Breakpoints measured in the reference stylesheet are max-width 1500px, 1200px, 992px, 810px, and 480px, with a very large number of portrait-orientation rules that matter more than width alone. Treat orientation as a first-class axis: in portrait, every type tier switches from viewport-height units to the viewport-width equivalents listed in §1, the rosette titles stack vertically and centre, the header company block hides, and chapter images keep their ratio at full shell width. At or below 1200px, shells gain side padding of about 5vw and the wine title column narrows. At or below 992px, the wine index becomes a single column with the title above the list and no pinning, the contact form halves remain two-up but tighter, and the footer menu drops a tier. At or below 810px, the header sentence and company block disappear leaving wordmark, language switcher, and hamburger; hero hover zones become the stacked label list; the marquee slows; form fields stack full width. At or below 480px, display tiers use their largest portrait values so single words still span the screen, wine rows keep name and denomination on separate lines with comfortable tap height, and the loader rosette shrinks to about 70vw. Landscape phones with short height keep the viewport-height type scale so the hero statement never overflows. Nothing may cause horizontal scrolling at any width; the marquee track is the only element allowed to extend beyond the viewport, inside an overflow-hidden strip.

## What does not exist

There is no cookie or consent banner, no age-verification gate, no pop-up other than the single registration-offer panel, no cart drawer beyond the plain header cart icon with its quantity numeral, no search, no product prices or add-to-cart buttons on this page, no ratings, reviews, testimonials, awards, press logos, or social feed, no blog or news section, no map embed, no video player, no chat widget, no newsletter field separate from the registration offer, no breadcrumbs, no pagination, and no dark mode. The only overlays are the loader, the menu panel, and the wine index panel. The only form is the contact form. If a component is not described in this specification, do not invent it.

## Build

Build a single self-contained HTML document with embedded CSS and JavaScript, no external assets, fonts loaded from system stacks chosen to match the character descriptions in §1 — a high-contrast serif stack for voice one and a condensed grotesque stack for voice two. Structure the document semantically: header, main with hero, marquee, offer, two chapters with rosette divider, wine index section, contact section, and footer, plus the loader, menu panel, and wine index panel as fixed overlays with appropriate dialog semantics and focus management. Implement character and word splitting in JavaScript for the hero statement and chapter titles, an intersection-observer-driven reveal system for rows, titles, and images, a pinned title column for the wine index on wide landscape screens, hover and focus synchronisation between wine rows and bottle placeholders, the marquee as a duplicated track translated in a loop, and the loader counter tied to document readiness with a maximum wait. Keep all colours within the seven measured values, all links on `.example` domains, and all imagery as captioned placeholder boxes. The page must remain fully readable with JavaScript disabled: loader hidden, menu voices listed in the footer, wine rows and bottle captions visible in order.

## Verify

Check the finished page at a wide landscape viewport, a portrait tablet, and a small phone in both orientations. Confirm the hero statement fits one viewport height with the scroll cue visible; the menu opens full-screen with tier-two voices and the wine panel opens from it and returns cleanly; hovering and keyboard-focusing each of the twelve wine rows reveals the matching bottle placeholder and dims siblings; chapter titles animate word by word once, not repeatedly; the marquee loops seamlessly and pauses on hover; the contact form validates required fields and the privacy checkbox before showing its confirmation; no horizontal scrollbar appears; no consent or cookie element exists anywhere; every link and email uses a `.example` domain; only the seven palette values appear in the stylesheet; and with reduced motion enabled all content is immediately visible in final position with no loader, flip, scrub, or marquee travel.
