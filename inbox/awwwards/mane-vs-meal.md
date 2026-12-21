---
title: Mane vs Meal — The Competitive Eater With the Impossible Appetite
sourceUrl: https://www.beardmeatsfood.co.uk/
siteType: Food & Drink
author: tole
tags: competitive eating, video channel, podcast, bold typography, dark
---

# Mane vs Meal — The Competitive Eater With the Impossible Appetite

## Role

You are a senior front-end engineer and visual designer building a single-page promotional homepage, plus one static companion panel, for a fictional competitive eater and video creator called Bram Hollis, whose show is named Mane vs Meal. You work from this specification alone. You do not fetch, copy, or imitate any real person's name, likeness, channel name, handle, logo, mascot artwork, platform name, store name, agency credit, copy, thumbnail, portrait, or legal text. Every name, person, count, episode, video title, quotation, and contact detail in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained page that feels like a loud poster for an appetite: a near-black page, enormous pale condensed uppercase lettering stacked three lines high, a bright yellow-green zigzag accent cutting between sections, small outlined pill tags, a cheerful mascot illustration placeholder, and white pill buttons. The page opens with a slim header — a round menu button at the left, a small wordmark, and a shop button at the right — then the giant hero wordmark with two small tags and two buttons leading, in spirit, to the videos and the podcast. Below a zigzag divider, a subscriber section shows four tilted-feeling image cards in two columns beside a huge animated follower count and a subscribe button. A recent-videos section follows with a grid of placeholder video cards. Then a podcast section presents two portrait cards with name tags, three round platform-icon buttons, and decorative zigzag shapes. The page ends with a bright white footer carrying three link columns, another enormous wordmark, and a quiet credit line; beneath it, one static panel represents the companion podcast page, with its heading, a visible description paragraph, the same three icon buttons, and an empty episode-feed area. The mood is brash, funny, and confident — a fairground challenge poster rendered with clean modern spacing — never corporate, never muted, never a loader or a gate. Motion is springy and theatrical: the hero assembles on load, cards pop in with an elastic overshoot as they scroll into view, the follower count ticks upward, and two decorative shapes turn very slowly forever.

## Rules

- Fictionalise everything: the show is Mane vs Meal, the eater is Bram Hollis, and his podcast co-host is Jude Marlow. Do not name any real video platform, audio platform, podcast platform, social network, store, agency, or country of origin as if it belonged to this show. Generic words such as "video channel", "audio platform", "podcast platform", "socials", "shop", and "subscribers" are fine.
- One page only: the homepage, with the companion podcast page represented as one static panel below the footer. Do not build a working shop, checkout, sign-up flow, account area, search, comment system, or video player. Every button and link is an inert placeholder; clicking must not leave the page, subscribe anyone, or start a purchase.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, age gate, or enter gate: the page loads straight into the hero.
- No real photography, portraits, logos, mascot artwork, thumbnails, badge artwork, or video files. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption describing what would sit there (for example "Placeholder: mascot illustration"). Never hotlink an image and never embed an external video or feed widget.
- All links are inert placeholders pointing at example destinations such as `https://manevsmeal.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@manevsmeal.example`.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; shadows, tints, and secondary tones may be derived by opacity over the listed colours or described in words.
- Typography is described by character, not by proprietary family name: a heavy condensed uppercase display face for the wordmark and section headings, and a plain, friendly sans-serif for body text, labels, and buttons, both from system or open font stacks.
- Motion timings come only from the Motion Table in §10. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the load sequence, scroll reveals, elastic pops, count-up, floating mascot, and slow rotations are all disabled and content is simply visible at its final state, with the follower count shown at rest.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states on the dark page and the white footer, sufficient contrast for body text, alt-style captions on placeholder boxes, a real button for the menu with its expanded state announced, and decorative zigzags and shapes hidden from assistive technology.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the menu, the count-up, and the scroll reveals. No frameworks, no external requests, no analytics, no tracking pixels, and no embedded credentials or keys of any kind.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Black `#000` — the page and hero background, the deepest field on the page, and the text colour on white buttons and on the white footer.
- White `#fff` — the primary text on black, the pill buttons on the dark hero, the footer background, and the card surfaces that need to lift off the dark page.
- Acid yellow-green `#e0ff00` — the signature accent: the zigzag divider strips, small highlights, focus rings on the dark page, and the spark that keeps the black from feeling funereal. Used in sharp, narrow doses, never as a large field behind body text.
- Soft near-black `#1a1a1a` — raised panels and card backing on the black page, where pure black would swallow an edge.
- Warm off-white `#fafafa` — the pale tone of the giant wordmark and large headings, a fraction softer than pure white.
- Pale grey `#dfdfdf` — the hover fill for white buttons, easing them down from pure white, and quiet hairlines on light surfaces.
- Dark grey `#222` — secondary surfaces, muted panels, and the hover fill for dark buttons on the white footer.

