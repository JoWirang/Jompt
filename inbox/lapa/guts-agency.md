---
title: Nerve Agency — Strategic Branding Studio
sourceUrl: https://www.guts.agency/
siteType: Agency & Studio
author: agot
tags: agency, branding, project-grid, pill-navigation, video-hero
---

# Nerve Agency — Strategic Branding Studio

## Role

You are a senior front-end engineer and motion designer building the home page of a fictional strategic branding agency. The page is confident and spare: a pill-shaped floating navigation, a huge two-line headline over a moving hero, a grid of sixteen client projects, a short manifesto section, a bold closing call to action and a plain footer. Colour does the talking — near-black, off-white and one electric pink — while motion stays measured and mechanical: the navigation morphs into a pill on scroll, cards respond crisply to hover, and nothing bounces, wobbles or drifts. Reproduce the measured timings exactly; do not soften them into generic fades.

## Goal

Build a one-page agency site for Nerve Agency, a fictional creative studio that builds strategic brands for companies with nerve. A visitor should grasp the positioning from the headline alone, scan sixteen fictional client projects with sector labels, read a three-sentence manifesto, and reach a single clear invitation to start a project. Social links, a cookie notice and an accessibility statement complete the page. Every name, client and place is fictional placeholder copy supplied here.

## Rules

- One long scrolling page. No routing, no modal except the cookie preference panel, no carousel as the primary project presentation.
- Palette is closed to the values in the first section. The electric pink is an accent for rings, highlights and selection moments, never a page background.
- Every client, person, place and sector example is fictional. Do not substitute real companies, real people or real places anywhere, including alt text and asset names.
- All imagery and moving imagery is labelled placeholder artwork in the closed palette. Never reproduce a real logo, photograph, showreel or interface screenshot.
- Motion is limited to the measured transitions in the motion table plus smooth scrolling of the document itself. No parallax layers, no magnetic buttons, no cursor followers beyond the specified soft glow, no marquee.
- The navigation must remain usable at every scroll position and every width; the pill morph must never hide the primary call to action.
- The page remains readable with scripting disabled: headline, project names, sector lines, manifesto and footer links are present in the document.
- Honour reduced-motion preferences as specified; the hero placeholder becomes a still panel and all morphs become instant.

# Replica Specification

## §1 Palette and type

Palette, complete and closed:

- Near-black: `#040405`, the dark background, primary text on light sections and the navigation foreground in its light theme.
- Off-white: `#faf9fb`, the light background, text on dark sections and the navigation foreground in its dark theme.
- Electric pink: `#ffa4ff`, the accent ring start, highlight fills and glow tint moments.
- Light pink: `#f5cdf5`, soft panel fills behind selected thumbnails.
- Warm paper: `#f3f0ec` and pale blue-grey `#f2f7fa`, alternating thumbnail panel fills.
- Medium grey: `#636c7a`, sector labels and secondary copy on light backgrounds.
- Muted blue-grey: `#9fa6b1`, secondary navigation text in the dark theme.
- Slate: `#2f333a`, card borders and the translucent navigation card base at twenty percent opacity.
- Light grey: `#eaeaea`, hairlines and placeholder panel edges.
- Signal red `#ff3d3e`, sky blue `#79bbf2`, violet `#9633ff`, gold `#f4c64d` and green `#54b96d` exist only inside placeholder artwork as small brand-colour chips; they never colour interface chrome.
- Pure white `#ffffff` and pure black `#000000` appear only inside placeholder artwork and the video placeholder frame.

Type: a warm humanist sans family for interface and body copy, light weight three hundred for body text at twenty-two pixels on one hundred forty percent leading, regular and medium weights for labels and navigation. Display headlines use a high-contrast serif-leaning display family at tight one hundred percent leading, sized fluidly so the hero headline spans most of the viewport width on desktop and wraps to three lines on a phone. Supporting sizes measured across the page: twelve, fourteen, sixteen, seventeen, eighteen, nineteen, twenty, twenty-two, twenty-three, twenty-four, twenty-eight, thirty-two, forty, forty-eight and fifty-six pixels; use sixteen for navigation and card labels, eighteen to twenty for sector lines, twenty-four for manifesto emphasis and forty-eight to fifty-six for section statements. Letter spacing stays at zero except small uppercase eyebrow labels. Text rendering is antialiased with optimised legibility throughout.

## §2 Floating pill navigation

