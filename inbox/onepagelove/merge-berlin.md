---
title: Branchbound — A Developer Experience Gathering
sourceUrl: https://merge.berlin/
siteType: Tech & SaaS
author: agot
tags: conference, developer experience, speakers, agenda, community
---

# Branchbound — A Developer Experience Gathering

## Role

You are a senior front-end engineer and visual designer building a single-page conference site for a fictional developer-experience gathering. You work from measured evidence: rendered animation values captured from a real browser session first, stylesheet declarations second, and script literals third. Where a value below is labelled CDP it was observed running in the browser; where it is labelled CSS it was read from a stylesheet; where it is labelled JS it was read from a script. Never present a CSS or JS value as if it had been rendered, and never invent a timing that is not listed. The page is playful and sticker-covered, but the engineering underneath is precise: every hover, marquee, and dialog timing is specified to the millisecond.

## Goal

Build a dark, poster-like, one-page site for Branchbound, a fictional two-day developer-experience conference in the invented port city of Veldhaven. A visitor should feel the energy of a community event within one screen, meet sixteen fictional speakers on eye-catching cards, watch three short interview placeholders unfold, browse a project fair, read a two-day agenda, meet a data-stage sponsor section, explore the social programme, and finish at sponsor and partner walls, a code of conduct, and a newsletter form. Ticket calls to action recur at the top and near the agenda. Every section below is required, in this order, with fictional copy of the length and tone supplied. Do not use any real brand, person, company, product, game, or place name anywhere in the build; every speaker, employer, sponsor, venue, and city is invented.

## Rules

- One self-contained page. Semantic landmarks: header or hero region, main, section, footer. The display title may be split across lines, but there is one logical page title for assistive technology.
- Fictional everything: the conference name Branchbound, the venue Harbor Hall, the city Veldhaven, all sixteen speakers, their employers, talk titles, sponsors, partners, and project names are invented for this build.
- Dates are written in words or as a fictional month and day, for example "the thirteenth and fourteenth of June", with no year tied to any real edition. Ticket prices, if shown at all, are written in words with no currency symbol and no currency code.
- No real photography. Speaker portraits, venue shots, and artwork are labelled placeholder panels stating what would be shown, its aspect ratio, and its alt text. The three interview videos are labelled video placeholders with a play button, a duration in words, and a captions note; do not embed any real video file or third-party player.
- Motion follows the table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, and a reduced-motion fallback for every row.
- Colour values are given as hex with a leading hash sign. Type sizes are given in pixels with fluid clamps where the layout is fluid.
- Speaker cards, dialogs, agenda, and forms must work with a keyboard alone, with visible focus rings on the dark background.
- Contact details, if shown, use an address at a reserved example domain, for example hello@branchbound.example, and never end a sentence with that address. No telephone numbers and no postal addresses.
- Honour prefers-reduced-motion everywhere, as specified per row in section 8A. Marquees and wiggling stickers stop; nothing essential is conveyed by motion alone.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheets, custom properties first and then the most frequent literal values:

- Deep indigo, page background: #24223C.
- Indigo hover surface, raised panels and card backs: #3F3B72.
- Warm off-white, primary text and the thick section borders: #F5F4EB.
- Pale straw, off-white hover state: #E8E2B0.
- Bright cyan, primary accent, links, and ticket buttons: #59E7E7, with a lighter hover #8AF8F8.
- Ice blue, sticker and highlight fills: #ABFBFF.
- Periwinkle, secondary accent and speaker-card tints: #7783FF.
- Soft yellow, sticker fills and agenda highlights: #FFF59A.
- Muted lavender grey, placeholder and secondary text: #9E9CC3.
- Deep violet, panel shading: #403C68.
- Pink, sticker and party accents: #FF769F.
- Error and alert orange: #FF7E47.
- Olive chartreuse, one sponsor-section colourway: #D0CC6B.
- Violet, the second sponsor-section colourway: #9C5FD8.
- Pure white #FFFFFF and pure black #000000 for sticker outlines and hard shadows, used sparingly.

The visual signature is a dark indigo ground, off-white text, a four-pixel solid off-white border on major panels, and a large forty-pixel corner radius on section cards. Stickers and badges are bright flat shapes in ice blue, soft yellow, pink, and periwinkle with black outlines and hard offset shadows, rotated a few degrees. Speaker cards each carry a different muted tint behind the portrait placeholder. Accent cyan is reserved for interactive elements and the ticket call to action so that it always reads as actionable.

