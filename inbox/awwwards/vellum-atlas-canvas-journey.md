---
title: Vellum Atlas — Following a Canvas
sourceUrl: https://www.getty.edu/tracingart/
siteType: Editorial & Blog
author: tole
tags: scrollytelling, editorial, archive, timeline, data-story
---

# Vellum Atlas — Following a Canvas

## Role

You are a front-end developer and interaction designer building a single-page, scroll-driven editorial microsite for a fictional open archive of artwork ownership records. You care about typographic scale, pinned scenes, scrubbed timelines, and the feeling of moving through a dark gallery where one painting, one ledger page, and one web of names at a time hold the whole viewport. Every name, painting, institution, city, and credit in this build is invented. All imagery is a labelled placeholder box; you never fetch, hotlink, or imitate a real artwork.

## Goal

Build one long page, "Following a Canvas", for the fictional Vellum Atlas. The page explains, in three chapters, how millions of ownership records spanning five centuries let a reader follow a single painting from the studio that made it, through auctions, dealers, private rooms, wartime displacement, and donation, into a public collection — and then zoom out to see artists buying from artists, and dealers and patrons shaping whole collections. The reader should finish understanding that an ownership record is not paperwork: it is the social life of an object, told through the people who held it.

The page is a story first and an interface second. There is no search box, no catalogue grid, no checkout, and no account. The only persistent chrome is a fixed navigation layer: a small wordmark, an "About the Atlas" pill, three chapter dots with progress fill on the right edge, and two full-height slide-over panels (Chapters and About). Everything else is scroll.

## Rules

- One page only. No routing, no additional routes, no modal product views. Chapter dots and the Chapters panel scroll to anchored scenes on the same page.
- All copy is the fictional copy supplied in this specification. Do not add real artists, real paintings, real museums, real dealers, or real place names.
- Media is always a labelled placeholder box with a caption line beneath it. Placeholder boxes carry a short label such as "Placeholder — still life with a blue porcelain jar" and a credit line such as "Fictional collection, open licence". Never use a real image URL.
- Links that would leave the page point to `https://atlas.example/records` style addresses on the `.example` domain only. The contact address, if shown, is `hello@vellum-atlas.example`.
- Never build a cookie banner, consent bar, newsletter pop-up, age gate, or paywall. Nothing interrupts the scroll.
- Motion is scroll-scrubbed for the big scenes and time-based only for small interface transitions, exactly as listed in §8A. Where §8A says "not recorded", do not invent a duration; choose a restrained value and keep it consistent.
- Text must remain readable over imagery: narrative text blocks sit on a soft radial light halo or a solid panel, never directly on a busy placeholder.
- The page must work with JavaScript-driven animation disabled gracefully: every scene's text is present in the document in reading order, even if pinned and scrubbed layers never move.
- Respect reduced-motion preferences: with reduced motion on, scenes become a simple stacked sequence with fades removed and no pinning.

# Replica Specification

## §1 Palette and type

The palette is measured from the reference homepage's own styles and is deliberately near-monochrome, so the placeholder artwork carries all the colour. Use only these seven values anywhere in the build:

- Paper white `#fff` — page background for light scenes, text on dark scenes, panel surfaces.
- Ink black `#000` — primary text on light scenes, dark scene backgrounds, pill fills.
- Near-black `#0c0c0c` — softened black for large dark fields and footer ground, so pure black is reserved for text and pills.
- Mid grey `#636363` — secondary text, captions, credit lines, inactive chapter labels.
- Pale blue-grey `#bbbcc4` — hairlines, timeline track, inactive dot rings, placeholder box borders.
- Slate `#454754` — deep blue-grey for the network-web scene ground tint, ranking numerals, and hover states on dark.
- Soft grey `#9d9d9d` — tertiary labels, year ticks, disabled-looking metadata.

No accent colour. Emphasis comes from scale, weight, and inversion (white on black, black on white), never from hue. Placeholder boxes use a pale blue-grey border on white, or a soft grey border on near-black, with the label centred in mid grey.

