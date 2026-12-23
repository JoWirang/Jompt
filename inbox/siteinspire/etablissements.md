---
title: Atelier Vallon — Heritage Brand Design
sourceUrl: https://etablissements.studio/
siteType: Agency & Studio
author: agot
tags: heritage branding, minimal portfolio, full-screen slider, serif, quiet luxury
---

# Atelier Vallon — Heritage Brand Design

## Role

You are a designer-developer with a restraint-first sensibility, building a single-screen portfolio for a fictional multidisciplinary design studio that specialises in visual identity for heritage brands. Your tools are proportion, typography, and one centred image at a time. You resist decoration: no cards, no shadows, no gradients except a soft header veil, no visible buttons on the home screen, and no text beyond a navigation line, a project caption, and a monogram. Every project, name, and caption in this specification is fictional placeholder content, and every image is a labelled placeholder rather than real campaign photography.

## Goal

Create a calm, gallery-like homepage that never scrolls. A fixed header carries two small navigation links and a centred wordmark, a fixed footer carries the current project caption and a small monogram, and between them one project image sits centred inside a generous stage margin. The visitor moves through fourteen fictional heritage projects by clicking the left or right half of the screen, pressing arrow keys, or swiping. Each change is a quiet crossfade of the image and its caption, with no autoplay, no progress bar, no thumbnails, and no counter. A secondary information view, reached from the header, presents centred prose about the studio, its client types, and contact details, using the same frame and typography. The whole experience should feel like turning pages in a printed portfolio on a cream table.

## Rules

- Use only the fictional studio name, project names, captions, and contact details written in this prompt.
- Treat every project image as a labelled media placeholder with a caption, a fixed aspect ratio, and a muted tonal fill that suggests packaging, editorial, or hospitality photography without imitating any real campaign.
- Write all copy in English, including discipline lists in captions; do not leave untranslated fragments.
- The home view must fit exactly one viewport height with no scrolling, no visible scrollbar, and no content peeking from below.
- Navigation must work by click halves, arrow keys, and touch swipe, and must wrap from the last project back to the first and from the first back to the last.
- Never auto-advance the slider; the image changes only when the visitor asks.
- Respect reduced-motion preferences by shortening fades and removing the page-transition fade entirely.
- Contact details may use the fictional address studio@ateliervallon.example inside a sentence, and that address must never be the final token of a sentence.
- Do not add a shop, a blog, a grid index of projects, social feeds, a newsletter form, a map, or a cookie banner; none of those belong in this frame.
- Keep the palette to two colours on the home view; colour arrives only inside the placeholder imagery.

# Replica Specification

## §1 Palette and type

The palette is deliberately two colours. Cream paper is #f7f4ef and warm brown ink is #644530. The page background is cream, all text and rules are brown, text selection inverts to brown background with cream letters, and the focus outline is a 1px brown line offset by 3px. The only gradient in the system is the header veil, which runs from solid cream for the first seventy-two percent of its height to transparent cream at the bottom edge, so content passing beneath the header dissolves instead of colliding with the wordmark. Placeholder imagery may use muted heritage tones such as deep green, oxblood, navy, ochre, and stone, each softened toward the cream ground, but interface elements never borrow those colours.

Typography pairs a classic serif text face, in regular, italic, and semibold, with a bold grotesque sans reserved for small uppercase labels. Freely available equivalents in the same spirit are an old-style serif for prose and captions and a sturdy grotesque for labels; do not embed proprietary font files. Body text uses the serif at a line height of 1.45 with antialiased rendering. Navigation links, the caption title, and prose section headings use the sans at weight 700, sized by a fluid token that runs from 10px to 12px, with 0.16em letter spacing and uppercase transformation. The caption discipline line uses italic serif at a fluid size from 13px to 16px. Information prose uses serif at a fluid size from 16px to 19px, centred, in a measure no wider than thirty-three em. There is no large headline anywhere on the home view; the wordmark and the image carry the identity.

Frame spacing is tokenised. Horizontal padding is clamp(20px, 4.6vw, 66px) and vertical padding is clamp(18px, 4.4vh, 40px). The slider stage inset is 25vw horizontally and 20vh vertically on wide screens, tightening at smaller breakpoints as described in the responsive section. The wordmark image width is clamp(180px, 15.5vw, 230px), and the footer monogram width is clamp(30px, 2.5vw, 38px).

## §2 The fixed frame

