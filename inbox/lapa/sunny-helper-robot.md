---
title: Sunny Helper — A Gentle Home Robot
sourceUrl: https://www.happydroid.ai/
siteType: Landing Page
author: tole
tags: robotics, landing page, scroll animation, minimal, product
---

# Sunny Helper — A Gentle Home Robot

## Role

You are a front-end builder recreating a single, very quiet product landing page for a fictional home-assistance robot company. The page is mostly motion and imagery: one enormous wordmark hero, one short mission statement, three full-bleed pill-shaped photo chapters that expand and blur as the visitor scrolls, a small row of backer logos, and a sparse footer. There is no navigation bar, no pricing, no feature grid, no form, and almost no body copy. Restraint is the design. If you find yourself adding cards, icons, statistics, testimonials, or calls to action beyond the two footer links described below, stop — none of that exists on this page.

## Goal

Build one long scrolling page (roughly twelve viewport heights on desktop, roughly ten on a phone) that introduces a fictional robot named Sunny, designed to work alongside people at home and to take on jobs in places that are unsafe for humans. The visitor should leave with a feeling — calm, warm, slightly futuristic — rather than with specifications. Every section is centred, generously spaced, and set on warm cream and sage tones. Scrolling itself is the interaction: the hero softens into blur, the headline drifts and shrinks, and each photographic chapter grows from a small rounded capsule into a wide pill while its caption sharpens and then dissolves.

## Rules

- Use only the fictional copy supplied in this specification. Do not invent extra marketing claims, prices, product specifications, dates, or people's names.
- All photography and animation artwork must be labelled placeholder boxes (for example a sage rectangle captioned "Placeholder: robot head study, front view"). Never hotlink or reproduce real imagery.
- No cookie banner, consent dialog, newsletter popup, chat widget, or announcement bar of any kind.
- The only links on the page are a footer logo link back to the top, a "Contact" mail link, and a "Careers" link. The contact address must use a `.example` domain, exactly as written below.
- Colour values are limited to the seven measured values in §1. Do not introduce additional hex colours anywhere, including shadows, borders, focus rings, or placeholder fills. Where a soft shadow is needed, use a translucent black derived from the ink colour.
- Type is described by character only. Choose freely licensed faces that match the description; do not embed or name proprietary typefaces.
- Motion timings in §8A are measured values. Implement them as written. Anything marked "not recorded" must be left unanimated or given a plain, instant state change rather than an invented duration.
- Respect `prefers-reduced-motion`: disable the blur, scale, and bounce effects and present every section in its final, sharp state.
- Keep the page usable with JavaScript disabled: all copy and placeholders visible, stacked in reading order, with no content hidden behind an animation's starting state.

# Replica Specification

## §1 Palette and type

Measured palette, seven values total:

- Warm cream page ground: `#fff6e6`. The overall page background behind the hero and between sections.
- Sage hero field: `#bebfb7`. The full-viewport hero panel and the tone behind the robot head placeholder.
- Pale meadow green: `#e6f7d4`. The lower stop of the hero wrapper's vertical gradient, which runs from white at the top into this green.
- Peach footer wash: `#fcefda`. The upper stop of the footer's vertical gradient, fading down into white.
- Clay brown: `#986d55`. Used sparingly for the small uppercase eyebrow label above the mission statement.
- White: `#fff`. Hero wordmark, captions over photography, gradient stops, and the footer gradient's lower stop.
- Ink black: `#000`. Body text and the footer links.

No other colours. In particular there is no accent blue, no button colour, and no coloured link state anywhere on the page; links are ink black and rely on position and wording, not colour, to read as links. Placeholder boxes should be filled with the sage or pale green and labelled in ink or white so the palette stays closed.

Typography has two voices. The display voice is a light, slightly quirky serif with soft, rounded terminals and a hand-finished feel; it carries the giant hero wordmark and the mission statement. Set it very light (the hero wordmark uses an extremely light weight, roughly 100–140 on a variable scale) with tight letter-spacing of about -0.05em on the wordmark and -0.03em on small labels, so the letters feel close and calm rather than shouty. The supporting voice is a plain, neutral sans in the Helvetica/Arial character family, used for the eyebrow label, captions, and footer. Body text sits at a 1rem base with 1.5 line-height. The mission statement is a 2rem heading at weight 700 in the display serif character, line-height 1.2, dropping to 1.5rem on small screens. The eyebrow label is 1rem, weight 500, uppercase, clay brown. Chapter captions over the photographs are large — about 1.75em on desktop — in white, centred. Footer text is small and quiet. There are no italic accents, no underlined links in the resting state, and no drop caps.