Type is two families described by character, not by name. Display type is a high-contrast editorial serif with fine hairlines, tight letter-spacing around -0.03em, and line-height at 1.0; it carries the hero title, chapter titles, artist names, and the closing title. Interface and body type is a neutral grotesque sans with even stroke weight, used for navigation, labels, captions, lists, and narrative paragraphs. A monospace is not needed; tabular figures in the sans carry years and rankings.

The root font size scales with viewport width on desktop so the whole composition grows proportionally, with a floor so small windows stay legible; on narrow screens the root size steps up relative to width so body text never drops below a readable size. Display sizes, in root-relative units: hero title about 15rem on desktop and about 6.4rem on mobile, set as two stacked words; chapter and artist names in the 6rem to 8rem range on desktop, roughly halved on mobile; section headings around 4rem; narrative body between 1.4rem and 2rem depending on scene; labels and captions between 1.1rem and 1.4rem, often uppercase with slight tracking for eyebrows and credits. Line-height for body copy sits near 1.35; display lines sit at 1.0 to 1.12.

Layout rhythm: scenes are full-viewport height, pinned while their internal timeline scrubs, then released. Content columns are narrow — narrative text blocks rarely exceed about a third of the viewport width on desktop — leaving large fields of white or near-black around them. Margins are generous: at least 2rem from viewport edges for chrome, more for text.

## §2 Fixed navigation layer

A fixed layer sits above every scene, pointer-events none except on its controls. Top-left: the wordmark "Vellum Atlas" as a small stacked lockup in the sans, two lines, left-aligned, inverting colour depending on the scene beneath it (black on light scenes, white on dark). Top-right: an "About the Atlas" pill button, fully rounded, black fill with white text on light scenes and the inverse on dark; its background is a pseudo-element layer that slides/scales on hover over 800ms with a strong ease-out curve (see §8A). Right edge, vertically centred: three small chapter dots in a column. Each dot is a narrow rounded track about 0.5rem wide whose height grows when its chapter is active, with a progress fill inside showing how far through that chapter the reader has scrolled; height transitions over 800ms ease-in-out. The dots are buttons that scroll to their chapter anchor.

Two slide-over panels share the layer. The Chapters panel lists "Chapters" as a heading, then three numbered rows — 1 "Following a Painting Through Time", 2 "Artists as Collectors", 3 "Collectors, Collections and the Market" — each row with a thin progress bar under the title showing chapter completion, the title shifting horizontally on hover over 400ms. The About panel carries the heading "About the Vellum Atlas", one paragraph — "The Atlas gives open access to millions of carefully kept records documenting historic transfers of artwork ownership. Now published as linked open data, it offers the public an unmatched store of cultural-heritage data for study and exploration." — then a prominent link "Access the Vellum Atlas" with an external-link arrow glyph that grows from zero size on hover over 300ms, a sentence "The Atlas is continuously improved and extended. Learn more about our project." with "project" as an inline link, and a footer line "© Vellum Atlas Trust". Both panels are full-height, white ground, black text, with a close button whose icon is two strokes that draw/undraw via stroke-dashoffset over 800ms. Panels open from the right; only one is open at a time; opening a panel locks page scroll.

A small rotate-device notice exists for landscape phones: centred text "For the best viewing experience, please rotate your device to portrait mode." on a plain ground. It appears only in short landscape viewports and is not a dismissible banner.

## §3 Hero — two words and a promise

The first scene is a light field. Centred, the display serif title stacks two words on separate lines: "Following" over "a Canvas", at the full 15rem desktop size, black on white. Above or below the title, a small eyebrow in the sans reads "Millions of records, spanning five centuries". Beneath, a single-sentence standfirst in a larger sans size: "Here is how the Vellum Atlas is transforming research on the social life of art." At the bottom centre, a "Scroll down" button with a small downward chevron or line; clicking it smooth-scrolls to the first chapter. The wordmark and About pill are already present in the fixed layer.

On load, the title arrives from slightly smaller and transparent — scale from about 0.8, opacity from 0 — settling over 1500ms with an ease-in-out power curve, then the two words drift apart vertically as the reader begins to scroll, the standfirst fading as the first artwork placeholder rises into view. This opening is scrubbed after the initial settle: scrolling back up reverses it exactly.

## §4 Chapter 1 — Following a Painting Through Time