The header is fixed to the top, spans the full width, and uses a three-column grid with equal side columns and an automatic centre column, vertically centred. Its padding is the vertical frame token at the top, the horizontal token at the sides, and an extra 64px at the bottom where the cream veil fades out. The header itself ignores pointer events except on its links, so clicks pass through to the slider halves beneath. The left cell holds a navigation link labelled Info, the centre holds the wordmark as a labelled placeholder image with the fictional studio name as its accessible text, and the right cell right-aligns a link labelled Projects. Navigation groups use a fluid gap from 18px to 32px when more than one link shares a side.

Each navigation link is a small uppercase sans label with 0.35em bottom padding and a 1px underline drawn by a pseudo-element. At rest the underline is scaled to zero horizontally with its origin at the right centre. On hover with a fine pointer, or when the link marks the current view, the underline scales to one with its origin at the left centre, so the line appears to draw in from the left and leave toward the right. The transition is transform only, 400ms, with cubic-bezier(0.23, 1, 0.32, 1). Touch devices must not show a false hover underline.

The footer is fixed to the bottom, spans the full width, and uses a flex row aligned to the baseline edge, with horizontal frame padding and the vertical token at the bottom. Like the header, it ignores pointer events except on links. The left side holds the project caption, the right side holds the monogram placeholder, nudged up by 0.3em so it sits on the caption baseline rather than below it. A skip link sits off-screen at the top left and appears on focus with cream background, small uppercase sans text, and comfortable padding, leading to the main content.

## §3 The centred stage and slides

The slider fills the viewport as a fixed layer. Inside it, the stage is positioned with the stage inset tokens on all four sides, guaranteeing that the project image never touches the header, footer, or screen edges. Each slide absolutely fills the stage and centres its media with flex alignment. Inactive slides are fully transparent and hidden from assistive technology; the active slide is opaque and visible. Media keeps its natural aspect ratio, constrained by maximum width and height of the stage, with contain fitting so nothing is ever cropped by the frame. Portrait packaging placeholders, landscape campaign placeholders, and square editorial placeholders therefore appear at different sizes inside the same stage, which is part of the rhythm: the cream margin breathes differently around each project while the frame never moves.

Fourteen fictional projects cycle in a fixed order. Each project has a short invented name and a discipline line drawn from art direction, visual identity, product design, editorial design, packaging, and photography direction, translated fully into English and separated by commas. Invent names in a heritage register, for example a fictional grand hotel, a fictional railway dining brand, a fictional perfumery, a fictional watchmaker, a fictional tea house, a fictional bookbinder, a fictional vineyard, a fictional patisserie, a fictional eyewear maker, a fictional luggage atelier, a fictional porcelain studio, a fictional cycling club, a fictional theatre, and a fictional garden hotel. No name may match a real client, hotel, railway, or brand, and captions must never imply real commissions.

Slides load lazily. Only the starting slide media is present at first paint; when the visitor moves, the next slide, the one after it, and the previous slide are prepared in the background so the following transitions never wait. Placeholder blocks reserve their aspect ratio before loading so the stage never jumps. If a slide were a video placeholder, it would play muted and looped only while active, pause when the tab hides, and pause again when its slide leaves; in this build every slide is an image placeholder, and the video behaviour is specified only so the pattern stays complete.

## §4 Caption and monogram

The caption sits at the bottom left, limited to sixty percent of the footer width on desktop and seventy-five percent on mobile. Its first line is the project name in small uppercase sans, matching the navigation size, weight, and letter spacing. Its second line, set 0.25em below, is the discipline list in italic serif at the fluid caption size. When a project has no discipline line, the second line hides completely rather than leaving a gap. The caption is the only place the project is named on the home view; there is no headline over the image and no index number.

When the project changes, the caption fades out, swaps its text at the midpoint, and fades back in. The full caption exchange lasts the same span as the image crossfade, split into two equal halves, with the outgoing half easing in and the incoming half easing out. If the incoming project shares the current caption title, the caption stays still. The monogram at the bottom right never changes during slide transitions; it is a small square placeholder mark, purely a signature, with empty alternative text because the wordmark already names the studio.

## §5 Invisible click halves, keyboard, and swipe

Two invisible buttons cover the left and right halves of the screen, starting fifteen percent of the viewport height from the top and ending fifteen percent from the bottom, so the header and footer zones stay free for links. The left half goes to the previous project and shows a west-resize cursor; the right half goes to the next project and shows an east-resize cursor. The buttons have no background, no border, and no visible label, but each carries an accessible name such as Previous project and Next project, and keyboard focus shows a 1px brown outline inset by 6px so the focused half is unmistakable. On touch screens the cursor becomes a plain pointer.