Colour behaviour: the page is black from header to podcast section, with pale text and the acid zigzag as the only saturated note besides small red platform-icon shapes described in words — build those icon discs from a plain red described in words or from the accent, never from an invented hex. The footer inverts completely: white ground, black text, dark buttons. Buttons on the dark page are white pills with black text that ease toward pale grey on hover; buttons on the white footer are dark pills that ease toward dark grey. Nothing gradients; every field is flat, and depth comes from scale and contrast rather than shadow.

Typography, by character:

- Display: a very large, heavy, condensed sans-serif, always uppercase, with tight line-height around three-quarters of the font size so stacked lines nearly touch. The hero wordmark is enormous — measured at 16.5rem at desktop width, fluidly scaled — with section headings measured at 7.5rem and smaller display headings at 5rem. It should feel like lettering painted on a fairground hoarding: tall, narrow, and unapologetic.
- Body: a plain, friendly sans-serif at a comfortable reading size, base measured at 1.25rem and scaling fluidly with the viewport, line-height around 1.5, pale on black and black on the white footer. Sentences are short, warm, and plain-spoken.
- Labels and tags: small sans-serif in pill outlines with a thin pale border; the two hero tags sit like stickers slapped onto the poster, very slightly rotated in spirit. Name tags under the podcast portraits are small bold labels on pale chips.
- Buttons: medium-weight sans-serif, sentence case for the hero and shop buttons, full uppercase with letter-spacing for the subscribe button. Footer links are small sans-serif at reduced opacity, brightening to full on hover.
- The follower count is set in the display face at heading scale, tabular in feel, so the digits do not jitter as they climb.

Layout rhythm: a wide content column with generous side margins on desktop; sections separated by the acid zigzag strip and large vertical padding; the hero left-weighted with the mascot to one side; the subscriber cards in two columns; the podcast portraits side by side. Corners are rounded — pill buttons and tags, image cards and portrait cards with a measured radius in the region of 0.75rem, round menu and icon buttons. The zigzag is the page's signature divider: a repeating sharp-toothed strip, drawn as an inline vector shape, running the full width between major sections.

## §2 Header and full-screen menu

A slim header sits at the top of the black page. At the left, a round menu button carrying a three-line hamburger glyph; near it, a small wordmark reading "Mane vs Meal" as text (a placeholder for logo artwork, never an image file); at the right, a white pill button labelled "Shop". A zigzag divider strip in the acid accent runs along the bottom edge of the header area. The header itself is part of the load sequence, sliding and fading in (see §10).