Type: a tall condensed display sans for the giant hero title, section headings, speaker names, and agenda times, in the spirit of a condensed poster face, falling back to a narrow system sans; and a clean grotesque sans for body copy, bios, and interface text, falling back to a system sans stack. Do not load any named commercial font file; use free alternatives from a public font library and state the choice in a code comment. Scale: hero title fluid from about 64px on a 390px viewport to about 160px at 1600px, line-height 0.95, uppercase. Section headings fluid 40px to 72px, uppercase, line-height 1. Speaker names 28px to 40px uppercase. Agenda times 24px to 32px in the display face. Body and bios 18px to 20px, line-height 1.6, with the hero description at 20px and eighty percent opacity. Sponsor copy up to 28px on desktop, dropping to 20px on mobile. Microcopy, labels, and footer links 14px to 16px.

Layout: page wrapper max-width 1720px, side padding 100px on wide screens, stepping down to 80px at 1500px, 60px at 1400px, 40px at 1200px, and 20px at 760px. Measured breakpoints cluster at 540px, 640px, 760px, 800px, 1000px, 1200px, 1280px, 1400px, 1500px, and 1600px; use those and no others. The whole page fades and settles in on load, section 8A row 1.

## §2 Hero

The hero fills the first viewport on indigo. Top row: a fictional organiser mark on the left, drawn as a simple geometric placeholder logo with the word Branchbound, and a cyan pill button, "Get tickets", on the right; on tablet widths the ticket button becomes a sticky call to action. The giant display title reads "Developer experience conference" across three stacked lines with a leading slash mark, for example "/ Developer", "experience", "conference", in off-white uppercase condensed type. Under it, a meta row: the fictional dates in words, the venue name Harbor Hall, the city Veldhaven, and a "Show on map" link with a small map glyph, pointing to an inert placeholder anchor rather than any real map service. A description paragraph, max-width about 600px: Branchbound is the ultimate developer-experience gathering, featuring top speakers from the tech industry, exciting and unexpected activities, and the chance to connect with a vibrant community of fellow developers and developer-relations professionals; a one-of-a-kind event where learning, fun, and friendship merge into an unforgettable experience. That copy is fictionalised for this build and may be reworded at the same length.

Three featured speaker cards peek into the bottom of the hero, the first three speakers from the full grid, with name and role, foreshadowing section 5. Decorative stickers, a star, a cursor arrow, and a speech bubble in the bright palette, are scattered at slight rotations; they wiggle on hover and occasionally on load, section 8A row 9. The hero title and description rise ten pixels and fade in on load, a stylesheet keyframe recorded in section 8A row 14. Nothing in the hero autoplays, loops, or parallaxes on scroll.

## §3 Speakers-from sticker wall

A section about 540px tall on desktop, growing to about 650px at tablet width and 720px on small phones, introducing where the speakers come from. A wide background panel, max-width about 780px, carries the heading "Speakers from" and a collage of fictional company sticker placeholders: invented names such as Codehaven, Errorfield, Stackgarden, Terminalia, and nine more of the same flavour, each a labelled sticker panel with a distinct bright fill, black outline, and slight rotation. Three stickers in the measured page wiggle with a 600ms animation when they enter or are hovered; reproduce that as section 8A row 9, applied to any three stickers on hover and focus. The wall must remain legible with stickers as text labels, never as logos copied from real companies. On mobile the stickers wrap into a denser collage and the heading stays on top.

## §4 Interview video strip

Three interview panels in a row on desktop, each a labelled video placeholder for a fictional speaker conversation, with a poster placeholder, a circular play button, and a title under it. The measured page carries three real interview video files; the replica replaces each with a labelled placeholder that states "Video placeholder: twelve-minute interview, captions available" and never loads media. The interaction is the point: hovering or focusing a panel unfolds it, growing its flex share while its siblings shrink, over 300ms ease-in-out, section 8A row 6. As it unfolds, the play button wrapper fades in and scales to about 1.1 over 300ms for transform and 100ms for opacity, the title link slides in over 300ms, and the play glyph and its title nudge over 50ms and 40ms respectively, section 8A rows 7 and 8. The play button background shifts over 100ms on hover. Activating a panel opens a dialog containing the same placeholder at larger size, a transcript summary paragraph, and a close button; it does not play anything. Below 1280px the strip stacks and each panel takes a fixed height of about 470px, about 440px below 800px. Keyboard focus unfolds a panel exactly as hover does, and the unfold must not trap or hide the other panels from assistive technology.

## §5 Speaker grid and bio dialogs

