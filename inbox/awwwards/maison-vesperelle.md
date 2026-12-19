---
title: Maison Vesperelle
sourceUrl: https://claudetype.com/
siteType: Art, Culture & Media
author: tole
tags: type-foundry, serif-specimens, arch-imagery, pill-navigation, in-use-gallery
---

# Maison Vesperelle

## Role

You are a front-end developer building a one-page site, with a second typeface-detail view presented below it, for Maison Vesperelle, a fictional French type foundry run by two fictional designers, Célestine Aubert and Théodore Marchand. The homepage is a single long scroll on a warm cream ground: a floating pill navigation, a centred badge, headline and sub-copy, three tall arch-topped image panels, a pale gradient band introducing the catalogue, four large white typeface specimen cards, a long staggered in-use gallery, a latest-releases call, a free trial-pack section, and a footer with a newsletter row, four link columns and a giant script wordmark. Below the footer, present the detail view for the foundry's flagship serif: its name, style count, price pill, style selector, glyph label, size slider, in-use heading and a short truncated description. Add nothing beyond this specification: no pricing table, no checkout, no account or login screen, no blog, and no testimonial grid.

## Goal

One self-contained page that feels like a quiet Parisian lettering atelier: warm cream fields, dark brown-black text, bright light-green accent pills, huge ornate high-contrast serif specimens with swashy italics, small plain sans-serif labels, and a flowing script reserved for signatures and the footer wordmark. Motion is exact where it was measured: the page and hero fade and rise in a short staggered entrance, a shine sweeps the badge on a slow loop, navigation and gallery pieces reveal in measured staggers, and a very slow ambient opacity cycle breathes behind the hero. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder panel describing the intended image.

## Rules

- Use only the fictional foundry name, typeface names, people, copy, prices, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tones beyond those colours are described in words and mixed from them at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the marquee, the page-change transitions, any specimen-word rotation, or any video playback.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and sharp at once, stop the badge shine and the ambient cycle, and make navigation and gallery reveals appear instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@maison-vesperelle.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: arched garden photograph, soft daylight".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The newsletter row in the footer is a plain static field and button; it does not submit.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm cream #f6f3ee: the page ground behind the hero, catalogue, and gallery.
- Brown-black #2b1b1b: primary text, the dark download button, and dark gallery tiles.
- Warm stone #e4ded2: quiet panel fills, hairlines, and the palest gallery tiles.
- Light green #a7f28c: accent pills carrying style counts and the price.
- Pale mint #d5fec6: the mint end of the gradient band and soft accent washes.
- Vivid green #42e65c: small saturated accents only, used sparingly.
- Orange-red #ff4105: the warm seed for the pink end of the gradient band and the red gallery tiles, always softened or used in small areas.

The pale pink of the gradient band is described in words and mixed from orange-red and warm cream at partial opacity, passing into pale mint. Burgundy and turquoise-denim gallery tiles are likewise described in words and mixed from brown-black, orange-red, and pale mint at partial opacity. White cards and the white navigation pill are warm cream lightened toward white in words, without introducing a new value; translucent overlays are cream or brown-black at partial opacity with a backdrop blur.

Typography by character only, never by name. Headlines and specimens are set in a large ornate high-contrast serif with swashy italic forms, the specimen words large enough to fill their cards. Navigation, labels, buttons, and body copy are a small plain sans-serif, calm and unadorned. A flowing script face appears only for the signature line in the hero sub-copy and for the giant footer wordmark; if no script is available, an italic serif stands in. Style-count and price pills are fully rounded; cards and gallery tiles have generously rounded corners; the hero image panels are tall with fully arched tops.

## Floating pill navigation

A rounded pill floats centred near the top of the page over the cream ground, light in fill with brown-black text. At its centre sits the wordmark "VESPERELLE". To its left stand "Typefaces" and "Bespoke"; to its right, "Trials" and "Cart". The items anchor to the catalogue, trial section, and footer areas of this page; "Cart" is a plain label with no cart view behind it. Hovering or focusing an item answers with the measured 100 ms ease-out shift in the motion table, and any expanded navigation panel reveals its pieces in the measured 600 ms linear stagger. No dropdown contents were recorded, so invent no menu destinations beyond the four labels and the wordmark.