Arrow keys move through the projects from anywhere on the home view, right for next and left for previous, ignoring key presses combined with modifier keys. Touch swipe uses pointer tracking: a horizontal movement greater than 40px that exceeds the vertical movement triggers next on a leftward swipe and previous on a rightward swipe, and the click that follows a swipe is suppressed for 400ms so one gesture never advances twice. Moving past either end wraps around. The current project is reflected in the address as a project query value using the fictional project slug, updated without a page reload, so a shared link can open on a chosen slide; an unrecognised value simply starts at the first project.

## §6 Crossfade behaviour

Changing projects crossfades opacity only. The outgoing slide fades from full opacity to zero while the incoming slide fades from zero to full, both over 450ms with a gentle power-one ease-out, running simultaneously so the cream ground shows briefly between images like a page turn. The incoming slide becomes visible and available to assistive technology at the start, the outgoing slide is hidden from assistive technology immediately and removed from the active state when its fade completes, and rapid repeated clicks overwrite the running fade cleanly rather than queueing. No slide translates, scales, rotates, or blurs at any point; stillness is the brand.

The caption exchange mirrors the image timing. The caption fades out over 225ms with a power-one ease-in, the title and discipline text swap, and the caption fades in over 225ms with a power-one ease-out. Under reduced-motion preferences the whole crossfade shortens to 200ms, the caption halves shorten to 100ms each, and there is no autoplay to disable because the slider never advances on its own. Focus never moves during a slide change, and a polite live region announces the new project name and discipline line for screen reader users.

## §7 Information view and page transition

The Info link leads to a secondary view inside the same frame. Its content column is centred horizontally, capped at thirty-three em, and centred vertically within at least one viewport height, with top and bottom padding between 84px and 132px so the header and footer never overlap the text. Prose is centre-aligned serif, and every block, whether paragraph, section heading, or column group, is separated by the same fluid gap from 30px to 44px. Section headings such as Clients and Contact use the small uppercase sans label style. A two-column block may list fictional client types or services side by side with a 2.5em gap, stacking into one column with a 1.4em gap on mobile. Links inside prose are underlined with a 1px rule offset by 0.18em, and on fine-pointer hover their opacity drops to sixty percent over 200ms.

The information copy introduces the fictional studio in two short paragraphs, describes its focus on identity for heritage brands, lists the kinds of clients it serves without naming real ones, and closes with contact guidance that places the fictional address studio@ateliervallon.example mid-sentence, for example by inviting new commissions through that address for an introductory conversation. Moving between the home view and the information view fades only the central content and the footer over 300ms with an ease-out curve, out before navigation and in on arrival, while the header stays perfectly still so the frame feels continuous. Returning through browser history restores full opacity immediately. Without scripting, both views simply appear; nothing is hidden waiting for an animation. Under reduced motion the page fade is removed entirely.

## §8A Motion Table

Evidence labels are honest about origin. Rendered CDP means the timing was observed as a started transition in a rendered capture. CSS-measured means the value was read from stylesheet declarations. JS-measured means the value was read from script literals, including the slider fade constant and the page-fade duration. The standard load capture for this site timed out waiting for full load, and a commit-timing capture with heavy media blocked recorded zero animation events until hover interaction was added; the hover variant then recorded three genuine underline transitions. The slider and caption fades are script-driven opacity tweens that do not surface as rendered animation events in that capture, so they are labelled JS-measured and must not be presented as rendered observations. No live-browser claim is made beyond the rendered capture described here, and no consent, loader, spinner, skeleton, player, or challenge artefact is counted.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hover on fine pointer | Navigation link underline transform scaleX | 0 origin right to 1 origin left | 400ms, no delay | cubic-bezier(0.23, 1, 0.32, 1) | None, home view does not scroll | CSS transitions, or WAAPI | Underline appears instantly | Rendered CDP, 3 events |
| Current view marker | Navigation link underline transform scaleX | 0 to 1 held | 400ms on change | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transitions, or WAAPI | Instant marker | CSS-measured |
| Click half, arrow key, or swipe | Outgoing slide opacity and visibility | 1 visible to 0 hidden | 450ms, no delay, no stagger | power1.out | None | GSAP, or WAAPI opacity animation | 200ms fade | JS-measured |
| Click half, arrow key, or swipe | Incoming slide opacity and visibility | 0 hidden to 1 visible | 450ms, simultaneous with outgoing | power1.out | None | GSAP, or WAAPI opacity animation | 200ms fade | JS-measured |
| Project change | Caption opacity, first half | 1 to 0, then text swaps | 225ms | power1.in | None | GSAP timeline, or WAAPI sequence | 100ms | JS-measured |
| Project change | Caption opacity, second half | 0 to 1 with new text | 225ms after swap | power1.out | None | GSAP timeline, or WAAPI sequence | 100ms | JS-measured |
| Page arrival | Main content and footer opacity | 0 to 1, header still | 300ms, starts after two animation frames | ease-out | None | Inline CSS transition, or WAAPI | No fade, content visible | JS-measured |
| Internal link click | Main content and footer opacity | 1 to 0 before navigation | 300ms, navigation waits for completion | ease-out | None | Inline CSS transition, or WAAPI | No fade, navigate at once | JS-measured |
| Hover on fine pointer | Prose link opacity | 1 to 0.6 | 200ms | ease | Information view may scroll | CSS transitions, or WAAPI | Instant opacity change | CSS-measured |
| Swipe release | Click suppression after swipe | Click ignored, then restored | 400ms suppression window | Not applicable, timing guard | None | Pointer events, or touch events | Same guard | JS-measured |
| Tab hidden and shown | Active video placeholder playback, if present | Playing to paused to playing | Immediate | Not applicable | None | Native media controls, or intersection observer | Never autoplay | JS-measured, no video slide in this build |