The four navigation links — Home, Videos, Podcast, Shop — live inside a full-screen menu panel that starts closed and hidden. Clicking the menu button opens the panel: it slides in from above, the four links appear in large display type fading up to a resting partial opacity, and the hamburger lines morph into a cross (see §10 for the measured timings). Hovering a navigation link brings it to full opacity; hovering its text eases the same way on a slightly slower measured timing. Clicking the menu button again, or pressing Escape, closes the panel and restores the hamburger. The links themselves are inert placeholders pointing at `#` anchors or `.example` paths; the shop link must not open any real store. The menu button is a real button with an accessible label and an announced expanded state, and focus moves sensibly into and out of the open panel. Under reduced motion the panel simply appears and disappears without sliding.

## §3 Hero — the giant wordmark

The hero is black and poster-loud. The wordmark "Mane vs Meal" is stacked in three lines — "Mane", "vs", "Meal" — in the enormous condensed display face, pale off-white, uppercase, lines nearly touching, occupying most of the first viewport's height. Two small outlined pill tags are slapped onto the composition like stickers: one reading "feast crew" and one reading "let's tuck in". A star shape and a splash shape, drawn as simple inline vector marks in the accent and pale tones, decorate the lettering. To one side sits the mascot: a large placeholder panel captioned "Placeholder: mascot illustration — a grinning eater with an enormous mane of hair", in a flat raised tone with rounded corners, gently floating up and down once it has arrived (see §10). Two decorative zigzag shapes flank the hero and turn extremely slowly in opposite directions (see §10); they are pure decoration and hidden from assistive technology.

Beneath the wordmark, two white pill buttons sit side by side: "Videos" and "Podcast", each with a small generic play or microphone glyph drawn in CSS or inline vector shapes — never a real platform logo. Both are inert placeholders. On hover their white fill eases toward pale grey (see §10). A short supporting line in the small sans may sit under the buttons, along the lines of "One man, one mane, and every impossible plate the road can offer." Keep it to one sentence, invented for this fictional show, with no claim about any real ranking, record, or country.

The whole hero assembles on load (see §10): the header and zigzag banner arrive first, the wordmark lines fade and rise with a quick stagger, the mascot grows into place, the star, splash, and tags pop in with an elastic overshoot and a slight rotation, the buttons rise last, and the side shapes slide in from the edges. There is no loader before any of this; the first paint is the black page and the assembling poster. Under reduced motion everything is simply present at its final state.

## §4 Subscriber section — the count

Below the hero's zigzag divider, the subscriber section pairs imagery with a number. Four image cards sit in two columns on desktop — placeholder panels captioned, for example, "Placeholder: challenge photo — an oversized burger", "Placeholder: challenge photo — a tower of pancakes", "Placeholder: challenge photo — a metre of hot dogs", and "Placeholder: challenge photo — a mountain of wings" — each with rounded corners and a flat raised-tone fill. Beside or below them, the follower count stands in the display face at heading scale, resting at the fictional figure "2,400,000", with a paraphrased line beneath along the lines of "subscribers following the feast from every corner of the map" and a white uppercase pill button labelled "SUBSCRIBE". The button is inert; it subscribes no one and opens nothing.

When the section scrolls into view, two things happen on measured timings (see §10): the four cards pop in from nothing with an elastic overshoot, in a shuffled order with a short stagger, and the count climbs from a lower starting figure to its resting fictional total over a measured two seconds with a plain linear interpolation, triggered once when about half the section is visible. The count must never fetch a live figure from anywhere; the resting number is the invented one above, and under reduced motion it is simply shown at rest with the cards already in place.

## §5 Recent videos — the placeholder feed

A section heading in the display face reads "Recent videos". Beneath it sits the video feed area: a grid of placeholder video cards, each a rounded sixteen-by-nine panel captioned "Placeholder: video thumbnail" with an invented, generic title beneath it in the small sans — for example "The Ten-Pound Breakfast Challenge", "Can One Man Finish the Giant Sharing Platter?", "Street Food Marathon: Twelve Stalls, One Afternoon", and "The Dessert Tray Nobody Has Ever Beaten". Titles must stay generic and invented; no real dish records, restaurant names, places, or view counts. A small generic play glyph may sit centred on each panel, drawn with CSS; no real platform iconography, no duration badges copied from anywhere, and no external thumbnails.