## Hero

Centred beneath the navigation, a small light pill badge reads "French Type Foundry", with a skewed shine sweeping across it on the measured loop. Beneath it, the headline in large ornate serif reads "House of Ornamental Letters", and beneath that the sub-copy: "We're a French Type Foundry by Célestine Aubert & Théodore Marchand creating elegant typefaces for designers worldwide." The words "by Célestine Aubert" are set in the flowing script; the rest is plain sans-serif. Behind the hero field, a large centred panel breathes through the very slow measured opacity cycle in the motion table; keep it so faint that text over it stays perfectly legible, and still it entirely under reduced motion.

Below the copy stand three tall arch-topped image panels side by side, each a labelled placeholder: "Placeholder: palace courtyard photograph, pale stone, soft daylight" captioned "THE ROYAL COURT"; "Placeholder: formal garden photograph, clipped hedges, morning light" captioned "THE GARDEN"; and a third arched panel labelled "Placeholder: arched interior photograph, warm plaster and shadow" with no caption, because none was recorded for it. The page, headline block, and three panels arrive with the measured staggered entrance in the motion table — the main field fading over 1000 ms after a 300 ms delay, the headline block over 600 ms after 100 ms, and the panels over 800 ms with delays stepping 200 ms, 280 ms, and 360 ms — then rest fully visible.

## Catalogue introduction

A wide band washes across the page in a pale pink-to-mint gradient, mixed as described in the palette section, holding the centred heading "Elegant Typefaces to Enhance Your Designs" in large serif and a light pill reading "Type Foundry". The band is a static gradient; no motion was measured for it beyond the section reveal in the motion table.

## Typeface cards

Four large white rounded cards stand in sequence, each carrying a huge serif specimen word, a light-green style-count pill where one was recorded, and the action pills "Explore", "Try", and "Buy" in that order. The cards are:

- "Vesperelle" with a "12 Styles" pill. The specimen word rests as "Vesperelle"; the words "Authenticity" and "Welcome" were also seen as specimen words in other views, but whether they rotate on a timer or on scroll was not determined, so build no rotation and show "Vesperelle" only.
- "Calinette" with a "5 Styles" pill.
- "Ninova" with a "5 Styles" pill.
- "Auguste" with no style-count pill, because no count was recorded for it.

The specimen line inside a card settles at the measured 400 ms timing, and the card's wide action bar answers at the measured 900 ms timing in the motion table. The "Buy" pill was seen to darken slightly toward light grey under the pointer, but no timing was recorded for that change, so apply it as a plain instant state change or keep the resting appearance; "Explore" and "Try" showed no clear hover change and rest unchanged. The pills anchor within the page or rest as labels; no shop, trial download, or checkout flow exists behind them.

## In-use gallery

A section headed "A Collection in Use" with the companion line "Get Inspired" holds a long staggered masonry of large rounded-corner tiles in black, burgundy, turquoise denim, red, and cream, mixed as described in the palette section. Each tile is a labelled placeholder naming the intended in-use photograph or poster, for example "Placeholder: editorial poster using the flagship serif, burgundy ground". Some tiles carry a small static "+" mark in a corner; whether it opens anything was not verified, so it is a plain mark with no action. No tile plays video: every moving-image poster is a still labelled panel. Tiles reveal as they enter view in the measured 600 ms linear stagger, delays stepping by 100 ms on desktop and by 50 ms at small widths, and hovering a tile answers at the measured 100 ms ease-out timing.

## Latest releases

A centred block headed "Discover Our Latest Typefaces" in large serif carries a single light pill reading "Explore", anchoring back to the typeface cards. Nothing else stands in this section.

## Trial pack

A plain light section presents three labels in order: "Free", "Trial Font Pack", and a dark brown-black "Download" button with cream text. The button is a static label; no file downloads and no form opens. This section is built from recorded page text only, so keep it simple and invent no further copy, imagery, or terms around it.

## Footer

The footer opens with the newsletter heading "Get our Latest Typeface & Font Releases", a static field labelled "Email", and a "Subscribe" button that does not submit. Beneath stand four link columns:

- "The Collection": Vesperelle, Calinette, Ninova, Auguste.
- "The House": Bespoke, Signature Works, About Us.
- "Terms": License Agreement, Questions, Request a Quote, Try Our Fonts.
- "Correspondence": hello@maison-vesperelle.example, Instagram.