The navigation is fixed at the top, ninety-six pixels tall in its resting state, containing a wordmark placeholder on the left, links labelled Work, About and Contact, social links with a north-east arrow glyph, and a primary button labelled Start a project. At rest over the hero it is transparent with off-white text. Once the page scrolls, it morphs into a centred pill: maximum width five hundred two pixels, translucent black background at fifty percent opacity, twenty-four pixel backdrop blur, generous rounding, and compact padding of six by twelve pixels on the inner button. The morph animates height, padding, maximum width, column gap, logo width and height, and button padding together over four hundred fifty milliseconds with cubic-bezier(0.22, 1, 0.36, 1). The wordmark letters settle with an opacity transition of two hundred fifty milliseconds ease after a thirty millisecond delay. A gradient ring in electric pink to white traces the pill edge. Link colour transitions over one hundred fifty milliseconds with cubic-bezier(0.25, 0.46, 0.45, 0.94) on hover. The primary button inverts its foreground on hover over the same one hundred fifty milliseconds. On mobile the navigation becomes a card with thirty-two pixel radius and twenty-four pixel side margins; opening the menu clips the card open from a fifty-three pixel tall strip to full height over four hundred milliseconds with cubic-bezier(0.65, 0, 0.35, 1), fading the card and its content in over the same duration, and closing reverses the clip with the matching out keyframes. Menu links are large, stacked, and the primary button sits at the card foot.

## §3 Hero

The hero fills the first viewport on near-black. A muted, looping video placeholder panel covers the section behind the copy, labelled as a showreel placeholder, with a still poster panel shown before it loads and whenever reduced motion is preferred. The headline, in the display family at one hundred percent leading, reads as two lines: strategic brands for, then companies with nerve, with the final word picked out in electric pink. Beneath it, a row of small trust marks: eight fictional client logo placeholders in a single muted row, each a simple wordmark shape in off-white at reduced opacity, never real logos. A soft radial glow follows the pointer across the hero at low opacity, easing toward the pointer with a nought point nought eight interpolation factor, scaling from nought point six to one, and expanding to four times size over interactive elements; the glow is decorative, pointer-transparent and absent on touch devices. Scrolling leaves the hero cleanly: no pinning, no scaling headline, no fade of the video panel beyond its own loading fade of one hundred milliseconds ease-out.

## §4 Project grid

The work section sits on off-white with a heading row and a masonry-style grid of sixteen fictional project cards in two columns on desktop, collapsing to one column on phones. Each card contains a logo mark placeholder, the client name, a sector line in medium grey, and a large thumbnail placeholder panel with softly rounded corners; some thumbnails are video placeholders that play muted on hover or when centred in the viewport, fading in over one hundred milliseconds ease-out once loaded. Card anatomy is identical for every entry so the rhythm comes from thumbnail aspect ratios, which alternate between landscape, square and portrait. The sixteen fictional projects, in order, are:

- 1. Actline — Cloud security: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 2. Mave — Agentic security operations: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 3. Offroad — Agentic identity security: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 4. Kestrel Systems — Artificial intelligence cybersecurity: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 5. Cloudzone — Cloud managed services: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 6. Soonware — Artificial intelligence social intelligence: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 7. Lightpacket — Optical network technology: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 8. Minefield — Agentic privacy: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 9. Arrowfield — Artificial intelligence legal technology: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 10. Attestable — Artificial intelligence infrastructure: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 11. Stretch Labs — Defence technology: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 12. Bazline — Agentic developer productivity: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 13. Printworks — Industrial technology: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 14. Skycloud — Cloud infrastructure: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 15. Dofinity — Technology services: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.
- 16. Forsight — Surgical robotics: logo mark placeholder, sector line, large thumbnail placeholder, hover state as specified.

Hovering a card lifts nothing and casts no shadow; instead the thumbnail panel's inner artwork scales very slightly and the client name colour transitions over four hundred milliseconds ease, while a small north-east arrow fades in over one hundred twenty milliseconds ease. A closing link under the grid reads All works with the same arrow treatment. Cards enter the viewport without choreographed reveals: they are simply present, because the page's motion budget is spent on the navigation and hover states. Keyboard focus on a card shows a two-pixel electric pink outline with a three-pixel offset, and the whole card is one link with an accessible name combining client and sector.

## §5 Manifesto