This feed is a static placeholder grid in the build: no widget loads, no video plays, and clicking a card does nothing. Any entrance or hover motion for feed cards was not recorded (see §10), so the cards are simply present, with at most an obviously generic, unclaimed hover treatment. If a "load more" affordance is included, it is an inert pill button that reveals nothing and claims nothing.

## §6 Podcast section — two portraits

A zigzag divider leads into the podcast section. Its heading, in the display face, reads "Second Helpings Podcast". Two portrait cards stand side by side: the first captioned "Placeholder: portrait of Bram Hollis" with a name tag reading "Bram", the second captioned "Placeholder: portrait of Jude Marlow" with a name tag reading "Jude". The same heading appears a second time within the section's text block, echoing the layout's doubled title treatment, and a description paragraph exists in the markup but is hidden on this homepage view — it becomes visible only in the companion panel in §8. Beneath the portraits sit three round icon-only buttons — a video-platform glyph, an audio-platform glyph, and a podcast-platform glyph, each drawn as a simple generic shape in a coloured disc (red, green, and purple described in words) with an accessible label such as "Listen on the audio platform". All three are inert placeholders; they open no real service. Two decorative zigzag shapes flank the section and turn very slowly in opposite directions, matching the hero pair.

As the section scrolls into view, its measured timeline plays (see §10): the heading words fade and rise word by word, a background vector path draws itself behind the portraits, the text lines rise, the two portraits pop in with an elastic overshoot and a settling rotation, the three icon buttons pop up in stagger, the side shapes slide in from the edges, and the two name tags pop on last with the same elastic spring. Under reduced motion the whole section is present and still, and the hidden description paragraph stays hidden on this view regardless.

## §7 Footer — the white inversion

The footer inverts the page: a white ground with black text. Three link columns stand across the top — Navigation (Home, Videos, Podcast, Shop), Socials (four generic entries labelled along the lines of "Photo feed", "Short clips", "Microblog", and "Video channel"), and Podcast (three generic entries labelled "Podcast platform", "Audio platform", and "Video platform"). Every link is an inert placeholder at reduced opacity, brightening to full opacity on hover over the measured timing (see §10); no real network names, handles, or badge artwork appear anywhere. Beneath the columns, the wordmark "Mane vs Meal" returns at enormous display size in black, echoing the hero. A quiet bottom line carries an invented copyright notice for the fictional show with the current year, a "Privacy Policy" placeholder link, and a credit along the lines of "Website by Studio Bramble" — an invented studio name — all pointing at `.example` destinations or `#` anchors. The credit link shares the footer links' measured opacity hover. There is no newsletter form, no email capture, and no chat widget in the footer or anywhere else.

## §8 Companion panel — the podcast page

Below the footer, one static panel represents the companion podcast page, sharing the page's black ground so it reads as a second view rather than a second site. It carries the heading "Second Helpings Podcast" in the display face, then the description paragraph made visible here, written for this fictional show along these lines: Bram Hollis and Jude Marlow sit down each week for an unhurried chat about whatever has caught their attention, joined now and then by a guest or two, with food never far from the conversation. Keep it to two or three invented sentences; do not reproduce any real programme description. The same three round platform-icon buttons follow, inert as before, then an empty episode-feed area: a bordered container captioned "Placeholder: episode feed", holding no episodes, loading nothing, and claiming no schedule. Two decorative zigzag shapes close the panel. The shared header and footer are shown once on the page, not repeated inside the panel, and the panel introduces no form, player, or working link of its own.

## §9 Imagery and placeholder treatment