Chapter heading treatment: a huge index numeral "1" and the chapter title "Following a Painting Through Time" in display serif, with the active chapter dot filling. The chapter follows one fictional painting: "Still Life with a Blue Porcelain Jar" by the fictional painter Mara Venn, dated 1669 in the story.

Scene 1, the painting: a large centred placeholder box labelled "Placeholder — still life with a blue porcelain jar, Mara Venn" with caption "Still Life with a Blue Porcelain Jar, Mara Venn" and credit "Gift of the Halden family, Halden City Museum of Art, open licence". The placeholder starts zoomed in (scale about 1.5) and settles to full view as the scene scrubs, then shrinks and fades as the narrative begins. Narrative text blocks appear one at a time beside or over a soft radial halo: "In 1669, painter Mara Venn painted Still Life with a Blue Porcelain Jar."; "Venn worked in a busy trading port, where luxurious imports — like the blue porcelain jar, a glass goblet, and a patterned rug shown in her painting — circulated widely and signalled cosmopolitan taste."; "For the next two centuries of its existence, it is hard to know much about how and where this painting travelled."

Scene 2, the ledger: a placeholder for an archival ledger page, labelled "Placeholder — dealer stock-book page", with an expand control in its top-left corner (a rounded square button, 4rem, with an expand icon). The expand control and its icon fade/rotate on hover over 300ms; activating it opens the ledger larger, and its caption — "Halden & Co. painting stock book 9, page 76, 1943–1952. Vellum Atlas Research Library." — fades in over 500ms after a 1000ms delay. Around it, text blocks continue the story: "In 1864, it was sold at auction in the capital, but the name of the buyer remains unknown."; "In 1936, it was part of an art exhibition in the port city. A label on the back of the painting shows it was lent by the dealer E. Brandt."; "Sometime between 1936 and 1944, the painting travelled across the ocean with a couple fleeing their home city."; "Ongoing research at the museum where the painting now lives seeks to clarify the movements of artworks during periods of conflict, when many works were taken from their rightful owners."; "In 1944, the famous dealership Halden & Co. purchased the painting."; "The following year, Halden & Co. sold it to a private buyer, who donated it to the city museum the same year. Records show her full name — often hidden behind a husband's name, women collectors played a major role in forming many public collections."

Scene 3, the timeline bar: fixed near the bottom of the viewport during this chapter, a horizontal timeline about 46rem wide, centred, with year ticks 1669, 1700, 1864, 1936, 1940, 1944. A progress fill advances with scroll; the current year label enlarges or darkens while others stay soft grey; the bar's colour transitions over 200ms when the scene ground inverts. A closing text block for the chapter reads: "Studying an object's trajectory — from the moment it is created, then as it moves between new owners or custodians, and eventually is lost, destroyed, or reaches its present location — is the ownership researcher's job."

## §5 Chapter 2 — Artists as Collectors

The ground inverts to near-black for much of this chapter. Opening text: "The hundreds of thousands of transactions in the newly reconfigured Vellum Atlas form a complex web of relationships between objects, people, events, places and time." Behind or around the text, a network visualisation placeholder: a labelled box "Placeholder — network web of objects, people, events, places" with thin slate lines and small white nodes, gently zooming as the scene scrubs; nodes near the pointer are repelled slightly (the exact pointer physics are not recorded — keep the effect subtle or omit it). Follow-up text: "Through it, we can see that painters acquired works from fellow artists, and often how much they paid for them."

Artist-to-artist scenes repeat a pattern three times: two huge display-serif names, a painting placeholder with caption and credit, and one or two narrative lines. First pair: "In 1892, Tomas Rey purchased The Milk Jug by Ana Sorel at her first solo show. Both were active members of the same artistic circle." Names "Ana Sorel" and "Tomas Rey" appear at display size; caption "The Milk Jug, Ana Sorel — private collection". Second pair, three centuries earlier: "Three hundred years earlier, artist Corin Hale was the young painter Dario Voss's first teacher, and obtained two of the artist's most famous paintings. The paintings and others were seized — perhaps on trumped-up charges — by a powerful cardinal in 1607, and still reside in the same gallery today." Two placeholders side by side, captions "Boy with a Basket of Fruit, Dario Voss" and "Self-Portrait as a Bacchant, Dario Voss", each with a fictional gallery credit. Third thread, a chain of owners for one painting: a vertical list of names appears one by one — painter, then a sequence of collectors, dealers, and a wartime seizure — "Years later, the painting was looted during the war", then "After the war, the painting was returned to the family's heirs, who sold it at auction in 1951. It was eventually purchased by a public museum in 1988." Caption: "The Piebald Horse, Pietr Lind — public museum, open licence".

