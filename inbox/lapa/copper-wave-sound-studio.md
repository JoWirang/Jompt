---
title: Copper Wave Sound Studio
sourceUrl: https://pressplayontape.studio/
siteType: Agency & Studio
author: tole
tags: sound studio, audio branding, composition, portfolio, bold typography
---

# Copper Wave Sound Studio

## Role

You are a senior front-end designer and creative developer building a single-page marketing site for a fictional multidisciplinary sound studio. Treat this specification as the complete brief. Build a polished, responsive, motion-rich page whose personality comes from oversized uppercase typography, a dark warm ground, four saturated accent colours used sparingly, perspective-tilted panels, scrolling word marquees, and a persistent circular audio-style control in the header. Every name, person, client, project, place, price, and line of copy in this brief is fictional; use them as written and invent nothing that resembles a real company, a real client, or a real campaign.

## Goal

The page must convince creative directors, game producers, exhibition curators, and brand teams that this small studio can give a world a memorable sound. In one scroll a visitor should understand four things: the studio composes and designs sound across media; it has shipped recognisable work for invented clients in food retail, culture, and transport; it offers four clear service families with concrete deliverables under each; and starting a conversation is one obvious click away. The tone is playful but expert: short confident sentences, musical wordplay kept light, no corporate filler, no invented statistics, no awards, no testimonials, and no pricing tables. The primary conversion is a contact call to action in the header area, repeated in a large closing section and again in the footer.

## Rules

- Build one self-contained page with semantic landmarks: header, main, sections with labelled headings, and footer. Navigation links point to in-page anchors for Studio, Case studies, Services, and Contact, plus a home link on the wordmark.
- Use only the seven measured colours listed in section 1. Do not introduce additional hex values anywhere, including shadows, borders, focus rings, and placeholder art; derive tints with opacity of those colours if needed.
- Describe type by character only: a clean grotesque sans with tight spacing for display, and the same family at regular weight for body. Do not load or name any proprietary typeface.
- All media are labelled placeholder boxes with a short caption describing the intended image, for example "[Placeholder: studio engineer at a mixing desk, warm side light]". No external images, no stock URLs, no embedded audio or video files.
- Contact details use the reserved example domain form only, such as hello@copperwave.example and https://copperwave.example/contact. Never use a real-looking domain.
- Do not build a cookie banner, consent dialog, newsletter modal, chat widget, preloader percentage, or age gate. The page opens directly on the hero.
- Motion must respect prefers-reduced-motion: disable marquees, perspective loops, and staggered reveals, and show all content in its final state.
- Every interactive element is reachable by keyboard with a visible focus outline in an accent colour, and the circular header control exposes an accessible label that updates between its two states.
- Copy is fictional English. Keep headings short and uppercase in display areas; body copy stays sentence case and readable at small sizes.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Near-black plum-brown ground: #150c0f — page background for hero and closing sections, primary text on light areas.
- Deep panel brown: #201317 — raised panels, service rows on dark, footer ground.
- Warm sand paper: #f4f5ef — light section background, text on dark.
- Signal red-orange: #ff2803 — first accent, used for one hero word, hover states, and the first service marker.
- Marigold yellow: #f9b71b — second accent, marquee highlights and the second service marker.
- Clear sky blue: #1795f0 — third accent, links on light, third service marker, focus outline alternative.
- Fresh green: #30e462 — fourth accent, fourth service marker and small success-like details only.

Assign one accent per service family and keep that assignment consistent in markers, hover fills, and list bullets. Never place two saturated accents adjacent at large area; the dark and sand grounds do the heavy lifting and accents appear as words, rules, discs, and fills on interaction.

Typography by character: a neutral grotesque sans-serif, medium weight for display with slightly tight letter-spacing and very tight line-height around 0.95, bold weight reserved for the largest hero and closing words. Body text is the same grotesque at regular weight, 16px base, line-height near 1.5. Display sizes measured on the reference scale from roughly 2rem for section eyebrows up to 5.5rem and, for the single largest word, about 11.5rem on wide screens, fluidly reduced with viewport units on smaller screens so words never overflow. Small labels and navigation sit near 0.875rem, uppercase, with modest tracking. Buttons use sentence case at about 1rem. Radius is mostly square: cards and panels use small radii around 8px, pill buttons use a fully rounded 100px radius, and circular controls are true circles. Borders are hairlines of sand or dark at low opacity.