Every image area on the page is a placeholder media box: a flat panel in a raised tone from the palette, rounded corners where the layout calls for them, a hairline edge where it needs separation from the black, and a centred caption in the small sans naming what would sit there. The inventory is: the small header wordmark as text, the hero mascot panel, the four subscriber challenge cards, the placeholder video thumbnails, the two podcast portrait cards, and the footer wordmark as text. No photograph, illustration file, logo artwork, thumbnail, or badge is loaded from anywhere; there are no external requests of any kind. Decorative stars, splashes, and zigzags are drawn shapes — inline vector or CSS — in the accent and pale tones, marked decorative for assistive technology. Captions stay honest and generic: they describe an invented scene, never a real person, place, dish record, or event.

## §10 Motion Table

Motion is limited to the rows below. Durations and easings are measured values; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. Spring easings are written in the measured form `elastic.out(1, 0.5)` and the measured power easings as `power2.out` and `power1.in`; implement them with equivalent easing curves or a tiny script, without importing a library.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Header and banner entrance | Page load | Header bar, then the zigzag banner strip | 700ms each | Banner overlaps the header by 500ms | power2.out | Each fades in while settling down from a raised offset. No loader precedes it. Disabled under reduced motion. |
| 2 | Hero wordmark entrance | Page load | The three stacked wordmark lines | 1000ms | 50ms stagger between lines | power2.out | Lines fade in while rising about 50px into place. |
| 3 | Mascot entrance | Page load | Hero mascot placeholder panel | 1000ms | 0ms | power2.out | The panel grows from nothing to full size. |
| 4 | Star and splash pop | Page load | Star shapes, then splash shapes | 1000ms | 100ms stagger for stars; 250ms stagger for splashes | elastic.out(1, 0.5) | Shapes scale from zero with a fade and a settling rotation — about a quarter turn for stars, an eighth turn for splashes. |
| 5 | Hero tag pop | Page load | The two outlined pill tags | 1000ms | 100ms stagger | elastic.out(1, 0.5) | Tags scale from zero with a fade and a small settling rotation, landing like stickers. |
| 6 | Hero button entrance | Page load | The Videos and Podcast pill buttons | 600ms | 200ms stagger | power2.out | Buttons fade, rise, and scale from zero into place. |
| 7 | Hero shape slide-in | Page load | The two decorative zigzag shapes | 800ms | 0ms | power2.out | Shapes slide in from beyond the left and right edges. |
| 8 | Mascot float | Continuous, after entrance | Hero mascot placeholder panel | 1000ms, repeating with a yoyo | 0ms | power1.in | The panel drifts about 7px vertically and back, forever, very gently. Still under reduced motion. |
| 9 | Shape slow rotation | Continuous, from load | Hero and podcast decorative zigzag shapes | 30000ms per full turn, infinite | 0ms | linear | Each pair turns in opposite directions, one full turn per half minute — barely perceptible. Removed under reduced motion. |
| 10 | Menu open and close | Click on the menu button | Full-screen menu panel, navigation links, hamburger lines | Panel 800ms; links 600ms; lines 300ms, 300ms, 300ms, inner fade 200ms | 100ms stagger between links | power2.out | The panel slides in from above; links fade up to a resting partial opacity; the hamburger morphs into a cross. Closing reverses the same timings. Instant under reduced motion. |
| 11 | Navigation link hover | Hover or focus | Navigation links and their text | 300ms for the link; 400ms for the link text | 0ms | power2.out | Opacity rises from the resting partial value to full, and returns on leave, on the same timings both ways. |
| 12 | Menu button hover | Hover or focus | Round menu button | 200ms | 0ms | ease | The button's background colour eases to a darker neutral. |
| 13 | Button hover | Hover or focus | Pill buttons throughout | 300ms | 0ms | ease | White buttons ease toward pale grey; dark buttons on the white footer ease toward dark grey. |
| 14 | Subscriber card pop | Scroll, section top reaches 60% of viewport | The four challenge image cards | 1500ms | 200ms stagger, shuffled order | elastic.out(1, 0.5) | Cards scale from zero and fade in with a springy overshoot. Present and still under reduced motion. |
| 15 | Follower count-up | Scroll, section about half visible, once | The large follower count | 2000ms | 0ms | linear | The count interpolates frame by frame from a lower starting figure to the resting fictional total of 2,400,000. It fetches nothing. Shown at rest under reduced motion. |
| 16 | Podcast heading words | Scroll, section top reaches 60% of viewport | Podcast heading, split into words | 1000ms | 150ms stagger | power2.out | Words fade in while rising about 1rem. |
| 17 | Podcast background draw | Scroll, same trigger | Background vector path behind the portraits | 1200ms | 0ms | power2.out | The path's stroke draws itself from full offset to zero, alongside the heading. |
| 18 | Podcast text lines | Scroll, same trigger | Podcast text block lines | 1000ms | 200ms stagger | power2.out | Lines fade in while rising about 1rem. The hidden description paragraph stays hidden on the homepage view. |
| 19 | Podcast portrait pop | Scroll, same trigger | The two portrait cards | 1200ms | 200ms stagger | elastic.out(1, 0.5) | Portraits scale from zero, fade in, and settle from a 20-degree rotation. |
| 20 | Podcast icon button pop | Scroll, same trigger | The three round platform-icon buttons | 1000ms | 150ms stagger | power2.out | Buttons fade in, scale from zero, and rise about 1rem, in stagger. |
| 21 | Podcast shape slide-in | Scroll, same trigger | The two decorative zigzag shapes | 1500ms | 0ms | power2.out | Shapes slide in from the sides with a quarter-turn rotation settling flat, then join the slow rotation of row 9. |
| 22 | Podcast name tag pop | Scroll, same trigger | The Bram and Jude name tags | 1500ms | 200ms stagger | elastic.out(1, 0.5) | Tags scale from zero, fade in, and settle from a 20-degree rotation, landing last. |
| 23 | Footer link hover | Hover or focus | Footer column links and the credit link | 300ms | 0ms | ease | Opacity rises from its resting reduced value to full. |
| 24 | Video feed card entrance | Scroll | Placeholder video cards | Not recorded | Not recorded | Not recorded | The feed is a static placeholder grid in this build; cards are simply present. Do not invent a reveal duration. |
| 25 | Video card hover | Hover | Placeholder video cards | Not recorded | Not recorded | Not recorded | No measured hover scale is claimed; keep any hover treatment obviously generic or none at all. |