The manifesto section returns to near-black. A large display statement, set across several lines at forty-eight to fifty-six pixels, says that the studio is a team of creators who bring strategy, art and instinct to every project, partnering with founders who know that standing out takes nerve. Key words carry the electric pink accent; the rest is off-white. A single text link, More about the studio, sits beneath with the arrow treatment and the one hundred fifty millisecond colour transition. There are no statistics, no client quotes, no team photographs and no process diagram in this section; the statement is the entire content, given generous vertical padding so it reads as a pause between the grid and the call to action. A small canvas placeholder may sit beside the statement showing abstract falling shapes in the closed palette as a labelled physics-playground placeholder; it pauses when out of view, never blocks scrolling, and is removed entirely under reduced motion.

## §6 Call to action and footer

The closing section is off-white with a huge display line asking whether the visitor has a gut feeling, urging them to make it real, followed by the primary Start a project button at large size. The button is near-black with off-white text, fully rounded, inverting to electric pink background with near-black text on hover over one hundred fifty milliseconds. The footer is near-black with the wordmark placeholder, columns of plain links — Work, About, Contact, two social profiles, Privacy, Terms, Accessibility and Cookie settings — and a closing line pairing a trust-your-instinct slogan with a copyright notice naming the fictional studio and the current year written in digits. Footer links transition colour over one hundred fifty milliseconds with cubic-bezier(0.25, 0.46, 0.45, 0.94). The cookie notice is a bottom card asking, in friendly plain language, whether the visitor wants cookies, with three choices: accept all, decline, and open settings. The settings panel lists strictly necessary, marketing, personalisation and analytics categories with toggles, an accept-all button and a save-settings button; choices persist locally, nothing is sent anywhere, and the notice never reappears after a choice. The cookie card fades and rises over five hundred milliseconds ease with a six hundred millisecond transform, and its dismissal reverses over the same timing.

## §7 Loading and placeholder behaviour

Video placeholder panels show a poster frame first; when the moving panel is ready it fades in over one hundred milliseconds ease-out and the poster fades out. A small circular spinner, eight hundred milliseconds linear infinite rotation, may appear inside a loading panel only and must disappear the moment content is ready; it is a loading artefact, never a design element. Form fields, if the contact route opens one, use the measured autofill guard so browser autofill never paints a yellow background; that guard is not a visible animation and must not be listed as motion. Images reserve their aspect ratio so the grid never shifts while loading.

## §8A Motion Table

Sources are labelled by trust order: CDP rendered values first, then CSS measured values, then script literals. Rows marked untriggered were measured in code but not observed firing during capture; implement them exactly as written regardless. Loading spinner and video-poster fades are artefacts and are excluded from the genuine motion count.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Page scroll past hero top | Navigation container height, padding, maximum width, column gap | Full-width bar to centred pill, maximum width five hundred two pixels | Four hundred fifty milliseconds, no delay, no stagger | cubic-bezier(0.22, 1, 0.36, 1) | Triggered by scroll position, plays once per direction change | Plain CSS transitions on a scrolled class; no library needed | Instant pill, no morph | CDP rendered |
| Page scroll past hero top | Wordmark wrapper width, height and padding; logo mark width and transform | Large mark to compact mark | Four hundred fifty milliseconds | cubic-bezier(0.22, 1, 0.36, 1) | Same scroll trigger | Plain CSS transitions | Instant resize | CDP rendered |
| Page scroll past hero top | Primary button inner padding and height | Roomy button to compact pill button | Four hundred fifty milliseconds | cubic-bezier(0.22, 1, 0.36, 1) | Same scroll trigger | Plain CSS transitions | Instant | CDP rendered |
| Navigation state change | Wordmark letters opacity | Zero to one | Two hundred fifty milliseconds after thirty millisecond delay | ease | None | Plain CSS transition | Instant | CSS measured |
| Hover navigation or footer link | Link colour | Resting foreground to accent or inverted foreground | One hundred fifty milliseconds | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | Plain CSS transition | Instant colour change | CSS measured |
| Hover primary button | Button background and foreground | Near-black and off-white to electric pink and near-black | One hundred fifty milliseconds | ease | None | Plain CSS transition | Instant | CSS measured |
| Open mobile menu | Menu card clip path, card opacity, content opacity | Fifty-three pixel strip to full card; zero to one | Four hundred milliseconds | cubic-bezier(0.65, 0, 0.35, 1) | Menu locks document scroll while open | Plain CSS keyframe animation; free alternative is a class toggle with the same clip values | Card appears instantly, no clip | CSS measured, untriggered on desktop capture |
| Close mobile menu | Menu card clip path and opacity, reversed | Full card to fifty-three pixel strip; one to zero | Four hundred milliseconds | cubic-bezier(0.65, 0, 0.35, 1) | Scroll lock released | Plain CSS keyframe animation | Instant hide | CSS measured, untriggered |
| Hover project card | Client name colour; arrow opacity | Ink to accent; zero to one | Name four hundred milliseconds; arrow one hundred twenty milliseconds | ease for both | None | Plain CSS transitions | Instant | CSS measured |
| Thumbnail video ready | Video placeholder opacity | Zero to one over poster | One hundred milliseconds | ease-out | Plays only in viewport or on hover | Native muted looping video placeholder | Still poster only | CDP rendered, artefact-adjacent |
| Pointer move in hero | Soft glow position and scale | Follows pointer with lag; scale nought point six to one, four over interactive elements | Continuous interpolation factor nought point nought eight per frame | Linear interpolation | None | Vanilla script with animation frames; no library needed | Glow removed | Script literal |
| Cookie notice appears | Notice card opacity and transform | Zero and lowered to one and resting | Opacity five hundred milliseconds; transform six hundred milliseconds | ease | None | Plain CSS transition | Instant appearance | CSS measured |
| Generic small controls | Background and colour on toggle and chip states | Resting to active | One hundred twenty milliseconds; two hundred milliseconds for larger chips | ease, the default timing | None | Plain CSS transition | Instant | CSS measured |