Layout rhythm: a wide container near 1440px maximum with generous side padding, sections separated by large vertical space, and a twelve-column feel where headlines often start offset from the left edge rather than flush. Alternating dark and sand sections create the scroll cadence: dark hero, sand studio introduction, dark case studies, sand services, dark closing invitation, dark footer.

## §2 Fixed header

A fixed header bar sits over the hero with no solid background at rest, blending into the dark ground, and gains a subtle dark translucent backdrop once the visitor scrolls. Left: the wordmark "Copper Wave" in two stacked or side-by-side uppercase words at label size, acting as the home link. Centre: a circular outlined control, roughly 56px, containing a small triangle glyph and a rotating ring of tiny repeated words around its rim; activating it toggles the glyph to two pause bars and flips its accessible label, simulating starting and stopping a showreel without loading any media. Right: four text links — Studio, Case studies, Services, Contact — in uppercase label type with an underline that sweeps in from the left on hover and keyboard focus. On narrow screens the four links collapse behind a menu button at the right; opening it reveals a full-height dark overlay panel with the same four links at display size, staggered in, plus the contact email at the bottom. The circular control stays visible in the mobile header. Header height stays compact, around 72px, and content below is never hidden beneath it after anchor jumps; use scroll margin on sections.

## §3 Hero

The hero fills the first viewport on the near-black ground. The dominant element is a stacked display headline built from four short uppercase words arranged as a typographic block, for example "Turn / Up / The / Feeling" with each word on its own line at the largest fluid size, tight leading, sand coloured, except one word picked out in signal red-orange and one letterform replaced or underlined by a small accent disc. Behind or beside the words, a perspective panel — a rectangle tilted in 3D with visible top and side faces, like a shallow open box — carries a labelled placeholder for abstract waveform artwork and slowly rocks on a long loop. A short supporting line sits under the headline: "Amplify your worlds." in sentence case at about 1.5rem. A scroll cue at the bottom edge pairs the word "Scroll" with a thin vertical line or chevron that pulses downward, duplicated subtly for a marquee-like echo. A small counter or index marker in a corner, such as "01", adds editorial flavour. Hero words reveal line by line on load with masked upward movement and fading; nothing blocks reading if animation is disabled. Keep the hero free of buttons except the header control and scroll cue, so the typography is the event.

## §4 Studio introduction

On the sand ground, an eyebrow label reads "Studio" and a large heading states "Sounds of all kinds for one-of-a-kind experiences." in dark grotesque at roughly 3.5rem, wrapping across most of the container width. Below, two columns: left, a labelled placeholder image box with 8px radius showing the fictional studio room, captioned "[Placeholder: sunlit recording room with analogue desk and plants]"; right, two or three short paragraphs of fictional copy. Suggested copy: "Copper Wave is a multidisciplinary sound studio based in the fictional harbour city of Brinemouth, working where sound design meets composition. It was founded a few years ago by Mara Ellison, known to some as a friend, to others as a neighbour, and to most collaborators as the person who hears the scene before it is shot. The studio partners with inventive brands and institutions to help them tell their story, shape ideas, and gather communities through audio identity, production, or basically anything where sound matters." A pill button labelled "Learn more" with a dark fill and sand text sits under the paragraphs; on hover its fill sweeps to an accent and the label duplicates upward in a rolling text effect. Paragraph lines fade and rise gently as the section enters the viewport.

## §5 Case studies