Footer links anchor within the page, to the .example address, or rest as plain labels; no external destinations exist. Across the bottom stretches the giant script wordmark "House of Ornamental Letters", full width, and beneath it the legal line "© 2026 Maison Vesperelle • All Rights Reserved • Legal".

## Typeface detail view

Below the footer, present the detail view for the flagship serif on a light ground. The heading reads "VESPERELLE" in large serif with the companion line "With Italics", a light-green "12 Styles" pill, and a light-green price pill reading "Buy Vesperelle · from $95" that rests as a label with no checkout behind it. A style selector shows the recorded range only, from "Vesperelle Light" through "Vesperelle Heavy Italic", with the "12 Styles" count; the ten intermediate style names were not recorded, so list no others. Beside it stand the label "Glyphs" and a size slider resting at 22; the slider's range was not recorded, so it is a static control showing 22 and resizing nothing. Lower down, the headings "Fonts in use" and "Get Inspired" introduce a short row of labelled placeholder tiles in the gallery manner, followed by a "More Info" label and the description, kept truncated exactly as recorded: "An editorial roman headline typeface without the dusty pastiche, Vesperelle gives designers a lasting voi…" Do not complete the sentence.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 1025 started animations across a page roughly 16915 px tall, and the mobile capture at 390 by 844 recorded 186 started animations across a page roughly 10698 px tall; repeated hover passes inflate both counts, so the distinct timings below matter more than the totals. The headline findings are the staggered hero entrance — panels at 800 ms with 200 ms, 280 ms, and 360 ms delays — the 3200 ms badge shine confirmed rendering, and a 20000 ms ambient opacity cycle behind the hero that stylesheet inspection alone had not revealed.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Main page field | Fades in, delay 300 ms | 1000 ms | ease-out |
| Load | Hero headline block | Fades and rises into place, delay 100 ms | 600 ms | ease-out |
| Load | Three arch-topped hero panels | Fade and settle in sequence, delays 200 ms, 280 ms, 360 ms | 800 ms each | ease-out |
| Auto | Badge shine | Skewed shine sweeps across the badge from rest to 400% across by 45% of the cycle, then holds; infinite | 3200 ms loop | linear as rendered |
| Auto | Centred hero backdrop panel | Very slow opacity cycle behind the hero copy; infinite; exact keyframe values beyond the sampled fade were not recorded | 20000 ms loop | cubic-bezier(0.4, 0, 0.6, 1) |
| Hover / focus | Navigation items | Item shifts in response to the pointer | 100 ms | ease-out |
| Hover / focus | Expanded navigation pieces | Pieces reveal in stagger, delays 0 ms, 100 ms, 200 ms, with rounded panels following at 400 ms and 500 ms | 600 ms | linear |
| Scroll | Gallery tiles | Tiles reveal in stagger as they enter view, delays stepping 0 ms to 400 ms by 100 ms on desktop and 0 ms to 150 ms by 50 ms at small widths | 600 ms | linear |
| Hover | Gallery tiles | Tile shifts in response to the pointer | 100 ms | ease-out |
| Scroll | Section blocks | Content fades and rises into place | 600 ms | ease-out |
| Scroll / hover | Typeface card action bar | Wide action bar settles and answers | 900 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll | Specimen line in a card | Specimen text settles into place | 400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover / scroll | Translucent blurred overlays | Cream and grey overlays fade with backdrop blur | 350 ms and 500 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Fixed light overlay | Full-screen light wash fades in behind expanded pieces | 350 ms | ease-out |
| Auto | Small circular badge at small widths | Badge turns gently, delays 0 ms and 100 ms | 200 ms | ease-out |
| Hover | "Buy" pill | Pill darkens slightly toward light grey; no timing recorded, so change state plainly | not recorded | not recorded |
| Hover | "Explore" and "Try" pills | No clear hover change recorded; keep the resting appearance | not recorded | not recorded |
| Auto | Marquee element | A marquee rule exists but its duration is variable-based with no literal value; build no marquee motion | not recorded | not recorded |
| Page change | Old and new page roots | Scale, translate, blur, and fade between views; duration variable-based with no literal value; change views plainly | not recorded | cubic-bezier(0.78, 0, 0.22, 1) |
| Not recorded | Specimen word change | Alternate specimen words were seen, but the trigger was not determined; show the primary word only, with no rotation | not recorded | not recorded |
| Not recorded | Gallery moving-image posters | No playback could be observed; every poster is a still labelled panel | not recorded | not recorded |

