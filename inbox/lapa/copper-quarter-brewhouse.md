---
title: Copper Quarter Brewhouse
sourceUrl: https://brewdistrict24.com/
siteType: Food & Drink
author: tole
tags: craft brewery, beer slider, neighbourhood, e-commerce, editorial
---

# Copper Quarter Brewhouse

## Role

You are a senior front-end developer and visual designer building a complete, self-contained marketing and shopping homepage for a fictional neighbourhood craft brewery. Build the page as a polished single-page experience: a fixed header with a full-screen menu, a full-viewport hero built around one large rotating drinks can and a six-beer navigator, a synchronised beer-detail slider, a neighbourhood story section, a newsletter invitation, a full-width scroll-sequence band, a draggable stockist rail, and a footer with a second newsletter form. Everything named in this specification is fictional. Use only the copy, beer names, venues, towns, and figures given here; do not substitute real brands, real breweries, real pubs, or real testimonials.

## Goal

Recreate the structure, rhythm, density, and motion character of a bold, poster-like brewery homepage that treats a small range of classic beers as a neighbourhood ritual rather than a catalogue. The first screen should feel like a printed poster come alive: an oversized uppercase headline split around a central can, a quiet cream-on-ink palette, dotted hairlines, and a repeating beer-name navigator along the lower edge. Scrolling then slows into detail: each beer gets ingredients, a short story, and a neat specification table, before the page opens out into community copy, a newsletter invitation, a cinematic sequence band, and a long rail of places to drink. The page must work as a convincing front-end replica with placeholder media, working menu, working beer slider controls, a working drag rail, and honest hover states, without any real checkout, account system, age verification, or back end.

## Rules

- Use only the fictional brand, beers, copy, venues, and figures in this document.
- Media must be labelled placeholder boxes, never external image URLs. Each placeholder states what belongs there, for example "[Placeholder: one tall amber beer can, studio light, cream backdrop]".
- Placeholder boxes should still carry the composition: full-bleed where specified, tall and centred where specified, with a subtle tonal wash from the palette so the layout reads correctly before real photography or 3D exists.
- Do not add a cookie banner, consent bar, age gate, chat widget, discount pop-up, or announcement ticker. None of those belong in the build, even though drinks sites often carry them.
- Do not invent additional colours beyond the measured palette in section 1. Can-label colour may be suggested inside placeholders through their labels and a muted tonal wash, but interface chrome stays within the palette.
- Do not name or imitate any real typeface. Follow the type character description only.
- Every link is inert or points to a section on the same page. Any email address shown uses a .example address, and any external-looking link uses a .example domain.
- Motion timings must come from the Motion Table in section 8A. Where the table says "not recorded", do not invent a duration; either omit that motion or make it instant.
- Respect reduced-motion preferences: when reduced motion is requested, disable the rotating badge, can sway, parallax, drag-rail auto-drift, and entrance translation, and show all content in its final state.
- Keep the page usable with a keyboard: visible focus states, real buttons for controls, aria labels on icon-only controls, and slider controls that announce the current beer politely.

# Replica Specification

## §1 Palette and type

Measured interface palette, seven values maximum, used exactly as written:

- Cream paper `#f8f7e5` — page ground on light sections, primary text on ink, button fills on dark, hairlines on dark.
- Ink `#1d1d1d` — hero and footer ground, primary text on cream, filled buttons on light sections.
- Paper white `#fff` — small highlights, can-placeholder sheen, and text where cream would be too warm.
- Signal orange `#ff834f` — the single warm accent: active navigator item, small markers, and one can-label wash.
- Slate blue `#6f8e99` — secondary can-label wash and quiet specification labels on dark.
- Chestnut `#583328` — deep seasonal can-label wash and story-section accents.
- Moss `#75846a` — pale ale can-label wash and stockist-rail markers.

The interface itself is essentially two-tone: cream and ink do almost all the work, alternating in large flat fields. Colour arrives through the cans themselves, one muted label colour per beer, suggested inside the placeholders rather than spread across buttons and links. A fine grain or noise texture may sit over the flat fields at very low opacity so the cream and ink do not feel digitally sterile, but it must never become a pattern.