General motion character: theatrical but controlled. Entrances are quick fades and rises; anything that pops — tags, stars, cards, portraits, name tags — springs with the same elastic overshoot; the count climbs steadily for two seconds; and the only perpetual motions are the mascot's gentle float and the half-minute shape rotations. There is no parallax, no scroll-jacking, no pinned sequence, and no marquee.

## §11 Responsive behaviour

The layout was verified at a desktop size only; no phone layout was observed, so design fluidly for narrow screens without claiming they were checked. Measured breakpoints sit at 991px, 767px, and 479px, with fluid type scaling beyond them: the display wordmark steps down from 16.5rem to 8rem at or below 991px and to 6.5rem at or below 767px, section headings from 7.5rem to 5rem and then 4rem, and the base font size scales with the viewport. Follow that spirit: the wordmark always fills the width without overflowing, the mascot moves below the wordmark on narrow screens, the subscriber cards keep two columns until they must stack, the video grid drops from multiple columns to two and then one, the podcast portraits stack with their name tags attached, and the footer columns wrap above the giant footer wordmark. The full-screen menu and its large links work at every width. Touch targets on the narrow layout are at least 44px tall, the zigzag strips and rotating shapes are clipped by the page, and there is no horizontal scrollbar at any width.

## §12 What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, intro loader, splash screen, preloader percentage, age gate, or enter gate.
- No working shop, checkout, subscription, sign-up, account, search, or comment system.
- No video player, embedded feed widget, episode player, or external media of any kind.
- No real logos, mascot artwork, portraits, photographs, thumbnails, or badge artwork; placeholder media boxes and drawn shapes only.
- No real person, channel, handle, platform, social network, store, agency, ranking, record, or country names; no real legal text or privacy policy.
- No live follower count, view counts, analytics, tracking pixels, or embedded keys.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, testimonial carousel, pricing table, or scrolling marquee.
- No external fonts from a proprietary foundry, no icon font, and no third-party scripts.