The core section. Sixteen fictional speaker cards in a responsive grid, four across on wide screens, two on tablet, one on small phones. Each card: a portrait placeholder panel on a muted tint, the speaker name in uppercase display type, and a role line with a star separator, for example "Co-founder, Codehaven" or "Chief technology officer, Errorfield". Invent sixteen speakers with distinct names, roles, and fictional employers; a suggested roster shape is two co-founders, a community director turned investor, a game designer, an operations chief, a community founder, a terminal-tools chief operating officer, a platform co-founder, a shell-framework creator, a version-control co-founder, an error-tracking co-founder, a developer advocate, an enterprise-software president turned investor, an open-source programme co-founder, a startup founder and angel investor, a payments developer advocate, and one more community builder. Names must be invented and must not resemble real conference speakers.

Card interaction, rendered repeatedly in the browser session and the most frequent motion on the page: on hover or focus, an eye icon and a "view bio" eye-text label reveal over the portrait. The eye-text fades in and settles from a raised, slightly scaled state over 150ms ease-in-out for both opacity and transform; the portrait scales to 0.98 over 150ms ease-in-out; a tinted back layer fades to forty percent opacity and settles over 150ms ease-in-out; and the eye icon grows to forty pixels tall over 150ms ease-in-out while its opacity snaps in over 20ms on entry and fades over 150ms on exit. Section 8A rows 2 to 5. Sixteen cards produced ninety-six of these transitions in the capture, which is how the values are known to be genuine design motion rather than artefacts.

Activating a card opens a bio dialog. The dialog backdrop fades in over 150ms, the dialog card slides in from forty percent offset over 200ms, and the content fades and rises twenty pixels over 300ms, section 8A row 10, stylesheet values. Dialog content: name, role, an "About" heading with a two-to-four-sentence fictional biography, the talk title as a heading, and a two-to-three-sentence fictional talk abstract. Sixteen dialogs, one per speaker, all content invented. Dialogs trap focus, close on Escape and on backdrop activation, and return focus to the card. A floating label follows the pointer over the grid on desktop, showing "View bio" near the cursor, fading and settling over 150ms with the default ease, section 8A row 11; it is decorative, hidden from assistive technology, and absent on touch devices.

## §6 Project fair

A fair section presenting an open-source project showcase sponsored, in the fiction, by a code-hosting company. Heading, a paragraph inviting projects to exhibit, and a grid of about twelve fictional project links, each a pill or card with an invented project name, for example Costlens, Stepcheck, Shelljoy, Decidely, Pipelight, and seven more, plus a one-line description. Project links shift background colour over 120ms and colour over 120ms on hover, section 8A row 12, stylesheet values, and carry a small external-link arrow icon that slides and fades over 100ms, matching the footer link icon behaviour rendered in section 8A row 13. A wide placeholder illustration of exhibition tables anchors the section. Links are inert placeholders with descriptive labels; they must not point to real projects.

## §7 Agenda, data stage, and experience

The agenda section opens with a running-line marquee: a repeating strip of small emoji-like glyph placeholders and words such as "agenda", "talks", and "workshops" scrolling horizontally, one tile width of 182px per 8000ms, linear, infinite, section 8A row 15, rendered. Below, two day columns. Day one and day two, each a list of timed rows: time in display type, talk title, speaker name, and an optional "with" co-host note. Invent a full programme of the same shape as a real two-day conference: a welcome, three morning talks, a fireside chat, a lunch break with side activities, two afternoon talks, a break, a panel, and an evening social on day one; a welcome, a game-design talk, a fireside chat, two talks, lunch, two afternoon sessions, a long break with side activities, a tournament final, a community panel, and closing remarks on day two. Times may be shown as clock times, for example ten o'clock written as numerals with a colon, since times are not currency. Side activities are fictional: an open-source fair, a retro arena shooter tournament with an invented game name such as Hexfall, a coffee-with-developers corner, and a sponsor lounge. A cyan "Get tickets" button sits above or below the agenda.

The data-stage section, in the violet colourway, presents a fictional database-tools sponsor stage. It has its own running-line marquee, tile width 224px per 8000ms linear infinite, section 8A row 16, rendered; a sponsor wordmark placeholder; a paragraph about data-driven application development in 28px type dropping to 20px on mobile; and two day lists of short sessions with fictional speakers and companies, five sessions in total across the two days. The olive colourway is used for the main agenda section header so the two programmes are visually distinct.