Document scrolling itself is smooth where the platform supports it, with no scroll-jacking, no pinned sections and no scroll-linked transforms beyond the navigation morph trigger. If an effect is not in this table, it does not belong in the build.

## Responsive

Above nine hundred ninety-one pixels the project grid is two columns, the navigation rests at ninety-six pixels tall and morphs to the five hundred two pixel pill, and the hero headline spans the width in two lines. Between seven hundred sixty-eight and nine hundred ninety-one pixels the grid stays two columns with tighter gutters, navigation link gaps narrow from forty to thirty-six pixels, and display sizes step down. At seven hundred sixty-seven pixels and below the grid becomes one column, the navigation becomes the clipped card menu with thirty-two pixel radius and twenty-four pixel side margins, the hero headline wraps to three lines, trust marks wrap to two rows, and the manifesto statement steps down while keeping one hundred percent leading. At four hundred seventy-nine pixels and below, card labels stay at sixteen pixels, sector lines at eighteen, footer links stack in one column, and the cookie card spans the width with sixteen-pixel margins. No horizontal scrolling at any width; the pill never exceeds the viewport minus its margins.

## What does not exist

There is no services list, no pricing, no team grid, no testimonials, no awards wall, no blog, no newsletter form, no contact form on the home page, no map, no search, no filtering or sorting of projects, no pagination, no carousel hero, no marquee, no statistics counters, no client quote slider and no chat widget. There are no drop shadows on cards, no bordered buttons, no underline animations and no gradient backgrounds outside the pill ring and placeholder artwork. Do not add project descriptions, dates, deliverable lists or outcome metrics to the cards; logo, name, sector and thumbnail are the complete anatomy. Do not add sound or unmuted autoplay anywhere.

## Build

Build one self-contained page with semantic landmarks: a header for the navigation, a main region with hero, work, manifesto and call-to-action sections, and a footer. Toggle a single scrolled class on the navigation from a passive scroll listener with a small threshold, and let the measured CSS transitions perform the morph. The mobile menu is a button with expanded state controlling the clipped card; focus moves into the card on open and returns on close, and Escape closes it. Project cards are single links with reserved thumbnail aspect ratios and lazy-loaded placeholder artwork below the fold. The hero video placeholder is muted, looping and inline, with a poster panel and a pause control; it pauses out of view. Cookie choices persist in local storage only. Announce menu and cookie state changes politely to assistive technology. No external requests are required beyond the page and its placeholder artwork.

## Verify

Open the page at a wide desktop viewport and confirm the transparent navigation over the dark hero, the two-line headline with the pink final word, and the trust-mark row. Scroll slowly and confirm the navigation morphs into the blurred centred pill over four hundred fifty milliseconds with the compact wordmark and button, then scroll back and confirm it expands. Hover navigation links, the primary button and several project cards, checking the one hundred fifty, four hundred and one hundred twenty millisecond responses. Read the manifesto and closing sections, then the footer links. Trigger the cookie notice, open its settings, save a choice and reload to confirm it stays dismissed. Resize to a phone width, open and close the menu card, and confirm the four hundred millisecond clip, stacked links and one-column grid with no horizontal scrolling. Enable reduced motion and confirm instant navigation states, a still hero poster and no glow. Finally, search the finished file for any real agency, client, person or place name and confirm none appears; only the fictional Nerve Agency wording and its sixteen fictional clients may be present.