Layout rhythm: a global horizontal padding wrapper keeps content off the screen edges; sections are separated by very large vertical spacers (several rem each, growing to the equivalent of a full screen of breathing room around the backer and footer areas). Content columns are narrow and centred: the mission statement column caps around 38rem, the backer block around 48rem. Corners are extremely rounded everywhere — the hero panel uses a 4rem radius, and the photographic chapters use a fully pill-shaped radius (effectively 1000rem, i.e. semicircular ends).

## §2 Hero — the wordmark and the head

The page opens with a hero that occupies the full viewport height (100vh) inside a taller scrolling wrapper of about 300vh, so the hero can stay pinned (sticky, top 0) while the visitor scrolls through roughly two extra screens of travel. The hero panel itself is sage `#bebfb7`, clipped to a 4rem border radius, and scaled to 0.985, so a thin margin of the cream page ground and the white-to-pale-green gradient behind it shows around its edges like a matte around a picture. On load it settles into that radius and scale over 2000 ms with a circular ease-out (see §8A).

Centred in the panel is the wordmark, split into two words with the robot's head between them: the word "sunny" on the left, a square animated head placeholder in the middle, and the word "helper" on the right, all on one line, spread across the full width with space-between alignment. The words are lowercase, white, set in the light display serif at about 7em, weight near 100, letter-spacing -0.05em. The head placeholder is a square (1:1 aspect ratio) labelled "Placeholder: animated robot head, gentle blink loop", sized so its height roughly matches the cap height of the words, with a slight negative bottom margin so it sits on the same baseline. In the original this is a looping vector/canvas animation; here a labelled box with a very subtle, optional blink is enough — the exact artwork is not recorded and must not be invented in detail.

At the bottom centre of the hero, about 2.125rem from the lower edge, sits a small white down-arrow glyph in a box roughly 2.8125rem wide by 1.4375rem tall. It bounces continuously (3000 ms loop, §8A) to invite scrolling. It is decorative: not a link, not a button, and hidden from assistive technology or given an aria-hidden attribute.

As the visitor scrolls through the hero wrapper, three things happen together, all scrubbed to scroll position with no easing of their own: the whole hero panel blurs from sharp to a heavy 100px blur; the wordmark row scales down from its natural size (it begins the scroll sequence scaled from 0.8 up to full size as the hero first pins, then drifts upward by 40% of its height as the hero leaves). The effect is that the wordmark dissolves like breath on glass while the next section rises. Implement with a scroll-driven animation tied to the wrapper's progress; exact intermediate values are a linear function of scroll, which is the measured behaviour.

On phones the hero panel radius tightens to 1.5rem, the wordmark wraps into a centred column ("sunny", head, "helper" stacked), and the type grows to about 30vw so each word nearly fills the screen width, line-height 1. The panel content aligns toward the bottom of the viewport rather than the centre at tablet and phone widths. The sage field may shift very slightly on mobile devices; keep the same measured sage value for simplicity, since the alternate value is a device-dependent tweak, not a separate design colour.

## §3 Mission statement

Immediately after the hero, on the cream ground, a single centred column (maximum width about 38rem) with large vertical padding holds two elements. First, a small uppercase eyebrow in clay brown `#986d55`, 1rem, weight 500, letter-spacing -0.03em, reading exactly:

"A robot built around people"

Below it, the mission statement as a 2rem display-serif heading, weight 700, line-height 1.2, ink black, centred, reading exactly:

"Thoughtfully designed to work alongside people. With the ability to act, observe, and learn, it helps everyone enjoy a better quality of life."

That is the entire section. No supporting paragraph, no bullet list, no button. The whitespace above and below (a large section padding, roughly 8rem or more on desktop) is part of the composition and must not be compressed.

## §4 Chapter one — a helping hand