Type character: three voices. Display type is a heavy, condensed, grotesque sans-serif set in uppercase with tight line height, used at poster scale for the hero headline, beer names, and section titles; multi-word headlines stack in two or three lines and may be centred. Body copy is an elegant, old-style serif at a comfortable reading size, used for beer stories and the neighbourhood text, which gives the page its warm, printed feel against the shouting headlines. Small labels, buttons, navigation, and specification rows use the condensed sans in uppercase at small sizes with modest letter spacing. There is no script lettering and no italic display treatment; personality comes from the contrast between huge condensed headlines, calm serif paragraphs, and tiny uppercase labels separated by dotted hairlines.

Corner character: buttons are fully pill-shaped with generous horizontal padding. Cards, panels, and input fields use only slight rounding, close to square, so the page keeps its printed-poster sharpness. Circular elements are reserved for the rotating scroll badge, the can's dotted orbit ring, and small markers.

## §2 Header and menu

A fixed header sits over the hero, transparent at rest, with three zones. Left: a row of small social labels — Instagram, LinkedIn, Facebook, beer check-in — set as tiny uppercase text or simple glyphs, plus a short vertical motto, "Enjoy the moment", that appears in the menu rather than the bar. Centre: the fictional wordmark "Copper Quarter" as a compact stacked logo, cream on the dark hero. Right: a pill "Order" button, a "Click the can" text link with a small can glyph, a basket button with a hidden count badge, and a hamburger control labelled "Menu".

Once the visitor scrolls, the header compresses slightly and gains a very faint dark wash so it stays legible over cream sections; the change is a smooth height and background transition, not a shadow appearing. The hamburger opens a full-screen menu overlay on ink. The overlay carries a large vertical list — Home, Our beers, About us, Order, Click the can, Contact — in condensed uppercase, a language choice "En / Nl" rendered as inert labels, social labels along one edge, and a newsletter block at the foot: heading "Be the first to know", one sentence explaining that the news is worth opening, an email field, and a pill "Subscribe" button. A "Close" control replaces the hamburger. Menu items rise and fade in with a stagger, the overlay fades in behind them, and the whole overlay closes with the Escape key, returning focus to the hamburger.

## §3 Hero: the can and the navigator

The hero fills the first viewport on the ink ground. The headline is centred and stacked in three lines of poster-scale condensed uppercase: "Classic craft beer," / "brewed without" / "the nonsense". Directly beneath it, a serif subline reads "Pure, honest, and properly tasty". In the centre of the composition, overlapping the headline's lower lines, stands one tall beer can placeholder, large enough to dominate the screen, labelled for the currently selected beer, for example "[Placeholder: tall chestnut-labelled autumn bock can, slight three-quarter turn]". A dotted circular ring orbits the can, its dashes slowly marching. A rotating circular badge near the lower edge carries the words "Scroll down" around a downward arrow and turns continuously at a very slow rate.

Along the lower edge runs the beer navigator: the six beer names repeated in a continuous horizontal strip — Autumn Bock, Harbour IPA, Imperial Stout, Blood Orange IPA, Canal Blond, Haze IPA — with the active name picked out in signal orange and the strip translating sideways so the active name settles near the centre. Previous and Next arrow buttons flank the strip, and a small counter reads "1 / 6". Changing beer swaps the can placeholder's label and tonal wash, shifts the navigator strip, and updates the counter. On narrow screens the navigator becomes a swipeable row and the headline wraps to four lines, but the can stays centred and dominant. The hero background fades in on load; the headline and subline rise gently as the page settles.

## §4 Beer detail slider

Directly below the hero, still on ink, the detail slider presents one beer at a time in a wide two-column composition. The left column carries the beer name in large condensed uppercase, its strength line such as "Alc. 8.1% vol — 330 ml", an "Explore our beers" pill button, and a dotted hairline divider. The right column carries an "Ingredients" label with the ingredient line, a short serif story paragraph, and a specification table of dotted rows: serving advice, colour, calories, bitterness, and a "Contains gluten" note, closing with a pill "Order" button. The six fictional beers, in order, are:

1. Autumn Bock — 8.1% vol. Ingredients: water, pale malt, caramel malt, pale chocolate malt, noble hops, yeast. Story: "Enjoy the memory of the changing seasons. This bock is not just a drink; it captures the essence of autumn and invites you to slow down, sink into a comfortable chair, and reach for a glass." Serving 6–8°C, colour 37 EBC, 175 calories, bitterness 25 IBU.
2. Harbour IPA — 5.5% vol. Ingredients: water, pale malt, oats, three assertive hop varieties, yeast. Story: "Taste the pleasant bitterness of a classic pale ale, brewed without fuss from water, grain, yeast, and plenty of excellent hops, so the flavour lingers long after the glass is empty." Serving 4–6°C, colour 6 EBC, 160 calories, bitterness 38 IBU.
3. Imperial Stout — 10% vol. Ingredients: water, pale malt, caramel malt, wheat, roasted malt, biscuit malt, a single southern-hemisphere hop, yeast. Story: "Explore the dark depths. Still raining? No worries. Take a deep dive into a full beer that touches every side of the palate. Pure and honest. Properly tasty." Serving 8–10°C, colour 130 EBC, 160 calories, bitterness 21 IBU.
4. Blood Orange IPA — 5.5% vol. Ingredients: water, pale malt, wheat, oats, caramel malts, four citrus-forward hops, yeast, blood orange. Story: "Picture a sunset captured in a glass. The first sip is an explosion of juicy blood orange, followed by the satisfying bitterness of the ale beneath it." Serving 4–6°C, colour 13 EBC, 180 calories, bitterness 35 IBU.
5. Canal Blond — 5.5% vol. Ingredients: water, pale malt, three classic hop varieties, yeast. Story: "Let yourself be carried away. Set your senses wide open and lean back; no meditation compares with this calm, natural blond. Breathe in, breathe out." Serving 4–6°C, colour 6 EBC, 160 calories, bitterness 21 IBU.
6. Haze IPA — 6% vol. Ingredients: water, pale malt, wheat, oats, two tropical hop varieties, yeast. Story: "Experience the soft fruit sensation of a hazy pale ale, a world of flavour in one glass, from old brewing towns to the far side of the ocean." Serving 4–6°C, colour 7 EBC, 180 calories, bitterness 23 IBU.

The detail slider and the hero navigator stay in sync: pressing Next or Previous in either place advances both, the outgoing story fades and slides away, the incoming one settles in, and the controls briefly disable so a double press cannot skip a beer. Each specification row is separated by a dotted hairline whose dashes march slowly, echoing the can's orbit ring. On mobile the two columns stack, name first, story second, specifications last, and the Order button stretches full width.

## §5 Neighbourhood story

The page turns cream for the story section. A small uppercase label reads "About Copper Quarter", followed by a large centred headline built from short stacked phrases: "Welcome to the quarter." / "This is the neighbourhood where we laugh, drink, talk properly, and talk nonsense" / "the place where we" / "enjoy every moment we are given" / "come together." The phrases alternate between condensed uppercase and serif so the headline reads like a poster interrupted by conversation. Two serif paragraphs follow in a narrow centred column: the first about good company, open doors, and giving the senses room; the second about classic beers brewed with passion and without nonsense, returning to water, grain, yeast, and hops to create honest flavours. Dotted hairlines in ink frame the section top and bottom. Headline phrases and paragraphs rise and fade in as they enter the viewport, one after another rather than all at once.

## §6 Newsletter invitation

Still on cream, or returning to ink for contrast, a centred invitation block carries the stacked headline "Become part of" / "be the first" / "our quarter", mixing the same display and serif voices. One serif paragraph explains that only the earliest subscribers get a front-row place, because the brewery cherishes the people who embraced the adventure from the very beginning. Below it, a single email field with the label "Newsletter" and a pill "Subscribe" button sit side by side on desktop and stack on mobile. Submitting a valid-looking address shows an inline fictional confirmation: "Hello, beer lover. Thanks for leaving your email address. You have just stepped into a world of wonder, entertainment, and flavour." No real submission occurs, and a small line notes the form is protected, with inert Privacy and Terms links pointing to .example addresses.

## §7 Sequence band and stockists