Husband-and-wife scene: two portrait placeholders side by side, labelled "Placeholder — portrait of the painter" and "Placeholder — portrait of her husband", each about 20vh tall, fading and shifting over 500ms as the scene scrubs. Text: "As the art market professionalised, artists also acted as art dealers and experts. Husband to the renowned painter Elise Moreau, artist Jean Moreau capitalised on the appeal of seventeenth-century painting among eighteenth-century buyers, and organised auctions where this painting changed owners many times." Captions credit fictional collections with open-licence lines.

## §6 Chapter 3 — Collectors, Collections and the Market

Back on a light ground. This chapter is list-driven. First, a roll of patrons: rows pairing a name with a one-line role — for example "Thomas Grey — oil magnate, founder of the Grey Museum", "Henry Falk — industrialist, founder of the Falk Collection", "Joseph Hirn — financier, founding donor of the Hirn Museum", "Andrew Vale — financier, founding donor of a national gallery", "Samuel Corso — businessman, founding donor of a national gallery", "Robert Ellery — businessman, founder of the Ellery Institute", "Clara Ryan — publisher and donor", "Norton Bell — businessman, founder of the Bell Museum", "Samuel Marxen — architect and donor", "Lizzie Brandt — collector, founder of a museum of modern art". Rows fade in over 600ms ease-out as the scene scrubs, with hairline separators in pale blue-grey and a large soft index numeral behind the list fading over 500ms.

Second, a roll of middlemen with the same treatment: "Jean Moreau — painter, art critic and dealer", "Alexandre Paillet — auctioneer and art dealer", "James Christo — auctioneer, founder of an auction house", "Harry Philipsen — auctioneer, founder of an auction house", "Philippus van der Schleyer — engraver and art dealer". Narrative between the lists: "In addition to acquiring paintings through purchase, museums are often supported by donations from individual patrons. The Atlas makes these patterns visible, even across collections." and "Within acquisition records, a few famous collectors spring up often. Additionally, middlemen like Moreau and other historical actors have had an even greater impact on the trajectories of those artworks worldwide."

Third, a ranking: heading "Collections most mentioned in the Atlas", then ten numbered rows, numeral in slate, name in sans, city beneath in mid grey — all fictional: 1 National Gallery, Varenne; 2 Palais Collection, Varenne; 3 City Museum of Art, Halden City; 4 State Gallery, Noordhaven; 5 Halloway Collection, Varenne; 6 Winter Palace Museum, Northport; 7 Graven House, Gravenstad; 8 Vellum Museum, Halden City; 9 Royal Collection, Varenne; 10 National Gallery of Art, Capital City.

Closing statistics for the chapter, as large display numerals with short text: "Nearly 40% of all museum artworks identified in the Atlas are linked to these major art-market players. Atlas data reveals the scale and complexity of their collective influence." Then: "But, to date, artworks identified in museums only make up about 1% of Atlas data. The vast majority sit outside museums, in non-public collections, or in whereabouts unknown." Then: "The Atlas represents a window into a vast and growing universe of data available on our shared cultural heritage. As more data becomes available, researchers continue to uncover fascinating stories as they seek to understand humanity's infinitely complex relationship with art."

## §7 Closing — resources and credits

Final scene, light ground. Eyebrow "The Vellum Atlas", then a display-serif statement: "A powerful multimodal lens into the geopolitical forces guiding ownership research." Under a "Resources" heading: "Explore objects from this website in the Vellum Atlas database." as a link, then three resource rows, each a small placeholder thumbnail plus title — "Still Life with a Blue Porcelain Jar", "The Milk Jug", "The Piebald Horse" — the thumbnail wrap and image transitioning over 500ms on hover. Then "Learn more about the Vellum Atlas initiative" as a link.