## §13 Build

Deliver one self-contained HTML file. Structure it semantically: a header with the menu button, text wordmark, and shop button; the full-screen menu as a labelled navigation region; a main element containing the hero, subscriber, recent-videos, and podcast sections with labelled headings; a footer with the three link columns, giant wordmark, and credit line; and the companion podcast panel as a final section. Style with embedded CSS using custom properties for the seven measured hex values from §1, fluid type scaling, and the measured breakpoints from §11. Draw the zigzag strips, stars, splashes, and decorative shapes as inline vector shapes in the accent and pale tones, marked decorative. Implement the load sequence, menu timeline, count-up, and scroll reveals with a small vanilla script and CSS transitions or keyframes using the exact durations, delays, staggers, and easings from the Motion Table; trigger scroll reveals with an IntersectionObserver at the stated thresholds, run the count-up once over 2000ms with linear interpolation to the fictional resting total, and disable every animation under `prefers-reduced-motion`, where all content — including the count at rest — is simply visible. The podcast description paragraph is hidden in the homepage section and visible in the companion panel. All placeholder media boxes are divs with a flat palette fill, rounded corners where specified, and a centred caption. All links point to `#` anchors or `https://manevsmeal.example/` paths; the only email shown anywhere is `hello@manevsmeal.example`. No external requests of any kind.

## §14 Verify

Before finishing, check the build against this list:

- The page loads straight into the assembling hero with no loader, banner, gate, or announcement bar; the header and banner arrive over 700ms, the wordmark lines rise over 1000ms with a 50ms stagger, and the tags, stars, and splashes pop with the elastic spring.
- The mascot panel floats about 7px on its 1000ms yoyo cycle and the decorative shapes turn once per 30000ms in opposite directions; both stop under reduced motion.
- The menu button opens the full-screen panel over 800ms with links staggering in over 600ms and the hamburger morphing into a cross; Escape and a second click close it; every link inside is inert.
- The subscriber cards pop in elastically over 1500ms in shuffled order, and the count climbs linearly over 2000ms to the fictional 2,400,000, fetching nothing.
- The recent-videos grid is a static placeholder grid with invented titles, no player, no widget, and no claimed entrance or hover timing.
- The podcast timeline plays on scroll — heading words, background draw, text lines, elastic portraits, icon buttons, sliding shapes, elastic name tags — on the measured timings, and the description paragraph stays hidden on the homepage view while showing in the companion panel.
- Buttons ease their background over 300ms on hover, the menu button over 200ms, navigation links over 300ms and 400ms, and footer links brighten over 300ms.
- Only the seven measured hex values from §1 appear as brand colours; every other tone is an opacity derivation or described in words.
- The display type is heavy, condensed, uppercase, and enormous; body copy is a plain friendly sans; the wordmark appears in the hero and again, inverted, in the white footer.
- Every image area is a captioned placeholder box or drawn shape; there are no external image, font, script, stylesheet, or feed requests.
- No real person, channel, platform, network, store, agency, or country names appear anywhere; the fictional show is Mane vs Meal throughout, and contacts use `.example`.
- At desktop width the two-column subscriber cards, video grid, side-by-side portraits, and three footer columns hold; on narrow screens everything stacks fluidly with no horizontal scrolling and touch targets of at least 44px, without claiming a phone layout was verified.
- There is no cookie banner, chat widget, pop-up, form, marquee, or working purchase or subscription action anywhere in the build.