A full-width cinematic band follows: a tall placeholder labelled "[Placeholder: slow scroll sequence of a can being cracked open, foam rising, neighbourhood table behind]" that plays through its frames as the visitor scrolls, scrubbed by scroll position rather than time. With reduced motion, or if scripting fails, it shows a single still frame with its caption. No text sits on the band except, optionally, a small uppercase caption in one corner.

The stockist section returns to ink. A label asks "Copper Quarter in your neighbourhood?" and a serif line adds "The scent of freshly brewed excitement is in the air". A paragraph invites venues to get in touch about selling the beers, prices, and collaboration, with an inline "contact" link. Below, a draggable horizontal rail of venue cards runs edge to edge, each card a name in condensed uppercase, a town in small serif, and a dotted hairline, for example: The Blue Hand Café — Milltown; Orchard Estate — Ashfield; Café Bram — Milltown; Sister's Brasserie — Boxford; The Farm Shop — New Bergholt; Our Beer Shop — Milltown; Harbour Stores — Brookfield; The Irish Rooms — Milltown; Eat and Drink Well — Milltown; Café Noor — Milltown; The Deut Café — Milltown; The Old School — Bergholt; Mister Hop — Fenwick; The Square — Milltown; Forest Café — Hartfield; The Brew Room — Upton Vale; Café The Crown — Milltown; The Beer Mayor — Boxford; Blue — Milltown; The Dome — Greatfield. The rail can be dragged with pointer or touch, drifts slowly on its own when idle, pauses on hover or focus, and loops seamlessly by repeating its contents. Cards lift slightly and their hairlines brighten on hover.

## §8 Footer

The footer closes on ink with a final newsletter row — heading "Be the first to know", the same one-sentence explanation, email field, and Subscribe pill — followed by a legal row: "© 2026 Copper Quarter Brewhouse. A fictional brewery." with inert Cookies, Privacy policy, Returns policy, and Terms links, each pointing to a .example address, plus a contact line using hello@copperquarter.example. Social labels repeat in small uppercase. The wordmark may return at large scale above the legal row, cream on ink, as a closing poster. Nothing in the footer requires a network request.

## §8A Motion Table

Timings below reconcile rendered capture evidence first, then measured stylesheet and script values. Durations are milliseconds. Anything not observed is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero background | Fades from transparent to opaque | 300ms | ease-out |
| Scroll | Header | Compresses and gains a faint dark wash | 300ms | ease-out |
| Hover | Buttons, links, labels | Background and text colour swap | 300ms | ease-out |
| Menu open / close | Menu overlay and items | Overlay fades; items rise and fade with stagger | not recorded | not recorded |
| Beer change | Navigator strip | Translates sideways to centre the active beer | 600ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Beer change | Detail slides | Outgoing story fades out, incoming settles in; controls re-enable after a short lock | 600ms | ease-out |
| Continuous | Dotted hairlines and can orbit ring | Dashes march along the line | 600ms | linear, infinite |
| Continuous | Scroll-down badge | Rotates a full turn, counter-clockwise | 20000ms | linear, infinite |
| Hover | Can in navigator | Gentle sway while hovered | 800ms | not recorded, infinite |
| Active beer | Can label | Slow label shimmer on the active can | 4000ms | not recorded, infinite |
| Scroll into view | Story headline phrases and paragraphs | Rise from below while fading in | 450ms | ease |
| Scroll into view | Section blocks | Fade in as they enter | 600ms | ease-out |
| Scroll | Parallax layers | Drift against scroll position | 150ms | not recorded |
| Drag / idle | Stockist rail | Drag follows pointer; idle drift loops | not recorded | not recorded |
| Newsletter submit | Confirmation message | Appears inline | not recorded | not recorded |
| Basket add | Basket count badge | Count update treatment | not recorded | not recorded |

General character: short, confident ease-out transitions carry almost everything — 300ms for chrome and hover, 450ms for story entrances, 600ms for beer changes and section fades — while three slow infinite loops (marching dotted lines at 600ms, the label shimmer at 4000ms, and the rotating badge at 20000ms) give the page its printed-poster-alive feel. The one expressive curve, cubic-bezier(0.33, 1, 0.68, 1), is reserved for the navigator strip gliding to the active beer. Do not introduce durations outside the table for visible motion.

## Responsive