Credits follow in small sans, grouped: "Experience by Vellum Atlas" with six invented names; "Design and Development by Studio Northlight" with ten invented names; "Special Thanks" with a paragraph of invented names and institutions; and a long acknowledgement paragraph listing fictional lending collections. Footer line: "© Vellum Atlas Trust" and the contact `hello@vellum-atlas.example`. The chapter dots show all three chapters complete.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet transitions, then script literals. Scrubbed timeline values are proportions of scroll, not wall-clock milliseconds, and are marked as such. Anything not observed is "not recorded" — do not invent a number for it.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero title | Opacity 0 to 1, scale about 0.8 to 1 | 1500ms | power3.inOut (script literal) | JS literal |
| Scroll (scrubbed) | Hero title words | Words drift apart vertically, standfirst fades | scrubbed, not recorded in ms | none (linear scrub) | JS literal |
| Scroll (scrubbed) | Chapter 1 painting placeholder | Scale about 1.5 to 1, then shrink and fade | scrubbed; settle segment 1200ms in timeline units | power2.out, then power2.in | JS literal |
| Scroll (scrubbed) | Network web placeholder | Zoom-in progress, then fade; node repel radius grows | scrubbed, not recorded in ms | power2.out / power2.inOut | JS literal |
| Scroll (scrubbed) | Timeline bar fill and year labels | Progress 0 to 1 across chapter; active year emphasised | scrubbed, not recorded in ms | none (linear scrub) | JS literal |
| Scroll (scrubbed) | Narrative text blocks | Fade and rise into place, one at a time | not recorded | not recorded | live impression |
| Hover / scene change | Pill and breakout button background layers | Transform slide/scale of fill layer (rendered repeatedly in both viewports) | 800ms | cubic-bezier(.215,.61,.355,1) | rendered capture |
| Hover | Breakout/expand button background | Transform of fill layer | 800ms | cubic-bezier(.215,.61,.355,1) | measured CSS |
| Chapter change | Chapter dot track | Height grows for active chapter (rendered in both viewports) | 800ms | ease-in-out | rendered capture |
| Hover | Chapters panel row title | Horizontal transform shift | 400ms | cubic-bezier(.25,.46,.45,.94) | measured CSS |
| Panel open/close | Close icon strokes | Stroke-dashoffset draw/undraw | 800ms | cubic-bezier(.455,.03,.515,.955) | measured CSS |
| Image load / scene enter | Picture placeholders with fade | Opacity 0 to 1 | 500ms | default ease (unspecified) | measured CSS |
| Hover | Ledger expand control | Opacity fade | 300ms | cubic-bezier(.25,.46,.45,.94) | measured CSS |
| Hover | Ledger expand icon | Transform (rotate/scale) | 300ms | cubic-bezier(.25,.46,.45,.94) | measured CSS |
| Ledger open | Ledger caption | Opacity 0 to 1 after delay | 500ms, delay 1000ms | cubic-bezier(.25,.46,.45,.94) | measured CSS |
| Scene ground change | Timeline bar | Colour transition | 200ms | default ease (unspecified) | measured CSS |
| Scroll (scrubbed) | Husband-and-wife portraits | Opacity and transform | 500ms | cubic-bezier(.39,.575,.565,1) | measured CSS |
| Scroll (scrubbed) | List rows and separators (Chapter 3) | Opacity 0 to 1 | 600ms | ease-out | measured CSS |
| Scroll (scrubbed) | Large index numeral behind lists | Opacity 0 to 1 | 500ms | ease | measured CSS |
| Scroll (scrubbed) | Radial halo behind text blocks | Opacity 0 to 1 (rendered on desktop) | 500ms | ease-in-out | rendered capture |
| Hover | External-link arrow glyph | Size/visibility grows from 0 (rendered in both viewports) | 300ms | ease | rendered capture |
| Hover | Footer resource thumbnail | Wrap and image transition (all properties) | 500ms | ease | measured CSS |
| Chapter/progress change | Small status text swap | Rise 18px and fade in; old text drops and fades out | 500ms | power1.out | JS literal |
| Smooth scroll | Whole page | Inertial smooth scrolling driving scrubbed scenes | not recorded | not recorded | JS literal (library present) |
| Click "Scroll down" | Page scroll to Chapter 1 | Animated scroll | 1500ms | not recorded | JS literal |
| Scroll (scrubbed) | Index numerals and credit icons | Colour, border-colour, background and visibility state changes (rendered in both viewports) | 200ms | ease | rendered capture |
| Pointer move | Network nodes | Repel from pointer | not recorded | power2.inOut for radius intro (1000ms) | JS literal |