Back on the dark ground, an eyebrow reads "Case studies" and a heading reads "Bringing audio to the trailblazing worlds of those shaping fresh narratives." The core device is a set of three large project rows, each row a horizontal marquee band where an invented client name repeats in huge uppercase outline or solid letters scrolling slowly sideways, alternating direction per row. Fictional projects: "Bun & Ember" for a bakery chain launch film, "Northlight Museum" for an exhibition soundscape, and "Harbourline Ferries" for an onboard audio identity. Each band is a link; hovering pauses the scroll, fills the letters with that project's accent colour, and reveals a small placeholder thumbnail card that follows or sits at the row edge, captioned with the project type. A missing-letter gimmick is welcome: one letter in each repeated name may be replaced by an accent disc or left as a gap, echoing a play symbol, as long as the name remains readable in the accessible label. Under the three bands, a centred pill button "View our work" in sand outline style. On touch devices the bands still scroll slowly but remain tappable, and reduced-motion users see static names. Project names must be plainly fictional and must not resemble real restaurant, museum, or transport brands.

## §6 Services

On sand, an eyebrow reads "Services" and a heading reads "Music, sound and voice. Secretly designed to unlock a little love." Four service families appear as large expandable rows or as a two-by-two grid of panels; rows are preferred because they echo the marquee bands. Each family has a two-letter monogram in a coloured disc, a display-size title, a labelled placeholder image, and a list of deliverables in two columns. The families and fictional deliverables:

- Voice & Mix, monogram VM, red-orange disc: casting and recording, talent direction, voice-over, commercials and trailers, post-sync, remote recording.
- Audio Branding, monogram AB, marigold disc: audio strategy, brand themes, audio logo, audio identity, audio guidelines, core principles.
- Compositions, monogram C, sky-blue disc: creative direction, original music, soundtracks, game and virtual-experience music, brand music, generative music, licensing and supervision.
- Sound Design, monogram SD, green disc: audio UX, immersive audio, interactive sounds, experiential soundscapes, product sound, interface and app sound.

Hovering a row tints its background toward its accent at low opacity, slides the placeholder image slightly, and animates an arrow; expanding a row, if built as an accordion, reveals the deliverable list with a smooth height transition while keeping only one row open at a time. List items use small accent bullets or dashes. A pill button "View all services" closes the section. All four lists must be present in the document even if visually collapsed, for accessibility and no-script rendering.

## §7 Closing invitation and footer

The closing section returns to the dark ground with the largest type on the page: "Let's / Make / Noise / Together" stacked in uppercase sand letters, one word in an accent, with the same missing-letter disc gimmick allowed once. Beneath it a single line, "We saw your future and it sounds good." and a prominent pill button "Contact us" linking to the contact anchor or the fictional contact address hello@copperwave.example. The footer, on the deep panel brown, contains three groups: navigation links to Case studies, Services, and Studio; social links labelled Instagram, LinkedIn, and Facebook pointing to https://copperwave.example/social placeholders; and legal links labelled "Privacy" and "Credits". A final line shows a copyright notice with the fictional studio name and the current year. Footer links use the same sweeping underline as the header. No newsletter form, no map, and no street address are included; the fictional city name may appear once in small text.

## §8A Motion Table

Timings below are reconciled from rendered capture first, then measured stylesheet values. Durations are milliseconds. Anything not observed is marked not recorded; do not invent values beyond this table.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero headline lines | Masked rise with opacity fade, staggered per line | 600ms | cubic-bezier(0.35, 0, 0.65, 1) |
| Page load | Perspective panel | Slow rocking loop, transform only | 2000ms, infinite | cubic-bezier(0.65, 0, 0.35, 1) per keyframe |
| Scroll into view | Section headings and body lines | Opacity fade with slight upward shift | 600ms | cubic-bezier(0.35, 0, 0.65, 1) |
| Scroll into view | Image placeholder columns | Descale and fade entrance | 1200ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Scroll | Case-study marquee bands | Continuous sideways translation, alternating direction | not recorded | linear assumed only if needed; otherwise not recorded |
| Hover or focus | Header and footer links | Underline sweep, width growth | 200ms | ease |
| Hover | Pill buttons | Fill sweep plus rolling duplicate label, transform and background-colour | 350ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Hover | Service rows | Background tint and image shift | 450ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Circular header control | Inner disc scale and glyph crossfade | 300ms | ease |
| Click | Circular header control | Glyph toggles between triangle and pause bars, opacity and transform | 200ms | ease-out |
| Click | Mobile menu button | Overlay panel fade and link stagger | 550ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Expand | Service accordion row | Height and clip reveal of deliverable list | 750ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Idle | Scroll cue | Downward pulse of line or chevron, opacity and transform | 2000ms, infinite | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Project band letters | Fill colour change on letterforms | 200ms | ease |
| Scroll into view | Accent discs and monograms | Stroke draw or scale-in | 1000ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Page transition | Anchor navigation | Smooth scroll to section | not recorded | not recorded |