The experience section covers the social programme: a game room, a retro console corner, cocktails, a barbecue and after-party, and a tournament, each as a card with a labelled placeholder illustration, a heading in display type, and one sentence. Cards use the same hover language as the fair links. A sticker or two, rotated, keeps the poster feel. Nothing here requires booking, payment, or age verification in the replica.

## §8 Sponsors, partners, and footer

A sponsors section with about six fictional sponsor blocks, each a wordmark placeholder, a one-paragraph fictional description of what the company does, and a link-styled label. Invent a code-hosting platform, a database toolkit, a developer-first investor, a cloud shipping service, a developer community, and a cloud infrastructure provider, all with invented names and copy. A partners section follows with a wall of about fourteen small labelled logo placeholders in a grid. Sponsor and partner names must be invented; do not reproduce any real logo, name, or description.

Footer: a large wordmark placeholder, links for code of conduct, become a volunteer, terms, and privacy, and two contact blocks. One block invites partnership enquiries, one offers a student, startup, or between-jobs discount, and both show a copy-email button that copies a fictional address at a reserved example domain, for example partners@branchbound.example, with a brief "Copied" confirmation; the address never ends a sentence. A newsletter block, "Stay current with Branchbound updates", with an email input and a subscribe button, validated locally with success and error copy and no network request. Footer links carry the sliding arrow icon from section 8A row 13, and the footer logo mark shifts background over 100ms on hover. The footer closes with the fictional conference name and a line stating that the event, speakers, and sponsors shown are illustrative.

## §8A Motion Table

Source labels: CDP means the value was rendered and recorded in a real browser session, one hundred and fifty-one genuine animation events in the commit-and-interact capture variant after excluding loader, spinner, skeleton, consent, and player artefacts. CSS means the value was read from a stylesheet and was not separately rendered. No script-side duration, easing, or stagger literals were needed, because the rendered session and the stylesheets agree on every value used. Rendered CDP values come first and win over declared values where they differ. Note on easing, which matters on this page: for keyframe animations the browser session reports the timing function that actually ran, and it reports linear for the page fade-in, the sticker wiggle, and the drawn-path animations even where the stylesheet declares an ease-out or a custom cubic-bezier curve. The table records the rendered linear value for those rows and names the declared value beside it, so the replica matches what a visitor actually sees. For transitions, rendered and declared easings match in every row.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Whole page wrapper, opacity and transform scale | Opacity 0 to 1, scale 1.005 to 1 | 600ms, delay 200ms | linear rendered; stylesheet declares cubic-bezier(0.61, 1, 0.88, 1) | Runs once on load | CSS keyframes; free alternative is a transition on a loaded class | Page appears at final state instantly | CDP |
| 2 | Hover or focus on speaker card | Eye-text label, opacity and transform | Opacity 0 to 1, raised and scaled to centred at scale 1 | 150ms, delay 0ms, no stagger | ease-in-out | None | Plain CSS; no library needed | Label appears instantly | CDP |
| 3 | Hover or focus on speaker card | Portrait placeholder, transform | Scale 1 to 0.98 | 150ms, delay 0ms | ease-in-out | None | Plain CSS; no library needed | No scaling | CDP |
| 4 | Hover or focus on speaker card | Card back tint layer, opacity and transform | Opacity 0 to 0.4, raised to rest | 150ms, delay 0ms | ease-in-out | None | Plain CSS; no library needed | Tint appears instantly | CDP |
| 5 | Hover or focus on speaker card | Eye icon, height and opacity | Height 0 to 40px, opacity 0 to 1 | Height 150ms; opacity 20ms on entry, 150ms on exit | ease-in-out | None | Plain CSS; free alternative is a transform scaleY reveal | Icon appears at full height instantly | CDP |
| 6 | Hover or focus on interview panel | Panel flex share, flex-grow | Equal share to triple share, siblings shrink | 300ms, delay 0ms | ease-in-out | None, horizontal strip only | CSS flex transition; free alternative is a grid-template-columns transition | Panels resize instantly, focus still reachable | CDP |
| 7 | Interview panel unfolds | Play button wrapper and title link, opacity and transform | Opacity 0 to 1, wrapper scales to about 1.1, title slides in | Transform 300ms, opacity 100ms to 200ms | ease-in-out | None | Plain CSS; no library needed | Final state instantly | CDP |
| 8 | Hover on play button | Play glyph and play title, transform; button background | Small nudge to rest; background shifts | Glyph 50ms, title 40ms, background 100ms | ease for transform, ease-in-out for background | None | Plain CSS; no library needed | No nudge, background changes instantly | CDP |
| 9 | Hover, focus, or entry | Decorative stickers, transform wiggle keyframes | Rotate and translate through a short wiggle to rest | 600ms, delay 0ms, three stickers observed | linear rendered; stylesheet declares ease-out | None | CSS keyframes; free alternative is a Web Animations API wiggle | Stickers are static | CDP |
| 10 | Speaker card activation | Bio dialog backdrop, card, and content, opacity and transform | Backdrop opacity 0 to 1; card translate 40 percent to 0; content opacity 0 to 1 rising 20px | Backdrop 150ms, card 200ms, content 300ms | ease, content ease-in-out | Locks body scroll while open | CSS keyframes; free alternative is the native dialog element with transitions | Dialog appears instantly | CSS |
| 11 | Pointer moves over speaker grid | Floating view-bio label, opacity and transform | Hidden to shown following the pointer | 150ms, delay 0ms | ease | Follows pointer, hidden on touch | Script pointer tracking plus CSS transition; free alternative is no floating label, card label only | Label does not follow; card label still works | CDP |
| 12 | Hover or focus | Project fair links, background-color and color | Indigo surface to accent surface, text inverts | 120ms each, delay 0ms | ease-in-out | None | Plain CSS; no library needed | Colours change instantly | CSS |
| 13 | Hover or focus | Footer and fair link arrow icons and logo mark, transform, opacity, background-color | Arrow slides in and fades in; logo background shifts | 100ms, delay 0ms; logo image transform 200ms | ease-in-out | None | Plain CSS; no library needed | Icons appear instantly | CDP |
| 14 | Page load | Hero title and description, opacity and transform | Opacity 0 to 1, translateY 10px to 0 | Duration from the title keyframe family, delay 0ms | Declared in stylesheet, not separately rendered | Runs once on load | CSS keyframes; free alternative is a loaded-class transition | Text appears instantly | CSS |
| 15 | Continuous | Agenda running-line marquee, background-position | 0 to minus 182px, infinite | 8000ms per tile, delay 0ms | linear, rendered and declared agree | None, pauses off-screen | CSS keyframes; free alternative is a duplicated-track transform marquee | Marquee is static and fully readable | CDP |
| 16 | Continuous | Data-stage running-line marquee, background-position | 0 to minus 224px, infinite | 8000ms per tile, delay 0ms | linear, rendered and declared agree | None, pauses off-screen | CSS keyframes; free alternative is a duplicated-track transform marquee | Marquee is static and fully readable | CDP |
| 17 | Page load | Decorative drawn paths, stroke draw keyframes | Undrawn to fully drawn | 1000ms, 1400ms, and 1800ms across three paths | linear rendered | Runs once on load | CSS or SVG animation; free alternative is a static stroke | Paths shown fully drawn | CDP |
| 18 | Hover or shake trigger | Small badge shake keyframes, transform | Rest through a short shake to rest | 300ms, delay 0ms | ease-in-out | None | CSS keyframes; free alternative is no shake | No shake | CSS |