The first photographic chapter is a sticky, scroll-scrubbed pill. Its outer track is tall (the chapter occupies several viewport heights of scroll travel) and the visible pill sticks at the top of the viewport while the animation plays out. At rest, fully expanded, the pill is 90% of the container width, aspect ratio about 61:33, fully rounded ends, overflow clipped, with a deep, soft, multi-layer shadow (large offsets, heavy blur, translucent black at very low opacity) so it appears to float above the cream ground. Inside, a full-bleed photograph placeholder fills the pill (16:9 source, object-fit cover), labelled "Placeholder: robot assisting in a bright workshop". Centred over the image, in white, about 1.75em, with 1.125rem side margins, is the caption:

"Always available to lend a helping hand"

The scroll sequence (desktop, viewport width 768px and above) is scrubbed across the chapter's track: the pill begins as a small capsule about 500px wide by 280px tall and grows to its full pill size; the caption starts blurred at 50px and sharpens; the photograph starts blurred at 300px and sharpens slightly after the caption begins; finally the caption blurs away again to 300px as the chapter ends, leaving the image clean before the next chapter takes over. The relative proportions of these beats within the scrubbed timeline are given in §8A; they are proportions of scroll travel, not wall-clock durations. On screens below 768px the pill is full width, the caption is 1rem and centred, and the blur values are gentler (caption 50px, image 100px) with the same sharpen-then-dissolve shape.

## §5 Chapter two — dangerous places

The second chapter repeats the exact mechanics of the first — same sticky track, same pill, same blur choreography — with two differences. The pill is slightly wider at rest: 95% of the container width instead of 90%, so the three chapters grow almost imperceptibly as the page descends. The photograph placeholder is labelled "Placeholder: robot working in a steel plant" and the caption reads:

"…and to take on the jobs in dangerous places"

Note the leading ellipsis, which continues the sentence from chapter one. Keep it. The caption is white, centred, same size and margins as chapter one. No other text, badge, or label appears on the pill.

## §6 Chapter three — every moment

The third chapter completes the sentence. The pill is now 100% of the container width at rest, the widest of the three, with the same 61:33 aspect ratio, pill radius, clipped overflow, and floating shadow. The photograph placeholder is labelled "Placeholder: robot at home in a sunlit house" and the caption reads:

"so we can enjoy every moment"

Again the lowercase continuation is intentional: the three captions form one sentence across three screens of scrolling. After this chapter there is a very large spacer before the backer section. Do not add a summary paragraph, a divider line, or a call to action between the chapters and what follows; the page simply breathes and moves on.

## §7 Backers

A centred section, maximum width about 48rem, on the cream ground. At its top, the same small uppercase eyebrow style as §3 (clay brown, 1rem, weight 500, -0.03em tracking) reads:

"Backed by the best"

Below it, a two-column grid with 4rem gaps (2rem on smaller screens) holds exactly two backer logo placeholders. Each cell contains a logo placeholder image about 11rem wide (maximum 8rem on small screens), labelled with a fictional backer name: "Placeholder logo: Northbeam Ventures" in the first cell and "Placeholder logo: Alder & Co. Capital" in the second. The cells are otherwise empty — no descriptions, no links, no amounts. The section is vertically centred within a tall area (up to about 32rem maximum height on desktop, 20rem on tablet, 14rem on phone) so the logos sit in a pool of whitespace. If the two placeholders must differ in tone, use sage for one and pale green for the other; do not introduce brand colours for the fictional backers.

After the backers there is one more tall, empty section — in the original it is a reserved, content-free band roughly 10svh tall (taller on small screens) with nothing in it. Reproduce it as pure whitespace of similar height. Do not fill it with a careers banner or a hiring message; the careers link lives only in the footer.

## §8 Footer

The footer is sticky to the bottom of the viewport so it is revealed as the last content scrolls away, and its background is a vertical gradient from peach `#fcefda` at the top to white `#fff` at the bottom. Inside, centred, with large vertical padding and a tall spacer above the logo, the composition is:

1. A logo link to the top of the page containing an animated logo placeholder (labelled "Placeholder: animated wordmark logo, 3 second loop") above or beside a static wordmark placeholder image. The animation loops with a declared duration of 3000 ms; its artwork is not recorded, so a gentle fade or draw-on of the placeholder label is acceptable, and under reduced motion it must be static.
2. Below the logo, a small line of text reading exactly "Meadowport, California" in the supporting sans, ink black.
3. A large spacer, then a bottom row with two links, spaced apart and centred as a pair: "Contact", a mail link to `hello@sunnyhelper.example`, and "Careers", a link to a careers page path (`/careers`). Both are plain ink-black text links with no underline at rest, no buttons, no icons.