No CSS keyframe animations were measured on the homepage; all continuous motion is script-driven and scroll-scrubbed. Do not add looping decorative animation.

## Responsive

The reference layout switches at a 900px breakpoint: at or below 900px wide, the composition is the mobile layout; above it, desktop. Further measured breakpoints exist at 768px and for very tall viewports, but 900px is the structural one. On mobile, the hero title drops to about 6.4rem and stacks, chapter and artist names roughly halve, narrative text blocks widen to most of the viewport width, the timeline bar narrows and its year labels shrink, portrait placeholders stack or shrink to about 20vh tall, and the chapter dots remain on the right edge but smaller. The rotate-to-portrait notice covers short landscape phones.

Honest limits: capture evidence for this specification covers desktop 1440x900 and mobile 390x844 viewports; intermediate widths between 901px and 1440px, and very large displays above 1600px, follow the proportional root-font scaling but were not individually verified scene by scene. Tablet portrait around 768–900px uses the mobile layout by breakpoint; whether every pinned scene fits without overlap at that size is not recorded. Landscape phones are handled only by the rotate notice.

## What does not exist

- No search, filter, or catalogue browsing interface; the database itself lives behind an external `.example` link.
- No artwork detail pages, lightbox gallery, or zoom viewer beyond the ledger expand control.
- No user accounts, sign-in, saved items, or comments.
- No newsletter form, cookie banner, consent bar, or pop-up of any kind.
- No pricing, tickets, shop, or donation flow.
- No footer sitemap; the page ends with resources, credits, and one copyright line.
- No looping background video and no autoplaying audio.
- No dark-mode toggle; light and dark scenes are authored per chapter.

## Build

Build a single static page with semantic landmarks: a fixed navigation layer, a main element containing hero, three chapter sections with anchored ids, and a closing section. Use a scroll-driven animation library with scrubbed, pinned timelines for the hero, painting zoom, ledger, network web, artist scenes, and list reveals; use an inertial smooth-scroll layer feeding the same scroll position, and disable both under reduced-motion. Implement the fixed chrome, panels, dots with progress fill, timeline bar, and all hover transitions in plain CSS using the durations and easings in §8A. Placeholder media are bordered boxes with centred labels and caption/credit lines beneath; keep aspect ratios roughly 4:3 for paintings, 3:4 for portraits, and wide 16:9 for the ledger and network web. Colour-invert the fixed chrome based on the active scene (track scene ground with an intersection observer or the timeline callbacks). Keep all fictional copy exactly as specified; links use `.example` addresses only.

## Verify

- Scroll the full page at 1440x900: hero title settles, words part on scroll, Chapter 1 painting zooms and yields to text blocks, ledger expands with delayed caption, timeline years advance 1669 to 1944, chapter dots fill in order.
- Open and close both panels; confirm scroll locks while a panel is open, close icon strokes animate, chapter rows shift on hover and scroll to their anchors.
- Confirm Chapter 2 inverts to near-black, artist names reach display size, portraits fade/shift, and Chapter 3 lists and ranking reveal with hairlines intact.
- Check the closing resources, credits, and copyright line; confirm every link uses a `.example` address and no real name, institution, or artwork appears anywhere.
- Resize to 390x844: hero stacks at the smaller size, text blocks widen, timeline fits, dots remain usable, nothing overlaps the fixed chrome.
- Rotate to a short landscape phone size and confirm the rotate notice appears.
- Enable reduced motion and confirm the page becomes a readable stacked document with all copy present.
- Confirm no cookie banner, pop-up, or looping animation exists, and that only the seven palette values from §1 appear in the styles.