Excluded from the genuine count: none of the one hundred and fifty-one rendered events were consent, loader, spinner, skeleton, or player artefacts; the count is dominated by the sixteen speaker cards repeating rows 2 to 5, which is genuine repeated design motion. A play-button sprite animation exists in the stylesheet; the replica uses a static play glyph with the nudge in row 8 instead of a sprite, and that substitution is intentional. If a future capture renders the bio dialog or hero title entrance, rows 10 and 14 should be relabelled CDP with the rendered values.

## Responsive

At 1600px and above the wrapper caps at 1720px with 100px side padding. At 1500px padding drops to 80px, at 1400px to 60px, at 1200px to 40px, and at 760px to 20px. The hero title scales fluidly and the three featured cards wrap under the description below 1000px. The sticker wall grows from about 540px tall to about 600px at 1400px, 650px at 760px, and 720px at 540px as stickers wrap. The interview strip is a three-panel flex row until 1280px, then stacks with panels about 470px tall, about 440px below 800px, and the unfold interaction becomes a simple height emphasis that never hides siblings. The speaker grid steps from four columns to two at about 1000px and one at about 540px; card hover reveals also trigger on focus and on first tap, with the second tap opening the dialog, so touch users are never locked out. Agenda day columns sit side by side until 1000px, then stack with day headings sticky within their column. Sponsor copy drops from 28px to 20px at 760px. The floating pointer label is removed on touch and narrow screens. A rendered mobile pass reported an inner width of 807px with no horizontal overflow and a body height of about 18276px, which reflects the long single page rather than a phone layout; verify the true phone layout manually at 390px by 844px as part of the checks below, and confirm there is no horizontal scrolling at any width, with marquees and stickers clipped by overflow-hidden sections.