There is no copyright line, no social icons, no legal links, no address block, and no newsletter field. The footer ends the page; below the link row is only the gradient fading to white.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Scrubbed rows are driven by scroll position; their internal beat lengths are proportions of the scroll track, not milliseconds, and are labelled as such. Anything not observed is marked "not recorded" and must not be given an invented timing.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Hero down-arrow, continuous | Vertical bounce loop, offsets at 0%, 20%, 40%, 50%, 65%, 80%, 100% | 3000 ms, infinite | linear overall, ease per keyframe | Rendered capture, desktop and mobile |
| 2 | Hero panel, on page load | Border radius settles to 4rem and scale to 0.985 | 2000 ms | circ.out | Script literal |
| 3 | Hero wordmark, head placeholder, down-arrow, on page load | Blur from soft to 0px, starting at the same time as row 2 | 1500 ms | power2.out | Script literal |
| 4 | Hero panel, scrolling through hero wrapper | Blur from 0px to 100px, scrubbed | scroll-scrubbed, not recorded in ms | none (linear with scroll) | Script literal |
| 5 | Hero wordmark row, entering pin | Scale from 0.8 to 1, scrubbed | scroll-scrubbed, not recorded in ms | none | Script literal |
| 6 | Hero wordmark row, leaving | Translate Y to -40%, scrubbed | scroll-scrubbed, not recorded in ms | none | Script literal |
| 7 | Each chapter pill, desktop ≥768px, scrubbed | Grows from 500px × 280px capsule to full pill (90% / 95% / 100% width) | longest beat of the chapter timeline (proportion 1.8) | default scrub easing, not recorded | Script literal |
| 8 | Chapter caption, desktop, scrubbed | Blur 50px → 0, beginning slightly after the pill starts growing | proportion 0.1, offset +0.3 | not recorded | Script literal |
| 9 | Chapter photograph, desktop, scrubbed | Blur 300px → 0 | proportion 0.45, offset +0.15 | not recorded | Script literal |
| 10 | Chapter caption, desktop, scrubbed, end of chapter | Blur 0 → 300px (caption dissolves) | proportion 0.15, offset +0.45 | not recorded | Script literal |
| 11 | Chapter caption, mobile <768px, scrubbed | Blur 50px → 0, then 0 → 50px at chapter end | proportion 0.1 each | not recorded | Script literal |
| 12 | Chapter photograph, mobile <768px, scrubbed | Blur 100px → 0, beginning just after the caption | proportion 0.3, offset +0.1 | not recorded | Script literal |
| 13 | Footer logo animation | Looping logo artwork | 3000 ms declared, loop | not recorded | Declared in markup; not observed in rendered capture |
| 14 | Hero head animation | Looping head artwork | not recorded | not recorded | Declared in markup with no duration; not observed in rendered capture |
| 15 | Footer link hover / focus | Any colour or underline change | not recorded | not recorded | Not observed; use an instant underline on hover and a visible focus outline |
| 16 | Backer logos, mission statement reveal | Entrance animation | not recorded | not recorded | Not observed; present statically |

Notes on the table: the down-arrow bounce (row 1) is the only animation confirmed in rendered capture at both desktop (1440×900) and mobile (390×844) sizes; the scroll-scrubbed effects are implemented in script and do not register as discrete animation events, which is expected. The bounce amplitude is small (a few pixels of vertical travel); the exact keyframe distances are not recorded, so keep the travel subtle, under roughly 10px. Rows 2 and 3 run concurrently on load, not sequentially. For rows 7–12, preserve the relative order and overlap of the beats even if your scroll library expresses them differently; the caption must sharpen before the photograph finishes sharpening, and must dissolve before the chapter releases.

## Responsive

Breakpoints follow the measured stylesheet: 991px, 767px, and 479px, with the chapter animation switching at 768px.