Desktop and mobile layouts were both observed in rendered capture; intermediate behaviour below is inferred from stylesheet breakpoints and is labelled as such.

- Wide desktop (above 1080px): hero headline at poster scale with the can centred over it, detail slider in two columns, story text in a narrow centred column, stockist rail showing several cards with the next peeking, full header with socials, wordmark, Order, Click the can, basket, and Menu.
- Tablet and small laptop (581px to 1080px, breakpoint-inferred): headline scales fluidly with viewport width, header sheds the social row and motto first, detail columns narrow but stay side by side until they would crush the story text, and the stockist rail cards widen.
- Mobile (580px and below, observed at 390px wide): single column throughout, headline wraps to more lines at fluid scale, can stays centred and large, navigator becomes a swipeable strip with counter, detail slider stacks name, story, then specifications, newsletter field and button stack, stockist cards become near-full-width in the drag rail, and the header reduces to wordmark, basket, and Menu.
- Small phones (450px and below): gutters tighten further and specification rows keep their dotted leaders without wrapping the values; inferred from the smallest stylesheet breakpoint.

Fluid type does most of the responsive work: display sizes scale with viewport width between breakpoints rather than jumping, and body text steps up slightly on narrow screens so serif paragraphs stay readable. Touch targets for slider arrows, menu links, and rail cards stay at least 44px tall on mobile.

## What does not exist

- No cookie or consent banner, no age gate, and no privacy pop-up of any kind.
- No real checkout, payment form, account creation, or order tracking; the basket is a visual counter only.
- No prices on the homepage beer slides, and no discount or strikethrough pricing.
- No search box in the header.
- No sidebar, breadcrumb trail, or pagination.
- No video hero with sound, and no autoplaying media with audio.
- No chat widget, loyalty pop-up, or exit-intent modal.
- No map or address block; stockists are a name-and-town rail only.
- No real testimonials, ratings, or review counts.
- No sharp-cornered buttons; pills and near-square panels only.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main, sections with labelled headings, and footer. Implement the hero and detail slider as one synchronised state machine over the six beers: Previous and Next buttons in both places, keyboard arrow support when the slider is focused, a polite live region announcing the current beer name, and a brief control lock during transitions so presses cannot queue. Implement the menu overlay as a toggleable panel with Escape-to-close and focus returned to the hamburger. Implement the stockist rail as a draggable, looping track that pauses its idle drift on hover, focus, and reduced motion, and remains scrollable by keyboard. Use an intersection observer for story and section entrances so content is visible even if scripting fails, by applying the hidden starting state only from script. Placeholder media are divs with role img and an aria label describing the intended photograph or can, a muted tonal wash from the palette, and the placeholder caption visible in small text. Keep all copy exactly as fictionalised here. The newsletter forms validate an email shape locally and show the fictional confirmation without network activity.

## Verify

- Header overlays the hero transparently, compresses with a faint wash on scroll, and the menu overlay opens full-screen with the full link list, language labels, and newsletter block; Escape closes it.
- Hero shows the three-line headline, serif subline, centred can placeholder, marching dotted orbit ring, rotating scroll badge, navigator strip, arrows, and a 1 / 6 counter.
- Changing beer in the navigator or detail slider updates can, counter, story, ingredients, and specifications together for all six fictional beers in order, with the control lock preventing skipped beers.
- Story section shows the stacked welcome headline and both serif paragraphs on cream, framed by dotted hairlines, rising in on scroll.
- Newsletter invitation and footer form accept an email shape and show the fictional confirmation referencing no real address; no network request is made.
- Sequence band scrubs with scroll and falls back to a still frame under reduced motion.
- Stockist rail drags, drifts when idle, pauses on hover and focus, loops seamlessly, and lists the fictional venues with their towns.
- Only the seven measured palette values appear in interface chrome; can colour lives inside placeholders.
- All motion durations match the Motion Table; nothing marked not recorded has an invented timing.
- At 390px wide the page is single-column with wordmark, basket, and Menu in the header; at 1440px wide the hero, two-column detail slider, and stockist rail match the desktop description.
- No cookie banner, age gate, pop-up, real brand name, real venue name, or external image URL appears anywhere in the build.