## Responsive

At widths up to 1439px the stage inset tightens to 22vw horizontally and 19vh vertically. At 1023px and below the stage inset becomes 15vw and 18vh, and the wordmark width becomes clamp(160px, 22vw, 200px). At 767px and below the stage inset becomes 6vw horizontally and 16vh vertically, navigation labels settle at 10px, vertical frame padding becomes 18px, the wordmark is 150px wide, the caption may use seventy-five percent of the footer width with its discipline line at 13px, prose columns stack, and the click halves show a plain pointer cursor. At 374px and below the wordmark shrinks to 118px so the Info and Projects links keep clear space on either side. The home view remains exactly one dynamic viewport height at every size, using dynamic viewport units so mobile browser chrome does not cause jump or scroll. Because the successful rendered capture used a media-blocked commit variant, its mobile metrics are not quoted here; verify the 390px by 844px layout directly against the breakpoints above, checking that the caption never collides with the monogram and the stage image never touches the frame.

## What does not exist

There is no scrolling home page, no project grid, no thumbnail strip, no progress indicator, no slide counter, no autoplay, no headline over the image, no call-to-action button, no newsletter form, no shop, no blog, no map, no social feed, and no cookie banner. There are no real client names, no real campaign photographs, and no claims about awards, founding dates, or famous commissions. A profile address, if one is needed for the information view, must be fictional, for example a studio page at profiles.ateliervallon.example for occasional notes. The only destinations are the information view, the projects view returning to the slider, and the fictional contact address placed mid-sentence.

## Build

Build two views sharing one frame: a home view with header, slider stage, caption, and monogram, and an information view with header, centred prose, and footer. Use semantic landmarks, a skip link, real buttons for the click halves with accessible names, and a polite live region for project changes. Implement the crossfade with a small tween helper or the Web Animations API, overwriting running fades on rapid input, and keep transform out of the slider entirely. Prepare neighbouring slides lazily while reserving aspect ratios to prevent layout shift. Reflect the current fictional project slug in the address without reloading, and read it back on arrival. Handle arrow keys, swipe with the 40px threshold and 400ms click suppression, tab visibility for any video placeholder, and reduced-motion shortening of every fade. The header veil, selection colours, and focus outlines must match the palette tokens exactly.

## Verify

Check that the header metadata matches this specification, that #f7f4ef and #644530 are the only interface colours, and that no real brand, person, place, price, or untranslated fragment appears anywhere. Confirm fourteen fictional projects with English discipline lines, a non-scrolling home view, and a caption that swaps at the midpoint of each change. Move through the slider by right-half click, left-half click, both arrow keys, and a simulated swipe, including wrapping at both ends, and confirm rapid clicking never queues or leaves two slides half visible. Measure the underline at 400ms, the slide crossfade at 450ms, caption halves at 225ms, and the page fade at 300ms, then repeat under reduced motion at 200ms, 100ms, and no page fade. Test 374px, 390px, 767px, 1023px, 1439px, and wide desktop widths for frame collisions, and confirm focus outlines on both click halves and both navigation links. The build is done when the page feels like a quiet printed portfolio and every placeholder is honestly labelled.