- Above 991px: hero wordmark on one line at about 7em; mission heading 2rem; chapter pills at 90% / 95% / 100% width with 1.75em captions; backer grid two columns with 4rem gaps and 11rem logos.
- 991px and below: hero content aligns toward the bottom of the panel; the wordmark row may wrap and centres, growing to about 8rem then 6rem with line-height 1 as width narrows; chapter pills go full width with 1.25rem captions.
- 767px and below: hero radius 1.5rem; wordmark stacks in a column at about 30vw; chapter captions 1rem, centred, with the gentler mobile blur values from §8A rows 11–12; backer and empty sections cap at 20rem then 14rem tall; backer logos cap at 8rem.
- 479px and below: the stacked wordmark and full-width pills remain; footer links stack or stay paired without crowding; nothing may overflow horizontally — the pill shadow and the 0.985 hero scale must not cause a horizontal scrollbar at 390px wide.

Honest limits: the page was verified at desktop 1440×900 and mobile 390×844. Intermediate widths, landscape phones, and very large monitors were not separately verified; the breakpoint behaviour above is taken from the stylesheet, so follow it rather than inventing additional breakpoints. The hero is 100vh with a 300vh wrapper — on mobile browsers with collapsing URL bars, prefer svh units where the original does (the empty band uses 10svh) and accept minor differences in pin duration.

## What does not exist

- No top navigation, menu, hamburger, or logo in the hero.
- No call-to-action button anywhere; the only links are the three in the footer.
- No pricing, specifications, dimensions, battery figures, or comparison table.
- No feature list, icon row, statistics, or numbered steps.
- No testimonials, quotes, press logos beyond the two backer placeholders, or awards.
- No team section, founder names, or company history.
- No blog, news, FAQ, or documentation links.
- No form of any kind: no email capture, waitlist, demo request, or contact form.
- No social media icons or external profile links.
- No cookie banner or consent interface.
- No dark mode toggle, language switcher, or search.
- No video player with controls; the head and logo animations are ambient loops with no play/pause UI.
- No page beyond this one is specified; the careers link target is out of scope and may be a placeholder path.

## Build

Build a single static page: semantic HTML (`main`, `section`, `footer`), one stylesheet, and a small script for the load animation and scroll-scrubbed effects. A scroll-animation library is appropriate for the pinned hero and chapter timelines; if you hand-roll it, use `requestAnimationFrame` with passive scroll listeners and transform/filter only, so the blur and scale work stays on the compositor as much as possible. Structure the document in reading order: hero wrapper containing the sticky hero panel (wordmark row, head placeholder, down-arrow), mission section, three chapter tracks each containing a sticky pill (photograph placeholder plus caption), backer section, empty band, footer. Set the page background to cream `#fff6e6` and the hero wrapper gradient from white to pale green `#e6f7d4` behind the sage panel. Give every placeholder a visible label and an appropriate role/`aria-label`; decorative elements (down-arrow, gradient washes) are aria-hidden. Ensure text over photograph placeholders remains readable: captions are white and the placeholders should be mid-to-dark sage so the contrast holds even before any real photography exists. Keep total copy exactly as specified — the page's power is its brevity.

## Verify

- Load the page at 1440×900: hero panel inset with rounded 4rem corners on the cream/green ground, "sunny [head] helper" on one line in light white serif, down-arrow bouncing at bottom centre on a 3000 ms loop.
- Confirm the load settle: panel radius and 0.985 scale ease in over 2000 ms while the wordmark sharpens from blur over 1500 ms, concurrently.
- Scroll slowly through the hero: panel blurs toward 100px, wordmark drifts up and away; no jump when the pin releases.
- Read the mission section: eyebrow in clay brown, statement at 2rem, nothing else in the section.
- Scroll each chapter: pill grows from a small capsule, caption sharpens before the image, caption dissolves at the end; pill widths increase 90% → 95% → 100% across the three chapters; the three captions read as one sentence.
- Check the backer section: eyebrow plus exactly two labelled logo placeholders in two columns.
- Reach the footer: peach-to-white gradient, animated logo placeholder, "Meadowport, California", and only "Contact" (mail to the `.example` address) and "Careers" links.
- Resize to 390×844: wordmark stacks at about 30vw, hero radius 1.5rem, pills full width with gentler blur, captions 1rem, no horizontal scrollbar.
- Search the built files: no hex colours outside the seven in §1, no real brand names, no external image URLs, no cookie banner markup.
- Enable reduced motion and disable JavaScript in turn: all copy and placeholders visible, sharp, and in order in both cases.
- Keyboard through the page: only the three footer links are focusable, each with a visible focus indicator.