Short utility transitions of 100ms to 200ms with plain ease cover small state changes such as icon fills and link colour. Longer 1000ms to 1200ms cubic-bezier(0.25, 1, 0.5, 1) transitions are reserved for large entrances. Never animate layout properties other than the accordion height, and prefer transform and opacity everywhere else.

## Responsive

Breakpoints measured in the reference stylesheet cluster at 480px, 640px, 768px, 979px, 1024px, 1280px, and 1440px, with additional large-screen rules at 1920px. Apply them as follows. Above 1280px the container centres with wide padding and hero words reach their largest fluid size. Between 1024px and 1280px display type scales down, the studio section keeps two columns with a narrower image, and service deliverables stay in two columns. At and below 1024px the header links may compress, headings drop a step, and offset headline indents reduce. At and below 979px the studio columns stack, image first, and service rows become single-column with the placeholder above the list. At and below 768px navigation moves behind the menu button, marquee letter size reduces, and pill buttons stretch to comfortable tap widths. At and below 640px and 480px hero words use viewport-relative sizing so each word fits one line, section padding tightens, footer groups stack vertically, and the circular header control shrinks slightly while keeping a 44px minimum touch target. Both a 1440 by 900 desktop viewport and a 390 by 844 mobile viewport were captured successfully for this specification, so both layouts are verified rather than assumed; intermediate widths follow the breakpoint rules above but were not individually captured. Horizontal scrolling must never occur: marquee bands clip inside their rows and oversized words use fluid sizing with overflow hidden on their containers.

## What does not exist

There is no pricing section, no client logo wall beyond the three fictional project bands, no testimonial carousel, no team grid with headshots, no blog or news list, no audio player with real tracks, no video embed, no map, no contact form with fields, no newsletter signup, no cookie or consent banner, no chat bubble, no search, no language switcher, and no e-commerce or booking flow. Do not add any of these. The only form-like element is none at all; contact happens through the fictional email link and anchor navigation. Social links are placeholders on the example domain and must not point at real profiles.

## Build

Build a single static page with semantic HTML, one stylesheet, and a small script for the circular control toggle, mobile menu, accordion behaviour, marquee pause on hover, and intersection-based reveal classes. Use CSS custom properties for the seven colours and for the repeated easing curves. Implement marquees by duplicating the name sequence inside a clipped track and translating the track; pause on hover and focus-within. Implement the perspective panel with CSS 3D transforms on a wrapper, keeping placeholder art inside labelled boxes. Reveal animations add a class when elements enter the viewport; content is visible by default if scripting fails, so set initial hidden states only from script. Honour prefers-reduced-motion in both stylesheet and script. Keep total scripting modest; no framework is required, and no external fonts, images, or libraries may be loaded.

## Verify

Check the finished page against this list before calling it done. Header: wordmark, circular toggle with updating accessible label, four links, mobile overlay menu. Hero: four stacked words, one accent word, perspective placeholder panel, supporting line, scroll cue. Studio: eyebrow, heading, placeholder image with caption, fictional paragraphs, pill button. Case studies: three fictional marquee bands with alternating direction, hover fill and pause, view-work button. Services: four families with correct monograms, accent discs, placeholder images, and complete deliverable lists. Closing and footer: stacked invitation, contact button using the example domain, footer link groups, copyright line. Palette: search the stylesheet and confirm only the seven specified hex values appear. Type: no proprietary font names and no external font loads. Motion: every duration in code appears in the motion table, reduced-motion disables loops and reveals, and nothing animates on a consent or loading element because none exists. Responsive: test at 1440 by 900 and 390 by 844 plus one width near 768px, confirm no horizontal scroll, readable type, and 44px touch targets. Accessibility: keyboard-only traversal reaches every link, button, band, and accordion header with visible focus, and all placeholder boxes carry text captions.