## Responsive

The page was rendered and measured at 1440 by 900 and at 390 by 844. At the small width the page runs roughly 10698 px tall against roughly 16915 px on desktop, the gallery stagger tightens to 50 ms steps, the small circular badge turn appears, and the same hero entrance, badge shine, and ambient cycle timings hold. Exact breakpoint widths and the precise stacking of the footer columns were not recorded and must not be presented as measured. Make conservative choices that preserve the hierarchy: the pill navigation condenses without overlap, keeping the wordmark and at least the catalogue and trial labels reachable; the headline and sub-copy centre above the arch panels, which stack or shrink without horizontal scrolling; specimen words scale to their cards; gallery tiles form a single staggered column; the trial labels and footer columns stack in one column with the script wordmark scaling to the viewport width; and the detail view's selector, glyph label, and slider wrap without crowding. Keep every pill and control comfortably tappable at 390 px wide, and keep all copy legible without relying on hover.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholders and text labels only.
- No marquee motion, and no invented timing for it.
- No page-change transition motion; the detail view simply follows the footer.
- No specimen-word rotation; the flagship card shows its primary word only.
- No style-count pill on the fourth typeface card, and no caption on the third hero panel.
- No intermediate style names in the detail selector beyond the recorded first and last.
- No completion of the truncated detail description.
- No working cart, checkout, trial download, newsletter submission, or size-slider resizing; those controls rest as labels.
- No lightbox behind the gallery "+" marks.
- No pricing table, account screen, blog, testimonial grid, or additional sections beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header holding the floating pill navigation, a main region holding the hero, catalogue introduction, typeface cards, gallery, latest releases, and trial pack in the order specified, the footer, and the typeface detail view as its own section. Custom properties for the seven measured colours, fluid clamp sizing for the headline, specimen words, and script wordmark, and transform and opacity for all animation. An intersection observer adds a settled class once as each section block and gallery tile enters view, applying the measured 600 ms timings and stagger delays; the hero entrance runs once on load with its measured delays; the badge shine and ambient cycle loop only while reduced motion is not requested. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because all copy is present in its final state.

## Verify

Check the finished page against this prompt: floating pill navigation with "VESPERELLE" centred between "Typefaces", "Bespoke", "Trials", and "Cart"; badge reading "French Type Foundry" with a 3200 ms linear shine loop; headline "House of Ornamental Letters" with the script signature line in the sub-copy; three arch-topped placeholder panels captioned "THE ROYAL COURT" and "THE GARDEN" with the third uncaptioned, entering at 800 ms with 200 ms, 280 ms, and 360 ms delays after the 1000 ms page fade and 600 ms headline rise; a 20000 ms ambient opacity cycle behind the hero; pink-to-mint gradient band with "Elegant Typefaces to Enhance Your Designs" and the "Type Foundry" pill; four specimen cards — Vesperelle 12 Styles, Calinette 5 Styles, Ninova 5 Styles, Auguste with no count — each with "Explore", "Try", and "Buy" pills, specimen lines settling at 400 ms and action bars at 900 ms; "A Collection in Use" gallery of still labelled tiles with static "+" marks revealing at 600 ms in stagger; "Discover Our Latest Typefaces" with its "Explore" pill; "Free" / "Trial Font Pack" / "Download" trial section with no working download; footer newsletter row that does not submit, four link columns, giant script wordmark, and the 2026 legal line; detail view with "VESPERELLE / With Italics", "12 Styles", "Buy Vesperelle · from $95", the Light-to-Heavy-Italic selector range, "Glyphs", a static slider at 22, "Fonts in use" / "Get Inspired", "More Info", and the description still truncated; only the seven measured hex values anywhere; no external media, no real foundry, typeface, or person names, no addresses other than .example; reduced-motion mode showing everything settled with no loops or staggers; and a conservative 390 px layout with no horizontal scrolling.