## What does not exist

- No real video files and no embedded third-party players; interviews are labelled placeholders with a dialog summary.
- No real photography and no photographs of people; portraits and artwork are labelled placeholders.
- No real conference, speaker, employer, sponsor, partner, project, game, venue, or city names; everything is fictional.
- No ticket checkout, payment form, account system, or registration flow; ticket buttons are inert placeholders with descriptive labels.
- No live schedule, personal agenda builder, search, filtering, or speaker directory beyond the sixteen cards and dialogs.
- No cookie consent banner, chat widget, pop-up modal on load, or countdown timer in the replica.
- No map embed; the show-on-map link is an inert placeholder.
- No dark and light theme toggle. The indigo poster theme is the only theme.
- No loading spinner, skeleton shimmer, or page-transition overlay beyond the measured page fade-in.

## Build

Build one HTML file with embedded or adjacent CSS and a small amount of vanilla script. Use CSS custom properties for every palette colour in section 1, named by role, for example --bg, --bg-hover, --ink, --ink-hover, --accent, and --accent-hover, plus a four-pixel border token and a forty-pixel radius token. Structure the markup in the section order given: hero, sticker wall, interview strip, speaker grid with dialogs, project fair, agenda, data stage, experience, sponsors, partners, footer. Implement the page entrance with the 600ms fade and scale after a 200ms delay, using the rendered linear timing, with the final state as the no-script state. Implement speaker-card reveals in pure CSS on hover and focus-within, with the exact 150ms ease-in-out values and the 20ms eye-icon opacity entry. Implement the interview unfold with a flex-grow transition at 300ms ease-in-out, triggered by hover and focus-within, and the play-button nudges at 40ms and 50ms. Implement both marquees as background-position keyframes at 8000ms linear infinite, pausing when off-screen via an IntersectionObserver and stopping under reduced motion, with the marquee text duplicated for assistive technology only once. Implement dialogs with focus trapping, Escape to close, backdrop activation, and focus return, using the 150ms, 200ms, and 300ms stylesheet timings. Implement the floating label with pointer tracking throttled by requestAnimationFrame, hidden on touch. The copy-email buttons use the clipboard API with a fallback that selects the address text, and the newsletter form validates locally with no network request. Keep total script to a few hundred lines; no framework is required, and if one is used it must not change any timing in section 8A. Add comments naming the source label, CDP or CSS, beside each motion implementation so a reviewer can trace every value back to the table, including the linear-versus-declared easing notes in rows 1 and 9.

## Verify

- Load the page and confirm the whole wrapper fades from opacity 0 and scale 1.005 to rest over 600ms after a 200ms delay, with linear timing, running once.
- Hover and keyboard-focus several speaker cards and confirm the eye-text, portrait scale to 0.98, back tint to forty percent, and eye-icon height to 40px all run at 150ms ease-in-out, with the eye icon opacity entering in 20ms.
- Open a bio dialog by mouse and by keyboard; confirm backdrop, card, and content timings of 150ms, 200ms, and 300ms, focus trapping, Escape handling, and focus return.
- Hover and focus each interview panel and confirm the flex unfold at 300ms ease-in-out, play wrapper scale and fade, and the 40ms and 50ms play nudges; activate a panel and confirm a placeholder dialog opens and no media loads.
- Confirm both marquees scroll one tile, 182px and 224px respectively, per 8000ms, linear, pause off-screen, and stop under reduced motion while remaining readable.
- Hover stickers and confirm the 600ms wiggle; hover fair links, footer links, and the logo mark and confirm 120ms, 100ms, and 200ms timings.
- Move the pointer across the speaker grid and confirm the floating label follows with a 150ms fade, and that it is absent on touch layouts.
- Check 390px, 760px, 1000px, 1280px, and 1600px widths for padding steps, grid columns, interview stacking, agenda stacking, and absence of horizontal scrolling.
- Enable reduced motion and confirm every row of section 8A falls back as specified, with no marquee movement, wiggle, scaling, or sliding.
- Search the built files for any real brand, person, company, product, game, or place name, any currency symbol or code, and any telephone number; there must be none. Confirm every image and video is a labelled placeholder and that no media file is referenced.
- Confirm colour contrast: off-white on indigo and cyan on indigo pass for their text sizes, and muted lavender is used only for large or secondary text.
